import {readFileSync} from 'node:fs';
import {join,relative} from 'node:path';
import {Context,root,save} from './runtime.mjs';
const statePath=join(root,'resultados_variantes.json');const state=JSON.parse(readFileSync(statePath,'utf8'));
if(state.stopped_critical)throw new Error('Campaña detenida por crítico; no ejecutar complementos.');
if(state.supplemental.some(x=>x.id==='DT-12-C01')){console.info('DT-12 ya registrado.');process.exit(0);}
const c=new Context({id:'DT-12-C01',tc:'TC-900',n:1,priority:'P1',title:'Clave inválida precede campos; conserva transporte y permisos',trace:'10 DT-12; BR-01'},1);
let failure;
try{await c.start();const p=await c.prepare('B4');await c.exercise(p,{body:{},key:'invalid',expectedStatus:400,expectedCode:'INVALID_IDEMPOTENCY_KEY'});await c.exercise(p,{body:{},raw:'{',key:'invalid',expectedStatus:400,expectedCode:'INVALID_JSON'});await c.exercise(p,{actor:null,body:{},key:'invalid',expectedStatus:401,expectedCode:'UNAUTHENTICATED'});await c.exercise({...p,path:'/rings',profile:'B1'},{actor:'VEN1',body:{},key:'invalid',expectedStatus:403,expectedCode:'FORBIDDEN'});const key=c.key();const invalid=await c.exercise(p,{body:{},key,expectedStatus:422,expectedCode:'VALIDATION_ERROR'});c.eq(invalid.data.error.fields.length,6,'Con clave válida se validan seis campos');await c.exercise(p,{key});}
catch(e){failure=e;}
finally{await c.stop();const file=join(root,'evidencias','DT-12','DT-12-C01.json');save(file,{...c.evidence(),status:failure?'FAILED':'PASSED',failure:failure?{message:failure.message,expected:failure.expected,actual:failure.actual}:undefined});state.supplemental.push({id:'DT-12-C01',status:failure?'FAILED':'PASSED',observed:failure?.message||'Clave inválida y campos omitidos →400 INVALID_IDEMPOTENCY_KEY; transporte y permisos preceden; esquema no consume UUID válido.',evidence:relative(root,file).replaceAll('\\','/'),duration_ms:performance.now()-c.started});if(failure?.severity==='CRITICA')state.stopped_critical=true;save(statePath,state);console.info('DT-12 '+(failure?'FAILED':'PASSED'));}
