import fs from 'node:fs';
import assert from 'node:assert/strict';
import {completeModule} from '../data/audit-supplements.js';
import {moduleThirteen} from '../data/module-thirteen.js';
import {moduleFifteen} from '../data/module-fifteen.js';
import {lessonTranslations} from '../data/lesson-translations-r3.js';
const rows=[];
function model(name,controls,fields,values={}){const source=fs.readFileSync('app/'+name+'-lab.jsx','utf8'),start=source.indexOf('export function '),end=source.indexOf('return <',start);let i=0;const useState=initial=>[Object.hasOwn(values,controls[i])?values[controls[i++]]:(i++,initial),()=>{}];const body=source.slice(start,end).replace('export function ','function ');return new Function('useState','return ('+body+'return {'+fields.join(',')+'};})()')(useState);}
const pressure=v=>model('pressure',['sys','dia','hr','stiff','position'],['pulse','map','waveMean','pressureAt'],v);
const normal=pressure({});assert.ok(Math.abs(normal.map-(80+40/3))<1e-10);assert.ok(Math.abs(normal.waveMean-normal.map)>1);
for(const stiff of [0,50,100]){const p=pressure({stiff}),n=32768;let trapezoid=(p.pressureAt(0)+p.pressureAt(1))/2;for(let i=1;i<n;i++)trapezoid+=p.pressureAt(i/n);assert.ok(Math.abs(p.waveMean-trapezoid/n)<.002);assert.ok(p.waveMean>=80&&p.waveMean<=120);for(let i=0;i<100;i++)assert.ok(p.pressureAt(i/100)>=80&&p.pressureAt(i/100)<=120);rows.push({stiff,estimate:p.map,waveMean:p.waveMean,independentQuadrature:trapezoid/n});}
assert.ok(pressure({stiff:100}).waveMean<pressure({stiff:0}).waveMean);assert.equal(pressure({hr:50}).waveMean,pressure({hr:130}).waveMean);
const micro=v=>model('microcirculation',['pc','pi','onc','sg','sigma','lymph'],['nfp','flux','net'],v);assert.equal(micro({}).nfp,13);assert.equal(micro({pc:10}).nfp,-12);assert.equal(micro({sigma:0}).nfp,33);assert.equal(micro({lymph:13}).net,0);
const translations=[];const fields=['objectives','pretest','theory','summary','clinical','practice','questions','glossary','progress'];
for(const [module,raw] of [[13,moduleThirteen],[15,moduleFifteen]]){const ru=completeModule(raw,module);for(const L of ['EN','KZ']){const t=lessonTranslations[module][L];for(const field of fields){assert.equal(typeof t[field],typeof ru[field]);const count=typeof ru[field]==='string'?1:ru[field].length;assert.equal(typeof t[field]==='string'?1:t[field].length,count);assert.ok(!JSON.stringify(t[field]).includes('TODO'));translations.push({module,language:L,field,sourceItems:count,translatedItems:count});}}}
const result={checkpoint:'R3-CP9',passed:true,pressure:rows,microcirculation:['baseline NFP 13','negative snapshot NFP -12','no oncotic reflection at sigma 0','arbitrary lymph balance zero'],translationCategories:translations.length,translatedItems:translations.reduce((sum,row)=>sum+row.translatedItems,0),translations,scope:'Actual model expressions and translation structure, not independent professional validation of every translation or clinical model.'};
fs.writeFileSync('docs/audit-r3-cp9/SCIENCE_AND_TRANSLATION_TESTS.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({...result,translations:translations.length},null,2));
