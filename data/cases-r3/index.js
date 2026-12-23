import reworked23 from './module-23.js';
import reworked7 from './module-07.js';
import reworked8 from './module-08.js';
import reworked9 from './module-09.js';
import reworked10 from './module-10.js';
import reworked11 from './module-11.js';
import reworked12 from './module-12.js';
import {moduleOne} from '../module-one.js';
import {moduleTwo} from '../module-two.js';
import {moduleThree} from '../module-three.js';
import {moduleFour} from '../module-four.js';
import {moduleFive} from '../module-five.js';
import added1 from './module-01.js';
import added2 from './module-02.js';
import added3 from './module-03.js';
import added4 from './module-04.js';
import added5 from './module-05.js';
import translations from './legacy-translations.js';
import {localizedCase} from './schema.js';
const originals=[moduleOne,moduleTwo,moduleThree,moduleFour,moduleFive];
const additions=[added1,added2,added3,added4,added5];
const foundationModules=Object.fromEntries(originals.map((source,index)=>{
 const module=index+1;
 const retained=source.cases.map((item,i)=>{
  const [en,kz,enOptions,kzOptions,enWhy,kzWhy]=translations[module][i];
  return {id:`CV${module}-${String(i+1).padStart(2,'0')}`,concept:`retained-r2-${i+1}`,prompt:[item.s,en,kz],options:[item.a,enOptions,kzOptions],correct:item.correct,explanation:[item.why,enWhy,kzWhy],origin:'retained-r2-translated'};
 });
 return [module,[...retained,...additions[index].map(x=>({...x,origin:'authored-r3'}))]];
}));
export const localizedCaseModules={...foundationModules,7:reworked7.map(x=>({...x,origin:'rewritten-r3'})),8:reworked8.map(x=>({...x,origin:'rewritten-r3'})),9:reworked9.map(x=>({...x,origin:'rewritten-r3'})),10:reworked10.map(x=>({...x,origin:'rewritten-r3'})),11:reworked11.map(x=>({...x,origin:'rewritten-r3'})),12:reworked12.map(x=>({...x,origin:'rewritten-r3'})),23:reworked23.map(x=>({...x,origin:'rewritten-r3'}))};
export function casesForLanguage(module,language='RU'){
 const records=localizedCaseModules[module];
 return records?records.map(x=>localizedCase(x,language)):null;
}
