import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3102'],{stdio:['ignore','pipe','pipe']});
let output='';
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error(output)),30000);const read=data=>{output+=data;if(output.includes('Ready in')){clearTimeout(timer);resolve();}};server.stdout.on('data',read);server.stderr.on('data',read);server.once('error',reject);server.once('exit',code=>{clearTimeout(timer);reject(new Error('Server exit '+code+' '+output));});});
 process.env.AUDIT_REPORT=process.env.AUDIT_REPORT||'docs/anatomy-r3/ROUTE_RESULTS_CP5.json';
 await import('./audit-routes-r2.mjs');
 await import('./audit-anatomy-http-r3.mjs');
}finally{server.kill('SIGTERM');}
