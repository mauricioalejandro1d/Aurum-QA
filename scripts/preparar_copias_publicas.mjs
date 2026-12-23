// Preserves originals. Only neutralizes the personal course-material locator.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
const hash=b=>createHash('sha256').update(b).digest('hex');
const copies=[];
await fs.mkdir('docs/auditorias',{recursive:true});
for(const file of ['03_auditoria_inicial_aurum.md','06_auditoria_segunda_aurum.md']){
 const original=await fs.readFile(file);
 const text=original.toString('utf8');
 const clean=text.replace(/`C:[^`\r\n]+skill_de_claude_auditor_de_historias_de_usuario\.md`/g,'`[material del curso consultado localmente, no redistribuido]`');
 if(clean===text)throw new Error('Expected exactly the course locator in '+file);
 const dest='docs/auditorias/'+file;await fs.writeFile(dest,clean);
 copies.push({original:file,original_sha256:hash(original),public_copy:dest,public_sha256:hash(Buffer.from(clean)),transformation:'Only the absolute personal locator of the course skill was replaced. Original retained locally.'});
}
await fs.writeFile('docs/auditorias/procedencia.json',JSON.stringify({copies},null,2)+'\n');
let guide=await fs.readFile('docs/guia_tecnica.md','utf8');
guide=guide.replace(/\]\((\d\d_[^)]+\.md)\)/g,'](../$1)').replace('../06_auditoria_segunda_aurum.md','auditorias/06_auditoria_segunda_aurum.md');
await fs.writeFile('docs/guia_tecnica.md',guide);
console.log(JSON.stringify({copies:copies.length,originals_changed:false}));
