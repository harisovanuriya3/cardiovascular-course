import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {anatomyItems,anatomyTerms,anatomyModuleMap} from '../data/anatomy-r3.js';
const manifest=JSON.parse(fs.readFileSync('docs/anatomy-r3/ASSET_MANIFEST.json'));
assert.equal(anatomyItems.length,8);assert.equal(manifest.length,8);
const ids=new Set(anatomyItems.map(x=>x.id));assert.equal(ids.size,8);
const files=[];
for(const item of anatomyItems){
 const entry=manifest.find(x=>x.id===item.id);assert.ok(entry);assert.equal(entry.source,item.source);assert.equal(entry.license,item.license);
 const bytes=fs.readFileSync('public'+item.src);assert.equal(bytes.length,entry.bytes);
 assert.equal(bytes[0],255);assert.equal(bytes[1],216);assert.equal(bytes[bytes.length-2],255);assert.equal(bytes[bytes.length-1],217);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256);
 for(const field of ['title','caption','study']){assert.equal(item[field].length,3);assert.ok(item[field].every(x=>x.length>10));}
 for(const term of item.terms){assert.ok(anatomyTerms[term]);assert.equal(anatomyTerms[term].length,3);assert.ok(anatomyTerms[term].every(x=>x.length>1));}
 assert.ok(!/[А-Яа-яӘәҒғҚқҢңӨөҰұҮүІі]/.test([item.title[1],item.caption[1],item.study[1]].join(' ')));
 assert.ok(item.source.startsWith('https://commons.wikimedia.org/wiki/File:'));assert.ok(item.licenseUrl.startsWith('https://creativecommons.org/licenses/by/'));
 files.push({id:item.id,bytes:bytes.length,sha256:entry.sha256});
}
const rows=[];for(let module=1;module<=25;module++){const plates=anatomyModuleMap[module];assert.ok(plates.length);assert.equal(new Set(plates).size,plates.length);assert.ok(plates.every(x=>ids.has(x)));rows.push({module,plates,sections:[3,6,13]});}
const result={checkpoint:'R3-CP5',uniqueIllustrations:8,modulesWithReferences:25,moduleSectionPlacements:75,keyTerms:Object.keys(anatomyTerms).length,captionLanguages:['RU','EN','KZ'],embeddedFigureLabelLanguage:'EN',bundledLocally:true,externalImageRequestsRequired:false,scope:'Eight shared anatomical plates; not 25 unique organ atlases. Specialized brain, renal and hepatic anatomical plates remain pending.',files,rows};
fs.writeFileSync('docs/anatomy-r3/ANATOMY_AUDIT.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({illustrations:8,moduleSectionPlacements:75,keyTerms:result.keyTerms}));
