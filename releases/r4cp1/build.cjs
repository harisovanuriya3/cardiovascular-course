const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),cp=require('node:child_process');
const {patch,patchIndex,extraCSS,recordings}=require('./patch.cjs'),expected=require('./hashes.json');
const here=__dirname,base=path.join(here,'../cp9z/dist'),dist=path.join(here,'dist'),sha=x=>crypto.createHash('sha256').update(x).digest('hex');
cp.execFileSync(process.execPath,[path.join(here,'../cp9z/build.cjs')],{stdio:'inherit'});
const old=fs.readFileSync(path.join(base,'course.js'),'utf8');assert.equal(sha(old),'22a8ef3f3cb228a3ba1854e3b910a9bd2a4165b948941050db0766f71272da2c');
const manifest=JSON.parse(old.match(/__CARDIO_ASSET_MANIFEST__=(\{[^;]+\});/)[1]);fs.mkdirSync(dist,{recursive:true});fs.cpSync(path.join(base,'assets'),path.join(dist,'assets'),{recursive:true});
for(const r of Object.values(recordings)){
 const p=r.path.split('/').pop(),record=Buffer.concat(fs.readdirSync(here).filter(x=>x.startsWith(p+'.')&&x.endsWith('.part')).sort().map(x=>fs.readFileSync(path.join(here,x))));
 const digest=sha(record);assert.equal(digest,expected.recordings[r.path]);fs.writeFileSync(path.join(dist,r.path),record);manifest[r.path]=digest;
}
for(const [p,h]of Object.entries(manifest))assert.equal(sha(fs.readFileSync(path.join(dist,p))),h,p);
const course=patch(old).replace(/(__CARDIO_ASSET_MANIFEST__=)(\{[^;]+\});/,(_,p)=>p+JSON.stringify(manifest)+';');
const css=fs.readFileSync(path.join(base,'style.css'),'utf8').replaceAll('CP9-Z','R4-CP1')+extraCSS+'\n',index=patchIndex(fs.readFileSync(path.join(base,'index.html'),'utf8'));
assert.equal(sha(course),expected.course);assert.equal(sha(css),expected.css);assert.equal(sha(index),expected.index);
fs.writeFileSync(path.join(dist,'course.js'),course);fs.writeFileSync(path.join(dist,'style.css'),css);fs.writeFileSync(path.join(dist,'index.html'),index);
console.log('R4-CP1: exact verified bundle '+sha(course)+'; '+Object.keys(manifest).length+' verified media files.');
