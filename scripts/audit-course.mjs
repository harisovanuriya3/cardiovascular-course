import assert from 'node:assert/strict';
import fs from 'node:fs';
import {moduleNames,sectionNames} from '../data/navigation.js';
import {completeModule} from '../data/audit-supplements.js';
import {guide} from '../data/avatar-guide.js';
import {cardiacState} from '../app/cardiac-cycle-model.js';
const words=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
assert.equal(moduleNames.length,25);assert.equal(sectionNames.length,17);
const result=[];let totalTests=0,totalCases=0,totalPatient=0,duplicates=0,overlap=0,nearOverlap=0,validQuestions=0;
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
for(const [i,name] of words.entries()){
 const source=Object.values(await import('../data/module-'+name+'.js'))[0],l=completeModule(source,i+1),tests=JSON.parse(fs.readFileSync(new URL('../data/module-'+name+'-tests.json',import.meta.url)));
 const all=[...tests,...l.cases];assert.equal(tests.length,20);
 for(const q of all){assert.ok(q.s||q.q);assert.ok(q.why);assert.ok(q.a.length>=3);assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.a.length);assert.equal(new Set(q.a.map(norm)).size,q.a.length);validQuestions++;}
 assert.equal(l.patient.steps.length,6);for(const q of l.patient.steps){assert.ok(q.q&&q.why);assert.ok(q.choices.length>=3);assert.ok(q.correct>=0&&q.correct<q.choices.length);}
 for(const f of ['objectives','theory','pretest','summary','practice','cases','questions','glossary','media','references','progress'])assert.ok(l[f].length, name+' '+f);
 assert.ok(l.clinical&&l.patient.intro);
 for(const [j] of sectionNames.entries()){const g=guide(i+1,j+1);assert.equal(g.length,3);assert.ok(g.every(t=>t.length>50));}
 const testKeys=new Set(tests.map(q=>norm(q.s||q.q)));const caseKeys=new Set(l.cases.map(q=>norm(q.s||q.q)));
 duplicates+=tests.length-testKeys.size+l.cases.length-caseKeys.size;overlap+=[...caseKeys].filter(x=>testKeys.has(x)).length;
 nearOverlap+=l.cases.filter(q=>tests.some(v=>q.a.slice().sort().join("|")===v.a.slice().sort().join("|")&&q.why===v.why)).length;totalTests+=tests.length;totalCases+=l.cases.length;totalPatient+=l.patient.steps.length;result.push({module:i+1,theory:l.theory.length,tests:tests.length,cases:l.cases.length,patient:l.patient.steps.length,refs:l.references.length});
}
let stateChecks=0;
for(const preload of [0,50,100])for(const afterload of [0,50,100])for(const contractility of [0,50,100]){
 const settings={preload,afterload,contractility},a=cardiacState(0,settings),b=cardiacState(1,settings);
 for(const k of ['volume','ventricular','aortic','atrial'])assert.ok(Math.abs(a[k]-b[k])<1e-6);
 for(let i=0;i<=1000;i++){const t=i/1000,s=cardiacState(t,settings);
 assert.ok(s.volume>=s.esv-1e-8&&s.volume<=s.edv+1e-8&&s.stroke>0);
 if(t<.44||t>.88)assert.ok(s.atrial>=s.ventricular-1e-8);
 if(t>.54&&t<.78) assert.ok(s.ventricular>=s.aortic-1e-8);
 if(t>.44&&t<.54||t>.78&&t<.88)assert.ok(s.ventricular>=s.atrial-1e-8&&s.ventricular<=s.aortic+1e-8);
 if(t>=.44&&t<=.54)assert.ok(Math.abs(s.volume-s.edv)<1e-8);
 if(t>=.78&&t<=.88)assert.ok(Math.abs(s.volume-s.esv)<1e-8);
 stateChecks++;
 }
}
for(const f of ['author-motion-r716.mp4','author-welcome-poster-1-r716.jpg'])assert.ok(fs.statSync(new URL('../public/assets/lecturer/'+f,import.meta.url)).size>0);
console.log(JSON.stringify({modules:25,sections:17,routes:425,avatarGuides:1275,totalTests,totalCases,totalPatient,validQuestions,exactDuplicatesWithinBanks:duplicates,exactOverlapBetweenBanks:overlap,identicalOptionsAndExplanationAcrossBanks:nearOverlap,stateChecks,result},null,2));
