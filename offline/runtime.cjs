const real = require("../node_modules/react/jsx-runtime.js");
function propsFor(type,p){
 if(typeof type!=="string"||!p)return p;
 const out={...p};
 for(const key of ["src","poster"])if(typeof out[key]==="string"&&out[key].startsWith("/assets/"))out[key]=globalThis.__CARDIO_ASSET__(out[key]);
 if(typeof out.href==="string"&&out.href.startsWith("/")&&!out.href.startsWith("//"))out.href=out.href.startsWith("/assets/")?globalThis.__CARDIO_ASSET__(out.href):"#"+out.href;
 return out;
}
exports.Fragment=real.Fragment;
exports.jsx=(type,p,key)=>real.jsx(type,propsFor(type,p),key);
exports.jsxs=(type,p,key)=>real.jsxs(type,propsFor(type,p),key);
