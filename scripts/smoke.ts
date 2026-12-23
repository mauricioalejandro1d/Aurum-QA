import { spawn } from 'node:child_process';
import type { ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'node:net';
import { setTimeout as wait } from 'node:timers/promises';

// Smoke técnico aislado. No ejecuta ni califica los casos de los documentos 07–09.
const probe = createServer(); probe.listen(0,'127.0.0.1'); await once(probe,'listening');
const port = (probe.address() as {port:number}).port; await new Promise<void>(r=>probe.close(()=>r()));
const base = `http://127.0.0.1:${port}`;
const db = resolve(`.local/smoke-${randomUUID()}.sqlite`);
const checks: string[] = []; let child: ChildProcess | undefined; let output = '';
function assert(ok: unknown, label: string): asserts ok { if (!ok) throw new Error(label); }
function passed(label:string) { checks.push(label); console.info(`OK ${label}`); }
async function start() {
  output = '';
  child = spawn(process.execPath,['server/index.ts','--qa','--dist'],{cwd:process.cwd(),env:{...process.env,NODE_ENV:'test',PORT:String(port),AURUM_DB:db,AURUM_ADMIN_TOKEN:'',AURUM_SELLER_TOKEN:''},stdio:['ignore','pipe','pipe'],windowsHide:true});
  child.stdout?.on('data',b=>{output+=String(b);}); child.stderr?.on('data',b=>{output+=String(b);});
  for (let n=0;n<80;n++) { if (child.exitCode!==null) throw new Error(`El servidor no inició: ${output}`); try {const r=await fetch(base+'/health',{signal:AbortSignal.timeout(500)});if(r.ok)return;}catch{} await wait(100); }
  throw new Error('El servidor no quedó listo.');
}
async function stop() { if(child && child.exitCode===null){const closed=once(child,'exit');child.kill();await closed;} }
async function call(path:string,token='',body?:any,key?:string,qa=false) {
  const response = await fetch(base+path,{method:body===undefined?'GET':'POST',headers:{...(token?{Authorization:`Bearer ${token}`} : {}),...(body!==undefined?{'Content-Type':'application/json'}:{}),...(key?{'Idempotency-Key':key}:{}),...(qa?{'X-Aurum-QA':'local'}:{})},body:body!==undefined?JSON.stringify(body):undefined,signal:AbortSignal.timeout(7000)});
  return {status:response.status,headers:response.headers,data:await response.json()};
}
async function session(role:string){const r=await call('/_qa/sessions','',{role},undefined,true);assert(r.status===201,'Sesión QA');return r.data.token as string;}
const ref=()=>`SIM-SMOKE-${randomUUID().slice(0,8).toUpperCase()}`;
let failure = '';
try {
  await start();
  const page=await fetch(base);assert(page.ok&&(await page.text()).includes('Aurum'),'HTML compilado');
  let admin=await session('ADMINISTRADOR');const seller=await session('VENDEDOR');
  assert((await call('/api/v1/session',admin)).data.role==='ADMINISTRADOR','Rol aprovisionado');passed('Arranque, UI compilada y sesiones por rol');
  const rings=(await call('/api/v1/rings',seller)).data.items;const customers=(await call('/api/v1/customers',seller)).data.items;
  const invalid=await call('/api/v1/reservations',seller,{},'invalid');assert(invalid.status===400&&invalid.data.error.code==='INVALID_IDEMPOTENCY_KEY','BR-01');
  const denied=await call('/api/v1/rings',seller,{},randomUUID());assert(denied.status===403,'Permiso de servidor');passed('BR-01 y restricción de alta para vendedor');
  const ring=rings.find((r:any)=>r.status==='DISPONIBLE');const quote=(await call(`/api/v1/rings/${ring.id}/price`,seller)).data;
  const key=randomUUID();const input={ring_id:ring.id,customer_id:customers[0].id,amount:quote.minimum_advance,payment_reference:ref(),expected_price:quote.price,expected_tariff_version_id:quote.tariff_version_id};
  const reserve=await call('/api/v1/reservations',seller,input,key);assert(reserve.status===201,'Reserva');
  const replay=await call('/api/v1/reservations',seller,input,key);assert(replay.status===201&&replay.headers.get('idempotency-replayed')==='true'&&JSON.stringify(replay.data)===JSON.stringify(reserve.data),'Replay exacto');
  const payment=await call(`/api/v1/payments/${reserve.data.advance_payment_id}`,seller);assert(payment.status===200&&payment.data.amount===quote.minimum_advance,'Enlace a pago');
  const sq=(await call(`/api/v1/reservations/${reserve.data.id}/settlement-quote`,seller)).data;
  const settled=await call(`/api/v1/reservations/${reserve.data.id}/settlements`,seller,{customer_id:customers[0].id,amount:sq.balance,payment_reference:ref(),expected_price:sq.final_price,expected_tariff_version_id:sq.tariff_version_id},randomUUID());
  assert(settled.status===201&&settled.data.balance==='0.00'&&(await call(`/api/v1/rings/${ring.id}`,seller)).data.status==='VENDIDA','Liquidación');passed('Reserva → pago enlazado → replay → liquidación exacta');
  const expired=(await call('/api/v1/reservations?status=VENCIDA_PENDIENTE_DEVOLUCION',admin)).data.items[0];
  const refunded=await call(`/api/v1/reservations/${expired.id}/refunds`,admin,{customer_id:expired.customer_id,amount:expired.advance_amount,payment_reference:ref()},randomUUID());
  assert(refunded.status===201&&(await call(`/api/v1/rings/${expired.ring_id}`,admin)).data.status==='DISPONIBLE','Devolución');passed('Devolución íntegra y liberación atómica de pieza vencida');
  const another=rings.find((r:any)=>r.status==='DISPONIBLE'&&r.id!==ring.id);const pq=(await call(`/api/v1/rings/${another.id}/price`,seller)).data;
  const purchase={ring_id:another.id,customer_id:customers[0].id,amount:pq.price,expected_price:pq.price,expected_tariff_version_id:pq.tariff_version_id};
  const race=await Promise.all([0,1].map(()=>call('/api/v1/sales',seller,{...purchase,payment_reference:ref()},randomUUID())));
  assert(race.filter(r=>r.status===201).length===1&&race.filter(r=>r.status===409&&r.data.error.code==='PIECE_UNAVAILABLE').length===1,'Exclusión por pieza');passed('Dos solicitudes simultáneas: una venta y un rechazo');
  const rollbackKey=randomUUID();await call('/_qa/faults',admin,{operation_id:rollbackKey,mode:'before_commit'},undefined,true);
  const client={name:'Cliente Smoke',document:'QA-SMOKE',phone:'+51000000000',email:'smoke@example.test'};
  const failed=await call('/api/v1/customers',admin,client,rollbackKey);assert(failed.status===503,'Fallo técnico inyectado');
  const op=await call(`/api/v1/operations/${rollbackKey}`,admin);assert(op.data.status==='RETRYABLE','Rollback recuperable');
  const retried=await call('/api/v1/customers',admin,client,rollbackKey);assert(retried.status===201,'Reintento tras rollback');passed('Rollback antes de commit y reintento con la misma intención');
  await stop();await start();admin=await session('ADMINISTRADOR');
  const persisted=await call(`/api/v1/operations/${rollbackKey}`,admin);assert(persisted.status===200&&persisted.data.status==='SUCCEEDED'&&persisted.data.response.id===retried.data.id,'Persistencia tras reinicio');passed('Operación y recurso persistentes tras reinicio');
} catch(e) { failure=(e as Error).message;console.error(`SMOKE INCOMPLETO: ${failure}`);process.exitCode=1; }
finally {
  await stop();mkdirSync('.local',{recursive:true});
  writeFileSync('.local/smoke-last.json',JSON.stringify({recorded_at:new Date().toISOString(),node:process.version,scope:'smoke técnico aislado; no campaña formal',database:db,checks,completed:!failure,...(failure?{failure}:{} )},null,2));
}
