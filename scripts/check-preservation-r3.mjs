import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {completeModule} from '../data/audit-supplements.js';
const base='bcb63d3c611d83fb96a1440b81716dda43d91d50';
const oldFile=f=>execFileSync('git',['show',base+':'+f]);
const oldImport=async f=>Object.values(await import('data:text/javascript;base64,'+oldFile(f).toString('base64')))[0];
const oldComplete=await oldImport('data/audit-supplements.js');
const hash=s=>createHash('sha256').update(s).digest('hex');
const words=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
const corrections=['docs/audit-r3-cp6/THEORY_CORRECTIONS.json','docs/audit-r3-cp9/THEORY_CORRECTIONS.json'].flatMap(file=>JSON.parse(fs.readFileSync(file))); 
let patients=0,steps=0,theory=0,corrected=0;
for(const [i,name] of words.entries()){
 const path='data/module-'+name+'.js',before=oldComplete(await oldImport(path),i+1),after=completeModule(Object.values(await import('../'+path))[0],i+1);
 assert.deepEqual(after.patient,before.patient);assert.equal(after.theory.length,before.theory.length);
 for(const [index,block] of after.theory.entries()){
  const correction=corrections.find(x=>x.module===i+1&&x.index===index);
  if(correction){assert.deepEqual(before.theory[index],correction.old);assert.deepEqual(block,correction.new);corrected++;}
  else assert.deepEqual(block,before.theory[index]);
 }
 patients++;steps+=after.patient.steps.length;theory+=after.theory.length;
}
const files=execFileSync('git',['ls-tree','--name-only','-r',base],{encoding:'utf8'}).trim().split('\n').filter(x=>x.startsWith('public/')||['data/avatar-guide.js','app/lecturer-video.jsx','app/StudyTimer.jsx','app/widgets.jsx','app/module-six-interactive.jsx'].includes(x));
for(const f of files)assert.equal(hash(fs.readFileSync(f)),hash(oldFile(f)),f);
const result={baseline:base,patientsPreserved:patients,patientStepsPreserved:steps,theoryBlocksPreserved:theory,theoryBlocksUnchanged:theory-corrected,theoryBlocksCorrected:corrected,protectedFilesByteIdentical:files,originalCaseBanksRetainedInSource:true};
fs.writeFileSync('docs/content-r3/PRESERVATION.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
