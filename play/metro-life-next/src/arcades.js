import {mat,black,iron,brass,steel,white,glass,light} from './materials.js';
import {random,seq,sides,TAU,HALF} from './math.js';
import {tree} from './planting.js';

const limestone=mat(0xdac6a9,'cement',2.74,.637),reveal=mat(0xf0dbbc,'cement',1.682,.581);
const granite=mat(0x8d8178,'stone',1.92,.465,.079);
const slate=mat(0x48444a,'slats',1.612,.416,.282);
const roof=mat(0x41766c,'satin',2.875,.502,.389);
const bronze=mat(0x43372a,'satin',.217,.36,.53);
const patina=mat(0x316a62,'enamel',.473,.463,.39);
const joinery=mat(0x523629,'oak',.839,.447,.06);
const linen=mat(0xffe6c2,'twill',.36,.652);
const lightbulb=light(0xffdc99,3.417);
const skyGlass=mat(0x4f7083,'',1,.146,.361);
const houseColors=[0xd1a780,0xf0ddbd,0xe3ba88,0xefdbbd,0xcd815e,0xd5a476,0xeacc9d,0xddaf7e];
const shutters=[0x7e3433,0x21534b,0x414353,0x304959,0x563728,0x295043,0x2a3142,0x754329];
const interiors=[0xa66d42,0x7c5536,0x874b30,0x7f6553,0xad7446,0x916445,0x705139,0x90442b];

export function windowModule(e,parent,places,kind){
  if(!places.length)return;
  const k=e.kit(),frame=kind%2?bronze:linen;
  const open=kind===1;
  const glassColor=[0x425561,0x3d4647,0x877467,0x5c6c70,0x465667,0xba8c5c][kind];
  const pane=mat(glassColor,'',1,.157,.236,kind===5?.576:0);
  k.box(granite,0,0,-.015,1.416,2.098,.062);
  k.face(pane,0,.027,.03,1.279,1.944);
  for(const f of sides){
    k.box(reveal,.733*f,.041,.099,.126,2.258,.197);
    k.box(frame,.643*f,.033,.057,.064,2.028,.081);
    if(kind===2||kind===5)k.face(mat(0xffdd9c,'slats',.73,.72,.1,.28),f*.491,-.186,.043,.221,1.414);
  }
  for(const y of [-.956,.469,1.01])k.box(frame,0,y,.079,1.36,.061,.066);
  k.box(frame,0,.036,.079,.055,1.99,.068);
  if(!open)k.face(mat(0xcdb18e,'slats',1.12,.374),0,.851,.137,1.295,.338);
  k.box(limestone,0,1.183,.102,1.671,.147,.261);
  k.box(reveal,0,1.286,.124,1.779,.071,.336);
  k.box(reveal,0,-1.076,.112,1.758,.139,.424);
  if(kind===1||kind===4){
    for(const f of sides){
      k.local(.816*f,.063,.126,f*-.46,b=>{
        b.box(patina,.287*f,0,0,.552,2.039,.065);
        b.face(mat(0x5b7972,'slats',1.006,.503,.04),.283*f,.0,.036,.466,1.921);
        b.box(patina,.285*f,.18,.057,.548,.081,.042);
      });
    }
  }
  k.build('Promenade · casements and shutters',parent,places);
}

export function balcony(e,parent,places){
  const k=e.kit();
  k.box(limestone,0,0,.423,2.323,.185,1.04);
  k.box(reveal,0,.068,.442,2.391,.076,1.098);
  for(const f of sides){
    k.box(reveal,.832*f,-.18,.301,.223,.266,.496);
    k.rod(bronze,[f*1.096,.115,.906],[f*1.096,1.034,.906],.028,6,false);
    k.rod(bronze,[f*1.096,1.046,.907],[f*1.096,1.046,0],.029,6,false);
    for(let i=0;i<5;i++)k.box(bronze,f*1.096,.579,.079+i*.163,.022,.935,.024);
  }
  for(const y of [.164,.811,.901,1.042])k.box(bronze,0,y,.904,2.247,.034,.051);
  for(let i=-8;i<=8;i++)k.box(bronze,i*.127,.581,.902,.023,.943,.028);
  k.build('Promenade · wrought balconies',parent,places);
}

// Each bay is physically recessed behind shop glass. Stacks of books,
// confection trays, potted plants and a deep counter are visible between
// the reflections. Valances cast a scalloped shadow on the pavement.
function retail(e,k,width,id,rng){
  const decor=mat(shutters[id],'enamel',.67,.353,.19),inside=mat(interiors[id],'oak',1.021,.61,.03,.31);
  const accent=mat(shutters[id],'twill',.611,.721);
  k.box(inside,0,1.755,-1.796,width,3.507,.081);
  k.box(joinery,0,.078,-.784,width,.156,1.99);
  k.box(limestone,0,3.518,-.692,width,.159,2.226);
  for(const f of sides)k.box(inside,(width*.5-.035)*f,1.781,-.894,.061,3.556,1.999);
  k.box(decor,0,3.615,.228,width-.125,.913,.37,.018);
  for(const y of [3.198,4.012])k.box(brass,0,y,.418,width-.103,.037,.043);
  k.face(e.art.get('arcade'+id),0,3.606,.419,3.796,.757,.013);
  k.box(decor,0,4.098,.229,width,.125,.678);
  for(const f of sides){
    const side=(width*.5-.23)*f;
    k.box(limestone,side,1.978,.033,.457,3.973,.711);
    k.box(granite,side,.302,.076,.463,.59,.719);
    for(const y of [.581,3.156,3.95])k.box(reveal,side,y,.065,.477,.103,.789);
    for(const a of [.686,width*.5-.559])k.box(decor,a*f,1.573,.254,.176,3.148,.256);
    k.box(brass,.737*f,1.553,.39,.019,3.107,.024);
    // Door pull and transom.
    k.rod(brass,[f*.114,.874,.383],[f*.114,1.278,.383],.019);
    for(const y of [.883,1.269])k.rod(brass,[f*.114,y,.292],[f*.114,y,.391],.016);
    k.face(glass,.285*f,1.381,.235,.57,2.133);
  }
  for(const y of [.258,2.44,2.997])k.box(decor,0,y,.202,1.344,y<1?.367:.106,.158);
  k.box(decor,0,1.318,.205,.094,2.287,.113);
  k.face(glass,0,2.755,.176,1.206,.535);
  k.face(inside,0,1.456,-1.677,1.121,2.612);
  k.face(e.art.get('poster'+id%7),.035,1.692,-1.601,.851,1.311);
  for(const f of sides){
    const w=width*.5-1.288,mid=f*(.744+w*.5);
    k.box(decor,mid,.321,.159,w,.637,.283);
    k.box(brass,mid,.624,.321,w,.04,.089);
    k.box(decor,mid,2.877,.145,w,.534,.246);
    k.face(glass,mid,1.628,.158,w,2.032);
    const div=Math.max(2,Math.round(w/1.116));
    for(let j=1;j<div;j++)k.box(decor,mid+w*(j/div-.5),1.618,.177,.055,2.031,.101);
    k.box(joinery,mid,.587,-.576,w,1.123,.975);
    k.box(reveal,mid,1.176,-.582,w,.084,1.012);
    k.box(lightbulb,mid,2.681,-.42,w-.119,.045,.031);
    for(let j=0;j<3;j++){
      const y=1.058+j*.442;
      k.box(joinery,mid,y,-1.344,w,.055,.503);
      k.box(brass,mid,y,-1.086,w,.033,.031);
      for(let i=0;i<Math.floor(w/.147);i++){
        const h=.14+.203*rng(),x=mid-w*.5+.095+i*.147;
        const stock=mat([0xbf493d,0xffd788,0xdb9a67,0x7c886f,0xffffce,0x799c9b,0x693f29][Math.floor(rng()*7)],'',1,.501,.09,.497);
        k.box(stock,x,y+h*.5+.025,-1.235,.131,h,.13);
      }
    }
    for(let j=0;j<div;j++){
      const x=mid+w*((j+.5)/div-.5);
      k.rod(bronze,[x,2.358,-.497],[x,3.516,-.497],.01,5,false);
      k.lathe(goldMetal,x,2.371,-.497,[[0,.176],[.084,.136],[.159,.051]],9);
      k.ellipsoid(lightbulb,x,2.35,-.497,.085,.075,.085,8);
      if((id+j)%3!==2){
        k.box(patina,x,1.274,-.434,.655,.127,.404);
        for(let v=0;v<4;v++)k.ellipsoid(mat(0xdea356,'',1,.612,0,.261),x-.208+.134*v,1.371,-.435,.067,.074,.135,6);
      }else k.local(x,1.213,-.419,0,q=>q.face(e.art.get('poster'+id%7),0,.333,0,.4,.618),-.21);
    }
  }
  const span=width-1.04,count=Math.floor(span/.271)|1;
  k.box(bronze,0,3.085,.366,span+.13,.107,.132);
  for(let j=0;j<count;j++){
    const w=span/count,x=j*w-span*.5,m=j%2===0||id%3===0?accent:linen;
    k.quad(m,[x,3.126,.34],[x+w,3.126,.34],[x+w,2.63,1.765],[x,2.63,1.765]);
    k.face(m,x+w*.5,2.556,1.765,w+.001,.157);
    k.face(m,x+w*.5,2.483,1.766,w,w*.485,w*.27,3);
  }
  for(const f of sides)k.rod(bronze,[(span*.5-.043)*f,2.134,.316],[(span*.5-.043)*f,2.629,1.743],.023,7,false);
}
const goldMetal=mat(0xda9c51,'satin',1,.379,.671);

export function boulevard(e,street){
  const rng=random(764342),lit=e.kit(),floors=e.kit(),balconies=[],openings=Array.from({length:6},()=>[]);
  function terrace(X,Z,yaw,w,id,levels,shop=true,hero=true){
    const body=mat(houseColors[id],id===4?'brick':'cement',id===4?2.2:2.613,.714,.027);
    const height=4.655+levels*3.247;
    const below=shop?4.145:-.367;
    const place=(dx,y,z)=>[X+dx*Math.cos(yaw)+z*Math.sin(yaw),y,Z-dx*Math.sin(yaw)+z*Math.cos(yaw),yaw];
    floors.local(X,0,Z,yaw,b=>{
      b.box(body,0,(height+below)/2,-5.5,w-.016,height-below,11);
      for(const y of [4.218,height-.555,height-.248,height]){
        b.box(y>height-.3?reveal:limestone,0,y,.123,w,.168,y===height?.72:.41);
      }
      if(hero){
        for(let y=4.483;y<height-.592;y+=.615)b.box(limestone,0,y,.017,w,.013,.032);
        for(const f of sides){
          for(let j=0;j<Math.floor((height-4.4)/.491);j++)b.box(limestone,(w*.5-.272)*f,4.62+j*.491,.049,j%2?.519:.373,.477,.132);
          b.rod(bronze,[(w*.5-.054)*f,.25,.349],[(w*.5-.054)*f,height-.18,.349],.067,8);
        }
      }
      if(shop)retail(e,b,w,id,rng);
      else if(hero){
        // A band of grooved ashlar meets the rear of the glass canopy.
        for(let j=0;j<10;j++){
          const y=.212+j*.414;
          b.box(limestone,0,y,.036,w,.397,.147);
        }
        b.box(granite,0,.104,.148,w,.22,.185);
        b.face(e.art.get('station0'),0,1.22,.118,3.414,.709);
      }else{
        const n=Math.max(3,Math.floor(w/2.83));
        for(let i=0;i<n;i++){
          const x=w*((i+.5)/n-.5);
          b.face(skyGlass,x,1.496,.036,w/n-.43,3.322);
          b.box(bronze,x,2.162,.063,w/n-.43,.083,.082);
          b.box(granite,x,3.297,.145,w/n-.279,.207,.442);
        }
      }
      const bays=Math.max(2,Math.floor(w/2.425));
      for(let f=0;f<levels;f++){
        const y=5.858+3.247*f;
        for(let i=0;i<bays;i++){
          const x=w*((i+.5)/bays-.5);
          if(hero){
            openings[Math.floor(rng()*6)].push(place(x,y,.057));
            if((f+id)%3===0&&i%2===0)balconies.push(place(x,y-1.114,.06));
          }else{
            b.face(rng()>.163?skyGlass:mat(0xd9ba78,'',1,.326,0,.282),x,y,.021,1.272,2.018);
            b.box(limestone,x,y-1.066,.068,1.503,.124,.263);
            b.box(reveal,x,y,.047,.064,2.041,.058);
            b.box(reveal,x,y+.436,.047,1.248,.064,.069);
          }
        }
      }
      const attic=id%3===0?2.62:1.948;
      const tile=id%3===0?roof:slate;
      b.quad(tile,[-w/2,height,.197],[w/2,height,.197],[w/2,height+attic,-1.197],[-w/2,height+attic,-1.197]);
      b.box(tile,0,height+attic*.473,-5.962,w,attic,9.561);
      for(const side of sides){
        b.quad(tile,[w*.5*side,height,.198],[w*.5*side,height+attic,-1.197],[w*.5*side,height+attic,-1.28],[w*.5*side,height,-1.28]);
        b.box(body,side*w*.297,height+attic,-3.124,.933,2.168,.762);
        b.box(reveal,side*w*.297,height+attic+.956,-3.124,1.038,.152,.885);
        for(let i=0;i<2;i++)b.rod(bronze,[side*w*.297-.181+i*.39,height+attic+1,-3.124],[side*w*.297-.181+i*.39,height+attic+1.562,-3.124],.157,8);
      }
      if(hero){
        for(let i=0;i<bays;i++){
          const x=w*((i+.5)/bays-.5);
          b.box(tile,x,height+attic*.466,-.596,1.251,attic*.809,1.426);
          b.face(skyGlass,x,height+attic*.457,.122,.872,attic*.63);
          b.box(limestone,x,height+attic*.455,.139,.057,attic*.631,.042);
          b.box(limestone,x,height+attic*.854,-.221,1.372,.166,1.074);
        }
      }
    });
  }
  for(const [z,w,id,n,store] of [[-25.55,13.1,0,3,true],[-16,6,3,3,false],[-6.5,13,1,4,true],[6.5,13,2,4,true],[16,6,3,3,false],[25.55,13.1,3,3,true]]){
    terrace(18.111,z,HALF,w,id,n,store);
  }
  for(const side of sides){
    for(let j=0;j<2;j++){
      const x=18.076+(j+.5)*14.182;
      terrace(x,32.092*side,side>0?Math.PI:0,14.182,side<0?j+4:j+6,side<0?3-j*2:4-j);
    }
    for(let j=0;j<4;j++){
      terrace(43.642,side*(52.01+j*12),HALF,11.988,(j+1)%7,2+j%2,false,false);
    }
  }
  for(const [i,z] of [33.923,47.773,61.629,75.42,-64.03,-77.87,-91.711].entries()){
    terrace(60.46,z,-HALF,13.829,(i+4)%7,3+i%3,false,false);
  }
  for(let i=0;i<7;i++)terrace(92.16,-53+i*13.18,-HALF,13.19,(i+6)%7,2+i%2,false,false);
  // Keep the solar path clear between the library and the garden wall.
  for(let i=0;i<9;i++)terrace(30+i*13,-95.113,0,12.995,(i+6)%7,2+i%3,false,false);
  for(let i=0;i<8;i++)terrace(19+i*13.3,92.014,Math.PI,13.31,(i+2)%7,3+i%2,false,false);
  floors.build('City blocks · cornices, arcades and shop fronts',street.parent);
  for(const [i,places]of openings.entries())windowModule(e,street.parent,places,i);
  balcony(e,street.parent,balconies);
  civicLibrary(e,street);
  for(const z of [-16,16]){
    const q=lit;
    q.local(28.184,0,z-Math.sign(z)*3.536,0,k=>{
      k.lathe(bronze,0,0,0,[[0,.184],[.11,.184],[.14,.143],[.46,.122],[.54,.088],[3.148,.069]],12);
      for(const y of [.544,2.4])k.rod(brass,[0,y,0],[0,y+.053,0],.09,12);
      k.rod(patina,[0,2.932,-.094],[0,2.932,.094],.524,36);
      for(const f of sides)k.local(0,2.932,.098*f,f>0?0:Math.PI,a=>{
        a.face(e.art.get('cityMetro'),0,0,0,1.011,1.011,.505,11);
      });
    });
    street.blocks.push({x:28.184,z:z-Math.sign(z)*3.536,r:.161});
  }
  lit.build('Metro · enamel roundels',street.parent);
}

function civicLibrary(e,street){
  const k=e.kit(),sunroom=e.group('Palazzo Civico',street.parent);
  sunroom.position.set(61.41,0,8.16);sunroom.rotation.y=-HALF;
  const stone=mat(0xf1deba,'stone',1.735,.579,.045,.073);
  k.box(stone,0,6.83,-8.581,37.447,13.694,17.17);
  k.box(granite,0,.493,.26,37.916,1.271,1.22);
  for(const y of [1.134,7.326,7.68,12.94,13.35,13.71])k.box(stone,0,y,.414,37.823,.233,1.396);
  k.box(roof,0,14.14,-7.513,37.771,.89,16.49);
  for(let j=-6;j<=6;j++){
    const x=j*2.78;
    const goldPane=j%3?skyGlass:mat(0x957452,'',1,.181,.226,.213);
    k.face(goldPane,x,10.29,.058,1.727,4.041,.793);
    k.face(goldPane,x,3.141,.041,1.933,5.626,.867);
    for(const y of [1.002,3.231,4.524])k.box(bronze,x,y,.078,2,.082,.094);
    for(const u of [-.54,0,.54])k.box(bronze,x+u,3.156,.08,.049,5.374,.083);
    for(const u of [-.438,.438])k.box(bronze,x+u,10.079,.087,.047,3.691,.084);
    k.box(reveal,x,10.29,.113,.073,4.316,.058);
    k.box(reveal,x,11,.113,1.746,.072,.055);
    if(Math.abs(j)<3)continue;
    for(const y of [7.79,12.422])k.box(reveal,x,y,.189,2.091,.16,.634);
    k.box(limestone,x,12.682,.152,.434,.452,.338);
    for(let i=0;i<11;i++){
      const a=(i-5)*Math.PI/11;
      k.local(x+1.133*Math.sin(a),4.986+1.133*Math.cos(a),.27,0,b=>b.box(stone,0,0,0,.329,.389,.539),0,-a);
    }
    for(const f of sides)k.box(stone,x+1.139*f,3.02,.269,.346,4.121,.521);
  }
  for(let j=0;j<9;j++)k.box(limestone,0,.001+j*.167,2.17,17-.63*j,.188,8.965-j*.65);
  for(let j=0;j<6;j++){
    const x=(j-2.5)*2.802;
    k.lathe(stone,x,1.291,3.015,[[0,.844],[.423,.817],[.522,.729],[.744,.684],[.89,.604],[10.814,.491],[11.034,.675],[11.362,.815],[11.626,.863]],16);
    k.box(reveal,x,12.896,3.015,1.772,.298,1.806);
  }
  for(let j=-2;j<=2;j++){
    const x=j*2.8;
    k.rod(bronze,[x,5.676,2.217],[x,13.086,2.217],.029);
    k.lathe(bronze,x,5.421,2.217,[[0,.277],[.267,.161],[.312,.067]],9);
    k.ellipsoid(lightbulb,x,5.303,2.217,.204,.246,.204);
    k.box(joinery,x,2.906,.208,1.98,3.027,.142);
    for(const f of sides){
      k.box(bronze,x+.463*f,2.936,.311,.867,2.897,.069);
      k.face(skyGlass,x+.463*f,3.215,.366,.684,1.988);
    }
  }
  k.box(reveal,0,13.56,2.13,16.249,1.035,4.237);
  k.box(limestone,0,14.115,2.17,16.782,.257,4.624);
  for(const side of sides){
    k.quad(stone,[0,16.827,4.351],[8.347*side,14.2,4.351],[0,14.2,4.351],[0,15.02,4.351]);
    k.local(side*4.121,15.59,2.15,0,b=>b.box(reveal,0,0,0,8.893,.315,4.796),0,-side*.31);
  }
  k.rod(brass,[0,15.231,4.339],[0,15.231,4.549],.721,24);
  // Lift the dial above the sight line of the pediment at pedestrian height.
  k.box(limestone,0,19.568,-2.483,6.104,11.264,5.669);
  for(const f of sides)k.box(reveal,f*2.562,17.927,.478,.523,4.312,.514);
  k.box(stone,0,17.74,.426,6.298,.214,.74);
  k.local(0,4.126,0,0,()=>{
  for(const y of [16.136,20.434,20.821])k.box(stone,0,y,-2.4,6.473,.237,6.289);
  for(const f of sides)k.box(stone,f*2.547,18.47,.537,.518,4.58,.559);
  k.rod(bronze,[0,18.385,.342],[0,18.385,.704],1.877,48);
  k.face(e.art.get('clock1'),0,18.385,.719,3.45,3.45,1.725,16);
  k.rod(brass,[0,18.385,.719],[0,18.385,.927],.127,14);
  for(const [i,h] of [.83,1.371,1.465].entries()){
    const pointer=e.kit();
    pointer.box(i===2?patina:bronze,0,h*.404,0,i===2?.042:.102,h*1.15,.057);
    const arm=pointer.build('Palazzo · clock hand',sunroom);
    arm.position.set(0,22.511,.756+i*.047);
    street.motion.push(t=>arm.rotation.z=-(t+17*3600+42*60+16)*TAU/[43200,3600,60][i]);
  }
  const profile=[[21,3.771],[21.34,3.84],[21.424,3.462],[21.893,3.29],[22.768,3.117],[23.932,2.849],[24.93,2.311],[25.713,1.197],[26.54,.924],[26.719,.792],[26.801,.094]];
  k.lathe(roof,0,0,-2.403,profile,40);
  for(let i=0;i<16;i++){
    const a=i*TAU/16;
    k.tube(patina,profile.map(([y,r])=>[Math.cos(a)*r,y,-2.403+Math.sin(a)*r]),.059,16,7);
  }
  k.ellipsoid(brass,0,26.904,-2.403,.271,.328,.271);
  k.rod(brass,[0,26.907,-2.403],[0,29.221,-2.403],.081,9,false,.021);
  });
  k.build('Palazzo · clock tower and Ionic portico',sunroom);
  const park=e.kit(),rng=random(961272);
  park.box(limestone,64.366,.324,-34,1.303,.88,46);
  park.box(reveal,64.366,.829,-34,1.621,.18,46.21);
  park.floor(mat(0x868b35,'twill',3.387,.956),77.48,.086,-32.6,26.53,44.15);
  for(let j=0;j<7;j++){
    const z=-14.76-j*6.67;
    park.local(66.168+rng()*2.36,.019,z,rng()*TAU,b=>tree(b,rng,4.61+1.731*rng()));
    park.local(83+rng()*1.88,.056,z-2.704,rng()*TAU,b=>tree(b,rng,6.721+.963*rng()));
  }
  park.build('Civic Gardens · lime avenue',street.parent);
}
