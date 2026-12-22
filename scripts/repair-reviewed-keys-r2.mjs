// One-time, review-backed migration. Match the reviewed answer TEXT in each
// bank separately; never copy an index across differently ordered options.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const names=['seventeen','eighteen','twenty','twenty-one','twenty-two'];
const ids=[17,18,20,21,22];
const evidence={
 17:'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology',
 18:'https://openstax.org/books/anatomy-and-physiology-2e/pages/20-4-homeostatic-regulation-of-the-vascular-system',
 20:'https://openstax.org/books/anatomy-and-physiology-2e/pages/20-4-homeostatic-regulation-of-the-vascular-system',
 21:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5966026/',
 22:'https://openstax.org/books/anatomy-and-physiology-2e/pages/25-7-regulation-of-renal-blood-flow'
};
const manifest=JSON.parse(fs.readFileSync('docs/science-r2/REVIEWED_KEYS.json','utf8'));
const changes=[];
for(const [j,name] of names.entries()){
 const id=ids[j],path='data/module-'+name+'.js',testPath='data/module-'+name+'-tests.json';
 const source=fs.readFileSync(path,'utf8'),prefix=source.slice(0,source.indexOf('=' )+1);
 const module=Object.values(await import('../'+path))[0];
 const tests=JSON.parse(fs.readFileSync(testPath,'utf8'));
 const reviewed=manifest.filter(x=>x.module===id);
 assert.equal(reviewed.length,20);
 for(const [i,record] of reviewed.entries()){
  assert.ok([record.question,record.original_question].includes(tests[i].q),'Review identity must match');
  for(const [bank,item] of [['tests',tests[i]],['cases',module.cases[i]]]){
   assert.equal(item.a.filter(x=>x===record.answer).length,1);
   const correct=item.a.indexOf(record.answer);
   if(correct!==item.correct){
    changes.push({module:id,bank,item:i+1,question:item.q||item.s,old_index:item.correct,old_answer:item.a[item.correct],new_index:correct,new_answer:record.answer,explanation:item.why,evidence:evidence[id]});
    item.correct=correct;
   }
  }
 }
 fs.writeFileSync(testPath,JSON.stringify(tests)+'\n');
 fs.writeFileSync(path,prefix+JSON.stringify(module)+';\n');
}
assert.ok(changes.length===0||changes.length===150,'Unexpected partial migration: inspect before proceeding');
if(changes.length)fs.writeFileSync('docs/science-r2/KEY_CORRECTIONS.json',JSON.stringify(changes,null,2)+'\n');
console.log('Corrected',changes.length,'keys by reviewed answer text');
