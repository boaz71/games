import {mat,white,light,brass,iron,glass,black} from './materials.js';
import {HALF,TAU,sides,seq,random,mix} from './math.js';
import {cup} from './furniture.js';

const cast=mat(0x22483f,'enamel',.58,.35,.447);
const jade=mat(0x47766a,'satin',.827,.498,.432);
const teak=mat(0xc59b71,'oak',1.177,.513,.121);
const bar=mat(0x83563d,'oak',1.43,.536,.165);
const copper=mat(0xe4934b,'satin',.769,.376,.63);
const limestone=mat(0xeed3a9,'stone',1.473,.411,.12);
const linen=mat(0xffebbf,'twill',.59,.668);
const lamp=light(0xffd08a,3.442);
const moss=mat(0x516b24,'twill',.547,.716);
const cloth=[0x8d3926,0x396c4d,0x7d455a,0x293f58,0x97522e,0x307470].map(c=>mat(c,'twill',.64,.72));
const crock=mat(0xf0d5b6,'porcelain',1.18,.312);
const wall=mat(0xb58160,'brick',2.167,.758);
const centre=38.52;
const rack=5.76;
export const stalls=[
  {x:34.496,z:9.435,id:0}, {x:42.544,z:9.435,id:1},
  {x:34.496,z:3.145,id:2}, {x:42.544,z:3.145,id:4},
  {x:34.496,z:-3.145,id:3},{x:42.544,z:-3.145,id:0},
  {x:34.496,z:-9.435,id:1},{x:42.544,z:-9.435,id:2}
];

function hall(e,s){
  const structure=e.kit(),ribs=e.kit(),pillar=e.kit(),lamps=e.kit();
  const y=x=>4.978+(1-(x/6.313)**2)*2.759;
  const skin=(m,start,end,z,d,up)=>structure.grid(m,18,1,(u,v)=>{
    const x=mix(start,end,u);
    return {p:[x,y(x)+up,z+d*v],u:x*1.183,v:d*v};
  });
  // The market roof has a broad glazed ridge, open gables and exposed
  // riveted trusses. Warm pendant pools alternate down the central aisle.
  const parent=e.group('Mercato di Orlo',s.parent);parent.position.x=centre;
  for(const f of sides){
    skin(jade,f*3.117,f*6.502,-13.46,26.92,0);
    skin(glass,0,f*3.117,-13.46,26.92,0);
    for(const x of seq(.002,6.479,.613))structure.box(cast,x*f,y(x)+.014,0,.082,.121,26.94);
    structure.box(copper,f*6.499,y(6.5),0,.114,.198,26.982);
    structure.box(cast,rack*f,4.486,0,.193,.31,26.325);
    structure.box(copper,rack*f,4.463,0,.213,.048,26.338);
    const z=f*13.137;
    structure.local(0,4.48,z,f>0?0:Math.PI,k=>{
      k.box(cast,0,0,0,11.621,.231,.193);
      k.box(brass,0,.015,.097,11.65,.038,.028);
      for(const u of sides){
        k.rod(copper,[u*2.282,.069,0],[u*2.282,1.16,0],.041,8,false);
        k.tube(cast,[[5.72*u,-1.52,0],[5.477*u,-.874,0],[4.823*u,-.311,0],[3.642*u,-.018,0]],.068,12,7);
        k.rod(cast,[u*3.989,.1,0],[u*3.989,2.112,0],.069,9,false);
      }
      k.panel(cast,0,.789,.089,6.051,1.153,.213,.131);
      k.face(e.art.get('marketHall'),0,.771,.206,5.963,1.021);
      k.local(0,.771,-.027,Math.PI,q=>q.face(e.art.get('marketHall'),0,0,0,5.963,1.021));
      k.rod(brass,[0,2.04,-.046],[0,2.04,.086],.611,23);
      k.face(e.art.get('cityMetro'),0,2.044,.09,1.111,1.111,.55);
    });
  }
  structure.build('Market Hall · copper wings and clerestory',parent);
  for(const shift of [0,-.239]){
    ribs.tube(cast,seq(-6.461,6.465,.38).map(x=>[x,y(x)+shift,0]),.072,42,7);
  }
  for(let j=-11;j<12;j++){
    const x=j*.533;
    ribs.rod(cast,[x,y(x)-.251,0],[x+.52,y(x+.52),0],.022,5,false);
  }
  for(const f of sides){
    ribs.tube(cast,[[rack*f,3.427,0],[5.491*f,4.138,0],[4.269*f,5.11,0],[2.78*f,6.669,0]],.078,12,7);
    ribs.rod(cast,[0,5.49,0],[f*5.08,5.49,0],.034,8);
    ribs.rod(copper,[f*1.759,5.499,0],[f*1.759,7.506,0],.024,7,false);
  }
  ribs.rod(cast,[0,5.434,0],[0,7.761,0],.048,8);
  ribs.build('Market Hall · riveted iron arches',parent,seq(-12.58,12.58,3.145).map(z=>[0,0,z]));
  const positions=[];
  for(const f of sides)for(const z of seq(-12.58,12.58,6.29)){
    const x=f*rack;
    positions.push([x,0,z]);s.blocks.push({x:x+centre,z,r:.267});
  }
  pillar.lathe(cast,0,0,0,[[0,.29],[.137,.296],[.197,.249],[.552,.217],[.61,.189],[.784,.153],[3.896,.129],[3.992,.176],[4.168,.214],[4.249,.311],[4.49,.312],[4.62,.151],[5.429,.156]],14);
  for(const y of [.622,3.955,4.187])pillar.rod(brass,[0,y,0],[0,y+.039,0],y>4?.245:.179,14,false);
  pillar.shade(0,.015,0,1.433,1.424,.683);
  pillar.build('Market Hall · fluted supports',parent,positions);
  lamps.rod(cast,[0,4.222,0],[0,5.59,0],.017,7,false);
  lamps.lathe(copper,0,0,0,[[4.084,.286],[4.139,.284],[4.24,.163],[4.311,.062]],12);
  lamps.ellipsoid(lamp,0,4.02,0,.148,.174,.148,12);
  lamps.build('Market Hall · pendants',parent,[-9.435,-6.29,-3.145,0,3.145,6.29,9.435].map(z=>[0,0,z]));
}

const ripe=[0xdf4231,0xe99425,0xffd13b,0x9cba4d,0xb73542,0xc69136,0xf6bd78].map(c=>mat(c,'',1,.407,.073,.089));
const petal=[0xecbe44,0xc04e6d,0xffdfb5,0xc68bdb,0xfc7041].map(c=>mat(c,'',1,.614,0,.168));
const spice=[0xad4320,0xf2ab2e,0xb79572,0x86935b,0x793f23].map(c=>mat(c,'twill',.137,.741));
const skin=mat(0xd9a669,'cement',.673,.728,.061,.098);
const leaf=mat(0x6b943f,'twill',.51,.699);
function flowers(k,x,z,rng,id){
  k.lathe(patina,x,.931,z,[[0,.107],[.03,.102],[.267,.149],[.281,.152],[.294,.134]],9);
  for(let i=0;i<13;i++){
    const radius=rng()*.149,a=i*2.4;
    const u=x+Math.cos(a)*radius,v=z+Math.sin(a)*radius,h=1.312+rng()*.283;
    k.rod(moss,[x,.994,z],[u,h,v],.006,4,false);
    k.local(u,h,v,a,b=>{
      b.quad(leaf,[0,-.146,.007],[.06,-.108,.052],[.106,-.019,.077],[.021,-.061,.02]);
      const col=petal[(id+(i%3===0?1:0))%5];
      for(let j=0;j<7;j++)b.local(0,0,0,j*TAU/7,q=>{
        q.quad(col,[0,0,0],[.03,.007,.047],[.009,.024,.076],[-.02,.014,.051]);
      });
      b.rod(ripe[1],[0,-.01,0],[0,.015,0],.024,6,false);
    },rng()-.5,.61*(rng()-.5));
  }
}
const patina=mat(0x39776d,'satin',.547,.421,.581);
function tray(k,e,i,id,rng){
  const x=(i-2)*.898;
  k.local(x,.956,.842,0,q=>{
    q.box(bar,0,0,0,.856,.035,.584);
    for(const f of sides){
      q.box(teak,f*.413,.075,0,.031,.152,.578);
      for(const y of [.045,.117])q.box(teak,0,y,f*.286,.856,.054,.022);
    }
    if(id===1){
      for(let v=-1;v<=1;v++)for(let u=-2;u<=2;u++){
        const r=.074+.013*rng(),dx=u*.151+.009*rng(),dz=v*.168;
        q.ellipsoid(ripe[i],dx,.089,dz,r,r*.93,r,8);
        if(u<2&&v<1){
          q.ellipsoid(ripe[i],dx+.084,.201,dz+.081,r,r*.954,r,8);
          q.quad(moss,[dx+.082,.262,dz+.076],[dx+.112,.297,dz+.113],[dx+.165,.295,dz+.1],[dx+.112,.271,dz+.065]);
        }
      }
    }else if(id===0){
      for(let j=0;j<4;j++){
        const x=(j-1.5)*.174;
        q.ellipsoid(j%2?skin:ripe[5],x,.144,0,.084,.081,.255,9);
        for(const v of [-.13,0,.13])q.local(x,.219,v,.361,p=>p.box(ripe[6],0,0,0,.093,.008,.012));
      }
    }else{
      const tint=id===4?spice[i]:spice[(i+2)%5];
      q.ellipsoid(tint,0,.062,-.016,.427,.191,.292,10);
      for(let j=0;j<8;j++)q.ellipsoid(tint,(rng()-.5)*.386,.232,(rng()-.5)*.11,.028,.013,.029,4);
      q.rod(brass,[0,.213,0],[.247,.356,-.017],.011,6);
      q.ellipsoid(iron,0,.223,.014,.058,.018,.046,7);
    }
    q.local(0,.162,.301,0,p=>{
      p.panel(cast,0,0,0,.213,.119,.013,.006);
      p.face(e.art.get('price'+((i+id)%4)),0,0,.008,.196,.103);
    },-.31);
  },.197);
}
function marketStall(e,s,spot,rng){
  const {x,z,id}=spot,f=x<centre?1:-1;
  const k=e.kit(),m=cloth[id],yaw=f*HALF;
  k.box(bar,0,.464,.851,4.728,.915,.668,.022);
  k.box(limestone,0,.92,.831,4.845,.083,.821,.023);
  k.box(bar,0,.408,-.97,4.651,.816,.521);
  k.box(teak,0,.856,-.954,4.734,.086,.627);
  for(let j=-11;j<=11;j++)k.box(teak,.198*j,.479,1.193,.189,.761,.024);
  k.box(m,0,.439,1.231,2.433,.616,.036);
  k.face(e.art.get('merchant'+id),0,.441,1.253,2.366,.581);
  for(const d of sides){
    k.box(brass,0,.438+.342*d,1.212,4.71,.041,.033);
    for(const u of sides){
      k.box(cast,2.279*d,1.356,u*.954,.078,2.697,.079);
      k.rod(brass,[d*2.275,1.871,u*.954],[d*2.275,1.981,u*.954],.063,8);
    }
    k.box(bar,2.268*d,.441,0,.133,.871,1.818);
    k.rod(bar,[d*2.272,2.419,-1.296],[d*2.272,2.859,0],.054,8);
    k.rod(bar,[d*2.272,2.859,0],[d*2.272,2.406,1.392],.054,8);
  }
  for(const j of [-2,-1,0,1,2]){
    const x=.925*j;
    k.rod(cast,[x,2.272,.452],[x,2.721,.452],.009,5,false);
    k.lathe(copper,x,0,.452,[[2.201,.121],[2.26,.094],[2.314,.021]],8);
    k.ellipsoid(lamp,x,2.183,.451,.066,.076,.066,7);
  }
  for(let i=0;i<17;i++){
    const a=(i-8.5)*.289,b=a+.289,m2=i%2===0?m:linen;
    for(const dir of sides)k.quad(m2,[a,2.884,0],[b,2.884,0],[b,2.421,1.432*dir],[a,2.421,1.432*dir]);
    k.quad(m2,[a,2.421,1.432],[b,2.421,1.432],[b,2.283,1.449],[a,2.283,1.449]);
    k.face(m2,(a+b)/2,2.287,1.447,.289,.154,.074,3);
  }
  k.box(black,0,2.579,1.528,2.432,.614,.089);
  k.face(e.art.get('merchant'+id),0,2.579,1.576,2.377,.583);
  for(let j=0;j<5;j++){
    const x=(j-2)*.896;
    if(id===2){
      for(const a of [-.237,.086,.294])flowers(k,x+a,.871+.136*Math.cos(a*13),rng,j);
      k.face(e.art.get('price'+(j%4)),x,1.038,1.212,.158,.077);
    }else if(id===3){
      for(const a of [-.221,0,.221])cup(k,x+a,.966,.94+.092*Math.sin(7*a));
      k.lathe(crock,x,.964,.649,[[0,.073],[.251,.081],[.304,.091],[.339,.068]],9);
    }else tray(k,e,j,id,rng);
    for(let h=0;h<2;h++){
      const y=.979+.531*h;
      k.box(teak,x,y,-.927,.836,.081,.474);
      for(let a=0;a<4;a++){
        const dx=x+(a-1.5)*.172,height=.16+rng()*.196;
        k.lathe(id===2?patina:ripe[Math.floor(rng()*6)],dx,y+.041,-.919,[[0,.071],[height*.761,.068],[height*.89,.042],[height,.037]],7);
        k.rod(brass,[dx,y+.032+height,-.919],[dx,y+.067+height,-.919],.038,7);
        k.face(linen,dx,y+.122,-.848,.102,.083);
      }
    }
  }
  k.shade(0,.015,0,7.144,4.157,.52);
  k.shade(0,.018,.93,6.718,1.644,.664);
  const root=k.build('Market stall · '+id,s.parent);
  root.position.set(x,0,z);root.rotation.y=yaw;
  s.blocks.push({x,z,halfX:1.268,halfZ:2.388});
  for(const dz of [-1.49,0,1.49])s.items.push({x:x+1.258*f,z:z+s.z+dz,action:'merchant'+id});
}
export function tradingHall(e,s){
  const rng=random(51353);
  hall(e,s);
  for(const spot of stalls)marketStall(e,s,spot,rng);
}
