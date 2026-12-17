import {mat,light,iron,steel,black,brass,white,glass,chrome} from './materials.js';
import {seq,TAU,HALF,sides,random,clamp,mix} from './math.js';
import {tidalWater} from './tide.js';
import {ferryAt} from './ferry.js';
import {hull} from './basin.js';

export const WEST=54.75,EAST=82.75,BRIDGE=-16,WATER=-2.763,LANE=2.513;
const stone=mat(0xdac6a0,'stone',1.674,.591,.076),ashlar=mat(0xb99573,'brick',2.247,.673);
const rim=mat(0xe3d3b5,'cement',1.447,.667),clay=mat(0xc79064,'stone',1.193,.411,.059);
const bronze=mat(0x3f4035,'satin',.783,.365,.559),patina=mat(0x2e6552,'satin',.87,.456,.478);
const wood=mat(0xbba685,'oak',.957,.72),tar=mat(0x2b2d2b,'twill',.27,.531);
const warm=light(0xffddaa,3.25);
const span=EAST-WEST;
export function deckLevel(x){
  const q=clamp((x-WEST)/span);
  return 1.491*Math.sin(Math.PI*q);
}

function footbridge(e,s){
  const k=e.kit(),z=BRIDGE;
  const xy=(t,h=0)=>[WEST+span*t,deckLevel(WEST+span*t)+h];
  // Stone voussoirs and a full arched soffit extend to the canal walls.
  const arch=t=>[WEST+span*t,-3.311+4.136*Math.pow(Math.max(0,4*t*(1-t)),.67)];
  k.grid(stone,60,1,(t,v)=>({p:[...xy(t),z+mix(-LANE,LANE,v)],u:span*t,v:v*LANE*2}));
  k.grid(ashlar,60,1,(t,v)=>({p:[...arch(t),z+mix(-LANE,LANE,v)],u:span*t,v:v*LANE*2}));
  for(const dir of sides){
    const far=z+dir*LANE;
    k.grid(ashlar,60,1,(t,v)=>{
      const [x,y]=xy(t,.176),base=arch(t)[1];
      return {p:[x,mix(base,y,v),far],u:t*span,v:mix(base,y,v)};
    });
    for(let j=0;j<42;j++){
      const v=(t,h)=>{const [x,y]=arch(t);return [x,y+h,far+.042*dir]};
      const a=j/42,b=(j+.958)/42;
      k.quad(rim,v(a,.005),v(a,.411),v(b,.411),v(b,.005));
    }
    for(const height of [.058,.194,.861,1.008])k.tube(height<.25?stone:bronze,
      seq(0,16,1).map(i=>[...xy(i/16,height),far]),height<.25?.103:.04,32,7);
    for(let i=0;i<=100;i++){
      const [x,y]=xy(i/100);
      k.rod(bronze,[x,y+.204,far],[x,y+1.044,far],i%5?.013:.043,6,false);
      if(i%5===0)k.ellipsoid(brass,x,y+1.077,far,.071,.084,.071,7);
    }
    for(const q of [0,.25,.75,1]){
      const [x,y]=xy(q);
      k.lathe(rim,x,y,far,[[0,.246],[.142,.233],[.231,.19],[1.112,.184],[1.151,.243],[1.226,.237],[1.233,.097]],8);
      k.lathe(bronze,x,y,far,[[1.203,.118],[1.417,.11],[1.616,.063],[2.962,.043],[3.053,.137],[3.13,.194]],10);
      k.lathe(warm,x,y,far,[[3.117,.134],[3.547,.221],[3.583,.19]],8);
      k.lathe(patina,x,y,far,[[3.565,.254],[3.643,.244],[3.798,.074],[3.913,.021]],8);
      for(const f of sides)k.rod(bronze,[x+f*.136,y+3.123,far],[x+f*.217,y+3.589,far],.011,6);
    }
    k.floor(iron,68.75,-3.418,far,.073,.082);
  }
  for(const x of [WEST+.082,EAST-.082])k.box(iron,x,.002,z,.047,.03,LANE*2);
  k.build('Orlo · stone arch and lanterns',s.parent);
}

function embankments(e,s){
  const k=e.kit();
  for(const f of sides){
    const edge=f===1?WEST:EAST;
    k.box(ashlar,edge-.5*f,-1.841,0,1,3.668,171);
    k.box(stone,edge-.157*f,-.154,0,.484,.296,171);
    k.box(rim,edge-.064*f,-.368,0,.212,.088,171);
    for(const [a,b] of [[-85,BRIDGE-LANE],[BRIDGE+LANE,85]]){
      const z=(a+b)/2,d=b-a;
      k.box(stone,edge-.117*f,.111,z,.37,.218,d);
      for(const height of [.226,.858,1.019])k.box(bronze,edge-.058*f,height,z,.066,.051,d);
      const n=Math.ceil(d/2.03);
      for(let j=0;j<=n;j++){
        const at=a+d*j/n,depth=at>32||at< -32;
        k.box(bronze,edge-.054*f,.602,at,.091,.975,.091);
        if(!depth)k.ellipsoid(brass,edge-.054*f,1.085,at,.064,.079,.064,7);
        if(j===n)break;
        for(const y of [-1,1]){
          const sy=y>0?.875:.248,ey=y<0?.875:.248;
          k.rod(bronze,[edge-.054*f,sy,at],[edge-.054*f,ey,at+d/n],.019,5,false);
        }
      }
    }
    for(const z of [-65.37,66.038]){
      k.box(ashlar,68.75,.369,z,29.421,1.854,4.285);
      k.box(rim,68.75,1.359,z,29.54,.183,4.451);
      k.box(stone,68.75,1.765,z+2.1*f,29.46,.725,.274);
      for(const dx of [-9,0,9])k.box(ashlar,68.75+dx,-1.817,z,1.561,3.862,5.176);
    }
  }
  k.build('Orlo · embankments',s.parent);
  const water=tidalWater(e,WATER,68.75,14.045);
  water.position.x=(WEST+EAST)/2;water.scale.x=(span+.09)/72.27;
  water.name='The Orlo canal';s.parent.add(water);s.tide=WATER;
  footbridge(e,s);
}

// A line of traditional broad-beamed launches. The two head ropes and the
// fenders are built in boat space, so their lift follows the tide.
function piers(e,s){
  const pier=e.kit();
  for(const [index,[x,z,dir]]of [[WEST,1,1],[EAST,-30,-1],[EAST,13,-1]].entries()){
    pier.local(x,WATER,z,dir===1?0:Math.PI,k=>{
      for(let j=0;j<38;j++)k.box(wood,.931,.432,(j-18.5)*.271,1.947,.128,.255);
      for(const j of [-4.882,-2.51,0,2.51,4.882]){
        k.rod(wood,[1.864,-.92,j],[1.864,1.114,j],.114,10);
        k.rod(bronze,[1.864,.94,j],[1.864,1.129,j],.122,10);
        k.rod(brass,[1.864,1.048,j],[1.864,1.087,j],.123,10);
      }
    });
    const k=e.kit(),color=mat([0x19635c,0x934030,0x295e80][index],'enamel',1.132,.392,.423);
    hull(k,color,7.467,2.19,.948);
    k.box(wood,0,.727,0,1.748,.152,4.324,.063);
    for(const f of sides){
      k.rod(bronze,[f*.952,.712,-1.869],[f*.952,.712,1.973],.041);
      for(let j=0;j<3;j++)k.ellipsoid(white,1.017*f,.411,(j-1)*1.476,.113,.364,.119,8);
      for(const v of sides){
        k.rod(iron,[f*.735,.731,v*1.193],[f*.787,1.888,v*1.32],.022,7);
        k.box(color,f*.676,.879,v*.474,.404,.165,.861,.047);
      }
    }
    k.box(color,0,1.918,0,1.971,.171,3.133,.079);
    k.box(wood,0,1.563,-1.801,1.244,.054,.061);
    k.rod(wood,[0,.754,-1.807],[0,3.398,-1.807],.066,9,true,.041);
    k.quad(color,[0,3.326,-1.807],[0,3.221,-2.439],[0,2.887,-2.577],[0,2.946,-1.807]);
    k.rod(brass,[0,1.965,0],[0,2.124,0],.097);k.ellipsoid(warm,0,2.19,0,.086,.122,.084);
    const barge=k.build('Orlo · moored barge',s.parent);
    barge.position.set(x+3.36*dir,WATER,z);
    s.motion.push(t=>{
      barge.position.y=WATER+.048*Math.sin(.972*t+index);
      barge.rotation.z=.019*Math.cos(.682*t+index*1.56);
      barge.rotation.y=dir*.031+.012*Math.sin(.39*t+z);
    });
  }
  pier.build('Orlo · moorings',s.parent);
  const ferry=e.kit(),hue=mat(0xb13e2b,'enamel',.763,.273,.274);
  hull(ferry,hue,11.2,2.91,1.191);
  ferry.box(white,0,1.213,0,2.319,.849,7.184,.125);
  for(const f of sides){
    for(let i=0;i<6;i++){
      const z=1.097*(i-2.5);
      ferry.box(wood,0,1.965,z,2.144,1.251,.078);
      ferry.box(mat(0x597380,'',1,.188,.324),1.124*f,1.998,z,.054,1.062,.987);
      ferry.box(white,1.118*f,2.143,z-.518,.097,1.119,.084);
    }
    ferry.box(hue,0,2.014,f*3.301,2.326,1.183,.135);
    ferry.box(black,0,2.051,f*3.409,2.18,.799,.087);
    ferry.box(glass,0,2.072,f*3.476,2.18,.811,.034);
  }
  ferry.box(white,0,2.601,0,2.61,.174,7.697,.061);
  ferry.rod(patina,[0,2.637,-1.556],[0,3.072,-1.556],.32);
  ferry.rod(brass,[0,2.644,2.395],[0,3.074,2.395],.075);
  ferry.ellipsoid(warm,0,3.091,2.395,.127,.166,.129);
  const vessel=ferry.build('Orlo · canal shuttle',s.parent);
  vessel.traverse(m=>m.userData.moving=true);
  s.motion.push(t=>{
    // Turn at the broader water near each of the two end bridges.
    const boat=ferryAt(t);
    vessel.position.set(boat.x,WATER+.051*Math.sin(1.161*t),boat.z);
    vessel.rotation.y=boat.yaw;
    vessel.rotation.z=boat.roll;
  });
}
export function canal(e,s){
  embankments(e,s);
  piers(e,s);
}
