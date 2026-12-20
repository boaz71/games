// The departures flow of Airport Terminal, in the order a traveller meets it:
//   platform -> (glass wall along the airside) -> check-in hall at the north end (desks 01-03, self check-in,
//   queue lanes) -> security line across the hall (security.js) -> Aurelia Duty Free, a walk-through shop ->
//   Kettle & Co., seating and Gate A1 -> the connector and the jet bridge, walked to the aircraft door.
// Arriving passengers leave the airside by the one-way arrivals exit in the platform wall, straight onto the M1.
// Doors and barriers are blocks with open() that read flow.js; game.js keeps flow up to date.
import {HALF,sides,seq,clamp,smooth,mix} from './math.js';
import {mat,light,steel,iron,chrome,black,white,brass,glass,rubber,navy,blue,red,safety} from './materials.js';
import {hanging,lightbox} from './station.js';
import {flow,PLAN} from './flow.js';
import {security} from './security.js';
import {boarding,bridgeFloor} from './cabin.js';

const frame=mat(0x52606a,'satin',1.081,.327,.61);
const satin=mat(0xc6cbd0,'satin',2.47,.294,.71);
const enamel=mat(0xf1f1eb,'enamel',1.361,.397,.257);
const oak=mat(0xd9b48a,'oak',[2.2,3.1],.5,.04);
const walnut=mat(0x6e4a32,'oak',[2.2,3.1],.45,.05);
const terrazzo=mat(0x34383c,'stone',2.7,.22,.12);
const marble=mat(0xeeebe6,'stone',2.2,.2,.08);
const gold=mat(0xd9b06a,'satin',.8,.27,.86);
const ink=mat(0x18222c,'enamel',.8,.3,.3);
const carpet=mat(0x2f4a66,'moquette',.6,.85,.01);
const lining=mat(0xe9e7e1,'enamel',1.2,.45,.1);
const warm=light(0xffe2b8,2.2);
const shelfGlow=light(0xfff1d8,1.5);
const cool=light(0xdff2ff,2.4);
const amber0=light(0xffc35a,1.4);

// ---------------------------------------------------------------------------------------------------------------
// The glass wall between the platform and the airside, with the arrivals exit
function platformWall(e,s){
  const k=e.kit(),X=PLAN.wall,[a0,a1]=PLAN.arrivals,top=4.95;
  const runs=[[-39.75,a0-.16],[a1+.16,PLAN.line]];
  for(const [z0,z1] of runs){
    const len=z1-z0,mid=(z0+z1)/2;
    k.box(steel,X,.13,mid,.1,.26,len,.01);
    k.box(glass,X,2.58,mid,.024,4.66,len);
    k.box(frame,X,2.52,mid,.07,.06,len,.01);
    k.box(frame,X,top-.03,mid,.12,.1,len,.01);
    for(const y of [1.02,1.5])k.box(white,X,y,mid,.03,.05,len);
    const n=Math.max(1,Math.round(len/2.5));
    for(let i=0;i<=n;i++)k.box(frame,X,top/2,z0+len*i/n,.09,top,.1,.012);
    s.blocks.push({x:X,z:mid,halfX:.06,halfZ:len/2,glass:true});
  }
  // the arrivals exit: an open portal, signed both ways, with a one-way barrier for anyone coming from the platform
  for(const z of [a0-.08,a1+.08]){
    k.box(satin,X,top/2,z,.34,top,.32,.03);
    s.blocks.push({x:X,z,halfX:.17,halfZ:.16});
  }
  const mid=(a0+a1)/2,w=a1-a0;
  k.box(frame,X,3.2,mid,.3,.62,w,.03);
  k.box(glass,X,4.1,mid,.024,1.1,w);
  k.box(cool,X+.16,2.86,mid,.02,.03,w-.4);
  k.local(X+.16,3.2,mid,HALF,b=>b.face(e.art.get('arrivals'),0,0,0,3.6,.5));
  k.local(X-.16,3.2,mid,-HALF,b=>b.face(e.art.get('noentry'),0,0,0,3.6,.5));
  k.floor(terrazzo,X,.004,mid,1.4,w-.3);
  for(const d of [-1,1])k.floor(gold,X+d*.7,.006,mid,.04,w-.3);
  k.build('Platform wall · glass, arrivals exit',s.parent);
  s.blocks.push({x:X-.22,z:mid,halfX:.22,halfZ:w/2,open:()=>flow.airside});
  // from the platform: the way to departures is along the platform, to the check-in hall
  for(const z of [-30,-8,8]){
    const g=e.group('Departures this way',s.parent);
    hanging(e,g,0,2.95,0,2.9,.42,['departures','departures'],()=>4.75,frame);
    g.rotation.y=HALF;g.position.set(5.2,0,z);
  }
  const over=e.group('Check-in hall',s.parent);
  hanging(e,over,0,3.05,0,3.6,.5,['checkinHall','checkinHall'],()=>4.75,frame);
  over.position.set(5.2,0,PLAN.line+1.4);
}

// ---------------------------------------------------------------------------------------------------------------
// The check-in hall: queue lanes in front of desks 01-03 (concourse.js) and a row of self check-in kiosks
function checkinHall(e,s){
  const k=e.kit();
  // retractable-belt posts between the desk queues
  for(const x of [12.45,15.43,18.41,21.4]){
    for(const z of [30.9,32.15,33.3]){
      k.lathe(satin,x,0,z,[[0,.17],[.025,.17],[.05,.04],[.93,.032],[.97,.05],[1.0,0]],12);
      k.shade(x,.012,z,.5,.5,.8);
    }
    k.box(navy,x,.9,32.1,.014,.07,2.4);
    s.blocks.push({x,z:32.1,halfX:.07,halfZ:1.25,low:true});
  }
  // self check-in kiosks along the north wall
  for(const [i,x] of [23.4,24.75,26.1,27.45].entries()){
    k.local(x,0,37.55,Math.PI,b=>{
      b.box(white,0,.5,0,.56,1.0,.42,.05);
      b.box(ink,0,1.15,-.02,.58,.42,.38,.04);
      b.box(cool,0,1.2,.17,.44,.3,.01);
      b.box(ink,0,1.63,-.12,.5,.5,.06,.02);
      b.face(e.art.get('airline'),0,1.66,-.085,.44,.07);
      b.box(steel,.16,.98,.2,.14,.03,.08);
      b.box(black,-.12,.98,.2,.2,.02,.12);
    });
    k.shade(x,.012,37.5,.9,.8,.75);
    s.blocks.push({x,z:37.55,halfX:.3,halfZ:.24});
    s.items.push({x,z:s.z+37.0,action:'kiosk'});
  }
  // a large double-sided departures board hung from the roof over the seating, clear of the view to security
  const bx=26.8,bz=25.4,by=3.65,roof=7.522+(bx-9.41)*.116;
  k.box(frame,bx,by,bz,2.95,1.95,.2,.05);
  for(const f of [1,-1])k.local(bx,by,bz+f*.105,f>0?0:Math.PI,b=>{
    b.face(e.art.get('flights'),0,0,0,2.75,1.73);
    b.box(light(0x7de8ba,.65),1.3,-.92,.004,.06,.012,.006);
  });
  k.box(navy,bx,by+1.07,bz,2.95,.2,.22,.02);
  for(const d of [-1,1])k.rod(iron,[bx+d*1.1,by+1.17,bz],[bx+d*1.1,roof,bz],.02,8);
  for(const f of [1,-1])s.items.push({x:bx,z:s.z+bz+f*1.2,action:'flights'});
  k.build('Check-in hall · queues and self check-in',s.parent);
  hanging(e,s.parent,25.4,3.1,36.4,3.2,.46,'selfCheck',()=>7.0+(25.4-9.41)*.116,frame);
}

// ---------------------------------------------------------------------------------------------------------------
// Aurelia Duty Free: the walk-through shop straight after security
function bottles(k,x0,x1,y,z,face,seed,size=1){
  const cols=[0x6b2d1f,0x2f5b3a,0xe9dcc0,0x9a6a2a,0x203a5c,0xb8452e,0xd9c98a,0x4a2a4a];
  let r=seed;
  for(let x=x0;x<x1-.05;x+=.085*size){
    r=(r*9301+49297)%233280;const c=cols[r%cols.length],h=(.2+(r%5)*.025)*size;
    k.box(mat(c,'',1,.12,.15),x,y+h/2,z,.06*size,h,.06*size,.01*size);
    k.box(mat(0xd8d2c4,'satin',1,.3,.7),x,y+h+.02*size,z,.025*size,.04*size,.025*size);
  }
}
// boxed chocolates and travel goods: small packs in brand blocks of a colour, two deep, with a gold band
function boxes(k,x0,x1,y,z,seed){
  const cols=[0x7a1f2b,0xd8b04a,0x2c4f7c,0xe6dccb,0x3d6b4a,0xc85a2a,0x4b2a1c,0xf0e6d2];
  let r=seed,x=x0;
  while(x<x1-.12){
    r=(r*9301+49297)%233280;
    const c=cols[r%cols.length],n=2+r%4,w=.07+(r%3)*.02,h=.08+(r%4)*.028;
    const m=mat(c,'enamel',1,.35,.12);
    for(let i=0;i<n&&x<x1-.05;i++,x+=w+.008){
      for(const dz of [-.06,.06])k.box(m,x+w/2,y+h/2,z+dz,w,h,.1,.004);
      k.box(gold,x+w/2,y+h*.7,z+.111,w*.9,.008,.002);
    }
    x+=.03;
  }
}
function dutyFree(e,s){
  const k=e.kit();
  const x0=9.95,x1=23.3,z0=9.2,z1=15.9,cx=(x0+x1)/2,cz=(z0+z1)/2;
  k.floor(terrazzo,cx,.003,cz,x1-x0,z1-z0);
  for(const z of [z0,z1])k.floor(gold,cx,.005,z,x1-x0,.05);
  k.floor(gold,x1,.005,cz,.05,z1-z0);
  // the entrance fascia, facing the security lanes
  const fz=z1+.1;
  for(const x of [x0+.35,x1-.35]){
    k.box(ink,x,1.55,fz,.16,3.1,.16,.02);
    s.blocks.push({x,z:fz,r:.12});
  }
  k.box(ink,cx,3.25,fz,x1-x0-.4,.6,.22,.04);
  k.box(gold,cx,2.94,fz,x1-x0-.4,.03,.24);
  k.local(cx,3.25,fz+.115,0,b=>b.face(e.art.get('dutyfree'),0,0,0,5.6,.52));
  k.local(cx,3.25,fz-.115,Math.PI,b=>b.face(e.art.get('dutyfree'),0,0,0,5.6,.52));
  k.box(warm,cx,2.92,fz+.13,x1-x0-.6,.02,.02);
  // west wall: tall lit shelving of spirits and wine, in front of the platform glass
  const wx=PLAN.wall+.42;
  k.box(walnut,wx-.22,1.25,cz,.06,2.5,z1-z0-.4,.01);
  for(const z of [z0+.2,z1-.2])k.box(walnut,wx,1.25,z,.5,2.5,.06,.01);
  for(const [j,y] of [.12,.55,.98,1.41,1.84].entries()){
    k.box(oak,wx,y,cz,.46,.03,z1-z0-.5,.005);
    k.box(shelfGlow,wx-.1,y+.34,cz,.02,.012,z1-z0-.6);
    k.local(wx,0,cz,HALF,b=>bottles(b,-(z1-z0)/2+.35,(z1-z0)/2-.35,y+.015,.02,1,17+j*7));
  }
  k.box(walnut,wx,2.52,cz,.52,.06,z1-z0-.3,.01);
  k.local(wx+.24,2.32,cz,HALF,b=>b.face(e.art.get('dutyfree'),0,0,0,3.4,.32));
  s.blocks.push({x:wx,z:cz,halfX:.27,halfZ:(z1-z0)/2-.1});
  // perfume and cosmetics vitrines (west islands)
  for(const [i,z] of [10.9,13.9].entries()){
    const x=12.9;
    k.box(marble,x,.45,z,2.6,.9,1.1,.04);
    k.box(gold,x,.91,z,2.62,.025,1.12);
    k.box(glass,x,1.12,z,2.5,.38,1.0);
    k.box(shelfGlow,x,.94,z,2.4,.01,.9);
    for(const d of [-1,1])k.local(x,0,z+d*.25,0,b=>bottles(b,-1.15,1.15,.93,0,1,31+i*5+d*3,.45));   // perfume: small bottles
    // the mirror and brand light in the middle
    k.box(ink,x,1.55,z,.9,1.3,.12,.02);
    for(const d of [-1,1])k.box(mat(0xaebac2,'satin',.5,.06,.96),x,1.62,z+d*.065,.78,1.0,.01);
    k.box(warm,x,2.12,z,.86,.04,.14);
    k.shade(x,.009,z,3.4,1.9,.7);
    s.blocks.push({x,z,halfX:1.32,halfZ:.57});
  }
  // chocolates, sweets and travel goods (east gondolas)
  for(const [i,z] of [10.9,13.9].entries()){
    const x=19.6;
    k.box(oak,x,.07,z,2.6,.14,1.1,.02);
    k.box(walnut,x,.78,z,2.5,1.4,.14,.02);
    for(const d of [-1,1]){
      for(const y of [.18,.56,.94]){
        k.box(oak,x,y,z+d*.32,2.5,.025,.5,.005);
        k.local(x,0,z+d*.32,0,b=>boxes(b,-1.2,1.2,y+.013,0,i*11+(y*10|0)+(d>0?3:0)));
      }
    }
    k.box(ink,x,1.62,z,2.5,.28,.16,.02);
    k.box(warm,x,1.49,z,2.4,.02,.18);
    k.shade(x,.009,z,3.3,1.9,.7);
    s.blocks.push({x,z,halfX:1.32,halfZ:.57});
  }
  // a lit glass perfume tower at the corner by the spirits wall: four round shelves of bottles under a glowing cap
  {
    const px=10.95,pz=15.15;
    k.lathe(gold,px,0,pz,[[0,.36],[.06,.36],[.1,.33],[.12,0]],24);
    k.lathe(marble,px,.12,pz,[[0,.33],[.5,.3],[.52,0]],24);
    for(const [j,y] of [.72,1.05,1.38,1.71].entries()){
      k.lathe(glass,px,y,pz,[[0,.27],[.012,.27],[.014,0]],24);
      for(let q=0;q<9;q++){
        const a=q*Math.PI*2/9+j*.3,bx=px+Math.cos(a)*.19,bz=pz+Math.sin(a)*.19;
        k.box(mat([0xe7c9a8,0x9fc4d8,0xe8a3b5,0xd8d0a0][(q+j)%4],'',1,.08,.2),bx,y+.07,bz,.05,.12,.05,.012);
        k.box(gold,bx,y+.145,bz,.03,.03,.03);
      }
    }
    k.lathe(glass,px,.64,pz,[[0,.3],[1.28,.3]],24);
    k.lathe(warm,px,1.95,pz,[[0,.31],[.06,.31],[.08,0]],24);
    k.shade(px,.01,pz,1.1,1.1,.7);
    s.blocks.push({x:px,z:pz,r:.38});
  }
  // price tags along the gondola and vitrine edges
  for(const x of [12.9,19.6])for(const z of [10.9,13.9])for(const d of [-1,1])for(let q=-1.1;q<=1.1;q+=.37)k.box(white,x+q,x>15?.2:.93,z+d*(x>15?.57:.56),.08,.035,.005);
  // the till, by the shop's exit towards the gates
  const tx=21.9,tz=10.1;
  k.box(marble,tx,.52,tz,1.6,1.04,.8,.04);
  k.box(gold,tx,1.05,tz,1.62,.025,.82);
  k.box(ink,tx-.35,1.2,tz-.1,.36,.26,.05,.01);
  k.box(cool,tx-.35,1.2,tz-.07,.3,.2,.005);
  k.box(oak,tx+.4,1.1,tz+.05,.5,.08,.4,.01);
  s.blocks.push({x:tx,z:tz,halfX:.82,halfZ:.42});
  s.items.push({x:tx,z:s.z+tz+.85,action:'dutyfree'});
  // downlights over the shop
  for(const x of seq(11,22.5,2.3))for(const z of [10.4,12.5,14.6])k.box(warm,x,3.6,z,.32,.02,.32);
  k.build('Aurelia Duty Free',s.parent);
}

// ---------------------------------------------------------------------------------------------------------------
// The jet bridge, walked from Gate A1 to the aircraft door
function jetBridge(e,s){
  const {z:BZ,from,to,half}=PLAN.bridge;
  const k=e.kit();
  // carpet, lining, ceiling lights along the inside of the telescopic tunnel (airside.js builds its shell)
  const floorAt=x=>bridgeFloor(x);
  for(const [a,b] of [[from-.2,40.3],[40.3,to+.35]]){
    const y=floorAt((a+b)/2)+.004,mid=(a+b)/2;
    k.box(carpet,mid,y,BZ,b-a,.01,2.25);
    k.box(cool,mid,y+2.38,BZ,b-a-.4,.02,.12);
    for(const d of [-1,1])k.box(steel,mid,y+.95,BZ+d*1.1,b-a,.04,.03);
  }
  // lining inside the tunnel: panels below and above the windows, a suspended ceiling with downlights
  for(const [a,b,inner] of [[from-.2,40.3,1.215],[40.3,to+.6,1.142]]){
    const y=floorAt((a+b)/2),mid=(a+b)/2,len=b-a;
    for(const d of [-1,1]){
      k.box(lining,mid,y+.52,BZ+d*inner,len,1.0,.02);
      k.box(lining,mid,y+2.25,BZ+d*inner,len,.34,.02);
      k.box(frame,mid,y+1.04,BZ+d*(inner-.02),len,.05,.03);
      for(let x=a+.6;x<b-.3;x+=2.2)k.box(navy,x,y+.62,BZ+d*(inner-.015),.9,.3,.006);
    }
    k.box(lining,mid,y+2.44,BZ,len,.03,2*inner-.04);
    for(let x=a+.7;x<b-.3;x+=1.5){k.box(warm,x,y+2.42,BZ-.55,.14,.01,.14);k.box(warm,x,y+2.42,BZ+.55,.14,.01,.14)}
  }
  // the telescopic joint, and the gentle ramps where the floor steps up
  for(const d of [-1,1])k.box(frame,40.3,1.5,BZ+d*1.17,.12,2.4,.1,.02);
  k.box(frame,40.3,2.83,BZ,.12,.12,2.34,.02);
  const ramp=(xa,xb,ya,yb)=>{
    k.quad(carpet,[xa,ya+.006,BZ+1.12],[xb,yb+.006,BZ+1.12],[xb,yb+.006,BZ-1.12],[xa,ya+.006,BZ-1.12]);
    k.box(steel,xa,ya+.008,BZ,.05,.01,2.2);
  };
  ramp(32.25,33.3,0,.175);ramp(39.8,40.8,.175,.431);
  k.build('Jet bridge · inside',s.parent);
  // the curtain wall opening where the tunnel meets the terminal
  const w=e.kit(),z0=BZ-1.24,z1=BZ+1.24,X=32.25;
  for(const z of [z0,z1])w.box(frame,X-.03,1.7,z,.26,3.4,.14,.02);
  w.box(frame,X-.03,3.33,BZ,.26,.18,z1-z0,.02);
  w.box(cool,X-.18,3.2,BZ,.02,.03,2.1);
  w.build('A1 · bridge doorway',s.parent);
}

// ---------------------------------------------------------------------------------------------------------------
// Baggage claim, by the arrivals exit: an oval carousel whose suitcases ride round it (your own among them after a
// flight back, game.js), a feed hatch with rubber curtains, the belt's screen, trolleys
export const CLAIM={x:16.6,z:-21.7,straight:4.0,r:1.15};
export function claimAt(u){
  // a point on the belt's centre line, u in [0,1), and its heading
  const {x,z,straight:L,r}=CLAIM,per=2*L+2*Math.PI*r;let d=((u%1)+1)%1*per;
  if(d<L)return [x-L/2+d,z-r,0];d-=L;
  if(d<Math.PI*r){const a=d/r;return [x+L/2+Math.sin(a)*r,z-Math.cos(a)*r,a]}d-=Math.PI*r;
  if(d<L)return [x+L/2-d,z+r,Math.PI];d-=L;
  const a=d/r;return [x-L/2-Math.sin(a)*r,z+Math.cos(a)*r,Math.PI+a];
}
export const BELT_SPEED=.42;          // metres a second
function suitcase(k,col,w=.42,h=.26,d=.62,tag=0xf6b52e){
  k.box(mat(col,'polymer',.6,.45,.08),0,h/2,0,w,h,d,.05);
  for(const z of [-d*.3,0,d*.3])k.box(mat(col*0+0x1c1d22,'polymer',.6,.5,.05),0,h+.003,z,w*.98,.006,.03);
  k.box(black,0,h*.5,d/2+.02,.12,.03,.04,.01);
  k.box(mat(tag,'enamel',1,.5,.05),w*.3,h*.7,d/2+.03,.06,.09,.006);
}
function baggageClaim(e,s){
  const k=e.kit(),{x:cx,z:cz,straight:L,r}=CLAIM;
  const per=2*L+2*Math.PI*r,n=Math.round(per/.36);
  // the skirt and the outer rail, in segments round the loop
  for(let i=0;i<n;i++){
    const [x,z,a]=claimAt(i/n),[x2,z2]=claimAt((i+1)/n),len=Math.hypot(x2-x,z2-z)+.02;
    const ox=-Math.sin(a+Math.PI/2)*0,mx=(x+x2)/2,mz=(z+z2)/2,yaw=Math.atan2(x2-x,z2-z);
    k.local(mx,0,mz,yaw,b=>{
      b.box(steel,0,.2,0,.95,.4,len,.01);           // the cabinet under the belt
      b.box(rubber,0,.42,0,.62,.03,len*.96,.008);    // the belt plates
      b.box(chrome,.52,.47,0,.05,.09,len,.01);       // outer edge, both sides
      b.box(chrome,-.52,.47,0,.05,.09,len,.01);
    });
  }
  // the island inside the loop: a low cabinet and the belt's screen
  k.box(mat(0x3d454e,'satin',.8,.4,.5),cx,.3,cz,L+.1,.6,2*r-1.0,.04);
  k.box(black,cx,1.5,cz,1.4,.55,.08,.02);
  for(const f of [1,-1]){
    k.local(cx,1.5,cz+f*.045,f>0?0:Math.PI,b=>{b.box(light(0x7fc8ff,.9),0,0,0,1.3,.48,.005);b.face(e.art.get('claim'),0,.0,.004,1.25,.17)});
  }
  k.rod(steel,[cx,.6,cz],[cx,1.22,cz],.04,8);
  // the feed: a hatch in a clad box at the east end, rubber strips, a short ramp onto the loop
  const fx=cx+L/2+r+1.05;
  k.box(mat(0xcfcdc7,'enamel',1,.4,.1),fx,1.1,cz,1.1,2.2,1.4,.04);
  k.box(black,fx-.56,.75,cz,.02,.62,.9);
  for(let i=0;i<8;i++)k.box(rubber,fx-.58,.75,cz-.4+i*.115,.01,.6,.1,.003);
  k.box(rubber,fx-.85,.52,cz,.5,.03,.7,.008);
  k.box(amber0,fx-.57,1.18,cz,.02,.06,.9);
  k.shade(cx,.012,cz,2*L+3.4,2*r+2.4,.6);
  k.build('Baggage claim · belt 1',s.parent);
  s.blocks.push({x:cx+.4,z:cz,halfX:L/2+r+.55+.4,halfZ:r+.5});
  for(const f of [1,-1])s.items.push({x:cx,z:s.z+cz+f*(r+.95),action:'claim'});
  hanging(e,s.parent,cx,3.2,cz-r-1.6,3.0,.42,'claim',()=>7.522+(cx-9.41)*.116,frame);
  // the arrivals board, hung where the passengers come from the gates
  hanging(e,s.parent,12.9,2.95,cz+r+2.6,2.2,1.38,'arrivals2',()=>7.522+(12.9-9.41)*.116,frame);
  // the suitcases riding round
  const cols=[0x34383e,0x1f4b6e,0x6b2d1f,0x2f5b3a,0x9a8f80,0x16191d,0xb8452e,0x3f3a52,0x5a6a72,0x22262b,0x8a6a3a];
  const bags=[];
  for(let i=0;i<cols.length+1;i++){
    const b=e.kit(),mine=i===cols.length;
    suitcase(b,mine?0x7a1f2b:cols[i],.38+(i%3)*.05,.22+(i%2)*.06,.55+(i%4)*.04,mine?0xf6e12e:[0xf6b52e,0xffffff,0x8fe0b0][i%3]);
    const g=b.build(mine?'Your suitcase':'Suitcase',s.parent);
    g.children.forEach(q=>q.userData.moving=true);
    bags.push({g,u:i/(cols.length+1),mine});
  }
  s.claimBags=bags;
  s.motion.push(t=>{
    for(const b of bags){
      b.g.visible=!b.mine||!!s.claimMine;
      if(!b.g.visible)continue;
      const [x,z,a]=claimAt(b.u+t*BELT_SPEED/per);
      b.g.position.set(x,.44,z);b.g.rotation.y=a+Math.PI/2+(b.u*7%1-.5)*.6;
    }
  });
  // two luggage trolleys
  for(const [x,z,yaw] of [[12.5,-24.4,.4],[21.4,-24.8,-2.6]]){
    const t=e.kit();
    t.box(steel,0,.32,0,.56,.03,.8,.01);
    for(const d of [-1,1]){t.rod(steel,[d*.26,.32,.38],[d*.26,1.02,.46],.015,6);t.rod(steel,[d*.26,.32,-.4],[d*.26,.62,-.42],.015,6)}
    t.rod(rubber,[-.28,1.02,.46],[.28,1.02,.46],.022,8);
    for(const d of [-1,1])for(const z of [-.33,.33])t.rod(black,[d*.22,.07,z-.01],[d*.22,.07,z+.01],.07,10);
    const g=t.build('Luggage trolley',s.parent);g.position.set(x,0,z);g.rotation.y=yaw;
    s.blocks.push({x,z,r:.45,low:true});
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Gate A2: a bus gate at the south end of the airside. A desk, its own seats, glass doors to the apron, and the
// airport bus waiting outside. Its flight (departures.js, Cortavia) boards by bus: the desk tells you when.
function gateA2(e,s){
  const k=e.kit(),dx=28.2,dz=-33.6;
  // the desk
  k.box(mat(0x52606a,'satin',1.081,.327,.61),dx,.53,dz,2.6,1.06,.8,.08);
  k.box(enamel,dx,1.1,dz,2.7,.1,.9,.03);
  k.box(cool,dx,1.03,dz+.42,2.4,.02,.02);
  for(const x of [-.6,.6]){k.box(black,dx+x,1.32,dz-.1,.36,.25,.04,.01);k.box(light(0x7fc8ff,.8),dx+x,1.32,dz-.075,.32,.2,.004)}
  k.shade(dx,.012,dz,3.4,1.8,.7);
  s.blocks.push({x:dx,z:dz,halfX:1.35,halfZ:.45});
  s.items.push({x:dx,z:s.z+dz+.95,action:'gate2'});
  // glass doors in the curtain wall, with a frame and a canopy light
  const X=32.25,doorZ=-35.9;
  for(const d of [-1,1]){
    k.box(frame,X-.05,1.35,doorZ+d*1.0,.14,2.7,.12,.02);
    k.box(glass,X-.07,1.32,doorZ+d*.48,.02,2.5,.9);
  }
  k.box(frame,X-.05,2.75,doorZ,.16,.14,2.1,.02);
  k.box(cool,X-.15,2.65,doorZ,.02,.03,1.8);
  s.blocks.push({x:X-.2,z:doorZ,halfX:.2,halfZ:1.1});
  // seats for the gate
  // (south of the mezzanine's base, which reaches z -31.3)
  for(const [z,back] of [[-35.5,-.22],[-36.3,.22]]){
    for(let i=0;i<6;i++){
      const x=23.6+i*.62;
      k.box(mat(0x1f4b80,'polymer',.6,.45,.05),x,.44,z,.52,.07,.48,.03);
      k.box(mat(0x1f4b80,'polymer',.6,.45,.05),x,.72,z+back,.52,.5,.06,.03);
      k.box(steel,x,.22,z,.05,.44,.05);
    }
    s.blocks.push({x:25.15,z,halfX:1.95,halfZ:.3,low:true});
  }
  k.build('Gate A2 · bus gate',s.parent);
  hanging(e,s.parent,29.2,3.4,-32.4,2.6,.62,'gateA2',()=>7.522+(29.2-9.41)*.116,frame);
  // the airport bus on the apron outside, its doors towards the terminal
  const b=e.kit(),G=-2.731;
  const body=mat(0xf2f1ec,'enamel',1.2,.33,.18),band=mat(0x1f4b80,'enamel',1,.3,.2),tint=mat(0x2a3540,0,1,.08,.5,0,'glass');
  b.box(body,0,G+1.65,0,2.7,2.7,12,.18);
  b.box(tint,0,G+2.05,0,2.72,1.2,11.2);
  b.box(band,0,G+.75,0,2.72,.35,12.02);
  b.box(black,0,G+.35,0,2.6,.4,11.6,.05);
  for(const z of [-4.2,4.2])for(const d of [-1,1])b.rod(rubber,[d*1.3,G+.45,z],[d*1.42,G+.45,z],.45,14);
  for(const z of [-2.2,1.6])b.box(tint,-1.37,G+1.5,z,.03,2.2,1.3);
  b.local(-1.37,G+2.85,0,-HALF,q=>q.face(e.art.get('airline'),0,0,0,2.8,.4));
  b.shade(0,G+.01,0,4,13.5,.6);
  const bus=b.build('Apron bus',s.parent);bus.position.set(36.4,0,-35.6);
}

export function terminal(e,s){
  platformWall(e,s);
  checkinHall(e,s);
  security(e,s);
  dutyFree(e,s);
  jetBridge(e,s);
  boarding(e,s);
  baggageClaim(e,s);
  gateA2(e,s);
}
