import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {anatomyItems,anatomyModuleMap} from '../data/anatomy-r3.js';
const origin='http://127.0.0.1:3102';
const home=await (await fetch(origin)).text();assert.ok(home.includes('href="/anatomy"'));
const response=await fetch(origin+'/anatomy'),atlas=await response.text();assert.equal(response.status,200);assert.equal((atlas.match(/class="anatomy-figure"/g)||[]).length,8);
for(const item of anatomyItems){assert.ok(atlas.includes(item.src));assert.ok(atlas.includes(item.source));assert.ok(atlas.includes(item.licenseUrl));
 const r=await fetch(origin+item.src);assert.equal(r.status,200);assert.ok(r.headers.get('content-type')?.includes('image/jpeg'));
 const received=Buffer.from(await r.arrayBuffer()),expected=fs.readFileSync('public'+item.src);
 assert.equal(createHash('sha256').update(received).digest('hex'),createHash('sha256').update(expected).digest('hex'));
}
let placements=0;
for(let module=1;module<=25;module++)for(const section of [3,6,13]){
 const r=await fetch(`${origin}/lesson/${module}/${section}`),html=await r.text();assert.equal(r.status,200);
 assert.ok(html.includes(`data-anatomy-gallery="${module}"`));for(const id of anatomyModuleMap[module])assert.ok(html.includes('/assets/anatomy/'+id+'.jpg'));placements++;
}
const result={checkpoint:process.env.AUDIT_CHECKPOINT||'R3-CP5',atlasStatus:200,atlasIllustrations:8,bundledImagesServedIntact:8,moduleSectionPlacements:placements,homeLinkPresent:true,errors:0,interactionTest:'Not performed: Chromium binary unavailable; HTTP and source/data checks only.'};
fs.writeFileSync(process.env.ANATOMY_HTTP_REPORT||'docs/anatomy-r3/HTTP_ANATOMY_CP5.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
