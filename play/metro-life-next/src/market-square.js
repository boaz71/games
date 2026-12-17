import {mat,black,white,steel,chrome,iron,brass,light,glass} from './materials.js';
import {HALF,TAU,random,sides,seq,mix,clamp} from './math.js';
import {createExits,TOP,STREET} from './gardens.js';
import {canal,WEST,EAST,BRIDGE,LANE,deckLevel} from './orlo.js';
import {tradingHall} from './traders.js';
import {waterside} from './guilds.js';
import {bench} from './furniture.js';

const red=mat(0xd4a67c,'brick',1.84,.697),lime=mat(0xe0c8a3,'cement',1.54,.697);
const green=mat(0x244a3e,'enamel',.716,.391,.43),rust=mat(0xa3512c,'satin',1.161,.461,.632);
const stone=mat(0xcdaf8c,'stone',[1.524,1.337],.449,.08);
const sand=mat(0x86726a,'stone',1.228,.674,.09),terra=mat(0xb8886b,'stone',1.464,.461,.067);
const roof=mat(0x377465,'satin',1.31,.412,.538);
const ochre=mat(0xffe6b7,'tactile',.612,.682);
const lamp=light(0xffcf76,3.258);

function pavement(e,street){
  const k=e.kit(),rng=random(461);
  const floor=(x1,x2,z1,z2,m=stone)=>k.floor(m,(x1+x2)*.5,0,(z1+z2)*.5,x2-x1,z2-z1);
  for(const [a,b]of [[-34,-19],[-13,13],[19,34]])floor(17.84,TOP,a,b);
  floor(TOP,WEST,-87,87);
  floor(EAST,99.116,-87,87);
  for(const x of [28.149,31.978,34.012,43.069,45.092,49.857,53.994,83.276,86.193,90.61]){
    k.floor(sand,x,.003,0,.167,68);
    for(const f of sides)k.floor(terra,x+.18*f,.004,0,.165,68);
  }
  for(const f of sides)for(const [x,w]of [[35.962,35.392],[87.224,8.841]]){
    k.floor(sand,x,.004,f*16,w,.132);
    for(const v of sides)k.floor(terra,x,.003,f*16+v*2.36,w,.292);
  }
  for(const f of sides){
    k.floor(ochre,TOP+.689,.007,16*f,.588,5.814);
    k.floor(terra,23.103,.003,16*f+f*3.751,8.241,.717);
    k.floor(terra,23.103,.003,16*f-f*3.751,8.241,.717);
  }
  // Broad paving stones surround a hand-laid compass rose at the crossing.
  const compass=(x,z,size)=>{
    k.local(x,.009,z,0,q=>{
      const radius=(a,r,y=0)=>[Math.sin(a)*r*size,y,Math.cos(a)*r*size];
      for(let j=0;j<48;j++){
        const a=j*TAU/48,b=(j+1)*TAU/48;
        q.quad(j%2?sand:terra,radius(a,.849),radius(b,.849),radius(b,.999),radius(a,.999));
      }
      for(let j=0;j<16;j++){
        const a=j*TAU/16,l=j%2?.518:.796;
        q.quad(terra,radius(a-.196,.178),radius(a,l),radius(a+.196,.178),[0,0,0]);
        q.quad(sand,[.006,.002,.006],radius(a,.17,.002),radius(a,l,.002),radius(a+.196,.178,.002));
      }
      q.rod(brass,[0,0,0],[0,.011,0],.141,16);
    });
  };
  compass(38.491,16,2.176);compass(49.711,-16,1.312);
  for(const x of [29.476,50.632,84.89])for(const z of [-25,-4,10,25]){
    k.box(green,x,.006,z,.529,.014,.666);
    for(let j=-4;j<=4;j++)k.box(iron,x,.017,z+.067*j,.436,.008,.031);
  }
  k.build('Mercato · limestone and terracotta paving',street.parent);
}

function entrances(e,s){
  const k=e.kit(),w=3.063;
  for(const f of sides)k.local(TOP,0,16*f,0,b=>{
    // A stone station marker unites the two brick cheeks. Unlike the canopy
    // at Central Plaza the middle of this stairwell is open to the sky.
    for(const side of sides){
      const z=w*side;
      for(const x of [-8.663,-4.397,.071]){
        b.box(red,x,.684,z,.552,1.368,.546);
        b.box(lime,x,1.427,z,.634,.138,.625,.016);
        b.box(sand,x,.193,z,.594,.382,.593,.023);
        b.lathe(lime,x,1.492,z,[[0,.208],[.084,.238],[.168,.152],[.303,.106],[.371,.054]],12);
        if(x<0)b.ellipsoid(lime,x,1.876,z,.161,.164,.164,12);
        else{
          b.lathe(green,x,1.403,z,[[0,.213],[.224,.173],[.312,.143],[1.188,.091],[1.269,.158],[1.343,.156],[1.631,.112],[1.759,.229]],14);
          b.lathe(lamp,x,3.141,z,[[0,.156],[.054,.196],[.561,.267],[.587,.229]],8);
          b.lathe(green,x,3.69,z,[[0,.274],[.07,.311],[.224,.117],[.292,.064],[.39,.012]],12);
          for(let j=0;j<6;j++){
            const a=j*TAU/6;
            b.rod(green,[x+.169*Math.sin(a),3.19,z+.169*Math.cos(a)],[x+.27*Math.sin(a),3.71,z+.27*Math.cos(a)],.014,5,false);
          }
        }
      }
      b.box(red,-4.217,.469,z,8.727,.949,.374);
      b.box(lime,-4.263,.992,z,8.73,.097,.451,.017);
      b.box(green,-4.26,1.229,z,8.686,.071,.064);
      b.local(.096,0,z,HALF,g=>{
        g.face(e.art.get('cityMetro'),0,.898,.254,.46,.46,.229);
      });
    }
    b.local(.05,0,0,HALF,g=>{
      for(const u of sides){
        g.tube(green,[[u*3.061,2.193,0],[u*2.837,2.652,0],[u*2.2,2.93,0],[u*1.84,2.975,0]],.055,12,8);
        g.rod(green,[u*3.061,3.092,0],[u*1.682,3.092,0],.051);
      }
      g.panel(green,0,3.064,0,4.342,.893,.167,.091);
      for(const dir of sides)g.local(0,3.064,.093*dir,dir<0?Math.PI:0,c=>{
        c.face(e.art.get(dir>0?'station1':'marketHall'),0,0,0,4.186,.792,.036);
        c.trim(brass,0,0,.007,4.291,.852,.047,.031);
      });
      g.tube(green,[[-2.071,3.412,0],[-1.461,3.62,0],[0,3.754,0],[1.461,3.62,0],[2.071,3.412,0]],.039,18,8);
      g.rod(brass,[0,3.592,-.061],[0,3.592,.061],.223,24);
      g.rod(green,[0,3.592,.061],[0,3.592,.068],.188,24);
    });
  });
  k.build('Old Market · masonry headhouses',s.parent);
}

function access(s){
  const shared=s.bounds,ground=s.ground;
  s.bounds=(x,z,r)=>{
    if(x<30.052)return shared(x,z,r);
    if(Math.abs(z)>31.48-r||x>92.831-r)return false;
    if(x>WEST-.24-r&&x<EAST+.24+r)return Math.abs(z-BRIDGE)<LANE-.194-r;
    return true;
  };
  s.ground=(x,z)=>x<TOP?ground(x,z):STREET+deckLevel(x);
}
export function marketSquare(e,s){
  const street=createExits(e,s);
  access(s);
  pavement(e,street);
  entrances(e,street);
  canal(e,street);
  waterside(e,street);
  tradingHall(e,street);
  for(const z of [-23.316,-6.482,6.482,21.136])bench(e,street,47.8,z,HALF,4,'old');
  for(const z of [-22.608,-4.083,9.066,24.612])bench(e,street,86.7,z,-HALF,4,'old');
  return street;
}
