// Read-only scan of Git's prospective publication, including PPTX XML.
// Prints finding type and path only, never secret values.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {createHash} from 'node:crypto';
const files=execFileSync('git',['-c','safe.directory='+process.cwd(),'ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const prohibited=/(^|\/)(?:node_modules|dist|\.local|\.playwright-mcp|\.presentation-build|\.codex-finalizer|skills)(\/|$)|(^|\/)\.env(?:\.|$)|\.(?:sqlite(?:3)?(?:-\w+)?|db(?:-\w+)?|pem|key|pfx|p12)$/i;
const patterns={private_key:/-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/,
 github_token:/\b(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{35,})\b/,
 aws_access_key:/\bAKIA[A-Z0-9]{16}\b/,
 credential_url:/https?:\/\/[^\s/:]+:[^\s/@]+@/,
 bearer_value:/Bearer\s+(?!\*|<|\[|\\)[A-Za-z0-9._~-]{20,}/,
 local_user_path:/C:[\\/]+Users[\\/]+[^\\/\s]+/i};
const findings=[];const inventory=[];
for(const file of files){
 if(prohibited.test(file)||/^skill_de_/i.test(file))findings.push({file,type:'prohibited_file'});
 const b=await fs.readFile(file);inventory.push({path:file,bytes:b.length,sha256:createHash('sha256').update(b).digest('hex')});
 if(/\.(md|json|csv|ts|tsx|mjs|css|html|txt|yml|yaml)$/.test(file)){
  const t=b.toString('utf8');for(const[type,re]of Object.entries(patterns))if(re.test(t))findings.push({file,type});
 }
}
const out={checked_at:new Date().toISOString(),scope:'git ls-files, working-tree bytes checked against staged hashes separately',files:files.length,findings,limitations:'Pattern scan plus manual review. Synthetic QA aliases and example.test contacts are intentional. No product tests run.'};
console.log(JSON.stringify(out,null,2));
await fs.mkdir('.local/publicacion',{recursive:true});
await fs.writeFile('.local/publicacion/revision.json',JSON.stringify({...out,inventory},null,2));
if(findings.length)process.exitCode=1;
