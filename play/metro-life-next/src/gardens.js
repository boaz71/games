// The same metre grid as Central Plaza. The mezzanines are below the shop
// fronts. Two cutouts in the pavement lead all the way to platform level.
import {mat,brass,steel,chrome,black,blue,glass,navy,iron,white,concrete,light} from './materials.js';
import {HALF,TAU,clamp,sides,random,seq} from './math.js';
import {tree} from './planting.js';
import {boulevard} from './arcades.js';
import {meridian} from './meridian.js';
import {greenStreets} from './street.js';
import {tramway} from './streetcar.js';
import {squareLife} from './cafe.js';

export const LANDING=21*.152,UPPER=18.226,TOP=UPPER+.317*28,STREET=LANDING+.152*28;
const cast=mat(0x274540,'enamel',.72,.317,.53);
const copper=mat(0x68a594,'satin',1.2,.46,.51);
const plinth=mat(0x746d65,'stone',1.63,.476,.14);
const lime=mat(0xe3d1af,'cement',1.47,.682);
const steps=mat(0xbfb4a4,'stone',1.37,.458,.061);
const cream=mat(0xf5efe2,'porcelain',1.36,.252,.066);
const gold=mat(0xe5ac5a,'satin',.8,.294,.752);
const bulb=light(0xffe1a7,3.26);
export const promenade=(x,z)=>x>=TOP-.082||x>18.1&&Math.abs(Math.abs(z)-16)>3;

function navigation(s,street){
  for(const t of s.stairs){
    t.end=TOP;t.upper=UPPER;t.more=28;
  }
  s.ground=(x,z)=>promenade(x,z)?STREET:0;
  s.bounds=(x,z,r)=>{
    if(x<=9.034)return true;
    const dz=Math.abs(Math.abs(z)-16);
    // The inclined aisles and each centre handrail continue through the
    // landing. Side walls and copings prevent falling into the opening.
    if(x>46.116-r||Math.abs(z)>31.94-r)return false;
    if(x<TOP+.358+r&&dz<3.286+r)return dz<2.731-r&&dz>.061+r;
    return x>18.413+r;
  };
  street.blocks=s.blocks;street.seats=s.seats;street.items=s.items;
}

const marketFinishes={steel:brass,blue:cast,cream:mat(0xe9e7df,'brick',1.76,.733),steps:mat(0xb59d7c,'stone',1.7,.62)};
const civicFinishes={steel,blue,cream,steps};
export const exitArt=id=>({0:'gardens',1:'omExit'})[id]||'exit'+id;
function flight(e,s,z){
  const {steel,blue,cream,steps}=s.id===1?marketFinishes:civicFinishes;
  const k=e.kit(),left=UPPER,n=28,rise=.152,tread=.317;
  const landing=9.43+21*tread;
  const railHeight=x=>LANDING+clamp((x-left)/tread+.52,0,n)*rise;
  k.box(concrete,18.093,LANDING-.082,z,.283,.164,5.996);
  k.box(cream,18.078,6.97,z,.311,.24,6.1);
  k.box(lime,18.089,7.236,z,.34,.424,6.233);
  k.box(cast,left+.031,6.883,z,.066,.214,5.993);
  k.box(bulb,left+.069,6.847,z,.019,.036,5.68);
  // Overhead sign, on the two sides of the intermediate landing.
  k.local(17.083,5.812,z,-HALF,b=>{
    b.box(iron,0,0,0,2.974,.635,.108,.014);
    b.face(e.art.get(exitArt(s.id)),0,0,.058,2.92,.573);
    b.local(0,0,-.058,Math.PI,q=>q.face(e.art.get('platform'),0,0,0,2.92,.573));
    for(const f of sides)b.rod(iron,[f,.311,0],[f,1.171,0],.019);
  });
  for(let i=0;i<n;i++){
    const x=left+tread*(i+.5),y=LANDING+(i+1)*rise;
    k.box(steps,x,y-.078,z,tread+.001,.156,5.996);
    k.box(steel,x-.141,y-.003,z,.038,.021,5.955);
    for(const d of [-.097,-.074])k.box(i===0||i===n-1?gold:cast,x+d,y+.002,z,.016,.009,5.928);
  }
  for(const f of sides){
    const edge=z+3.061*f;
    k.box(cream,(TOP+17.971)/2,(STREET+LANDING)/2,edge,TOP-17.971,STREET-LANDING,.126);
    k.box(lime,(left+TOP)/2,STREET+.265,edge,TOP-left+.04,.54,.346);
    k.box(plinth,(left+TOP)/2,STREET+.564,edge,TOP-left+.1,.095,.401,.015);
    for(const y of [.157,1.434]){
      k.box(y<1?steel:blue,(left+17.957)*.5,LANDING+y,z+2.979*f,left-17.957,.124,.039);
      const end=Math.min(TOP,left+(STREET-LANDING+.469-y)*tread/rise);
      k.rod(y<1?steel:blue,[left,LANDING+y,z+2.979*f],[end,railHeight(end)+y-.079,z+2.979*f],.061,12,false);
    }
    for(let j=1;j<n;j+=4){
      const x=left+j*tread,y=railHeight(x)+.856;
      k.rod(steel,[x,y,z+2.764*f],[x,y,z+2.998*f],.023);
      if(j%8===1){
        k.box(iron,x,y-.497,z+2.991*f,.326,.092,.034);
        k.box(bulb,x,y-.497,z+2.967*f,.251,.049,.012);
      }
    }
    // Fine patterned guardrail cast in the same mould as the lampposts.
    for(const y of [.639,1.084,1.197])k.rod(cast,[left,STREET+y,edge],[TOP,STREET+y,edge],.029);
    for(let j=0;j<46;j++){
      const x=left+(TOP-left)*j/45;
      k.rod(cast,[x,STREET+.6,edge],[x,STREET+1.203,edge],j%5?.012:.027,6,false);
      if(j%5===0)k.ellipsoid(gold,x,STREET+1.227,edge,.044,.057,.044,8);
    }
  }
  for(const d of [-2.763,0,2.763]){
    const h=LANDING+1.012;
    k.tube(steel,[[landing+.402,h-.19,z+d],[landing+.399,h-.041,z+d],[landing+.54,h,z+d],
      [left-.073,h,z+d],[left+.198,h+.142,z+d],[TOP-.25,STREET+.918,z+d],[TOP+.045,STREET+1.002,z+d],
      [TOP+.311,STREET+1,z+d],[TOP+.377,STREET+.937,z+d],[TOP+.377,STREET+.806,z+d]],.037,61,10);
    if(!d){
      for(let j=-5;j<=28;j+=3){
        const x=left+j*tread;
        k.rod(steel,[x,railHeight(x)-.083,z],[x,railHeight(x)+.981,z],.028);
      }
      k.rod(steel,[TOP+.286,STREET,z],[TOP+.286,STREET+1,z],.028);
    }
  }
  k.build('Stairway · daylight and second flight',s.street.stairs);
}

export function entrance(e,street,z){
  const frame=e.kit(),x0=18.283,x1=TOP+.06,len=x1-x0;
  frame.local(x0,0,z,0,k=>{
    for(const f of sides){
      const dz=f*3.059;
      for(const x of [0,len/2,len]){
        k.lathe(cast,x,0,dz,[[0,.226],[.174,.235],[.219,.195],[.56,.196],[.667,.137],[.807,.116],[2.612,.097],[2.87,.133],[2.977,.185],[3.084,.185]],12);
        for(const y of [.71,2.668,2.941])k.rod(gold,[x,y,dz],[x,y+.034,dz],y>2.8?.172:.127,12,false);
        for(const dir of sides){
          if(x<1&&dir<0||x>len-1&&dir>0)continue;
          k.tube(cast,[[x,2.266,dz],[x+.123*dir,2.663,dz],[x+.481*dir,2.953,dz],[x+1.19*dir,3.108,dz]],.047,10,7);
        }
      }
      k.box(cast,len/2,3.102,dz,len+.57,.222,.231,.028);
      k.box(gold,len/2,3.08,dz+.118*f,len+.56,.031,.019);
      k.box(bulb,len/2,3.038,dz-.12*f,len+.113,.048,.021);
    }
    const vault=(m,a,b,y)=>k.grid(m,21,1,(u,v)=>{
      const q=u*2-1;
      return {p:[a+(b-a)*v,y+3.238+.97*(1-q*q),q*3.245],u:6.49*u,v:v*(b-a)};
    });
    for(let j=0;j<=10;j++){
      const x=-.25+(len+.5)*j/10;
      vault(copper,x-.042,x+.042,.008);
      vault(cast,x-.046,x+.046,-.052);
      for(const f of sides)k.grid(cast,21,1,(u,v)=>{
        const q=u*2-1;
        return {p:[x+.045*f,3.24-.06*v+.97*(1-q*q),q*3.245],u:6.49*u,v:v*.06};
      });
      if(j<10)vault(glass,x+.042,x+(len+.5)/10-.042,0);
    }
    for(let j=-4;j<=4;j++){
      const y=3.217+.97*(1-j*j/16);
      k.box(cast,len*.5,y,j*.811,len+.53,.067,.078);
    }
    // A two-sided sign can be read from the street or from the steps.
    k.local(len+.24,3.114,0,HALF,q=>{
      q.panel(cast,0,0,0,4.328,.787,.122,.06);
      for(const f of sides){
        q.local(0,0,f*.071,f===1?0:Math.PI,g=>g.face(e.art.get(f>0?'station'+street.id:exitArt(street.id)),0,0,0,3.684,.72,.018));
        q.rod(gold,[1.668*f,.36,0],[1.668*f,.875,0],.017);
      }
    });
    for(const f of sides)k.local(len,0,3.052*f,0,q=>{
      q.rod(cast,[0,3.08,0],[0,3.318,0],.082);
      q.ellipsoid(bulb,0,3.491,0,.21,.245,.21,14);
      q.rod(gold,[0,3.71,0],[0,3.796,0],.095,10,true,.036);
    });
  });
  frame.build(street.name+' · cast iron and glass roof',street.parent);
}

function pavement(e,street){
  const k=e.kit(),pave=mat(0xd1c5ae,'stone',2.81,.456,.104);
  const fill=(x1,x2,z1,z2)=>k.floor(pave,(x1+x2)/2,0,(z1+z2)/2,x2-x1,z2-z1);
  fill(TOP,46.235,-32.5,32.5);
  for(const [a,b] of [[-32.5,-19],[-13,13],[19,32.5]])fill(17.89,TOP,a,b);
  for(const x of [28.447,29.013,39.913,40.481,45.61]){
    k.floor(plinth,x,.003,0,.136,64.77);
    k.floor(gold,x+.121,.003,0,.022,64.77);
  }
  for(const z of [-30,-20,-12,-6,6,12,20,30])k.floor(plinth,32,.001,z,28,.111);
  for(const z of [-16,16]){
    k.floor(mat(0xfff6e5,'tactile',.61,.502),TOP+.664,.004,z,.587,5.687);
    for(const f of sides)k.floor(plinth,TOP+.083,.002,z+f*3.197,1.16,.397);
  }
  k.box(plinth,46.326,-.109,0,.212,.224,65);
  k.floor(concrete,66,-.155,0,39.42,304);
  for(const f of sides)k.floor(plinth,32,-.162,95.11*f,28.68,126);
  k.build('Civic Gardens · sawn limestone and granite bands',street.parent);
}

export function createExits(e,s){
  const parent=e.group(s.name+' · '+s.exit);
  parent.position.set(0,STREET,s.z);
  const street={name:s.exit,level:STREET,id:s.id,z:s.z,parent,motion:[]};
  s.street=street;
  street.stairs=e.group(s.exit+' · stair shafts');
  street.stairs.position.z=s.z;
  for(const part of [...s.parent.children])if(part.name==='Stairway · '+s.exit)street.stairs.add(part);
  navigation(s,street);
  for(const z of [-16,16])flight(e,s,z);
  return street;
}

export function createGardens(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  pavement(e,street);
  boulevard(e,street);
  meridian(e,street);
  greenStreets(e,street);
  tramway(e,street);
  squareLife(e,street);
  return street;
}
