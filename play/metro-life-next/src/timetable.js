import { clamp, smooth, mix } from './math.js';
export const STOPS=[
  {name:'Central Plaza',z:0,code:'CP',exit:'Civic Gardens',id:0,line:'M1'},
  {name:'Old Market',z:320,code:'OM',exit:'Market Square',id:1,line:'M1'},
  {name:'Airport Terminal',z:680,code:'AT',exit:'Departures',id:2,line:'M1'},
  // The western extension: two neighbourhood stops beyond Central Plaza.
  {name:'Lantern Row',z:-320,code:'LR',exit:'Lantern Row',id:3,line:'M1'},
  {name:'Kiln Hill',z:-640,code:'KH',exit:'Kiln Hill Park',id:4,line:'M1'},
  // M2, the Harbour Line, in its own stretch of the world well clear of the
  // M1. Its Central Plaza platform is the other half of the interchange
  // (change: the station on the other line).
  {name:'Central Plaza',z:3000,code:'CX',exit:'Change for M1',id:5,line:'M2',change:0},
  {name:'Harbour Gate',z:3320,code:'HG',exit:'Harbour Gate',id:6,line:'M2'},
  {name:'Observatory',z:3640,code:'OB',exit:'Observatory Hill',id:7,line:'M2'}
];
STOPS[0].change=5;
export const CARS=[-16,0,16];
export const DOORS=CARS.flatMap(z=>[z-4.2,z+4.2]);
export const DOOR_WIDTH=1.56;
export const EDGE=1.53;
export const OPEN_TIME=1.5, CLOSE_TIME=2.05;

// One line: its stops, the order the train calls at them, how long it waits
// and how long each leg takes. Every function of the line works from these.
function makeLine(name,route,DWELL,TRAVEL,intro=false){
  const stops=STOPS.filter(s=>s.line===name);
  const ends=[...stops].sort((a,b)=>a.z-b.z);
  const terminus=dir=>dir>0?ends.at(-1):ends[0];
  const visits=[];
  let t=0;
  for(let i=0;i<route.length;i++) {
    const stop=STOPS[route[i]],next=STOPS[route[(i+1)%route.length]],dir=Math.sign(next.z-stop.z);
    visits.push({index:i,start:t,end:t+DWELL[i],stop,next,dir,duration:TRAVEL[i]});
    t+=DWELL[i]+TRAVEL[i];
  }
  const PERIOD=t;
  function tripAt(time) {
    const now=((time%PERIOD)+PERIOD)%PERIOD;
    const early=intro&&time<0;
    const v=early?visits[0]:visits.findLast(w=>now>=w.start);
    const age=early?time:now-v.start;
    const dwell=DWELL[v.index];
    const departing=age>=dwell,stopped=!early&&!departing;
    const travel=clamp((age-dwell)/v.duration);
    const direction=v.dir,routeEnd=terminus(direction).id;
    const opens=smooth(.82,.82+OPEN_TIME,age);
    const closes=smooth(dwell-3.05,dwell-3.05+CLOSE_TIME,age);
    let z=v.stop.z,speed=0,accel=0;
    if(early) {
      const a=clamp(time/16,-1,0)*Math.PI/2;
      z=v.stop.z+156*(Math.cos(a)-1)+Math.min(0,time+16)*15.315;
      speed=-156*Math.sin(a)*Math.PI/32;
      accel=-156*Math.cos(a)*(Math.PI/32)**2;
    } else if(departing){
      const d=v.next.z-v.stop.z;
      const theta=travel*Math.PI;
      z=mix(v.stop.z,v.next.z,.5-.5*Math.cos(theta));
      speed=d*Math.sin(theta)*Math.PI*.5/v.duration;
      accel=d*Math.cos(theta)*.5*(Math.PI/v.duration)**2;
    }
    const eta=early?-time:departing?v.duration-(age-dwell):0;
    const target=early?v.stop:v.next;
    const warning=stopped&&dwell-age<6.15&&dwell-age>.78;
    return {t:time,line:name,z,speed,accel,eta,age,travel,direction,routeEnd,stopped,warning,doors:opens-closes,
      departure:dwell-age,stop:v.stop,next:target,visit:v.index,phase:early?'arriving':stopped?(warning?'closing':opens-closes>.02?'boarding':'stopped'):eta<10?'arriving':'running'};
  }
  function boardAt(stop,time){
    const sim=tripAt(time);
    if(sim.stopped&&sim.stop===stop)return {remaining:Math.ceil(sim.departure),destination:STOPS[sim.routeEnd],here:true};
    const cycle=Math.max(0,Math.floor(time/PERIOD));
    const next=visits.filter(v=>v.stop===stop).map(v=>{
      let delta=cycle*PERIOD+v.start-time;
      if(delta<0)delta+=PERIOD;
      return {remaining:Math.ceil(delta),destination:terminus(v.dir),here:false};
    }).sort((a,b)=>a.remaining-b.remaining);
    return next[0];
  }
  return {name,stops,visits,PERIOD,tripAt,boardAt,terminus,DWELL,TRAVEL,route};
}
// M1: the first four legs are the original Airport Line loop (0-246 s); every
// timing in the crowd is written against it. The western legs come after it,
// so nothing in that loop moves.
export const M1=makeLine('M1',[0,1,2,1,0,3,4,3],[27,22,27,22,27,22,27,22],[36,38,38,36,36,36,36,36],true);
export const M2=makeLine('M2',[5,6,7,6],[27,22,27,22],[36,36,36,36]);
export const LINES={M1,M2};
export const lineOf=stop=>LINES[(typeof stop==='number'?STOPS[stop]:stop).line];
export const {visits,PERIOD,tripAt,boardAt,terminus,DWELL,TRAVEL}=M1;
export const ROUTE=M1.route;
// The two ends of the M1, by direction of travel.
export const EAST_END=2,WEST_END=4;
export function nearestDoor(relativeZ){
  return DOORS.reduce((a,b)=>Math.abs(a-relativeZ)<Math.abs(b-relativeZ)?a:b);
}
export function clockAt(seconds){
  const whole=Math.floor(17*3600+42*60+seconds+16);
  return [Math.floor(whole/3600)%24,Math.floor(whole/60)%60,whole%60].map(n=>String(n).padStart(2,'0'));
}
