// R4: localized content container and independent accessible audio of each assessment item.
function CP9R4LessonBody(props){const [i]=useCourseLanguage();return runtime.FD("div",{...props,lang:cp9eTag[i]});}
function cp9r4Speakable(input,idx){
 const lex=[
  [["DO₂","доставка кислорода"],["VO₂","потребление кислорода"],["CO₂","углекислый газ"],["O₂","кислород"],["Ca²⁺","ионы кальция"],["Na⁺","ионы натрия"],["K⁺","ионы калия"],["β₁","бета один"],["β1","бета один"],["α₁","альфа один"],["α1","альфа один"],["мм рт. ст.","миллиметров ртутного столба"],["мл/мин","миллилитров в минуту"],["л/мин","литров в минуту"],["→","; затем "],["×"," умножить на "]],
  [["DO₂","oxygen delivery"],["VO₂","oxygen consumption"],["CO₂","carbon dioxide"],["O₂","oxygen"],["Ca²⁺","calcium ions"],["Na⁺","sodium ions"],["K⁺","potassium ions"],["β₁","beta one"],["β1","beta one"],["α₁","alpha one"],["α1","alpha one"],["mmHg","millimetres of mercury"],["mL/min","millilitres per minute"],["L/min","litres per minute"],["→","; then "],["×"," times "]],
  [["DO₂","оттегінің жеткізілуі"],["VO₂","оттегінің тұтынылуы"],["CO₂","көмірқышқыл газы"],["O₂","оттегі"],["Ca²⁺","кальций иондары"],["Na⁺","натрий иондары"],["K⁺","калий иондары"],["β₁","бета бір"],["β1","бета бір"],["α₁","альфа бір"],["α1","альфа бір"],["мм сын. бағ.","сынап бағанасының миллиметрі"],["мл/мин","минутына миллилитр"],["л/мин","минутына литр"],["→","; содан кейін "],["×"," көбейтілген "]]
 ][idx];
 const extra=[
 [["CaO₂","содержание кислорода в артериальной крови"],["CvO₂","содержание кислорода в венозной крови"],["PaO₂","парциальное давление кислорода в артериальной крови"],["PvO₂","парциальное давление кислорода в венозной крови"],["SaO₂","насыщение артериальной крови кислородом"],["SpO₂","сатурация кислорода"],["SvO₂","насыщение венозной крови кислородом"],["PaCO₂","парциальное давление углекислого газа в артериальной крови"]],
 [["CaO₂","arterial oxygen content"],["CvO₂","venous oxygen content"],["PaO₂","arterial oxygen partial pressure"],["PvO₂","venous oxygen partial pressure"],["SaO₂","arterial oxygen saturation"],["SpO₂","oxygen saturation by pulse oximetry"],["SvO₂","venous oxygen saturation"],["PaCO₂","arterial carbon dioxide partial pressure"]],
 [["CaO₂","артериялық қандағы оттегі мөлшері"],["CvO₂","веналық қандағы оттегі мөлшері"],["PaO₂","артериялық қандағы оттегінің парциалдық қысымы"],["PvO₂","веналық қандағы оттегінің парциалдық қысымы"],["SaO₂","артериялық қанның оттегімен қанығуы"],["SpO₂","оттегі сатурациясы"],["SvO₂","веналық қанның оттегімен қанығуы"],["PaCO₂","артериялық қандағы көмірқышқыл газының парциалдық қысымы"]]
 ][idx];
 let t=String(input);for(const [a,b]of extra)t=t.split(a).join(b);
 for(const [a,b]of lex){
  if(a==="O₂"||a==="CO₂"){t=t.replace(new RegExp("(?<![A-Za-zА-Яа-яЁё])"+a,"gu"),b)}
  else t=t.split(a).join(b);
 }return t;
}
function cp9r4QuestionText(question,options,order){return question+" "+order.map((j,k)=>String.fromCharCode(65+k)+". "+options[j]).join(". ");}
function cp9r4FeedbackText(x,idx){return ["Правильный ответ: ","Correct answer: ","Дұрыс жауап: "][idx]+x.a[x.correct]+". "+x.why;}
function CP9R4ItemAudio({idx,scope,question,feedback}){
 const h=runtime.Y,hs=runtime.FD,l=cp9zLabels[idx],[status,control]=useCP9ZAudio("item:"+scope+":"+idx+":"+String(!!feedback));
 const active=["loading","playing","paused"].includes(status.code);
 return hs("div",{className:"cp9z-voice cp9r4-item-audio",lang:cp9eTag[idx],"aria-label":l.question,children:[
  hs("div",{className:"cp9z-transport",children:[
   h("button",{type:"button",className:"cp9r4-speak",onClick:()=>control.speech(question,idx,cp9iLoadVoice(idx),1,null),children:l.question}),
   feedback?h("button",{type:"button",className:"cp9r4-speak",onClick:()=>control.speech(feedback,idx,cp9iLoadVoice(idx),1,null),children:l.feedback}):null
  ]}),
  active?h(CP9ZPlaybackControls,{status,control,idx}):status.code!=="ready"?h("p",{className:"cp9z-state",role:"status",children:l[status.code]||l.ready}):null
 ]});
}
function CP9R4VoiceHelp({idx,available,recorded}){
 const h=runtime.Y,hs=runtime.FD,t=[
  {count:"Доступных голосов устройства: ",missing:"Для этого языка на данном устройстве сейчас нет голоса. Проверьте языковые/речевые настройки ОС и браузера. Если голос появится, обновите список или перезагрузите страницу.",help:"Как проверить озвучивание",detail:"Нажмите «Проверить голос». Если список пуст, проверьте установленные голоса синтеза речи. Русский, английский и казахский зависят от поддержки браузером и ОС. Готовая запись, если есть, не требует установленного голоса."},
  {count:"Device voices available: ",missing:"No device voice for this language is currently available. Check your operating system's speech/language settings and browser. Reload the page after a voice becomes available.",help:"How to check narration",detail:"Use Preview voice. If the list is empty, check the installed speech voices. Language support depends on the operating system and browser. A recorded audio excerpt, where available, plays without an installed voice."},
  {count:"Қолжетімді құрылғы дауыстары: ",missing:"Қазір бұл тілдің дауысы құрылғыда жоқ. Операциялық жүйе мен браузердің тіл және сөйлеу параметрлерін тексеріңіз. Дауыс қосылса, бетті жаңартыңыз.",help:"Дыбыстауды қалай тексеруге болады",detail:"Дауысты тексеру батырмасын басыңыз. Тізім бос болса, орнатылған сөйлеу дауыстарын тексеріңіз. Тілді қолдау браузер мен операциялық жүйеге байланысты. Дайын аудиожазба болса, құрылғы дауысы қажет емес."}
 ][idx];
 return hs("div",{className:"cp9r4-voice-help",children:[
  h("p",{className:"avatar-note",role:"status",children:t.count+available.length+(available.length?"":". "+t.missing)}),
  recorded?h("a",{className:"cp9r4-record-link",href:globalThis.__CARDIO_ASSET__(recorded.path),target:"_blank",rel:"noopener noreferrer",children:["Открыть аудиозапись отдельно","Open audio recording separately","Аудиожазбаны бөлек ашу"][idx]}):null,
  hs("details",{children:[h("summary",{children:t.help}),h("p",{className:"avatar-note",children:t.detail})]})
 ]});
}

