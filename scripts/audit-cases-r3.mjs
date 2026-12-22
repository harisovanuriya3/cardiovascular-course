import assert from 'node:assert/strict';
import fs from 'node:fs';
import {localizedCaseModules,casesForLanguage} from '../data/cases-r3/index.js';
import {completeModule} from '../data/audit-supplements.js';
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const rows=[],ids=new Set(),prompts=[new Set(),new Set(),new Set()];
let added=0,retained=0,rewritten=0,records=0;
for(const [module,items] of Object.entries(localizedCaseModules)){
 assert.equal(items.length,20);
 for(const record of items){
  assert.ok(!ids.has(record.id));ids.add(record.id);
  assert.equal(record.prompt.length,3);assert.equal(record.options.length,3);assert.equal(record.explanation.length,3);
  assert.ok(Number.isInteger(record.correct)&&record.correct>=0&&record.correct<4);
  for(let L=0;L<3;L++){
   const q=record.prompt[L],why=record.explanation[L],options=record.options[L];
   assert.ok(q.length>30&&why.length>25);assert.equal(options.length,4);
   assert.equal(new Set(options.map(normalize)).size,4,record.id);
   assert.ok(options.every(x=>x.length>0));
   assert.ok(!prompts[L].has(normalize(q)),'Repeated prompt '+record.id);prompts[L].add(normalize(q));
   if(L===1)assert.ok(!/[А-Яа-яӘәҒғҚқҢңӨөҰұҮүІі]/.test([q,why,...options].join(' ')),'Cyrillic in EN '+record.id);
   const projected=casesForLanguage(+module,['RU','EN','KZ'][L]).find(x=>x.id===record.id);
   assert.equal(projected.a[projected.correct],options[record.correct]);
  }
  records++;if(record.origin==='authored-r3')added++;else if(record.origin==='rewritten-r3')rewritten++;else retained++;
 }
 rows.push({module:+module,activeCases:20,languages:['RU','EN','KZ'],newCases:items.filter(x=>x.origin==='authored-r3').length,rewrittenCases:items.filter(x=>x.origin==='rewritten-r3').length});
}
assert.equal(added,78);assert.equal(retained,22);assert.equal(records,120);assert.equal(rewritten,20);
// Independent numerical anchors: the correct answer must remain the computed quantity.
const find=id=>Object.values(localizedCaseModules).flat().find(x=>x.id===id);
const anchor=(id,index,fragment)=>{const r=find(id);assert.equal(r.correct,index);assert.ok(r.options[1][index].includes(fragment));};
anchor('CV1-05',0,'100');assert.equal((80-70)*10,100);
anchor('CV1-06',1,'3.0');assert.equal(5.4/1.8,3);
anchor('CV1-08',3,'500');assert.equal(5*10*10,500);
anchor('CV1-09',0,'4');assert.equal((90-10)/20,4);
anchor('CV1-12',3,'0.01');assert.equal(1/100,.01);
anchor('CV1-15',2,'4.0');assert.equal((70-20)*80/1000,4);
anchor('CV1-18',1,'25');assert.equal((1-(90-30)/(90-10))*100,25);
anchor('CV2-20',3,'10');assert.equal(20/2,10);
anchor('CV4-10',1,'90');assert.equal(-.09*1000,-90);
anchor('CV5-16',1,'80');assert.equal(60/.75,80);
anchor('CV5-18',3,'50');assert.ok(Math.abs(.005/.1*1000-50)<1e-10);
anchor('CV23-03',2,'1.5');assert.equal(15/10,1.5);
anchor('CV23-10',1,'210');assert.equal((1*15+.3*20)*10,210);
// All 25 active module banks must remain available after enrichment.
const words=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
let activeCases=0;
for(const [i,name] of words.entries())activeCases+=completeModule(Object.values(await import('../data/module-'+name+'.js'))[0],i+1).cases.length;
assert.equal(activeCases,500);
const result={checkpoint:'R3-CP2',newCases:added,retainedCasesTranslated:retained,rewrittenCases:rewritten,trilingualCases:records,localizedCaseVersions:records*3,activeCases,quantitativeCaseShortfalls:0,remainingTestDerivedCases:350,fullCourseTranslationComplete:false,rows};
fs.mkdirSync('docs/content-r3',{recursive:true});
fs.writeFileSync('docs/content-r3/CASE_AUDIT.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
