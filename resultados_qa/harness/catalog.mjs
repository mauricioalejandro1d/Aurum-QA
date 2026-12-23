import { readFileSync } from 'node:fs';
const source = n => readFileSync(`${n}.md`,'utf8');
const plan=source('07_casos_prueba_aurum');
const strategy=source('08_estrategia_riesgos_aurum');
const priorityLine=strategy.split(/\r?\n/).find(x=>x.startsWith('| P1 | TC-001'));
const p1=new Set(priorityLine.match(/TC-\d{3}/g));
function scenarios(text){
  const found={}; const blocks=text.split(/\r?\n(?=  Scenario(?: Outline)?:)/);
  for(const b of blocks){
    const m=/^  Scenario(?: Outline)?: (\S+) ([^\r\n]+)/.exec(b);if(!m)continue;
    const table=b.split('```')[0].split(/\r?\n/).filter(l=>/^\s*\|/.test(l)).map(l=>l.trim().slice(1,-1).split('|').map(x=>x.trim()));
    found[m[1]]={title:m[2],gherkin:b.split('```')[0],examples:table.length?table.slice(1).map(v=>Object.fromEntries(table[0].map((k,i)=>[k,v[i]]))):[]};
  }return found;
}
const originals={...scenarios(source('05_historias_usuario_refinadas_aurum')),...scenarios(source('06_auditoria_segunda_aurum'))};
export const cases=[];
for(const line of plan.split(/\r?\n/)){
  if(!/^\| TC-\d{3} \|/.test(line))continue;
  const c=line.slice(1,-1).split('|').map(x=>x.trim());const range=/V01\.\.V(\d+)/.exec(c[2]||'');if(!range)continue;const count=Number(range[1]);
  const original=originals[/\b(U\w+-S\d+|A\w+-S\d+|T-\d+)\b/.exec(c[2])?.[1]];
  const tc={id:c[0],trace:c[1],source:c[2],title:c[3],priority:p1.has(c[0])?'P1':'P2',count,original,variants:[]};
  for(let i=1;i<=count;i++){
    const id=`${tc.id}-V${String(i).padStart(2,'0')}`;
    const extended=plan.split(/\r?\n/).find(l=>new RegExp(`^\\s*\\| ${id} \\|`).test(l));
    const cells=extended?.trim().slice(1,-1).split('|').map(v=>v.trim());
    tc.variants.push({id,tc:tc.id,n:i,priority:tc.priority,title:tc.title,trace:tc.trace,source:tc.source,example:original?.examples[i-1]??null,field:cells?.[1],value:cells?.[2],expected:cells?.[3]??'Then del escenario fuente y oráculo A.2'});
  }cases.push(tc);
}
export const variants=cases.flatMap(x=>x.variants);
if(cases.length!==80||variants.length!==458||variants.filter(v=>v.priority==='P1').length!==338)throw new Error('El inventario no coincide con 80 / 458 / 338 P1.');
if(process.argv.includes('--summary'))console.info(JSON.stringify(cases.map(x=>({id:x.id,n:x.count,p:x.priority,title:x.title,examples:x.original?.examples})),null,2));
