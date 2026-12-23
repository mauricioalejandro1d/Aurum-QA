// Authoring only: reads frozen QA evidence. Never starts Aurum or executes tests.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {pathToFileURL} from 'node:url';
const root=process.cwd();
const runtime=process.env.AURUM_SLIDES_RUNTIME || path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime');
const modules=path.join(runtime,'dependencies/node/node_modules');
process.env.RUNTIME_NODE_MODULES=modules;
const skill=process.env.AURUM_SLIDES_SKILL || path.join(os.homedir(),'.codex/plugins/cache/openai-primary-runtime/presentations/26.1221.11919/skills/presentations');
const {Presentation,PresentationFile}=await import(pathToFileURL(path.join(modules,'@oai/artifact-tool/dist/artifact_tool.mjs')));
const {makeSpeakerNotesParagraphs,finalizePresentation}=await import(pathToFileURL(path.join(skill,'container_tools/artifact_tool_utils.mjs')));
const {defineLayoutSlot,fillLayoutSlot,addSlideNumber}=await import(pathToFileURL(path.join(skill,'container_tools/native_layout_slots.mjs')));
const build=path.join(root,'.presentation-build');
await fs.mkdir(build,{recursive:true});
const P=Presentation.create({slideSize:{width:1280,height:720}});
const C={green:'#173D32',gold:'#AC8C4A',ivory:'#F6F5EF',ink:'#203A32',muted:'#617168',line:'#D8DED5',red:'#973F36',amber:'#986E1E',white:'#FFFFFF'};
const font='Arial'; const fontPolicy={basis:'design',families:[font]};
P.theme.defaultFont=font;
const master=P.masters.add('Aurum body');
addSlideNumber(master,{position:{left:1180,top:671,width:40,height:22},style:{fontFamily:font,fontSize:'10pt',color:C.muted,alignment:'right',insets:0}});
const layout=P.layouts.add('Aurum QA'); layout.setParentLayoutId(master.id);
const titleSlot=defineLayoutSlot(layout,{name:'Title',type:'title',index:0,position:{left:56,top:63,width:1168,height:58},style:{fontFamily:font,fontSize:'32pt',bold:true,color:C.green,insets:0}});
const subtitleSlot=defineLayoutSlot(layout,{name:'Subtitle',type:'subtitle',index:1,position:{left:56,top:126,width:1168,height:60},style:{fontFamily:font,fontSize:'17pt',color:C.muted,insets:0}});
const tables=[]; const outline=[];
function text(s,t,x,y,w,h,size=19,color=C.ink,bold=false,name='Body'){
 const a=s.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{style:'solid',fill:'none',width:0}});
 a.text=t; a.text.style={fontFamily:font,fontSize:`${size}pt`,color,bold,insets:0,verticalAlignment:'top',autoFit:'none'}; return a;
}
function rect(s,x,y,w,h,fill){return s.shapes.add({name:'Exhibit',geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{style:'solid',fill:'none',width:0}});}
function note(s,sources,cues=[]){s.speakerNotes.text=makeSpeakerNotesParagraphs({cues,sources});}
function slide(title,sub,section,source){
 const s=P.slides.add({layoutId:layout.id});s.background.fill=C.ivory;
 fillLayoutSlot(s,titleSlot,title);fillLayoutSlot(s,subtitleSlot,sub);
 text(s,section.toUpperCase(),56,30,1168,22,10.5,C.gold,true,'Section');
 text(s,'AURUM',56,670,95,22,10.5,C.green,true,'Brand');
 text(s,source,157,671,995,24,9,C.muted,false,'Source');outline.push({slide:P.slides.items.length,title,section});return s;
}
function table(s,values,widths,{x=56,y=210,w=1168,h=350,size=17}={}){
 const tb=s.tables.add({rows:values.length,columns:values[0].length,left:x,top:y,width:w,height:h,columnWidths:widths,values});
 tb.borders.assign({style:'solid',fill:C.line,width:0.5});
 for(let r=0;r<values.length;r++)for(let c=0;c<values[0].length;c++){
  const cell=tb.getCell(r,c);cell.fill=r===0?C.green:(r%2?C.white:C.ivory);
  cell.text.style={fontFamily:font,fontSize:`${size}pt`,color:r===0?C.white:C.ink,bold:r===0,insets:10,verticalAlignment:'middle'};
 }
 tables.push(P.slides.items.length); return tb;
}
async function picture(s,file,x,y,w,h){const bytes=await fs.readFile(path.join(root,file));s.images.add({blob:bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),contentType:'image/png',alt:file,fit:'contain',position:{left:x,top:y,width:w,height:h}});}
function items(s,entries,x=56,y=220,w=1168,gap=96){entries.forEach(([heading,body],i)=>{text(s,heading,x,y+i*gap,w,35,21,C.green,true,'Panel heading');text(s,body,x,y+39+i*gap,w,gap-45,17,C.muted);});}

// Dedicated cover. Existing screenshot is documentary artwork, not a new result.
{
 const s=P.slides.add();s.background.fill=C.green;
 rect(s,947,0,333,720,C.ivory);
 await picture(s,'docs/assets/aurum-mobile.png',947,0,333,720);
 text(s,'PROYECTO FINAL DMC',60,62,735,30,14,C.gold,true,'Section');
 text(s,'AURUM',60,132,735,92,58,C.ivory,true,'Title');
 text(s,'Evaluación de calidad\ndel prototipo funcional',60,245,735,120,32,C.ivory,false,'Subtitle');
 text(s,'Mauricio Alejandro Carrasquel Torres',60,424,740,32,19,C.ivory,true);
 text(s,'Especialización en QA & Testing Engineering con IA',60,466,740,48,17,C.ivory);
 text(s,'Repositorio',60,548,740,23,12,C.gold,true,'Panel heading');
 const link=text(s,'https://github.com/mauricioalejandro1d/Aurum-QA',60,578,760,40,14,C.ivory);
 link.text.get('https://github.com/mauricioalejandro1d/Aurum-QA').link={uri:'https://github.com/mauricioalejandro1d/Aurum-QA',isExternal:true};
 text(s,'22 de diciembre de 2026',60,656,740,26,12,C.ivory).text.italic=true;
 note(s,['Requisitos de Proyecto Final DMC, sección Entregables (consulta local, no redistribuida).','Captura preexistente docs/assets/aurum-mobile.png, demo sintética, no KPI de campaña.','resultados_qa/reporte_ejecucion_casos.md, Resumen ejecutivo.'],['Explicar que la recomendación se refiere al alcance QA local acordado. La campaña conserva el SLA pendiente y no autoriza pagos reales.']);
 outline.push({slide:1,title:'AURUM, evaluación de calidad',section:'Portada'});
}
{
 const s=slide('NO-GO por SLA formal pendiente','La campaña funcional concluye con 338 de 338 variantes P1 aprobadas','Resumen general','Fuente: Reporte de ejecución, resumen y dictamen');
 table(s,[['Alcance','PASSED','FAILED','BLOCKED'],['P1, 338 variantes','338','0','0'],['P2, 120 variantes','119','0','1'],['Total, 458 variantes','457','0','1']],[490,226,226,226],{h:250,size:20});
 text(s,'99.78 %',56,506,350,60,36,C.green,true);text(s,'Cobertura: 457 / 458',56,570,350,38,17,C.muted);
 text(s,'100.00 %',475,506,350,60,36,C.green,true);text(s,'Conformidad: 457 / 457 ejecutadas',475,570,430,38,17,C.muted);
 text(s,'TC-051',935,510,280,46,28,C.red,true);text(s,'BLOCKED por perfil DT-10',935,566,285,60,17,C.red);
 note(s,['resultados_qa/reporte_ejecucion_casos.md, Resumen ejecutivo y Dictamen final.','resultados_qa/resultados_variantes.json'],['BLOCKED no cuenta como PASS. No hay defectos de producto confirmados. El criterio de salida exige evidencia del entorno acordado o una excepción explícita que no existe.']);
}
{
 const s=slide('El negocio exige cuidar cada compromiso','Joyería de autor con piezas únicas, precios en PEN y pagos simulados','Parte 1, enfoque ejecutivo','Fuente: Requerimientos v2 y captura existente del prototipo');
 await picture(s,'docs/assets/aurum-desktop.png',56,205,730,435);
 items(s,[['Riesgo comercial','Vender dos veces una pieza o cobrar un saldo incorrecto.'],['Sistema disponible','Inventario, certificados, tarifas, clientes, reservas, ventas, devoluciones e historial.'],['Alcance local','Administrador y vendedor. Certificados textuales, sin pagos ni identidad reales.']],823,210,397,139);
 note(s,['04_requerimientos_aurum_v2.md, alcance y RF-01..12.','10_implementacion_prototipo_aurum.md.','.local/aurum-desktop.png, captura de demostración previa.'],['La captura ilustra funcionalidades. Sus contadores pertenecen al dataset de demostración y no a la campaña.']);
}
{
 const s=slide('Las reglas financieras fijan los oráculos','D-01 a D-11 aprobadas y decisiones técnicas documentadas','Parte 1, enfoque ejecutivo','Fuente: Requerimientos v2, reglas y DT-01..11');
 table(s,[['Regla aprobada','Resultado exigible'],['Peso 3 decimales, dinero 2','HALF_UP y mínimo de 35 % elevado al céntimo'],['Adelanto menor al total','Liquidación exacta, sin abonos intermedios'],['America/Lima','Protección hasta finalizar sexto día de atención'],['Mes calendario ajustado','Bloquear liquidación al alcanzar el vencimiento'],['Devolución íntegra','Solo administrador, liberar después de confirmar'],['Tarifa nueva por versión','Preservar precios y características históricos']],[500,668],{h:400,size:18});
 note(s,['04_requerimientos_aurum_v2.md, RN y DT-01..11.','05_historias_usuario_refinadas_aurum.md, escenarios financieros.'],['El conteo de protección excluye domingos y el día del adelanto. No se presume prórroga si el vencimiento cae domingo.']);
}
{
 const s=slide('El refinamiento convirtió dudas en contratos','RISEN e INVEST guiaron dos auditorías documentales','Parte 1, enfoque ejecutivo','Fuente: Auditorías inicial y segunda, comparación antes/después');
 table(s,[['Antes','Después y trazabilidad'],['40 defectos de especificación','Tratamiento documentado en la segunda auditoría'],['D-01 a D-11 abiertas','Once definiciones aprobadas en requerimientos v2'],['HU-04 demasiado amplia','Venta y liquidación separadas en HU-04A / HU-04B'],['Estimabilidad 1–3, testabilidad 2','E=4 y T=4 como juicio ordinal INVEST'],['Cobertura documental R2-07','BVA y precedencias ampliadas en el diseño 07']],[515,653],{h:338,size:18});
 text(s,'51 escenarios de HU refinadas + 6 de auditoría = 57 reutilizados',56,579,1168,45,21,C.green,true);
 note(s,['03_auditoria_inicial_aurum.md.','06_auditoria_segunda_aurum.md, §9 y §10.','07_casos_prueba_aurum.md, cobertura de R2-07.'],['RISEN estructura rol, instrucciones, pasos, objetivo y límites. INVEST no es un porcentaje de calidad. La segunda pasada detectó y corrigió R2-01 a R2-06. BR-01 se resolvió después mediante DT-12.']);
}
{
 const s=slide('La prioridad fue evitar pérdidas y duplicidades','Riesgo inherente estimado: impacto × probabilidad, escala 1–5','Parte 1, enfoque ejecutivo','Fuente: Estrategia basada en riesgos, matriz B y criterios E');
 table(s,[['Riesgo','I × P','Prioridad','Foco de ejecución'],['RSK-01, dinero','5 × 4 = 20','P1','Redondeo, mínimo y saldo'],['RSK-02, exclusividad','5 × 4 = 20','P1','400 rondas de carrera'],['RSK-03, reintentos','5 × 4 = 20','P1','UUID y recuperación'],['RSK-04, tiempo','5 × 4 = 20','P1','Cortes ±1 ms y calendario'],['RSK-05, devolución','5 × 4 = 20','P1','Importe real y liberación'],['RSK-12, desempeño','4 × 3 = 12','P2','TC-051 formal bloqueado']],[405,215,175,373],{h:391,size:17});
 note(s,['08_estrategia_riesgos_aurum.md, §B y §E.','resultados_qa/reporte_ejecucion_casos.md, conformidad funcional.'],['El plan incluye 14 riesgos: 9 P1 y 3 P2, además de 2 P3. Los escalados P1 de impacto 5 conservan su R numérico. Los residuales previstos son objetivos condicionados, no probabilidades empíricas recalculadas.']);
}
{
 const s=slide('80 plantillas cubren 458 variantes trazables','Gherkin conserva los 57 escenarios de origen y cubre la deuda R2-07','Parte 1, enfoque ejecutivo','Fuente: Casos de prueba y resultados por variante');
 table(s,[['Técnica','Aplicación concreta'],['Gherkin','HU / RF / RNF / DT ligados a TC y evidencia'],['BVA y equivalencias','Importes, longitudes, escalas y paginación'],['Tablas de decisión','Tarifa, corte temporal, rol y precedencia'],['Pairwise','8 filas factibles y 24 pares de factores'],['Transiciones de estado','Reserva, liquidación, vencimiento y devolución']],[450,718],{h:340,size:19});
 text(s,'338 P1 en 65 plantillas    120 P2 en 15 plantillas',56,590,1168,40,22,C.green,true);
 note(s,['07_casos_prueba_aurum.md, catálogo y técnicas.','resultados_qa/reporte_ejecucion_casos.md, Pairwise y cobertura.'],['El denominador de 458 excluye carga, DT-12, sondeos adicionales y rondas repetidas. Pairwise no asegura interacciones de tres o cuatro factores.']);
}
{
 const s=slide('La exploración completa permanece pendiente','SBTM propone ocho charters de 60 minutos con seis personas ficticias','Parte 1, enfoque ejecutivo','Fuente: Escenarios exploratorios y límites de la campaña');
 items(s,[['Misiones','Precio y saldo, competencia por pieza, cortes, recuperación, devolución, permisos, Unicode e historial, carga.'],['SFDPOT','Estructura, función, datos, plataforma, operaciones y tiempo orientan las hipótesis.'],['Personas de prueba','Vendedores, administrador de tarifas, administrador de devoluciones, titular sin rol técnico y conciliador.'],['Evidencia disponible','Se ejecutaron caminos dirigidos relacionados. No se declaran ocho sesiones SBTM completas ni ocho horas exploratorias.']],56,212,1168,104);
 note(s,['09_pruebas_exploratorias_aurum.md, §B–D.','resultados_qa/reporte_ejecucion_casos.md, pendientes y limitaciones.'],['Las 8 h estaban incluidas en la estimación inicial de 112 horas-persona. El presupuesto autorizado cambió a 6 h. La ventana instrumentada de la campaña fue 42.2 min y excluye autoría previa del arnés.']);
}
{
 const s=slide('Reserva y liquidación concilian en PEN','TC-012-V01 y TC-026-V01, flujo UI representativo con Playwright MCP','Parte 1, enfoque ejecutivo','Fuente: Capturas UI existentes, red HTTP y SQLite de la campaña');
 await picture(s,'resultados_qa/evidencias/UI-representativos/reserva-previa.png',56,203,390,408);
 await picture(s,'resultados_qa/evidencias/UI-representativos/liquidacion-previa.png',466,203,390,408);
 items(s,[['PASS observado','Total S/ 1,500.00'],['Dos movimientos','Adelanto S/ 525.00\nLiquidación S/ 975.00'],['Confirmación','HTTP 201 y SQLite conciliados. Las capturas muestran el estado previo.']],898,215,325,130);
 note(s,['resultados_qa/evidencias/UI-representativos/UI-flow-playwright.json.','resultados_qa/evidencias/UI-representativos/UI-reserve-sqlite.json.','resultados_qa/evidencias/UI-representativos/UI-settle-sqlite.json.','resultados_qa/evidencias/TC-012/ y TC-026/.'],['La imagen de un formulario por sí sola no prueba éxito. La conclusión depende del registro de red y la consulta SQLite de solo lectura posteriores.']);
}
{
 const s=slide('La devolución protege el dinero del titular','TC-034 y TC-038, reintegro íntegro y exclusividad de confirmación','Parte 1, enfoque ejecutivo','Fuente: Flujo UI, evidencia API y consultas SQLite de devolución');
 await picture(s,'resultados_qa/evidencias/UI-representativos/devolucion-previa.png',56,202,510,427);
 items(s,[['PASS observado','Administrador devuelve S/ 600.00 con referencia simulada.'],['Control comercial','La pieza sigue reservada al vencer. Confirmación y liberación ocurren juntas.'],['Prevención de duplicidad','Dos administradores compiten. Solo un reintegro y un cierre de reserva.']],620,214,604,132);
 note(s,['resultados_qa/evidencias/UI-representativos/UI-refund-playwright.json.','resultados_qa/evidencias/UI-representativos/UI-refund-sqlite.json.','resultados_qa/evidencias/TC-034/ y TC-038/.'],['La devolución usa el importe realmente recibido, que puede superar el mínimo. Las capturas son previas a confirmar y se complementan con HTTP 201 y persistencia.']);
}
{
 const s=slide('El diagnóstico no acredita el SLA contractual','TC-051 sigue BLOCKED: 8 CPU lógicas / 15.89 GiB y SSD sin verificar','Parte 1, enfoque ejecutivo','Fuente: TC-051, métricas diagnósticas y perfil DT-10');
 table(s,[['Medida','Diagnóstico real','Objetivo DT-10'],['p95 GET','100.94 ms','≤ 500 ms'],['p95 POST','26.92 ms','≤ 1,000 ms'],['p99 global','146.33 ms','≤ 2,000 ms'],['HTTP 5xx','0 / 3,000','≤ 1 %']],[420,374,374],{h:286,size:21});
 text(s,'Falta medir en 4 vCPU / 8 GB / SSD',56,551,1168,48,26,C.red,true);
 text(s,'No existe aceptación explícita del riesgo residual',56,603,1168,30,17,C.muted);
 note(s,['04_requerimientos_aurum_v2.md, DT-10.','resultados_qa/evidencias/TC-051/metricas_diagnosticas.json.','08_estrategia_riesgos_aurum.md, salida Go/No-Go.'],['Los valores están dentro de los objetivos en el equipo medido. Cambiar el perfil invalida la equivalencia formal. No presentar el resultado como incumplimiento de latencia observado.']);
}
{
 const s=slide('El cierre exige resolver pendientes explícitos','Cero defectos de producto confirmados. Se conserva NO-GO','Parte 1, enfoque ejecutivo','Fuente: Reporte de ejecución, dictamen y limitaciones');
 table(s,[['Pendiente','Responsable propuesto','Condición de cierre'],['TC-051 formal','QE rendimiento / técnico','Medir en perfil DT-10 y conservar evidencia'],['8 charters SBTM','QE / PO','Autorizar sesiones, registrar notas y debrief'],['Alcance UI ampliado','QE / PO','Definir navegadores y accesibilidad objetivo'],['Revisión Go/No-Go','PO / responsable técnico','Evaluar SLA y cualquier excepción explícita']],[360,350,458],{h:350,size:18});
 text(s,'Pagos reales, autenticación productiva y validación gemológica requieren otro alcance',56,594,1168,48,18,C.muted);
 note(s,['resultados_qa/reporte_ejecucion_casos.md, Dictamen final.','09_pruebas_exploratorias_aurum.md.','08_estrategia_riesgos_aurum.md, criterios de salida.'],['No se proponen cambios de regla para convertir BLOCKED en PASS. La siguiente campaña debe ser selectiva, con trazabilidad del nuevo entorno y build.']);
}
{
 const s=slide('API y persistencia sustentan cada conclusión','React + TypeScript, API REST Node.js y SQLite persistente','Parte 2, explicación técnica','Fuente: Implementación, manifest y evidencia por variante');
 const xs=[56,464,872],labels=['Interfaz React','API /api/v1','SQLite WAL'];
 labels.forEach((a,i)=>{rect(s,xs[i],219,352,88,C.green);text(s,a,xs[i]+20,244,312,43,24,C.white,true);});
 items(s,[['Validación','Campos y permisos en servidor. UUID por intención y actor.'],['Decisión financiera','BEGIN IMMEDIATE revalida disponibilidad, versión y tiempo t*.'],['Oráculo independiente','HTTP más SQLite de solo lectura, conteos, snapshots y sumas enteras.']],56,350,1168,94);
 note(s,['10_implementacion_prototipo_aurum.md.','server/index.ts, server/store.ts y server/domain.ts.','resultados_qa/manifest_entorno.json y manifest_cierre.json.'],['Los datos se aíslan por variante y ronda. No se usa la función monetaria del producto como oráculo de cálculo. Las rutas QA solo se habilitan explícitamente en loopback.']);
}
{
 const s=slide('BVA detecta diferencias de un céntimo','TC-014, cotización S/ 1,000.01 y mínimo S/ 350.01','Parte 2, explicación técnica','Evidencia: resultados_qa/evidencias/TC-014/');
 const rows=[['Adelanto PEN','HTTP real','Resultado esperado y observado']];
 for(let n=1;n<=5;n++){const j=JSON.parse(await fs.readFile(path.join(root,`resultados_qa/evidencias/TC-014/TC-014-V0${n}.json`),'utf8'));rows.push([j.case.example.adelanto,j.case.example.http,j.case.example.resultado]);}
 table(s,rows,[300,235,633],{h:330,size:20});
 text(s,'POST /api/v1/reservations',56,574,1168,39,22,C.green,true);
 text(s,'Escalas enteras exactas, HALF_UP en dinero y ceil al calcular el mínimo',56,618,1168,26,16,C.muted);
 note(s,['07_casos_prueba_aurum.md, TC-014 y fixture Q.','resultados_qa/evidencias/TC-014/TC-014-V01.json a TC-014-V05.json.'],['Cada variante usa una base independiente. Los rechazos verifican cero pagos y cero reservas. Las aceptadas comprueban saldo 650.00 y 0.01 según el adelanto.']);
}
{
 const s=slide('400 rondas conservaron la exclusividad','50 rondas por perfil, con barreras observadas antes de t*','Parte 2, explicación técnica','Evidencia: TC-004, TC-010, TC-016, TC-024, TC-031 y TC-038');
 table(s,[['TC','Competencia','Rondas'],['004 / 010','Código de pieza / versión de tarifa','50 + 50'],['016 / 024','Reserva / venta por una pieza','50 + 50'],['031, tres variantes','Liquidación frente al vencimiento','150'],['038','Dos confirmaciones de devolución','50'],['Total','Bases aisladas y persistencia conciliada','400']],[270,658,240],{h:337,size:19});
 text(s,'PENDING antes de decidir. Sin doble compromiso, pago ni devolución',56,590,1168,48,21,C.green,true);
 note(s,['resultados_qa/reporte_ejecucion_casos.md, Atomicidad y exclusión.','resultados_qa/evidencias/TC-004/, TC-010/, TC-016/, TC-024/, TC-031/ y TC-038/.'],['Las rondas repetidas no incrementan el denominador de variantes. Un ganador describe las contenciones válidas de dominio. Los cortes temporales siguen su oráculo específico. Esto no demuestra imposibilidad matemática de carreras.']);
}
{
 const s=slide('DT-12 fija la precedencia de clave inválida','Una clave inválida prevalece sobre errores de campos, tras transporte y autorización','Parte 2, explicación técnica','Evidencia: DT-12/DT-12-C01.json y TC-042/');
 text(s,'POST /api/v1/reservations\nIdempotency-Key: invalid    JSON: {}',56,211,1168,65,19,C.ink);
 rect(s,56,285,1168,120,C.green);
 text(s,'HTTP 400, fragmento de respuesta\n{"error":{"code":"INVALID_IDEMPOTENCY_KEY"}}',82,303,1110,96,24,C.white,true);
 items(s,[['Idempotencia de negocio','UUID v4, resultado persistente y comparación de ruta, cuerpo normalizado y propietario.'],['TC-042, conflicto real','Reusar UUID con otro contenido devuelve HTTP 409 IDEMPOTENCY_CONFLICT. Sin segundo movimiento.']],56,421,1168,107);
 note(s,['10_implementacion_prototipo_aurum.md, DT-12.','resultados_qa/evidencias/DT-12/DT-12-C01.json.','resultados_qa/evidencias/TC-042/TC-042-V01.json.'],['El sondeo adicional DT-12 queda fuera de las 458 variantes. JSON inválido o autorización fallida mantienen precedencia anterior. No se imprime ningún token en la presentación.']);
}
{
 const s=slide('El estado efectivo usa el reloj del servidor','TC-029..031, TC-034..041 y TC-077','Parte 2, explicación técnica','Evidencia: carpetas TC-029..031, TC-034..041 y TC-077');
 table(s,[['Frontera / estado','Validación técnica observada'],['Protección, ±1 ms','Al alcanzar protection_until corresponde recotizar'],['Vencimiento, ±1 ms','Al alcanzar expires_at bloquea liquidación'],['Mes normal / bisiesto','Ajuste de fin de mes, sin prórroga dominical'],['Vencida, detector pausado','La pieza conserva compromiso y deuda efectiva'],['Confirmación refund','Un reintegro 600.00 y liberación atómica'],['Replay de devolución antigua','No libera la pieza de una reserva nueva']],[470,698],{h:402,size:18});
 note(s,['04_requerimientos_aurum_v2.md, DT-03/04/11.','resultados_qa/evidencias/TC-029/, TC-030/, TC-031/, TC-034/, TC-040/, TC-041/ y TC-077/.'],['America/Lima, sexto día excluye domingos y día del adelanto. El detector materializa el estado, pero no autoriza liquidar usando un estado persistido obsoleto.']);
}
{
 const s=slide('La recuperación conserva la intención original','TC-043..045 y TC-078, fallos antes/después de confirmar y reinicio','Parte 2, explicación técnica','Fuente: Reporte de ejecución, recuperación y complementos');
 items(s,[['Antes de confirmar','Rollback sin efectos. Operación RETRYABLE y reintento con el mismo UUID.'],['Después de confirmar','Respuesta perdida. Consultar o repetir recupera el resultado persistido sin cobrar otra vez.'],['Reinicio con PENDING','Sondeo real interrumpido antes de decidir, recuperación y un solo adelanto.'],['Detector periódico','Sondeo adicional verifica materialización sin ejecución manual, dentro de 60 s.']],56,214,1168,104);
 note(s,['resultados_qa/evidencias/TC-043/, TC-044/, TC-045/ y TC-078/.','resultados_qa/evidencias/complementos/.','resultados_qa/reporte_ejecucion_casos.md, sondeos adicionales.'],['El SLA de reconciliación es ≤10 s desde restablecer servicio. Se conservan los registros reales de cada camino. Estas pruebas no sustituyen el TC-051 formal.']);
}
{
 const s=slide('La instrumentación también tuvo revisión crítica','Tres fallos iniciales del arnés, cero defectos de producto confirmados','Parte 2, explicación técnica','Fuente: Reporte de ejecución, investigación e intentos preservados');
 table(s,[['Incidente QA','Causa confirmada','Resolución y evidencia'],['AUR-QA-001, TC-050-V07','Seleccionó VENCIMIENTO en lugar de DEVOLUCION','Corregir selector y retest específico'],['AUR-QA-002/003, TC-059','Envió etiqueta descriptiva como clave JSON','Corregir mapeo, invalidar 4 intentos y retestar']],[350,390,428],{h:265,size:18});
 text(s,'Los intentos originales permanecen disponibles, incluidos dos PASS inválidos',56,533,1168,70,23,C.green,true);
 text(s,'No se modificó código del aplicativo ni contratos para conseguir PASS',56,613,1168,30,17,C.muted);
 note(s,['resultados_qa/reporte_ejecucion_casos.md, Detalle de defectos e incidentes de instrumentación.','resultados_qa/evidencias/TC-050/ y TC-059/.','resultados_qa/manifest_cierre.json, source_checks.'],['Separar fallo de prueba, defecto del producto y bloqueo del entorno. Los estados consolidados usan intentos válidos y conservan la auditoría de investigación.']);
}
{
 const s=slide('El diagnóstico preservó la integridad bajo carga','TC-051, observación complementaria en el equipo disponible','Parte 2, explicación técnica','Evidencia: TC-051/metricas_diagnosticas.json y conciliación SQLite');
 table(s,[['Configuración','Dato real'],['Dataset inicial','1,000 piezas y 5,000 operaciones'],['Carga','10 sesiones, 5 req/s, 60 s calentamiento + 600 s medición'],['Medición','3,000 solicitudes: 2,100 GET y 900 POST'],['Conciliación, incluye calentamiento','990 ventas, 990 pagos, 0 violaciones FK'],['Importe esperado = registrado','104,130,000 céntimos, S/ 1,041,300.00']],[530,638],{h:340,size:18});
 text(s,'Latencia diagnóstica favorable. Conformidad formal BLOCKED',56,594,1168,45,23,C.red,true);
 note(s,['resultados_qa/evidencias/TC-051/metricas_diagnosticas.json.','resultados_qa/reporte_ejecucion_casos.md, SLA y observación diagnóstica.'],['Los 990 movimientos incluyen calentamiento y medición. No confundir las 900 solicitudes POST medidas con las 990 ventas conciliadas. 0 duplicidades observadas y 0 errores 5xx en la medición.']);
}
{
 const s=slide('La evidencia permite revisar cada afirmación','Fuentes originales y capturas existentes conservadas, sin repetir pruebas','Parte 2, explicación técnica','Fuente: Manifest de cierre y verificación de entregables');
 items(s,[['Cadena trazable','HU / RF / RNF / DT, TC, variante, JSON y consultas SQLite de solo lectura.'],['Archivo verificable','80 carpetas TC y 974 archivos de evidencia, con hashes del cierre de campaña.'],['Publicación revisada','Excluir credenciales, SQLite local, dependencias y materiales del curso. Conservarlos localmente cuando corresponda.'],['Conclusión','NO-GO hasta resolver el SLA formal o documentar una excepción de riesgo autorizada.']],56,214,1168,104);
 note(s,['resultados_qa/manifest_cierre.json.','resultados_qa/verificacion_entregables.json.','resultados_qa/reporte_ejecucion_casos.md.','docs/cierre_proyecto.md, revisión de publicación.'],['La verificación del 22 de diciembre registró 974 evidencias sin faltantes ni desajustes de hash. Esta fase solo prepara entrega y publicación. No ejecuta nuevamente la campaña.']);
}
{
 const s=slide('Cinco archivos conforman la entrega DMC','Repositorio y evidencias complementan los archivos que se suben a la plataforma','Cierre','Fuente: Requisitos de Proyecto Final DMC, sección Entregables');
 table(s,[['Entregable DMC','Archivo'],['1. Presentación','presentacion_ejecutiva_qa.pptx'],['2. Requerimientos aprobados','04_requerimientos_aurum_v2.md'],['3. HU base originales','02_historias_usuario_base_aurum.md'],['4. HU refinadas','05_historias_usuario_refinadas_aurum.md'],['5. Reporte completo','resultados_qa/reporte_ejecucion_casos.md']],[410,758],{h:345,size:18});
 text(s,'github.com/mauricioalejandro1d/Aurum-QA',56,602,1168,35,20,C.green,true);
 note(s,['Proyecto Final DMC, Entregables 1–5, consultado localmente.','docs/entrega_dmc.md.'],['Entregar el requerimiento vigente 04. El original 01, las auditorías, los diseños y las evidencias permanecen en el repositorio como trazabilidad. El reporte mantiene rutas relativas a evidencias.']);
}

await fs.writeFile(path.join(build,'outline.json'),JSON.stringify(outline,null,2));
const candidate=path.join(build,'candidate.pptx');
await (await PresentationFile.exportPptx(P)).save(candidate);
console.log('Candidate exported',P.slides.items.length);
await fs.mkdir(path.join(build,'deliverable'),{recursive:true});
const revision=Date.now();
const target=path.join(build,'deliverable',`presentacion_ejecutiva_qa-${revision}.pptx`);
await finalizePresentation({workspaceDir:root,candidatePath:candidate,finalPath:target,
 pythonExecutable:path.join(runtime,'dependencies/python/python.exe'),
 integrityValidatorPath:path.join(skill,'container_tools/inspect_presentation_package_integrity.py'),
 layoutValidatorPath:path.join(skill,'container_tools/inspect_presentation_layout_geometry.py'),
 layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry',...tables.flatMap(n=>['--require-native-table-slide',String(n)])],
 requiredNativeTableOwnerSlides:tables,fontPolicy,verifyArtifactToolImport:true,
 receiptPath:path.join(build,`validation-${revision}.json`)});
console.log('Final exported',target);
await fs.copyFile(target,path.join(root,'presentacion_ejecutiva_qa.pptx'));
