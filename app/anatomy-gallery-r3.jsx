'use client';
import {useState} from 'react';
import {anatomyItems,anatomyModuleMap,anatomyTerms,anatomyLanguages} from '../data/anatomy-r3';
const imageHeights={'heart-internal':672,'heart-surface':903,'heart-wall':667,'heart-valves':766,'coronary-vessels':881,'conduction-system':643,'vessel-wall':1302,'capillary-types':362};
const ui={
RU:{title:'Анатомические иллюстрации',intro:'Право и лево относятся к телу человека. Подписи внутри исходных рисунков на английском; ниже доступны переводы ключевых терминов.',study:'Задание по рисунку',terms:'Ключевые термины рисунка',open:'Открыть изображение отдельно',source:'Источник',changes:'Уменьшенная копия Commons; содержание и исходные подписи не изменены.'},
EN:{title:'Anatomical illustrations',intro:'Right and left refer to the person. Original figure labels are in English; translations of key terms are available below.',study:'Study task',terms:'Key figure terms',open:'Open image separately',source:'Source',changes:'Commons thumbnail; content and original labels unchanged.'},
KZ:{title:'Анатомиялық суреттер',intro:'Оң және сол адамның денесіне қатысты. Бастапқы сурет атаулары ағылшынша; негізгі терминдер аудармасы төменде берілген.',study:'Сурет бойынша тапсырма',terms:'Суреттің негізгі терминдері',open:'Суретті бөлек ашу',source:'Дереккөз',changes:'Commons-тың кішірейтілген көшірмесі; мазмұны мен бастапқы атаулар өзгермеген.'}
};
export default function AnatomyGallery({moduleNumber}){
 const [language,setLanguage]=useState('RU');const L=anatomyLanguages.indexOf(language),t=ui[language];
 const ids=moduleNumber?anatomyModuleMap[moduleNumber]:null,items=ids?anatomyItems.filter(x=>ids.includes(x.id)):anatomyItems;
 return <section className="anatomy-gallery" lang={language==='KZ'?'kk':language.toLowerCase()} data-anatomy-gallery={moduleNumber||'all'}>
 <h3>{t.title}</h3><p>{t.intro}</p><div className="toolbuttons" role="group" aria-label="Язык анатомических пояснений / Anatomy language / Анатомия тілі">{anatomyLanguages.map(code=><button type="button" key={code} aria-pressed={code===language} onClick={()=>setLanguage(code)}>{code}</button>)}</div>
 {items.map(item=><figure key={item.id} id={item.id} className="anatomy-figure"><h4>{item.title[L]}</h4>
 <a href={item.src} target="_blank" rel="noreferrer" aria-label={t.open+': '+item.title[L]}><img src={item.src} alt={item.title[L]+'. '+item.caption[L]} width="960" height={imageHeights[item.id]} loading="lazy" decoding="async"/></a>
 <figcaption><p>{item.caption[L]}</p><p><strong>{t.study}: </strong>{item.study[L]}</p><details><summary>{t.terms} ({item.terms.length})</summary><dl>{item.terms.map(term=><div key={term}><dt lang="en"><strong>{term}</strong></dt><dd>{anatomyTerms[term][L]}</dd></div>)}</dl></details>
 <p className="anatomy-credit">{item.creator} · <a href={item.source} target="_blank" rel="noreferrer">{t.source}</a> · <a href={item.licenseUrl} target="_blank" rel="noreferrer">{item.license}</a>. {t.changes}</p></figcaption></figure>)}
 </section>;
}
