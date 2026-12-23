import {readFileSync} from 'node:fs';
import {join,relative} from 'node:path';
import {Context,root,save,fingerprints,baselineFingerprints} from './runtime.mjs';
import {variants} from './catalog.mjs';
import {handlers} from './cases.mjs';
import './transversal.mjs';
const statePath=join(root,'resultados_variantes.json');const state=JSON.parse(readFileSync(statePath,'utf8'));
if(state.stopped_critical)throw new Error('No se permite retest tras crítico.');
const r=state.results.find(x=>x.id==='TC-050-V07');if(r.status!=='FAILED')throw new Error('El intento a investigar debe conservar su fallo.');
const c=new Context(variants.find(x=>x.id===r.id));let failure;
try{await c.start();await handlers[r.tc](c,variants.find(x=>x.id===r.id));}catch(e){failure=e;}finally{await c.stop();}
const file=join(root,'evidencias','TC-050','TC-050-V07-intento02-arnes.json');save(file,{...c.evidence(),status:failure?'FAILED':'PASSED',correction:'Seleccionar evento DEVOLUCION; VENCIMIENTO no es el movimiento de dinero',failure:failure?{message:failure.message,expected:failure.expected,actual:failure.actual}:undefined});
const original={status:r.status,evidence:r.evidence.slice(),duration_ms:r.duration_ms,observed:r.observed,classification:'ARNES_INVALIDO: selector apuntó VENCIMIENTO en vez de DEVOLUCION'};
r.attempts=[original,{status:failure?'FAILED':'PASSED',evidence:[relative(root,file).replaceAll('\\','/')],duration_ms:performance.now()-c.started,classification:'RETEST_ARNES_CORREGIDO'}];
if(!failure){const defect=state.defects.find(x=>x.id===r.defect);defect.classification='INSTRUMENTACION';defect.status='DESCARTADO_COMO_DEFECTO_DE_PRODUCTO';defect.analysis='El primer evento del mismo UUID es VENCIMIENTO; el evento DEVOLUCION contiene amount 600.00 y currency PEN. El arnés seleccionaba own[0]. Se corrige solo ese selector y se conserva evidencia de ambos intentos.';r.status='PASSED';r.evidence.unshift(relative(root,file).replaceAll('\\','/'));r.duration_ms+=performance.now()-c.started;r.observed='API, persistencia y trazas conformes tras corregir selector del arnés; intento original fallido preservado como incidencia de instrumentación.';}
state.source_hashes_unchanged=JSON.stringify(fingerprints())===JSON.stringify(baselineFingerprints);save(statePath,state);console.info(JSON.stringify({retest:failure?'FAILED':'PASSED',application_unchanged:state.source_hashes_unchanged}));
