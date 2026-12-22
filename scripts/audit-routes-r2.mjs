import assert from 'node:assert/strict';
import fs from 'node:fs';
import {moduleNames,sectionNames} from '../data/navigation.js';
const origin=process.env.AUDIT_ORIGIN||'http://127.0.0.1:3102';
const requests=[];
for(let m=1;m<=25;m++)for(let s=1;s<=17;s++)requests.push({m,s,path:'/lesson/'+m+'/'+s});
const errors=[],rows=[];
for(let offset=0;offset<requests.length;offset+=10){
 const batch=await Promise.all(requests.slice(offset,offset+10).map(async r=>{
  try{
   const response=await fetch(origin+r.path),html=await response.text();
   const h1=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
   const headings=[...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(x=>x[1]);
   assert.equal(response.status,200);assert.equal(h1,moduleNames[r.m-1]);
   assert.ok(headings.includes(sectionNames[r.s-1]),'Wrong section heading');
   assert.ok(!html.includes('Полноценные лаборатории, интерактивные схемы и виртуальные пациенты ещё не готовы.'));
   return {...r,status:200,headingsCorrect:true};
  }catch(e){errors.push({...r,error:e.message});return {...r,error:e.message};}
 }));rows.push(...batch);
}
const base=JSON.parse(fs.readFileSync('docs/science-r2/BASELINE.json','utf8'));
let media=0;
for(const path of Object.keys(base.file_sha256).filter(p=>p.startsWith('public/'))){
 const response=await fetch(origin+'/'+path.slice(7));assert.equal(response.status,200,path);media++;
}
const result={origin,checkedRoutes:rows.length,modules:25,sections:17,publicResources:media,errors,rows};
fs.writeFileSync(process.env.AUDIT_REPORT||'docs/science-r2/ROUTE_RESULTS.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({checkedRoutes:rows.length,publicResources:media,errors:errors.length}));
assert.equal(errors.length,0);
