'use client';
import {useState} from 'react';
import {lessonTranslations} from '../data/lesson-translations-r3';
export default function LocalizedLesson({moduleNumber,field,fallback}){
 const [language,setLanguage]=useState('RU');
 const available=lessonTranslations[moduleNumber];
 const items=language==='RU'?fallback:available?.[language]?.[field]||fallback;
 return <section lang={{RU:'ru',EN:'en',KZ:'kk'}[language]} data-localized-lesson-r3={field}>
 {available?<div className="toolbuttons" role="group" aria-label="Язык учебного текста / Text language / Мәтін тілі">{['RU','EN','KZ'].map(L=><button key={L} type="button" aria-pressed={L===language} onClick={()=>setLanguage(L)}>{L}</button>)}</div>:null}
 {field==='theory'?items.map((v,i)=><section key={i}><h3>{v.h}</h3><p>{v.p}</p></section>):<ul>{items.map((v,i)=><li key={i}>{v}</li>)}</ul>}
 </section>;
}
