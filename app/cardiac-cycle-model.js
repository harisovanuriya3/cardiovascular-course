// Schematic, normalized cycle of left chambers; independent sliders illustrate directions,
// not a calibrated patient model. Pressure crossings align with valve transitions.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const gauss=(x,c,w,a)=>a*Math.exp(-(((x-c)/w)**2));
const smooth=x=>x*x*(3-2*x);
function sample(t,points){for(let i=1;i<points.length;i++){const [x,y]=points[i], [x0,y0]=points[i-1];if(t<=x)return y0+(y-y0)*smooth(clamp((t-x0)/(x-x0),0,1));}return points.at(-1)[1];}
export function cardiacState(t,{preload,afterload,contractility}){
 t=clamp(t,0,1);
 const edv=120+(preload-50)*.32,esv=50+(afterload-50)*.28-(contractility-50)*.34;
 const start=esv+(edv-esv)*.58;
 const volume=sample(t,[[0,start],[.36,edv-10],[.44,edv],[.54,edv],[.78,esv],[.88,esv],[1,start]]);
 const d=78+(afterload-50)*.32,peak=d+40+(contractility-50)*.2,close=d+18,base=d+9;
 const atrial=sample(t,[[0,7],[.36,6],[.42,11],[.44,9],[.54,6],[.78,10],[.88,8],[1,7]]);
 const aortic=sample(t,[[0,base],[.54,d],[.65,peak],[.78,close],[.795,close-4],[1,base]]);
 // On ejection, add a positive pressure gradient that vanishes at each valve event.
 let ventricular;
 if(t<.44)ventricular=atrial-2*Math.sin(Math.PI*(.44-t)/.88);
 else if(t<.54)ventricular=sample(t,[[.44,9],[.54,d]]);
 else if(t<.78)ventricular=aortic+5*Math.sin(Math.PI*(t-.54)/.24);
 else if(t<.88)ventricular=atrial+(aortic-atrial)*(1-smooth((t-.78)/.10));
 else ventricular=atrial-2*Math.sin(Math.PI*(t-.88)/.24);
 const ecg=gauss(t,.33,.022,.22)-gauss(t,.409,.008,.22)+gauss(t,.424,.009,1)-gauss(t,.437,.008,.32)+gauss(t,.72,.045,.36);
 return {volume,ventricular,aortic,atrial,ecg,stroke:edv-esv,edv,esv};
}
