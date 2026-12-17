import {TAU,HALF,sides,seq,range,mix} from './math.js';
import {mat,light,steel,iron,chrome,concrete,rubber,black,brass,white} from './materials.js';
import {portal} from './infrastructure.js';
import {STOPS} from './timetable.js';
import {hanging,platformFloor,lightbox} from './station.js';
import {bench,bin,kiosk,equipment,steps,publicClock,cup} from './furniture.js';

const patina=mat(0x326459,'satin',1.38,.486,.46);
const cast=mat(0x26453e,'enamel',.78,.366,.45);
const copper=mat(0xe9a36a,'satin',.86,.354,.78);
const aged=mat(0xc8915d,'satin',.81,.43,.68);
const arch=mat(0xe3d6b9,'cement',1.479,.56,.01);
const mullion=mat(0x806454,'cement',1.48,.57);
const brick=mat(0xe2ebed,'brick',1.674,.763);
const header=mat(0xebe6dd,'brick',[1.62,1.61],.762);
const deep=mat(0x275d50,'porcelain',1.03,.243,.093);
const relief=mat(0x904227,'porcelain',.864,.282,.056);
const almond=mat(0xffedcc,'porcelain',1.176,.298,.113);
const stone=mat(0xd5bda4,'stone',[1.728,1.728],.322,.054);
const marble=mat(0x564940,'stone',1.728,.271,.042);
const opal=light(0xffdfac,3.7);
const lamp=light(0xffd28f,3.27);
const center=3.62,half=5.81,spring=3.788,rise=2.414;
const ceiling=x=>spring+rise*Math.sqrt(Math.max(0,1-((x-center)/half)**2));
const bays=seq(-32,32,8);
const supports=seq(-36,36,8);
const pierX=5.161;

// All along the station the raised barrel is one continuous brick surface.
// Deep riveted ribs meet a sequence of real cast posts and diagonal brackets.
function vault(e,s){
  const k=e.kit(),parent=s.parent;
  function profile(u,offset=0){
    const a=(u-.5)*Math.PI;
    return [center+(half-offset)*Math.sin(a),spring+(rise-offset)*Math.cos(a)];
  }
  k.grid(brick,68,1,(u,v)=>({p:[...profile(u),mix(-40,40,v)],u:u*13.35,v:v*80,ao:.625+.375*Math.sin(Math.PI*u)}));
  for(const u of [.059,.279,.467,.533,.721,.941]){
    const [x,y]=profile(u,.057);
    k.rod(cast,[x,y,-40],[x,y,40],.053,9,false);
    k.rod(copper,[x,y-.031,-40],[x,y-.031,40],.026,8,false);
  }
  for(const x of [-2.13,9.37]){
    k.box(cast,x,spring-.023,0,.281,.28,80);
    k.box(arch,x,spring-.145,0,.39,.059,80);
    k.box(copper,x,spring-.186,0,.312,.037,80);
    k.box(patina,x,spring+.104,0,.334,.116,80);
  }
  for(const j of [0,1,2]){
    const x=-1.763+j*.107;
    k.rod(j===2?aged:cast,[x,3.315,-40],[x,3.315,40],.042,10,false);
  }
  k.build('Old Market · ochre brick barrel',parent);
  const beam=e.kit();
  const rail=(m,d,w)=>beam.grid(m,54,1,(u,v)=>({p:[...profile(u,d),w*(v-.5)],u:u*13.28,v:v*w}));
  const edge=(m,d1,d2,z)=>beam.grid(m,54,1,(u,v)=>({p:[...profile(u,mix(d1,d2,v)),z],u:u*13.28,v:v*.24}));
  rail(cast,.064,.321);rail(patina,.289,.328);rail(cast,.335,.239);
  for(const f of sides){
    edge(cast,0,.069,.16*f);edge(cast,.061,.283,.057*f);
    edge(patina,.258,.295,.164*f);edge(copper,.295,.332,.119*f);
  }
  for(const u of seq(.03,.98,.035)){
    const [x,y]=profile(u,.183);
    beam.rod(aged,[x,y,-.071],[x,y,.071],.025,6,true);
  }
  for(const f of sides){
    const x=center+f*(half-.131);
    beam.box(mullion,x,2.032,0,.281,3.305,.714);
    beam.box(arch,x,3.468,0,.423,.274,.804,.028);
    beam.box(patina,x,3.265,0,.453,.133,.738,.024);
    beam.box(arch,x,3.14,0,.398,.164,.68,.026);
    beam.box(cast,x,1.651,0,.363,2.881,.598);
    beam.box(arch,x,.253,0,.461,.506,.754,.021);
    beam.box(aged,x,.538,0,.407,.064,.687,.011);
    for(const j of [-1,0,1]){
      const a=x-f*.192;
      beam.rod(patina,[a,.56,j*.146],[a,3.086,j*.146],.042,8,false);
    }
    beam.face(e.art.get('roundel1908'),x,3.466,.409,.229,.229,.113);
  }
  beam.build('Riveted trusses and abutments',parent,supports.map(z=>[0,0,z]));
  for(const z of [-40,40])portal(e,parent,z,ceiling(center),cast);
}
function ironwork(e,s){
  const k=e.kit(),x=pierX;
  const top=ceiling(x)-.297;
  k.lathe(cast,x,0,0,[[0,.338],[.053,.352],[.094,.347],[.152,.301],[.467,.285],[.583,.229],[.628,.187],[3.122,.167],[3.169,.202],[3.275,.215],[3.454,.279],[3.581,.293],[3.616,.218],[top,.193]],28);
  for(const [y,r] of [[.063,.358],[.466,.297],[.603,.235],[.646,.211],[3.147,.203],[3.291,.224],[3.555,.293],[3.604,.294],[4.744,.228],[top-.21,.219]]){
    k.lathe(y===3.291?patina:aged,x,0,0,[[y-.022,r-.016],[y-.015,r],[y+.021,r],[y+.038,r-.014]],24);
  }
  for(let i=0;i<12;i++){
    const a=i*TAU/12,dx=Math.cos(a),dz=Math.sin(a);
    k.rod(patina,[x+.182*dx,.661,.182*dz],[x+.164*dx,3.112,.164*dz],.021,7,false);
    k.ellipsoid(aged,x+.262*dx,3.439,.262*dz,.031,.084,.031,6);
    k.rod(iron,[x+.31*dx,.083,.31*dz],[x+.31*dx,.117,.31*dz],.019,6);
  }
  k.box(cast,x,top-.22,0,.584,.411,.414,.022);
  k.box(aged,x,3.687,0,.512,.123,.463,.026);
  for(const f of sides) {
    const end=x+f*2.597,h=ceiling(end)-.356;
    const curve=[[x+.081*f,3.553,0],[x+.318*f,4.17,0],[x+.874*f,4.771,0],[x+1.645*f,h-.168,0],[end,h,0]];
    k.tube(cast,curve,.091,22,9);
    for(const d of sides)k.tube(aged,curve.map(([a,b])=>[a,b,.093*d]),.015,17,6);
    for(const j of [0,1,2,3]){
      const xx=x+f*(.464+.439*j);
      k.rod(patina,[xx,4.347+.325*j+(f===1?-.087*j:.032*j),0],[xx,ceiling(xx)-.297,0],.029,7,false);
    }
    k.tube(cast,[[x,3.425,.102*f],[x,3.914,.367*f],[x,4.179,.81*f],[x,4.416,1.498*f]],.052,14,8);
    k.rod(aged,[x,4.401,1.46*f],[x,5.928,1.46*f],.024,7);
    k.local(x,0,0,f>0?0:Math.PI,b=>{
      b.rod(copper,[0,3.424,.244],[0,3.424,.294],.118,16);
      b.face(e.art.get('roundel1908'),0,3.424,.298,.213,.213,.106);
    });
  }
  k.shade(x,.009,0,2.97,2.97,.704);k.shade(x,.011,0,1.206,1.206,.941);
  k.build('Fluted columns · leaf capitals',s.parent,supports.map(z=>[0,0,z]));
  for(const z of supports){
    s.blocks.push({x,z,r:.342},{x:9.18,z,halfX:.19,halfZ:.405});
  }
  for(const z of bays)for(const d of sides)s.blocks.push({x:9.253,z:z+d*3.23,halfX:.188,halfZ:.197});
  const b=e.kit();
  b.box(cast,x,4.462,0,.19,.141,80);
  b.box(copper,x,4.388,0,.203,.032,80);
  b.box(patina,x,4.564,0,.264,.092,80);
  b.build('Longitudinal girders',s.parent);
}
// Each glazed bay is recessed behind an elliptical row of voussoirs. Two
// full bays are open into the historic stairs on the east wall.
function arcade(e,s){
  const shell=e.kit(),halfWidth=3.045;
  for(const f of sides) {
    const x=f<0?-2.19:9.43;
    for(const [i,z] of [-38,...bays,38].entries()) {
      const exit=f>0&&Math.abs(z)===16;
      const w=Math.abs(z)===38?4:8;
      shell.local(x,0,z,-HALF*f,b=>{
        if(!exit){
          b.box(header,0,2.109,-.106,w,3.787,.187);
          b.box(almond,0,1.571,.01,w,2.678,.036);
          const bands=[[-1.34,-.021,concrete],[-.021,.154,mullion],[.154,.379,deep],[.379,.448,relief],[.448,.513,deep],[.513,.567,almond],[.567,.714,deep],[.714,.759,relief],[.759,.831,deep]];
          for(const [a,h,m] of bands)b.quad(m,[-w/2,h,.056],[w/2,h,.056],[w/2,a,.056],[-w/2,a,.056]);
          b.box(cast,0,.104,.057,w,.201,.114);
          b.box(aged,0,.848,.061,w,.036,.058);
          b.box(aged,0,.181,.067,w,.021,.064);
          for(const g of sides){
            const x=g*(w/2-.79);
            b.box(header,x,2.12,.054,1.571,3.142,.044);
            b.box(deep,x,1.134,.092,1.571,.583,.054);
            for(const y of [1.404,2.744])b.box(arch,x,y,.118,1.568,.115,.133);
          }
        }else{
          for(const g of sides)b.box(header,g*3.511,1.938,-.033,.979,3.88,.178);
          b.grid(header,48,1,(u,v)=>{
            const t=(u-.5)*Math.PI,x=halfWidth*Math.sin(t);
            const y=mix(2.124+1.29*Math.cos(t),spring+.042,v);
            return {p:[x,y,.062],u:x,v:-y};
          });
        }
        if(w===4){
          b.box(deep,0,1.808,.109,1.631,.512,.116);
          b.face(e.art.get('tileName'),0,1.814,.174,1.52,.383);
        }
      });
    }
  }
  shell.build('Market arcades · ceramic dado',s.parent);
  const frame=e.kit();
  const point=(u,d)=>[(halfWidth+d)*Math.sin((u-.5)*Math.PI),2.124+(1.29+d)*Math.cos((u-.5)*Math.PI)];
  for(const f of sides){
    const a=(halfWidth+.185)*f;
    frame.box(arch,a,1.071,.166,.365,2.142,.282);
    frame.box(mullion,a,.267,.187,.43,.534,.356,.015);
    frame.box(aged,a,.565,.186,.43,.051,.349,.01);
    frame.box(patina,a,1.318,.28,.259,1.428,.1,.02);
    for(const g of sides)frame.rod(aged,[a+g*.138,.578,.335],[a+g*.138,2.042,.335],.013,7);
    frame.box(arch,a,2.086,.21,.574,.191,.43,.026);
    frame.box(aged,a,2.144,.201,.612,.043,.493,.016);
  }
  frame.grid(mullion,48,1,(u,v)=>({p:[...point(u,mix(-.01,.388,v)),.14],u:u*7,v:v*.368}));
  frame.grid(arch,48,1,(u,v)=>({p:[...point(u,0),v*.344],u:u*7,v:v*.341}));
  for(let i=0;i<27;i++) {
    const a=(i+.024)/27,b=(i+.976)/27;
    const key=i===13,d=key?.403:.316;
    const m=key?aged:i%2?arch:mat(0xc7ae89,'cement',1.3,.61);
    frame.grid(m,3,1,(u,v)=>({p:[...point(mix(a,b,u),mix(.021,key?.432:.309,v)),d],u:u*.32,v:v*.31,ao:.84+.16*Math.sin(u*Math.PI)}));
    for(const end of [a,b])frame.grid(mullion,1,1,(u,v)=>({p:[...point(end,mix(.021,.309,u)),mix(.14,d,v)],u:u*.32,v:v*.175}));
  }
  for(const [offset,r,depth,m] of [[.014,.028,.325,aged],[.35,.045,.266,cast],[.373,.014,.311,copper]]) {
    frame.tube(m,range(21,n=>[...point(n/20,offset),depth]),r,38,7);
  }
  frame.face(e.art.get('roundel1908'),0,3.627,.409,.247,.247,.123);
  const rows=[];
  for(const z of bays)rows.push([-2.19,0,z,HALF],[9.43,0,z,-HALF]);
  frame.build('Carved arches · commemorative keystones',s.parent,rows);
  const detail=e.kit();
  // Recessed frames with proud brass beads and a dark tile reveal.
  for(const [i,z] of bays.entries()){
    for(const f of sides){
      const x=f<0?-2.19:9.43;
      if(f>0&&Math.abs(z)===16)continue;
      detail.local(x,0,z,-HALF*f,b=>{
        const mural=f<0?(z===-8||z===24):z===0;
        const name=f<0&&i%2===0;
        if(name||mural){
          const w=mural?4.393:3.484,h=mural?1.648:.893;
          b.panel(cast,0,1.807,.111,w+.178,h+.158,.087,.052);
          b.face(e.art.get(mural?'faience':'tileName'),0,1.807,.158,w,h,.004);
          b.trim(copper,0,1.807,.162,w+.044,h+.043,.026,.024,.013,4);
        }else{
          const showMap=f>0&&[24,-24].includes(z);
          const title=showMap?'map':f>0&&z===8?'omHistory':'poster'+[7,2,4,6,0,1,3,5,7][i];
          const w=title==='omHistory'?1.261:1.096;
          const h=title==='omHistory'?1.552:1.705;
          b.panel(cast,0,1.752,.136,w+.122,h+.122,.154,.065);
          b.face(e.art.get(title),0,1.752,.221,w,h,.016);
          b.trim(aged,0,1.752,.225,w+.031,h+.027,.028,.024);
          if(showMap||title==='omHistory')s.items.push({x:9.12,z:s.z+z,action:showMap?'map':'heritage'});
          for(const d of sides) {
            const x=d*1.728;
            b.panel(deep,x,1.812,.044,1.391,1.689,.058,.055);
            b.trim(aged,x,1.812,.077,1.352,1.65,.04,.023,.014);
            b.panel(almond,x,1.812,.084,1.163,1.472,.039,.033);
            b.local(x,1.814,.116,0,v=>v.box(relief,0,0,0,.702,.702,.021),0,TAU/8);
            b.face(e.art.get('roundel1908'),x,1.813,.143,.582,.582,.291);
          }
        }
      });
    }
  }
  detail.build('Riverside faience · antique panels',s.parent);
}

function pavement(e,s){
  platformFloor(e,s.parent,stone);
  const k=e.kit();
  for(const x of [3.43,7.32]){
    k.floor(marble,x,.003,0,.243,80);
    for(const d of sides)k.floor(aged,x+d*.154,.004,0,.024,80);
  }
  k.floor(marble,8.933,.004,0,.54,80);
  k.build('Marble borders',s.parent);
  const pieces=e.kit();
  for(const x of [3.43,7.32])pieces.local(x,.006,0,TAU/8,b=>{
    b.floor(aged,0,.001,0,.181,.181);
    b.floor(deep,0,.002,0,.127,.127);
  });
  pieces.build('Geometric inlay',s.parent,seq(-39.62,39.62,.864).map(z=>[0,0,z]));
}
function pendants(e,s){
  const cap=e.kit();
  // Inverted fluted bowl with a brass crown and opaque upper cup.
  cap.rod(cast,[0,.281,0],[0,2.617,0],.018,9,false);
  cap.rod(aged,[0,.241,0],[0,.534,0],.042,10);
  cap.lathe(aged,0,0,0,[[.065,.292],[.12,.295],[.123,.246],[.188,.198],[.24,.103],[.271,.092],[.298,.064],[.31,.015]],20);
  cap.lathe(opal,0,0,0,[[-.218,.029],[-.196,.088],[-.161,.16],[-.094,.221],[-.024,.257],[.057,.274],[.093,.263]],24);
  cap.lathe(copper,0,0,0,[[-.249,.024],[-.205,.087],[-.171,.104]],15);
  for(let i=0;i<6;i++){
    const a=TAU*i/6,x=Math.sin(a),z=Math.cos(a);
    cap.rod(aged,[.224*x,.181,.224*z],[.022*x,.552,.022*z],.007,6,false);
  }
  cap.glow(0,0,0,1.332,1.05,.443);
  const lamps=[];
  for(const z of seq(-38,38,4)){
    lamps.push([3.012,3.684,z],[7.096,3.354,z]);
  }
  cap.build('Opaline pendants',s.parent,lamps);
  const q=e.kit();
  q.box(cast,0,2.276,0,.181,.294,.064,.018);
  q.tube(aged,[[0,2.18,.016],[0,2.193,.171],[0,2.261,.264],[0,2.365,.264]],.027,10,7);
  q.rod(aged,[0,2.354,.26],[0,2.39,.26],.103,10);
  q.lathe(lamp,0,0,.26,[[2.39,.094],[2.518,.126],[2.744,.089],[2.765,.015]],14);
  q.lathe(aged,0,0,.26,[[2.732,.122],[2.785,.128],[2.816,.061],[2.861,.019]],12);
  q.glow(0,2.58,.291,.886,1.207,.64);
  const pairs=[];
  for(const z of supports) {
    pairs.push([-1.808,0,z,HALF],[9.049,0,z,-HALF]);
  }
  q.build('Bronze lanterns',s.parent,pairs);
}
function fittings(e,s){
  for(const z of [-32,-8,8,24])hanging(e,s.parent,4.96,2.857,z,3.136,.65,'station1',ceiling,aged);
  for(const z of [-24,0,32])hanging(e,s.parent,4.85,2.872,z,2.58,.657,'board1',ceiling,aged);
  for(const z of [-16,16]){
    hanging(e,s.parent,7.665,2.691,z,2.723,.524,'omExit',ceiling,copper);
    steps(e,s,z,true);
  }
  for(const z of [-29.86,-5.767,5.649,26.11,33.842]){
    bench(e,s,8.207,z,-HALF,5,'old');
    bin(e,s,8.227,z+1.971);
  }
  for(const z of [-21.87,10.061,21.94])kiosk(e,s,8.873,z);
  for(const z of [-10.056,29.625])equipment(e,s,z);
  for(const z of [-13.55,18.79])publicClock(e,s,5.177,2.86,z,true);
  const k=e.kit();
  k.local(7.623,.009,25.064,.317,b=>b.floor(e.art.get('paper'),0,0,0,.311,.429));
  cup(k,7.89,0,6.518);
  cup(k,8.078,0,-28.26);
  k.build('Saturday edition',s.parent);
}

export function market(e,world){
  const stop=STOPS[1],parent=e.group(stop.name);parent.position.z=stop.z;
  const s={...stop,parent,blocks:[],seats:[],items:[],stairs:[],clocks:[]};
  pavement(e,s);
  vault(e,s);
  arcade(e,s);
  ironwork(e,s);
  pendants(e,s);
  fittings(e,s);
  world.stations.push(s);
  return s;
}
