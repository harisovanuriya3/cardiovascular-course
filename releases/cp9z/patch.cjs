const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const voice=fs.readFileSync(path.join(__dirname,'voice-code.js'),'utf8');
const extraCSS=fs.readFileSync(path.join(__dirname,'voice.css'),'utf8');
function replaceOne(src,old,newValue){assert.equal(src.split(old).length,2,'Expected exactly one marker: '+old.slice(0,100));return src.replace(old,()=>newValue);}
function patch(course){
 const start=course.indexOf('function LecturerVideo({ full = false'),end=course.indexOf('//; ./data/navigation.js',start);
 // The webpack separator starts with ;//, not //;.
 const boundary=course.indexOf(';// ./data/navigation.js',start);
 assert(start>0&&boundary>start,'Lecturer function markers');
 let s=course.slice(0,start)+voice+'\n\n'+course.slice(boundary);
 s=replaceOne(s," h('h4',{children:s.q}),\n h('small',{'data-cp9p-patient-storage'"," h('h4',{children:s.q}),\n runtime.Y(CP9ZPatientAudio,{idx,scope:moduleNumber+'-'+i+'-'+String(a[i]!==undefined),buttons:[[cp9zLabels[idx].intro,cp9zPatientText('intro',idx,intro,s,i+1,steps.length,a[i])],[cp9zLabels[idx].question,cp9zPatientText('question',idx,intro,s,i+1,steps.length,a[i])],[cp9zLabels[idx].feedback,cp9zPatientText('feedback',idx,intro,s,i+1,steps.length,a[i])]]}),\n h('small',{'data-cp9p-patient-storage'");
 s=replaceOne(s,"onClick:()=>setA(x=>x[i]!==undefined?x:{...x,[i]:j})","onClick:()=>{cp9zActive?.stop();setA(x=>x[i]!==undefined?x:{...x,[i]:j});}");
 s=replaceOne(s,"onClick:()=>setI(i-1),children:tr('← Ранее'","onClick:()=>{cp9zActive?.stop();setI(i-1);},children:tr('← Ранее'");
 s=replaceOne(s,"onClick:()=>setI(i+1),children:tr('Далее →'","onClick:()=>{cp9zActive?.stop();setI(i+1);},children:tr('Далее →'");
 s=replaceOne(s,"onClick:()=>{setI(0);setA({})},children:tr('Начать заново'","onClick:()=>{cp9zActive?.stop();setI(0);setA({})},children:tr('Начать заново'");
 s=replaceOne(s," h('p',{children:v[0]}),\n ...options.map"," h('p',{children:v[0]}),\n runtime.Y(CP9ZPatientAudio,{idx:i,scope:'branch-'+m+'-'+step+'-'+String(choice!==null),buttons:[[cp9zLabels[i].branch,v[0]+' '+options.map((a,j)=>String.fromCharCode(65+j)+'. '+a).join('. ')],[cp9zLabels[i].feedback,choice!==null?v[3]:null]]}),\n ...options.map");
 s=replaceOne(s,"onClick:()=>setChoice(j),children:a},j)),\n choice!==null?hs('div',{role:'status'","onClick:()=>{cp9zActive?.stop();setChoice(j);},children:a},j)),\n choice!==null?hs('div',{role:'status'");
 return s.replaceAll('R3–CP9-Y','R3–CP9-Z').replaceAll('Учебная редакция CP9-Y.','Учебная редакция CP9-Z.').replaceAll('Teaching release CP9-Y.','Teaching release CP9-Z.').replaceAll('CP9-Y оқу нұсқасы.','CP9-Z оқу нұсқасы.');
}
function patchIndex(s){return s.replaceAll('R3–CP9-Y','R3–CP9-Z').replaceAll('v=cp9y','v=cp9z')}
module.exports={patch,patchIndex,extraCSS};
