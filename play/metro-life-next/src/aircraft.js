import {TAU,HALF,mix,clamp,sides,seq,norm} from './math.js';
import {mat,light,chrome,steel,iron,black,safety,rubber,white} from './materials.js';

// The AM-38 is designed for the regional carrier at the Lume estuary.
// All dimensions are metres, measured aft from the nose and up from the apron.
const enamel=mat(0xf5f6f4,'enamel',2.87,.295,.139);
const pearl=mat(0xd5dbe2,'satin',1.41,.358,.315);
const fin=mat(0x12509b,'enamel',1.19,.352,.187);
const belly=mat(0x223f71,'enamel',1.83,.396,.106);
const teal=mat(0x40b7bf,'enamel',1.16,.281,.143);
const joint=mat(0x8a979b,'satin',1.08,.398,.238);
const port=mat(0x1c3043,'enamel',1.2,.133,.421);
const fan=mat(0x414752,'satin',.61,.295,.59);
const tire=mat(0x24242b,'polymer',1.9,.81,.026);

// Length, centre line height, horizontal and vertical radii. Cubic Hermite
// interpolation across the stations keeps joins tangent, including the tail.
const sections=[
  [0,3.63,.016,.019],[.14,3.641,.512,.414],[.43,3.653,.898,.704],
  [.963,3.72,1.271,.993],[1.467,3.864,1.527,1.262],
  [2.97,4.231,1.911,1.881],[4.833,4.313,2.014,2.126],
  [6.826,4.323,2.042,2.171],[12,4.323,2.042,2.171],[26.571,4.323,2.042,2.171],
  [31,4.361,2.037,2.132],[34,4.55,1.964,1.953],
  [36.631,4.759,1.512,1.557],[39.516,5.019,.608,.683],[41.662,5.33,.175,.193]
];
// The forward left door (x 4.759, -z side) stands open at stand A1: the skin leaves a gap there (cabin.js builds
// the cabin behind it); the other aircraft get a dark plug in the gap (aircraft() below).
export const DOOR_GAP={x0:4.27,x1:5.25,a0:4.30,a1:5.25};
function section(x){
  const i=Math.min(sections.length-2,Math.max(0,sections.findLastIndex(a=>a[0]<=x)));
  const a=sections[Math.max(0,i-1)],b=sections[i],c=sections[i+1],d=sections[Math.min(sections.length-1,i+2)];
  const span=c[0]-b[0],u=clamp((x-b[0])/span);
  const cubic=j=>mix(b[j],c[j],u*u*(3-2*u))
    +u*(1-u)*span*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]));
  return [cubic(1),cubic(2),cubic(3)];
}
function fuselage(x,a,offset=0){
  const [y,w,h]=section(x);
  return [x,y+(h+offset)*Math.cos(a),(w+offset)*Math.sin(a)];
}
function loft(k,m,a,b,from=0,to=TAU,offset=0,n=42,steps=6){
  k.grid(m,n,steps,(u,v)=>{
    const x=mix(a,b,v),t=mix(from,to,u);
    return {p:fuselage(x,t,offset),u:x,v:t*2.1};
  });
}
function flightDeck(k){
  // Six smoked flight deck panes wrap around the curved nose.
  for(const f of sides) {
    for(const [a,b] of [[.012,.305],[.329,.559],[.58,.827]]){
      for(const [m,r,d] of [[iron,.018,.013],[port,0,.031]]){
        k.grid(m,7,3,(u,v)=>{
          const t=mix(a-r,b+r,u);
          const x0=.681-r+(.866+r*2)*v;
          const [level,,height]=section(x0);
          const x=x0+4.831*t*t;
          const y=level+height+.228*t*t-.018*t;
          const [yc,w,h]=section(x);
          const z=(w+d)*Math.sqrt(Math.max(.001,1-((y-yc)/h)**2));
          return {p:[x-.026-d,y+d*.532,f*z],u:u,v:v};
        });
      }
    }
    k.tube(iron,[[1.113,4.43,.11*f],[1.171,4.608,.394*f],[1.339,4.656,.621*f]],.018,9,6);
    k.tube(black,[[1.17,4.56,.277*f],[1.358,4.64,.596*f],[1.514,4.665,.821*f]],.016,7,5);
    k.rod(iron,[1.58,3.817,f*1.503],[1.051,3.811,f*1.716],.019,7);
  }
  loft(k,joint,.925,.948,0,TAU,.008,36,1);
}
function passengerDeck(k,e){
  for(const s of sides) {
    for(let j=0;j<47;j++) {
      const x=6.178+.585*j;
      if(Math.abs(x-16.598)<.69||Math.abs(x-18.283)<.691)continue;
      const [yc,w]=section(x);
      k.local(x,yc+.266,s*(w-.004),s===1?0:Math.PI,b=>{
        b.face(joint,0,0,0,.357,.487,.153,4);
        b.face(port,0,0,.011,.296,.405,.133,4);
        if(j%13===3||j%17===2)b.face(pearl,0,.064,.017,.267,.277,.104,3);
      },-s*.124);
    }
    for(const x of [4.759,16.598,18.283,34.409]){
      if(x===4.759&&s===-1)continue;              // the open door (DOOR_GAP)
      const [cy,w,h]=section(x);
      const hDoor=x<7||x>31?1.967:1.628;
      const xSide=(v,u,lift)=>{
        const yy=(v-.5)*hDoor+.116;
        const [yc,width,height]=section(x+u);
        return [x+u,cy+yy,s*(Math.sqrt(Math.max(0,1-((cy+yy-yc)/height)**2))*width+lift)];
      };
      k.grid(pearl,2,12,(u,v)=>({p:xSide(v,(u-.5)*.973,.024),u,v}));
      for(const d of sides){
        k.grid(joint,1,12,(u,v)=>({p:xSide(v,(.466+u*.022)*d,.037),u,v}));
        k.grid(joint,4,1,(u,v)=>({p:xSide((.477+v*.02)*d+.5,(u-.5)*.951,.037),u,v}));
      }
      const p=xSide(.641,0,.039);
      k.local(...p,s===1?0:Math.PI,b=>{
        b.face(steel,0,0,.001,.304,.381,.135);
        b.face(port,0,0,.012,.232,.288,.106);
        b.box(joint,0,-.346,.037,.244,.044,.035,.012);
      },-s*.17);
    }
    const decal=(key,a,b,lower,upper)=>{
      k.grid(e.art.get(key),14,6,(u,v)=>{
        const x=mix(a,b,s===1?u:1-u);
        const [cy,w,h]=section(x);
        const t=Math.acos(clamp((mix(upper,lower,v)-cy)/h,-1,1));
        return {p:fuselage(x,s*t,.039),u,v};
      });
    };
    decal('airline',7.012,14.466,5.115,6.092);
    decal('registrar',29.28,30.942,3.426,3.939);
  }
  for(const x of [6.28,12.82,21.64,28.92,35.93])loft(k,joint,x,x+.021,0,TAU,.007,36,1);
  k.ellipsoid(light(0xf14133,2.11),19.37,6.513,0,.132,.086,.079,8);
  k.ellipsoid(pearl,24.18,6.516,0,1.206,.274,.564,12);
  k.box(iron,11.967,6.639,0,.349,.392,.061,.021);
}
function airfoils(k,e){
  for(const f of sides){
    // Tapered swept wing with a closed aerofoil and rising wing tip.
    for(const tail of [false,true]){
      const half=tail?7.292:19.201;
      const point=(u,v,side)=>{
        const chord=tail?mix(5.105,1.447,v):mix(9.546,1.382,v);
        const x=(tail?33.233:12.381)+v*(tail?5.185:12.717);
        const y=(tail?4.773:3.185)+v*(tail?1.627:1.771)+.325*v*v;
        const thickness=chord*(.046*Math.sqrt(Math.max(0,Math.sin(u*Math.PI)))+.005);
        return [x+chord*u,y+.211*Math.sin(u*Math.PI)+thickness*side,half*v*f];
      };
      for(const d of sides){
        k.grid(d>0?pearl:joint,12,5,(u,v)=>({p:point(u,v,d),u:u*7,v:v*half}));
        const q=d<0?0:1;
        k.grid(steel,1,5,(u,v)=>({p:point(q,v,u*2-1),u:u*.06,v:v*half}));
        k.grid(iron,1,4,(u,v)=>({p:point(.821+u*.013,v,d*1.046),u:u*.06,v:v*half}));
      }
      if(!tail){
        for(const z of [4.84,8.946,12.647,15.35]){
          const [x,y]=point(.711,z/half,-1);
          k.ellipsoid(pearl,x+.483,y-.149,z*f,1.694,.19,.212,10);
        }
        for(const side of sides){
          k.grid(fin,4,4,(u,v)=>({p:[25.098+v*1.379+u*mix(1.391,.437,v),5.217+v*2.228,f*(19.175+.684*v+.024*side)],u,v}));
        }
        k.ellipsoid(light(f===1?0xee3825:0x37d496,1.566),25.154,5.271,19.21*f,.092,.093,.144,7);
      }
    }
    const tailPoint=(u,v,offset)=>{
      const x=31.048+v*7.946+u*mix(8.523,2.213,v);
      const y=6.021+v*7.707;
      const z=f*(.068+.265*Math.sin(Math.PI*u)*(1-v*.827)+offset);
      return [x,y,z];
    };
    k.grid(fin,14,6,(u,v)=>({p:tailPoint(u,v,0),u:u*5,v:v*8}));
    k.grid(e.art.get('wing'),14,6,(u,v)=>({p:tailPoint(u,v,.008),u:f>0?u:1-u,v:1-v}));
    for(const d of [0,1])k.grid(steel,1,5,(u,v)=>({p:[...tailPoint(d,v,0).slice(0,2),.068*(u*2-1)],u,v}));
  }
}

function turbofan(k) {
  const radial=(m,x0,x1,r0,r1,n=32)=>{
    const slope=(r0-r1)/(x1-x0);
    k.grid(m,n,1,(u,v)=>{
      const a=u*TAU,r=mix(r0,r1,v),y=Math.cos(a),z=Math.sin(a);
      return {p:[mix(x0,x1,v),y*r,z*r],n:norm([slope,y,z]),u:u*7,v:v*(x1-x0)};
    });
  };
  const profile=[
    [-2.068,1.06,steel],[-2.124,1.103,chrome],[-2.093,1.159,steel],
    [-1.891,1.223,fin],[-1.332,1.296,fin],[-.421,1.304,fin],
    [.955,1.175,teal],[1.107,1.157,steel],[1.158,.761,iron],
    [1.91,.727,steel],[2.23,.615,black],[2.262,.34,steel],[2.728,.091,iron]
  ];
  for(let i=1;i<profile.length;i++) {
    const [x,r]=profile[i],[a,b,m]=profile[i-1];
    radial(m,a,x,b,r);
  }
  radial(fan,-2.067,-1.394,1.061,.978);
  k.rod(black,[-1.381,0,0],[-1.357,0,0],1.028,30);
  for(let i=0;i<22;i++){
    const a=TAU*i/22;
    k.grid(iron,1,4,(u,v)=>{
      const t=a+.195*u+.331*v*v;
      const r=.184+.813*v;
      return {p:[-1.371-.115*u-.129*v,r*Math.cos(t),r*Math.sin(t)],u:u*.217,v:v*.835};
    });
  }
  radial(fan,-1.979,-1.521,.029,.224,16);
  radial(iron,-1.522,-1.386,.224,.248,16);
  k.rod(white,[-1.981,0,0],[-1.972,0,0],.043,10);
  k.box(pearl,.412,1.294,0,3.611,.561,.441,.155);
  k.ellipsoid(pearl,1.78,1.518,0,2.38,.434,.237,12);
}
function wheels(k){
  for(const [x,z,r,axle] of [[5.487,0,.419,1],[20.263,-3.952,.633,2],[20.263,3.952,.633,2]]){
    k.rod(steel,[x,r,z],[x,3.041,z],.123,10);
    k.rod(chrome,[x,r+.04,z],[x,1.273,z],.142,10);
    k.rod(iron,[x-.21,r+.19,z],[x-1.119,2.757,z],.083,8);
    for(const d of sides){
      k.rod(steel,[x,r,z],[x+.842,2.566,z+d*.577],.07,7);
      k.box(pearl,x-.187,1.881,z+d*.302,.787,.969,.05,.021);
    }
    for(let i=0;i<axle;i++){
      const a=x+(i-.5*(axle-1))*1.349;
      k.rod(iron,[a,r,z-.491],[a,r,z+.491],r*.31,10);
      for(const d of sides){
        k.rod(tire,[a,r,z+d*.107],[a,r,z+d*.529],r,19);
        k.rod(rubber,[a,r,z+d*.528],[a,r,z+d*.565],r*.893,19);
        k.rod(steel,[a,r,z+d*.565],[a,r,z+d*.58],r*.512,15);
        k.rod(fan,[a,r,z+d*.578],[a,r,z+d*.59],r*.389,12);
      }
      k.shade(a,.014,z,r*4,2.479,.871);
    }
  }
}
function craft(k,e,detail){
  for(const [i,section] of sections.entries()){
    if(!i)continue;
    const x=section[0],start=sections[i-1][0];
    // the skin, split round the open door
    const {x0,x1,a0,a1}=DOOR_GAP,n=detail?44:20,m=detail?4:2;
    if(x<=x0||start>=x1)loft(k,enamel,start,x,0,TAU,0,n,m);
    else{
      const cuts=[start,Math.max(start,x0),Math.min(x,x1),x];
      for(let j=0;j<3;j++){
        const a=cuts[j],b=cuts[j+1];if(b-a<1e-4)continue;
        if(j===1){loft(k,enamel,a,b,0,a0,0,Math.round(n*a0/TAU),m);loft(k,enamel,a,b,a1,TAU,0,Math.max(2,Math.round(n*(TAU-a1)/TAU)),m)}
        else loft(k,enamel,a,b,0,TAU,0,n,m);
      }
    }
    const fade=clamp((x-1.291)/6.749)*clamp((41.6-x)/8.271);
    if(fade>.02&&start>.9){
      loft(k,belly,start,x,2.154,TAU-2.154,.027,detail?18:9,3);
      for(const s of sides)loft(k,teal,start,x,s*2.108,s*2.17,.033,detail?3:1,2);
    }
  }
  k.rod(iron,[41.527,5.326,0],[41.772,5.335,0],.139,10);
  flightDeck(k);
  passengerDeck(k,e);
  airfoils(k,e);
  wheels(k);
  for(const f of sides)k.local(13.614,1.971,f*6.493,0,b=>turbofan(b));
  k.shade(19,.006,0,54.838,12.589,.469);
  k.shade(21,.009,0,14.719,42.8,.33);
}
export function aircraft(e,s,ground){
  const a=e.kit();
  craft(a,e,true);
  a.build('Aurelia Air · AM-38',s.parent,[[44.67,ground,-17.979,.131],[47.983,ground,30.561,.088]]);
  // a dark plug in the open door of the aircraft that has no cabin built behind it
  const plug=()=>{
    const q=e.kit(),[cy,w]=section(4.759);
    q.box(mat(0x1a2230,'enamel',1,.6,.1),4.759,cy-.05,-(w-.22),1.0,2.0,.04);
    return q;
  };
  const taxi=e.kit();
  craft(taxi,e,false);
  const moving=taxi.build('Taxiing · AM-38',s.parent);
  plug().build('AM-38 · door',moving);
  const far=plug().build('AM-38 · door',s.parent);far.position.set(47.983,ground,30.561);far.rotation.y=.088;
  moving.rotation.y=HALF;
  moving.position.set(111,ground,80);
  s.motion.push(t=>{
    const trip=((t+48)%212+212)%212;
    moving.position.z=trip*2.378-258;
    moving.visible=Math.abs(moving.position.z)<167;
  });
}
