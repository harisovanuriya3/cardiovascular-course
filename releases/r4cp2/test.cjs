const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),vm=require('node:vm');
const {JSDOM,VirtualConsole}=require('jsdom'),load=require('./load-course.cjs');
console.log('Loading source data');
const before=load(path.join(__dirname,'base/CP10C.html')),after=load(path.join(__dirname,'offline/Cardiovascular_R4_CP2_20261225.html'));
console.log('Loaded source data');
const plain=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(plain(a),plain(b)),d=after.data;
const report={version:'R4-CP2',baseline:'CP10C',scientificMergeCommit:'596a29670528b451cd88f81dd1cfc60afc4c14bd',checks:{},limitations:['Route and data checks do not constitute a complete expert scientific review of every paragraph.','Native browser playback and responsive visual checks are reported separately.','Lesson TTS depends on installed device voices; precise lip synchronization is limited to original welcome videos.']};
for(const key of ['raw','lessonTranslations','localizedCaseModules','cp9gMechanismCases','cp9hExpanded','anatomyItems'])same(before.data[key],d[key]);
const expectedTests=plain(before.data.tests),expectedLocalized=plain(before.data.cp9rData),updates=require('./vendor/r4cp1/assessment.json');
for(const [k,v] of Object.entries(updates)){const [m,n]=k.split('/').map(Number);for(const L of ['RU','EN','KZ']){const old=L==='RU'?expectedTests[m-1][n-1]:expectedLocalized.tests[m][L][n-1];same(old,v[L].before);Object.assign(old,v[L].after)}}
same(expectedTests,d.tests);same(expectedLocalized,d.cp9rData);report.checks.exactScientificRevisions=Object.keys(updates).length*3;
console.log('Compared educational content');
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'dist/asset-manifest.json'))),original=JSON.parse(fs.readFileSync(path.join(__dirname,'base/ASSET_HASHES.json')));
report.checks.originalAssetManifestFormat=Array.isArray(original)?'array':'object';
for(const [url,v] of Object.entries(manifest)){const b=fs.readFileSync(path.join(__dirname,'dist',url));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),v.sha256);assert.equal(b.length,v.bytes)}
// Original HTML embeds exactly these bytes; compare every original asset against the extracted distribution.
const source=fs.readFileSync(path.join(__dirname,'base/CP10C.html'),'utf8'),a=source.indexOf('const embedded=')+15,b=source.indexOf(';',a),embedded=JSON.parse(source.slice(a,b));
for(const [url,v]of Object.entries(embedded)){assert.deepEqual(fs.readFileSync(path.join(__dirname,'dist',url)),Buffer.from(v.base64,'base64'))}
report.checks.originalMediaPreserved=Object.keys(embedded).length;report.checks.totalAssets=Object.keys(manifest).length;
console.log('Compared original media');
report.checks.content={modules:25,sectionsPerModule:17,testsPerLanguage:0,casesPerLanguage:0,patientStagesPerLanguage:0,anatomyImages:d.anatomyItems.length};
function question(q){assert(q.q||q.s);assert(q.why);assert(Array.isArray(q.a)&&q.a.length>=2);assert(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.a.length);assert.equal(new Set(q.a.map(x=>x.trim())).size,q.a.length)}
for(let m=1;m<=25;m++){
 const data=d.completeModule(d.raw[m-1],m);assert.equal(data.patient.steps.length,6);report.checks.content.patientStagesPerLanguage+=6;
 for(const q of d.tests[m-1])question(q);report.checks.content.testsPerLanguage+=d.tests[m-1].length;
 for(const L of ['EN','KZ']){assert.equal(d.cp9rData.tests[m][L].length,d.tests[m-1].length);d.cp9rData.tests[m][L].forEach(question);assert.equal(d.cp9rData.patients[m][L].steps.length,6)}
 for(const p of [data.patient,...['EN','KZ'].map(L=>d.cp9rData.patients[m][L])])for(const s of p.steps){assert(s.q&&s.why);assert(s.choices[s.correct])}
 for(const q of d.localizedCaseModules[m]){assert.equal(q.prompt.length,3);assert.equal(q.explanation.length,3);for(let i=0;i<3;i++){assert(q.prompt[i]&&q.explanation[i]);assert(q.options[i][q.correct])}}
 report.checks.content.casesPerLanguage+=d.localizedCaseModules[m].length+d.cp9gMechanismCases[m].length;
}
new vm.Script(fs.readFileSync(path.join(__dirname,'dist/course.js'),'utf8'));report.checks.javascriptParses=true;
console.log('Validated data and syntax');
const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/not implemented/i.test(e.message))errors.push(e.message)});
const dom=new JSDOM('<div id="root"></div>',{url:'https://textbook.invalid/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});const w=dom.window,doc=w.document;
w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});w.scrollTo=()=>{};
let playing=null;w.HTMLMediaElement.prototype.play=function(){playing=this;this.onplaying?.();return Promise.resolve()};w.HTMLMediaElement.prototype.pause=function(){if(playing===this)playing=null};
console.log('Evaluating browser runtime');w.eval(fs.readFileSync(path.join(__dirname,'dist/course.js'),'utf8'));
console.log('Browser runtime evaluated');const tick=()=>new Promise(r=>setTimeout(r,0));
async function until(fn){for(let i=0;i<100;i++){if(fn())return;await tick()}throw Error('Render timeout '+w.location.hash)}
async function route(p){w.location.hash='#'+p;await until(()=>doc.documentElement.dataset.route===p&&doc.documentElement.dataset.ready==='true');await tick();assert(!doc.querySelector('[data-offline-error]'))}
async function language(i){const b=doc.querySelectorAll('.cp9k-top button')[i];assert(b,'Language button '+i);b.click();await tick();await tick()}
async function main(){
 console.log('Waiting for home');await until(()=>doc.querySelector('[data-author-welcome]'));console.log('Home ready');
 report.checks.renderedRoutes=0;report.checks.patientViews=0;report.checks.welcomeLanguages=0;report.checks.patientStageInteractions=0;const translationFlags=[];
 for(let i=0;i<3;i++){
  console.log('Checking language',i);await route('/');await language(i);await until(()=>doc.querySelector('[data-author-welcome]')?.getAttribute('data-author-welcome')===['RU','EN','KZ'][i]);
  let el=doc.querySelector('[data-author-welcome] video');assert(el.src.endsWith(['/welcome-author-ru.mp4','/welcome-author-en.mp4','/welcome-author-kk.mp4'][i]));assert.equal(el.muted,false);assert.equal(el.loop,false);
  doc.querySelector('[data-author-welcome] .primary-action').click();await tick();assert(playing===el,"Video must be playing");const transport=doc.querySelector('[data-author-welcome] .cp9z-transport');transport.querySelectorAll('button')[0].click();await tick();assert(playing===null,"Video must stop");transport.querySelectorAll('button')[1].click();await tick();assert(playing===el,"Video must be playing");report.checks.welcomeLanguages++;
  await route('/patients');assert(playing===null,"Video must stop");assert.equal(doc.querySelectorAll('[data-patient-portrait]').length,25);
  for(let m=1;m<=25;m++)for(let s=1;s<=17;s++){
   const p='/lesson/'+m+'/'+s;await route(p);assert.equal(doc.querySelectorAll('.cp10c-sections a').length,17,p);assert.equal(doc.querySelector('.cp10c-sections [aria-current="page"]')?.getAttribute('href'),'#'+p);assert(doc.querySelector('.lesson-body'),p);report.checks.renderedRoutes++;if(s===17){global.gc?.();console.log('Routes checked',report.checks.renderedRoutes);}
   if(i===1){const texts=[...doc.querySelectorAll('.lesson-body h2,.lesson-body h3,.lesson-body h4,.lesson-body p,.lesson-body li,.lesson-body dt,.lesson-body dd,.lesson-body label,.lesson-body button')].map(e=>e.textContent.trim()).filter(t=>/[А-Яа-яЁё]{4,}/.test(t));for(const text of new Set(texts))translationFlags.push({module:m,section:s,text});}
   if(s===11){const patient=doc.querySelector('[data-cp9p-patient]');assert(patient,p);assert.equal(patient.querySelector('[data-patient-portrait]').getAttribute('data-patient-portrait'),String(m));patient.querySelector('.toolbuttons button:last-child').click();await tick();for(let step=0;step<6;step++){assert(!patient.querySelector('.cp9v-patient-feedback'));const opts=patient.querySelectorAll(':scope > button.option');assert(opts.length>=2);opts[0].click();await tick();assert(patient.querySelector('.cp9v-patient-feedback'));assert([...patient.querySelectorAll(':scope > button.option')].every(b=>b.disabled));report.checks.patientStageInteractions++;if(step<5){patient.querySelector('.toolbuttons button:nth-child(2)').click();await tick()}}report.checks.patientViews++;}
  }
 }
 report.checks.consoleErrors=errors;assert.deepEqual(errors,[]);report.checks.englishCyrillicReviewFlags=translationFlags.length;report.status='PASS';fs.writeFileSync(path.join(__dirname,'audit/english-review-flags.json'),JSON.stringify(translationFlags,null,2));fs.writeFileSync(path.join(__dirname,'audit/verification.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));dom.window.close();
}
main().catch(e=>{console.error(e);dom.window.close();process.exitCode=1});
