import {HALF,TAU,random,sides,seq,range} from './math.js';
import {mat,light,steel,iron,brass,chrome,rubber,white,glass,black,navy} from './materials.js';
import {tree} from './planting.js';
import {cup,luggage} from './furniture.js';

const maple=mat(0xe3ba86,'oak',[1.62,2.011],.414,.086);
const walnut=mat(0x945b39,'oak',[.842,1.772],.382,.037);
const ash=mat(0xc58b5c,'oak',[1.822,2.31],.433,.064);
const fine=mat(0xf9f6e9,'stone',[1.778,1.192],.217,.058);
const cladding=mat(0xc4c5c4,'satin',.847,.282,.62);
const dark=mat(0x35434b,'satin',.71,.339,.582);
const bronze=mat(0xb49064,'satin',.741,.293,.782);
const forest=mat(0x224a40,'enamel',.831,.419,.187);
const glow=light(0xffdfa4,1.924);
const soft=light(0xffe6b7,1.426);
const ink=mat(0x1b314d,'enamel',.81,.389,.25);
const signal=light(0x65efb3,1.641);
const potting=mat(0x35271c,'cement',.686,.969);
const shades=[0x6f9037,0x486635,0x3b5e38,0x436e34,0x819748,0x869753].map(c=>mat(c,'twill',.126,.693));

// Each planter has a fluted stone shell, brass rim, a raised tree crown and
// low foliage at eye level. These are fully rotatable pieces with solid bases.
function garden(e,s){
  const rng=random(764);
  const groups=[
    [[21.747,1.703],[21.816,16.415],[21.713,25.36],[21.831,-4.915],[21.92,-19.132],[21.712,-34.633]],
    [[30.382,-5.631],[30.512,7.958],[30.449,18.622],[30.442,30.861],[30.695,-21.19]],
    [[12.56,-8.441],[12.466,8.41],[12.541,-23.452],[12.466,29.708],[16.931,-32.592],[23.802,35.371]]
  ];
  for(const [j,locations]of groups.entries()){
    const k=e.kit(),r=[.487,.414,.433][j],h=[.72,.64,.84][j];
    k.lathe(dark,0,0,0,[[.013,r*.687],[.087,r*.728],[.118,r*.797]],24);
    k.lathe(j===1?forest:fine,0,0,0,[[.081,.753*r],[.102,r*.782],[h-.054,r],[h-.016,r*.992],[h-.012,.851*r],[h-.077,r*.849]],30);
    k.lathe(bronze,0,0,0,[[h-.083,r*.998],[h-.062,r*1.011],[h-.031,r*1.012],[h-.024,r*.986]],30);
    k.lathe(potting,0,0,0,[[h-.07,.917*r],[h-.07,.001]],22);
    k.shade(0,.013,0,r*4.97,r*4.97,.553);
    k.shade(0,.018,0,r*2.96,r*2.96,.764);
    k.local(0,h-.07,0,1.792*j,b=>tree(b,rng,[3.28,2.656,2.571][j],j===1,true));
    for(let i=0;i<127;i++){
      const a=i*2.399;
      const start=r*.681*rng(),l=.189+.327*rng(),w=.031+.045*rng();
      const leaf=shades[Math.floor(rng()*shades.length)];
      k.local(Math.sin(a)*start,h-.128,Math.cos(a)*start,a,b=>{
        b.grid(2===j&&i%41===0?bronze:leaf,2,4,(u,v)=>{
          const end=v*(.424+rng()*0.009);
          const dx=(u-.5)*2*w*Math.sin(v*3.05);
          return {p:[dx,l*Math.sin(v*1.932)-.162*v**3-.183*dx*dx/w,end-.117*Math.sin(v*2.67)],u:u*w,v:v*l};
        });
      },(rng()-.449)*.86);
    }
    const places=locations.map(([x,z])=>[x,0,z,rng()*TAU]);
    k.build('Terminal garden · bay '+(j+1),s.parent,places);
    for(const [x,z]of locations)s.blocks.push({x,z,r});
  }
}
// Freestanding station bookseller with double-sided displays, a working
// counter and a newspaper stack. Use one copy of the shelf per side.
function bookseller(e,s){
  const p=e.group('Folio bookstall',s.parent);
  p.position.set(15.28,0,24.964);
  const k=e.kit(),b=e.kit(),a=e.kit();
  const rng=random(273),hue=[0x854c34,0x586e72,0x264341,0x827240,0xb78961,0x243653,0xf9e2b8,0xbf6527,0x68504d].map(n=>mat(n,'polymer',.201,.573));
  // The north end of the counter opens to the hall.
  k.box(dark,0,.089,0,3.206,.186,5.433,.036);
  k.box(ash,0,1.398,-.797,2.721,2.483,3.613,.043);
  // A compact display behind the bookseller, with book spines and a
  // recessed reading lamp in place of a blank wood panel.
  k.box(walnut,0,1.783,1.024,2.446,1.344,.091,.028);
  for(const d of sides)k.box(maple,d*1.173,1.764,1.117,.06,1.282,.262,.006);
  for(let j=0;j<3;j++){
    const y=1.176+.418*j;
    k.box(ash,0,y,1.138,2.274,.041,.262,.006);
    k.box(bronze,0,y,1.269,2.263,.024,.01);
    k.box(soft,0,y+.368,1.212,2.239,.012,.058);
    for(let t=0;t<4;t++){
      const x=-1.007+t*.589;
      k.box(fine,x,y+.17,1.144,.184,.281,.144);
      k.face(e.art.get('read'+(t+2*j)%4),x,y+.172,1.218,.188,.285);
      for(let m=0;m<6;m++){
        const dx=x+.133+m*.054,h=.231+.078*rng();
        k.box(hue[Math.floor(rng()*hue.length)],dx,y+.023+h/2,1.128,.052,h,.184);
        k.box(bronze,dx,y+.023+h*.71,1.227,.041,.009,.012);
      }
    }
  }
  k.box(forest,0,3.107,0,3.694,.863,5.91,.133);
  for(const y of [2.764,3.477])k.box(bronze,0,y,0,3.702,.036,5.925,.016);
  k.box(maple,0,2.708,0,3.59,.131,5.842,.056);
  for(const d of sides){
    k.local(d*1.852,3.117,0,d*HALF,q=>q.face(e.art.get('folio'),0,0,.008,2.674,.691,.027));
    k.local(0,3.117,d*2.966,d>0?0:Math.PI,q=>q.face(e.art.get('folio'),0,0,.007,2.674,.691,.027));
    k.box(glow,0,2.638,d*2.741,3.074,.02,.063);
    k.box(glow,d*1.632,2.638,0,.064,.02,5.214);
    k.box(ash,d*1.464,1.392,2.571,.124,2.615,.159,.011);
    k.box(bronze,d*1.452,1.396,2.639,.052,2.622,.045);
    k.box(walnut,d*1.426,.516,1.74,.211,.887,1.963,.041);
    k.box(fine,d*1.411,.99,1.857,.441,.066,1.791,.014);
    k.box(forest,d*1.432,.521,1.562,.227,.645,.887);
    k.box(bronze,d*1.434,.206,1.749,.235,.025,1.843);
    k.local(d*1.582,.57,1.796,d*HALF,q=>q.face(e.art.get('folio'),0,0,.004,1.168,.303,.006));
    k.rod(dark,[d*1.131,2.647,1.915],[d*1.131,2.301,1.915],.008,7);
    k.lathe(bronze,d*1.131,2.194,1.915,[[0,.133],[.012,.132],[.123,.041],[.159,.012]],14);
    k.ellipsoid(glow,d*1.131,2.19,1.915,.117,.037,.117,12);
  }
  k.box(forest,0,.534,2.552,3.143,.919,.293,.035);
  k.box(fine,0,.99,2.532,3.266,.067,.488,.014);
  k.face(e.art.get('folio'),0,.595,2.71,1.931,.498,.016);
  k.box(iron,.712,1.192,2.517,.076,.327,.081);
  k.box(black,.712,1.378,2.592,.501,.323,.069,.024);
  k.box(rubber,.712,1.035,2.536,.328,.039,.266,.011);
  k.face(e.art.get('serial'),.797,1.421,2.631,.142,.056);
  cup(k,.203,1.024,2.377);
  for(const d of sides){
    k.box(bronze,d*1.478,1.4,-2.531,.161,2.541,.141,.029);
    k.box(forest,d*1.459,.268,-.827,.417,.299,3.389,.021);
  }
  k.shade(0,.014,0,6.71,9.834,.716);
  k.shade(0,.016,0,5.129,7.794,.831);
  k.build('Folio · canopy and desk',p);

  const poses=[[1.353,0,-.774,HALF],[-1.353,0,-.774,-HALF],[0,0,-2.603,Math.PI]];
  b.box(walnut,0,1.5,-.038,3.063,2.33,.11);
  for(const u of [-1.474,-.5,.5,1.474])b.box(maple,u,1.497,.146,.049,2.328,.41,.006);
  for(let j=0;j<6;j++){
    const y=.479+j*.352;
    b.box(ash,0,y,.159,2.971,.035,.371,.006);
    b.box(bronze,0,y+.052,.344,2.929,.014,.019);
    b.box(soft,0,y-.019,.293,2.926,.012,.02);
    b.box(dark,0,y+.001,.349,2.877,.021,.013);
    for(let i=0;i<3;i++){
      const x=(i-1)*.986;
      for(let n=0;n<4;n++){
        const dx=x+(n-1.5)*.217;
        const h=.244+rng()*.056;
        const cover=Math.floor(rng()*4),q=e.art.get((n+2*j+i)%9===1?'paper':'read'+cover);
        b.box(hue[(i+3*j+2*n)%hue.length],dx,y+h*.5+.018,.144,.183,h,.183);
        b.local(dx,y+h*.5+.02,.26,0,f=>{
          f.box(fine,0,0,-.018,.179,h,.028);
          f.face(q,0,0,0,.184,h,.002,2);
        },-.137);
      }
    }
  }
  b.build('Folio · reading shelves',p,poses);
  for(let i=0;i<4;i++)a.local(-1.065+.304*i,1.031,2.509+(rng()-.5)*.076,rng()*.25,f=>{
    const y=.108+rng()*.079;
    f.box(fine,0,y/2,0,.253,y,.392,.009);
    for(let n=0;n<7;n++)f.box(hue[(n+i)%hue.length],0,n*y/7,0,.261,.004,.397);
    f.local(0,y+.004,0,0,g=>g.face(e.art.get(i===0?'paper':'read'+(i-1)),0,0,0,.258,.395),-HALF);
  });
  a.build('Folio · daily edition',p,null,15);
  s.blocks.push({x:15.28,z:24.964,halfX:1.731,halfZ:2.964});
  for(const [x,z]of [[13.556,24.149],[17.013,24.149],[15.28,27.759],[15.28,21.981],[17.008,26.715],[13.553,26.715]])
    s.items.push({action:'folio',x,z:s.z+z});
}
// A staffed row of check-in desks. Repeated hardware is instanced and each
// display takes its time and destination from the same clock as the boards.
function bagDrop(e,s){
  const k=e.kit(),belt=e.kit(),r=e.kit();
  const pos=[13.94,16.923,19.906],z=35.657;
  const end=37.687;
  const base=e.group('Aurelia Air · desks 01 to 03',s.parent);
  base.position.set(16.923,0,end);base.rotation.y=Math.PI;
  k.box(ink,0,1.797,0,9.466,3.617,.647,.099);
  k.box(cladding,0,.182,.345,9.429,.349,.069);
  k.box(maple,0,3.482,1.263,9.754,.385,3.319,.086);
  k.box(fine,0,3.539,2.848,9.647,.61,.287,.061);
  k.face(e.art.get('airline'),0,3.543,2.998,3.494,.49,.017);
  k.box(glow,0,3.231,2.754,9.452,.037,.088);
  for(const f of sides){
    k.box(cladding,4.571*f,1.703,1.146,.236,3.299,3.187,.069);
    k.box(steel,4.572*f,1.617,2.758,.149,3.179,.039);
    for(let i=0;i<24;i++)k.box(ash,f*4.714,1.759,-.339+.13*i,.073,3.345,.082);
    k.box(glow,f*4.711,3.269,1.11,.039,.036,3.119);
  }
  k.shade(0,.012,1.313,14.131,5.71,.762);
  k.build('Airline check-in · maple soffit',base);
  for(let i=0;i<3;i++){
    const x=-(pos[i]-16.923);
    r.local(x,0,0,0,b=>{
      b.box(dark,0,2.583,2.714,2.613,.912,.186,.039);
      b.face(e.art.get('desk'+i),0,2.593,2.811,2.426,.724,.023);
      b.box(signal,1.146,2.201,2.814,.088,.014,.019);
      for(const d of sides)b.box(iron,d*.674,3.131,2.733,.053,.221,.074);
      b.face(e.art.get('wing'),1.195,1.677,.328,.559,.617);
      b.box(soft,.201,3.273,1.409,2.366,.027,.138);
    });
    s.items.push({action:'drop'+i,x:pos[i],z:s.z+z-.713});
  }
  r.build('Airline check-in · live monitors',base);
  belt.box(fine,.529,.515,2.132,1.574,1.027,.889,.067);
  belt.box(ink,.535,.522,2.572,1.528,.721,.047,.012);
  belt.face(e.art.get('airline'),.535,.506,2.601,1.143,.163);
  belt.box(dark,.517,.066,2.132,1.594,.132,.919,.014);
  belt.box(maple,.534,1.055,2.131,1.649,.086,1.024,.023);
  belt.box(cladding,.526,1.106,2.534,1.641,.03,.206,.009);
  belt.box(iron,.367,1.191,1.886,.062,.279,.114);
  belt.box(black,.367,1.389,1.919,.548,.337,.076,.021);
  belt.face(e.art.get('serial'),.412,1.428,1.961,.151,.061);
  belt.box(black,1.094,1.166,2.298,.313,.131,.319,.016);
  belt.box(signal,1.105,1.217,2.458,.174,.016,.017);
  belt.box(black,-.786,.853,.329,1.177,1.461,.098,.036);
  belt.box(rubber,-.79,.171,2.117,1.034,.249,3.627,.055);
  for(const d of sides){
    belt.box(steel,-.793+d*.535,.224,2.096,.071,.283,3.803,.024);
    belt.box(steel,-.793+d*.52,.593,3.067,.03,.513,1.797,.011);
    belt.box(black,-.793+d*.52,.834,3.074,.042,.042,1.783,.013);
  }
  for(let j=0;j<12;j++)belt.box(dark,-.792,.293,.453+.295*j,.971,.018,.015);
  for(let j=0;j<11;j++)belt.box(rubber,-1.311+j*.104,1.029,.391,.096,1.037,.092,.011);
  belt.shade(-.271,.013,2.669,4.13,4.944,.812);
  belt.build('Bag drop · check-in counter',base,[[2.983,0,0],[0,0,0],[-2.983,0,0]]);
  const bags=e.kit();
  for(const [i,d,col]of [[0,3.336,0x765240],[1,2.68,0x204d5f],[2,1.572,0x35322e]]){
    bags.local(16.923-pos[i]-.784,.306,d,.015*(i-1),b=>luggage(b,0,0,0,col,false));
  }
  bags.build('Baggage in transit',base);
  s.blocks.push({x:16.923,z:36.27,halfX:4.811,halfZ:1.849});
  for(const x of pos)s.blocks.push({x:x+.797,z:34.462,halfX:.593,halfZ:.829});
  // Hanging overhead, visible from the entrance and the promenade.
  const sign=e.kit();
  for(const side of sides){
    sign.rod(iron,[side*1.234,3.858,0],[side*1.234,8.194,0],.018,8);
    sign.local(0,3.464,.116*side,side===1?0:Math.PI,b=>b.face(e.art.get('baggage'),0,0,.007,3.216,.747,.026));
  }
  sign.box(dark,0,3.464,0,3.366,.862,.23,.041);
  sign.build('Bag drop · overhead',s.parent).position.set(16.83,0,30.668);
}
// A staffed island opposite the west platform doors, with a lowered end,
// round light fittings, charging outlets and a curved timber ledge.
function information(e,s){
  const k=e.kit();
  const p=e.group('Passenger service · information',s.parent);
  p.position.set(15.234,0,-13.951);p.rotation.y=-HALF;
  k.box(walnut,0,.472,.817,4.331,.923,.972,.062);
  k.box(ink,0,.556,1.283,4.212,.659,.056,.018);
  k.box(fine,0,.999,.784,4.525,.129,1.129,.044);
  k.box(dark,0,.088,.835,4.088,.179,.994,.023);
  k.box(soft,0,.888,1.326,4.062,.027,.019);
  k.face(e.art.get('travelDesk'),-.367,.564,1.317,2.279,.478,.019);
  for(const x of [-2,1.056])for(let j=0;j<10;j++)k.box(maple,x+j*.067,.512,1.327,.043,.732,.032);
  k.box(fine,2.513,.788,.749,.741,.088,1.094,.023);
  k.box(ash,2.481,.417,.727,.632,.734,.881,.039);
  k.box(dark,.042,.981,-1.249,4.752,1.941,.649,.058);
  k.box(ash,.022,1.268,-1.161,4.668,1.168,.487,.054);
  k.box(fine,.022,1.921,-1.197,4.902,.091,.797,.027);
  k.box(soft,.022,1.865,-.895,4.716,.024,.079);
  k.box(ink,0,3.154,-.171,5.674,.778,3.531,.104);
  k.box(maple,0,2.763,-.171,5.51,.169,3.415,.073);
  k.box(bronze,0,2.768,-.171,5.611,.064,3.517,.027);
  k.box(soft,0,2.669,1.284,4.807,.043,.056);
  for(const side of sides){
    k.local(0,3.178,-.171+side*1.77,side<0?Math.PI:0,b=>b.face(e.art.get('travelDesk'),0,0,.008,3.123,.647,.024));
    k.local(side*2.839,3.166,-.181,side*HALF,b=>b.face(e.art.get('travelDesk'),0,0,.008,2.814,.583,.024));
    k.box(bronze,side*2.287,1.328,-1.237,.143,2.672,.146,.02);
    k.box(iron,side*1.046,1.205,.578,.078,.335,.082);
    k.box(rubber,side*1.046,1.353,.581,.544,.343,.053,.02);
    k.box(black,side*1.046,1.085,.474,.326,.035,.239,.009);
    k.face(e.art.get('serial'),side*1.046,1.38,.611,.127,.052);
    k.rod(black,[side*1.044,2.687,.562],[side*1.044,2.226,.562],.008,7);
    k.lathe(bronze,side*1.044,2.113,.562,[[0,.185],[.015,.184],[.133,.041],[.177,.018]],20);
    k.ellipsoid(glow,side*1.044,2.119,.562,.142,.059,.142,16);
  }
  k.local(.047,1.081,.97,0,b=>b.face(e.art.get('map'),0,0,0,.278,.427),-HALF);
  k.local(.015,1.128,-1.587,Math.PI,b=>b.face(e.art.get('flights'),0,0,.019,2.18,1.376,.017));
  k.shade(.26,.013,-.018,7.744,5.842,.755);
  k.build('Travel information · service point',p);
  s.blocks.push({x:15.318,z:-13.663,halfX:1.52,halfZ:2.562});
  s.items.push({x:16.864,z:s.z-13.957,action:'flights'});
  for(const z of [-15.316,-13.859,-12.55])s.items.push({x:13.881,z:s.z+z,action:'airportInfo'});
}

export function concourse(e,s) {
  garden(e,s);
  bookseller(e,s);
  bagDrop(e,s);
  information(e,s);
  terrace(e,s);
}

// Small rail-facing tables use the same seat coordinates as the lounge.
// The open bentwood loops leave sightlines to the service menu behind.
function terrace(e,s){
  const tables=[[11.904,0,-.384],[11.829,0,2.254],[11.944,0,4.942]];
  const k=e.kit(),seat=e.kit(),places=[],extras=e.kit();
  const cushion=mat(0x876440,'twill',.35,.723);
  k.lathe(dark,0,0,0,[[.008,.211],[.017,.226],[.036,.218],[.056,.087],[.146,.043],[.666,.032],[.721,.192]],20);
  k.lathe(bronze,0,0,0,[[.044,.163],[.064,.137],[.079,.071],[.101,.047]],19);
  k.lathe(fine,0,0,0,[[.712,0],[.713,.322],[.726,.347],[.766,.347],[.775,.335],[.775,0]],30);
  k.lathe(bronze,0,0,0,[[.73,.349],[.742,.349]],30);
  k.shade(0,.007,0,1.212,1.226,.691);
  k.shade(0,.012,0,.784,.795,.854);
  k.build('Kettle · stone café tables',s.parent,tables);
  seat.lathe(walnut,0,0,0,[[.384,0],[.384,.198],[.396,.226],[.431,.24],[.442,.221],[.442,0]],20);
  seat.lathe(cushion,0,0,0,[[.441,.218],[.461,.207],[.465,.172],[.465,.001]],20);
  seat.tube(walnut,[[-.159,.376,-.145],[-.207,.708,-.169],[-.179,.83,-.188],[0,.853,-.202],[.179,.83,-.188],[.207,.708,-.169],[.159,.376,-.145]],.022,21,7);
  for(let i=-3;i<=3;i++){
    const x=.049*i,off=.032*Math.abs(i)/3;
    seat.rod(ash,[x,.443,-.158+off],[x,.852-off,-.201+off],.012,6);
  }
  for(const d of sides)for(const f of sides){
    const x=d*.173,z=f*.146;
    seat.rod(walnut,[x*1.27,.019,z*1.352],[x*.881,.422,z*.911],.018,7,false,.026);
    seat.rod(bronze,[x*1.27,.013,z*1.352],[x*1.224,.046,z*1.298],.019,7);
    seat.shade(x*1.27,.013,z*1.352,.155,.17,.813);
  }
  seat.lathe(walnut,0,0,0,[[.132,.227],[.137,.252],[.155,.252],[.158,.227]],16);
  seat.shade(0,.009,0,1.112,.898,.617);
  for(const [i,[x,_,z]]of tables.entries()){
    s.blocks.push({x,z,r:.353,low:true});
    for(const d of sides){
      const yaw=(d===1?Math.PI:0)+(i===0?.14:i===1?-.11:.035)*d;
      const sx=x+(i-1)*.062*d,sz=z+.787*d;
      places.push([sx,0,sz,yaw]);
      s.blocks.push({x:sx,z:sz,r:.231,low:true});
      s.seats.push({x:sx,z:s.z+sz,yaw,owner:s,seat:true});
    }
    if(i!==1)cup(extras,x-.124,.776,z+.107);
    if(i===1)extras.local(x,.781,z,.513,b=>b.face(e.art.get('paper'),0,0,0,.237,.351),-HALF);
    if(!i){
      extras.lathe(white,x+.09,.777,z-.112,[[0,.084],[.006,.103],[.011,.104],[.012,0]],18);
      extras.ellipsoid(ash,x+.082,.805,z-.111,.062,.031,.058,9);
    }
  }
  seat.build('Kettle · bentwood seats',s.parent,places);
  extras.build('Kettle · café tables in use',s.parent);
}
