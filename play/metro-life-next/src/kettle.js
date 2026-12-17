import {TAU,HALF,sides,range,seq,random,mix,clamp} from './math.js';
import {mat,light,brass,steel,iron,chrome,white,black,rubber,glass,navy} from './materials.js';
import {cup} from './furniture.js';

// Kettle & Co., a free-standing racetrack-shaped island facing the promenade.
// Its front is local +Z and its centre is 15.31 m from the track centreline.
const wood=mat(0xc59b74,'oak',[.839,2.618],.509,.041);
const pale=mat(0xcda27a,'oak',[1.431,2.806],.447,.08);
const walnut=mat(0x845e42,'oak',[.981,2.683],.512,.027);
const cocoa=mat(0x4d2e20,'enamel',1.188,.469,.137);
const stone=mat(0x392e29,'stone',.81,.254,.076);
const cream=mat(0xfff9df,'porcelain',1.21,.272,.02);
const amber=mat(0xa35821,'enamel',.29,.272,.115);
const coffee=mat(0x522918,'cement',.31,.77);

const lamp=light(0xffce87,4.113);
const warm=light(0xffc478,2.681);
const teal=mat(0x477674,'enamel',1,.346,.03);
const center=[15.31,0,2.19],half=2.973,R=2.621;
let rng=random(1765);
const green=[0x506624,0x608032,0x314b20,0x839744,0x788b35,0x274733].map(c=>mat(c,'twill',.491,.616,.037));
function tangent(u,r=R){
  const straight=half*2,total=TAU*R+straight*2;
  let d=u*total;
  if(d<straight)return [d-half,r,0];
  d-=straight;
  if(d<Math.PI*R){const a=d/R;return [half+r*Math.sin(a),r*Math.cos(a),a]}
  d-=Math.PI*R;
  if(d<straight)return [half-d,-r,Math.PI];
  d-=straight;
  const a=Math.PI+d/R;
  return [-half+r*Math.sin(a),r*Math.cos(a),a];
}
function wrap(k,m,y0,y1,a,b=a){
  k.grid(m,128,1,(u,v)=>{
    const [x,z]=tangent(u,mix(a,b,v));
    return {p:[x,mix(y0,y1,v),z],u:u*28.362,v:mix(y0,y1,v)};
  });
}
function fill(k,m,y,r){
  k.grid(m,128,1,(u,v)=>{
    const [x,z]=tangent(u,r);
    return {p:[v*x,y,v*z],u:v*x,v:v*z};
  });
}
function shell(e,p){
  const k=e.kit();
  wrap(k,stone,.011,.138,R-.066);
  wrap(k,brass,.136,.159,R-.041,R);
  wrap(k,walnut,.157,.972,R-.022);
  wrap(k,warm,.966,.986,R+.019);
  wrap(k,brass,.986,1.01,R+.083);
  wrap(k,stone,1.01,1.067,R+.084);
  wrap(k,stone,1.067,1.087,R+.084,R+.061);
  wrap(k,stone,1.086,1.087,R+.061,R-.668);
  wrap(k,walnut,.021,1.087,R-.668);
  fill(k,stone,.026,R);
  // The back half of the kiosk is enclosed in ribbed timber.
  k.box(walnut,0,1.865,-1.261,7.212,2.111,1.846,.073);
  k.box(walnut,0,2.286,-.318,7.427,1.483,.165);
  for(const d of sides){
    k.rod(brass,[(half+R-.367)*d,.991,.015],[(half+R-.367)*d,2.906,.015],.057,12);
    k.rod(brass,[d*half,1.028,2.212],[d*half,2.957,2.212],.043,10);
    k.rod(black,[d*half,1.079,2.212],[d*half,1.143,2.212],.067,12);
  }
  k.box(wood,0,1.855,-2.357,half*2+.056,1.84,.495);
  for(const d of sides) {
    k.grid(walnut,30,1,(u,v)=>{
      const a=u*HALF;
      return {p:[d*(half+(R-.19)*Math.sin(a)),1.076+v*1.773,-(R-.19)*Math.cos(a)],u:u*4.044,v:v*1.81};
    });
    k.local(d*1.444,1.924,-R-.019,Math.PI,b=>{
      b.panel(brass,0,0,0,1.851,.795,.055,.099);
      b.face(e.art.get(d<0?'cafeMenu':'patisserie'),0,0,.043,1.786,.722,.073);
    });
  }
  wrap(k,brass,2.791,2.842,R+.097);
  wrap(k,warm,2.842,2.876,R+.092);
  wrap(k,cocoa,2.876,3.772,R+.124);
  wrap(k,brass,3.77,3.821,R+.161);
  wrap(k,walnut,3.821,4.144,R+.125);
  wrap(k,brass,4.139,4.185,R+.154);
  fill(k,walnut,2.798,R+.155);fill(k,coffee,4.164,R+.154);
  for(const d of sides){
    k.local(0,3.322,d*(R+.142),d>0?0:Math.PI,b=>{
      b.face(e.art.get('kettle'),0,0,.018,4.504,.799,.029);
    });
    // The fascia bends continuously around both ends, including the type.
    k.grid(e.art.get('kettle'),27,2,(u,v)=>{
      const a=HALF*d+(u-.5)*1.156;
      return {p:[half*d+(R+.142)*Math.sin(a),mix(3.621,3.011,v),(R+.142)*Math.cos(a)],u,v};
    });
  }
  k.shade(0,.014,0,15.122,7.224,.85);
  for(const x of [-3.58,0,3.58])k.shade(x,.015,0,7.292,6.883,.777);
  k.build('Kettle & Co. · island',p);
  const f=e.kit();
  f.box(wood,0,.574,0,.057,.788,.064);
  f.box(pale,0,.574,.029,.052,.779,.014);
  f.box(brass,0,3.964,0,.041,.31,.026);
  f.build('Curved oak counter fluting',p,range(389,j=>{
    const [x,z,yaw]=tangent(j/389);return [x,0,z,yaw];
  }));
}
function garlands(e,p) {
  const clusters=[],simplified=[];
  for(let j=0;j<3;j++){
    const k=e.kit(),far=e.kit();
    for(let stem=0;stem<4;stem++){
      const length=.427+rng()*(j===0?1.11:.543);
      const sx=(rng()-.5)*.53,dir=(rng()-.5)*.46,phase=rng()*TAU;
      function vine(t){
        return [sx+t*dir+.092*Math.sin(phase+t*5.124),.2*Math.sin(t*4.5)-length*t,.088+.16*Math.sin(t*2.415)+.049*Math.sin(phase+t*12.6)];
      }
      k.tube(green[2],range(7,m=>vine(m/6)),.0068,8,4);
      for(let i=0;i<17;i++){
        const t=(i+rng())/17;
        const w=(.043+rng()*.047)*(1-.33*t),len=w*(1.71+rng());
        const yaw=(rng()-.5)*1.919,pitch=-rng()*.919,roll=(i%2?1:-1)*(.507+rng()*.816);
        const m=green[Math.floor(rng()*green.length)];
        k.local(...vine(t),yaw,b=>{
          b.grid(m,2,3,(u,v)=>{
            const d=(u-.5)*2;
            return {p:[w*d*Math.pow(Math.sin(Math.PI*v),.668),-v*len,.065*v*(2-v)+.033*d*d],u:u*w,v:v*len,ao:.715+.285*v};
          });
        },pitch,roll);
        far.local(...vine(t),yaw,b=>b.quad(m,[0,0,0],[w,-len*.38,.032],[.13*w,-len,.048],[-w,-len*.41,.046]),pitch,roll);
      }
    }
    clusters.push(k);simplified.push(far);
  }
  const places=[[],[],[]];
  for(let j=0;j<63;j++) {
    const u=(j+.19)/63;
    const [x,z,yaw]=tangent(u,R+.127);
    const hanging=Math.abs(x)>2.749&&Math.abs(x)<4.675&&j%3===1;
    places[hanging?0:1+j%2].push([x,4.244+rng()*.156,z,yaw]);
  }
  for(let i=0;i<3;i++){
    const near=clusters[i].build('Cascading pothos',p,places[i]);
    const far=simplified[i].build('Cascading pothos · Far range',p,places[i]);
    e.lods.push({group:near,cutoff:16.5},{group:far,cutoff:16.5,far:true});
  }
}
function prep(e,p){
  const k=e.kit();
  k.box(walnut,0,.549,-.043,6.312,1.081,1.023,.011);
  k.box(cream,0,1.897,-.227,6.512,1.783,.052);
  k.box(stone,0,1.073,.021,6.37,.081,.885,.021);
  for(const x of [-1.13,1.13]){
    k.panel(cocoa,x,2.135,-.113,1.567,1.091,.131,.029);
    k.face(e.art.get(x<0?'patisserie':'cafeMenu'),x,2.134,-.04,1.515,1.044,.006);
    k.trim(brass,x,2.137,-.026,1.568,1.08,.023,.017);
  }
  for(const x of [-3.576,-2.113,2.113,3.576])k.box(walnut,x,1.935,.012,.086,1.895,.581,.011);
  const bags=[],packets=[],jars=[];
  for(const d of sides){
    const cx=2.842*d;
    for(const [i,y] of [1.151,1.533,1.918,2.303,2.686].entries()){
      k.box(wood,cx,y,.019,1.441,.057,.516,.014);
      k.box(brass,cx,y,.256,1.432,.066,.035);
      k.box(warm,cx,y-.038,.213,1.357,.025,.024);
      if(i===4)continue;
      const count=i===0?8:6;
      for(let j=0;j<count;j++){
        const x=cx+(j-.5*(count-1))*(1.22/count);
        const list=i===0?jars:(j+2*d+i)%3?bags:packets;
        list.push([x,y+.032,.021+.087*rng(),(rng()-.5)*.476]);
      }
    }
  }
  for(const [i,list] of [bags,packets].entries()){
    const b=e.kit(),color=i?teal:wood;
    b.box(color,0,.125,0,.154,.245,.128,.021);
    b.box(color,0,.263,-.004,.148,.049,.069,.013);
    b.box(brass,0,.26,.039,.138,.011,.009);
    b.face(e.art.get('beans'),0,.138,.067,.095,.117);
    b.build('House blend',p,list);
  }
  const jar=e.kit();
  jar.lathe(amber,0,0,0,[[0,.057],[.021,.064],[.194,.061],[.217,.039],[.239,.037]],12);
  jar.lathe(brass,0,0,0,[[.231,.041],[.254,.041],[.257,.001]],12);
  jar.face(e.art.get('beans'),0,.11,.062,.062,.084);
  jar.build('Syrup bottles',p,jars);
  // Brass three-group espresso machine, cup rail and two grinders.
  k.local(.068,1.116,.146,0,b=>{
    b.box(steel,0,.041,0,1.377,.082,.569,.028);
    b.box(cocoa,0,.267,-.142,1.278,.441,.281,.067);
    b.box(chrome,0,.418,.046,1.323,.236,.538,.066);
    b.box(iron,0,.507,.041,1.184,.091,.463,.027);
    b.box(brass,0,.442,.314,1.13,.112,.033,.019);
    for(const d of sides){
      b.box(cocoa,.634*d,.264,.014,.122,.473,.534,.057);
      b.rod(brass,[d*.573,.524,.24],[d*.573,.637,.24],.011,9);
      b.tube(chrome,[[d*.548,.345,.234],[d*.545,.263,.269],[d*.591,.127,.398]],.012,9,7);
    }
    b.rod(brass,[-.572,.637,.24],[.572,.637,.24],.013,9);
    for(const x of [-.346,0,.346]){
      b.rod(steel,[x,.246,.179],[x,.343,.179],.087,12);
      b.rod(iron,[x,.249,.179],[x,.287,.179],.093,12);
      b.rod(black,[x,.259,.237],[x-.043,.244,.491],.019,9);
      b.rod(warm,[x,.432,.332],[x,.432,.341],.028,12);
      for(let i=0;i<5;i++)b.box(black,x-.123+.061*i,.457,.339,.039,.022,.013,.004);
    }
    for(let i=0;i<36;i++)b.box(iron,-.548+.031*i,.084,.141,.018,.011,.247);
    for(const x of seq(-.47,.49,.147)){
      b.lathe(white,x,.55,.049,[[0,.062],[.019,.062],[.094,.044],[.098,.001]],9);
    }
  });
  for(const x of [-1.106,1.164])k.local(x,1.12,.129,0,b=>{
    b.box(steel,0,.045,0,.273,.09,.358,.025);
    b.box(black,0,.209,-.068,.204,.393,.217,.035);
    b.lathe(iron,0,.361,-.051,[[0,.111],[.086,.128],[.114,.081]],15);
    b.lathe(coffee,0,.453,-.051,[[0,.073],[.169,.132],[.303,.132],[.308,.001]],16);
    b.lathe(glass,0,.46,-.051,[[0,.081],[.128,.148],[.351,.149]],16);
    b.rod(rubber,[0,.814,-.051],[0,.844,-.051],.152,16);
    b.rod(chrome,[0,.278,.052],[0,.178,.173],.029,9);
  });
  k.build('Kettle & Co. · roastery',p);
}
function bakery(e,p){
  const k=e.kit();
  const crusts=[0xc58639,0xb16228,0xdb9b45,0x9c531f,0xe8af6c].map(c=>mat(c,'cement',.324,.724,.019));
  k.local(-1.807,1.092,2.28,0,b=>{
    b.box(brass,0,.044,0,2.013,.088,.617,.014);
    b.box(stone,0,.778,0,2.033,.069,.66,.017);
    for(const i of [0,1,2]){
      const y=.096+.221*i;
      b.box(stone,0,y,0,1.92,.034,.589);
      b.box(warm,0,y+.198,.221,1.929,.014,.037);
      b.box(brass,0,y,.301,1.949,.036,.023);
    }
    for(const d of sides){
      b.face(glass,0,.432,d*.313,1.964,.704);
      b.local(.988*d,.423,0,d*HALF,a=>a.face(glass,0,0,0,.613,.679));
      for(const q of sides)b.box(brass,d*.984,.429,q*.301,.04,.724,.041);
    }
    b.box(brass,.132,.424,.311,.027,.719,.033);
    for(const x of [-.672,0,.672])for(const y of [.215,.448,.665]){
      b.box(cream,x,y-.057,.273,.155,.077,.008);
      const card=x>.5||Math.abs(y-.448)<.05?1:y>.5?2:0;
      b.face(e.art.get('price'+card),x,y-.057,.279,.153,.073);
    }
  });
  k.build('Pastry counter · glass and brass',p);
  const roll=e.kit();
  for(let i=-3;i<=3;i++){
    const x=i*.026;
    roll.local(x,.041,.026-i*i*.005,0,b=>b.ellipsoid(crusts[(i+5)%3],0,0,0,.024,.044-.0028*i*i,.062-.003*i*i,8),0,-i*.144);
  }
  const bun=e.kit();
  bun.lathe(crusts[3],0,0,0,[[0,.037],[.062,.065],[.078,.06]],12);
  bun.ellipsoid(crusts[2],0,.081,0,.072,.051,.072,9);
  for(const d of sides)bun.ellipsoid(coffee,d*.039,.117,-.012,.011,.007,.012,6);
  const croissants=[],cakes=[];
  for(let i=0;i<3;i++)for(let j=0;j<8;j++)for(let r=0;r<2;r++){
    const x=-2.607+j*.227,y=1.217+i*.221,z=2.446-r*.271;
    (i===1||j>5?cakes:croissants).push([x,y,z,(rng()-.5)*.816]);
  }
  roll.build('Croissants',p,croissants,13);
  bun.build('Chocolate muffins',p,cakes,13);
}
function service(e,p){
  const k=e.kit();
  k.local(.106,1.09,2.322,0,b=>{
    b.box(black,0,.021,0,.497,.042,.273,.014);
    b.rod(iron,[0,.033,0],[0,.199,0],.061,9);
    b.local(0,.253,0,0,t=>{
      t.panel(black,0,0,0,.539,.344,.067,.022);
      t.face(e.art.get('kettle'),0,.01,.039,.41,.093,.006);
      t.face(e.art.get('cafeMenu'),0,0,-.039,.497,.316,.009);
    },.209);
    b.box(iron,.511,.043,.132,.173,.087,.198,.015);
    b.box(light(0x67f6be,1.669),.511,.077,.231,.111,.016,.01);
  });
  for(const x of [.987,1.165,1.341,2.077])cup(k,x,1.089,2.481);
  for(const x of [1.691,1.833,2.347]){
    for(let i=0;i<7;i++){
      const y=1.089+i*.027;
      k.lathe(white,x,y,2.12,[[0,.039],[.117,.051],[.122,.053],[.126,.047]],12);
    }
  }
  for(const x of [-3.032,-1.516,0,1.516,3.032]) {
    const y=2.369;
    k.rod(black,[x,y,2.349],[x,2.804,2.349],.01,8);
    k.rod(brass,[x,y+.066,2.349],[x,y+.214,2.349],.054,12);
    k.ellipsoid(lamp,x,y,2.349,.144,.133,.144,16);
    k.lathe(brass,x,y,2.349,[[.01,.147],[.051,.14],[.133,.072],[.138,.043]],16);
    k.glow(x,y,2.494,.936,.832,.633,0xffbe66);
  }
  k.build('Coffee bar · pendant lights',p);
}

export function kettle(e,s){
  rng=random(1765);
  const p=e.group('Kettle & Co.',s.parent);
  p.position.set(...center);p.rotation.y=HALF;
  shell(e,p);garlands(e,p);prep(e,p);bakery(e,p);service(e,p);
  s.blocks.push({x:center[0],z:center[2],halfX:R+.118,halfZ:half});
  for(const d of sides)s.blocks.push({x:center[0],z:center[2]+d*half,r:R+.151});
  for(const z of [.281,2.141,3.822])s.items.push({x:18.035,z:s.z+z,action:'coffee'});
}
