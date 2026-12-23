import {readFileSync} from 'node:fs';
import {join,relative} from 'node:path';
import {Context,root,save} from './runtime.mjs';
import {variants} from './catalog.mjs';
import {handlers} from './cases.mjs';
import './expanded.mjs';
const statePath=join(root,'resultados_variantes.json');const state=JSON.parse(readFileSync(statePath,'utf8'));
if(state.stopped_critical)throw new Error('Campaña detenida por crítico.');
for(const v of variants.filter(x=>x.tc==='TC-059')){
  const r=state.results.find(x=>x.id===v.id);const original={status:r.status,evidence:r.evidence.slice(),duration_ms:r.duration_ms,observed:r.observed,classification:'INTENTO_INVALIDADO_ARNES: anotación de longitud enviada como parte del nombre del campo'};
  const c=new Context(v);let failure;try{await c.start();await handlers[v.tc](c,v);}catch(e){failure=e;}finally{await c.stop();}
  const file=join(root,'evidencias',v.tc,v.id+'-intento02-arnes.json');save(file,{...c.evidence(),status:failure?'FAILED':'PASSED',correction:'Quitar anotación (0)/(1)/(200)/(201) del nombre JSON; enviar stone_description',failure:failure?{message:failure.message,expected:failure.expected,actual:failure.actual}:undefined});
  r.attempts=[original,{status:failure?'FAILED':'PASSED',evidence:[relative(root,file).replaceAll('\\','/')],duration_ms:performance.now()-c.started,classification:'RETEST_ARNES_CORREGIDO'}];
  r.status=failure?'FAILED':'PASSED';r.evidence.unshift(relative(root,file).replaceAll('\\','/'));r.duration_ms+=performance.now()-c.started;r.observed=failure?failure.message:'Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON.';
  const defect=state.defects.find(x=>x.variant===v.id);if(defect&&!failure){defect.classification='INSTRUMENTACION';defect.status='DESCARTADO_COMO_DEFECTO_DE_PRODUCTO';defect.analysis='El arnés enviaba una propiedad desconocida stone_description (n), no mutaba stone_description. Se corrigió solo el mapeo de la columna de diseño. Se repiten las cuatro fronteras, incluyendo los dos PASS iniciales inválidos.';}
  console.info(v.id+' '+r.status);
}
const literal=JSON.parse(readFileSync(join(root,'evidencias','TC-072','TC-072-V13-UI.json'),'utf8'));const r=state.results.find(x=>x.id==='TC-072-V13');
if(literal.result!=='PASSED'||literal.observed.title!=='<b>diamante</b>'||literal.observed.interpretedBold!==false)throw new Error('Evidencia UI literal insuficiente.');
r.attempts=[{status:r.status,evidence:r.evidence.slice(),classification:'API_SQL_CONFORMES_UI_PENDIENTE'},{status:'PASSED',evidence:['evidencias/TC-072/TC-072-V13-UI.json','evidencias/TC-072/TC-072-V13-UI.png'],classification:'SUBCOMPROBACION_PLAYWRIGHT_MCP'}];r.status='PASSED';r.evidence.unshift('evidencias/TC-072/TC-072-V13-UI.json');r.observed='API/SQLite y UI conformes: texto <b>diamante</b> literal, sin nodo b interpretado; captura y DOM registrados.';
state.supplemental.push({id:'UI-TEXTO-LITERAL',status:'PASSED',observed:'Playwright MCP muestra etiquetas como texto; sin interpretación HTML. Un arranque UI inicial falló por lectura concurrente del JSON del arnés; conservado, corregido el lector del arnés y completada la subcomprobación.',evidence:'evidencias/TC-072/TC-072-V13-UI.json'});
save(statePath,state);
