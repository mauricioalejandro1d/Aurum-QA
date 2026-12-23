import {readFileSync,existsSync,writeFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {resolve,join,relative,sep} from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';
import {Context,root,runRoot,C,expiry,save} from './runtime.mjs';
const mode=process.argv[2]||'literal';const state=JSON.parse(readFileSync(join(root,'resultados_variantes.json'),'utf8'));
if(state.stopped_critical)throw new Error('No se puede continuar tras crítico.');
if(mode==='literal'){
  const result=state.results.find(x=>x.id==='TC-072-V13');const evidence=JSON.parse(readFileSync(join(root,result.evidence[0]),'utf8'));const from=resolve(evidence.db);
  if(!from.startsWith(resolve('.local/qa_campaign')+sep))throw new Error('La base UI debe estar aislada en QA.');
  const db=new DatabaseSync(from);db.exec('PRAGMA wal_checkpoint(TRUNCATE)');db.prepare("UPDATE settings SET value='' WHERE key='runtime_pid'").run();db.close();Context.fixtureFor=()=>from;
}
const c=new Context({id:'UI-'+mode,tc:'TC-901',n:1,title:'Recorrido UI representativo '+mode});
await c.start();
if(mode!=='literal'){
  await c.rate();await c.ring();c.alias.C1=await c.ok('/customers',{...C,name:'[ANON C1]',document:'QA-ANON-C1',email:'anon1@example.test'});c.alias.C2=await c.ok('/customers',{...C,name:'[ANON C2]',document:'QA-ANON-C2',email:'anon2@example.test'});
  if(mode==='refund'){c.alias.R1=await c.ok('/reservations',c.payment('B4',{amount:'600.00'}),'VEN1');await c.time(expiry);}
}
const stopFile=join(runRoot,'ui-'+mode+'.stop');const info={mode,url:c.url,database:relative(process.cwd(),c.dbPath),stop_file:relative(process.cwd(),stopFile),aliases:Object.fromEntries(Object.entries(c.alias).map(([k,v])=>[k,v.id])),started_at:new Date().toISOString()};
save(join(root,'ui_host_actual.json'),info);c.snapshot('before Playwright MCP');console.info('UI_HOST '+JSON.stringify(info));
try{while(!existsSync(stopFile)){try{const latest=JSON.parse(readFileSync(join(root,'resultados_variantes.json'),'utf8'));if(latest.stopped_critical)break;}catch(e){if(!(e instanceof SyntaxError))throw e;}await wait(200);}c.snapshot('after Playwright MCP');}
finally{await c.stop();save(join(root,'evidencias',mode==='literal'?'TC-072':'UI-representativos','UI-'+mode+'-host.json'),c.evidence());console.info('UI_HOST_STOPPED '+mode);}
