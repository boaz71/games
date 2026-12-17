import * as T from '../vendor/three.module.min.js';
import {tone} from './shaders.js';
import {random} from './math.js';

// Fine wind chop is sampled in metres. Four longer waves displace the
// surface and supply the analytical slope for the reflected view vector.
export function tidalWater(e,height,centre=0,radius=36.09){
  const g=new T.PlaneGeometry(72.27,160.11,78,153);
  g.rotateX(-Math.PI/2);
  const rng=random(1001),texels=new Uint8Array(256*256*2);
  for(let j=0;j<texels.length;j++)texels[j]=rng()*256;
  const noise=new T.DataTexture(texels,256,256,T.RGFormat);
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter;
  noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.generateMipmaps=true;noise.needsUpdate=true;
  const vertexShader=`
    uniform float uTime;
    varying vec3 pt;
    varying vec2 slope;
    void wave(vec2 direction,float h,float speed){
      float a=dot(direction,pt.xz)+speed*uTime;
      slope+=h*cos(a)*direction;
      pt.y+=h*sin(a);
    }
    void main(){
      pt=(modelMatrix*vec4(position,1.)).xyz;slope=vec2(0.);
      wave(vec2(1.066,.313),.0441,.691);
      wave(vec2(1.763,-1.77),.0258,1.077);
      wave(vec2(-.994,2.337),.0163,1.382);
      wave(vec2(3.371,1.265),.0109,1.817);
      gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
    }`;
  const fragmentShader=`
    uniform vec3 uSun;
    uniform float uTime;
    uniform float uCapture;
    uniform sampler2D detail;
    uniform vec2 shore;
    uniform sampler2D uFloor;
    uniform mat4 uProject;
    uniform float uMirror;
    uniform float uDirect;
    uniform vec2 uResolution;
    uniform sampler2D uSunMap;
    uniform mat4 uSunProject;
    varying vec3 pt;
    varying vec2 slope;
    ${tone}
    void main(){
      vec3 v=normalize(cameraPosition-pt);
      vec2 wind=uTime*vec2(.01023,-.00843);
      vec2 a=texture2D(detail,pt.xz*vec2(.064,.076)+wind).rg-.5;
      vec2 b=texture2D(detail,pt.zx*vec2(.027,.032)-wind*.48).rg-.5;
      vec2 s=slope+.181*a+.142*b;
      vec3 n=normalize(vec3(-s.x,1.,-s.y));
      vec3 R=reflect(-v,n);
      float f=.042+.876*pow(1.-max(.0,dot(n,v)),4.291);
      vec3 check=(uSunProject*vec4(pt,1.)).xyz*.5+.5;
      float shade=step(check.z-.00057,texture2D(uSunMap,check.xy).r);
      float spec=max(.0,dot(R,uSun));
      float light=pow(spec,21.38);
      vec3 sky=mix(vec3(.483,.668,.762),vec3(1.962,1.032,.371),light);
      float coast=1.-smoothstep(.8315*shore.y,shore.y,abs(pt.x-shore.x));
      float deck=shore.x>.5?smoothstep(1.94,4.04,abs(pt.z-304.)):smoothstep(1.05,5.85,abs(pt.x));
      vec3 water=mix(vec3(.016,.055,.061),vec3(.067,.177,.187),coast*(.34+.66*shade)*(.6+.4*deck));
      float dist=length(cameraPosition-pt);
      if(uMirror>.5){
        vec4 q=uProject*vec4(pt,1.);
        vec2 uv=q.xy/q.w*.5+.5;
        float edge=smoothstep(.001,.093,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
        vec3 viewSlope=mat3(viewMatrix)*vec3(s.x,0.,s.y);
        vec2 perturbed=uv+vec2(.094*viewSlope.x,.241*viewSlope.z+.026*s.x);
        vec3 image=textureLod(uFloor,perturbed,.981).rgb;
        sky=mix(sky,image,edge*.985);
      }
      vec3 glints=vec3(1.,.641,.32)*(pow(spec,1448.)*11.+pow(spec,197.)*1.791+light*.104);
      vec3 rgb=mix(water,sky,clamp(.189+f*.774,.12,.938))+glints*shade;
      rgb*=mix(.46,1.,deck);
      rgb=mix(rgb,vec3(.62,.571,.534),1.-exp(-dist*.00269));
      if(uCapture>1.5&&uCapture<2.5)rgb=sqrt(clamp(rgb/2.6,0.,1.));
      else if(uDirect>.5)rgb=grade(rgb,gl_FragCoord.xy/uResolution);
      gl_FragColor=vec4(rgb,1.);
    }`;
  const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{...(e.uniforms||{}),detail:{value:noise},shore:{value:new T.Vector2(centre,radius)}}});
  const mesh=new T.Mesh(g,material);mesh.position.y=height;mesh.name='Lume · tidal water';
  mesh.userData.noReflection=true;mesh.renderOrder=18;
  return mesh;
}
