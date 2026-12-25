// Original recordings: language order confirmed by the author on 25 December 2026.
const r4cp2WelcomePaths = ['/assets/lecturer/welcome-author-ru.mp4','/assets/lecturer/welcome-author-en.mp4','/assets/lecturer/welcome-author-kk.mp4'];
function R4CP2Welcome(){
 const [idx,setLanguage]=useCourseLanguage(),video=react.useRef(null),[status,control]=useCP9ZAudio('author-welcome:'+idx),h=runtime.Y,hs=runtime.FD;
 const tr=(...v)=>v[idx];
 return hs('section',{className:'author-panel r4cp2-welcome',lang:cp9eTag[idx],'data-author-welcome':cp9eCode[idx],children:[
  h('div',{className:'author-picture',children:h('video',{key:idx,ref:video,src:globalThis.__CARDIO_ASSET__(r4cp2WelcomePaths[idx]),playsInline:true,preload:'metadata',muted:false,loop:false,'aria-label':tr('Приветствие автора на русском языке','Author welcome in English','Автордың қазақ тіліндегі сәлемдесуі')})}),
  hs('div',{className:'author-content',children:[
   h('h2',{children:tr('Добро пожаловать в учебник','Welcome to the textbook','Оқулыққа қош келдіңіз')}),
   h('strong',{children:ui[idx].name}),
   h('div',{className:'language-tabs','aria-label':'Language',children:names.map((n,i)=>h('button',{type:'button','aria-pressed':idx===i,onClick:()=>{control.stop();setLanguage(i)},children:n},n))}),
   h('p',{children:tr('Оригинальное видеоприветствие автора. Голос и движения губ сохранены в одной записи.','The author’s original video welcome. Voice and lip movements are preserved in the same recording.','Автордың түпнұсқа бейнесәлемдесуі. Дауыс пен ерін қимылы бір жазбада сақталған.')}),
   h('button',{type:'button',className:'primary-action',onClick:()=>control.nativeVideo(r4cp2WelcomePaths[idx],video.current),children:tr('▶ Смотреть и слушать приветствие','▶ Watch and listen to the welcome','▶ Сәлемдесуді көру және тыңдау')}),
   h(CP9ZPlaybackControls,{status,control,idx}),
   h('p',{className:'avatar-note',children:tr('Включите звук на устройстве. Видеоприветствие работает без установленного голоса синтеза речи.','Enable sound on your device. The welcome video does not require an installed text-to-speech voice.','Құрылғының дыбысын қосыңыз. Бейнесәлемдесу үшін орнатылған сөйлеу синтезінің дауысы қажет емес.')}),
   h('a',{href:'#/modules',children:tr('Открыть все 25 модулей →','Open all 25 modules →','Барлық 25 модульді ашу →')})
  ]})
 ]});
}
function LecturerVideo(props){return runtime.Y(props.full?R4CP2Welcome:R4CP2LessonLecturer,props);}
function R4CP2PatientPortrait({moduleNumber,idx,compact=false}){
 const h=runtime.Y,hs=runtime.FD,n=moduleNumber-1;
 return hs('figure',{className:'r4cp2-portrait'+(compact?' r4cp2-portrait--compact':''),'data-patient-portrait':moduleNumber,children:[
  h('div',{className:'r4cp2-portrait-window',role:'img','aria-label':['Вымышленный учебный пациент','Fictional educational patient','Оқу үшін жасалған ойдан шығарылған пациент'][idx]+' '+moduleNumber,children:h('img',{src:globalThis.__CARDIO_ASSET__('/assets/patients/patient-portraits.png'),alt:'',loading:'lazy',decoding:'async',style:{left:-(n%5)*100+'%',top:-Math.floor(n/5)*100+'%'}})}),
  h('figcaption',{children:['Вымышленный учебный пациент. Синтетическая иллюстрация.','Fictional educational patient. Synthetic illustration.','Оқу үшін жасалған ойдан шығарылған пациент. Синтетикалық сурет.'][idx]})
 ]});
}
