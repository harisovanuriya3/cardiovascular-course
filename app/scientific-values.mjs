// Deterministic teaching models. No patient measurements or diagnostic claims.
export function pumpTeachingValues(hr,edv,esv){
 if(![hr,edv,esv].every(Number.isFinite)||hr<=0||edv<=0||esv<0||esv>edv)throw new RangeError('Invalid pump inputs');
 const sv=edv-esv;return {sv,co:sv*hr/1000,ef:100*sv/edv};
}
export function dopplerTeachingValues(edv,esv,diameter,vti,angle){
 const {sv,ef}=pumpTeachingValues(60,edv,esv);
 if(![diameter,vti,angle].every(Number.isFinite)||diameter<=0||vti<0||angle<0||angle>90)throw new RangeError('Invalid Doppler inputs');
 const area=Math.PI*diameter*diameter/4,projectedVti=angle===90?0:vti*Math.cos(angle*Math.PI/180);
 return {sv,ef,area,theoreticalStrokeVolume:area*vti,projectedVti,projectedStrokeVolume:area*projectedVti};
}
export function ecgPaperMetrics(hr,speed){
 if(!Number.isFinite(hr)||hr<=0||![25,50].includes(speed))throw new RangeError('Invalid ECG calibration');
 const rr=60/hr,pixelsPerMm=10,pixelsPerSecond=speed*pixelsPerMm;
 return {rr,pixelsPerMm,pixelsPerSecond,smallSquareSeconds:1/speed,bigSquareSeconds:5/speed,rrBigSquares:rr*speed/5,rrPixels:rr*pixelsPerSecond};
}
export function ecgTracePoints(hr,speed,noise=0,lead='II'){
 const {rr,pixelsPerSecond}=ecgPaperMetrics(hr,speed);
 if(!Number.isFinite(noise)||noise<0||noise>1||!['II','aVR'].includes(lead))throw new RangeError('Invalid synthetic ECG');
 const polarity=lead==='aVR'?-1:1,points=[];
 for(let x=15;x<760;x++){
  const t=(x/pixelsPerSecond)%rr,gauss=(m,w,h)=>h*Math.exp(-(((t-m)/w)**2));
  const signal=gauss(.14*rr,.036*rr,.13)-gauss(.32*rr,.012*rr,.13)+gauss(.35*rr,.009*rr,1)-gauss(.385*rr,.018*rr,.22)+gauss(.67*rr,.09*rr,.25);
  const artifact=noise*(Math.sin(x*.43)+.4*Math.sin(x*.94))*.35;
  points.push({x,y:118-(signal*polarity+artifact)*70});
 }
 return points;
}
export function coronaryTeachingValues(hr,aorticDiastolic,lvedp,resistance){
 if(![hr,aorticDiastolic,lvedp,resistance].every(Number.isFinite)||hr<50||hr>140||resistance<=0)throw new RangeError('Outside coronary teaching domain');
 const cycle=60/hr,systole=.32,diastole=cycle-systole,diastolicFraction=diastole/cycle;
 const gradient=Math.max(0,aorticDiastolic-lvedp);
 // Diastolic fraction is a TIME PER MINUTE budget, not time per single beat.
 const relativeIndex=(gradient/68)/resistance*(diastolicFraction/.6);
 return {cycle,systole,diastole,diastolicFraction,gradient,relativeIndex};
}
