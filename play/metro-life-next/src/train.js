import { HALF,TAU,range,seq,mix,sides,clamp,smooth,add,mul } from './math.js';
import { CARS, DOORS, nearestDoor, DOOR_WIDTH } from './timetable.js';
import { mat, light, steel, brass, iron, charcoal, rubber, black, white, chrome, blue, navy, red, glass, smoked, seat, safety } from './materials.js';
import { ring } from './mesh.js';
import { sculptSeat, luggage } from './furniture.js';

const skin=mat(0xe3e2db,'satin',[2.8,1.15],.253,.49);
const pearl=mat(0xf5f1e7,'enamel',1,.267,.29);
const wall=mat(0xebe6da,'enamel',.86,.37,.19);
const trim=mat(0xb6b7b7,'satin',1.3,.324,.71);
const ink=mat(0x102c4f,'enamel',1,.217,.47);
const livery=mat(0x154f96,'enamel',1,.213,.36);
const pinstripe=mat(0x5086c3,'satin',.46,.235,.48);
const flooring=mat(0xe5e7ea,'vinyl',1.63,.36,.095);
const fabric=mat(0x385574,'twill',.24,.88);
const loop=mat(0x164483,'polymer',.13,.46,.07);
const ceiling=light(0xffedcd,3.41);
// Layers 22 and 23 are timetabled amber beacons and green door rings.
const signal=mat(0xffad29,22,1,.26,.08,3.21);
const doorButton=mat(0x7defb6,23,1,.32,.1,1.48);
const lamp=light(0xfff6d8,7.65);
const rear=light(0xff3125,3.11);
const oxide=mat(0x755942,'cement',.61,.55,.47);
const doorGlass=mat(0x88a8b2,0,1,.072,.13,0,'glass');
const glazing=mat(0x5a747e,0,1,.076,.31,0,'glass');
const belt=mat(0x555258,'polymer',.35,.62,.23);
const bodyLength=7.755, cabStart=6.185;
const ledge=1.375,windowY=1.475,windowH=1.184;

function roofShell(k,a,b) {
  const mid=(a+b)/2,len=b-a;
  k.box(trim,0,-.108,mid,2.81,.188,len,.022);
  k.floor(flooring,0,0,mid,2.79,len);
  for(const s of sides){
    k.box(charcoal,s*1.38,-.077,mid,.074,.144,len,.008);
    k.box(steel,s*1.395,-.011,mid,.077,.025,len,.006);
    k.box(ink,s*1.417,-.134,mid,.024,.105,len);
    k.box(pearl,s*1.374,2.251,mid,.114,.315,len);
    k.box(ink,s*1.432,2.366,mid,.009,.062,len);
    k.box(pinstripe,s*1.433,2.302,mid,.013,.033,len);
    k.box(chrome,s*1.431,2.117,mid,.018,.036,len);
    k.grid(skin,12,1,(u,v)=>{
      const t=u*HALF;
      return {p:[s*(1.056+.375*Math.cos(t)),2.409+.381*Math.sin(t),mix(a,b,v)],n:[s*Math.cos(t),Math.sin(t),0],u:u*.592,v:v*len};
    });
    k.grid(wall,12,1,(u,v)=>{
      const t=u*HALF;
      return {p:[s*(1.036+.283*Math.cos(t)),2.112+.357*Math.sin(t),mix(a,b,v)],n:[-s*Math.cos(t),-Math.sin(t),0],u:u*.52,v:v*len,ao:.89};
    });
    k.box(steel,s*1.311,2.113,mid,.021,.063,len);
    k.box(iron,s*1.319,.052,mid,.033,.107,len);
    k.box(trim,s*1.118,2.439,mid,.035,.062,len);
  }
  k.box(skin,0,2.61,mid,2.137,.354,len,.027);
  k.box(wall,0,2.459,mid,2.085,.072,len);
  k.box(trim,0,2.82,mid,1.56,.072,len-.123,.025);
  for(const s of sides)k.box(iron,s*.671,2.866,mid,.039,.047,len-.231);
}
function shellWindows(k,e,side,a,b){
  const ps=.5*DOOR_WIDTH;
  const bays=[[a,-4.2-ps,1],[-4.2+ps,4.2-ps,3],[4.2+ps,b,1]];
  for(const [start,end,count] of bays){
    const middle=(start+end)/2,total=end-start;
    k.local(side*ledge,0,middle,side*HALF,p=>{
      p.box(skin,0,.437,0,total,.874,.107);
      p.box(wall,0,.44,-.058,total,.872,.018);
      p.box(iron,0,.046,-.077,total,.068,.019);
      p.box(chrome,0,.819,-.079,total,.039,.047,.006);
      p.box(livery,0,.659,.055,total,.282,.011);
      p.box(pinstripe,0,.483,.056,total,.041,.011);
      p.box(ink,0,.527,.056,total,.026,.012);
      p.box(skin,0,2.081,0,total,.041,.108);
      p.box(rubber,0,2.074,.051,total,.061,.015);
      for(const f of sides)p.box(iron,f*(total*.5-.016),.431,.056,.014,.86,.008);
      const width=total/count;
      for(let j=0;j<count;j++){
        const x=(j-(count-1)/2)*width,w=width-.133,h=windowH;
        const r=Math.min(.13,w*.18);
        // The exterior rubber surround and interior reveal are genuinely open.
        p.rim(skin,x,windowY,.054,width,1.226,.0001,w,h,r,0,6);
        p.rim(wall,x,windowY,-.067,width,1.226,.0001,w,h,r,0,6);
        p.rim(iron,x,windowY,-.067,w,h,r,w,h,r,.12,6);
        p.trim(rubber,x,windowY,.063,w+.035,h+.027,r+.015,.054,-.021,6);
        p.trim(black,x,windowY,.045,w-.06,h-.067,r-.024,.022,-.048,6);
        p.trim(chrome,x,windowY,.066,w+.05,h+.043,r+.019,.009,0,6);
        p.trim(rubber,x,windowY,-.07,w+.012,h+.012,r+.007,.036,.046,6);
        p.trim(trim,x,windowY,-.075,w+.046,h+.046,r+.023,.021,.004,6);
        p.face(glazing,x,windowY,0,w-.045,h-.043,r-.019,6);
        p.box(black,x,1.921,.027,w-.062,.023,.014);
        p.box(steel,x,1.932,.027,w-.062,.007,.013);
        p.box(rubber,x,1.933,-.046,.123,.034,.037,.006);
        if(!j&&width>1.8) {
          p.face(e.art.get('fleet'),x-.342,.659,.062,1.116,.221);
          p.face(e.art.get('serial'),x+.633,.189,.056,.238,.095);
        }
      }
    });
  }
}
function doorframe(k,e,x,z,side){
  k.local(x,0,z,side*HALF,b=>{
    for(const d of sides){
      const p=d*(DOOR_WIDTH*.5+.018);
      b.box(iron,p,1.052,0,.036,2.105,.132);
      b.box(rubber,p,1.052,-.071,.026,2.105,.021);
      b.box(safety,p,1.09,-.084,.025,2.014,.012);
      b.box(steel,p,1.022,.061,.031,2.009,.013);
      b.box(black,p,1.36,-.092,.043,.12,.012,.004);
    }
    b.box(charcoal,0,2.104,0,1.62,.111,.132);
    b.box(steel,0,2.116,.076,1.78,.097,.039,.012);
    b.box(iron,0,2.224,.081,3.29,.102,.066,.015);
    b.box(rubber,0,2.204,.114,3.236,.019,.011);
    b.box(steel,0,.008,0,1.624,.019,.228);
    b.box(safety,0,.022,-.104,1.549,.006,.046);
    for(const i of [0,1,2,3])b.box(charcoal,0,.019,-.041+i*.038,1.51,.005,.008);
    b.face(e.art.get('door'),0,2.117,.099,.36,.074);
    b.box(white,0,2.19,-.128,1.689,.202,.176,.028);
    for(const f of sides){
      b.box(black,f*.738,2.165,-.221,.12,.057,.017,.006);
      b.box(side>0?signal:rubber,f*.738,2.165,-.234,.104,.038,.012,.004);
      b.box(rubber,f*1.269,2.213,.117,.318,.051,.024,.008);
      b.box(side>0?signal:rubber,f*1.269,2.213,.131,.271,.033,.01,.004);
      for(const j of [0,1,2,3])b.box(iron,f*(.241+.124*j),2.135,.097,.014,.015,.01);
    }
  });
}
// A door leaf faces local +Z. The moving halves slide externally in plugs,
// opening the exact collision aperture used by the passenger controller.
function leaf(k,e,hand,side){
  const w=DOOR_WIDTH/2-.009,h=2.058,y=1.431,wh=1.091,ww=w-.201;
  const top=y+wh*.5,bottom=y-wh*.5;
  const low=bottom-.101;
  k.box(skin,0,low*.5+.018,0,w,low,.058);
  k.box(livery,0,.618,.033,w,.211,.01);
  k.box(pinstripe,0,.483,.033,w,.042,.009);
  k.box(wall,0,low*.5+.018,-.031,w,low,.008);
  k.box(skin,0,2.021,0,w,.111,.058);
  k.rim(skin,0,y,.029,w,wh+.175,.0001,ww,wh,.109);
  k.rim(pearl,0,y,-.029,w,wh+.175,.0001,ww,wh,.109);
  k.rim(black,0,y,.029,ww,wh,.109,ww,wh,.109,-.058);
  for(const s of sides) {
    k.trim(iron,0,y,.033*s,ww+.036,wh+.036,.125,.027);
    k.trim(rubber,0,y,.036*s,ww+.018,wh+.018,.115,.039,-.012*s);
    k.box(charcoal,s*w*.49,1.055,0,.014,h,.073);
    k.box(iron,s*w*.46,.113,0,.024,.162,.078);
  }
  k.face(doorGlass,0,y,0,ww-.043,wh-.043,.089);
  k.box(rubber,-hand*w*.493,1.061,0,.027,h,.076,.006);
  k.box(safety,-hand*(w*.5-.028),1.061,-.036,.021,1.991,.009);
  k.box(steel,0,.115,-.036,w-.047,.16,.011,.004);
  k.box(chrome,0,.067,.031,w-.062,.049,.012);
  k.face(e.art.get('door'),0,.769,.039,.444,.092);
  k.local(0,.77,-.041,Math.PI,b=>b.face(e.art.get('door'),0,0,0,.41,.085));
  if(hand===1){
    k.rod(iron,[-.301,1.14,.031],[-.301,1.14,.062],.055,15);
    k.rod(side===1?doorButton:rubber,[-.301,1.14,.062],[-.301,1.14,.066],.042,15);
    k.rod(black,[-.301,1.14,.066],[-.301,1.14,.069],.034,15);
  }
}
function overhead(e,k,a,b,car) {
  const len=b-a,mid=(a+b)/2;
  const duct=mat(0xefe8dc,'slats',[.52,.79],.44,.25);
  k.box(charcoal,0,2.416,mid,.305,.043,len);
  k.floor(duct,0,2.393,mid,.284,len);
  for(const side of sides){
    k.box(trim,side*.623,2.401,mid,.266,.056,len);
    k.box(iron,side*.623,2.371,mid,.221,.022,len);
    k.box(chrome,side*.187,2.392,mid,.014,.031,len);
    k.box(chrome,side*1.01,2.404,mid,.035,.038,len);
    k.box(wall,side*.926,2.427,mid,.264,.052,len);
    k.rod(steel,[side*.776,2.11,a+.045],[side*.776,2.11,b-.045],.0185,12);
    for(const z of seq(a+.346,b-.34,1.38)){
      k.rod(chrome,[side*.776,2.11,z],[side*.776,2.448,z],.016,8);
      k.rod(iron,[side*.776,2.377,z],[side*.776,2.421,z],.042,10);
    }
    const count=Math.ceil(len/1.98),gap=len/count;
    for(let i=0;i<count;i++){
      const z=a+gap*(i+.5);
      k.box(ceiling,side*.623,2.354,z,.178,.023,gap-.111,.008);
      k.box(trim,side*.387,2.411,z-gap*.5,.366,.027,.012);
      k.box(iron,side*.623,2.354,z-gap*.5,.184,.027,.087);
    }
    for(const z of [-4.2,4.2]){
      const m=side===1?e.art.get('longmap'):e.art.get('inside');
      k.local(side*1.147,2.198,z,-side*HALF,f=>{
        f.panel(iron,0,0,0,side>0?1.663:1.314,.263,.061,.036);
        f.face(m,0,0,.033,side>0?1.591:1.229,.222,.017);
      },.255);
    }
    for(const z of [-2.22,.025,2.22]){
      k.local(side*1.188,2.237,z,-side*HALF,p=>{
        p.box(trim,0,0,0,1.749,.263,.053,.012);
        const index=((side>0?2:0)+(z>0?1:0)+car+4)%4;
        p.face(z===.025?e.art.get('longmap'):e.art.get('campaign'+index),0,0,.03,z===.025?1.614:1.569,.219);
      },.439);
    }
  }
}
function strapAssembly(k) {
  k.rod(iron,[0,0,-.026],[0,0,.026],.028,10);
  k.box(loop,0,-.068,0,.026,.126,.041,.006);
  k.rod(chrome,[-.021,-.072,0],[.021,-.072,0],.011,8);
  k.tube(loop,[[0,-.108,0],[0,-.127,-.031],[0,-.233,-.071],[0,-.251,-.06],[0,-.251,.06],[0,-.232,.071],[0,-.127,.031]],.0112,16,6,true);
  k.rod(blue,[0,-.25,-.054],[0,-.25,.054],.015,8);
}
function fittings(e,k,car,side){
  const x=side*.718;
  const extA=car===-1?-6.047:-7.445,extB=car===1?6.047:7.445;
  for(const z of [-5.10,-3.275,0,3.275,5.10]){
    k.rod(steel,[x,.036,z],[x,2.38,z],.021,12);
    k.rod(chrome,[x,0,z],[x,.083,z],.044,12);
    k.rod(trim,[x,2.302,z],[x,2.384,z],.044,12);
    k.rod(ink,[x,.873,z],[x,.991,z],.022,10);
    k.rod(chrome,[x,2.111,z],[side*.79,2.111,z],.024,10);
    if(!z)continue;
    k.tube(steel,[[x,.523,z],[side*1.161,.52,z],[side*1.24,.608,z],[side*1.24,1.15,z],[side*1.162,1.242,z],[x,1.242,z]],.018,13,8);
    k.face(glazing,side*.979,.868,z,.488,.682,.053);
  }
  for(const sign of sides) {
    const z=sign*3.21;
    k.local(side*1.286,1.531,z,-side*HALF,q=>{
      q.panel(wall,0,0,0,.182,.337,.019,.014);
      q.face(e.art.get('notice'),0,0,.012,.158,.215);
    });
    k.local(side*1.278,1.222,sign*5.076,-side*HALF,b=>{
      b.panel(red,0,0,0,.103,.242,.039,.017);
      b.rod(white,[0,-.018,.02],[0,-.018,.033],.027,12);
      b.face(e.art.get('safety'),0,.082,.021,.091,.038);
    });
  }
  k.box(iron,side*1.119,.309,0,.307,.104,6.46,.016);
  k.box(iron,side*1.158,.316,(-5.151+extA)/2,.285,.08,-5.151-extA);
  k.box(iron,side*1.158,.316,(5.151+extB)/2,.285,.08,extB-5.151);
  for(const z of [-2.951,-1.53,1.53,2.951]) {
    k.box(steel,side*1.12,.179,z,.167,.324,.087,.017);
    k.shade(side*1.089,.004,z,.52,.392,.64);
  }
  k.shade(side*1.18,.002,0,1.48,8.58,.77);
  for(const z of [-6.151,6.151])k.shade(side*1.144,.003,z,.976,2.751,.72);
}
function makeSeating(e,train) {
  const k=e.kit();
  sculptSeat(k,0,0,0,.52,seat,trim);
  k.box(charcoal,0,.359,-.046,.463,.048,.388,.015);
  const places=[],handles=[];
  for(const center of CARS)for(const side of sides){
    const localSeats=[...seq(-2.86,2.86,.52),-5.41,5.41];
    if(center!==-16)localSeats.push(-5.93,-6.45,-6.97);
    if(center!==16)localSeats.push(5.93,6.45,6.97);
    for(const dz of localSeats) {
      const x=side*.986,z=center+dz,yaw=-side*HALF;
      const spot={x,z,yaw,seat:true,train:true};
      train.seats.push(spot);
      places.push([x,0,z,yaw]);
      if(Math.abs(dz)<3.09 && (Math.abs(dz)>.36))handles.push([side*.776,2.097,z]);
    }
    for(const dz of [-4.515,-3.87,3.87,4.515,-5.54,5.54])handles.push([side*.776,2.097,center+dz]);
  }
  const loops=e.kit();strapAssembly(loops);
  const shells=k.build('Aurelia blue · moquette seating',train.parent,[[0,0,0]]);
  const grips=loops.build('Hanging grips',train.parent,[[0,0,0]]);
  const low=e.kit();
  low.grid(seat,1,4,(u,v,i,j)=>({p:[(u-.5)*.5,[.39,.454,.448,.641,1.036][j],[.25,.225,-.146,-.157,-.268][j]],u:u*.5,v:v*.99}));
  low.box(trim,0,.366,0,.487,.062,.467);
  const coarse=low.build('Seat backs at distance',train.parent,[[0,0,0]]);
  const strap=e.kit();strap.rod(loop,[0,0,0],[0,-.243,0],.018,4,false);strap.box(loop,0,-.25,0,.028,.025,.128);
  const small=strap.build('Distant straps',train.parent,[[0,0,0]]);
  for(const center of CARS) {
    const root=e.group('Car furniture',train.parent);root.position.z=center;
    for(const [source,list,far] of [[shells,places,false],[grips,handles,false],[coarse,places,true],[small,handles,true]]){
      const part=source.children[0],set=list.filter(a=>Math.abs(a[2]-center)<8);
      const mesh=new part.constructor(part.geometry,part.material,set.length);
      for(let i=0;i<set.length;i++){
        const [x,y,z,yaw=0]=set[i];
        const tr=part.matrix.makeRotationY(yaw).setPosition(x,y,z-center);
        mesh.setMatrixAt(i,tr);
      }
      mesh.name=part.name;mesh.userData.type='solid';root.add(mesh);mesh.computeBoundingSphere();
      e.lods.push({group:mesh,cutoff:23,far});
    }
  }
  for(const o of [shells,grips,coarse,small])train.parent.remove(o);
}
function gangway(k,z) {
  for(const s of sides){
    k.box(wall,s*.946,1.22,z,.741,2.441,.086);
    k.box(iron,s*.589,1.13,z,.039,2.272,.12);
    k.box(charcoal,s*.555,1.117,z,.03,2.23,.072);
    for(const f of sides){
      k.box(steel,s*.791,1.14,z+f*.071,.034,.92,.034);
      k.box(navy,s*.94,.655,z+f*.054,.677,.124,.039);
    }
  }
  k.box(wall,0,2.323,z,1.41,.264,.134,.021);
  k.box(trim,0,2.213,z,1.106,.041,.174,.012);
  k.box(iron,0,.011,z,1.124,.022,.191);
}
function bellows(e,parent) {
  const k=e.kit();
  k.box(rubber,0,-.105,0,2.47,.192,.536);
  k.floor(trim,0,.004,0,1.234,.51);
  for(const s of sides) {
    k.box(belt,s*.614,1.124,0,.098,2.235,.524);
    k.box(black,s*1.24,1.233,0,.05,2.486,.516);
  }
  k.box(black,0,2.326,0,2.49,.202,.511);
  for(const z of seq(-.222,.222,.0555)) {
    for(const s of sides){
      k.box(charcoal,s*1.312,1.185,z,.114,2.559,.029,.006);
      k.box(charcoal,s*.553,1.105,z,.042,2.196,.026,.006);
    }
    k.box(rubber,0,2.506,z,2.63,.116,.038);
    k.box(iron,0,.009,z,1.07,.012,.021);
    k.box(charcoal,0,2.219,z,1.16,.076,.039);
  }
  k.build('Flexible walk-through bellows',parent,[[0,0,-8],[0,0,8]]);
}
function bogies(e,parent,train) {
  const k=e.kit();
  const parts=[];
  for(const z of CARS)for(const d of sides)parts.push([0,0,z+d*5.257]);
  k.box(iron,0,-.576,0,1.771,.246,2.383,.061);
  for(const a of sides) {
    k.rod(iron,[-1.121,-.691,a*.839],[1.121,-.691,a*.839],.076,12);
    for(const s of sides) {
      const z=a*.839;
      k.rod(steel,[s*.673,-.691,z],[s*.78,-.691,z],.341,24);
      k.rod(iron,[s*.66,-.691,z],[s*.681,-.691,z],.371,24);
      k.rod(iron,[s*.785,-.691,z],[s*.967,-.691,z],.26,18);
      k.rod(charcoal,[s*.974,-.691,z],[s*1.124,-.691,z],.173,16);
      k.rod(oxide,[s*1.114,-.691,z],[s*1.152,-.691,z],.112,12);
      k.box(iron,s*1.051,-.524,z,.178,.119,.548,.016);
      k.box(charcoal,s*.914,-.317,z,.197,.12,.572,.029);
      for(const f of sides)for(const y of [-.46,-.431,-.402,-.373])k.rod(iron,[s*1.011,y,z+f*.185],[s*1.011,y+.018,z+f*.185],.067,8);
    }
  }
  for(const s of sides) {
    k.box(charcoal,s*.92,-.429,0,.163,.147,2.785,.031);
    k.rod(iron,[s*.963,-.369,0],[s*.963,-.214,0],.257,14);
    k.rod(rubber,[s*.963,-.33,0],[s*.963,-.256,0],.262,14);
  }
  k.build('M1 trucks · springs · wheelsets',parent,parts);
  const p=e.kit();
  p.box(iron,0,-.419,0,1.91,.502,6.517,.084);
  for(const s of sides){
    p.box(charcoal,.951*s,-.435,0,.179,.423,4.755,.044);
    for(let i=0;i<15;i++)p.box(iron,s*1.046,-.46,(i-7)*.273,.049,.304,.049);
    p.rod(rubber,[s*.871,-.521,-6],[s*.871,-.521,6],.043,10);
  }
  p.build('Underfloor equipment',parent,CARS.map(z=>[0,0,z]));
}
// CR-41 cab. Sections taper both above and below the belt rail. The swept
// glazing, marker housings, blades and decals all follow the same surface.
function nose(u,y,offset=0) {
  const head=clamp((y-2.409)/.381);
  const heel=clamp((.205-y)/.51);
  const hw=1.431-.375*(1-Math.sqrt(1-head*head))-.107*heel*heel;
  const f=clamp((Math.abs(u)-.711)/.289);
  const z=24.102-.043*(y-.474)**2-.119*head*head-.189*heel*heel-.202*u*u-.483*(1-Math.sqrt(1-f*f));
  return [hw*u,y,z+offset];
}
function skinPatch(k,m,lo,hi,left=-1,right=1,offset=0,n=40,h=3) {
  k.grid(m,n,h,(u,v)=>{
    const y=mix(lo,hi,v);
    const point=q=>typeof q==='number'?q:q(y);
    return {p:nose(mix(point(left),point(right),u),y,offset),u:m.rect?u:u*3,v:m.rect?1-v:-y};
  });
}
const edgeAt=y=>.887-.103*smooth(.796,2.38,y)-.081*(1-smooth(.802,1.012,y))-.054*smooth(2.236,2.348,y);
function cabSide(k,e,s) {
  const header=6.185+16;
  const stripe=(m,y0,y1,n=4,offset=0)=>{
    k.grid(m,3,n,(u,v)=>{
      const y=mix(y0,y1,v);
      const [x,_,z]=nose(1,y);
      return {p:[s*(x+offset),y,mix(header,z,u)],u:u*1.14,v:-y};
    });
  };
  stripe(skin,-.235,.494);
  stripe(pinstripe,.459,.493,1,.003);
  stripe(livery,.494,.801);
  stripe(skin,.801,.852);
  stripe(ink,.852,2.384);
  stripe(pinstripe,2.306,2.341,1,.006);
  stripe(skin,2.384,2.79,16);
  k.local(s*1.431,0,22.903,s*HALF,b=>{
    b.panel(black,0,1.574,.003,1.116,1.302,.012,.136);
    b.face(mat(0x243344,'enamel',1,.088,.51),0,1.585,.011,1.033,1.194,.098);
    b.trim(iron,0,1.575,.018,1.121,1.299,.119,.017);
    b.face(e.art.get('fleet'),0,.65,.011,.967,.192);
    b.face(e.art.get('serial'),0,.241,.009,.194,.076);
    for(const f of sides)b.box(iron,f*.664,1.065,.005,.009,2.236,.004);
  });
}
// Recessed instrument modules face the observer's seat. Both driving ends
// share the same service monitor in the live atlas.
function controlDesk(k,e){
  const body=mat(0x354450,'polymer',.23,.54,.14);
  const bezel=mat(0x121c22,'polymer',.161,.48,.17);
  const jade=light(0x72efbd,.82),ice=light(0x9cd0e4,.709);
  const amber=light(0xffbb54,1.18),paper=light(0xd3e2dd,.28);
  k.box(body,0,.521,23.622,2.221,.772,.618,.082);
  k.box(charcoal,0,.791,23.452,2.366,.209,.872,.073);
  k.box(bezel,0,.795,23.022,2.213,.116,.117,.049);
  k.box(rubber,0,.881,23.765,2.178,.054,.299,.025);
  k.box(body,0,.928,23.574,1.957,.202,.293,.061);
  k.local(0,.958,23.426,Math.PI,b=>{
    b.panel(body,0,0,-.051,1.874,.353,.099,.053);
    b.trim(bezel,0,0,-.001,1.832,.324,.042,.009,.002);
    b.panel(bezel,0,0,.012,.559,.341,.061,.031);
    b.trim(iron,0,0,.037,.534,.321,.021,.004,.001);
    b.panel(black,0,0,.044,.491,.288,.016,.013);
    b.face(e.art.get('cab'),0,0,.054,.476,.276,.006);
    for(const s of sides){
      b.panel(bezel,s*.461,.013,.002,.296,.264,.011,.013);
      b.panel(bezel,s*.751,-.014,.003,.229,.206,.013,.023);
      for(let i=0;i<2;i++){
        const x=s*(.397+i*.132),y=.055;
        b.rod(iron,[x,y,.008],[x,y,.019],.055,22);
        b.rod(black,[x,y,.02],[x,y,.024],.048,24);
        const pt=(a,r,z)=>[x+Math.sin(a)*r,y+Math.cos(a)*r,z];
        for(let t=-5;t<=5;t++)b.rod(paper,pt(t*.401,.035,.025),pt(t*.401,.042,.025),.0018,4);
        b.rod(i===0?amber:ice,pt(0,0,.026),pt(-.47*s+i*1.39,.036,.026),.0023,5);
        b.rod(iron,[x,y,.025],[x,y,.029],.006,9);
      }
      for(let i=0;i<5;i++){
        const x=s*(.36+i*.05);
        b.box(rubber,x,-.061,.019,.041,.05,.026,.005);
        b.box((s>0?[jade,jade,black,amber,ice]:[amber,black,ice,black,jade])[i],x,-.057,.033,.028,.018,.003,.001);
        b.box(trim,x,-.101,.01,.031,.003,.004);
      }
      for(let i=0;i<4;i++)for(let j=0;j<3;j++){
        const x=s*(.685+i*.044),y=.039-j*.052;
        b.panel(i===3&&j===2?red:charcoal,x,y,.019,.038,.042,.024,.005);
        b.face(j===1&&i===1?jade:paper,x,y+.003,.032,.019,.004);
        b.face(iron,x,y-.008,.032,.013,.003);
      }
      for(const x of [.261,.319,.602,.873])for(const j of sides)
        b.rod(iron,[s*x,j*.135,.005],[s*x,j*.135,x===.261?.05:.014],.0042,6);
    }
  },-.65);
  for(const s of sides){
    k.box(body,s*1.154,.754,23.091,.32,.396,.818,.078);
    k.rod(bezel,[s*1.038,.917,23.068],[s*1.038,.984,23.068],.077,16);
    k.rod(steel,[s*1.038,.984,23.068],[s*1.038,1.082,23.087],.024,12);
    k.box(rubber,s*1.018,1.098,23.09,.123,.068,.077,.026);
    k.box(iron,s*1.394,1.716,22.884,.031,1.463,1.203,.014);
    k.box(bezel,s*1.366,1.614,22.887,.049,1.157,1.104,.023);
    k.box(charcoal,s*.791,2.026,23.693,.419,.156,.378,.03);
    k.tube(rubber,[[s*1.306,.872,23.552],[s*1.242,1.729,23.609],[s*1.063,2.231,23.575]],.052,9,6);
    k.box(ink,s*.411,2.002,23.538,.77,.098,.114,.019);
  }
  k.box(body,0,1.988,23.611,1.897,.094,.184,.033);
  k.box(bezel,0,1.962,23.61,1.891,.05,.176,.021);
  for(let j=0;j<34;j++)k.box(rubber,(-.771+j*.047),1.996,23.518,.027,.027,.013);
}
function cab(e,train,sign) {
  const group=e.group('CR-41 · driving end',train.parent);group.rotation.y=sign===1?0:Math.PI;
  const k=e.kit(),head=e.kit(),tail=e.kit();
  for(const [a,b,m] of [[-.29,-.221,charcoal],[-.221,-.137,ink],[-.137,-.071,trim],[-.071,.143,skin],[.143,.164,iron],[.164,.469,skin],[.469,.503,pinstripe],[.503,.792,livery],[.792,.845,ink]]){
    skinPatch(k,m,a,b);
  }
  for(const s of sides) {
    cabSide(k,e,s);
    skinPatch(k,ink,.845,2.348,y=>s*edgeAt(y),s,.001,10,21);
    skinPatch(k,black,.845,2.348,y=>s*(edgeAt(y)-.019),y=>s*(edgeAt(y)+.01),.01,2,21);
    skinPatch(k,steel,.855,2.349,y=>s*(edgeAt(y)+.011),y=>s*(edgeAt(y)+.017),.013,1,20);
  }
  skinPatch(k,smoked,.845,2.348,y=>-edgeAt(y),edgeAt,.003,44,22);
  skinPatch(k,black,2.348,2.438);
  skinPatch(k,skin,2.438,2.79,-1,1,0,40,16);
  k.grid(skin,42,1,(u,v)=>{
    const p=nose(u*2-1,2.79);p[2]=mix(22.185,p[2],v);
    return {p,u:u*2.119,v:v*1.53};
  });
  k.box(iron,0,-.175,22.831,2.298,.168,1.261,.037);
  k.box(charcoal,0,-.241,23.659,1.615,.177,.257,.027);
  k.panel(charcoal,0,-.164,23.929,1.307,.207,.163,.057);
  k.panel(iron,0,-.17,24.019,.71,.204,.142,.031);
  k.rod(black,[0,-.155,24.031],[0,-.155,24.275],.103,16);
  k.box(iron,0,-.148,24.277,.352,.184,.187,.029);
  for(const f of sides) {
    k.rod(oxide,[f*.108,-.147,24.353],[f*.108,-.147,24.389],.042,10);
    k.box(rubber,f*.919,-.284,23.424,.327,.268,.663,.035);
  }
  // Interior partition, moulded console and instrument cluster behind glass.
  k.box(wall,0,1.209,22.142,2.657,2.432,.101);
  k.box(iron,0,1.087,22.081,.918,2.163,.05,.024);
  k.box(white,0,1.076,22.048,.85,2.089,.036,.016);
  k.local(0,0,22.022,Math.PI,b=>{
    b.panel(ink,0,1.513,0,.54,.868,.025,.071);
    b.trim(rubber,0,1.514,.02,.59,.924,.075,.044);
    b.face(e.art.get('inside'),0,2.266,.012,1.207,.219);
    b.face(e.art.get('safety'),-.938,1.378,.003,.474,.187);
    b.face(e.art.get('map'),.928,1.373,.001,.55,.826);
    b.face(e.art.get('inspection'),-.922,.842,.005,.156,.184);
    b.box(chrome,-.297,.817,.046,.139,.029,.062);
  });
  controlDesk(k,e);
  k.box(charcoal,0,.077,22.761,2.433,.154,1.154);
  k.box(ink,0,1.304,22.208,2.743,2.746,.042);
  k.box(charcoal,0,2.491,22.927,2.079,.235,1.129);
  k.box(fabric,-.428,1.096,22.656,.492,.686,.275,.096);
  k.rod(black,[-.43,.224,22.691],[-.43,1.474,22.691],.071,12);
  k.box(iron,0,2.135,23.604,1.987,.354,.123,.027);
  k.box(black,0,2.154,23.713,1.89,.325,.076,.027);
  skinPatch(k,black,1.938,2.348,-.733,.733,.014,33,3);
  skinPatch(k,e.art.get('dest'),1.987,2.289,-.662,.662,.026,40,3);
  skinPatch(k,black,.842,.909,-.826,.826,.015,26);
  for(const s of sides){
    const ax=s*.621;
    k.tube(rubber,[nose(s*.628,.89,.033),nose(s*.463,1.023,.048),nose(s*.291,1.11,.052)],.013,9,7);
    k.tube(black,[nose(s*.658,.89,.034),nose(s*.504,1.024,.047),nose(s*.291,1.125,.051)],.007,9,6);
    k.tube(black,[nose(s*.333,.942,.062),nose(s*.27,1.297,.061),nose(s*.194,1.74,.061)],.013,10,7);
    k.rod(iron,nose(s*.642,.878,.008),nose(s*.642,.878,.052),.032,12);
    // Elliptical light escutcheon with machined rim and signature running arc.
    const b=nose(ax,.428,.006);
    k.local(...b,s*.136,q=>{
      q.panel(ink,0,0,.013,.719,.338,.047,.152,9);
      q.panel(black,0,0,.048,.666,.281,.029,.129,8);
      q.trim(chrome,0,0,.067,.655,.266,.128,.017,.003,7);
      for(const j of [-1,1]){
        q.rod(iron,[s*.123*j,.01,.062],[s*.123*j,.01,.087],j<0?.086:.105,20);
        q.rod(black,[s*.123*j,.01,.088],[s*.123*j,.01,.094],j<0?.075:.093,18);
      }
      q.box(iron,0,-.213,.026,.301,.032,.037,.008);
    });
    for(const [m,kind] of [[head,lamp],[tail,rear]])m.local(...b,s*.136,q=>{
      for(const j of [-1,1]){
        const r=j<0?.059:.078;
        q.rod(kind,[s*.123*j,.01,.094],[s*.123*j,.01,.107],r,20);
      }
      q.tube(kind,[[-s*.208,-.087,.091],[s*.198,-.087,.091],[s*.276,-.046,.091],[s*.283,.044,.091]],.009,12,6);
      if(m===head) {
        q.glow(0,.013,.122,1.573,1.252,2.4);
        q.glow(s*.13,.013,.131,.648,.52,2.73,0xffebc6);
      } else q.glow(0,.02,.121,.781,.498,1.03,0xff2114);
    });
  }
  // A small kick panel, flush fasteners and brushed accents below the lamps.
  for(const s of sides){
    const coords=(u,y)=>nose(s*u,y,.0055);
    k.tube(iron,[coords(.364,.132),coords(.377,.324),coords(.397,.397),coords(.451,.435)],.0044,8,5);
    k.tube(iron,[coords(.427,.055),coords(.774,.055),coords(.882,.095),coords(.973,.096)],.0044,9,5);
    for(const u of [.41,.751,.907]){
      const [x,y,z]=coords(u,.103);
      k.rod(iron,[x,y,z-.012],[x,y,z+.003],.012,8);
      k.rod(chrome,[x,y,z+.003],[x,y,z+.007],.007,6);
    }
    for(let i=0;i<4;i++)skinPatch(k,charcoal,-.042+i*.032,-.025+i*.032,s*.448,s*.699,.007,8,1);
    skinPatch(k,steel,.829,.842,s*.247,s*.911,.009,12,1);
  }
  skinPatch(k,e.art.get('fleet'),.548,.754,-.361,.361,.009,20,2);
  skinPatch(k,e.art.get('serial'),.242,.332,-.087,.087,.004,6,1);
  k.build('Aerodynamic shell · swept windscreen · cab',group);
  train.heads.push({sign,head:head.build('Twin LED projectors',group),tail:tail.build('Tail markers',group)});
}
export class Train {
  constructor(e){
    this.parent=e.group('Aurelia Metro · CR-41');
    this.seats=[];this.blocks=[];this.heads=[];this.leaves=[];
    for(const i of [-1,0,1]) {
      const k=e.kit(),a=i===-1?-cabStart:-bodyLength,b=i===1?cabStart:bodyLength;
      roofShell(k,a,b);
      for(const s of sides){
        shellWindows(k,e,s,a,b);
        for(const z of [-4.2,4.2])doorframe(k,e,s*ledge,z,s);
        fittings(e,k,i,s);
        if(i!==s)gangway(k,s*7.698);
      }
      overhead(e,k,a,b,i);
      k.build('Car '+(i+2)+' · shell and fittings',this.parent).position.z=i*16;
    }
    for(const side of sides)for(const hand of sides){
      const b=e.kit();
      leaf(b,e,hand,side);
      const coords=DOORS.map(z=>[side*1.464,0,z-side*hand*.391,side*HALF]);
      const obj=b.build('Plug door',this.parent,coords);
      if(side===1)this.leaves.push({obj,hand});
    }
    bellows(e,this.parent);
    makeSeating(e,this);
    bogies(e,this.parent,this);
    for(const sign of sides)cab(e,this,sign);
    const bags=e.kit();
    luggage(bags,-.977,0,20.83,0x99613a,false);
    bags.local(-.589,0,17.198,-.15,b=>luggage(b,0,0,0,0x246b6e,false));
    this.blocks.push({x:-.589,z:17.198,halfX:.214,halfZ:.167});
    this.seats.find(a=>a.x<0&&Math.abs(a.z-17.3)<.01).occupied=true;
    luggage(bags,-.891,0,-12.21,0x456974,true);
    this.blocks.push({x:-.977,z:20.83,halfX:.218,halfZ:.141},{x:-.891,z:-12.21,halfX:.218,halfZ:.141});
    bags.build('Travellers’ luggage',this.parent);
  }
  update(sim) {
    this.parent.position.z=sim.z;
    for(const {obj,hand} of this.leaves){
      obj.position.z=-hand*sim.doors*.779;
      obj.position.x=.026*smooth(0,.18,sim.doors);
    }
    for(const {sign,head,tail} of this.heads){
      head.visible=sign===sim.direction;tail.visible=!head.visible;
    }
  }
}
