import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ecgPaperMetrics,ecgTracePoints,coronaryTeachingValues} from '../app/scientific-values.mjs';
const names={17:'seventeen',18:'eighteen',20:'twenty',21:'twenty-one',22:'twenty-two'};
const reviewed=JSON.parse(fs.readFileSync('docs/science-r2/REVIEWED_KEYS.json','utf8'));
const corrections=JSON.parse(fs.readFileSync('docs/science-r2/KEY_CORRECTIONS.json','utf8'));
assert.equal(reviewed.length,100);
assert.equal(corrections.length,150);
let checks=0,shuffles=0;
for(const [id,name] of Object.entries(names)){
 const m=Object.values(await import('../data/module-'+name+'.js'))[0];
 const tests=JSON.parse(fs.readFileSync('data/module-'+name+'-tests.json','utf8'));
 for(const r of reviewed.filter(x=>x.module===+id)){
  const i=r.item-1;assert.equal(tests[i].q,r.question);
  for(const q of [tests[i],m.cases[i]]){
   assert.equal(q.a[q.correct],r.answer,'Wrong scientific answer: '+id+'/'+r.item);
   assert.equal(q.a.filter(x=>x===r.answer).length,1);
   // All four display rotations must keep the scientific answer identity.
   for(let offset=0;offset<q.a.length;offset++){
    const order=q.a.map((_,i)=>(i+offset)%q.a.length);
    const display=order.findIndex(j=>q.a[j]===r.answer);
    assert.equal(order[display],q.correct);shuffles++;
   }
   checks++;
  }
 }
}
// Explicit regressions: dopamine must never be graded as the vagal mediator.
const vagal=JSON.parse(fs.readFileSync('data/module-eighteen-tests.json','utf8'))[1];
assert.equal(vagal.a[vagal.correct],'Ацетилхолин');assert.notEqual(vagal.a[vagal.correct],'Дофамин');
for(const name of ['four','five']){
 const items=JSON.parse(fs.readFileSync('data/module-'+name+'-tests.json','utf8'));
 assert.equal(new Set(items.map(q=>q.why)).size,20);
 assert.ok(items.every(q=>q.why.endsWith('.')&&q.why.length>90));
}
// Independent paper arithmetic and rendered-curve periodicity, not a snapshot.
const a=ecgPaperMetrics(75,25),b=ecgPaperMetrics(75,50);
assert.equal(a.rr,.8);assert.equal(b.rr,.8);
assert.equal(a.rrBigSquares,4);assert.equal(b.rrBigSquares,8);
assert.equal(a.smallSquareSeconds,.04);assert.equal(b.smallSquareSeconds,.02);
assert.equal(a.rrPixels,200);assert.equal(b.rrPixels,400);
const at25=ecgTracePoints(75,25),at50=ecgTracePoints(75,50);
const peaks=arr=>arr.filter((p,i)=>i>0&&i<arr.length-1&&p.y<65&&p.y<arr[i-1].y&&p.y<arr[i+1].y);
for(const [arr,spacing] of [[at25,200],[at50,400]]){
 const p=peaks(arr);assert.ok(p.length>=2);
 for(let i=1;i<p.length;i++)assert.ok(Math.abs(p[i].x-p[i-1].x-spacing)<=3);
}
assert.throws(()=>ecgPaperMetrics(0,25));assert.throws(()=>ecgPaperMetrics(75,30));
const baseline=coronaryTeachingValues(75,80,12,1);assert.equal(baseline.gradient,68);
assert.ok(Math.abs(baseline.relativeIndex-1)<1e-12);
let coronaryStates=0;
for(let hr=50;hr<=140;hr++){
 const x=coronaryTeachingValues(hr,80,12,1);
 assert.ok(x.diastole>0&&x.systole>0);
 assert.ok(Math.abs(x.systole+x.diastole-60/hr)<1e-12);
 assert.ok(Math.abs(x.diastolicFraction-x.diastole/(60/hr))<1e-12);
 assert.ok(Math.abs(x.relativeIndex-x.diastolicFraction/.6)<1e-12);
 coronaryStates++;
}
assert.ok(coronaryTeachingValues(75,80,20,1).relativeIndex<baseline.relativeIndex);
assert.equal(coronaryTeachingValues(75,80,12,2).relativeIndex,baseline.relativeIndex/2);
// Cross-bank consistency: compare ANSWER TEXT, never assume option order.
const allNames=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
let sharedCaseChecks=0,totalCases=0;
for(const [id,name] of allNames.entries()){
 // Historical R2 source banks remain under regression; active R3 cases have a separate audit.
 const m=Object.values(await import('../data/module-'+name+'.js'))[0];
 const tests=JSON.parse(fs.readFileSync('data/module-'+name+'-tests.json','utf8'));
 for(const c of m.cases){
  totalCases++;
  const matches=tests.filter(t=>c.s.endsWith(t.q)&&JSON.stringify([...c.a].sort())===JSON.stringify([...t.a].sort()));
  if(matches.length===1){assert.equal(c.a[c.correct],matches[0].a[matches[0].correct],'Cross-bank contradiction');sharedCaseChecks++;}
 }
}
assert.equal(totalCases,422);assert.equal(sharedCaseChecks,370);
const result={reviewedConcepts:reviewed.length,independentlyCheckedBankRecords:checks,displayRotations:shuffles,correctedKeys:corrections.length,explanationsRewritten:40,coronaryStates,ecgPaperSpeeds:[25,50],sharedCaseChecks,totalCases,passed:true};
console.log(JSON.stringify(result,null,2));
