import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import Home from "../app/page";
import Lesson from "../app/lesson/[module]/[section]/page";
import Anatomy from "../app/anatomy/page";
import Drawing from "../app/drawing/page";
import Sources from "../app/sources/page";
import StudyTimer from "../app/StudyTimer";
function Root(){
 const [page,setPage]=useState(null),[route,setRoute]=useState(location.hash);
 useEffect(()=>{const listener=()=>setRoute(location.hash);window.addEventListener("hashchange",listener);return()=>window.removeEventListener("hashchange",listener)},[]);
 useEffect(()=>{let active=true;async function load(){try{const url=new URL(route.slice(1)||"/","https://offline.invalid");const match=url.pathname.match(/^\/lesson\/(\d+)\/(\d+)\/?$/);let next;if(match)next=await Lesson({params:{module:match[1],section:match[2]}});else if(url.pathname==="/anatomy")next=<Anatomy/>;else if(url.pathname==="/drawing")next=<Drawing/>;else if(url.pathname==="/sources")next=<Sources/>;else if(url.pathname==="/")next=await Home({searchParams:Object.fromEntries(url.searchParams)});else next=<main><h1>Страница не найдена</h1><a href="/">Оглавление</a></main>;if(active){setPage(<div key={route} data-offline-route={url.pathname}>{next}</div>);document.documentElement.dataset.route=url.pathname;document.documentElement.dataset.ready="true";window.scrollTo(0,0)}}catch(error){if(active){document.documentElement.dataset.error=error.message;setPage(<main role="alert">Ошибка: {error.message}</main>)}}}document.documentElement.dataset.ready="false";load();return()=>{active=false}},[route]);
 useEffect(()=>{const submit=event=>{const form=event.target;if(form.tagName==="FORM"&&form.getAttribute("action")==="/"){event.preventDefault();location.hash="/?"+new URLSearchParams(new FormData(form)).toString()}};document.addEventListener("submit",submit);return()=>document.removeEventListener("submit",submit)},[]);
 return <><div className="offline-banner"><strong>Локальная контрольная версия R3–CP8 · 23.12.2026</strong> · <a href="/">Оглавление</a> · <a href="/sources">Источники и маршрут обучения</a><br/><small>Работает из файла. Внешним ссылкам нужен интернет. Озвучивание зависит от голосов устройства; переводы ещё не завершены.</small></div>{page||<p>Открывается учебник…</p>}<StudyTimer/></>
}
createRoot(document.getElementById("root")).render(<Root/>);
