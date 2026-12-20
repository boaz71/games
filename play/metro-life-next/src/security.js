// Security, brought over from Departure Gate (Godot), now the line across the departures hall that divides the
// check-in hall (landside, +z) from the gates (airside, -z). Four lanes stand in a frosted glass partition: lanes 1
// and 2 are open, 3 and 4 closed with a belt. Each lane has a roller table with grey trays, an x-ray tunnel with
// rubber curtains, a walk-through arch with a status lamp, a screening monitor and an exit roller; after the arch a
// pair of glass flaps opens only for a screened passenger (flow.js). The traveller stops in front of an arch (E).
import {steel,iron,chrome,rubber,black,white,mat,light,glass,navy} from './materials.js';
import {flow,PLAN} from './flow.js';
import {smooth} from './math.js';

const shell=mat(0xe9eae6,'enamel',.7,.3,.2);
const cowl=mat(0x2b3b4a,'satin',.7,.36,.5);
const tray=mat(0x8c939a,'polymer',.5,.55,.05);
const mat0=mat(0x555c63,'polymer',.4,.8,.02);
const frit=mat(0xe8ecef,'enamel',.8,.42,.12);
const rail=mat(0x5a6670,'satin',.8,.33,.62);
const go=light(0x5fe8a0,1.9);
const amber=light(0xffc35a,1.6);
const red=light(0xff5a46,1.5);
const belt=mat(0x1d3f78,'polymer',.4,.5,.05);

export const ARCH_Z=PLAN.line;
const Z=ARCH_Z;
// centre line (x), side (the two machines of a pair stand back to back), open
export const LANES=[[16.6,1,true],[19.2,-1,true],[21.9,1,false],[24.5,-1,false]];
export const archX=(cx,m)=>cx-m*.42;
// the x extent of a lane: from the outer arch post to the far side of its machine
const extent=(cx,m)=>m>0?[cx-1.035,cx+1.24]:[cx-1.24,cx+1.035];
const POST=.55;                            // half the arch's width, to its posts

function lane(k,cx,m,open){
  const mx=cx+m*.78;                       // the belt and machine side of the lane
  // entry roller with a stack of grey trays
  k.box(steel,mx,.74,Z+1.55,.66,.06,1.1,.01);
  for(let i=0;i<7;i++)k.rod(chrome,[mx-.3,.78,Z+1.07+i*.16],[mx+.3,.78,Z+1.07+i*.16],.022,8);
  for(const d of [-1,1])k.box(iron,mx+d*.28,.37,Z+1.55,.05,.72,1.0);
  for(let i=0;i<5;i++)k.box(tray,mx,.85+i*.045,Z+1.9,.5,.04,.36,.01);
  if(open)k.box(tray,mx,.83,Z+1.25,.5,.07,.36,.01);
  // the x-ray tunnel with rubber curtains at both ends
  k.box(shell,mx,.72,Z,.92,1.44,1.62,.06);
  k.box(cowl,mx,1.47,Z,.96,.08,1.66,.02);
  for(const d of [1,-1]){
    const z=Z+d*.82;
    k.box(black,mx,.98,z,.62,.46,.02);
    for(let i=0;i<6;i++)k.box(rubber,mx-.26+i*.104,.98,z+d*.015,.09,.44,.006);
  }
  k.box(open?go:red,mx+m*.47,1.25,Z+.65,.012,.05,.05);
  // the screening monitor beside the exit
  k.box(cowl,mx+.08,1.52,Z-.55,.5,.03,.3,.01);
  k.box(black,mx+.08,1.72,Z-.62,.46,.3,.04,.01);
  if(open)k.box(light(0x6fa9d8,.9),mx+.08,1.72,Z-.645,.4,.25,.008);
  // exit roller
  k.box(steel,mx,.74,Z-1.55,.66,.06,1.1,.01);
  for(let i=0;i<7;i++)k.rod(chrome,[mx-.3,.78,Z-2.03+i*.16],[mx+.3,.78,Z-2.03+i*.16],.022,8);
  for(const d of [-1,1])k.box(iron,mx+d*.28,.37,Z-1.55,.05,.72,1.0);
  // the walk-through arch, its lamp towards the queue
  const ax=archX(cx,m);
  for(const d of [-1,1]){
    k.box(shell,ax+d*POST,1.07,Z,.13,2.14,.52,.03);
    k.box(cowl,ax+d*POST,.06,Z,.17,.12,.56,.01);
  }
  k.box(shell,ax,2.2,Z,POST*2+.15,.16,.56,.03);
  k.box(black,ax,2.2,Z+.285,.5,.08,.01);
  k.box(open?go:red,ax-.12,2.2,Z+.29,.12,.04,.006);
  k.box(amber,ax+.12,2.2,Z+.29,.06,.04,.006);
  // the lane number over the arch
  k.box(navy,ax,2.48,Z+.05,.36,.3,.04,.01);
  k.box(light(0xffffff,1.1),ax,2.48,Z+.075,.22,.2,.006);
  // rubber floor through the lane
  k.box(mat0,cx+m*.2,.006,Z,1.9,.012,4.4);
  // a closed lane: a retractable belt across the queue
  if(!open){
    for(const d of [-1,1]){
      k.lathe(rail,ax+d*.5,0,Z+1.3,[[0,.16],[.03,.16],[.05,.04],[.95,.035],[1,.05],[1.02,0]],10);
    }
    k.box(belt,ax,.92,Z+1.3,1.0,.05,.012);
  }
}
// The frosted glass partition along the line, broken only by the lanes.
function partition(k,s){
  const gaps=LANES.map(([cx,m])=>extent(cx,m)).sort((a,b)=>a[0]-b[0]);
  const runs=[];let x=PLAN.wall+.06;
  for(const [a,b] of gaps){if(a-x>.05)runs.push([x,a]);x=Math.max(x,b)}
  if(32.04-x>.05)runs.push([x,32.04]);
  for(const [a,b] of runs){
    const w=b-a,mid=(a+b)/2;
    k.box(rail,mid,.06,Z,w,.12,.12,.01);
    k.box(frit,mid,.62,Z,w,1.0,.05,.008);
    k.box(glass,mid,1.71,Z,w,1.18,.03);
    k.box(rail,mid,2.33,Z,w,.07,.1,.01);
    k.box(steel,mid,1.12,Z+.04,w,.03,.03);
    for(let q=a;q<=b+.01;q+=Math.max(.9,w/Math.max(1,Math.round(w/1.6)))){
      k.box(rail,Math.min(q,b-.03),1.19,Z,.06,2.38,.09,.01);
    }
    s.blocks.push({x:mid,z:Z,halfX:w/2,halfZ:.07,glass:true});
  }
}
export function security(e,s){
  const k=e.kit();
  const p=e.group('Security · lanes 1 to 4',s.parent);
  for(const [cx,m,open] of LANES)lane(k,cx,m,open);
  partition(k,s);
  // the overhead sign, towards the check-in desks, and its back towards the gates
  const sx=20.55,sz=Z+2.6;
  k.box(cowl,sx,3.32,sz,4.4,.62,.16,.03);
  k.local(sx,3.32,sz+.09,0,b=>b.face(e.art.get('security'),0,0,0,4.2,.48));
  k.local(sx,3.32,sz-.09,Math.PI,b=>b.face(e.art.get('security'),0,0,0,4.2,.48));
  for(const x of [sx-1.9,sx+1.9])k.rod(steel,[x,3.63,sz],[x,6.9,sz],.012,6);
  k.shade(20.5,.013,Z,10.6,5.4,.5);
  // the queue for lane 2: a belt-lined channel where travellers wait their turn (crowd.js); lane 1 is kept clear
  const qx=archX(19.2,-1);
  for(const d of [-1,1]){
    const x=qx+d*.62;
    for(const z of [Z+1.15,Z+2.3,Z+3.45,Z+4.6])k.lathe(rail,x,0,z,[[0,.16],[.03,.16],[.05,.04],[.95,.035],[1,.05],[1.02,0]],10);
    k.box(belt,x,.92,Z+2.875,.012,.05,3.45);
    s.blocks.push({x,z:Z+2.875,halfX:.06,halfZ:1.78,low:true});
  }
  k.build('Security lanes',p);
  // glass flaps after each open arch: they swing aside once the traveller is screened
  for(const [cx,m,open] of LANES){
    const ax=archX(cx,m);
    s.blocks.push({x:cx+m*.78,z:Z,halfX:.5,halfZ:2.15});
    for(const d of [-1,1])s.blocks.push({x:ax+d*POST,z:Z,r:.09});
    if(!open){s.blocks.push({x:ax,z:Z+1.3,halfX:.5,halfZ:.06});continue}
    s.items.push({x:ax,z:s.z+Z+1.2,action:'security'});
    s.blocks.push({x:ax,z:Z-.7,halfX:.42,halfZ:.08,open:()=>flow.screened});
    const flaps=[];
    for(const d of [-1,1]){
      const f=e.kit();
      f.box(steel,d*.03,.55,0,.06,1.1,.08,.01);
      f.box(glass,-d*.21,.75,0,.36,.62,.02);
      f.box(go,d*.03,1.12,0,.04,.02,.04);
      const leaf=f.build('Lane flap',p);leaf.position.set(ax+d*.46,0,Z-.7);
      leaf.children.forEach(q=>q.userData.moving=true);
      flaps.push([leaf,d]);
    }
    let open01=0;
    s.motion.push(()=>{
      open01+=((flow.screened?1:0)-open01)*.12;
      for(const [leaf,d] of flaps)leaf.rotation.y=-d*smooth(0,1,open01)*1.45;
    });
  }
}
