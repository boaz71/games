import * as T from '../vendor/three.module.min.js';
import { PERIOD } from './timetable.js';
import {clamp,mix,smooth} from './math.js';
import {supportHeight,stairAt,clearObstacle} from './player.js';
import {canWalk,roles,castFault} from './rigs.js';
// A walker must be a figure with a leg rig (rigs.js): a standing or seated
// figure would glide, or walk in a sitting pose.
const walkable=(id,where='')=>{if(!canWalk(id))castFault('Cast '+id+' ('+roles[id].name+') cannot walk '+where)};

// Arc length, acceleration and deceleration are computed once per walk.
// Every performance of a journey can be sampled at an arbitrary time,
// including a frame in the middle of a ride after a cinematic cut.
const angle=(a,b,k)=>a+k*Math.atan2(Math.sin(b-a),Math.cos(b-a));
export function path(start,end,points,lookIn,lookOut){
  const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)));
  const length=curve.getLength(),duration=end-start,ramp=Math.min(.67,duration*.23);
  const speed=length/(duration-ramp),p=new T.Vector3(),d=new T.Vector3();
  return t=>{
    const dt=clamp(t-start,0,duration);
    const accel=clamp(Math.min(dt,duration-dt)/ramp);
    const distance=dt<ramp?.5*dt*dt/ramp*speed:dt>duration-ramp?
      length-.5*(duration-dt)**2/ramp*speed:(dt-.5*ramp)*speed;
    const s=clamp(distance/length);
    curve.getPointAt(s,p);curve.getTangentAt(s,d);
    let yaw=Math.atan2(d.x,d.z);
    if(lookIn!=null)yaw=angle(lookIn,yaw,smooth(start-.22,start+.53,t));
    if(lookOut!=null)yaw=angle(yaw,lookOut,smooth(end-.23,end+.56,t));
    return {x:p.x,z:p.z,yaw,distance,weight:accel,speed};
  };
}
function period(t,start,duration=PERIOD){
  return start+(((t-start)%duration+duration)%duration);
}
// One gait cycle spans two steps. Use a continuous blend at both landings
// so the feet stay on the horizontal treads as the body changes elevation.
export function stepProfile(station,x,z,yaw){
  const flight=stairAt(station,x,z);
  if(!flight)return null;
  const second=flight.upper!=null&&x>flight.upper-.5;
  const origin=second?flight.upper:flight.start;
  const count=second?flight.more:flight.n;
  const u=(x-origin)/flight.tread;
  const blend=smooth(-.32,1.1,u)*(1-smooth(count-1.07,count+.12,u));
  if(blend<.001)return null;
  const forward=Math.sin(yaw);
  return {phase:Math.sign(forward)*(u-.5)*.5+.285,blend,stride:flight.tread*2,
    grade:forward*flight.rise/flight.tread};
}
function onFoot(a,s,t,sample,avoid=null){
  const {distance,yaw,weight}=sample;
  let {x,z}=sample;
  const onSquare=s.street&&x>8.2;
  if(avoid&&(x>2.85&&x<8.22||onSquare)&&weight>.05){
    const lx=x-avoid.x,lz=z+s.z-avoid.z;
    const side=lx*Math.cos(yaw)-lz*Math.sin(yaw);
    const ahead=lx*Math.sin(yaw)+lz*Math.cos(yaw);
    const bias=side>0?1:-1;
    const offset=bias*(1-smooth(.05,.755,Math.abs(side)))*(1-smooth(.17,1.65,Math.abs(ahead)))*.61*weight;
    const dx=offset*Math.cos(yaw),dz=-offset*Math.sin(yaw);
    if(!onSquare||s.bounds(x+dx,z+dz,.21)&&s.blocks.every(b=>clearObstacle(x+dx,z+dz,b,.21))){
      x+=dx;z+=dz;
    }
  }
  a.actor.position.set(x,supportHeight(s,x,z+s.z),z+s.z);
  a.actor.rotation.y=yaw;
  a.update(t,distance,weight,0,stepProfile(s,x,z,yaw));
  a.progress=distance;a.speed=sample.speed*weight;
}
function ride(a,sim,sample){
  a.actor.position.set(sample.x,0,sim.z+sample.z);
  a.actor.rotation.y=sample.yaw;
  a.update(sim.t,sample.distance,0,.018*sim.accel);
  a.speed=0;
}

// Each trip has a station entrance, a walk through a door while it is
// open, a section relative to the carriage and an exit at another stop.
export function traveller(world,lib,id,options,start,end){
  walkable(id,'(traveller from '+world.stations[start.id]?.name+')');
  const a=lib.make(id,world.e.scene,options);a.cast=id;a.kind='walk';
  const arrive=path(...start.enter),walkIn=path(...start.route),walkOut=path(...end.route);
  const from=world.stations[start.id],to=world.stations[end.id];
  const first=start.street?.[0]??start.enter[0];
  const last=end.street?.[1]??end.route[1];
  const head=start.street&&path(...start.street);
  const tail=end.street&&path(...end.street);
  const wait=walkIn(start.route[1]+1);
  const plan=time=>{
    const t=period(time,first);
    if(t>=last)return null;
    if(head&&t<start.enter[0])return {at:from,sample:head(t)};
    if(t<start.route[0]-.28)return {at:from,sample:arrive(t)};
    if(t<start.route[1]+1)return {at:from,sample:walkIn(t)};
    if(t<end.route[0]-.25)return {at:null,sample:wait};
    if(tail&&t>end.route[1])return {at:to,sample:tail(t)};
    return to?{at:to,sample:walkOut(t)}:null;
  };
  // Predict only during a dwell. Train and platform share the same
  // origin along the track for the entire duration of a door crossing.
  a.duringStop=(time,trainZ)=>{
    const p=plan(time);
    return p&&{x:p.sample.x,z:p.sample.z+(p.at?.z??trainZ)};
  };
  a.resident=options.resident;a.dest=end.id;
  a.tick=(sim,avoid)=>{
    const p=plan(sim.t);
    a.actor.visible=!!p;
    if(!p)return;
    // (where they are, for the regulars: residents.js)
    a.on=p.at?p.at.id:null;if(!p.at)a.rode=true;else if(p.at===from)a.rode=false;
    if(p.at)onFoot(a,p.at,sim.t,p.sample,avoid);
    else ride(a,sim,p.sample);
  };
  return a;
}
export function pedestrian(world,lib,id,options,station,start,periodLength,routes){
  walkable(id,'('+world.stations[station]?.name+(options.street?' street':'')+' '+routes[0][2][0].map(v=>v.toFixed(0))+')');
  const a=lib.make(id,world.e.scene,options),s=world.stations[station];a.cast=id;a.kind='walk';
  const walks=routes.map(r=>({start:r[0],sample:path(...r)}));
  const plan=time=>{
    const t=period(time,start,periodLength);
    const part=walks.findLast(v=>v.start-.32<=t)||walks[0];
    return part.sample(t);
  };
  a.duringStop=time=>{
    const p=plan(time);
    return {x:p.x,z:p.z+s.z};
  };
  a.tick=(sim,avoid)=>{
    a.actor.visible=options.gardens||options.market||options.street?s.street.parent.visible:s.parent.visible;
    if(a.actor.visible)onFoot(a,s,sim.t,plan(sim.t),avoid);
  };
  return a;
}
