// Server and audit share one execution/network namespace.
import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3102'],{stdio:['ignore','pipe','pipe']});
let output='';
try{
 await new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Server readiness timeout: '+output)),30000);
  const read=data=>{output+=data;if(output.includes('Ready in')){clearTimeout(timer);resolve();}};
  server.stdout.on('data',read);server.stderr.on('data',read);
  server.once('error',e=>{clearTimeout(timer);reject(e);});
  server.once('exit',code=>{clearTimeout(timer);reject(new Error('Server exited '+code+': '+output));});
 });
 await import('./audit-routes-r2.mjs');
}finally{server.kill('SIGTERM');}
