import {TAU,HALF,sides,range,seq,mix,random} from './math.js';
import {mat,light,steel,iron,white,navy,black,brass,charcoal,concrete,rubber,red} from './materials.js';
import {tree} from './planting.js';
import {tidalWater} from './tide.js';

// Between the two bored sections a shallow quay carries the railway over
// the old reservoir. Distances in this file are local to the centre span.
export const LUME=480;
export const TIDE=-7.46;
const quay=-4.04;
const chalk=mat(0xe0cbab,'cement',3.45,.74);
const stone=mat(0xaea493,'cement',2.4,.86);
const grey=mat(0x726f69,'cement',1.8,.89);
const render=mat(0xe6d5be,'cement',5.89,.74);
const opal=mat(0xbdd8d0,'enamel',1.81,.34,.11);
const copper=mat(0xb97848,'satin',1.444,.403,.71);
const verdigris=mat(0x387672,'satin',1.844,.412,.361);
const rib=mat(0x295353,'satin',1.756,.412,.492);
const slate=mat(0x536070,'slats',1.713,.587,.176);
const sleeper=mat(0x785343,'satin',1.2,.755,.278);
const dark=mat(0x2b3c43,'satin',1.8,.373,.51);
const windowGlass=mat(0x30455b,'enamel',3.724,.168,.408);
const lit=light(0xffd89c,1.421),lamp=light(0xffc775,3.093);
const ochre=mat(0xe59248,'enamel',1,.412,.537);
const waterLine=mat(0x49615c,'cement',2,.83);
const sail=mat(0xeee9de,'twill',1.29,.74);
const treetop=[0x7d883a,0x949648,0x627334,0x596839,0x48623e,0x405737,0x90a949,0x64723b].map(c=>mat(c,'twill',.78,.917));

const halfSpan=80;


function embankments(e,p){
  const k=e.kit();
  for(const f of sides)k.local(0,0,-f*halfSpan,f>0?0:Math.PI,b=>{
    // The reveal fits the tunnel's actual cross section. The opening stays
    // clear for views both from the cab and through the side windows.
    b.grid(stone,44,1,(u,v)=>({
      p:[2.23*Math.cos(u*Math.PI),v?5.35:1.25+2.23*Math.sin(u*Math.PI),.02],
      u:u*4.46,v:v*2.5
    }));
    for(const side of sides){
      b.box(stone,side*67.613,-1.35,-1.02,130.77,13.4,2.08);
      b.box(grey,side*67.613,-6.74,.06,130.77,2.67,.121);
      b.box(chalk,side*67.613,5.35,.055,130.77,.364,.341);
      b.box(stone,side*2.749,3.286,-.392,1.022,4.195,.832);
      b.box(chalk,side*2.692,-.009,.124,.911,2.522,.622,.041);
      b.box(grey,side*2.666,-1.235,.451,1.188,.414,.781,.042);
      for(let j=0;j<9;j++)b.box(chalk,side*2.682,-1.19+j*.274,.48,.871,.269,.337,.009);
      b.box(iron,side*2.376,1.38,.754,.137,.478,.244);
      b.box(lit,side*2.376,1.38,.884,.127,.389,.081);
      b.box(stone,side*4.149,-.388,.783,2.27,9.391,1.418,.093);
      b.box(chalk,side*4.149,4.329,.798,2.53,.287,1.643,.052);
    }
    b.box(grey,0,-5.094,-1.02,4.468,7.611,2.038);
    b.box(chalk,0,5.34,.12,5.886,.382,.392,.028);
    b.grid(chalk,44,1,(u,v)=>{
      const a=u*Math.PI,r=2.24+v*.889;
      return {p:[r*Math.cos(a),1.25+r*Math.sin(a),.453],u:u*7.84,v};
    });
    for(let i=0;i<=28;i++){
      const a=Math.PI*i/28;
      b.rod(grey,[2.25*Math.cos(a),1.25+2.25*Math.sin(a),.46],
        [3.149*Math.cos(a),1.25+3.149*Math.sin(a),.46],.012,4,false);
    }
    for(const r of [2.24,3.126])b.grid(stone,44,1,(u,v)=>({
      p:[r*Math.cos(u*Math.PI),1.25+r*Math.sin(u*Math.PI),v*.457],u:u*8.7,v:v*.5
    }));
    for(const x of seq(-76,76,8))if(Math.abs(x)>5){
      b.box(stone,x,-1.14,.574,.936,13.083,1.176,.04);
      b.box(chalk,x,5.073,.656,1.029,.65,1.287);
    }
    b.box(grey,0,5.257,-37,254,.444,74);
    b.box(grey,0,-6.927,.123,266,1.088,.274);
    for(const y of [-5.9,-4.618,-3.329,-2.085,-1.02,2.875,4.649])for(const d of sides)
      b.box(grey,d*67.674,y,.158,124.857,.053,.023);
    b.box(iron,0,6.253,-.373,173,.057,.067);
    for(const x of seq(-86,86,2.34))b.box(iron,x,5.871,-.375,.053,.79,.061);
  });
  k.build('Lume · mouths of the bore',p);
}
function viaduct(e,p){
  const k=e.kit(),span=e.kit();
  k.box(stone,0,-1.661,0,5.217,.712,160.03);
  for(const side of sides){
    k.box(dark,side*2.471,-1.364,0,.281,.436,160);
    k.box(iron,side*2.282,-.833,0,.277,.769,160);
    k.box(chalk,side*2.281,-.427,0,.311,.061,160);
    k.box(dark,side*2.281,-.107,0,.086,.063,160);
    k.box(copper,side*2.277,.111,0,.086,.083,160);
    k.box(verdigris,side*2.269,-2.283,0,.476,1.14,159.988);
    k.box(rib,side*2.269,-2.848,0,.586,.147,159.988);
    for(let i=-4;i<=3;i++){
      const z=2.5*i;
      span.box(dark,side*2.279,-.142,z,.052,.582,.053);
      span.box(rib,side*2.518,-2.17,z,.064,1.249,.12);
    }
    span.box(chalk,side*2.319,-.886,-.74,.413,1.498,.261,.039);
    span.box(brass,side*2.319,-.168,-.74,.461,.117,.307);
    span.box(lit,side*2.319,-.21,-.74,.458,.071,.283);
    span.box(stone,side*1.61,-5.49,0,1.504,5.47,2.63,.166);
    span.box(grey,side*1.61,-7.334,0,1.783,.985,2.87,.156);
    span.box(chalk,side*1.61,-3.13,0,1.92,.511,3.248,.114);
    for(const d of sides)span.rod(rib,[side*2.179,-4.995,d*.866],[side*2.179,-2.844,d*4.623],.2,8,false,.115);
  }
  span.box(stone,0,-3.133,0,5.156,.519,3.248,.093);
  span.build('Bridge · flared concrete piers',p,seq(-70,70,20).map(z=>[0,0,z]));
  k.build('Bridge · cap and rails',p);
}

function planting(e,p,rng){
  for(let n=0;n<6;n++){
    const k=e.kit(),places=[];
    const tall=n%3===0;
    tree(k,rng,tall?9.65:6.845+rng()*2.61,tall);
    for(let i=0;i<12;i++){
      const side=i<6?-1:1;
      const x=side*(i%2?58+rng()*6:39+rng()*3.4);
      const z=-73+((6*i+n)*4.08321)%145+(rng()-.5)*3.744;
      if(side>0&&z>-52&&z<1&&x<44)continue;
      places.push([x,quay,z,rng()*TAU]);
    }
    for(let j=0;j<4;j++){
      const d=j<2?-1:1;
      places.push([(rng()-.5)*115,5.49,d*(82.42+rng()*2.554),rng()*TAU]);
    }
    k.build('Promenade · holm oaks and cypress',p,places);
  }
}

function promenade(e,p){
  const k=e.kit(),m=e.kit();
  for(const side of sides){
    const x=36*side;
    k.box(grey,x+side*70,quay-3.1,0,140,6.064,160);
    k.box(chalk,x+(side*69),quay-.128,0,138,.223,160);
    k.box(waterLine,x,-7.12,0,.294,1.153,160);
    k.box(stone,x,-5.638,0,.256,1.866,160);
    k.box(render,x,-4.39,0,.771,.688,160,.037);
    k.box(iron,x,quay+.98,0,.073,.082,160);
    k.box(dark,x,quay+.466,0,.053,.065,160);
    k.box(stone,x+side*9,quay+.021,0,.156,.121,160);
    k.box(grey,x+side*13,quay+.021,0,6.96,.064,160);
    k.box(stone,x+side*16.587,quay+.021,0,.156,.116,160);
  }
  for(const z of [-4.8,-2.4,0,2.4])m.box(dark,0,.471,z,.062,1.078,.072);
  m.box(chalk,0,-1.397,0,.977,2.788,.985);
  m.box(stone,0,-2.982,0,1.046,.681,1.131);
  m.rod(rib,[.791,0,0],[.791,3.902,0],.072,7,false,.044);
  m.rod(dark,[.791,0,0],[.791,.648,0],.174,8,false,.126);
  m.rod(rib,[.141,3.906,0],[1.441,3.906,0],.049,6,false);
  for(const x of [.142,1.443]){
    m.rod(rib,[x,3.927,0],[x,4.153,0],.081,6,false,.183);
    m.ellipsoid(lamp,x,4.356,0,.216,.31,.216,8);
    m.rod(verdigris,[x,4.638,0],[x,4.763,0],.214,8,false,.011);
  }
  m.build('Embankment · lanterns and railings',p,sides.flatMap(d=>seq(-72,72,9.6).map(z=>[d*36,quay,z,d>0?0:Math.PI])));
  // Terraced landings with mooring bollards below the towpath.
  for(const [x,z,len] of [[31.617,15.95,31.6],[-31.66,3.842,49.45],[31.51,-49.23,23.74],[-31.63,-46,21.87]]){
    k.box(sleeper,x,TIDE+.394,z,8.94,.388,len,.049);
    for(const s of sides){
      k.box(iron,x,TIDE+.507,z+s*(len*.5-.083),8.938,.209,.185);
      k.box(chalk,x+s*4.381,TIDE+.59,z,.183,.105,len);
    }
    for(let i=-len*.5+1;i<len*.5;i+=3.292){
      k.rod(dark,[x-Math.sign(x)*4.304,TIDE-.29,i+z],[x-Math.sign(x)*4.304,TIDE+1.078,i+z],.153,7,true);
      k.rod(white,[x-Math.sign(x)*4.304,TIDE+.939,i+z],[x-Math.sign(x)*4.304,TIDE+1.047,i+z],.16,7,false);
    }
    for(let j=0;j<19;j++)k.box(stone,x+Math.sign(x)*(4.358-j*.262),TIDE+.575+(19-j)*.146,z-4,.358,.325,2.936);
  }
  k.build('Lume · stone quays and timber landings',p);
}

const town=[0xcc8261,0xe9cba6,0xf1ddbc,0xd9ac84,0xc99876,0xe6ac75,0xc1b7a2,0xde8d71].map(c=>mat(c,'cement',4.36,.836));
const shades=[0x293f47,0x376263,0x485968,0x654743].map(c=>mat(c,'satin',2,.411,.257));
function farHouse(b,x,z,d,w,h,col,roof){
  b.local(x,5.399,z,d===1?Math.PI:0,k=>{
    k.box(col,0,h*.5,-4.411,w,h,8.82);
    k.box(chalk,0,h-.26,.01,w+.25,.245,.449);
    k.box(render,0,.27,.01,w+.019,.49,.131);
    k.box(roof,0,h+.164,-4.411,w+.214,.332,9.083);
    for(const s of sides){
      k.quad(roof,[-w*.518,h+.231,-4.411+s*4.569],[w*.518,h+.231,-4.411+s*4.569],[w*.474,h+2.985,-4.411],[-w*.474,h+2.985,-4.411]);
      k.box(col,s*w*.32,h+1.409,-3.63,.764,4.691,.823);
    }
  });
}
function townscape(e,p,rng){
  const front=e.kit(),windows=e.kit(),lightWindows=e.kit(),units=[],warm=[];
  for(const [k,color] of [[windows,windowGlass],[lightWindows,lit]]){
    k.box(chalk,0,0,0,1.693,2.306,.168);
    k.face(color,0,0,.094,1.439,2.074);
    k.box(dark,0,.001,.122,.074,2.081,.063);
    k.box(dark,0,.346,.122,1.446,.081,.061);
    k.box(render,0,-1.134,.062,1.796,.152,.214);
  }
  for(const d of sides){
    for(let row=0;row<2;row++){
      let z=-77.718;
      while(z<74){
        const w=Math.min(78-z,9.561+rng()*10.51);
        const mid=z+w*.5;z+=w+.264;
        if(d>0&&!row&&mid>-61.25&&mid<12.231)continue;
        const floors=2+row*2+Math.floor(rng()*(row===1?4:3));
        const x=d*(56.09+row*21.441+rng()*3.491),height=3.643+floors*3.081,col=town[Math.floor(rng()*town.length)];
        const yaw=-d*HALF,roof=shades[Math.floor(rng()*4)];
        front.local(x,quay,mid,yaw,b=>{
          b.box(col,0,height/2,-5.02,w,height,10.041);
          b.box(chalk,0,1.643,.062,w-.04,3.301,.217);
          b.box(chalk,0,3.385,.041,w+.093,.291,.448);
          b.box(render,0,height-.139,-4.981,w+.313,.312,10.485);
          b.box(roof,0,height+.281,-4.84,w,.636,9.883);
          const peak=height+2.154+rng()*1.874;
          for(const c of sides){
            b.quad(roof,[-w*.523,height+.194,-5+5.297*c],[w*.523,height+.194,-5+5.297*c],[w*.359,peak,-5],[-w*.359,peak,-5]);
            b.quad(roof,[c*w*.523,height+.194,.297],[c*w*.523,height+.194,-10.297],[c*w*.359,peak,-5],[c*w*.359,peak,-4.987]);
          }
          for(let i=0;i<3;i++){
            const cx=(rng()-.5)*w*.815;
            b.box(col,cx,height+1.65,-3-rng()*3.911,.816,4.879,.751);
          }
          const n=Math.max(1,Math.floor(w/3.085)),pitch=w/n;
          for(let i=0;i<n;i++){
            const u=(i-(n-1)/2)*pitch;
            b.face(windowGlass,u,1.446,.196,pitch*.841,2.705,.31,3);
            b.box(i%2===0?verdigris:copper,u,2.773,.531,pitch*.908,.171,.852);
            for(let j=0;j<floors;j++){
              const h=4.99+j*3.081;
              (rng()<.126?warm:units).push([x-.135*d,quay+h,mid+u*d,yaw]);
              if(!row&&rng()<.44){
                b.box(render,u,h-1.147,.286,2.293,.163,.845);
                for(const f of sides)b.box(iron,u+f*.951,h-.56,.657,.068,1.112,.064);
                b.box(dark,u,h-.032,.666,2.107,.061,.073);
              }
            }
          }
        });
      }
    }
  }
  // Spacious streets beyond the retaining wall, with tiled roof ridges,
  // dormers, chimneys and rows of casements in the distance.
  for(const d of sides){
    for(let row=0;row<2;row++){
      for(let i=0;i<15;i++){
        const x=(i-7)*13.663+(row?4:0),z=d*(95.7+row*16.032+rng()*5.49);
        const w=10.773+rng()*2.713,h=6.714+row*6.853+rng()*6.274;
        const m=town[Math.floor(rng()*8)];
        farHouse(front,x,z,d,w,h,m,shades[Math.floor(rng()*shades.length)]);
        for(const xx of [-3.95,-1.247,1.247,3.95]){
          for(let yy=7.636;yy<h+4.785;yy+=3.065)(rng()<.09?warm:units).push([x+xx,yy,z-d*.028,d===1?Math.PI:0]);
        }
      }
    }
  }
  front.build('Aurelia · the ochre district',p);
  windows.build('Casements beside the Lume',p,units);
  lightWindows.build('Lit apartments',p,warm);
  const far=e.kit();
  for(const d of sides){
    for(let j=0;j<52;j++){
      const h=6+rng()*26.762,x=d*(98+rng()*62),z=(rng()-.5)*154;
      const w=5.743+rng()*11.364;
      far.box(town[j%8],x,quay+h/2,z,w,h,9.745);
      for(let t=2.724;t<h;t+=3.44)far.box(slate,x,t+quay,z,w+.088,.862,9.932);
    }
    // Irregular folded hills. These are lit world-space surfaces.
    far.grid(mat(0x566967,'cement',14.17,.923),64,5,(u,v,i,j)=>{
      const z=(u-.5)*296,top=32+8*Math.sin(u*21.87)+5*Math.sin(u*42.77+.442)+2.62*rng();
      return {p:[d*(124+v*72+rng()*7.12),mix(-13,top,v),z],u:u*103,v:v*33};
    });
  }
  far.build('Backdrop hills · terraced neighbourhoods',p);
}

// The botanic conservatory appears on posters below Central Plaza.
// Three offset copper-framed lanterns overlook the water gardens.
function glasshouse(e,p,rng){
  const k=e.kit();
  const panes=[0x579598,0x71a9a7,0x88bab4,0x86a9ab,0x6da5a3].map(c=>mat(c,'enamel',1.5,.189,.395));
  k.box(chalk,53.809,quay+.961,-24.59,21.531,1.924,62.79,.145);
  k.box(stone,53.809,quay+1.644,-24.59,21.889,.261,63.087,.043);
  k.box(verdigris,52.911,quay+3.22,-24.39,14.338,3.06,61.556);
  for(let i=0;i<13;i++)k.box(chalk,42.951-i*.357,quay+1.937-.149*i,-24.59,.476,.234,11.155,.026);
  for(const [z,r,h,stretch,n] of [[-45.69,8.129,10.664,.925,24],[-4.02,8.862,12.149,.927,24],[-24.54,12.75,21.682,.921,36]]){
    const profile=[[0,1],[.22,.997],[.359,1.054],[.473,1.063],[.57,1.01],[.687,.861],[.796,.585],[.867,.337],[.917,.247],[.975,.179],[1,.061]];
    const pt=(u,i,offset=0)=>{
      const [y,a]=profile[i];
      return [54.795+(r*a+offset)*Math.cos(u),quay+1.916+y*h,z+(r*a+offset)*Math.sin(u)*stretch];
    };
    for(let j=0;j<n;j++){
      const a=j/n*TAU,b=(j+1)/n*TAU;
      for(let i=0;i<profile.length-1;i++){
        const tile=panes[Math.floor(rng()*panes.length)];
        const A=pt(a,i),B=pt(b,i),C=pt(b,i+1),D=pt(a,i+1);
        k.quad(i===0?windowGlass:i===8?lit:tile,A,B,C,D);
        const width=(j%3?.049:.112)*(n/36);
        k.rod(j%3?rib:verdigris,pt(a,i,.014),pt(a,i+1,.014),width,5,false);
        k.rod(i===1||i===3?copper:rib,pt(a,i,.042),pt(b,i,.042),i===1||i===3?.138:.043,5,false);
        if(i<4&&j%3===0)k.rod(brass,pt(a,i,.108),pt(a,i+1,.108),.038,4,false);
        if(i===0){
          k.rod(chalk,pt(a,0,.033),pt(a,1,.033),.206,7,false,.145);
          const top=pt(a,1,.043),right=pt(b,1,.043);
          k.rod(copper,top,right,.181,7,false);
          k.rod(rib,pt((a+b)*.5,0,.018),pt((a+b)*.5,1,.018),.05,5,false);
          const row=q=>[q[0],quay+3.623,q[2]];
          k.rod(brass,row(top),row(right),.035,5,false);
        }
      }
    }
    const apex=quay+1.916+h;
    k.lathe(copper,54.795,apex,z,[[-.11,1.361],[.131,1.163],[.376,.438],[1.136,.314],[1.441,.094],[2.843,.037]],16);
    k.ellipsoid(lit,54.795,apex+2.924,z,.167,.161,.167,8);
  }
  for(const f of sides)for(let i=0;i<4;i++){
    const x=40.38,z=-24.59+f*(8.322+i*3.611);
    k.box(render,x,quay+.385,z,2.229,.764,3.596);
    k.ellipsoid(treetop[3],x,quay+1.512,z,.791,1.948,.831,8);
  }
  for(const dir of sides){
    for(const z of [-7.09,-2.33,2.33,7.09]){
      const a=-24.61+dir*17.307+z;
      k.box(chalk,45.492,quay+2.866,a,.379,1.965,.372);
      k.box(copper,45.492,quay+3.85,a,.581,.193,.597);
      k.ellipsoid(lit,45.492,quay+4.167,a,.248,.358,.247,9);
    }
  }
  k.local(41.337,1.267,-24.59,-HALF,b=>{
    b.panel(copper,0,0,0,10.014,1.816,.26,.18);
    b.face(e.art.get('botanica'),0,0,.157,9.846,1.617,.101);
    for(const x of [-4.49,4.49]){
      b.box(rib,x,-1.558,-.133,.185,2.506,.234);
      b.box(verdigris,x,-2.43,-.11,.376,.69,.397);
    }
  });
  k.build('Glasshouse · three lanterns',p);
}
export function hull(k,hue,l,w,h){
  const sample=(u,v)=>{
    const a=Math.PI*(u*2-1);
    const s=Math.sin(a),c=Math.cos(a);
    const broad=1-.297*Math.max(0,c);
    return {p:[w*.5*s*broad*(.697+v*.302),h*(v-.314+.116*c*c),l*.5*c*(.917+.083*v)],u:u*l*1.97,v:v*h};
  };
  k.grid(hue,32,3,sample);
  k.grid(white,32,1,(u,v)=>sample(u,.841+v*.13));
  k.grid(dark,32,1,(u,v)=>sample(u,.276+v*.037));
  k.grid(render,32,1,(u,v)=>{
    const a=sample(u,1);
    return {p:[a.p[0]*(1-v),a.p[1],a.p[2]],u:u*l,v};
  });
}
function marina(e,p,rng,motion){
  const boats=[];
  for(let i=0;i<11;i++){
    const k=e.kit(),len=6.774+rng()*5.747;
    const side=i<5?1:-1;
    const z=side>0?[-52,-46,5,12.381,23.115][i]:[-42.47,-13,-7.511,.906,9.42,19.7][i-5];
    hull(k,i%3?white:navy,len,2.697,1.285);
    k.rod(steel,[0,.812,-.347],[0,10.733,-.347],.044,6,false);
    for(const f of sides)k.rod(iron,[0,9.87,-.347],[0,.911,f*len*.463],.013,4,false);
    k.box(white,0,.996,-.968,1.931,.731,len*.357,.096);
    k.box(windowGlass,0,1.161,-.968,1.942,.181,len*.362);
    k.rod(dark,[0,2.04,-.347],[0,2.04,-len*.39],.057,6,false);
    k.rod(i%2?navy:ochre,[0,2.144,-.38],[0,2.144,-len*.38],.144,6,false);
    if(i%4===2){
      k.grid(sail,5,7,(u,v)=>({p:[Math.sin(u*Math.PI)*(.51-.49*v),2.131+v*7.964,-.322-len*.363*u*(1.01-v)],u:u*3,v:v*7}));
      k.grid(opal,4,5,(u,v)=>({p:[Math.sin(u*Math.PI)*(.314-.31*v),1.39+v*7.718,-.244+len*.468*u*(1.03-v)],u:u*3,v:v*7}));
    }
    const b=k.build('Marina · moored sloops',p);
    b.position.set(side*(26.894-len*.5-rng()*2),TIDE,z);
    b.rotation.y=side*HALF+(rng()-.5)*.618;
    boats.push(b);
  }
  const k=e.kit();
  hull(k,navy,13.33,3.64,1.512);
  k.box(white,0,1.935,-.136,2.891,1.776,8.058,.19);
  k.box(windowGlass,0,2.199,-.136,2.966,.914,8.105,.102);
  k.box(ochre,0,2.881,-.126,3.213,.233,8.626,.085);
  k.box(white,0,3.071,-2,1.421,.338,2.41,.101);
  for(let j=0;j<9;j++)k.box(white,0,2.178,-4.068+j*.988,2.993,.993,.071);
  for(const d of sides){
    k.rod(white,[d*1.349,1.21,-4.225],[d*1.019,1.21,-5.294],.051,6);
    k.box(lit,d*1.471,1.271,-.372,.051,.101,7.69);
  }
  for(const d of sides)k.rod(steel,[.481,3.077,.447*d],[.481,4.071,.447*d],.031,5,false);
  const ferry=k.build('Lume · electric launch',p);ferry.rotation.y=HALF;
  ferry.traverse(o=>{o.userData.moving=true});
  // A launch travels between the two pier heads. It turns on a shallow arc.
  motion.push(t=>{
    const a=t*.083+.972,x=18.39*Math.cos(a);
    ferry.position.set(x,TIDE+.079*Math.sin(t*1.373),-23.931+5.707*Math.sin(a));
    ferry.rotation.y=Math.atan2(-18.39*Math.sin(a),5.707*Math.cos(a));
    ferry.rotation.z=Math.cos(t*1.373)*.024;
    for(let i=0;i<boats.length;i++){
      const b=boats[i];
      b.position.y=TIDE+.074*Math.sin(t*1.914+i);
      b.rotation.z=.039*Math.sin(t*.917+i*1.721);
    }
  });
}
export function createBasin(e){
  const rng=random(73862),parent=e.group('The Lume basin'),motion=[];
  parent.position.z=LUME;
  embankments(e,parent);viaduct(e,parent);promenade(e,parent);
  townscape(e,parent,rng);glasshouse(e,parent,rng);
  planting(e,parent,rng);marina(e,parent,rng,motion);
  const water=tidalWater(e,TIDE);
  parent.add(water);
  parent.visible=false;
  return {parent,motion,water};
}
