import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { ApiError, canonical, lima, parseJSON, UUID, validate, metals } from './domain.ts';
import type { RecordData } from './domain.ts';
import { Store } from './store.ts';

const port = Number(process.env.PORT || 5173);
const qa = process.argv.includes('--qa') && process.env.NODE_ENV !== 'production';
const store = new Store(resolve(process.env.AURUM_DB || '.local/aurum.sqlite'),qa);
if (qa) store.seed();
for (const [role, env] of [['ADMINISTRADOR','AURUM_ADMIN_TOKEN'],['VENDEDOR','AURUM_SELLER_TOKEN']]) {
  if (process.env[env]) store.addSession(process.env[env]!, `configured-${role}`, role);
}
let detectorPaused = qa && store.setting('detector_paused') === 'true';
const detect = () => { if (!detectorPaused) try { store.transaction(() => store.expire()); } catch { console.error('Aurum: detector temporalmente no disponible.'); } };
detect(); const detector = setInterval(detect, 60000); detector.unref();
const faults = new Map<string, {mode:string;delay_ms:number}>();
const staticMode = process.argv.includes('--dist');
const vite = staticMode ? null : await (await import('vite')).createServer({configLoader:'native',server:{middlewareMode:true,hmr:false},appType:'spa'});
type Route = {kind:string;table:string;id?:string;suffix?:string;allowed:string[];admin:boolean};
function route(path: string): Route {
  const match = /^\/api\/v1\/(rings|customers|tariff-versions|reservations|sales|settlements|refunds|payments|history|operations)(?:\/([^/]+))?(?:\/([^/]+))?$/.exec(path);
  if (!match) throw new ApiError(404,'RESOURCE_NOT_FOUND');
  const [,kind,id,suffix] = match; const table: Record<string,string> = {'tariff-versions':'tariffs',payments:'ledger',history:'events'};
  let allowed: string[] = []; let action = kind;
  if (suffix) {
    if (kind === 'rings' && suffix === 'price') allowed = ['GET'];
    else if (kind === 'reservations' && suffix === 'settlement-quote') allowed = ['GET'];
    else if (kind === 'reservations' && ['settlements','refunds'].includes(suffix)) { allowed = ['POST']; action = suffix; }
    else throw new ApiError(404,'RESOURCE_NOT_FOUND');
  } else if (id && !['history'].includes(kind)) allowed = ['GET'];
  else if (['rings','customers','tariff-versions','reservations'].includes(kind)) allowed = ['GET','POST'];
  else if (kind === 'sales') allowed = ['POST'];
  else if (kind === 'history') allowed = ['GET'];
  else throw new ApiError(404,'RESOURCE_NOT_FOUND');
  return {kind:action,table:table[kind] || kind,id,suffix,allowed,admin:['rings','tariff-versions','refunds'].includes(action)};
}
function reply(res: ServerResponse, status: number, data: any, headers: Record<string,string> = {}) {
  if (res.destroyed || res.writableEnded) return;
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}); res.end(JSON.stringify(data));
}
function errorData(error: ApiError, requestId: string, operationId?: string) { return {error:{code:error.code,message:error.message,fields:error.fields,...error.details},request_id:requestId,...(operationId ? {operation_id:operationId} : {})}; }
async function body(req: IncomingMessage) {
  const raw = await new Promise<Buffer>((resolve,reject) => {
    let chunks: Buffer[] = []; let length = 0; let overflow = false;
    req.on('data',(chunk:Buffer) => { if (overflow) return; length += chunk.length; if (length > 65536) { overflow = true; chunks = []; reject(new ApiError(413,'PAYLOAD_TOO_LARGE')); } else chunks.push(chunk); });
    req.once('end',() => { if (!overflow) resolve(Buffer.concat(chunks)); }); req.once('error',reject);
  });
  const contentType = req.headers['content-type'] || '';
  if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(contentType)) throw new ApiError(415,'UNSUPPORTED_MEDIA_TYPE');
  let text: string; try { text = new TextDecoder('utf-8',{fatal:true}).decode(raw); } catch { throw new ApiError(400,'INVALID_JSON'); }
  return parseJSON(text);
}
function authenticated(req: IncomingMessage) {
  const header = req.headers.authorization || ''; const actor = header.startsWith('Bearer ') ? store.session(header.slice(7)) : undefined;
  if (!actor) throw new ApiError(401,'UNAUTHENTICATED'); return actor;
}
function fieldError(field: string, reason: string): never { throw new ApiError(422,'VALIDATION_ERROR',undefined,[{field,reason}]); }
function requireId(id: string | undefined) { if (id && !UUID.test(id)) fieldError('id','UUID v4 canónico inválido.'); }
function parameters(url: URL, allowed: string[]) {
  const input: RecordData = {};
  for (const [key,value] of url.searchParams) {
    if (!allowed.includes(key) || key in input) fieldError(key,'Filtro desconocido o duplicado.'); input[key] = value;
    if (key.endsWith('_id') && !UUID.test(value)) fieldError(key,'UUID v4 canónico inválido.');
  }
  return input;
}
function list(route: Route, url: URL) {
  const extra: Record<string,string[]> = {rings:['status','code'],customers:['document'],tariffs:['metal','effective_date'],reservations:['ring_id','customer_id','status'],events:['ring_id','customer_id']};
  const q = parameters(url,['limit','offset',...(extra[route.table] || [])]);
  const readInt = (key: string, fallback: number, min: number, max: number) => { if (!(key in q)) return fallback; if (!/^\d+$/.test(q[key]) || Number(q[key]) < min || Number(q[key]) > max) fieldError(key,`Entero entre ${min} y ${max}.`); return Number(q[key]); };
  const limit = readInt('limit',50,1,100), offset = readInt('offset',0,0,100000);
  if (route.table === 'events' && !q.ring_id && !q.customer_id) fieldError('ring_id','Indica ring_id o customer_id para consultar el historial.');
  if ('status' in q && !(route.table === 'rings' ? ['DISPONIBLE','RESERVADA','VENDIDA'] : ['ACTIVA','LIQUIDADA','VENCIDA_PENDIENTE_DEVOLUCION','DEVUELTA']).includes(q.status)) fieldError('status','Estado no admitido.');
  if ('metal' in q && !metals.includes(q.metal)) fieldError('metal','Metal no admitido.');
  if ('effective_date' in q) validate({metal:'ORO_18K',effective_date:q.effective_date,price_per_gram:'1.00',reason:'Consulta'},'tariff-versions');
  for (const key of ['code','document']) if (key in q) {
    if (/[\u0000-\u001f\u007f]/.test(q[key])) fieldError(key,'Sin caracteres de control.');
    q[key] = q[key].normalize('NFC').trim().toUpperCase();
    if (!(key === 'code' ? /^[A-Z0-9][A-Z0-9-]{0,31}$/ : /^[A-Z0-9-]{3,20}$/).test(q[key])) fieldError(key,'Formato de filtro inválido.');
  }
  const at = store.now(); const order = route.table === 'tariffs' ? 'effective_date,metal,version' : 'created_at,id';
  let rows = store.all(`SELECT * FROM ${route.table} ORDER BY ${order}`).map(row => route.table === 'reservations' ? store.reservation(row.id,at) : store.decode(row));
  rows = rows.filter(row => Object.entries(q).every(([key,value]) => ['limit','offset'].includes(key) || row[key] === value));
  return {items:rows.slice(offset,offset+limit),limit,offset,total:rows.length,as_of:lima(at)};
}
function get(route: Route, url: URL, actor: RecordData) {
  if (!route.id) return list(route,url);
  parameters(url,[]);
  if (route.kind === 'operations') {
    const op = store.get('SELECT * FROM operations WHERE id=?',route.id); if (!op) throw new ApiError(404,'OPERATION_NOT_FOUND');
    if (op.actor !== actor.actor && actor.role !== 'ADMINISTRADOR') throw new ApiError(403,'FORBIDDEN');
    return {operation_id:op.id,status:op.status,created_at:op.created_at,updated_at:op.updated_at,http_status:op.http_status,resource_id:op.resource_id,response:op.response ? JSON.parse(op.response) : null};
  }
  if (route.kind === 'rings' && route.suffix === 'price') return store.price(route.id);
  if (route.kind === 'reservations' && route.suffix === 'settlement-quote') return store.settlementQuote(route.id);
  if (route.kind === 'reservations') return store.reservation(route.id);
  const data = store.item(route.table,route.id); if (route.kind === 'payments' && data.type === 'DEVOLUCION') throw new ApiError(404,'RESOURCE_NOT_FOUND'); return data;
}
async function post(route: Route, payload: RecordData, actor: RecordData, key: string, path: string, requestId: string, res: ServerResponse) {
  const normalized = validate(payload,route.kind); requireId(route.id); const encoded = canonical(normalized);
  let old = store.get('SELECT * FROM operations WHERE id=?',key);
  if (old && old.actor !== actor.actor) throw new ApiError(403,'OPERATION_OWNER_MISMATCH');
  if (old && (old.body !== encoded || old.path !== path || old.method !== 'POST')) throw new ApiError(409,'IDEMPOTENCY_CONFLICT');
  if (old?.status === 'PENDING') {
    await wait(1000); old = store.get('SELECT * FROM operations WHERE id=?',key);
    if (old?.status === 'PENDING') throw new ApiError(409,'OPERATION_IN_PROGRESS');
  }
  if (old && ['SUCCEEDED','REJECTED'].includes(old.status)) { reply(res,old.http_status,JSON.parse(old.response),{'Idempotency-Replayed':'true',...(old.location ? {Location:old.location} : {})}); return; }
  const at = store.now().toISOString();
  if (!old) store.run('INSERT INTO operations(id,actor,role,method,path,body,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)',key,actor.actor,actor.role,'POST',path,encoded,'PENDING',at,at);
  else store.run("UPDATE operations SET status='PENDING',updated_at=? WHERE id=?",at,key);
  const timeout = setTimeout(() => reply(res,503,errorData(new ApiError(503,'OUTCOME_UNKNOWN'),requestId,key),{'Retry-After':'1'}),5000);
  const fault = faults.get(key); faults.delete(key);
  try {
    if (fault?.mode === 'delay_before_decision') await wait(fault.delay_ms);
    const result = store.transaction(() => {
      const decision = store.now(); store.db.exec('SAVEPOINT business');
      try {
        const result = store.write(route.kind,normalized,route.id,actor,key,decision);
        if (fault?.mode === 'before_commit') throw new Error('QA_ROLLBACK');
        store.db.exec('RELEASE business');
        store.run("UPDATE operations SET status='SUCCEEDED',response=?,http_status=201,location=?,resource_id=?,updated_at=? WHERE id=?",JSON.stringify(result.data),result.location,result.data.id,decision.toISOString(),key);
        return {status:201,data:result.data,location:result.location};
      } catch (e) {
        store.db.exec('ROLLBACK TO business'); store.db.exec('RELEASE business');
        if (!(e instanceof ApiError)) throw e;
        const output = errorData(e,requestId,key);
        const reservation = ['settlements','refunds'].includes(route.kind) ? store.get('SELECT ring_id FROM reservations WHERE id=?',route.id!) : undefined;
        store.event('INTENTO_RECHAZADO',{code:e.code,ring_id:normalized.ring_id || reservation?.ring_id,customer_id:normalized.customer_id,reservation_id:route.kind==='settlements'||route.kind==='refunds'?route.id:undefined,amount:normalized.amount,currency:normalized.amount?'PEN':undefined},actor,key,decision,'REJECTED');
        store.run("UPDATE operations SET status='REJECTED',response=?,http_status=?,updated_at=? WHERE id=?",JSON.stringify(output),e.status,decision.toISOString(),key);
        return {status:e.status,data:output,location:''};
      }
    });
    if (fault?.mode === 'after_commit') { res.destroy(); return; }
    if (fault?.mode === 'delay_response') { await wait(5000); reply(res,503,errorData(new ApiError(503,'OUTCOME_UNKNOWN'),requestId,key),{'Retry-After':'1'}); return; }
    reply(res,result.status,result.data,result.location?{Location:result.location}:{});
  } catch (e) {
    // A failed SQLite COMMIT/transaction rolls back both effects and final operation result.
    const persisted = store.get('SELECT status FROM operations WHERE id=?',key);
    if (persisted?.status === 'SUCCEEDED' || persisted?.status === 'REJECTED') throw new ApiError(503,'OUTCOME_UNKNOWN');
    store.run("UPDATE operations SET status='RETRYABLE',updated_at=? WHERE id=?",store.now().toISOString(),key);
    throw new ApiError(503,'SERVICE_UNAVAILABLE');
  } finally { clearTimeout(timeout); }
}
function localQA(req: IncomingMessage) {
  const host = req.headers.host || ''; const origin = req.headers.origin;
  if (!qa || req.socket.remoteAddress !== '127.0.0.1' || ![`127.0.0.1:${port}`,`localhost:${port}`].includes(host) || (origin && ![`http://127.0.0.1:${port}`,`http://localhost:${port}`].includes(origin)) || req.headers['sec-fetch-site'] === 'cross-site') throw new ApiError(404,'RESOURCE_NOT_FOUND');
}
async function qaBody(req:IncomingMessage,allowed:string[]) {
  const input = await body(req);
  if (!input || typeof input !== 'object' || Array.isArray(input)) fieldError('body','Debe ser un objeto JSON.');
  for (const key of Object.keys(input)) if (!allowed.includes(key)) fieldError(key,'Campo QA no admitido.');
  return input;
}
async function qaRoute(req: IncomingMessage, res: ServerResponse, url: URL) {
  localQA(req);
  if (url.pathname === '/_qa/config' && req.method === 'GET') { reply(res,200,{enabled:true,now:lima(store.now()),clock:store.setting('clock')?'FIXED':'REAL',detector_paused:detectorPaused}); return; }
  if (req.headers['x-aurum-qa'] !== 'local') throw new ApiError(403,'FORBIDDEN');
  if (url.pathname === '/_qa/sessions' && req.method === 'POST') {
    const input = await qaBody(req,['role','slot']); const role = input.role; if (!['ADMINISTRADOR','VENDEDOR'].includes(role) || ![1,2].includes(input.slot ?? 1)) fieldError('role','Rol/slot de QA inválido.');
    const token = randomBytes(32).toString('base64url'); const actor = `qa-${role==='ADMINISTRADOR'?'admin':'seller'}-${input.slot || 1}`;
    reply(res,201,{token,...store.addSession(token,actor,role),now:lima(store.now())}); return;
  }
  const actor = authenticated(req); if (actor.role !== 'ADMINISTRADOR') throw new ApiError(403,'FORBIDDEN');
  if (url.pathname === '/_qa/clock' && req.method === 'POST') {
    const input = await qaBody(req,['now']);
    if (input.now === null) store.set('clock','');
    else { if (typeof input.now !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}(Z|[+-]\d{2}:\d{2})$/.test(input.now) || !Number.isFinite(Date.parse(input.now)) || new Date(input.now.slice(0,23)+'Z').toISOString().slice(0,23) !== input.now.slice(0,23)) fieldError('now','Instante RFC 3339 con milisegundos o null.'); store.set('clock',new Date(input.now).toISOString()); }
    reply(res,200,{now:lima(store.now())}); return;
  }
  if (url.pathname === '/_qa/detector' && req.method === 'POST') {
    const input = await qaBody(req,['paused','run']);
    for (const key of ['paused','run']) if (key in input && typeof input[key] !== 'boolean') fieldError(key,'Valor booleano requerido.');
    if (typeof input.paused === 'boolean') { detectorPaused = input.paused; store.set('detector_paused',String(detectorPaused)); }
    if (input.run === true) store.transaction(() => store.expire());
    reply(res,200,{paused:detectorPaused,now:lima(store.now())}); return;
  }
  if (url.pathname === '/_qa/faults' && req.method === 'POST') {
    const input = await qaBody(req,['operation_id','mode','delay_ms']); if (!UUID.test(input.operation_id || '') || !['before_commit','after_commit','delay_before_decision','delay_response'].includes(input.mode) || (input.delay_ms !== undefined && (!Number.isInteger(input.delay_ms) || input.delay_ms<0 || input.delay_ms>10000))) fieldError('mode','UUID/modo/demora QA inválidos.');
    faults.set(input.operation_id,{mode:input.mode,delay_ms:input.delay_ms ?? 2000}); reply(res,201,{operation_id:input.operation_id,armed:true}); return;
  }
  if (url.pathname === '/_qa/state' && req.method === 'GET') {
    reply(res,200,{now:lima(store.now()),rings:store.all('SELECT id,code,status FROM rings'),reservations:store.all('SELECT id,ring_id,customer_id,status,expires_at FROM reservations'),ledger:store.all('SELECT id,kind,ring_id,customer_id,reservation_id FROM ledger'),operations:store.all('SELECT id,actor,status,http_status,resource_id FROM operations'),event_count:store.get('SELECT COUNT(*) AS n FROM events')!.n}); return;
  }
  throw new ApiError(404,'RESOURCE_NOT_FOUND');
}
const server = createServer(async (req,res) => {
  const requestId = randomUUID(); res.setHeader('X-Request-Id',requestId); res.setHeader('X-Frame-Options','DENY'); res.setHeader('X-Content-Type-Options','nosniff'); res.setHeader('Referrer-Policy','same-origin');
  try {
    const url = new URL(req.url || '/',`http://127.0.0.1:${port}`);
    if (url.pathname === '/health') { reply(res,200,{status:'ok',qa,now:lima(store.now())}); return; }
    if (url.pathname.startsWith('/_qa/')) { await qaRoute(req,res,url); return; }
    if (url.pathname.startsWith('/api/')) {
      if (url.pathname === '/api/v1/session' && req.method === 'GET') { parameters(url,[]); reply(res,200,authenticated(req)); return; }
      const r = route(url.pathname); if (!r.allowed.includes(req.method || '')) { res.setHeader('Allow',r.allowed.join(', ')); throw new ApiError(405,'METHOD_NOT_ALLOWED'); }
      const input = req.method === 'POST' ? await body(req) : null;
      const actor = authenticated(req); if (req.method === 'POST' && r.admin && actor.role !== 'ADMINISTRADOR') throw new ApiError(403,'FORBIDDEN');
      if (req.method === 'GET') { requireId(r.id); reply(res,200,get(r,url,actor)); return; }
      // BR-01: invalid/missing idempotency key precedes every field validation error.
      const key = req.headers['idempotency-key']; if (typeof key !== 'string' || !UUID.test(key)) throw new ApiError(400,'INVALID_IDEMPOTENCY_KEY');
      parameters(url,[]); await post(r,input!,actor,key,url.pathname,requestId,res); return;
    }
    if (vite) { vite.middlewares(req,res,() => reply(res,404,{error:{code:'RESOURCE_NOT_FOUND'}})); return; }
    const base = resolve('dist'); const target = resolve(base,'.'+decodeURIComponent(url.pathname));
    if (target !== base && !target.startsWith(base+sep)) throw new ApiError(404,'RESOURCE_NOT_FOUND');
    const file = existsSync(target) && extname(target) ? target : resolve(base,'index.html');
    const types: Record<string,string> = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
    res.writeHead(200,{'Content-Type':types[extname(file)] || 'application/octet-stream','Cache-Control':'no-cache','Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'"}); res.end(readFileSync(file));
  } catch (e) {
    if (res.writableEnded || res.destroyed) return;
    const err = e instanceof ApiError ? e : new ApiError(503,'SERVICE_UNAVAILABLE');
    if (err.status === 401) res.setHeader('WWW-Authenticate','Bearer');
    if (['OPERATION_IN_PROGRESS','OUTCOME_UNKNOWN','SERVICE_UNAVAILABLE'].includes(err.code)) res.setHeader('Retry-After','1');
    const key = req.headers['idempotency-key'];
    const operation = typeof key === 'string' && UUID.test(key) ? store.get('SELECT actor FROM operations WHERE id=?',key) : undefined;
    const owner = operation ? store.session((req.headers.authorization || '').replace(/^Bearer /,'')) : undefined;
    reply(res,err.status,errorData(err,requestId,operation && owner?.actor === operation.actor ? String(key) : undefined));
    if (!req.url?.startsWith('/_qa/sessions')) console.info(JSON.stringify({request_id:requestId,result:err.code,status:err.status}));
  }
});
server.headersTimeout = 15000; server.requestTimeout = 15000;
server.listen(port,'127.0.0.1',() => console.info(`Aurum local: http://127.0.0.1:${port} · QA ${qa?'habilitado':'deshabilitado'}`));
function shutdown() { clearInterval(detector); server.close(() => { store.close(); vite?.close().finally(() => process.exit(0)); if (!vite) process.exit(0); }); }
process.on('SIGTERM',shutdown); process.on('SIGINT',shutdown);
