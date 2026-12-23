"use client";
import {useState} from 'react';
import {lessonTranslations} from '../data/lesson-translations-r3';
import {LearningProgress} from './module-six-interactive';
export default function LocalizedLesson({moduleNumber,field,fallback}){
 const [language,setLanguage]=useState('RU');
 const available=lessonTranslations[moduleNumber];
 const canTranslate=available?.EN?.[field]!==undefined&&available?.KZ?.[field]!==undefined;
 const effective=canTranslate?language:'RU';
 const items=effective==='RU'?fallback:available[effective][field];
 return <section lang={{RU:'ru',EN:'en',KZ:'kk'}[effective]} data-localized-lesson-r3={field}>
 {canTranslate?<div className="toolbuttons" role="group" aria-label="Язык учебного текста / Text language / Мәтін тілі">{['RU','EN','KZ'].map(L=><button key={L} type="button" aria-pressed={L===effective} onClick={()=>setLanguage(L)}>{L}</button>)}</div>:null}
 {field==='theory'?items.map((v,i)=><section key={i}><h3>{v.h}</h3><p>{v.p}</p></section>):field==='clinical'?<p>{items}</p>:field==='glossary'?<dl>{items.map((v,i)=><div key={i}><dt><strong>{v[0]}</strong></dt><dd>{v[1]}</dd></div>)}</dl>:['pretest','questions'].includes(field)?items.map((v,i)=><details key={i}><summary>{i+1}. {v[0]}</summary><p>{v[1]}</p></details>):field==='practice'?items.map((v,i)=><details key={i}><summary>{i+1}. {v.q}</summary><p>{v.answer}</p></details>):field==='progress'?<LearningProgress items={items}/>:<ul>{items.map((v,i)=><li key={i}>{v}</li>)}</ul>}
 </section>;
}
