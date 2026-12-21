import {merchants} from './market-guide.js';
import { clamp, smooth, mix, HALF } from './math.js';
import { nearestDoor, DOOR_WIDTH, EDGE, STOPS } from './timetable.js';
import {HOMES} from './homes.js';

// Collision is resolved in the support's own coordinates. In particular z
// stays in car coordinates between stops, even when seated or in a gangway.
const radius=.208, sill=1.464;
export const START={x:3.56,z:29.01,yaw:-.026,pitch:-.037};
const offsetAngle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export function clearObstacle(x,z,o,pad=radius){
  if(o.r!==undefined)return (x-o.x)**2+(z-o.z)**2>=(o.r+pad)**2;
  const dx=Math.max(0,Math.abs(x-o.x)-o.halfX),dz=Math.max(0,Math.abs(z-o.z)-o.halfZ);
  return dx*dx+dz*dz>=pad*pad;
}
export function stairAt(station,x,z) {
  return station?.stairs.find(a=>x>a.start-.05&&x<a.end&&Math.abs(a.z-z)<a.half);
}
export function supportHeight(s,x,z){
  const t=stairAt(s,x,z-s.z);
  if(t){
    const climb=clamp((x-t.start)/t.tread+.5,0,t.n);
    const next=t.upper==null?0:clamp((x-t.upper)/t.tread+.5,0,t.more);
    return (climb+next)*t.rise;
  }
  return s.ground?.(x,z-s.z)??0;
}
// sight: only what stands taller than a person blocks the view (benches, seats, bins and bags marked low do not,
// nor glass); a door (open()) lets through while it stands open
export function stationClear(s,x,z,pad=radius,sight=false) {
  const local=z-s.z;
  if(Math.abs(local)>39.38)return false;
  if(s.bounds) {
    if(!s.bounds(x,local,pad))return false;
  } else if(x>9.034) {
    const stair=s.stairs.find(a=>x<a.end-pad&&Math.abs(a.z-local)<a.half-pad-.11);
    if(!stair||Math.abs(stair.z-local)<pad+.053)return false;
  }
  return s.blocks.every(b=>sight&&(b.low||b.glass)||b.open?.()||clearObstacle(x,local,b,pad));
}
function carClear(train,x,z) {
  if(Math.abs(z)>21.763)return false;
  const gap=Math.min(Math.abs(z-8),Math.abs(z+8));
  if(gap<.59&&Math.abs(x)>.301)return false;
  const dz=Math.abs(z-nearestDoor(z));
  if(Math.abs(x)>.473&&dz>.66)return false;
  if(x< -1.071)return false;
  return train.blocks.every(b=>clearObstacle(x,z,b));
}
function portalOpen(relative,sim) {
  const tolerance=(DOOR_WIDTH*.5*sim.doors)-radius-.02;
  return sim.stopped&&Math.abs(relative-nearestDoor(relative))<tolerance;
}
// Use the very same curve for the clearance test and the actual step.
// Keep the time spent crossing short enough for a complete open-door dwell.
function crossing(from,aboard,doorZ,f){
  const initial=Math.min(from.x,2.121);
  const x=aboard?mix(from.x,2.393,smooth(.03,.86,f)):f<.245?
    mix(from.x,initial,smooth(0,.245,f)):mix(initial,.304,smooth(.245,1,f));
  return {x,z:mix(from.z,doorZ,smooth(0,.39,f))};
}
const stepDuration=aboard=>aboard?.843:1.037;
function doorBusy(p,sim,door){
  const crowd=p.world.crowd;
  if(!crowd)return false;
  const from=p.position(sim),duration=stepDuration(p.aboard),doorZ=sim.z+door;
  for(const a of crowd.walkers){
    if(!a.actor.visible||!a.duringStop||Math.abs(a.actor.position.z-doorZ)>4.28||a.actor.position.x>6.77)continue;
    for(let j=0;j<=12;j++){
      const u=j/12,q=a.duringStop(sim.t+u*duration,sim.z);
      if(!q)continue;
      const point=crossing(from,p.aboard,doorZ,smooth(0,1,u));
      if((point.x-q.x)**2+(point.z-q.z)**2<.495**2)return true;
    }
  }
  return false;
}
export class Player {
  constructor(world) {this.world=world;this.reset()}
  reset(id=0) {
    Object.assign(this,START,{stationId:id,aboard:false,seat:null,transition:null,free:null,cab:null,
      vx:0,vz:0,walk:0,sway:0,elevation:0,step:0,stride:0});
    this.z+=STOPS[id].z;
  }
  get station(){return this.world.stations[this.stationId]}
  // The line is the one of the last station (aboard: the one boarded at).
  get line(){return STOPS[this.stationId].line}
  get train(){return this.line==='M2'?this.world.train2:this.world.train}
  get onStreet(){return !this.aboard&&this.stationId!==2&&this.elevation>7.319}
  position(sim){
    return {x:this.x,z:this.aboard?sim.z+this.z:this.z};
  }
  look(dx,dy) {
    if(this.cab){
      this.cab.yaw=clamp(this.cab.yaw-dx,-1.284,1.284);
      this.cab.pitch=clamp(this.cab.pitch-dy,-.974,.52);
      return;
    }
    const p=this.free||this;
    p.yaw-=dx;p.pitch=clamp(p.pitch-dy,-1.488,1.488);
  }
  toggleCab(){
    if(this.cab){this.cab=null;return true}
    if(!this.aboard||this.transition)return false;
    this.free=null;this.vx=this.vz=this.sway=0;
    this.cab={yaw:0,pitch:-.197};
    return true;
  }
  toggleFree(sim){
    this.cab=null;
    if(this.free){this.free=null;return}
    this.vx=this.vz=0;
    this.free={...this.position(sim),y:(this.transition?this.transitionHeight:this.seat?1.181:1.652)+this.elevation,pitch:this.pitch,yaw:this.yaw};
  }
  attempt(x,z,sim){
    // World Z is used only for threshold checks. A closing door always
    // releases someone caught in the threshold to their current support.
    const global=this.aboard?z+sim.z:z;
    const rel=this.aboard?z:global-sim.z;
    if(x<EDGE+radius&&x>1.091) {
      if(!portalOpen(rel,sim)||(!this.aboard&&sim.stop.id!==this.stationId))return false;
    }
    const inside=x<sill;
    if(inside!==this.aboard&&!portalOpen(rel,sim))return false;
    if(inside){
      if(!carClear(this.train,x,rel))return false;
    }else{
      const s=this.world.stations[this.aboard?sim.stop.id:this.stationId];
      if(!s||!stationClear(s,x,global))return false;
    }
    if(this.world.crowd){
      for(const {actor} of this.world.crowd.walkers){
        if(!actor.visible)continue;
        const dx=actor.position.x,dz=actor.position.z;
        if((x-dx)**2+(global-dz)**2>=.425**2)continue;
        if((x-dx)**2+(global-dz)**2<(this.x-dx)**2+((this.aboard?this.z+sim.z:this.z)-dz)**2)return false;
      }
    }
    if(inside!==this.aboard){
      if(!inside)this.stationId=sim.stop.id;
      this.aboard=inside;
    }
    this.z=inside?rel:global;this.x=x;return true;
  }
  hint(sim){
    if(this.free||this.cab||this.transition)return null;
    if(this.seat)return {label:'Stand up',action:'stand'};
    const s=this.station;
    const door=nearestDoor(this.aboard?this.z:this.z-sim.z);
    const gap=Math.abs((this.aboard?this.z:this.z-sim.z)-door);
    if(sim.stopped&&sim.doors>.88&&sim.departure>4.193&&(this.aboard||s.id===sim.stop.id)
        &&gap<(this.aboard?.825:1.34)&&this.x<(this.aboard?2:4.111)&&this.x>-.64) {
      if(doorBusy(this,sim,door))return {label:'Let passengers through',passive:true,action:'yield',door};
      if(!this.aboard&&this.trip&&!this.trip.canRide())return {label:'Your card is short of the fare · Ticket machine',passive:true,action:'nofare',door};
      return {label:this.aboard?'Step onto '+sim.stop.name:'Board '+(sim.line||'M1'),action:'cross',door};
    }
    const items=this.aboard?this.train.seats:[...s.items,...s.seats];
    let best=null,score=1.7;
    for(const spot of items){
      if(spot.occupied)continue;
      const dx=spot.x-this.x,dz=spot.z-this.z,d=Math.hypot(dx,dz);
      const facing=-(dx*Math.sin(this.yaw)+dz*Math.cos(this.yaw))/(d||.001);
      // in the cabin the aisle seat stands in front of the window seat: the seat on your boarding pass comes first
      const cost=d-.392*facing-(spot.cabin&&spot.cabin===this.trip?.flight?.seat&&facing>.3?1:0);
      if((d<(spot.seat?1.387:1.92))&&cost<score&&facing>-.13){
        const label=spot.cabin?(spot.cabin===this.trip?.flight?.seat?'Sit down · seat '+spot.cabin+', yours':'Seat '+spot.cabin):spot.seat?'Take a seat':spot.action?.startsWith('merchant')?'Visit '+merchants[Number(spot.action.at(-1))].name:({ticket:'Use ticket machine',info:'Station information',coffee:'Visit Kettle & Co.',lumeCafe:'Read the Caffè Lume menu',folio:'Browse Folio',airportInfo:'Ask for directions',drop0:'Check in at desk 01',security:'Security check',kiosk:'Self check-in',dutyfree:'Aurelia Duty Free',aircraft:'Step aboard the aircraft',claim:'Baggage claim · belt 1',gate2:'Check gate A2',drop1:'Check desk 02',drop2:'Check desk 03',gate:'Check gate A1',flights:'View departures',map:'View network map',...(spot.action?.startsWith('home:')?{[spot.action]:'Knock at '+(HOMES[spot.action.slice(5)]?.address||'the door')}:{}),transfer:s.line==='M2'?'Change for the M1 · Airport Line':'Change for the M2 · Harbour Line',heritage:'Read the Old Market plaque'})[spot.action];
        best={label,action:spot.seat?'sit':spot.action,spot};score=cost;
      }
    }
    // a regular, when the player looks at them rather than at a seat or a counter
    const rs=this.world.residents;
    const near=rs?.near(this.x,this.aboard?this.z+sim.z:this.z,this.yaw);
    if(near&&near.cost<score)return {label:'Talk to '+rs.info(near).name.split(' ')[0],action:'talk',resident:near};
    return best;
  }
  interact(sim,callback){
    const hint=this.hint(sim);if(!hint||hint.passive)return false;
    const {spot}=hint;
    if(hint.action==='stand'){
      const previous=this.seat;
      this.animate(previous.returnX,previous.returnZ,this.yaw,1.652,false,sim);
      this.seat=null;
    }else if(hint.action==='sit'){
      this.seat={spot,returnX:this.x,returnZ:this.z};
      const fwd=spot.yaw+Math.PI;
      this.animate(spot.x,spot.z,fwd,1.181,true,sim);
    }else if(hint.action==='cross'){
      if(!this.aboard)this.trip?.ride();          // the card taps at the doorway
      this.transitionHeight=1.652;
      this.transition={kind:'cross',elapsed:0,aboard:this.aboard,door:hint.door,from:{...this.position(sim)},duration:stepDuration(this.aboard)};
      this.vx=this.vz=0;
    }else callback?.(hint.action,hint);
    return true;
  }
  animate(x,z,yaw,y,seated,sim){
    this.transitionHeight=seated?1.652:1.181;
    this.transition={kind:'seat',elapsed:0,duration:.51,from:{x:this.x,z:this.z,y:seated?1.652:1.181,pitch:this.pitch,yaw:this.yaw},to:{x,z,y,yaw:this.yaw+offsetAngle(yaw,this.yaw),pitch:seated?-.053:-.018}};
    this.vx=this.vz=0;
  }
  update(dt,keys,sim,footstep){
    const active=this.free||this;
    // keys, plus the touch joystick (touch.js) as an analog stick
    const stick=keys.stick||{x:0,y:0};
    const side=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+stick.x,front=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))+stick.y;
    const fast=keys.has('ShiftLeft')||keys.has('ShiftRight')||Math.hypot(stick.x,stick.y)>.97;
    const speed=(this.free?fast?14:5.1:fast?3.67:1.69)/Math.max(1,Math.hypot(side,front));
    const xSpeed=(side*Math.cos(active.yaw)-front*Math.sin(active.yaw))*speed;
    const zSpeed=(-front*Math.cos(active.yaw)-side*Math.sin(active.yaw))*speed;
    if(this.free) {
      active.x+=xSpeed*dt;active.z+=zSpeed*dt;
      active.y+=(Number(keys.has('Space'))-Number(keys.has('KeyQ')))*speed*dt;
      // The passenger still rides a moving belt or train and completes
      // interactions when the camera is detached.
    }
    const t=this.transition;
    if(t){
      t.elapsed+=dt;const f=smooth(0,t.duration,t.elapsed),a=t.from,b=t.to;
      if(t.kind==='cross'){
        const next=crossing(a,t.aboard,sim.z+t.door,f);
        this.x=next.x;
        const global=next.z;
        this.aboard=this.x<sill;this.z=global-(this.aboard?sim.z:0);
        this.stationId=sim.stop.id;
        this.transitionHeight=1.652+Math.sin(f*TAU2)*.019;
      }else{
        for(const prop of ['x','z','pitch','yaw'])this[prop]=mix(a[prop],b[prop],f);
        this.transitionHeight=mix(a.y,b.y,smooth(.09,1,f));
      }
      if(f>=1)this.transition=null;
      this.sway=0;return;
    }
    if(this.seat){this.sway=0;return}
    if(this.x>1.091&&this.x<EDGE+radius&&!portalOpen(this.aboard?this.z:this.z-sim.z,sim)){
      this.x=this.aboard?1.061:EDGE+radius+.025;
    }
    if(this.cab)return;
    const turn=1-Math.exp(-dt*16);
    this.vx=mix(this.vx,this.free?0:xSpeed,turn);this.vz=mix(this.vz,this.free?0:zSpeed,turn);
    const belt=this.aboard?0:this.station.belt?.(this.x,this.z-this.station.z)??0;
    const n=Math.max(1,Math.ceil(Math.hypot(this.vx+belt,this.vz)*dt/.055));
    let distance=0;
    for(let i=0;i<n;i++){
      const p=this.position(sim);
      this.attempt(this.x+(this.vx+belt)*dt/n,this.z,sim);
      this.attempt(this.x,this.z+this.vz*dt/n,sim);
      const q=this.position(sim);distance+=Math.hypot(q.x-p.x-belt*dt/n,q.z-p.z);
    }
    this.stride+=distance;this.walk+=distance*4.62;
    if(this.stride>(fast?.865:.694)){
      this.stride=0;this.step++;
      footstep?.(this.aboard?'car':this.station.street&&this.elevation>7.39?'square':this.elevation>.06?'stairs':this.x<2.39?'paving':'stone',this.step);
    }
    this.sway=mix(this.sway,Math.min(1,distance/(dt+.00001)/1.72),turn);
    const ground=this.aboard?0:supportHeight(this.station,this.x,this.z);
    this.elevation=mix(this.elevation,ground,turn);
  }
  camera(c,sim,settings){
    const p=this.free||this.position(sim);
    if(this.free) {
      c.position.set(p.x,p.y,p.z);c.rotation.set(p.pitch,p.yaw,0,'YXZ');return;
    }
    const moving=this.aboard?Math.min(1,Math.abs(sim.speed)/11):0;
    const g=settings.motion?1:0;
    if(this.cab){
      const travel=g*moving,front=sim.direction;
      c.position.set(.005*travel*Math.sin(sim.t*2.72),1.525+.003*travel*Math.sin(sim.t*18),sim.z+22.654*front);
      c.rotation.set(this.cab.pitch,this.cab.yaw+(front>0?Math.PI:0),.0016*travel*Math.sin(sim.t*3.1),'YXZ');
      return;
    }
    const bodyY=this.transition?this.transitionHeight??1.652:(this.seat?1.181:1.652);
    const bob=.017*this.sway*Math.sin(this.walk*2)+moving*(.0027*Math.sin(sim.t*16.1)+.002*Math.cos(sim.t*38));
    const drift=.014*this.sway*Math.cos(this.walk)+.0056*moving*Math.sin(sim.t*2.5);
    c.position.set(p.x+g*drift*Math.cos(this.yaw),this.elevation+bodyY+g*bob,p.z-g*drift*Math.sin(this.yaw));
    c.rotation.set(this.pitch,this.yaw,g*moving*.0018*Math.sin(sim.t*3.4),'YXZ');
  }
}
const TAU2=Math.PI*4;
