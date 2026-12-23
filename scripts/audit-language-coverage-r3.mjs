import fs from 'node:fs';
import {completeModule} from '../data/audit-supplements.js';
import {localizedCaseModules} from '../data/cases-r3/index.js';
import {lessonTranslations} from '../data/lesson-translations-r3.js';
const words=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
const rows=[];
for(const [i,name] of words.entries()){
 const module=i+1,source=Object.values(await import('../data/module-'+name+'.js'))[0],l=completeModule(source,module);
 const RU={objectives:l.objectives.length,pretest:l.pretest.length,theory:l.theory.length,summary:l.summary.length,clinical:1,practice:l.practice.length,cases:l.cases.length,tests:20,questions:l.questions.length,patientSteps:l.patient.steps.length,glossary:l.glossary.length,progress:l.progress.length};
 const translated=L=>Object.fromEntries(Object.keys(RU).map(field=>[field,field==='cases'?localizedCaseModules[module]?.length||0:(field==='clinical'?(lessonTranslations[module]?.[L]?.clinical?1:0):lessonTranslations[module]?.[L]?.[field]?.length||0)]));
 rows.push({module,RU,EN:translated('EN'),KZ:translated('KZ')});
}
const result={checkpoint:'R3-CP9',unit:'Items with full text in the specified language in the active authored banks; counts are not proof of scientific or linguistic validation.',fullCourseTranslationComplete:false,exclusions:'Avatar guides are separately trilingual. UI, laboratory controls, references, media descriptions and speech behavior require separate review; unchanged RU materials are not counted as translated.',rows};
fs.writeFileSync('docs/content-r3/LANGUAGE_COVERAGE_CP9.json',JSON.stringify(result,null,2)+'\n');
console.log('Language inventory: 25 modules × RU/EN/KZ; untranslated categories explicitly zero.');
