import {HALF, TAU, sides, range, seq, mix} from './math.js';
import {mat, steel, iron, chrome, brass, charcoal, black, blue, navy, rubber, white, light, glass, red, safety, seat, concrete} from './materials.js';

const wood=mat(0xf2dabe,'oak',.65,.35,.02);
const brushed=mat(0xafb7bd,'satin',1.1,.28,.8);
const bluePoly=mat(0x1b487c,'polymer',.42,.36,.18);
const sticker=mat(0xf9f4df,'enamel',1,.53);
const oldTimber=mat(0xac764b,'oak',1.35,.42);
const trim=mat(0xc2baa7,'satin',.72,.26,.76);
const latte=mat(0x9c5730,'twill',.6,.63);
const paper=mat(0xf1e9db,'polymer',1,.64);
const binDark=mat(0x252727,'satin',.52,.49,.65);

// Thermoformed shells and padding. Seat paths use [depth, height] with
// a shallow saddle across the width, sloped lumbar support and rolled lip.
export function sculptSeat(k,x,y,z,w,cushion=seat,shell=steel,bank=false) {
  const profile=[[.255,.367],[.276,.397],[.27,.441],[.246,.467],[.172,.467],[.014,.444],[-.092,.427],[-.146,.445],[-.157,.515],[-.148,.621],[-.187,.8],[-.234,.98],[-.247,1.039],[-.276,1.055],[-.316,1.044]];
  const width=bank?w*.99:w*.966;
  const evalPoint=(u,i,pad)=>{
    const [depth,h]=profile[i],across=(u-.5)*2;
    const side=Math.pow(Math.abs(across),3);
    const end=Math.max(0,(i-11)*.333),r=(i<3?(3-i)*.004:0)+end*end*.031;
    const back=i>7,curve=side*.026;
    return [x+across*(width/2-r-(pad?0:.003)), y+h+(back?-end*side*.03:curve)+(pad?0:-.053),
      z+depth+(back?curve:0)+(pad?0:-.046)];
  };
  for(const pad of [true,false])k.grid(pad?cushion:shell,8,profile.length-1,(u,v,i,j)=>({
    p:evalPoint(u,j,pad),u:u*w,v:j*.115,ao:.98-.15*Math.exp(-((j-7)**2)*.33)-.072*Math.abs(u-.5)*2
  }));
  for(const s of [0,1]){
    k.grid(shell,1,profile.length-1,(u,v,i,j)=>({p:evalPoint(s,j,i===0),u:u*.06,v:j*.108}));
    const points=profile.map((p,i)=>evalPoint(s,i,true));
    k.tube(shell,points,.0088,15,5);
  }
  for(const j of [0,profile.length-1])k.grid(shell,8,1,(u,v)=>({p:evalPoint(u,j,!!v),u:u*w,v:v*.06}));
}
export function cup(k,x,y,z) {
  k.lathe(paper,x,y,z,[[0,.032],[.012,.033],[.134,.046],[.137,.045]],18);
  k.lathe(latte,x,y,z,[[.029,.036],[.094,.043]],18);
  k.lathe(black,x,y,z,[[.132,.048],[.14,.049],[.145,.046],[.15,.044],[.152,.002]],18);
  k.lathe(sticker,x,y,z,[[.111,.044],[.117,.045]],18);
  k.shade(x,y+.002,z,.174,.174,.63);
}
export function luggage(k,x,y,z,color=0x296569,extended=true) {
  const body=mat(color,'enamel',.45,.36,.38);
  k.box(body,x,y+.365,z,.416,.59,.272,.054);
  for(const s of sides){
    k.box(charcoal,x,y+.36,z+.047*s,.421,.576,.012,.005);
    for(const d of sides) {
      k.rod(rubber,[x+s*.155-.027,y+.046,z+.087*d],[x+s*.155+.027,y+.046,z+.087*d],.042,10);
      k.box(black,x+.16*s,y+.073,z+.085*d,.045,.076,.062);
    }
    for(let i=0;i<7;i++)k.box(body,x+(i-3)*.049,y+.362,z+.136*s,.018,.47,.012,.004);
    if(extended)k.rod(steel,[x+.076*s,y+.651,z-.076],[x+.076*s,y+1.016,z-.076],.011,8);
  }
  k.local(x,y+.655,z,0,b=>{
    b.tube(rubber,[[-.07,0,0],[-.055,.034,0],[.055,.034,0],[.07,0,0]],.013,10,7);
  });
  if(extended)k.box(rubber,x,y+1.022,z-.076,.199,.028,.038,.011);
  k.face(steel,x,y+.493,z+.146,.098,.029,.007);
  k.shade(x,y+.008,z,.84,.56,.59);
}
// Beyond armrest distance preserve the curved profile, seat pitch, silver
// edging and the open area beneath the seat. The near geometry still drives
// interaction, light baking and shadows.
function benchAtDistance(e,parent,old,airport,count,w,span){
  const b=e.kit(),pad=old?oldTimber:airport?bluePoly:seat,metal=old?brass:steel;
  const section=[[.27,.37],[.27,.445],[-.133,.443],[-.159,.635],[-.246,1.026],[-.309,1.046]];
  for(let j=0;j<count;j++){
    const x=(j+.5)*w-span/2;
    b.grid(pad,2,5,(u,v,i,k)=>({
      p:[x+(u-.5)*(w-.022),section[k][1]+(i===1&&k<4?-.012:0),section[k][0]],
      u:u*w,v:v*1.28,ao:k===2?.81:1
    }));
    b.grid(old?pad:metal,1,3,(u,v,i,k)=>({
      p:[x+(u-.5)*(w-.012),[.337,.34,.61,1.039][k],[.25,-.193,-.206,-.313][k]],u:u*w,v:v
    }));
    for(const f of sides)b.grid(metal,1,3,(u,v,i,k)=>({
      p:[x+f*(w*.5-.009),[.365,.458,.646,1.034][k],[-.184,-.14,-.16,-.258][k]-u*.051]
    }));
  }
  b.box(metal,0,.287,.019,span-.067,.082,.127);
  for(const f of sides){
    const x=(span*.5-.295)*f;
    b.box(metal,x,.142,0,.081,.274,.124);
    b.box(iron,x,.053,0,.11,.092,.576);
  }
  for(let j=0;j<=count;j++)if(airport||j%2===0||j===count){
    const x=j*w-span*.5;
    b.box(metal,x,.504,.193,.033,.338,.031);
    b.box(old?pad:charcoal,x,.68,.027,.047,.039,.368);
  }
  b.shade(0,.005,0,span+1.08,1.66,.64);
  return b.build('Seating silhouette',parent);
}
export function bench(e,s,x,z,yaw,count=4,style='central'){
  const k=e.kit(),old=style==='old',airport=style==='airport',width=airport?.628:.556;
  const span=width*count;
  k.box(old?brass:iron,0,.298,0,span-.08,.089,.125,.019);
  k.box(old?oldTimber:steel,0,.324,.105,span-.034,.037,.058,.011);
  for(const side of sides) {
    const lx=side*(span*.5-.295);
    k.rod(old?brass:iron,[lx,.074,-.215],[lx,.292,0],.059);
    k.rod(old?brass:steel,[lx,.074,.205],[lx,.292,0],.045);
    k.box(old?brass:iron,lx,.049,0,.113,.094,.581,.023);
    for(const a of sides)k.rod(chrome,[lx,.092,a*.232],[lx,.107,.232*a],.021,8);
    k.shade(lx,.004,0,.48,1.02,.72);
  }
  for(let j=0;j<count;j++){
    const lx=(j-(count-1)*.5)*width;
    if(!old)sculptSeat(k,lx,0,0,width,airport?bluePoly:seat,steel);
    else for(const y of seq(0,8,1)) {
      const back=y>3;
      k.box(oldTimber,lx,back?.57+(y-4)*.11:.437,back?-.197-(y-4)*.02:.208-y*.111,width-.006,back?.097:.05,back?.046:.102,.012);
    }
    const wx=x+lx*Math.cos(yaw),wz=s.z+z-lx*Math.sin(yaw);
    s.seats.push({x:wx,z:wz,yaw,owner:s,seat:true});
  }
  for(let i=0;i<=count;i++){
    if(i%2===1&&i!==count&&!airport)continue;
    const lx=i*width-span/2;
    k.tube(old?brass:steel,[[lx,.314,.111],[lx,.578,.219],[lx,.662,.212],[lx,.674,-.093],[lx,.627,-.199],[lx,.414,-.2]],.019,15,8);
    k.box(old?oldTimber:charcoal,lx,.685,.042,.049,.039,.327,.014);
  }
  k.shade(0,.005,0,span+1.08,1.66,.64);
  const group=k.build('Public seating',s.parent);group.position.set(x,0,z);group.rotation.y=yaw;
  const far=benchAtDistance(e,s.parent,old,airport,count,width,span);
  far.position.copy(group.position);far.rotation.y=yaw;
  if(!s.pattern)e.lods.push({group,cutoff:16},{group:far,cutoff:16,far:true});
  else s.pattern.push(group,far);
  const side=Math.abs(Math.sin(yaw))>.5;
  s.blocks.push({x,z,halfX:side?.34:span/2,halfZ:side?span/2:.34,low:true});
}
export function bin(e,s,x,z){
  const k=e.kit();
  k.lathe(brushed,0,0,0,[[.016,.235],[.063,.241],[.811,.241],[.858,.224],[.886,.181],[.892,.15],[.875,.14],[.76,.13]],28);
  k.lathe(binDark,0,0,0,[[.001,.235],[.029,.238],[.068,.242]],28);
  k.rod(black,[0,.71,0],[0,.76,0],.136,20);
  for(const y of [.081,.785,.81])k.lathe(chrome,0,0,0,[[y,.244],[y+.019,.244]],28);
  for(let j=0;j<22;j++){
    const a=j*TAU/22;
    k.rod(iron,[Math.sin(a)*.24,.094,Math.cos(a)*.24],[Math.sin(a)*.24,.771,Math.cos(a)*.24],.005,5,false);
  }
  k.shade(0,.007,0,1.24,1.1,.7);
  k.shade(0,.008,0,.725,.712,.81);
  k.build('Waste receptacle',s.parent).position.set(x,0,z);
  s.blocks.push({x,z,r:.25,low:true});
}
export function kiosk(e,s,x,z){
  const k=e.kit();
  k.box(iron,0,.082,0,.883,.163,.524,.034);
  k.box(brushed,0,.958,0,.898,1.668,.531,.044);
  k.panel(blue,0,1.197,.265,.864,1.128,.05,.043);
  k.panel(black,-.082,1.279,.31,.605,.836,.06,.041);
  k.face(e.art.get('ticket'),-.082,1.279,.343,.54,.758,.011);
  k.box(blue,0,1.812,0,.912,.105,.559,.032);
  k.face(e.art.get('fleet'),0,1.812,.283,.433,.087);
  k.panel(iron,.302,1.114,.333,.143,.242,.064,.026);
  k.face(black,.302,1.135,.366,.108,.119,.017);
  k.face(light(0x8bffc6,1.62),.302,1.061,.371,.076,.009);
  k.panel(rubber,.305,1.497,.331,.132,.086,.03,.015);
  k.face(steel,.305,1.497,.348,.093,.011);
  for(const x of seq(.27,.35,.04))for(const y of seq(.82,.964,.047))k.box(white,x,y,.31,.031,.033,.014,.004);
  k.box(iron,-.011,.547,.28,.67,.173,.092,.024);
  k.face(black,-.011,.575,.328,.583,.081,.021);
  k.box(chrome,-.011,.513,.362,.591,.026,.128,.009);
  k.face(e.art.get('serial'),.21,.307,.267,.202,.084);
  k.shade(0,.004,0,1.7,1.34,.72);
  k.shade(0,.005,0,1.1,.78,.81);
  const o=k.build('Ticket dispenser',s.parent);o.position.set(x,0,z);o.rotation.y=-HALF;
  s.blocks.push({x,z,halfX:.418,halfZ:.463});
  s.items.push({x:x-.4,z:s.z+z,action:'ticket'});
}
export function publicClock(e,s,x,y,z,old=false){
  const f=old?brass:steel,k=e.kit(),arm=e.group('Station time',s.parent);
  arm.position.set(x,y,z);
  k.rod(f,[0,.36,0],[0,2.63,0],.026,10);
  k.rod(iron,[0,.348,0],[0,.514,0],.045,12);
  k.rod(f,[0,0,-.096],[0,0,.096],.416,48);
  for(const d of sides) {
    k.local(0,0,.1*d,d>0?0:Math.PI,b=>{
      b.face(black,0,0,0,.792,.792,.396,13);
      b.face(e.art.get(old?'clock1':'clock0'),0,0,.007,.765,.765,.382,17);
      b.rod(f,[0,0,.011],[0,0,.035],.031,16);
      b.trim(f,0,0,.01,.81,.81,.405,.016,.023,13);
    });
    for(const [i,h] of [.185,.301,.332].entries()){
      const hand=e.kit();
      hand.box(i===2?red:navy,0,h*.412,0,i===2?.007:.023,h*1.18,.004);
      const m=hand.build('Clock hand',arm);m.position.z=d*(.116+i*.006);
      m.rotation.y=d>0?0:Math.PI;m.rotation.order='YXZ';
      s.clocks.push({hand:m,index:i});
    }
  }
  k.build('Double sided dial',arm);
}
export function equipment(e,s,z){
  const k=e.kit();
  k.panel(white,0,1.134,0,.543,.813,.16,.028);
  k.panel(red,0,1.14,.09,.491,.75,.052,.02);
  k.face(e.art.get('safety'),0,1.384,.118,.436,.175);
  k.panel(steel,0,1.038,.119,.354,.376,.018,.019);
  for(let i=0;i<7;i++)k.box(black,0,1.131-i*.014,.13,.207,.006,.004);
  k.rod(black,[0,.942,.13],[0,.942,.15],.059,20);
  k.rod(red,[0,.942,.15],[0,.942,.171],.051,20);
  k.face(e.art.get('serial'),0,.803,.12,.11,.044);
  k.rod(iron,[0,1.48,0],[0,3.17,0],.019);
  const o=k.build('Passenger assistance',s.parent);
  o.position.set(9.342,0,z);o.rotation.y=-HALF;
  s.items.push({x:9.172,z:s.z+z,action:'info'});
}
export function steps(e,s,z,old=false) {
  const k=e.kit(),wall=old?mat(0xe9e7df,'brick',1.76,.733):mat(0xf9f3e9,'porcelain',1.36,.22,.11);
  const finish=old?brass:steel,surf=old?mat(0xb59d7c,'stone',1.7,.62):concrete;
  const start=9.43,rise=.152,tread=.317,n=21,run=tread*n,high=n*rise;
  for(let i=0;i<n;i++){
    const x=start+tread*(i+.5);
    k.box(surf,x,(i+.5)*rise,z,tread+.003,rise,5.983);
    k.box(finish,x-tread*.5+.013,(i+1)*rise,z,.039,.017,5.938);
    k.box(charcoal,x-tread*.5+.073,(i+1)*rise,z,.043,.012,5.938);
  }
  k.box(surf,start+run+.946,high-.08,z,1.92,.16,6);
  for(const f of sides){
    const wz=z+3.063*f;
    k.box(wall,start+4.29,3.53,wz,8.58,7.26,.139);
    k.box(finish,start+.04,1.89,z+f*2.982,.123,3.79,.087);
    k.rod(finish,[start,.33,z+f*2.97],[start+run,high+.33,z+f*2.97],.054,12);
    k.rod(old?brass:blue,[start,1.67,z+f*2.99],[start+run,high+1.67,z+f*2.99],.118,10,false);
    for(let i=1;i<21;i+=4)k.rod(finish,[start+i*tread,1+i*rise,z+f*2.97],[start+i*tread,1+i*rise,z+f*2.78],.019);
  }
  for(const dz of [-2.785,0,2.785]) {
    k.tube(finish,[[start-.25,.725,z+dz],[start-.26,.978,z+dz],[start,1.027,z+dz],[start+run,high+1.027,z+dz],[start+run+.23,high+1.027,z+dz],[start+run+.24,high+.82,z+dz]],.039,26,10);
    if(!dz)for(let i=0;i<22;i+=3)k.rod(finish,[start+i*tread,i*rise,z],[start+i*tread,1.031+i*rise,z],.027,10);
  }
  k.box(white,start+4.28,7.05,z,8.71,.223,6.18);
  k.box(wall,start,5.29,z,.087,3.44,6.01);
  for(const x of [11.43,14.6,16.88])k.box(light(0xfff3de,3.6),x,6.923,z,.32,.061,4.3);
  k.build('Stairway · '+s.exit,s.parent);
  s.stairs.push({z,start,end:start+run+1.81,half:2.91,rise,tread,n});
}
export function platformFurniture(e,s){
  for(const z of [-31,-7,7.56,26.5,34.9])bench(e,s,8.488,z,-HALF,5);
  for(const z of [-33.394,-5.05,5.72,24.54,32.81])bin(e,s,8.48,z);
  for(const z of [-25.35,-26.38,1.1,2.142,20.44])kiosk(e,s,8.934,z);
  for(const z of [-20.5,3.87,30.762])equipment(e,s,z);
  for(const z of [-16,16])steps(e,s,z);
  const k=e.kit();
  k.local(7.77,.008,25.48,.46,b=>b.floor(e.art.get('paper'),0,0,0,.308,.411));
  k.local(8.248,.008,-30.41,-.85,b=>b.floor(e.art.get('paper'),0,0,0,.34,.44));
  cup(k,8.216,0,32.24);cup(k,8.12,0,-8.38);
  k.build('Evening editions',s.parent);
}
