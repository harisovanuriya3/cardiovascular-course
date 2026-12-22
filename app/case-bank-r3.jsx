"use client";
import {useState} from 'react';
import {casesForLanguage} from '../data/cases-r3/index.js';
const ui={
 RU:{title:'Ситуационные и экспериментальные задачи',note:'Выберите ответ и объясните механизм до чтения разбора.',correct:'Верно.',wrong:'Ответ требует пересмотра.',answer:'Правильный ответ:',count:'Задач:',pending:'Переводы этого модуля пока готовятся; доступен русский банк R2.'},
 EN:{title:'Clinical and experimental problems',note:'Choose an answer and explain the mechanism before reading feedback.',correct:'Correct.',wrong:'Reconsider your answer.',answer:'Correct answer:',count:'Problems:',pending:''},
 KZ:{title:'Жағдайлық және эксперименттік тапсырмалар',note:'Талдауды оқымас бұрын жауап таңдап, механизмін түсіндіріңіз.',correct:'Дұрыс.',wrong:'Жауапты қайта қараңыз.',answer:'Дұрыс жауап:',count:'Тапсырмалар:',pending:''}
};
export default function CaseBank({moduleNumber,fallbackItems}){
 const [language,setLanguage]=useState('RU'),[answers,setAnswers]=useState({});
 const translated=casesForLanguage(moduleNumber,language);
 const items=translated||fallbackItems,t=ui[language];
 return <section lang={language==='KZ'?'kk':language.toLowerCase()} data-case-bank-r3={moduleNumber}>
  <h3>{t.title}</h3>
  {translated?<div className="language-tabs" aria-label="Case language">{[['RU','Русский'],['EN','English'],['KZ','Қазақша']].map(([code,label])=><button key={code} aria-pressed={language===code} onClick={()=>setLanguage(code)}>{label}</button>)}</div>:<p className="note">{ui.RU.pending}</p>}
  <p>{t.count} {items.length}. {t.note}</p>
  {items.map((q,i)=>{const id=q.id||String(i),choice=answers[id],selected=choice!==undefined;return <article className="quiz" key={id} data-case-id={id}>
   <h4>{i+1}. {q.s||q.q}</h4>
   {q.a.map((option,j)=><button key={j} className="option" aria-pressed={choice===j} onClick={()=>setAnswers(old=>({...old,[id]:j}))}>{String.fromCharCode(65+j)}. {option}</button>)}
   {selected?<p className={choice===q.correct?'right':'wrong'} role="status">{choice===q.correct?t.correct:t.wrong} {t.answer} {q.a[q.correct]}. {q.why}</p>:null}
  </article>;})}
 </section>;
}
