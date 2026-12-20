// The end of the jet bridge and the aircraft cabin, walked once the boarding pass is scanned (flow.boarded).
// The bridge (airside.js) ends in a hollow cab that turns towards the forward door of the AM-38 at stand A1
// (aircraft.js, placed at A below). The cabin is built inside the fuselage in the aircraft's own coordinates:
// x aft from the nose, y up from the apron, z across (+z is the left side facing the nose). A regional 2+2 cabin:
// a galley by the door, 29 rows (A C | D F), overhead bins, windows, wash lights; a lavatory bulkhead at the back.
// Sitting down in the seat on the boarding pass closes the door (game.js).
import * as T from '../vendor/three.module.min.js';
import {HALF,sides,seq,clamp,smooth,mix} from './math.js';
import {mat,light,steel,chrome,iron,black,white,rubber,navy} from './materials.js';
import {flow,PLAN} from './flow.js';

export const A={x:44.67,z:-17.979,y:-2.731,yaw:.131};       // the aircraft at stand A1 (aircraft.js instance 0)
const C=Math.cos(A.yaw),S=Math.sin(A.yaw);
export const toLocal=(x,z)=>{const px=x-A.x,pz=z-A.z;return [px*C-pz*S,px*S+pz*C]};
export const toWorld=(lx,lz)=>[A.x+lx*C+lz*S,A.z-lx*S+lz*C];
const FLOOR=3.451;                        // cabin floor, aircraft y (the forward door sill)
const WORLD_FLOOR=FLOOR+A.y;              // .72 m above the terminal floor
export const CABIN_FLOOR=WORLD_FLOOR;
const CY=4.323,W=2.042,H=2.171;           // fuselage centre line and radii (aircraft.js sections)
const DOOR={x:4.759,w:.97};
export const ROWS=29,PITCH=.79,ROW1=6.25;
const SEATS={A:1.1,C:.6,D:-.6,F:-1.1};
export const rowX=r=>ROW1+(r-1)*PITCH;
const AISLE=.36;

const pearl=mat(0xd5dbe2,'satin',1.41,.358,.315);
const lining=mat(0xe3dfd6,'enamel',1.3,.46,.06);
const kick=mat(0x7d838a,'polymer',.6,.6,.05);
const binMat=mat(0xebe8e1,'enamel',1.2,.36,.08);
const reveal=mat(0x5d6268,'polymer',.6,.5,.05);
const blind=mat(0xd8d3c8,'enamel',1,.5,.03);
const glassPane=mat(0x6f8ea6,0,1,.06,.3,0,'glass');
const hazard=mat(0xf2b632,'enamel',1,.5,.1);
const hazardDark=mat(0x1e2126,'enamel',1,.5,.1);
const panel=mat(0xcfcdc7,'enamel',1.1,.4,.1);
const carpet=mat(0x2b3f5a,'moquette',.55,.86,.01);
const aisleRun=mat(0x6a7f99,'moquette',.4,.8,.01);
const fabric=mat(0x1f3556,'moquette',.45,.82,.01);
const leather=mat(0x18263d,'polymer',.5,.5,.05);
const cover=mat(0x40b7bf,'twill',.5,.7,.01);
const tray=mat(0x9a9ea3,'polymer',.5,.5,.05);
const galleyMetal=mat(0xc9ccd0,'satin',.8,.25,.85);
const diamond=mat(0x8d9398,'slats',[.3,.3],.42,.7);
const wash=light(0xffdcae,2.4);
const strip=light(0xf6f2ea,1.5);
const sky=light(0xbcd8f2,1.25);
const amber=light(0xffc35a,1.2);

// width of the cabin wall at height y (aircraft coordinates), a little inside the skin
const wallAt=y=>(W-.11)*Math.sqrt(Math.max(0,1-((y-CY)/(H-.09))**2));

// ---------------------------------------------------------------------------------------------------------------
function cab(e,s){
  // the hollow bridge head: it docks beside the forward door and turns the passenger through 90 degrees
  const BZ=PLAN.bridge.z,k=e.kit();
  const x0=47.9,x1=50.32,z0=BZ-1.3,z1=BZ+1.49,y0=.431,y1=3.03;
  const mx=(x0+x1)/2,mz=(z0+z1)/2;
  // the outer shell, as the bridge head looks from the apron
  k.box(pearl,mx,y1+.05,mz,x1-x0,.1,z1-z0,.03);
  k.box(pearl,mx,y0-.12,mz,x1-x0,.18,z1-z0,.03);
  k.box(pearl,mx,(y0+y1)/2,z0,x1-x0,y1-y0,.1,.03);
  // the door side: solid either side of the opening, bellows round it
  const [dx]=toWorld(DOOR.x,-W),dw=DOOR.w+.08;
  // the outer east wall, open where the window is (1.47-2.43 m, all but .3 m at each end)
  const wy0=1.47,wy1=2.43,wz=(z1-z0)/2-.3;
  k.box(pearl,x1,(y0+wy0)/2,mz,.1,wy0-y0,z1-z0,.02);
  k.box(pearl,x1,(wy1+y1)/2,mz,.1,y1-wy1,z1-z0,.02);
  for(const d of sides)k.box(pearl,x1,(wy0+wy1)/2,mz+d*(wz+.15+.0),.1,wy1-wy0,.3,.02);
  for(const [a,b] of [[x0,dx-dw/2],[dx+dw/2,x1]])k.box(pearl,(a+b)/2,(y0+y1)/2,z1,b-a,y1-y0,.1,.02);
  k.box(pearl,dx,2.86,z1,dw,.34,.1,.02);
  // the rubber bellows that seal round the aircraft door: rings, open in the middle
  for(let j=0;j<5;j++){
    const z=z1+.07+j*.08,o=.28-j*.03;
    for(const d of sides)k.box(rubber,dx+d*(dw/2+o/2),1.72,z,o,2.4,.035,.01);
    k.box(rubber,dx,2.86+o/2-.1,z,dw+2*o,o,.035,.01);
  }
  // where the tunnel meets the wider head: close the corners and the strip over the tunnel roof
  for(const [a,b] of [[z0,BZ-1.15],[BZ+1.15,z1]]){
    k.box(pearl,x0,(y0+y1)/2,(a+b)/2,.1,y1-y0,b-a,.02);
    k.box(panel,x0+.06,1.7,(a+b)/2,.02,2.4,b-a);
  }
  k.box(panel,x0+.06,2.98,BZ,.02,.12,2.3);
  // inside: a ribbed steel floor, grey wall panels with seams and dark kick plates, ceiling lights
  k.ao=.72;
  k.box(diamond,mx,y0+.006,mz,x1-x0-.12,.012,z1-z0-.12);
  k.box(panel,mx,y1-.01,mz,x1-x0-.2,.02,z1-z0-.2);
  for(const z of [mz-.6,mz+.6])k.box(strip,mx,y1-.03,z,1.0,.01,.3);
  // south wall (opposite the door): panels, the bridge operator's console
  k.box(kick,mx,y0+.16,z0+.07,x1-x0-.2,.3,.02);
  k.box(panel,mx,1.75,z0+.065,x1-x0-.2,2.3,.02);
  for(let x=x0+.6;x<x1-.2;x+=.62)k.box(reveal,x,1.75,z0+.078,.012,2.3,.006);
  const cx0=(x0+x1)/2+.3,cz0=z0+.42;
  k.box(mat(0x3d454e,'satin',.8,.4,.5),cx0,y0+.5,cz0,1.3,1.0,.55,.04);
  k.box(mat(0x2b3138,'polymer',.6,.5,.1),cx0,y0+1.03,cz0+.05,1.34,.06,.6,.02);
  k.local(cx0-.2,y0+1.28,cz0-.12,0,b=>{
    b.box(black,0,0,0,.6,.38,.04,.01);
    b.box(light(0x7fc8ff,1.1),0,0,.022,.54,.32,.006);
  },-.25);
  k.rod(black,[cx0+.35,y0+1.06,cz0+.1],[cx0+.35,y0+1.22,cz0+.1],.015,8);
  k.ellipsoid(black,cx0+.35,y0+1.24,cz0+.1,.03,.03,.03,8);
  for(const [i,col] of [0x5fe8a0,0xffc35a,0xff5a46,0x5fe8a0].entries())k.box(light(col,1.3),cx0+.05+i*.07,y0+1.065,cz0+.22,.04,.012,.04);
  k.local(cx0,y0+1.7,z0+.085,0,b=>b.face(e.art.get('airline'),0,0,0,.9,.13));
  // east wall: a window out over the apron, a handrail beneath it
  k.box(kick,x1-.07,y0+.16,mz,.02,.3,z1-z0-.2);
  k.box(panel,x1-.065,.82+y0/2,mz,.02,.8,z1-z0-.2);
  k.box(panel,x1-.065,2.72,mz,.02,.55,z1-z0-.2);
  k.box(glassPane,x1-.06,1.95,mz,.02,.95,z1-z0-.6);
  k.box(reveal,x1-.07,1.95,mz,.03,1.02,.04);
  k.box(chrome,x1-.13,1.05,mz,.04,.04,z1-z0-.5);
  // hazard stripes along the edge where the floor rises to the aircraft
  k.ao=1;
  const rz0=z1-.95,rz1=z1+.12;
  for(let i=0;i<8;i++){
    const x=dx-dw/2-.55+i*.25;
    k.box(i%2?hazardDark:hazard,x,y0+.014,rz0-.1,.25,.006,.12);
  }
  // the ramp plate up to the sill of the aircraft door
  k.quad(diamond,[dx-dw/2,y0+.015,rz0],[dx+dw/2,y0+.015,rz0],[dx+dw/2,WORLD_FLOOR+.004,rz1],[dx-dw/2,WORLD_FLOOR+.004,rz1]);
  k.box(amber,dx,y0+.02,rz0,dw,.01,.04);
  k.build('A1 · bridge head',s.parent);
  return {x0,x1,z0,z1,dx,dw,rz0,rz1,y0};
}

// ---------------------------------------------------------------------------------------------------------------
function seatRow(k){
  // one row of four seats in aircraft coordinates at x=0, facing the nose (-x)
  for(const d of sides)k.shade(.05,FLOOR+.006,d*.85,.75,1.15,.62);
  k.ao=.78;
  for(const [letter,z] of Object.entries(SEATS)){
    k.box(fabric,0,FLOOR+.43,z,.46,.12,.46,.04);
    k.local(.21,FLOOR+.8,z,0,b=>{
      b.box(fabric,0,0,0,.1,.66,.46,.04);
      b.box(cover,-.055,.22,0,.012,.24,.4,.006);
      b.box(leather,.055,-.05,0,.02,.5,.4,.008);
      b.box(tray,.07,.05,0,.012,.28,.34,.006);
    },0,0,-.17);
  }
  // armrests and legs per pair
  for(const d of sides){
    for(const z of [d*.35,d*.85,d*1.35])k.box(leather,.02,FLOOR+.62,z,.42,.05,.05,.015);
    k.ao=.55;
    for(const x of [-.14,.14])k.box(steel,x,FLOOR+.18,d*.85,.04,.36,.04);
    for(const x of [-.15,.15])k.box(steel,x,FLOOR+.36,d*.85,.035,.035,.9);   // the seat frame rails
    k.ao=.78;
  }
  k.ao=1;
}

function cabinShell(e,s,g){
  const k=e.kit(),x0=3.85,x1=28.9;
  // floor: carpet and the aisle runner
  k.ao=.62;
  k.box(carpet,(x0+x1)/2,FLOOR-.005,0,x1-x0,.01,2*wallAt(FLOOR+.05));
  k.ao=.8;
  k.box(aisleRun,(x0+x1)/2,FLOOR+.002,0,x1-x0-1.9,.004,.7);
  k.ao=1;
  for(const d of sides)k.box(light(0xffd9a0,.7),(x0+x1)/2+.95,FLOOR+.006,d*.36,x1-x0-3.8,.006,.012);
  // the curved sidewalls and ceiling (two-sided strips round the profile)
  const prof=[];for(let i=0;i<=14;i++){const t=i/14,y=mix(FLOOR,CY+1.12,t);prof.push([y,wallAt(y)])}
  const gap=[DOOR.x-DOOR.w/2-.02,DOOR.x+DOOR.w/2+.02],doorTop=FLOOR+1.95;
  for(const d of sides){
    for(let i=0;i<prof.length-1;i++){
      const [ya,za]=prof[i],[yb,zb]=prof[i+1];
      // on the door side the lining stops either side of the open door, below its head
      const runs=d<0&&yb<=doorTop+.01?[[x0,gap[0]],[gap[1],x1]]:[[x0,x1]];
      // brightness by height: dim at the floor, full at the windows, in the shade of the bins above
      const shadeAt=y=>y<FLOOR+.4?.5+(y-FLOOR):y<CY+.45?Math.min(1,.82+(y-FLOOR)*.08):.62;
      const m=yb<=FLOOR+.42?kick:lining,sa=shadeAt(ya),sb=shadeAt(yb);
      for(const [xa,xb] of runs)for(const flip of [0,1]){
        const a=[xa,ya,d*za],b=[xb,ya,d*za],c=[xb,yb,d*zb],q=[xa,yb,d*zb];
        if((d>0)!==!!flip)k.quad(m,a,b,c,q,null,[sa,sa,sb,sb]);else k.quad(m,b,a,q,c,null,[sa,sa,sb,sb]);
      }
    }
  }
  // the door frame, from inside
  for(const x of gap)k.box(panel,x,FLOOR+.98,-(wallAt(FLOOR+1)-.02),.06,1.96,.22,.02);
  k.box(panel,DOOR.x,doorTop+.02,-(wallAt(doorTop)-.02),DOOR.w+.1,.06,.22,.02);
  k.box(amber,DOOR.x,FLOOR+.01,-(wallAt(FLOOR+.05)-.12),DOOR.w,.008,.04);
  const cy=CY+1.12;
  for(const flip of [0,1]){
    const wz=wallAt(cy),a=[x0,cy,-wz],b=[x1,cy,-wz],c=[x1,cy,wz],q=[x0,cy,wz];
    if(flip)k.quad(panel,a,b,c,q,null,.72);else k.quad(panel,b,a,q,c,null,.72);
  }
  k.box(strip,(x0+x1)/2,cy-.01,0,x1-x0-.6,.01,.16);
  // windows along both walls, one per row, and the warm wash lights under the bins
  for(const d of sides){
    for(let r=1;r<=ROWS;r++){
      const x=rowX(r)+.08,y=CY+.18,z=d*(wallAt(y)-.012);
      const down=(r*7+(d>0?3:0))%5===0?.55:(r*3+(d>0?1:0))%7===0?.3:0;
      k.local(x,y,z,d>0?Math.PI:0,b=>{
        b.face(binMat,0,0,.003,.36,.48,.15,5);
        b.face(reveal,0,0,.006,.29,.39,.12,5);
        b.face(sky,0,-.33*down/2,.009,.24,.33*(1-down),.1,5);
        if(down)b.face(blind,0,.165-.33*down/2,.01,.24,.33*down,.02,2);
      },0,-d*.12);
    }
    // overhead bins: a long rounded box per side with seams, the call strip beneath
    const by=CY+.72,bz=d*1.42;
    k.ao=.9;
    k.box(binMat,(rowX(1)+rowX(ROWS))/2,by,bz,rowX(ROWS)-rowX(1)+1,.5,.66,.08);
    k.ao=1;
    for(let r=1;r<=ROWS;r+=2)k.box(panel,rowX(r)-.38,by,d*1.1,.01,.46,.02);
    k.box(wash,(rowX(1)+rowX(ROWS))/2,by-.28,d*1.13,rowX(ROWS)-rowX(1)+.8,.012,.03);
    k.ao=.55;
    k.box(panel,(rowX(1)+rowX(ROWS))/2,by-.3,d*1.42,rowX(ROWS)-rowX(1)+1,.03,.6);
    k.ao=1;
    for(let r=1;r<=ROWS;r++){
      k.box(black,rowX(r)-.05,by-.32,d*1.25,.08,.012,.18);
      k.box(amber,rowX(r)-.05,by-.315,d*.95,.03,.006,.03);
    }
  }
  // the forward galley (opposite the door) and the flight-deck bulkhead
  k.box(panel,x0,CY,0,.06,2.4,3.6);
  k.box(navy,x0+.04,CY+.1,0,.01,1.86,.8,.01);
  k.local(x0+.05,CY+.95,0,HALF,b=>b.face(e.art.get('airline'),0,0,0,1.1,.16));
  for(const [i,x] of [4.25,4.75,5.25].entries()){
    k.box(galleyMetal,x,FLOOR+.5,1.38,.48,1.0,.5,.02);
    k.box(black,x,FLOOR+.98,1.13,.4,.02,.01);
    k.box(galleyMetal,x,FLOOR+1.6,1.38,.48,.5,.5,.02);
    k.box(i===1?amber:light(0x8fe0b0,.9),x+.15,FLOOR+1.75,1.125,.04,.04,.006);
  }
  k.box(panel,4.75,FLOOR+1.1,1.38,1.5,.2,.5,.02);
  // a curtain line between the galley and row 1
  k.box(chrome,5.75,CY+.95,.9,.02,.02,1.1);
  // aft bulkhead: two lavatory doors
  k.box(panel,x1,CY,0,.06,2.4,3.6);
  for(const d of sides){
    k.box(white,x1-.04,FLOOR+.98,d*.75,.02,1.9,.66,.02);
    k.box(chrome,x1-.06,FLOOR+1.0,d*.5,.02,.12,.03);
    k.box(light(0x8fe0b0,.9),x1-.06,FLOOR+1.85,d*.75,.01,.05,.12);
  }
  k.build('AM-38 · cabin',g);
  // seats: one row, instanced down the cabin
  const r=e.kit();seatRow(r);
  r.build('AM-38 · seats',g,Array.from({length:ROWS},(_,i)=>[rowX(i+1),0,0]));
  // row numbers on the bins
  const n=e.kit();
  for(let i=1;i<=ROWS;i++)for(const d of sides)n.box(light(0xffffff,.6),rowX(i)-.05,CY+.43,d*1.08,.06,.04,.005);
  n.build('AM-38 · row lights',g);
}

// ---------------------------------------------------------------------------------------------------------------
export function boarding(e,s){
  const c=cab(e,s);
  const g=e.group('Aurelia Air · AM-38 cabin',s.parent);
  g.position.set(A.x,A.y,A.z);g.rotation.y=A.yaw;
  cabinShell(e,s,g);
  // seats you can sit in: station coordinates; facing the nose
  const yaw=Math.atan2(C,-S)-Math.PI;
  for(let r=1;r<=ROWS;r++)for(const [letter,lz] of Object.entries(SEATS)){
    const [x,z]=toWorld(rowX(r)+.02,lz);
    s.seats.push({x,z:s.z+z,yaw,owner:s,seat:true,cabin:r+letter,aisle:toWorld(rowX(r)+.02,0)});
  }
  // the crew greet you at the door
  const [gx,gz]=toWorld(DOOR.x,-1.25);
  s.items.push({x:gx,z:s.z+gz,action:'aircraft'});
  // walkable once boarded: the bridge, its head, the door and the cabin aisle
  const {z:BZ,half,to}=PLAN.bridge,bounds=s.bounds,ground=s.ground;
  const inCab=(x,z,r)=>x>c.x0+r-.05&&x<c.x1-.12-r&&z>c.z0+.12+r&&z<c.z1-.1-r;
  const inDoor=(x,z,r)=>Math.abs(x-c.dx)<c.dw/2-r&&z>c.z1-.5&&z<c.z1+.4;
  const inCabin=(x,z,r)=>{
    const [lx,lz]=toLocal(x,z);
    if(lx>3.95+r&&lx<5.6&&Math.abs(lz)<(lx>4.0&&lx<5.5?1.13:1.3)-r)return true;    // the galley and door area
    if(Math.abs(lx-DOOR.x)<DOOR.w/2-r&&lz<-.5&&lz>-2.3)return true;                    // through the door
    return lx>5.4&&lx<rowX(ROWS)+.35&&Math.abs(lz)<AISLE-r;                              // the aisle
  };
  s.bounds=(x,z,r)=>{
    if(x>31.8&&z>BZ-1.4&&z<BZ+4.2){
      if(!flow.boarded&&!flow.arriving)return x<32.04-r&&bounds(x,z,r);
      if(Math.abs(z-BZ)<half-r&&x<c.x0+.2)return true;
      return inCab(x,z,r)||inDoor(x,z,r)||inCabin(x,z,r);
    }
    return bounds(x,z,r);
  };
  s.ground=(x,z)=>{
    if(x>31.9&&z>BZ-1.4&&z<BZ+4.2){
      if(x>c.x0-.05&&z<c.rz0)return c.y0;
      if(x>c.x0-.05&&z<c.rz1)return mix(c.y0,WORLD_FLOOR,clamp((z-c.rz0)/(c.rz1-c.rz0)));
      if(z>=c.rz1-.01&&x>40)return WORLD_FLOOR;
      return bridgeFloor(x);
    }
    return ground?ground(x,z):0;
  };
}
export function bridgeFloor(x){
  return smooth(32.25,33.3,x)*.175+smooth(39.8,40.8,x)*.256;
}
