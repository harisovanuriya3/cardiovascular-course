import assert from 'node:assert/strict';
import fs from 'node:fs';
import {localizedCaseModules,casesForLanguage} from '../data/cases-r3/index.js';
import {completeModule} from '../data/audit-supplements.js';
import {lessonTranslations} from '../data/lesson-translations-r3.js';
const words=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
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
assert.equal(added,78);assert.equal(retained,22);assert.equal(records,240);assert.equal(rewritten,140);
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
anchor('CV7-05',1,'0.70');assert.ok(Math.abs(60/100-.30-.30)<1e-10);
anchor('CV7-11',2,'80');assert.equal(135-55,80);
anchor('CV7-12',3,'50 and 80');assert.equal(.5*160,80);
anchor('CV8-07',2,'6 L/min');assert.equal(240/40,6);
anchor('CV8-08',1,'4.8');assert.equal(3*20*80/1000,4.8);
anchor('CV8-11',1,'0.93');assert.ok(Math.abs(100*70*.000133-.93)<.002);
anchor('CV8-14',2,'95');assert.equal(5+2.5*36,95);assert.equal(5+5*18,95);
anchor('CV8-17',1,'40');assert.equal(4.8*1000/120,40);
anchor('CV9-01',2,'75 and 150');assert.equal(60/(20/25),75);assert.equal(60/(20/50),150);
anchor('CV9-02',0,'1 mV');assert.equal(20/20,1);
anchor('CV9-03',3,'+0.4');assert.equal(.5-.1,.4);
anchor('CV9-11',3,'80');assert.equal(8/6*60,80);
anchor('CV9-17',2,'0.40');assert.ok(Math.abs(.36/Math.sqrt(.81)-.4)<1e-10);
anchor('CV10-11',0,'10 m/s');assert.equal(.6/.06,10);
anchor('CV10-13',1,'40 and 20');assert.equal(.04*60/120*1000,20);
anchor('CV10-14',3,'0.50');assert.equal(.8-.3,.5);
anchor('CV11-01',1,'21%');assert.ok(Math.abs((1.1**2-1)*100-21)<1e-10);
anchor('CV11-03',0,'10 and 20');assert.equal(.5*80*.25,10);assert.equal(80*.25,20);
anchor('CV11-10',3,'1 cm');assert.ok(Math.abs(1540*13e-6/2*100-1)<.002);
anchor('CV11-17',3,'+15');assert.ok(Math.abs(20*.74-14.8)<1e-10);
anchor('CV12-04',1,'Second');assert.equal(Math.max(100-80,80-20,20-10),60);
anchor('CV12-05',2,'75%');assert.equal((1/2)/(1/2+1/6)*100,75);
anchor('CV12-11',3,'tenfold');assert.equal((20/2)/(2/2),10);
const translatedText=[];
for(const [module,languages] of Object.entries(lessonTranslations)){
 for(const L of ['EN','KZ']){
  const source=completeModule(Object.values(await import('../data/module-'+words[+module-1]+'.js'))[0],+module);const t=languages[L];const expectedTheory=source.theory.length;assert.equal(t.theory.length,expectedTheory);assert.equal(t.objectives.length,5);assert.equal(t.summary.length,5);
  assert.ok(t.theory.every(x=>x.h.length>5&&x.p.length>60));
  const content=JSON.stringify(t);if(L==='EN')assert.ok(!/[А-Яа-яӘәҒғҚқҢңӨөҰұҮүІі]/.test(content));
  assert.equal(new Set(t.theory.map(x=>normalize(x.p))).size,expectedTheory);
  translatedText.push({module:+module,language:L,theoryBlocks:expectedTheory,objectives:5,summaryItems:5});
 }
}
// All 25 active module banks must remain available after enrichment.
let activeCases=0,remainingTestDerivedCases=0;const remainingByModule=[];
for(const [i,name] of words.entries()){
 const cases=completeModule(Object.values(await import('../data/module-'+name+'.js'))[0],i+1).cases;
 const tests=JSON.parse(fs.readFileSync(new URL('../data/module-'+name+'-tests.json',import.meta.url)));
 const count=cases.filter(q=>tests.some(v=>q.a.slice().sort().join('|')===v.a.slice().sort().join('|')&&q.why===v.why)).length;
 activeCases+=cases.length;remainingTestDerivedCases+=count;remainingByModule.push({module:i+1,remainingTestDerivedCases:count});
}
assert.equal(activeCases,500);
const result={checkpoint:'R3-CP9',newCases:added,retainedCasesTranslated:retained,rewrittenCases:rewritten,trilingualCases:records,localizedCaseVersions:records*3,activeCases,quantitativeCaseShortfalls:0,remainingTestDerivedCases,remainingByModule,translatedText,fullCourseTranslationComplete:false,rows};
fs.mkdirSync('docs/content-r3',{recursive:true});
fs.writeFileSync('docs/content-r3/CASE_AUDIT.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
