// Real Chromium smoke test of language controls and answer identity after switching.
// Local production app only; does not deploy or access user browser profiles.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {lessonTranslations} from '../data/lesson-translations-r3.js';
import {casesForLanguage} from '../data/cases-r3/index.js';
const executable=process.env.CHROMIUM||'/usr/bin/chromium';
const version=spawnSync(executable,['--version'],{encoding:'utf8'});
if(version.status!==0){
 const result={checkpoint:'R3-CP7',status:'BLOCKED',checks:0,reason:'Chromium executable unavailable',details:(version.stderr||version.error?.message||'').trim()};
 fs.writeFileSync('docs/content-r3/LANGUAGE_UI_CP7.json',JSON.stringify(result,null,2)+'\n');
 console.error(JSON.stringify(result));process.exit(1);
}
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'cardio-ui-r3-'));
const app=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3104'],{stdio:'ignore'});
const chrome=spawn(executable,['--headless','--no-sandbox','--disable-gpu','--no-first-run','--disable-background-networking','--remote-debugging-address=127.0.0.1','--remote-debugging-port=9224','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0;const pending=new Map(),rows=[];
const pause=()=>new Promise(r=>setTimeout(r,100));
async function until(fn,label){const deadline=Date.now()+30000;while(Date.now()<deadline){try{if(await fn())return;}catch{}await pause();}throw new Error('Timeout: '+label);}
function command(method,params={}){return new Promise((resolve,reject)=>{
 const id=++seq,timer=setTimeout(()=>{pending.delete(id);reject(new Error(method+' timed out'));},10000);
 pending.set(id,{resolve:v=>{clearTimeout(timer);resolve(v);},reject});ws.send(JSON.stringify({id,method,params}));
});}
async function evaluate(expression){const r=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
async function navigate(route,selector){await command('Page.navigate',{url:'http://127.0.0.1:3104'+route});await until(()=>evaluate(`location.pathname===${JSON.stringify(route)}&&!!document.querySelector(${JSON.stringify(selector)})`),route);await until(()=>evaluate('!!document.querySelector("script[src*=\"/_next/\"]")'),'client scripts');await pause();}
try{
 await until(async()=>{const r=await fetch('http://127.0.0.1:3104/');return r.ok;},'app startup');
 let target;await until(async()=>{const r=await fetch('http://127.0.0.1:9224/json/new?about:blank',{method:'PUT'});target=await r.json();return !!target.webSocketDebuggerUrl;},'Chromium startup');
 ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
 ws.onmessage=event=>{const m=JSON.parse(event.data);if(!m.id)return;const p=pending.get(m.id);if(!p)return;pending.delete(m.id);m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result);};
 await command('Page.enable');
 for(const module of [7,8,9,10,11,12]){
  for(const [section,field] of (lessonTranslations[module]?[[1,'objectives'],[3,'theory'],[4,'summary']]:[])){
   const selector='[data-localized-lesson-r3="'+field+'"]';await navigate(`/lesson/${module}/${section}`,selector);
   for(const language of ['EN','KZ','RU']){
    // Retry clicks until hydration has attached React handlers.
    const lang={RU:'ru',EN:'en',KZ:'kk'}[language];
    await until(async()=>{await evaluate(`(()=>{const root=document.querySelector(${JSON.stringify(selector)});[...root.querySelectorAll('button')].find(b=>b.textContent===${JSON.stringify(language)}).click();})()`);return evaluate(`document.querySelector(${JSON.stringify(selector)}).lang===${JSON.stringify(lang)}`);},'language '+module+'/'+field+'/'+language);
    const content=await evaluate(`document.querySelector(${JSON.stringify(selector)}).innerText`);
    if(language!=='RU')for(const item of lessonTranslations[module][language][field]){if(typeof item==='string')assert.ok(content.includes(item));else{assert.ok(content.includes(item.h));assert.ok(content.includes(item.p));}}
    rows.push({module,field,language,rendered:true});
   }
  }
  const selector='[data-case-bank-r3]';await navigate(`/lesson/${module}/8`,selector);
  const first=casesForLanguage(module,'RU')[0];
  await until(async()=>{await evaluate(`document.querySelector('[data-case-id="${first.id}"]').querySelectorAll('button')[${first.correct}].click()`);return evaluate(`!!document.querySelector('[data-case-id="${first.id}"] .right')`);},'case answer');
  for(const [language,label,lang] of [['EN','English','en'],['KZ','Қазақша','kk'],['RU','Русский','ru']]){
   await until(async()=>{await evaluate(`(()=>{[...document.querySelectorAll('.language-tabs button')].find(b=>b.textContent===${JSON.stringify(label)}).click()})()`);return evaluate(`document.querySelector('[data-case-bank-r3]').lang===${JSON.stringify(lang)}`);},'case language');
   const localized=casesForLanguage(module,language)[0];
   const text=await evaluate(`document.querySelector('[data-case-id="${first.id}"] .right').textContent`);
   assert.ok(text.includes(localized.a[localized.correct]));assert.ok(text.includes(localized.why));
   assert.equal(await evaluate("document.querySelectorAll('[data-case-id]').length"),20);
   rows.push({module,field:'cases',language,answerIdentityPreserved:true});
  }
 }
 const result={browser:'Chromium headless, isolated temporary profile',checkpoint:'R3-CP7',checks:rows.length,errors:0,rows,scope:'Language controls for modules 7–9 and 11 objectives/theory/summary, plus one case per module 7–12; not every interactive laboratory or speech output.'};
 fs.writeFileSync('docs/content-r3/LANGUAGE_UI_CP7.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({checks:rows.length,errors:0}));
}finally{if(ws)ws.close();app.kill('SIGTERM');chrome.kill('SIGTERM');await pause();fs.rmSync(profile,{recursive:true,force:true});}
