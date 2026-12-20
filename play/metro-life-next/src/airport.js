import {TAU,HALF,sides,seq,range,mix,clamp,smooth} from './math.js';
import {mat,light,steel,iron,black,chrome,white,brass,concrete,glass,rubber,blue,navy,safety} from './materials.js';
import {portal} from './infrastructure.js';
import {STOPS} from './timetable.js';
import {hanging,platformFloor,lightbox} from './station.js';
import {bench,bin,kiosk,equipment,publicClock} from './furniture.js';
import {escalators} from './escalator.js';
import {terminal} from './terminal.js';
import {flow,PLAN} from './flow.js';
import {concourse} from './concourse.js';
import {kettle} from './kettle.js';
import {airside} from './airside.js';
import {atmosphere} from './daylight.js';

const frame=mat(0x52606a,'satin',1.081,.327,.61);
const satin=mat(0xc6cbd0,'satin',2.47,.294,.71);
const enamel=mat(0xf1f1eb,'enamel',1.361,.397,.257);
const vent=mat(0x666465,'slats',1,.377,.47);
const bronze=mat(0xd1a774,'satin',.851,.373,.61);
const cladding=mat(0xffecda,'oak',[3.34,5.918],.536,.039);
const stone=mat(0xdedbd9,'stone',2.7,.268,.067);
const cove=light(0xffedc7,2.34);
const curtain=mat(0x7e99b3,24,1,.063,.034,0,'glass');
const darkGlass=mat(0x244461,24,1,.117,.11,0,'glass');
const inset=mat(0x716b64,'stone',2.7,.279,.16);
const Xwall=32.25;
export const canopyAt=x=>7.522+(x-9.41)*.116;
const railTop=4.776;
const railSupports=seq(-36,36,8);

function railHall(e,s){
  const p=s.parent;
  platformFloor(e,p,stone,Xwall);
  const k=e.kit();
  k.box(concrete,20.71,-1.35,0,23.15,2.675,80);
  k.box(iron,20.81,-.203,0,23.17,.262,79.96);
  k.box(concrete,-2.294,1.818,0,.201,6.372,80);
  k.box(frame,-2.127,.177,0,.194,.444,80);
  k.box(navy,-2.155,.616,0,.092,.469,80);
  k.box(enamel,-2.152,1.816,0,.094,1.938,80);
  k.box(frame,-2.136,2.862,0,.134,.178,80);
  k.box(cladding,-2.158,3.862,0,.09,1.85,80);
  for(const h of [.412,.81,2.727,3.191])k.box(satin,-2.077,h,0,.063,.037,80);
  k.box(cove,-2.029,2.927,0,.073,.029,80);
  k.box(frame,3.615,railTop+.121,0,11.678,.242,80);
  k.box(vent,3.599,railTop-.008,0,11.617,.037,80);
  for(const x of [-1.322,1.326,4.411,5.115,8.731]){
    k.box(frame,x,railTop-.083,0,.082,.104,80);
    k.box(satin,x,railTop-.14,0,.118,.022,80);
  }
  for(const x of [2.67,6.895]){
    k.box(frame,x,4.543,0,.431,.262,80);
    for(const f of sides)k.box(satin,x+.208*f,4.419,0,.025,.047,80);
  }
  k.box(satin,9.321,4.731,0,.434,.645,80);
  k.box(cladding,9.405,6.313,0,.217,2.716,80);
  k.box(cove,9.519,5.149,0,.044,.055,80);
  for(const z of [-40,40])portal(e,p,z,5.154,navy);
  k.build('Terminal station · anodised fins',p);
  const row=e.kit();
  for(let i=0;i<24;i++){
    const z=i/3-4;
    row.box(cladding,-2.071,3.871,z,.107,1.713,.274);
    if(i%6===0)row.box(frame,-2.094,1.807,z,.018,1.981,.018);
  }
  row.box(satin,3.377,4.63,0,10.941,.216,.216,.022);
  for(const d of [-2,0,2,-4])for(const x of [2.67,6.895]){
    row.box(cove,x,4.389,d,.338,.05,1.726,.011);
  }
  row.build('Rail colonnade · concealed troughs',p,railSupports.map(z=>[0,0,z]));
  // Offset supports from the six door centrelines to keep a clear view
  // of the hall, flight monitors and suspended signs while alighting.
  const column=e.kit(),x=7.357;
  const positions=[-38.11,-29.117,-22.87,-16.17,-8.189,.007,8.342,15.944,24.081,31.882,38.137];
  column.lathe(satin,x,0,0,[[.015,.326],[.146,.334],[.23,.253],[3.817,.238],[4.001,.285],[4.536,.506],[4.618,.523]],26);
  column.box(satin,x,4.668,0,1.571,.184,.526,.042);
  for(const y of [.143,.238,3.483,3.817])column.lathe(bronze,x,0,0,[[y,.266],[y+.055,.266]],24);
  column.shade(x,.009,0,2.1,2.1,.656);
  column.build('Rail colonnade · support',p,positions.map(z=>[0,0,z]));
  for(const z of positions)s.blocks.push({x,z,r:.327});

  for(const [j,z] of seq(-36,36,6).entries()){
    const id=j%3===1?'station2':j%5===0?'poster5':j%3===2?'poster3':'poster0';
    const wide=id==='station2';
    lightbox(e,p,id,-1.986,1.785,z,HALF,wide?3.395:1.046,wide?.704:1.65);
  }
  for(const z of [-32,-8,8,24])hanging(e,p,4.502,3.181,z,3.504,.724,'station2',()=>railTop,frame);
  for(const z of [-24,0,32])hanging(e,p,4.183,3.154,z,2.761,.692,'board2',()=>railTop,frame);
  publicClock(e,s,6.025,3.357,16.41);
  for(const z of [-31,-15.534,1.46,17.407,32.411])bench(e,s,8.176,z,-HALF,4,'airport');
  for(const z of [-33.04,-17.711,3.381,19.454,34.525])bin(e,s,8.15,z);
  for(const z of [-12.9,-5.917,9.006,28.811]){   // (-21.8 moved clear of the arrivals exit)
    const b=e.kit();
    b.box(frame,0,1.21,0,.374,2.42,1.539,.038);
    b.box(satin,0,.13,0,.477,.26,1.636,.016);
    b.shade(0,.01,0,1.12,2.134,.655);
    b.build('Freestanding map case',p).position.set(8.961,0,z);
    s.blocks.push({x:8.961,z,halfX:.23,halfZ:.832});
    lightbox(e,p,'map',8.7,1.349,z,-HALF,1.215,1.875);
    lightbox(e,p,'poster5',9.215,1.346,z,HALF,1.184,1.866);
    s.items.push({x:8.685,z:s.z+z,action:'map'});
  }
  for(const z of [-27.6,7.314,30.344]){        // (-20 moved clear of the arrivals exit)
    kiosk(e,s,8.907,z);
  }
  for(const z of [-10.05,22.33]){
    equipment(e,s,z);s.blocks.push({x:9.344,z,halfX:.143,halfZ:.311});
    const b=e.kit();
    b.box(frame,9.42,1.464,z,.121,2.928,.597,.028);
    b.box(satin,9.421,.062,z,.27,.121,.765,.022);
    b.build('Intercom post',p);
  }
  for(const z of [-28,-13,12,27]){
    const group=e.group('To the terminal',p);
    hanging(e,group,0,3.119,0,3.355,.734,['airport','back'],()=>4.536,frame);
    group.rotation.y=-HALF;group.position.set(8.971,0,z);
  }
}

function lounge(e,s){
  const p=s.parent,base=e.kit();
  const angle=Math.atan(.116),long=Xwall-9.41;
  const xm=(9.41+Xwall)/2;
  base.local(xm,canopyAt(xm),0,0,k=>{
    k.box(frame,0,.108,0,long+.74,.216,80.36);
    k.box(cladding,0,-.012,0,long+.561,.025,80.11);
    for(const x of [-9.64,-.22,8.121]){
      k.box(vent,x,-.103,0,.53,.219,80);
      for(const f of sides)k.box(cove,x+.268*f,-.116,0,.028,.011,80);
    }
    for(const z of seq(-40,40,4)){
      k.box(bronze,0,-.155,z,long+.381,.045,.061);
    }
  },0,angle);
  // Separate dimensional maple baffles. Their gaps catch the low sun.
  const slat=e.kit();
  slat.box(cladding,0,-.076,0,.096,.14,79.992);
  const baffles=[];
  for(const x of seq(9.61,32.213,.128)) {
    if([xm-9.64,xm-.22,xm+8.121].some(a=>Math.abs(a-x)<.338))continue;
    baffles.push([x,canopyAt(x),0]);
  }
  slat.build('Maple soffit baffles',p,baffles);
  const grid=e.kit(),bays=seq(-38.4,38.4,3.2),top=canopyAt(Xwall);
  // rails along the curtain wall; below the door head they stop either side of the jet bridge doorway
  const BZ=PLAN.bridge.z,gap=[BZ-1.24,BZ+1.24];
  const run=(m,x,y,w,h,d)=>{
    if(y>3.45)return base.box(m,x,y,0,w,h,d);
    for(const [a,b] of [[-d/2,gap[0]],[gap[1],d/2]])base.box(m,x,y,(a+b)/2,w,h,b-a);
  };
  for(const y of [.178,2.491,5.034,7.534,top-.122]){
    run(frame,Xwall-.01,y,.143,.098,80);
    run(satin,Xwall-.091,y,.028,.026,80);
  }
  run(frame,Xwall-.013,.121,.306,.239,80);
  run(steel,Xwall-.021,.261,.331,.051,80);
  base.box(iron,Xwall-.153,top-.068,0,.371,.247,80);
  for(const y of [1.076,1.155])run(white,Xwall-.05,y,.019,.019,80);
  grid.box(frame,Xwall-.035,top/2,-1.6,.245,top,.084);
  grid.box(iron,Xwall-.177,top/2,-1.6,.056,top,.111);
  grid.box(satin,Xwall-.203,top/2,-1.6,.01,top,.03);
  grid.local(Xwall,top/2,0,-HALF,q=>q.face(curtain,0,0,0,3.2,top));
  for(let j=0;j<10;j++)grid.box(white,Xwall-.034,1.111,-1.44+j*.32,.013,.043,.074);
  for(const y of [2.491,5.034,7.534]){
    grid.box(steel,Xwall-.174,y,-1.6,.077,.193,.19,.011);
    for(const d of sides)grid.rod(iron,[Xwall-.208,y+.057*d,-1.6],[Xwall-.222,y+.057*d,-1.6],.015,6);
  }
  const door=-22.4;                       // the bay the jet bridge comes through: glass only above the door head
  grid.build('Airfield curtain wall',p,bays.filter(z=>Math.abs(z-door)>.1).map(z=>[0,0,z]));
  const open=e.kit();
  open.box(frame,Xwall-.035,top/2,door-1.6,.245,top,.084);
  open.box(iron,Xwall-.177,top/2,door-1.6,.056,top,.111);
  open.local(Xwall,(top+3.42)/2,door,-HALF,q=>q.face(curtain,0,0,0,3.2,top-3.42));
  open.build('Airfield curtain wall · bridge bay',p);
  for(const f of sides){
    const z=39.89*f;
    base.local(21,0,z,f>0?Math.PI:0,b=>{
      b.box(enamel,0,1.951,-.006,23.241,3.899,.183);
      b.box(satin,0,.173,.092,23.19,.352,.101);
      b.box(cladding,0,3.849,.098,23.197,.491,.2);
      for(const xx of [-8,-4,0,4,8]){
        b.box(frame,xx,1.665,.117,3.771,3.322,.176);
        for(const side of sides){
          b.face(darkGlass,xx+side*.881,1.704,.221,1.668,3.077);
          b.box(rubber,xx+side*.866,1.061,.236,1.687,.083,.023);
          b.box(bronze,xx+side*.134,1.218,.323,.053,.493,.055,.012);
        }
        b.face(cove,xx,3.593,.209,2.75,.035);
      }
      b.face(e.art.get(f<0?'checkin':'back'),0,3.86,.208,2.372,.399);
    });
    base.grid(curtain,1,1,(u,v)=>{
      const x=mix(9.38,Xwall,u);
      return {p:[x,mix(4,canopyAt(x),v),z],u:u*22.8,v:v*4};
    });
    for(const x of seq(9.36,32.32,2.538)){
      base.box(frame,x,(3.935+canopyAt(x))*.5,z,.107,canopyAt(x)-3.935,.213);
    }
    for(const y of [4.186,6.85])base.box(frame,20.812,y,z,22.877,.111,.191);
  }
  for(const x of [10.148,13.284,18.935,23.348,31.696]){
    base.floor(inset,x,.004,0,.184,80);
    base.floor(bronze,x-.11,.006,0,.021,80);
    base.floor(bronze,x+.11,.006,0,.021,80);
  }
  base.build('Departure hall · steel and glass',p);
}

function treeColumns(e,s){
  const p=s.parent,k=e.kit();
  const x=21.989,h=canopyAt(x),y=4.357;
  k.lathe(satin,x,0,0,[[.022,.391],[.158,.386],[.317,.279],[3.72,.221],[y,.284],[y+.322,.3],[y+.684,.242],[h-.226,.131]],30);
  for(const [a,r] of [[.155,.384],[.31,.301],[3.746,.248],[4.341,.299],[4.654,.301]]){
    k.lathe(bronze,x,0,0,[[a-.026,r],[a+.032,r]],24);
  }
  for(const sx of sides)for(const sz of sides){
    const endX=x+sx*3.518,endY=canopyAt(endX)-.129,endZ=sz*3.727;
    const joint=[x+sx*.089,4.079,sz*.139],elbow=[x+sx*.579,4.925,sz*.669],top=[endX,endY,endZ];
    k.rod(satin,joint,elbow,.195,16,false,.167);
    k.ellipsoid(satin,...elbow,.167,.168,.167,12);
    k.rod(satin,elbow,top,.168,16,false,.107);
    k.rod(bronze,[endX,endY-.226,endZ],top,.155,14);
    k.box(steel,endX,endY-.059,endZ,.384,.157,.385,.029);
  }
  k.shade(x,.013,0,3.269,3.269,.622);k.shade(x,.017,0,1.184,1.184,.928);
  const places=[-33,-21,-9,3,15,27,38];
  k.build('Heights · splayed steel columns',p,places.map(z=>[0,0,z]));
  for(const z of places)s.blocks.push({x,z,r:.375});
}
function seating(e,s){
  // Share a single bank mesh across rows and keep the seat centres in
  // station coordinates so every individual seat remains interactive.
  const sample={z:0,pattern:[],parent:e.group('Seat pattern',s.parent),blocks:[],seats:[]};
  const count=8;
  bench(e,sample,0,0,0,count,'airport');
  const places=[];
  for(const z of [-7.271,-.38,6.431,14.321,21.734,29.132]){
    for(const side of sides){
      const centre=[26.835,0,z+side*.371,side===1?0:Math.PI];
      places.push(centre);
      for(const seat of sample.seats)s.seats.push({x:centre[0]+seat.x*side,z:s.z+centre[2],yaw:centre[3],owner:s,seat:true});
      s.blocks.push({...sample.blocks[0],x:centre[0],z:centre[2]});
    }
  }
  // Cull and simplify paired seat banks by row. A single instanced batch
  // for the entire hall made the GPU draw 96 seats from the platform.
  for(let row=0;row<places.length;row+=2){
    const z=.5*(places[row][2]+places[row+1][2]);
    for(const [i,source] of sample.pattern.entries()){
      const group=e.group(i?'Distant seats':'Seats',s.parent);
      group.position.set(26.835,0,z);
      const local=places.slice(row,row+2).map(a=>[a[0]-26.835,0,a[2]-z,a[3]]);
      for(const mesh of source.children)group.add(e.instances(mesh,local));
      e.lods.push({group,cutoff:15.75,far:!!i});
    }
  }
  s.parent.remove(sample.parent);
  for(const z of [-3.881,10.354,25.213])bin(e,s,30.682,z);
}
function signage(e,s){
  const p=s.parent;
  hanging(e,p,26.844,3.832,-10.384,2.582,1.031,'A1',canopyAt,frame);
  hanging(e,p,19.577,3.67,-19.176,3.823,.677,'checkin',canopyAt,frame);
  hanging(e,p,24.667,3.692,20.3,3.394,.78,'A1-side',canopyAt,frame);
  for(const [x,z,a] of [[12.131,-5.417,-HALF],[18.37,-7.915,.17]]){
    const k=e.kit();
    k.box(frame,0,1.656,0,2.829,2.018,.294,.061);
    for(const f of sides){
      k.box(satin,f*.871,.453,0,.192,.907,.229,.029);
      k.box(iron,f*.871,.049,0,.57,.091,.668,.026);
      k.shade(f*.871,.01,0,1.472,1.34,.773);
      k.local(0,1.693,.154*f,f===1?0:Math.PI,b=>{
        b.face(e.art.get('flights'),0,0,.008,2.648,1.668,.015);
        b.trim(black,0,0,.016,2.708,1.717,.025,.026);
        b.rod(light(0x7de8ba,.65),[1.267,-.933,0],[1.267,-.933,.006],.013,9);
      });
    }
    const group=k.build('Flight information',p);group.rotation.y=a;group.position.set(x,0,z);
    s.blocks.push({x,z,halfX:a===-HALF?.331:1.413,halfZ:a===-HALF?1.413:.314});
    s.items.push({x,z:s.z+z,action:'flights'});
  }
}
function gate(e,s){
  const p=s.parent;
  const k=e.kit();
  k.box(frame,0,.536,0,3.448,1.072,1.04,.12);
  k.box(satin,0,.642,.456,3.458,.877,.159,.069);
  k.box(bronze,0,.138,.012,3.464,.041,1.069,.011);
  k.box(enamel,0,1.111,0,3.572,.116,1.148,.04);
  k.box(cove,0,1.041,.541,3.256,.025,.018);
  k.face(e.art.get('gateSign'),0,.629,.557,1.407,.383,.037);
  for(const x of [-.972,.972]){
    k.box(black,x,1.181,-.161,.328,.03,.227,.012);
    k.box(satin,x,1.289,-.162,.081,.257,.036,.007);
    k.panel(black,x,1.481,-.128,.552,.323,.071,.027);
    k.face(e.art.get('airline'),x,1.481,-.086,.204,.029);
    k.local(x,1.483,-.171,Math.PI,b=>b.face(e.art.get('flights'),0,0,.011,.518,.293,.011));
    k.box(iron,x-.461,1.211,.308,.218,.087,.178,.022);
    k.box(black,x-.461,1.261,.308,.171,.013,.153,.005);
    k.box(light(0x51eda8,.832),x-.461,1.241,.403,.149,.012,.017);
  }
  k.shade(0,.018,0,4.891,2.327,.76);
  k.build('A1 · boarding counter',p).position.set(25.631,0,-12.953);
  s.blocks.push({x:25.631,z:-12.953,halfX:1.788,halfZ:.571});
  s.items.push({x:25.631,z:s.z-12.361,action:'gate'});
  hanging(e,p,25.692,2.405,-13.91,2.708,.718,'gate',canopyAt,frame);

  const b=e.kit();
  b.box(iron,0,2.997,0,4.241,.584,.721,.046);
  b.face(e.art.get('gateSign'),0,2.943,.377,1.781,.491);
  for(const d of sides){
    b.box(frame,d*1.963,1.415,0,.287,2.83,.624,.018);
    b.box(satin,d*1.832,1.43,.303,.051,2.776,.061);
    const c=e.kit();
    c.box(frame,0,1.321,0,1.822,2.646,.083);
    c.face(darkGlass,0,1.413,.049,1.739,2.378,.033);
    c.box(steel,0,1.075,.063,1.784,.076,.042);
    const leaf=c.build('Gate slider',p);
    leaf.position.set(29.428+d*.91,0,-14.861);
    leaf.children.forEach(q=>q.userData.moving=true);
    s.motion.push(t=>{
      const time=((t%246)+246)%246;
      const open=Math.max(smooth(162.4,164.36,time)*(1-smooth(168.16,169.811,time)),leaf.userData.boarded=mix(leaf.userData.boarded||0,flow.boarded||flow.arriving?1:0,.08));
      leaf.position.x=29.428+d*(.91+.761*open);
    });
    b.box(cove,d*.99,2.66,.223,1.307,.042,.021);
  }

  b.build('Jet bridge entrance',p).position.set(29.428,0,-14.861);
  s.blocks.push({x:29.428,z:-14.861,halfX:1.75,halfZ:.379,gate:true,open:()=>flow.boarded||flow.arriving});
  for(const d of sides)s.blocks.push({x:29.428+d*1.963,z:-14.861,halfX:.2,halfZ:.36,gate:true});
  s.items.push({x:29.429,z:s.z-14.469,action:'gate'});
  const poles=e.kit();
  for(const x of [23.28,27.732,30.642]){
    for(const z of [-13.378,-11.704,-10.04]){
      poles.lathe(satin,x,0,z,[[0,.177],[.021,.177],[.044,.136],[.056,.034],[.816,.029],[.869,.054],[.991,.054],[1.019,.033],[1.024,.001]],12);
      poles.shade(x,.017,z,.675,.675,.8);
    }
    poles.box(navy,x,.924,-11.709,.016,.078,3.291);
    s.blocks.push({x,z:-11.709,halfX:.072,halfZ:1.729});
  }
  poles.build('Gate queue · blue belts',p);
}

export function airport(e,world){
  const stop=STOPS[2],parent=e.group(stop.name);parent.position.z=stop.z;
  const s={...stop,parent,blocks:[],seats:[],items:[],stairs:[],clocks:[],motion:[],probeX:20.88};
  s.bounds=(x,z,r)=>x<Xwall-.212-r;
  atmosphere(e,s);
  railHall(e,s);lounge(e,s);treeColumns(e,s);signage(e,s);seating(e,s);gate(e,s);airside(e,s);kettle(e,s);escalators(e,s);concourse(e,s);terminal(e,s);
  world.stations.push(s);
  return s;
}
