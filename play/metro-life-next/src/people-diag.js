// What every person in the city is doing, frame by frame: a reusable diagnosis
// used by the debug view (?debug=people) and by tools/people-qa.mjs.
//
// Walking people here play deterministic, pre-checked paths (journeys.js), so a
// "stuck" person is one whose plan says walk while they make no progress, and a
// "glide" one who moves without a figure that can walk (rigs.js). A person who
// stands at the end of a walk, waiting for the next, is waiting, not stuck.
import {canWalk,roles} from './rigs.js';

export const STATES=['walking','running','waiting','standing','sitting','riding','hidden'];
export function diagnose(a,t,memo){
  const p=a.actor.position,m=memo.get(a)||{x:p.x,z:p.z,yaw:a.actor.rotation.y,t,moved:t,dist:0};
  const dt=Math.max(1e-6,t-m.t),dx=p.x-m.x,dz=p.z-m.z,step=Math.hypot(dx,dz);
  const speed=a.actor.visible?step/dt:0;
  let dyaw=a.actor.rotation.y-m.yaw;dyaw=Math.atan2(Math.sin(dyaw),Math.cos(dyaw));
  const yawRate=Math.abs(dyaw)/dt;
  const intended=(a.speed||0)>.15;                 // the walk plan says move (journeys.js sets it)
  if(step>.01||!intended)m.moved=t;
  const kind=a.kind||'stand';
  let state=!a.actor.visible?'hidden':a.on===null&&a.rode?'riding':kind==='sit'?'sitting':
    speed>2.6?'running':speed>.15?'walking':kind==='walk'?'waiting':'standing';
  if(a.on===null&&kind==='walk'&&a.actor.visible&&!a.rode)state='riding';
  const stuckFor=intended&&a.actor.visible?t-m.moved:0;
  const stride=a.pose?.options?.stride||1.17;
  const cadence=speed/stride*2;                      // steps a second
  const faults=[];
  if(state==='walking'&&!canWalk(a.cast??0))faults.push('glide');
  if(stuckFor>2.5)faults.push('stuck');
  Object.assign(m,{x:p.x,z:p.z,yaw:a.actor.rotation.y,t,dist:m.dist+step});
  memo.set(a,m);
  return {state,speed,yawRate,cadence,stuckFor,faults,cast:a.cast,role:roles[a.cast??0]?.name};
}
