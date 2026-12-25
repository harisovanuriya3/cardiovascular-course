const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=__dirname,read=p=>fs.readFileSync(path.join(root,p),'utf8'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const {patch,extraCSS}=require('./vendor/r4cp1/patch.cjs');
let html=patch(read('base/CP10C.html'));
const once=(a,b)=>{assert.equal(html.split(a).length,2,'Unique patch: '+a.slice(0,100));html=html.replace(a,()=>b)};
once('let cp9zActive=null;','let cp9zActive=null;\nwindow.addEventListener("hashchange",()=>cp9zActive?.stop());');
once('function LecturerVideo({full=false,module,section,theory}){',read('runtime/r4cp2.js')+'\nfunction R4CP2LessonLecturer({full=false,module,section,theory}){');
once('  motion(el){const t=take("video",el);animate(t);publish("playing");},',`  nativeVideo(src,el){
   const t=take("recording",null);
   if(!el){finish(t,"error");return;}
   try{audio=el;audio.src=globalThis.__CARDIO_ASSET__(src);audio.muted=false;audio.loop=false;audio.playbackRate=1;
    audio.onended=()=>finish(t,"done");audio.onerror=()=>finish(t,"error");audio.onplaying=()=>{if(t===token&&!paused){clearWatch();publish("playing");}};
    publish("loading");arm(t,12000);audio.play()?.catch(()=>finish(t,"error"));
   }catch{finish(t,"error");}
  },
  motion(el){const t=take("video",el);animate(t);publish("playing");},`);
once("'data-cp9p-patient':moduleNumber,children:[","'data-cp9p-patient':moduleNumber,children:[h(R4CP2PatientPortrait,{moduleNumber,idx}),");
once('children:[h("span",{className:"cp9k-hubnumber"','children:[path==="/patients"?h(R4CP2PatientPortrait,{moduleNumber:x.n,idx:i,compact:true}):null,h("span",{className:"cp9k-hubnumber"');
once('children:[h("a",{href:dest(s===1?', 'children:[m===1&&s===1?h("span",{"aria-disabled":true,children:tr("← Назад","← Previous","← Алдыңғы")}):h("a",{href:dest(s===1?');
once('}),h("a",{href:dest(s===17?', '}),m===25&&s===17?h("span",{"aria-disabled":true,children:tr("Далее →","Next →","Келесі →")}):h("a",{href:dest(s===17?');
for(const v of ['R3–CP10-C','R3–CP10-B','R4–CP1','CP10-C','CP10-B','R4-CP1'])html=html.replaceAll(v,v.includes('–')?'R4–CP2':'R4-CP2');
once('                                title,\n                                cp9rUI(": модули "),','                                cp9rUI(title),\n                                cp9rUI(": модули "),');
const translations={
 'Схема сердечной мышцы и электрического возбуждения':{EN:'Cardiac muscle and electrical excitation diagram',KZ:'Жүрек бұлшықеті мен электрлік қозудың сызбасы'},
 'Фонокардиография: синхронизация S1, S2 и фаз цикла (интерактив на этой странице)':{EN:'Phonocardiography: synchronising S1, S2 and cardiac cycle phases (interactive on this page)',KZ:'Фонокардиография: S1, S2 және жүрек циклі фазаларын сәйкестендіру (осы беттегі интерактив)'},
 'Основа: строение и возбуждение':{EN:'Foundations: structure and excitation',KZ:'Негіздері: құрылым және қозу'},
 'Сердце как насос и его исследование':{EN:'The cardiac pump and its assessment',KZ:'Жүректің сорғылық қызметі және оны зерттеу'},
 'Сосуды, обмен и венозный возврат':{EN:'Vessels, exchange and venous return',KZ:'Қан тамырлары, алмасу және веналық қайту'},
 'Регуляция кровообращения':{EN:'Regulation of circulation',KZ:'Қанайналымның реттелуі'},
 'Органный кровоток и интеграция':{EN:'Regional blood flow and integration',KZ:'Ағзалық қан ағымы және интеграция'},
 'Маршрут обучения':{EN:'Learning pathway',KZ:'Оқу бағыты'},
 'Начните с целей, затем прочитайте теорию и измените один параметр в модели. Объясните результат физиологическим механизмом и проверьте себя. Для повторения используйте краткие итоги и глоссарий.':{EN:'Start with the objectives, read the theory, then change one parameter in the model. Explain the result using the physiological mechanism and test your understanding. Use the summaries and glossary for revision.',KZ:'Оқу мақсаттарынан бастаңыз, теорияны оқып, содан кейін модельдің бір параметрін өзгертіңіз. Нәтижені физиологиялық механизм арқылы түсіндіріп, түсінігіңізді тексеріңіз. Қайталау үшін қысқаша қорытындылар мен глоссарийді пайдаланыңыз.'}
};
const mediaStart=html.indexOf('(l.media || []).map('),mediaEnd=html.indexOf('children: v.title',mediaStart);assert(mediaStart>0&&mediaEnd>mediaStart);html=html.slice(0,mediaEnd)+html.slice(mediaEnd).replace('children: v.title','children: cp9rUI(v.title)');
once('function EchoLab() {\n useCourseLanguage();','function EchoLab() {\n const [echoLang]=useCourseLanguage();');
once('`УО = ${sv} мл. ФВ = ${ef}%. Измеряемые объёмы зависят от метода и геометрии.`', '[`УО = ${sv} мл. ФВ = ${ef}%. Измеряемые объёмы зависят от метода и геометрии.`,`SV = ${sv} mL. EF = ${ef}%. Measured volumes depend on the method and geometry.`,`Соққылық көлем = ${sv} мл. Айдау фракциясы = ${ef}%. Өлшенген көлемдер әдіс пен геометрияға тәуелді.`][echoLang]');
once('`Площадь LVOT ≈ ${area.toFixed(2)} см². Теоретический УО ≈ ${flow.toFixed(1)} мл. Проекция VTI вдоль луча ≈ ${observed} см; соответствующая оценка УО без угловой поправки ≈ ${values.projectedStrokeVolume.toFixed(1)} мл; при 90° Doppler-компонент стремится к нулю.`','[`Площадь LVOT ≈ ${area.toFixed(2)} см². Теоретический УО ≈ ${flow.toFixed(1)} мл. Проекция VTI вдоль луча ≈ ${observed} см; соответствующая оценка УО без угловой поправки ≈ ${values.projectedStrokeVolume.toFixed(1)} мл; при 90° Doppler-компонент стремится к нулю.`,`LVOT area ≈ ${area.toFixed(2)} cm². Theoretical SV ≈ ${flow.toFixed(1)} mL. VTI projected along the beam ≈ ${observed} cm; the corresponding SV estimate without angle correction ≈ ${values.projectedStrokeVolume.toFixed(1)} mL. At 90°, the Doppler component approaches zero.`,`LVOT ауданы ≈ ${area.toFixed(2)} см². Теориялық соққылық көлем ≈ ${flow.toFixed(1)} мл. Сәуле бойындағы VTI проекциясы ≈ ${observed} см; бұрыштық түзетусіз соққылық көлем бағасы ≈ ${values.projectedStrokeVolume.toFixed(1)} мл. 90° бұрышта Допплер компоненті нөлге ұмтылады.`][echoLang]');
once('(0,client.createRoot)(document.getElementById("root"))','Object.assign(cp9rUIRegistry,'+JSON.stringify(translations)+');\n(0,client.createRoot)(document.getElementById("root"))');
html=html.replaceAll('24 December 2026. Core learning materials','25 December 2026. Core learning materials');
const assets=path.join(root,'dist/assets');fs.mkdirSync(path.join(assets,'patients'),{recursive:true});
fs.copyFileSync(path.join(root,'base/patient-portraits.png'),path.join(assets,'patients/patient-portraits.png'));
const files=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else files.push(p)}}walk(assets);
const manifest={},embedded={};for(const p of files.sort()){const b=fs.readFileSync(p),url='/'+path.relative(path.join(root,'dist'),p).split(path.sep).join('/'),ext=path.extname(p);const type={'.mp4':'video/mp4','.mp3':'audio/mpeg','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'}[ext]||'application/octet-stream';manifest[url]={bytes:b.length,sha256:sha(b),type};embedded[url]={type,base64:b.toString('base64')}}
const styles=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n')+'\n'+extraCSS+'\n'+read('runtime/r4cp2.css');
const start=html.indexOf('(() => { // webpackBootstrap');assert(start>0,'Webpack start');const end=html.lastIndexOf('</script>');let bundle=html.slice(start,end);
const boot='globalThis.__CARDIO_ASSET__=p=>p;globalThis.__CARDIO_ASSET_MANIFEST__='+JSON.stringify(manifest)+';\n';
fs.writeFileSync(path.join(root,'dist/course.js'),boot+bundle);fs.writeFileSync(path.join(root,'dist/styles.css'),styles);
const shell='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Сердечно-сосудистая физиология · R4–CP2</title><link rel="stylesheet" href="/styles.css"></head><body><div id="root"></div><script src="/course.js"></script></body></html>';
fs.writeFileSync(path.join(root,'dist/index.html'),shell);fs.writeFileSync(path.join(root,'dist/asset-manifest.json'),JSON.stringify(manifest,null,2));
const offlineBoot='const embedded='+JSON.stringify(embedded)+';const cache=new Map();globalThis.__CARDIO_ASSET__=p=>{if(!embedded[p])return p;if(!cache.has(p)){const v=embedded[p],b=Uint8Array.from(atob(v.base64),c=>c.charCodeAt(0));cache.set(p,URL.createObjectURL(new Blob([b],{type:v.type})));}return cache.get(p)};globalThis.__CARDIO_ASSET_MANIFEST__='+JSON.stringify(manifest)+';\n';
fs.mkdirSync(path.join(root,'offline'),{recursive:true});fs.writeFileSync(path.join(root,'offline/Cardiovascular_R4_CP2_20261225.html'),shell.replace('<link rel="stylesheet" href="/styles.css">','<style>'+styles+'</style>').replace('<script src="/course.js"></script>',()=>'<script>'+offlineBoot+bundle+'</script>'));
fs.writeFileSync(path.join(root,'audit/assets.json'),JSON.stringify(manifest,null,2));console.log(JSON.stringify({version:'R4-CP2',assets:files.length,courseBytes:Buffer.byteLength(boot+bundle),offlineBytes:fs.statSync(path.join(root,'offline/Cardiovascular_R4_CP2_20261225.html')).size}));
