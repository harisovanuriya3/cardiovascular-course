const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),extraUI=read('extra-ui.js'),extraCSS=read('extra.css'),assessment=JSON.parse(read('assessment.json')),recordings=JSON.parse(read('recordings.json'));
const replaceOne=(s,a,b)=>{assert.equal(s.split(a).length,2,"Expected one: "+a.slice(0,140));return s.replace(a,()=>b)};
const names=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty_one','twenty_two','twenty_three','twenty_four','twenty_five'];
function patch(src){
 let s=src;
 s=replaceOne(s,'function LecturerVideo({full=false,module,section,theory}){',extraUI+'\nfunction LecturerVideo({full=false,module,section,theory}){');
 s=replaceOne(s,'parts=chunks(String(content));part=0;lang=idx;rate=speed;','parts=chunks(cp9r4Speakable(content,idx));part=0;lang=idx;rate=speed;');
 s=replaceOne(s,'const selector="h2,h3,h4,h5,p,li,dt,dd,summary,caption,figcaption,button.option,label,th,td";','const selector="h2,h3,h4,h5,p,li,dt,dd,summary,caption,figcaption,button.option,label,th,td,output,.valve-status,.mechanism-chain";');
 s=replaceOne(s,'const label=el.closest("[lang]")?.getAttribute("lang")||"ru";','const label=el.closest("[lang]")?.getAttribute("lang")||cp9eTag[idx];');
 s=replaceOne(s,'const t=(el.innerText||"").replace(/\\s+/g," ").trim();if(t)parts.push(t);','const t=(el.innerText||"").replace(/\\s+/g," ").trim();if(t&&!(idx===1&&/[А-Яа-яЁё]{4,}/.test(t)))parts.push(t);');
 const a='children: /*#__PURE__*/ (0,runtime/* jsxs */.FD)("div", {\n                                            className: "lesson-body",';
 s=replaceOne(s,a,'children: /*#__PURE__*/ (0,runtime/* jsxs */.FD)(CP9R4LessonBody, {\n                                            className: "lesson-body",');
 s=replaceOne(s,'h("p",{className:"avatar-note",children:rec&&full?', 'h(CP9R4VoiceHelp,{idx:lang,available,recorded:rec}),\n   h("p",{className:"avatar-note",children:rec&&full?');
 s=replaceOne(s,'rec&&!full?h("p",{className:"avatar-note",children:rec.title+" — "+rec.script}):null,','rec&&!full?h("p",{className:"avatar-note",children:rec.title+" — "+rec.script+(rec.synthetic?" — Синтезделген диктор дауысы; авторлық тексеру қажет.":"")}):null,');
 s=replaceOne(s,'h("h4",{children:n+". "+(q.s||q.q)}),','h("h4",{children:n+". "+(q.s||q.q)}),\n  h(CP9R4ItemAudio,{idx:ui,scope:bank+":"+q.id,question:cp9r4QuestionText(q.s||q.q,q.a,order),feedback:shown?cp9r4FeedbackText(q,ui):null}),');
 s=replaceOne(s,'onClick:()=>setChoice(j),children:String.fromCharCode(65+k)+". "+q.a[j]','onClick:()=>{cp9zActive?.stop();setChoice(j);},children:String.fromCharCode(65+k)+". "+q.a[j]');
 s=replaceOne(s,'const reveal=()=>{if(attempted&&!shown)setShown(true)};','const reveal=()=>{if(attempted&&!shown){cp9zActive?.stop();setShown(true)}};');
 s=replaceOne(s,'onClick:shown?()=>{setShown(false);setChoice(null);setWritten("")}:reveal','onClick:shown?()=>{cp9zActive?.stop();setShown(false);setChoice(null);setWritten("")}:reveal');
 s=replaceOne(s,'h("h3",{children:(i+1)+". "+(x.s||x.q)}),','h("h3",{children:(i+1)+". "+(x.s||x.q)}),\n h(CP9R4ItemAudio,{idx,scope:"quiz:"+moduleNumber+":"+x.sourceIndex,question:cp9r4QuestionText(x.s||x.q,x.a,x.order),feedback:reveal?cp9r4FeedbackText(x,idx):null}),');
 s=replaceOne(s,'onClick:()=>setValues(old=>old[i]!==undefined?old:{...old,[i]:j})','onClick:()=>{cp9zActive?.stop();setValues(old=>old[i]!==undefined?old:{...old,[i]:j});}');
 s=replaceOne(s,'function finish(){if(count!==list.length)return;','function finish(){if(count!==list.length)return;cp9zActive?.stop();');
 s=replaceOne(s,'function start(){setQuestions(shuffle(items.map','function start(){cp9zActive?.stop();setQuestions(shuffle(items.map');
 s=replaceOne(s,'onClick:()=>{setValues({});setFinished(false);if(exam)setStarted(false)}','onClick:()=>{cp9zActive?.stop();setValues({});setFinished(false);if(exam)setStarted(false)}');
 // Consent-sensitive control: never disclose a hidden solution to narration.
 s=replaceOne(s,'if (![0,1,2].includes(i) || i === cp9eLanguage) return;\n    cp9eLanguage = i;',
  'if (![0,1,2].includes(i) || i === cp9eLanguage) return;\n    cp9zActive?.stop();\n    cp9eLanguage = i;');
 s=s.replaceAll('https://cbs-histology02.oit.umn.edu/slidebox/09-cardiovascular-system.html','https://histologyguide.com/slidebox/09-cardiovascular-system.html');
 const additions=[
 [[1,8,25],{title:'NCBI Bookshelf — Physiology, Cardiac Output',url:'https://www.ncbi.nlm.nih.gov/books/NBK470455/'}],
 [[18,19,20,24],{title:'OpenStax — Homeostatic Regulation of the Vascular System',url:'https://openstax.org/books/anatomy-and-physiology-2e/pages/20-4-homeostatic-regulation-of-the-vascular-system'}],
 [[21],{title:'NCBI Bookshelf — Physiology, Coronary Circulation',url:'https://www.ncbi.nlm.nih.gov/books/NBK482413/'}],
 [[15],{title:'Michel, Woodcock & Curry — Understanding and extending the Starling principle',url:'https://pubmed.ncbi.nlm.nih.gov/32270491/'}]
 ];
 const marker='(0,client.createRoot)(document.getElementById("root"))';
 const data='\n// R4-CP1: audited assessment revisions, further checked references and new Kazakh excerpts.\n{const updates='+JSON.stringify(assessment)+',banks=['+names.map(x=>'module_'+x+'_tests_namespaceObject').join(',')+'];for(const [key,record] of Object.entries(updates)){const [m,n]=key.split("/").map(Number);for(const [i,L] of ["RU","EN","KZ"].entries()){const t=i?cp9rData.tests[m][L][n-1]:banks[m-1][n-1];if(JSON.stringify(t)!==JSON.stringify(record[L].before))throw Error("R4 assessment mismatch "+key+"/"+L);Object.assign(t,record[L].after)}}}\nObject.assign(cp9iRecordings,'+JSON.stringify(recordings)+');\nfor(const [modules,source] of '+JSON.stringify(additions)+'){for(const m of modules){const a=cp9fMechanisms[m].sources;if(!a.some(v=>v.url===source.url))a.push(source);}}\n';
 s=replaceOne(s,marker,data+marker);
 return s.replaceAll('R3–CP9-Z','R4–CP1').replaceAll('CP9-Z','R4-CP1')
 .replaceAll('7 записей на казахском; остальная озвучка зависит от голосов устройства. Вся базовая теория доступна на трёх языках. Часть дополнительных материалов, тесты и пациенты пока на русском.','10 казахских аудиофрагментов и приветствие; остальная озвучка зависит от голосов устройства. Основная теория, тесты и этапы пациентов доступны на трёх языках.')
 .replaceAll('7 entries in Kazakh; the rest of the voice acting depends on the voices of the device. All basic theory is available in three languages. Some additional materials, tests and patients are still in Russian.','Ten Kazakh excerpts and a welcome recording; other narration depends on device voices. Core theory, tests and patient stages are available in three languages.')
 .replaceAll('қазақ тілінде 7 жазба; қалған дауыс әрекеті құрылғының дауыстарына байланысты. Барлық негізгі теория үш тілде қол жетімді. Кейбір қосымша материалдар, сынақтар мен науқастар әлі де орыс тілінде.','Қазақша 10 аудиоүзінді және алғы сөз жазбасы; басқа мәтінді дыбыстау құрылғы дауыстарына байланысты. Негізгі теория, тесттер және пациент кезеңдері үш тілде қолжетімді.')
 .replaceAll('Сохранены 7 записей на казахском; чтение остальных текстов зависит от голосов устройства.','10 казахских аудиофрагментов теории и приветствие; другие тексты читаются доступными голосами устройства.')
 .replaceAll('Seven Kazakh recordings are preserved; speech for other texts depends on device voices.','Ten Kazakh theory excerpts and a welcome recording; other narration depends on device voices.')
 .replaceAll('Қазақ тіліндегі 7 жазба сақталған; басқа мәтіндерді дыбыстау құрылғы дауыстарына байланысты.','Қазақша теорияның 10 аудиоүзіндісі және алғы сөз жазбасы; басқа мәтіндер құрылғы дауыстарымен оқылады.');
}
function patchIndex(s){return s.replaceAll('R3–CP9-Z','R4–CP1').replaceAll('v=cp9z','v=r4cp1')}
module.exports={patch,patchIndex,extraCSS,recordings,assessment};

