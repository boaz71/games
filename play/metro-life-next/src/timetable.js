import { clamp, smooth, mix } from './math.js';
export const STOPS=[
  {name:'Central Plaza',z:0,code:'CP',exit:'Civic Gardens',id:0},
  {name:'Old Market',z:320,code:'OM',exit:'Market Square',id:1},
  {name:'Airport Terminal',z:680,code:'AT',exit:'Departures',id:2}
];
export const CARS=[-16,0,16];
export const DOORS=CARS.flatMap(z=>[z-4.2,z+4.2]);
export const DOOR_WIDTH=1.56;
export const EDGE=1.53;
export const OPEN_TIME=1.5, CLOSE_TIME=2.05;
export const DWELL=[27,22,27,22], TRAVEL=[36,38,38,36], ROUTE=[0,1,2,1];
export const visits=[];
let t=0;
for(let i=0;i<ROUTE.length;i++) {
  const stop=STOPS[ROUTE[i]],next=STOPS[ROUTE[(i+1)%4]],dir=Math.sign(next.z-stop.z);
  visits.push({index:i,start:t,end:t+DWELL[i],stop,next,dir,duration:TRAVEL[i]});
  t+=DWELL[i]+TRAVEL[i];
}
export const PERIOD=t;
export function nearestDoor(relativeZ){
  return DOORS.reduce((a,b)=>Math.abs(a-relativeZ)<Math.abs(b-relativeZ)?a:b);
}
export function tripAt(time) {
  const now=((time%PERIOD)+PERIOD)%PERIOD;
  const intro=time<0;
  const v=intro?visits[0]:visits.findLast(w=>now>=w.start);
  const age=intro?time:now-v.start;
  const dwell=DWELL[v.index];
  const departing=age>=dwell,stopped=!intro&&!departing;
  const travel=clamp((age-dwell)/v.duration);
  const direction=v.dir,routeEnd=direction===1?2:0;
  const opens=smooth(.82,.82+OPEN_TIME,age);
  const closes=smooth(dwell-3.05,dwell-3.05+CLOSE_TIME,age);
  let z=v.stop.z,speed=0,accel=0;
  if(intro) {
    const a=clamp(time/16,-1,0)*Math.PI/2;
    z=156*(Math.cos(a)-1)+Math.min(0,time+16)*15.315;
    speed=-156*Math.sin(a)*Math.PI/32;
    accel=-156*Math.cos(a)*(Math.PI/32)**2;
  } else if(departing){
    const d=v.next.z-v.stop.z;
    const theta=travel*Math.PI;
    z=mix(v.stop.z,v.next.z,.5-.5*Math.cos(theta));
    speed=d*Math.sin(theta)*Math.PI*.5/v.duration;
    accel=d*Math.cos(theta)*.5*(Math.PI/v.duration)**2;
  }
  const eta=intro?-time:departing?v.duration-(age-dwell):0;
  const target=intro?v.stop:v.next;
  const warning=stopped&&dwell-age<6.15&&dwell-age>.78;
  return {t:time,z,speed,accel,eta,age,travel,direction,routeEnd,stopped,warning,doors:opens-closes,
    departure:dwell-age,stop:v.stop,next:target,visit:v.index,phase:intro?'arriving':stopped?(warning?'closing':opens-closes>.02?'boarding':'stopped'):eta<10?'arriving':'running'};
}
export function boardAt(stop,time){
  const sim=tripAt(time);
  if(sim.stopped&&sim.stop===stop)return {remaining:Math.ceil(sim.departure),destination:STOPS[sim.routeEnd],here:true};
  const cycle=Math.max(0,Math.floor(time/PERIOD));
  const next=visits.filter(v=>v.stop===stop).map(v=>{
    let delta=cycle*PERIOD+v.start-time;
    if(delta<0)delta+=PERIOD;
    return {remaining:Math.ceil(delta),destination:STOPS[v.dir>0?2:0],here:false};
  }).sort((a,b)=>a.remaining-b.remaining);
  return next[0];
}
export function clockAt(seconds){
  const whole=Math.floor(17*3600+42*60+seconds+16);
  return [Math.floor(whole/3600)%24,Math.floor(whole/60)%60,whole%60].map(n=>String(n).padStart(2,'0'));
}
