// CP9-Z: coordinated controls for existing device narration and recorded media.
let cp9zActive=null;
const cp9zLabels=[
 {guide:"Краткое сопровождение",read:"Читать текст раздела",readAudio:"Текст — только аудио",pause:"Пауза",resume:"Продолжить",stop:"Остановить",test:"Проверить голос",question:"Озвучить вопрос и варианты",intro:"Озвучить ситуацию",feedback:"Озвучить объяснение",branch:"Озвучить дополнительный вопрос",ready:"Готово к воспроизведению.",loading:"Ожидаем начало воспроизведения…",playing:"Воспроизводится",paused:"Пауза.",done:"Воспроизведение завершено.",stopped:"Воспроизведение остановлено.",missing:"Голос для этого языка не найден. Проверьте языковые голоса в настройках устройства, затем нажмите кнопку снова.",empty:"Откройте нужный блок текста и повторите.",error:"Не удалось воспроизвести речь. Проверьте звук, выберите другой доступный голос и попробуйте снова.",fallback:"Сохранённый голос недоступен, выбран другой голос этого языка.",record:"Запись приветствия",device:"Голос устройства",note:"Озвучка раздела читает доступный видимый текст; закрытые ответы не раскрываются. Для отдельного вопроса пациента используйте кнопки внутри сценария.",patient:"Озвучивание этапа",voiceNote:"Голоса устройства зависят от браузера и установленных языков. Выберите голос здесь или в настройках устройства."},
 {guide:"Brief guide",read:"Read lesson text",readAudio:"Read text — audio only",pause:"Pause",resume:"Resume",stop:"Stop",test:"Preview voice",question:"Read question and options",intro:"Read scenario",feedback:"Read explanation",branch:"Read follow-up question",ready:"Ready to play.",loading:"Waiting for playback…",playing:"Playing",paused:"Paused.",done:"Playback finished.",stopped:"Playback stopped.",missing:"No voice for this language is available. Enable the corresponding language voice on your device and press play again.",empty:"Open the relevant text block and try again.",error:"Playback failed. Check audio, select another available voice and try again.",fallback:"The saved voice is unavailable; another voice of this language was selected.",record:"Recorded welcome",device:"Device voice",note:"Lesson narration reads available visible text; closed answers stay hidden. Use the scenario's own controls for individual patient questions.",patient:"Step narration",voiceNote:"Device voices depend on your browser and installed languages. Select a voice here or in device settings."},
 {guide:"Қысқаша сүйемелдеу",read:"Бөлім мәтінін оқу",readAudio:"Мәтін — тек аудио",pause:"Кідірту",resume:"Жалғастыру",stop:"Тоқтату",test:"Дауысты тексеру",question:"Сұрақ пен нұсқаларды оқу",intro:"Жағдайды оқу",feedback:"Түсіндірмені оқу",branch:"Қосымша сұрақты оқу",ready:"Ойнатуға дайын.",loading:"Ойнатудың басталуы күтілуде…",playing:"Ойнатылуда",paused:"Кідіртілді.",done:"Ойнату аяқталды.",stopped:"Ойнату тоқтатылды.",missing:"Бұл тілге сәйкес дауыс табылмады. Құрылғы параметрлерінде қажетті тілдің дауысын қосып, қайта басыңыз.",empty:"Қажетті мәтін блогын ашып, қайта көріңіз.",error:"Дыбыстау мүмкін болмады. Дыбысты тексеріп, басқа қолжетімді дауысты таңдап, қайталаңыз.",fallback:"Сақталған дауыс қолжетімсіз, осы тілдің басқа дауысы таңдалды.",record:"Алғы сөздің жазбасы",device:"Құрылғы дауысы",note:"Бөлімді дыбыстау көрініп тұрған мәтінді оқиды; жабық жауаптар ашылмайды. Пациент сұрақтарын сценарийдегі жеке батырмалар арқылы тыңдаңыз.",patient:"Кезеңді дыбыстау",voiceNote:"Құрылғы дауыстары браузер мен орнатылған тілдерге байланысты. Дауысты осы жерде немесе құрылғы параметрлерінде таңдаңыз."}
];
const cp9zWelcomeRecords={2:{path:"/assets/lecturer/welcome-kk-cp9z.mp3",title:"Қазақша алғы сөз — синтезделген диктор дауысы"}};
function cp9zPatientText(kind,idx,intro,step,num,total,answer){
 const l=cp9zLabels[idx],tr=(...x)=>x[idx],head=tr("Этап ","Step ","Кезең ")+num+" / "+total+". ";
 if(kind==="intro")return intro;
 if(kind==="feedback")return answer===undefined?null:[answer===step.correct?tr("Верно.","Correct.","Дұрыс."):tr("Неверно.","Incorrect.","Қате."),tr("Правильный ответ: ","Correct answer: ","Дұрыс жауап: ")+step.choices[step.correct]+".",step.why].join(" ");
 return head+step.q+" "+step.choices.map((x,j)=>String.fromCharCode(65+j)+". "+x).join(". ");
}
function cp9zReadVisible(panel,idx){
 const body=panel?.parentElement?.querySelector(".lesson-body");if(!body)return "";
 const selector="h2,h3,h4,h5,p,li,dt,dd,summary,caption,figcaption,button.option,label,th,td";
 const wanted=langs[idx].slice(0,2),parts=[];
 for(const el of body.querySelectorAll(selector)){
   if(!el.getClientRects().length||el.closest('[hidden],[aria-hidden="true"],.toolbuttons,.mechanism-sources,.voice-settings,.author-panel,.cp9z-voice,.cp9v-patient-feedback,.cp9w-branch,.cp9z-patient-audio'))continue;
   if(el.closest("details:not([open])")&&!el.closest("summary"))continue;
   if(el.parentElement?.closest(selector))continue;
   const label=el.closest("[lang]")?.getAttribute("lang")||"ru";if(label.toLowerCase().split(/[-_]/)[0]!==wanted)continue;
   const t=(el.innerText||"").replace(/\s+/g," ").trim();if(t)parts.push(t);
 }
 return parts.join(". ");
}
function cp9zController(onState,env=globalThis){
 let token=0,kind="",audio=null,video=null,utterance=null,watch=null,paused=false,parts=[],part=0,lang=0,voice=null,rate=1,fallback=false;
 const synth=()=>env.speechSynthesis||env.window?.speechSynthesis;
 const publish=(code,more={})=>onState({code,part,total:parts.length,fallback,...more});
 function clearWatch(){if(watch!==null){env.clearTimeout(watch);watch=null;}}
 function release(){if(cp9zActive===api)cp9zActive=null;}
 function halt(notify=true,code="stopped"){
  const owns=cp9zActive===api;token++;clearWatch();paused=false;
  if(owns&&kind==="speech")try{synth()?.cancel();synth()?.resume();}catch{}
  if(audio){audio.onended=audio.onerror=audio.onplaying=null;try{audio.pause();audio.currentTime=0;}catch{}audio=null;}
  try{video?.pause();}catch{}video=null;utterance=null;kind="";release();
  if(notify)publish(code);
 }
 function take(type,motion){
  if(cp9zActive&&cp9zActive!==api)cp9zActive.stop(true);
  halt(false);cp9zActive=api;kind=type;video=motion||null;parts=[];part=0;fallback=false;return token;
 }
 function finish(t,code){if(t!==token)return;halt(true,code);}
 function animate(t){if(!video)return;try{if(!video.getAttribute("src"))video.src=globalThis.__CARDIO_ASSET__("/assets/lecturer/author-motion-r716.mp4");const p=video.play();p?.catch(()=>{if(t===token)try{video.pause();}catch{}});}catch{}}
 function arm(t,ms){clearWatch();if(typeof env.setTimeout==="function")watch=env.setTimeout(()=>finish(t,"error"),ms);}
 function speakNext(t){
  if(t!==token||paused)return;
  if(part>=parts.length){finish(t,"done");return;}
  const current=parts[part],C=env.SpeechSynthesisUtterance||env.window?.SpeechSynthesisUtterance,s=synth();
  if(!C||!s){finish(t,"missing");return;}
  try{
   const u=new C(current);utterance=u;u.lang=langs[lang];u.voice=voice;u.rate=rate;u.pitch=1;u.volume=1;
   u.onstart=()=>{if(t!==token||paused)return;publish("playing");arm(t,Math.max(18000,current.length*180+7000));};
   u.onend=()=>{if(t!==token||utterance!==u)return;clearWatch();utterance=null;part++;speakNext(t);};
   u.onerror=()=>{if(t===token&&utterance===u)finish(t,"error");};
   publish("loading");arm(t,8000);s.speak(u);
  }catch{finish(t,"error");}
 }
 const api={
  stop:halt,
  speech(content,idx,choice,speed,motion){
   const t=take("speech",motion),s=synth(),C=env.SpeechSynthesisUtterance||env.window?.SpeechSynthesisUtterance;
   if(!content||!String(content).trim()){finish(t,"empty");return;}
   if(!s||!C){finish(t,"missing");return;}
   let voices=[];try{voices=ranked(s.getVoices()||[],idx);}catch{}
   voice=voices.find(v=>v.voiceURI===choice)||voices[0];if(!voice){finish(t,"missing");return;}
   fallback=Boolean(choice&&voice.voiceURI!==choice);parts=chunks(String(content));part=0;lang=idx;rate=speed;
   try{s.resume();}catch{}animate(t);speakNext(t);
  },
  recording(src,speed,motion){
   const t=take("recording",motion);
   try{
    const A=env.Audio||env.window?.Audio;if(!A){finish(t,"error");return;}audio=new A();audio.preload="auto";audio.src=globalThis.__CARDIO_ASSET__(src);audio.playbackRate=speed;
    audio.onended=()=>finish(t,"done");audio.onerror=()=>finish(t,"error");audio.onplaying=()=>{if(t===token){clearWatch();publish("playing");}};
    publish("loading");arm(t,12000);animate(t);const p=audio.play();p?.catch(()=>finish(t,"error"));
   }catch{finish(t,"error");}
  },
  motion(el){const t=take("video",el);animate(t);publish("playing");},
  pause(){
   if(cp9zActive!==api||paused||!kind)return;paused=true;clearWatch();try{if(kind==="speech")synth()?.pause();else audio?.pause();video?.pause();}catch{}publish("paused");
  },
  resume(){
   if(cp9zActive!==api||!paused)return;paused=false;const t=token;
   try{if(kind==="speech"){synth()?.resume();if(!utterance)speakNext(t);else arm(t,Math.max(18000,(parts[part]||"").length*180+7000));}else if(audio){audio.play()?.catch(()=>finish(t,"error"));}animate(t);publish("playing");}catch{finish(t,"error");}
  }
 };
 return api;
}
function useCP9ZAudio(scope){
 const [status,setStatus]=react.useState({code:"ready"}),ref=react.useRef(null);
 if(!ref.current)ref.current=cp9zController(setStatus);
 const control=ref.current;
 react.useEffect(()=>{setStatus({code:"ready"});return ()=>control.stop(false);},[scope,control]);
 return [status,control];
}
function CP9ZPlaybackControls({status,control,idx}){
 const h=runtime.Y,hs=runtime.FD,l=cp9zLabels[idx],active=["loading","playing","paused"].includes(status.code);
 return hs("div",{className:"cp9z-playback",children:[
  hs("div",{className:"cp9z-transport",children:[
   h("button",{type:"button",disabled:!active||status.code==="paused",onClick:()=>control.pause(),children:l.pause}),
   h("button",{type:"button",disabled:status.code!=="paused",onClick:()=>control.resume(),children:l.resume}),
   h("button",{type:"button",disabled:!active,onClick:()=>control.stop(),children:l.stop})
  ]}),
  h("p",{role:"status","aria-live":"polite",className:"cp9z-state",children:(l[status.code]||l.ready)+(status.total>0&&active?" · "+Math.min(status.part+1,status.total)+"/"+status.total:"")+(status.fallback?" · "+l.fallback:"")})
 ]});
}
function CP9ZPatientAudio({idx,scope,buttons}){
 const h=runtime.Y,hs=runtime.FD,l=cp9zLabels[idx],[status,control]=useCP9ZAudio(scope+":"+idx);
 return hs("div",{className:"cp9z-voice cp9z-patient-audio",lang:cp9eTag[idx],"aria-label":l.patient,children:[
  hs("div",{className:"cp9z-transport",children:buttons.filter(x=>x[1]).map(([label,content])=>h("button",{type:"button",onClick:()=>control.speech(content,idx,cp9iLoadVoice(idx),1,null),children:label},label))}),
  h(CP9ZPlaybackControls,{status,control,idx})
 ]});
}
function LecturerVideo({full=false,module,section,theory}){
 const [lang,setLang]=useCourseLanguage(),[voices,setVoices]=react.useState([]),[choice,setChoice]=react.useState(""),[rate,setRate]=react.useState(1);
 const video=react.useRef(null),panel=react.useRef(null),[status,control]=useCP9ZAudio(String(full)+":"+module+":"+section+":"+lang);
 const t=ui[lang],l=cp9zLabels[lang],h=runtime.Y,hs=runtime.FD;
 react.useEffect(()=>{const s=window.speechSynthesis,update=()=>setVoices(s?.getVoices()||[]);update();s?.addEventListener?.("voiceschanged",update);return()=>s?.removeEventListener?.("voiceschanged",update);},[]);
 react.useEffect(()=>{setChoice(full?cp9uLoadWelcomeVoice(lang):cp9iLoadVoice(lang));},[lang,full]);
 const rec=full?cp9zWelcomeRecords[lang]:lang===2&&section===3?cp9iRecordings[module]:null;
 const text=full?welcome[lang]:guide(module,section)[lang],available=ranked(voices,lang);
 const mechanism=(section===3||section===12)?cp9fNarration(module,lang):null,localized=theory?cp9eText(module,"theory",lang,theory):null;
 const theoryText=section===3?[cp9hNarration(module,lang),localized&&!localized.pending?localized.items.map(v=>v.h+". "+v.p).join(" "):null,mechanism].filter(Boolean).join(" "):null;
 const speech=(content,motion)=>control.speech(content,lang,choice,rate,motion?video.current:null);
 const guidePlay=motion=>rec?control.recording(rec.path,rate,motion?video.current:null):speech(text,motion);
 const read=motion=>speech(theoryText||cp9zReadVisible(panel.current,lang),motion);
 const btn=(label,fn,primary=false)=>h("button",{type:"button",className:primary?"primary-action":undefined,onClick:fn,children:label},label);
 return hs("section",{className:"author-panel",ref:panel,lang:cp9eTag[lang],"aria-label":t.title,children:[
  h("div",{className:"author-picture",children:h("video",{ref:video,muted:true,loop:true,playsInline:true,preload:"none",poster:globalThis.__CARDIO_ASSET__("/assets/lecturer/author-welcome-poster-1-r716.jpg"),"aria-label":t.name})}),
  hs("div",{className:"author-content",children:[
   h("h2",{children:full?t.title.split(" / ")[0]:t.title.split(" / ").at(-1)}),h("strong",{children:t.name}),
   h("div",{className:"language-tabs","aria-label":"Language",children:names.map((n,i)=>h("button",{"aria-pressed":lang===i,onClick:()=>{control.stop();setLang(i);},children:n},n))}),
   h("p",{children:text}),rec&&!full?h("p",{className:"avatar-note",children:rec.title+" — "+rec.script}):null,
   hs("div",{className:"author-actions",children:[
    btn(rec?(full?["▶ Смотреть и слушать запись","▶ Watch and listen to recording","▶ Жазбаны көру және тыңдау"][lang]:["▶ Смотреть и слушать фрагмент","▶ Watch and listen to excerpt","▶ Үзіндіні көру және тыңдау"][lang]):t.listen,()=>guidePlay(true),true),btn(rec?["♪ Слушать запись","♪ Listen to recording","♪ Жазбаны тыңдау"][lang]:t.audio,()=>guidePlay(false)),
    rec?btn(l.device,()=>speech(text,false)):null,
    btn(t.preview,()=>control.motion(video.current)),
    !full?btn(section===3?t.course:l.read,()=>read(true)):null,
    !full?btn(l.readAudio,()=>read(false)):null,
    mechanism?btn(["Озвучить механизм","Listen to mechanism","Механизмді тыңдау"][lang],()=>speech(mechanism,true)):null,
    btn(l.test,()=>speech(welcome[lang].split(/[.!?](?=\s|$)/)[0]+".",false))
   ]}),
   h(CP9ZPlaybackControls,{status,control,idx:lang}),
   hs("div",{className:"voice-settings",children:[
    hs("label",{children:[t.voice+" ",h("select",{value:choice,onChange:e=>{control.stop();setChoice(e.target.value);(full?cp9uSaveWelcomeVoice:cp9iSaveVoice)(lang,e.target.value);},children:[h("option",{value:"",children:["Авто — лучший доступный","Auto — best available","Авто — ең қолайлы дауыс"][lang]}),choice&&!available.some(v=>v.voiceURI===choice)?h("option",{value:choice,children:l.fallback}):null,...available.map(v=>h("option",{value:v.voiceURI,children:v.name},v.voiceURI))]})]}),
    hs("label",{children:[t.rate+" ",h("select",{value:rate,onChange:e=>{control.stop();setRate(+e.target.value);},children:[.8,.9,1,1.1,1.2].map(v=>h("option",{value:v,children:v+"×"},v))})]})
   ]}),
   h("p",{className:"avatar-note",children:rec&&full?rec.title+". "+["Запись создана синтетическим диктором, это не запись голоса автора.","This recording uses a synthetic narrator, not the author’s recorded voice.","Жазба синтезделген диктор дауысымен жасалған, бұл автордың өз дауысының жазбасы емес."][lang]:l.voiceNote}),
   !full?h("p",{className:"avatar-note",children:l.note}):null,
   h("p",{className:"avatar-note",children:["Движения аватара показываются отдельно от звука, без точной синхронизации губ.","Avatar motion is separate from audio, without precise lip synchronization.","Аватар қимылы дыбыстан бөлек көрсетіледі; ерін қимылы дәл синхрондалмаған."][lang]})
  ]})
 ]});
}
