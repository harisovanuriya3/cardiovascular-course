const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
for(const [name,expected]of [['base/CP10C.html','7369fe8a0bceea50b00455c6b08e091f1169959c023c4d1c0d93c2eb2e6d9d77'],['dist/course.js','8512f52b4ff79949332efe3a915118b40691e2224e25baa60cde763a5c9c7e01']]){const target=path.join(__dirname,name),content=zlib.gunzipSync(fs.readFileSync(target+'.gz'));assert.equal(sha(content),expected,name);fs.writeFileSync(target,content)}
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'dist/asset-manifest.json')));
for(const [url,v]of Object.entries(manifest)){const b=fs.readFileSync(path.join(__dirname,'dist',url));assert.equal(b.length,v.bytes,url);assert.equal(sha(b),v.sha256,url)}
console.log('R4-CP2 distribution restored; source and all '+Object.keys(manifest).length+' assets verified.');
