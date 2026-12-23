import { DatabaseSync } from 'node:sqlite';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { randomUUID,createHash } from 'node:crypto';
import { copyFileSync,mkdirSync,readFileSync,writeFileSync,existsSync,readdirSync } from 'node:fs';
import { resolve,relative,join } from 'node:path';
import { createServer } from 'node:net';
import { setTimeout as wait } from 'node:timers/promises';
import os from 'node:os';
import { Store } from '../../server/store.ts';

export const root=resolve('resultados_qa');mkdirSync(root,{recursive:true});
export const stamp=new Date().toISOString().replaceAll(/[:.]/g,'-');
export const runRoot=resolve(`.local/qa_campaign/${stamp}`);mkdirSync(runRoot,{recursive:true});
export const initialTime='2026-12-21T10:00:00.000-05:00';
export const expiry='2027-01-21T10:00:00.000-05:00';
export const outside='2026-12-30T10:00:00.000-05:00';
export const F={code:'A-001',metal:'ORO_18K',size:16,net_weight_g:'5.000',stone_description:'Diamante natural',stone_value:'500.00',metal_certificate_ref:'MET-001',stone_document_type:'GARANTIA',stone_document_ref:'GAR-001'};
export const C={name:'Cliente Uno',document:'QA-001',phone:'+51000000001',email:'uno@example.test'};
export const TV={metal:'ORO_18K',effective_date:'2026-12-21',price_per_gram:'200.00',reason:'Ajuste QA'};
export const profiles={B1:['/rings',F],B2:['/tariff-versions',TV],B3:['/customers',C]};
export const tables=['rings','customers','tariffs','reservations','ledger','sales','settlements','refunds','events','operations'];
const secrets=new Set();
export const digest=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
export function filesUnder(path){return readdirSync(path,{withFileTypes:true}).flatMap(e=>e.isDirectory()?filesUnder(join(path,e.name)):[join(path,e.name)]);}
export function fingerprints(){const names=['package.json','package-lock.json','tsconfig.json','vite.config.ts','index.html',...filesUnder('server'),...filesUnder('src'),...filesUnder('dist'),...readdirSync('.').filter(x=>/^\d\d_.*\.md$/.test(x))];return Object.fromEntries(names.map(n=>[n,digest(n)]));}
export const baselineFingerprints=fingerprints();
export const environment=existsSync(join(root,'manifest_entorno.json'))?JSON.parse(readFileSync(join(root,'manifest_entorno.json'),'utf8')):{started_at:new Date().toISOString(),node:process.version,platform:process.platform,arch:process.arch,cpus:os.cpus().length,available_parallelism:os.availableParallelism(),ram_bytes:os.totalmem(),scope:'QA local, sintético, sin pagos reales',budget_hours:6,source_hashes:baselineFingerprints,invocations:[]};
if(JSON.stringify(environment.source_hashes)!==JSON.stringify(baselineFingerprints))throw new Error('Cambió el aplicativo o una fuente congelada. No continuar esta campaña.');
environment.invocations.push({started_at:new Date().toISOString(),database_directory:relative(process.cwd(),runRoot),harness_hashes:Object.fromEntries(filesUnder('resultados_qa/harness').map(p=>[p,digest(p)]))});
writeFileSync(join(root,'manifest_entorno.json'),JSON.stringify(environment,null,2));
export function sanitize(value,key=''){
  if(/^(token|token_hash|password|authorization|name|document|phone|email)$/i.test(key))return value==null?value:{omitted:true,codepoints:typeof value==='string'?[...value].length:undefined};
  if(Array.isArray(value))return value.map(v=>sanitize(v));
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,sanitize(v,k)]));
  if(typeof value==='string'){let v=value;for(const s of secrets)if(s&&s.length>=4)v=v.replaceAll(s,'[OMITIDO]');return v;}
  return typeof value==='bigint'?value.toString():value;
}
export function save(path,data){mkdirSync(resolve(path,'..'),{recursive:true});writeFileSync(path,JSON.stringify(sanitize(data),null,2));}
export class CheckFailure extends Error{constructor(label,actual,expected,severity='ALTA'){super(label);this.actual=actual;this.expected=expected;this.severity=severity;}}
export class Blocked extends Error{}
export function check(ok,label,actual,expected,severity='ALTA'){if(!ok)throw new CheckFailure(label,actual,expected,severity);}
const base=join(runRoot,'baseline.sqlite');
const seed=new Store(base,true);seed.set('clock',new Date(initialTime).toISOString());seed.set('detector_paused','true');
seed.transaction(()=>seed.write('rings',{...F,code:'QA-MARKER'},undefined,{actor:'fixture',role:'SYSTEM'},randomUUID(),new Date(initialTime)));seed.close();

export class Context{
  static fixtureFor=()=>undefined;
  constructor(v,round=1){secrets.clear();this.v=v;this.round=round;this.logs=[];this.assertions=[];this.snapshots=[];this.alias={};this.tokens={};this.clock=initialTime;this.child=null;this.serverOutput='';this.calls=0;this.phase='setup';this.started=performance.now();this.dbPath=join(runRoot,`${v.id}-R${String(round).padStart(2,'0')}.sqlite`);copyFileSync(Context.fixtureFor(v)||base,this.dbPath);}
  async start(){
    const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');this.port=probe.address().port;await new Promise(r=>probe.close(r));this.url=`http://127.0.0.1:${this.port}`;
    this.child=spawn(process.execPath,['server/index.ts','--qa','--dist'],{cwd:process.cwd(),env:{...process.env,NODE_ENV:'test',PORT:String(this.port),AURUM_DB:this.dbPath,AURUM_ADMIN_TOKEN:'',AURUM_SELLER_TOKEN:''},windowsHide:true,stdio:['ignore','pipe','pipe']});
    this.child.stdout.on('data',b=>this.serverOutput+=String(b));this.child.stderr.on('data',b=>this.serverOutput+=String(b));
    for(let i=0;i<100;i++){if(this.child.exitCode!==null)throw new Blocked('El proceso terminó durante el arranque.');try{if((await fetch(this.url+'/health',{signal:AbortSignal.timeout(300)})).ok){await this.sessions();return;}}catch{}await wait(30);}
    throw new Blocked('Servidor QA no disponible tras 3 s de espera de readiness.');
  }
  async sessions(){for(const actor of ['ADM1','ADM2','VEN1','VEN2']){const r=await this.call('/_qa/sessions',{actor:null,qa:true,body:{role:actor.startsWith('ADM')?'ADMINISTRADOR':'VENDEDOR',slot:Number(actor.at(-1))}});check(r.status===201,'Aprovisionamiento QA',r.status,201);this.tokens[actor]=r.data.token;secrets.add(r.data.token);}}
  async stop(){if(this.child&&this.child.exitCode===null){const end=once(this.child,'exit');this.child.kill();await end;}this.child=null;}
  async restart(){await this.stop();const t=performance.now();await this.start();this.recovery_ms=performance.now()-t;this.logs.push({type:'restart',recovery_ms:this.recovery_ms});}
  key(){this.calls++;return `50000000-0000-4000-8000-${String(Number(this.v.tc?.slice(3)||999)).padStart(3,'0')}${String(this.v.n||1).padStart(3,'0')}${String(this.calls).padStart(3,'0')}001`;}
  ref(){return `SIM-T${this.v.tc?.slice(3)||'999'}-V${String(this.v.n||1).padStart(3,'0')}-I${String(++this.calls).padStart(3,'0')}`;}
  async call(path,{actor='ADM1',body,method,qa=false,key,raw,headers={},networkExpected=false,record=true}={}){
    const token=actor?this.tokens[actor]:undefined;const httpMethod=method||(body!==undefined||raw!==undefined?'POST':'GET');
    const requestKey=key===null?undefined:key??(httpMethod==='POST'&&!qa?this.key():undefined);
    const h={...(token?{Authorization:`Bearer ${token}`} : {}),...(httpMethod==='POST'?{'Content-Type':'application/json'}:{}),...(qa?{'X-Aurum-QA':'local'}:{}),...(requestKey?{'Idempotency-Key':requestKey}:{}),...headers};
    const requestBody=raw!==undefined?raw:body===undefined?undefined:JSON.stringify(body);const t=performance.now();
    let status=null,data=null,responseHeaders={};let error;
    try{const res=await fetch(this.url+(path.startsWith('/_')||path==='/health'?path:'/api/v1'+path),{method:httpMethod,headers:h,body:requestBody,signal:AbortSignal.timeout(12000)});status=res.status;responseHeaders=Object.fromEntries(res.headers);const text=await res.text();try{data=JSON.parse(text);}catch{data={non_json_length:text.length};}}
    catch(e){error=e.name+': '+e.message;if(!networkExpected)throw new Blocked('Error de transporte no previsto: '+error);}
    const elapsed=performance.now()-t;
    if(record)this.logs.push({phase:this.phase,method:httpMethod,path,actor,key:requestKey,request:{body:raw!==undefined?{raw_bytes:Buffer.byteLength(raw),raw_summary:'Contenido especial de transporte; ver definición de variante'}:body,headers:{...h,Authorization:token?'Bearer ***':undefined}},response:{status,headers:responseHeaders,body:data,error},elapsed_ms:elapsed});
    return {status,data,headers:responseHeaders,error,elapsed,key:requestKey};
  }
  async ok(path,body,actor='ADM1'){const r=await this.call(path,{body,actor});check(r.status===201,'Preparación por API',r.data,201);return r.data;}
  async time(now,renew=true){const r=await this.call('/_qa/clock',{qa:true,body:{now}});check(r.status===200,'Control de reloj',r.data,200);this.clock=now;if(renew)await this.sessions();}
  async rate(price='200.00',date=this.clock.slice(0,10),metal='ORO_18K'){const d=await this.ok('/tariff-versions',{...TV,metal,effective_date:date,price_per_gram:price});this.alias.TV=d;return d;}
  async ring(changes={}){const d=await this.ok('/rings',{...F,...changes});this.alias.A1=d;return d;}
  async clients(){this.alias.C1=await this.ok('/customers',C);this.alias.C2=await this.ok('/customers',{...C,name:'Cliente Dos',document:'QA-002',phone:'+51000000002',email:'dos@example.test'});}
  async fixture({weight='5.000',stone='500.00',rate='200.00',origin=initialTime,advance=null}={}){
    if(this.clock!==origin)await this.time(origin);await this.rate(rate);await this.ring({net_weight_g:weight,stone_value:stone});await this.clients();
    if(advance!==null){this.alias.R1=await this.ok('/reservations',this.payment('B4',{amount:advance}),'VEN1');}
  }
  payment(profile,changes={}){return {...(profile==='B4'||profile==='B5'?{ring_id:this.alias.A1.id}:{}),customer_id:this.alias.C1.id,amount:profile==='B4'?'525.00':profile==='B5'?'1500.00':profile==='B6'?'975.00':'600.00',payment_reference:this.ref(),...(profile==='B7'?{}:{expected_price:'1500.00',expected_tariff_version_id:this.alias.TV.id}),...changes};}
  async prepare(profile='B4',options={}){
    if(profile==='B1')return {path:'/rings',body:{...F},actor:'ADM1',profile};
    if(profile==='B2'){if(options.priorRate)await this.rate();return {path:'/tariff-versions',body:{...TV},actor:'ADM1',profile};}
    if(profile==='B3')return {path:'/customers',body:{...C},actor:'VEN1',profile};
    await this.fixture({...options,advance:profile==='B6'?'525.00':profile==='B7'?'600.00':null});
    if(profile==='B6')await this.time('2026-12-22T10:00:00.000-05:00');if(profile==='B7')await this.time(expiry);
    return {path:profile==='B4'?'/reservations':profile==='B5'?'/sales':`/reservations/${this.alias.R1.id}/${profile==='B6'?'settlements':'refunds'}`,body:this.payment(profile),actor:profile==='B7'?'ADM1':'VEN1',profile};
  }
  sql(sql,...args){const db=new DatabaseSync(this.dbPath,{readOnly:true});try{return db.prepare(sql).all(...args).map(x=>({...x}));}finally{db.close();}}
  snapshot(label){const s={label,clock:this.clock,counts:{},rows:{}};for(const table of tables){s.counts[table]=this.sql(`SELECT COUNT(*) AS n FROM ${table}`)[0].n;if(table==='customers')s.rows[table]=this.sql('SELECT id,created_at FROM customers');else if(table==='operations')s.rows[table]=this.sql('SELECT id,actor,status,http_status,resource_id,response,created_at,updated_at FROM operations').map(r=>({...r,response:r.response?JSON.parse(r.response):null}));else s.rows[table]=this.sql(`SELECT * FROM ${table}`).map(r=>({...r,...(r.data?{data:JSON.parse(r.data)}:{})}));}
    s.foreign_key_violations=this.sql('PRAGMA foreign_key_check');this.snapshots.push(s);return s;
  }
  assert(ok,label,actual,expected,severity='ALTA'){this.assertions.push({label,passed:!!ok,actual:sanitize(actual),expected:sanitize(expected),severity_if_failed:severity});check(ok,label,actual,expected,severity);}
  eq(actual,expected,label,severity='ALTA'){this.assert(JSON.stringify(actual)===JSON.stringify(expected),label,actual,expected,severity);}
  async exercise(p,{body=p.body,actor=p.actor,key,raw,headers,method,expectedStatus=201,expectedCode,field}={}){
    const before=this.snapshot('before exercise');this.phase='exercise';
    const r=await this.call(p.path,{body:method==='GET'?undefined:body,actor,key,raw,headers,method});const after=this.snapshot('after exercise');
    const critical=expectedStatus>=400&&r.status===201&&['B4','B5','B6','B7'].includes(p.profile);
    this.eq(r.status,expectedStatus,'HTTP esperado',critical?'CRITICA':'ALTA');if(expectedCode)this.eq(r.data?.error?.code,expectedCode,'Código de error');
    if(field)this.eq(r.data.error.fields.map(x=>x.field),[field],'Campo de esquema exacto');
    const delta=Object.fromEntries(tables.map(t=>[t,after.counts[t]-before.counts[t]]));
    if(r.status>=400){for(const t of ['rings','customers','tariffs','reservations','ledger','sales','settlements','refunds'])this.eq(delta[t],0,`Rechazo sin efectos: ${t}`,'CRITICA');
      this.eq(after.rows.rings.map(x=>[x.id,x.status]),before.rows.rings.map(x=>[x.id,x.status]),'Estado de pieza conservado','CRITICA');
      if([400,401,403,413,415].includes(r.status)||expectedCode==='VALIDATION_ERROR')this.eq(delta.operations,0,'Error previo no consume clave');
    }else if(r.status===201){const expected={B1:{rings:1},B2:{tariffs:1},B3:{customers:1},B4:{reservations:1,ledger:1},B5:{sales:1,ledger:1},B6:{sales:1,settlements:1,ledger:1},B7:{refunds:1,ledger:1}}[p.profile];
      for(const t of ['rings','customers','tariffs','reservations','ledger','sales','settlements','refunds'])this.eq(delta[t],expected[t]||0,`Unidad atómica: ${t}`,'CRITICA');
      const op=after.rows.operations.find(x=>x.id===r.key);this.eq(op?.status,'SUCCEEDED','Resultado terminal atómico','CRITICA');this.eq(op?.resource_id,r.data.id,'Operación enlaza recurso','CRITICA');
      if(['B4','B5','B6','B7'].includes(p.profile)){const ledgers=after.rows.ledger.filter(x=>!before.rows.ledger.some(b=>b.id===x.id));this.eq(ledgers[0]?.data.amount,body.amount,'Importe exacto en persistencia','CRITICA');this.eq(ledgers[0]?.data.customer_id,body.customer_id,'Movimiento del titular','CRITICA');const ring=after.rows.rings.find(x=>x.id===this.alias.A1.id);this.eq(ring?.status,{B4:'RESERVADA',B5:'VENDIDA',B6:'VENDIDA',B7:'DISPONIBLE'}[p.profile],'Estado comercial final','CRITICA');}
    }
    this.eq(after.foreign_key_violations,[],'Integridad referencial','CRITICA');return r;
  }
  evidence(){return {case:this.v,round:this.round,db:relative(process.cwd(),this.dbPath),url:this.url,duration_ms:performance.now()-this.started,requests:this.logs,assertions:this.assertions,snapshots:this.snapshots,server_log:sanitize(this.serverOutput)};}
}
