import {HALF,TAU,mix,sides,range,seq,random} from './math.js';
import {mat,light,steel,chrome,iron,white,black,brass,navy,safety,rubber,red} from './materials.js';
import {aircraft} from './aircraft.js';
import {PLAN} from './flow.js';
const carpetBlue=mat(0x2f4a66,'moquette',.6,.85,.01);

const ground=-2.731;
const pavement=mat(0xb2b0aa,'cement',9,.864);
const strip=mat(0x777b80,'cement',13.006,.795);
const seam=mat(0x827d74,'cement',1.613,.921);
const ochre=mat(0xffc541,'enamel',1,.648,.021);
const pearl=mat(0xedece6,'enamel',1.88,.438,.167);
const service=mat(0xf29d1a,'enamel',1.35,.453,.12);
const cladding=mat(0xe5e2db,'slats',[2.58,2.747],.549,.277);
const frame=mat(0x58616d,'satin',1.739,.391,.67);
const glass=mat(0x4a6783,'enamel',1,.139,.331);
const mint=light(0x59cffa,2.557);
const edgeLamp=light(0xffba5c,2.793);
const field=mat(0x727b51,'cement',18.38,.95);
const gear=mat(0x3b4148,'polymer',1,.633,.129);

function apron(e,s){
  const k=e.kit(),rng=random(546);
  k.floor(pavement,62,ground,0,63,212);
  k.floor(strip,107,ground,0,30,304);
  k.floor(field,136,ground-.017,0,28,332);
  for(const x of seq(34,94,6.75))k.floor(seam,x,ground+.002,0,.035,205);
  for(const z of seq(-104,105,6.75))k.floor(seam,62,ground+.003,z,60,.032);
  for(const x of [34.441,40.326,88.175,96.733,119.445]){
    k.floor(white,x,ground+.004,0,.194,203);
    if(x<42)k.floor(red,x+.274,ground+.006,0,.129,202);
  }
  for(const z of seq(-99,99,5.31)){
    k.floor(white,37.346,ground+.012,z,.147,2.338);
    k.floor(ochre,107.163,ground+.011,z,.27,3.93);
    for(const x of [88.402,93.971,121.36]){
      k.box(iron,x,ground+.08,z,.23,.161,.226);
      k.ellipsoid(x===88.402?mint:edgeLamp,x,ground+.169,z,.161,.125,.158,6);
    }
  }
  for(const [x,z,a] of [[44.67,-17.979,.131],[47.983,30.561,.088]]){
    k.local(x,ground+.012,z,a,b=>{
      b.floor(ochre,23,0,0,49,.215);
      for(const i of [4.778,5.487,6.231,7.011])b.floor(ochre,i,.004,0,.164,2.681);
      for(const d of sides){
        b.floor(white,24,.004,d*20.841,43,.216);
        b.floor(red,24,.007,d*21.151,43,.186);
        b.local(4.361,0,d*9.11,-.779*d,q=>q.floor(red,0,.006,0,18,.162));
        for(const j of [0,1,2,3])b.floor(white,1+j*.486,.019,d*6.368,.29,4.92);
      }
      for(let i=0;i<29;i++){
        const a=rng()*45;
        b.shade(a,.015,(rng()-.5)*16,rng()*4+.226,rng()*1.34,.182);
      }
    });
  }
  k.build('Apron · taxiway markings',s.parent);
}
function bridge(e,s,x,z,gate){
  // The bridge telescopes onto the far-side forward cabin door, leaving
  // the aircraft legible from the windows behind the departure seats.
  const k=e.kit(),to=x-32.244;
  // at Gate A1 the tunnel stops where the hollow bridge head begins (cabin.js)
  for(const [i,[a,b]] of [[-.377,to*.493],[to*.479,gate?to-1.21:to+.722]].entries()){
    const w=b-a,mid=(a+b)/2,y=.189+i*.256;
    k.box(frame,mid,y-.149,0,w,.27,2.687);
    k.box(pearl,mid,y+2.688,0,w+.062,.195,2.72);
    for(const d of sides){
      const tz=d*(1.282-.074*i);
      k.box(cladding,mid,y+.563,tz,w,1.242,.108);
      k.box(glass,mid,y+1.789,tz,w,1.247,.09);
      k.box(pearl,mid,y+2.49,tz,w,.436,.106);
      for(const x of seq(a,b,1.331)){
        k.box(steel,x,y+1.716,tz,.099,2.097,.157);
        k.rod(white,[x,y+.989,tz+.044*d],[x+1.322,y+2.408,tz+.044*d],.043,7,false);
      }
      k.box(navy,mid,y+.38,tz+.069*d,w,.236,.031);
      k.local(mid,y+.711,tz+.089*d,d>0?0:Math.PI,b=>b.face(e.art.get('airline'),0,0,.004,3.141,.441));
    }
    for(const f of sides) {
      k.box(iron,mid+.346,ground+1.31,f*.944,.517,2.58,.416);   // stops under the tunnel floor
      k.rod(rubber,[mid+.346,ground+.316,f*.772],[mid+.346,ground+.316,f*1.115],.347,13);
      k.box(chrome,mid+.346,ground+.748,f*.982,.781,.187,.618);
    }
  }
  // the bridge head: at Gate A1 it is hollow and walked into (cabin.js builds it); elsewhere a closed shell
  if(!gate){
    k.box(pearl,to,1.722,.089,2.417,2.631,2.787,.196);
    for(let j=0;j<9;j++)k.box(gear,to,1.728,1.488+j*.068,2.292-j*.063,2.577,.047,.019);
    k.box(white,to,1.686,2.041,1.788,2.344,.174,.074);
  }
  k.build('Enclosed passenger bridge',s.parent).position.set(32.244,0,z);
  if(!gate)return;
  // The glazed connector from the Gate A1 doors to the bridge: walked once the boarding pass is scanned (flow.js).
  // Its east wall opens where the bridge meets the curtain wall (terminal.js lines the inside of the bridge).
  const {x0,x1,z0,z1}=PLAN.connector,BZ=PLAN.bridge.z,cz=(z0+z1)/2,len=z1-z0,cx=(x0+x1)/2;
  const corridor=e.kit();
  corridor.box(frame,cx,-.14,cz,x1-x0+.04,.298,len);
  corridor.box(carpetBlue,cx,.012,cz,x1-x0-.2,.012,len-.2);
  corridor.box(frame,cx,3.099,cz,x1-x0+.04,.254,len);
  const glassRun=(x,za,zb)=>{
    const m=(za+zb)/2,l=zb-za;
    corridor.box(glass,x,1.655,m,.148,2.887,l);
    corridor.box(brass,x,1.018,m,.191,.084,l+.003);
    s.blocks.push({x,z:m,halfX:.1,halfZ:l/2,gate:true,glass:true});
  };
  glassRun(x0,z0,z1);
  glassRun(x1,BZ+1.24,z1);glassRun(x1,z0,BZ-1.24);
  for(const x of [x0,x1])for(const dz of [-22.75,-20.785,-19.225,-17.665,-16.105,-14.711]){
    if(x===x1&&Math.abs(dz-BZ)<1.3)continue;
    corridor.box(iron,x,1.61,dz,.19,3.147,.099);
  }
  corridor.box(pearl,cx,1.672,z0-.1,x1-x0+.1,3.133,.232);
  s.blocks.push({x:cx,z:z0-.1,halfX:(x1-x0)/2,halfZ:.14,gate:true});
  for(let i=0;i<4;i++)corridor.box(light(0xdff2ff,2.2),cx,2.96,z0+1+i*2.1,1.6,.02,.14);
  corridor.build('A1 · airside connector',s.parent);
}

function tower(e,s){
  const k=e.kit();
  k.lathe(pearl,0,ground,0,[[0,3.986],[3.5,3.479],[22.104,2.925],[24.231,3.488],[25.384,5.821],[26.919,6.237]],18);
  k.lathe(frame,0,ground,0,[[25.873,6.282],[26.136,7.011],[26.752,7.011],[26.916,6.447]],18);
  k.lathe(glass,0,ground,0,[[26.927,6.448],[30.57,7.777]],18);
  k.lathe(pearl,0,ground,0,[[30.57,7.777],[30.71,8.351],[31.229,8.351],[31.828,4.868],[31.868,0]],18);
  for(let i=0;i<18;i++){
    const a=i*TAU/18,x=Math.sin(a),z=Math.cos(a);
    k.rod(frame,[x*6.446,ground+26.85,z*6.446],[x*7.831,ground+30.668,z*7.831],.089,6);
  }
  for(const x of [-4.407,-2.26,1.38,3.15]){
    k.rod(iron,[x,ground+31.34,0],[x,ground+36.121+Math.cos(x),0],.089,7);
    k.ellipsoid(light(0xf14b34,2.633),x,ground+36.135+Math.cos(x),0,.141,.174,.139,7);
  }
  k.ellipsoid(white,0,ground+32.23,0,1.742,1.742,1.742,14);
  k.build('Field tower',s.parent).position.set(115.721,0,-43.816);
}
export function airside(e,s){
  apron(e,s);tower(e,s);horizon(e,s);serviceFleet(e,s);
  aircraft(e,s,ground);
  bridge(e,s,49.112,-22.076,true);
  bridge(e,s,52.571,26.314,false);
}
function horizon(e,s){
  const k=e.kit(),rng=random(531);
  const mountains=[mat(0x776e63,'cement',31,.969),mat(0x686352,'cement',31,.968),mat(0x595f53,'cement',22,.943)];
  for(let i=0;i<3;i++){
    const y=range(166,j=>2.5+Math.sin(j*.19+i*3.764)*1.94+Math.sin(j*.61+i*2.563)*.71+(3.1-i)*(1.83+.73*Math.cos(.03*j))+.16+rng()*.87);
    k.grid(mountains[i],165,3,(u,v,j)=>{
      const a=mix(-.335,Math.PI+.376,u);
      const r=150-i*9+(v-.5)*15+Math.sin(j*.086)*7;
      const offset=mix(-5.183,y[j],v);
      return {p:[21+Math.sin(a)*r,offset,Math.cos(a)*r],u:u*420,v:v*18};
    });
  }
  for(let j=0;j<23;j++){
    const z=j*11.441-125;
    const h=2.27+rng()*4.21,w=8.42+rng()*2.77;
    k.box(j%3?cladding:pearl,134.29,ground+.5*h,z,14.222,h,w);
    k.box(glass,127.128,ground+h-1.141,z,.153,1.197,w-.351);
    k.box(steel,134.15,ground+h+.137,z,14.827,.299,w+.364);
    if(j%2===0){
      k.box(iron,132.761,ground+h+.954,z,2.926,1.419,3.095);
      k.rod(steel,[132,ground+h,z],[132,ground+h+2.709,z],.031,5);
    }
  }
  for(const d of sides){
    for(const x of seq(41,89,12)){
      const z=d*(78.423+rng()*7),h=7.079+rng()*5.429;
      k.box(pavement,x,ground+h*.5,z,11.871,h,19.44);
      for(const y of [3.56,h-1.671])k.box(glass,x,ground+y,z-d*9.795,11.321,1.923,.223);
      k.box(white,x,ground+h+.225,z,12.214,.451,21.441);
    }
  }
  k.build('Far range · coastal ridges and hangars',s.parent);
  const l=e.kit();
  l.rod(steel,[0,ground,0],[0,ground+16.93,0],.137,10,false,.063);
  l.rod(iron,[0,ground+16.81,-1.971],[0,ground+16.81,1.971],.072,8);
  for(const z of [-1.482,-.468,.468,1.482]){
    l.box(iron,0,ground+17.033,z,.394,1.081,.905,.066);
    l.box(light(0xfff2d8,1.572),-.212,ground+17.041,z,.043,.914,.828);
    l.box(steel,-.101,ground+17.596,z,.628,.062,.942);
  }
  l.ellipsoid(light(0xff5837,1.723),0,ground+18.371,0,.073,.178,.073,7);
  l.build('Apron lighting towers',s.parent,[[44,0,-42],[58,0,6.512],[52.09,0,63.76],[91,0,-66.85],[81,0,77.932]]);
}
function smallWheel(k,x,y,z,r){
  k.rod(rubber,[x-.146,y,z],[x+.146,y,z],r,13);
  for(const d of sides){
    k.rod(steel,[x+.146*d,y,z],[x+.16*d,y,z],r*.612,12);
    k.rod(black,[x+.159*d,y,z],[x+.17*d,y,z],r*.264,10);
  }
}
function tug(k){
  k.box(frame,0,.381,0,1.438,.268,2.76,.062);
  k.box(pearl,0,.709,0,1.534,.556,2.774,.114);
  k.box(service,0,.75,.309,1.556,.222,2.16,.037);
  k.box(glass,0,1.447,.303,1.455,1.073,1.379,.081);
  k.box(white,0,2,.314,1.537,.119,1.476,.051);
  k.rod(iron,[0,2.037,.741],[0,2.113,.741],.086,10);
  k.rod(edgeLamp,[0,2.111,.741],[0,2.265,.741],.056,9);
  k.box(black,0,.662,1.391,1.146,.213,.038);
  k.box(gear,0,.768,-.882,1.437,.641,.746,.044);
  k.box(steel,0,.941,-.841,1.473,.171,.923,.017);
  k.shade(0,.018,0,3.388,4.935,.812);
  for(const d of sides){
    for(const z of [-.375,.987])k.box(pearl,d*.714,1.432,z,.073,1.123,.079);
    for(const z of [-.918,.814])smallWheel(k,d*.713,.335,z,.339);
    k.box(light(0xfff2d7,3.592),d*.481,.661,1.413,.173,.132,.027,.016);
    k.box(steel,d*.748,1.061,.32,.039,.229,1.393);
  }
}
function trolley(k,e,color){
  k.box(frame,0,.379,0,1.618,.187,2.813,.025);
  k.box(color,0,1.249,0,1.588,1.606,2.612,.077);
  k.box(iron,0,2.064,0,1.636,.072,2.637);
  for(const d of sides){
    for(const z of [-1.277,0,1.277]){
      k.box(steel,d*.81,1.254,z,.042,1.608,.041);
      if(z)smallWheel(k,d*.69,.249,z*.733,.248);
    }
    k.box(steel,0,1.371,1.318*d,1.629,.062,.038);
    k.local(d*.809,1.508,.656,d*HALF,b=>b.face(e.art.get('airline'),0,0,.012,1.108,.16));
  }
  k.rod(iron,[0,.314,1.316],[0,.371,2.21],.047,7);
  k.shade(0,.016,0,3.473,4.761,.886);
}
function serviceFleet(e,s){
  const k=e.kit();
  tug(k);
  for(let j=0;j<3;j++)k.local(0,0,-(j+1)*3.483,0,b=>trolley(b,e,j===1?cladding:pearl));
  k.build('Baggage carts at stand',s.parent,[[46.427,ground,2.91,.742],[52.187,ground,-39.42,2.468],[50.175,ground,19.376,2.526]]);
  const moving=e.kit();
  tug(moving);
  for(let j=0;j<2;j++)moving.local(0,0,-(j+1)*3.483,0,b=>trolley(b,e,j===0?cladding:pearl));
  const g=moving.build('Baggage tug · service road',s.parent);
  g.position.set(38.54,ground,0);
  s.motion.push(t=>{
    const travel=(((t-141.673)%82)+82)%82;
    g.position.z=(travel>41?82-travel:travel)*3.537-72;
    g.rotation.y=travel>41?Math.PI:0;
    g.position.x=travel>41?35.954:38.54;
    g.visible=Math.abs(g.position.z)<65;
  });
  const loader=e.kit();
  loader.box(service,0,.58,0,1.591,.491,5.162,.104);
  loader.local(0,1.727,0,0,b=>{
    b.box(gear,0,0,0,1.486,.293,6.081,.038);
    for(const f of sides){
      b.box(steel,.754*f,0,0,.082,.482,6.112);
      b.rod(safety,[.743*f,.916,-3.017],[.743*f,.916,3.046],.02,7);
      for(const z of seq(-2.96,3.044,.991))b.rod(safety,[.743*f,.206,z],[.743*f,.919,z],.022,6);
    }
    for(const z of seq(-2.95,3.018,.319))b.box(iron,0,.154,z,1.391,.022,.064);
  },.364);
  for(const f of sides){
    for(const d of sides)smallWheel(loader,.736*f,.331,d*1.821,.331);
    loader.rod(steel,[f*.561,.794,-1.412],[f*.561,2.427,-2.093],.081,7);
  }
  loader.shade(0,.02,0,3.273,8.817,.773);
  loader.build('Belt loaders',s.parent,[[52.318,ground,-14.526,.113],[55.665,ground,34.061,.178]]);
  const road=e.kit();
  road.box(black,0,.38,0,1.676,.667,.199,.037);
  road.face(e.art.get('runway'),0,.396,.105,1.543,.656);
  for(const f of sides)road.rod(iron,[.689*f,0,0],[.689*f,.194,0],.06,8);
  road.build('Stand marker',s.parent,[[40.92,ground,-11.761,-1.286],[42.161,ground,-5.171,-1.4]]);
}
