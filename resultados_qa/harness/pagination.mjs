import {DatabaseSync} from 'node:sqlite';
import {readFileSync,existsSync,copyFileSync,mkdirSync} from 'node:fs';
import {join,resolve,relative} from 'node:path';
import {Context,environment,save,F,C,TV,root,Blocked} from './runtime.mjs';
import {handlers} from './cases.mjs';
const cacheRoot=resolve('.local/qa_campaign/fixtures-'+environment.started_at.replaceAll(/[:.]/g,'-'));mkdirSync(cacheRoot,{recursive:true});
export const kindFor=v=>v.n<=9||v.n===46||v.n>=51?'rings':v.n<=18||v.n===48?'tariffs':v.n<=27?'customers':v.n<=36||v.n===47?'reservations':'events';
Context.fixtureFor=v=>{if(v.tc!=='TC-073'||!v.n)return;const file=join(cacheRoot,kindFor(v)+'.sqlite');if(!existsSync(file))throw new Blocked('Fixture paginado todavía no preparado.');return file;};
const metaPath=kind=>join(cacheRoot,kind+'.json');
export async function preparePages(){
  for(const kind of ['rings','tariffs','customers','reservations','events']){
    if(existsSync(metaPath(kind)))continue;
    const c=new Context({id:'FIX-P-'+kind,tc:'TC-073',n:0,title:'Preparación estática P'},1);
    try{await c.start();
      if(kind==='rings')for(let i=1;i<120;i++)await c.ok('/rings',{...F,code:'P-'+String(i).padStart(3,'0')});
      if(kind==='tariffs')for(let i=1;i<=120;i++)await c.rate('200.00');
      if(kind==='customers')for(let i=1;i<=120;i++)await c.ok('/customers',{...C,name:'Cliente Sintético P',document:'QA-P-'+i,email:'p'+i+'@example.test'});
      if(kind==='reservations'){await c.rate();await c.clients();for(let i=1;i<=120;i++){await c.ring({code:'P-'+String(i).padStart(3,'0')});await c.ok('/reservations',c.payment('B4'),'VEN1');}}
      if(kind==='events'){await c.fixture();for(let i=1;i<120;i++){const r=await c.call('/reservations',{body:c.payment('B4',{amount:'500.00'}),actor:'VEN1'});c.eq(r.status,422,'Preparación de eventos rechazados consistentes');}}
      const order=kind==='tariffs'?'effective_date,metal,version':'created_at,id';const rows=c.sql(`SELECT id FROM ${kind}${kind==='events'?' WHERE ring_id=?':''} ORDER BY ${order}`,...(kind==='events'?[c.alias.A1.id]:[]));c.eq(rows.length,120,'Fixture estático exactamente 120');const counts=Object.fromEntries(['rings','customers','tariffs','reservations','ledger','sales','settlements','refunds','events','operations'].map(t=>[t,c.sql(`SELECT COUNT(*) AS n FROM ${t}`)[0].n]));
      await c.stop();const db=new DatabaseSync(c.dbPath);db.exec('PRAGMA wal_checkpoint(TRUNCATE)');db.prepare("UPDATE settings SET value='' WHERE key='runtime_pid'").run();db.close();const file=join(cacheRoot,kind+'.sqlite');copyFileSync(c.dbPath,file);save(metaPath(kind),{kind,database:relative(process.cwd(),file),ordered_ids:rows.map(x=>x.id),ring_id:c.alias.A1?.id,counts,created_at:new Date().toISOString()});save(join(root,'evidencias','TC-073','fixture-'+kind+'.json'),c.evidence());console.info('Fixture P '+kind+': 120');
    }finally{await c.stop();}
  }
}
handlers['TC-073']=async(c,v)=>{
  const kind=kindFor(v),meta=JSON.parse(readFileSync(metaPath(kind),'utf8'));const [rawPath,param]=v.field.split(' ');let path=rawPath.replace('A1',meta.ring_id||'');if(v.n===49)path='/history';
  if(v.value!=='omitido'&&v.n!==49){const query=new URLSearchParams(path.split('?')[1]||'');query.set(param,v.value);path=path.split('?')[0]+'?'+query.toString();}
  const before=Object.fromEntries(Object.keys(meta.counts).map(t=>[t,c.sql(`SELECT COUNT(*) AS n FROM ${t}`)[0].n]));c.phase='exercise';const r=await c.call(path,{actor:'VEN1'});const expectedStatus=Number(v.expected.slice(0,3));c.eq(r.status,expectedStatus,'HTTP de paginación/filtro');
  if(r.status===422)c.eq(r.data.error.code,'VALIDATION_ERROR','Filtro inválido');
  else{const limit=param==='limit'&&v.value!=='omitido'?Number(v.value):50;const offset=param==='offset'&&v.value!=='omitido'?Number(v.value):0;c.eq(r.data.total,120,'Total estático');c.eq(r.data.limit,limit,'Limit aplicado/default');c.eq(r.data.offset,offset,'Offset aplicado/default');c.eq(r.data.items.map(x=>x.id),meta.ordered_ids.slice(offset,offset+limit),'Orden y contenido de página');c.assert(typeof r.data.as_of==='string','as_of presente',r.data.as_of,'RFC3339');}
  const after=Object.fromEntries(Object.keys(meta.counts).map(t=>[t,c.sql(`SELECT COUNT(*) AS n FROM ${t}`)[0].n]));c.eq(after,before,'GET no modifica persistencia');c.logs.push({type:'fixture-order',kind,source:relative(process.cwd(),metaPath(kind)),before,after});
};
if(process.argv.includes('--prepare'))await preparePages();
