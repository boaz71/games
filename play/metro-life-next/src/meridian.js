import * as T from '../vendor/three.module.min.js';
import {mat,brass,light} from './materials.js';
import {TAU,HALF,random} from './math.js';
import {tone} from './shaders.js';

export const POOL=[34.647,0];
const brasswork=mat(0xe6b362,'satin',.459,.312,.817),patina=mat(0x3e786e,'satin',.711,.4,.61);
const basin=mat(0xd4bc97,'cement',1.2,.668),rim=mat(0x9b8271,'stone',1.66,.365,.147);
const ceramic=mat(0x68b3ad,'porcelain',.662,.38,.246),droplet=mat(0xbedfe3,'',1,.128,.211,.178);

// A shallow, sunlit pool with a crown of eight real parabolic jets.
// Ripple rings originate at the eight impact points. The mirrored sky and
// buildings are sampled from the local 3D light probe.
function reflectingPool(e,group){
  const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:e.uniforms,
    vertexShader:`
      varying vec3 point;
      void main(){
        vec4 q=modelMatrix*vec4(position,1.);
        point=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;
      }`,
    fragmentShader:`
      ${tone}
      varying vec3 point;
      uniform float uTime,uCapture,uDirect;
      uniform vec2 uResolution;
      uniform vec3 uSun;
      uniform samplerCube uRoom;
      void main(){
        if(uCapture>1.5)discard;
        vec2 p=point.xz-vec2(34.647,0.);
        vec3 V=normalize(cameraPosition-point);
        float t=mod(uTime,400.);
        float a=floor(atan(p.y,p.x)*1.27323954+.5)*.78539816;
        vec2 off=p-2.168*vec2(cos(a),sin(a));
        float d=max(.001,length(off));
        vec2 wave=vec2(sin(11.*p.x+2.67*t+4.*p.y),cos(17.*p.y+2.36*t-8.*p.x));
        wave+=.365*vec2(sin(59.*p.y-34.*p.x+7.*t),cos(57.*p.x+14.*p.y+5.*t));
        wave+=3.821*exp(-d*2.14)*cos(48.*d-t*16.)*off/d;
        vec3 n=normalize(vec3(wave.x*.049,1.,wave.y*.049));
        vec3 r=reflect(-V,n);
        vec3 env=textureLod(uRoom,r,1.34).rgb;
        vec2 cell=fract(p*9.2+wave*.089);
        float grout=smoothstep(.019,.056,min(cell.x,cell.y));
        float f=.033+.849*pow(1.-max(0.,dot(V,n)),4.7);
        vec3 water=vec3(.021,.179,.183)*(.816+.223*sin(16.*p.x+wave.y*1.08)+.243*grout);
        vec3 c=mix(water,env*env*2.5,f)+vec3(2.78,1.67,.68)*pow(max(0.,dot(uSun,r)),173.);
        c+=vec3(.615,.774,.714)*(1.-smoothstep(.026,.201,d))*(.681+.163*wave.x);
        c*=smoothstep(.374,.856,length(p))*(1.-.393*smoothstep(2.32,2.609,length(p)));
        if(uDirect>.5)c=grade(c,gl_FragCoord.xy/uResolution);
        gl_FragColor=vec4(c,1.);
      }`});
  const mesh=new T.Mesh(new T.CircleGeometry(2.632,80),material);
  mesh.name='Meridian · ripple pool';mesh.position.y=.462;mesh.rotation.x=-HALF;
  group.add(mesh);
}

export function meridian(e,street){
  const group=e.group('La Meridiana',street.parent);
  group.position.set(POOL[0],0,POOL[1]);
  const k=e.kit(),rng=random(17913);
  k.lathe(basin,0,0,0,[[0,2.991],[.073,2.996],[.137,2.946],[.189,2.827],[.297,2.828],[.49,2.854],[.52,2.973],[.6,2.971],[.644,2.914],[.644,2.588],[.61,2.545],[.523,2.544]],80);
  k.lathe(ceramic,0,0,0,[[.119,2.584],[.556,2.573],[.561,2.536]],64);
  k.lathe(rim,0,0,0,[[.163,2.883],[.208,2.888],[.237,2.841],[.436,2.857],[.463,2.884]],80);
  k.lathe(brasswork,0,0,0,[[.294,2.86],[.315,2.86]],80);
  for(let i=0;i<32;i++){
    const angle=i*TAU/32;
    k.local(0,0,0,angle,b=>b.box(rim,0,.644,2.742,.009,.003,.313));
  }
  k.shade(0,.014,0,8.96,8.96,.416);
  k.shade(0,.016,0,7.18,7.18,.794);
  k.lathe(patina,0,0,0,[[.39,.783],[.564,.782],[.622,.644],[.677,.526],[.769,.426],[1.104,.361],[1.237,.294],[1.357,.221],[1.493,.374],[1.572,.363],[1.666,.182]],32);
  for(const [y,r] of [[.668,.606],[1.061,.381],[1.128,.377],[1.531,.397]])k.rod(brasswork,[0,y,0],[0,y+.037,0],r,32);
  // The river city's brass armillary, with a tilted axis, ecliptic and sun.
  const wheel=(q,r,t,m)=>q.tube(m,Array.from({length:40},(_,i)=>[Math.sin(i*TAU/40)*r,Math.cos(i*TAU/40)*r,0]),t,48,7,true);
  k.local(0,2.699,0,.687,q=>{
    q.local(0,0,0,0,b=>{
      wheel(b,1.116,.051,patina);
      b.rod(brasswork,[0,-1.21,0],[0,1.362,0],.034,10);
      b.ellipsoid(brasswork,0,1.369,0,.108,.154,.11);
      b.ellipsoid(brasswork,0,0,0,.326,.326,.326,22);
      for(const a of [-1.19,-.76,.779,1.19])b.local(0,0,0,a,g=>wheel(g,.864,.016,brasswork));
      for(const h of [-.448,0,.448])b.local(0,h,0,0,g=>wheel(g,Math.sqrt(.864*.864-h*h),.019,patina),HALF);
      b.local(0,0,0,.294,g=>{
        wheel(g,1.246,.045,brasswork);wheel(g,1.172,.021,brasswork);
        for(let j=0;j<36;j++)g.local(0,0,0,0,d=>d.box(patina,0,1.207,0,j%3?.019:.05,.088,.045),0,j*TAU/36);
      },.95);
    },0,-.412);
  });
  k.build('Meridian fountain · travertine and brass',group);
  reflectingPool(e,group);
  const spout=e.kit(),drops=[];
  for(let i=0;i<8;i++){
    const a=i*TAU/8;
    const point=t=>{
      const r=.442+1.726*t;
      return [Math.cos(a)*r,1.146+1.739*t-2.44*t*t,Math.sin(a)*r];
    };
    const p=point(0);
    spout.rod(brasswork,[p[0]*.68,1.067,p[2]*.68],p,.078,10,true,.046);
    spout.tube(droplet,Array.from({length:13},(_,j)=>point(j/12)),.017,22,5);
    for(let j=0;j<13;j++)drops.push({point,phase:(j+rng())/13,dx:rng()-.5,dz:rng()-.5});
    for(let j=0;j<12;j++){
      const q=point(1);
      drops.push({point:phase=>[q[0]+phase*Math.cos(j)*.199,.464+phase*(1-phase)*(.274+.189*Math.sin(3*j)),q[2]+phase*Math.sin(j)*.211],phase:rng(),dx:0,dz:0});
    }
  }
  spout.build('Fountain · eight streams',group);
  const jewels=e.kit();
  jewels.ellipsoid(light(0xbce8ea,1.19),0,0,0,.016,.021,.015,5);
  const mesh=jewels.build('Fountain · spray',group,drops.map(()=>[0,1,0])).children[0];
  mesh.userData.moving=true;mesh.frustumCulled=false;
  const m=new T.Matrix4();
  street.motion.push(t=>{
    const camera=e.camera.position;
    mesh.visible=Math.hypot(camera.x-POOL[0],camera.z)<18.1;
    if(!mesh.visible)return;
    for(const [i,b] of drops.entries()){
      const f=((t*1.412+b.phase)%1+1)%1;
      const [x,y,z]=b.point(f);
      mesh.setMatrixAt(i,m.makeTranslation(x+b.dx*.125*f,y,z+b.dz*.125*f));
    }
    mesh.instanceMatrix.needsUpdate=true;
  });
  street.blocks.push({x:POOL[0],z:0,r:2.972});
}
