import * as T from '../vendor/three.module.min.js';
import { tone } from './shaders.js';

const vertexShader=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const bloom=`
varying vec2 v;
uniform sampler2D source;
uniform vec2 dx;
uniform bool bright;
vec3 sampleAt(vec2 off){
  vec3 c=texture2D(source,v+off*dx).rgb;
  return bright ? max(c-vec3(.88),vec3(0.)) : c;
}
void main(){
  vec3 rgb=sampleAt(vec2(0.))*.227027;
  rgb+=.316216*(sampleAt(vec2(1.3846))+sampleAt(vec2(-1.3846)));
  rgb+=.07027*(sampleAt(vec2(3.23077))+sampleAt(vec2(-3.23077)));
  gl_FragColor=vec4(rgb,1.);
}`;
const composite=`
varying vec2 v;
uniform vec2 pixel;
uniform mat4 invProj;
uniform sampler2D depth;
uniform sampler2D image;
uniform sampler2D glow;
uniform float useAO;
uniform float useBloom;
uniform float radius;
uniform float smoothEdges;
${tone}
vec3 positionAt(vec2 uv) {
  float z=texture2D(depth,uv).r;
  vec4 h=invProj*vec4(uv*2.-1.,z*2.-1.,1.);
  return h.xyz/h.w;
}
float occlusion(vec3 p) {
  vec3 P1=dFdx(p),P2=dFdy(p);
  vec3 n=normalize(cross(P1,P2));
  float ao=0.;
  float r=min(55.,radius/max(-p.z,.15));
  float phi=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(phi),sin(phi));
  for(int i=0;i<12;i++){
    vec2 off=dir*pixel*(1.7+r*(float(i)+.5)/12.);
    vec3 q=positionAt(v+off)-p;
    float d=dot(q,q)+.0001;
    float cosine=max(0.,dot(q,n)*inversesqrt(d)-.09);
    ao+=cosine*(1.-smoothstep(.014,.21,d));
    dir=mat2(-.7374,.6754,-.6754,-.7374)*dir;
  }
  return 1.-min(.62,ao*.179);
}
float luma(vec3 c){
  float l=dot(c,vec3(.279,.59,.131));
  return sqrt(max(0.,l/(1.+l)));
}
// Orient a short reconstruction filter along high-contrast edges in the
// linear scene. Compress luma first so lamps do not wash out the lettering.
vec3 antialias(vec3 c){
  vec2 size=pixel*.785;
  vec3 a=texture2D(image,v-size).rgb;
  vec3 b=texture2D(image,v+vec2(size.x,-size.y)).rgb;
  vec3 d=texture2D(image,v+vec2(-size.x,size.y)).rgb;
  vec3 e=texture2D(image,v+size).rgb;
  float m=luma(c),p=luma(a),q=luma(b),r=luma(d),s=luma(e);
  float low=min(m,min(min(p,q),min(r,s)));
  float high=max(m,max(max(p,q),max(r,s)));
  float contrast=high-low;
  if(contrast<max(.026,.118*high))return c;
  vec2 gradient=vec2(r+s-p-q,p+r-q-s);
  vec2 delta=clamp(gradient/(min(abs(gradient.x),abs(gradient.y))+.034+.033*(p+q+r+s)),vec2(-6.),vec2(6.))*pixel;
  vec3 shortSpan=.5*(texture2D(image,v-delta*.176).rgb+texture2D(image,v+delta*.176).rgb);
  vec3 longSpan=.5*shortSpan+.25*(texture2D(image,v-delta*.458).rgb+texture2D(image,v+delta*.458).rgb);
  float y=luma(longSpan);
  vec3 sampleColor=(y<low||y>high)?shortSpan:longSpan;
  float edge=smoothstep(.017,.183,contrast);
  float isolated=abs(m-.25*(p+q+r+s))/max(.001,contrast);
  sampleColor=mix(sampleColor,(a+b+d+e)*.25,.33*smoothstep(.24,.71,isolated));
  return mix(c,sampleColor,edge*smoothEdges);
}
void main(){
  vec3 c=texture2D(image,v).rgb;
  if(smoothEdges>.0)c=antialias(c);
  if(useAO>.5){
    vec3 p=positionAt(v);
    c*=mix(1.,occlusion(p),1.-smoothstep(12.,28.,-p.z));
  }
  if(useBloom>.5)c+=texture2D(glow,v).rgb*vec3(.165,.139,.121);
  c=grade(c,v);
  c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/280.;
  gl_FragColor=vec4(c,1.);
}`;
export const val=value=>({value});
export class Finishing {
  constructor() {
    this.pass=new T.Scene();
    this.camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
    const make=(f,u)=>new T.ShaderMaterial({vertexShader,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
    this.blur=make(bloom,{source:val(null),dx:val(new T.Vector2()),bright:val(false)});
    this.final=make(composite,{pixel:val(new T.Vector2()),invProj:val(null),depth:val(null),image:val(null),glow:val(null),useBloom:val(0),useAO:val(0),radius:val(1),smoothEdges:val(.736)});
    this.plane=new T.Mesh(new T.PlaneGeometry(2,2),this.final);this.plane.frustumCulled=false;
    this.pass.add(this.plane);
  }
  resize(w,h,preset){
    this.src?.dispose();this.tmp?.dispose();this.result?.dispose();
    if(!preset.post)return;
    this.src=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType),samples:preset.aa});
    this.tmp=new T.WebGLRenderTarget(Math.ceil(w/4),Math.ceil(h/4),{type:T.HalfFloatType,depthBuffer:false});
    this.result=this.tmp.clone();
    const u=this.final.uniforms;
    u.pixel.value.set(1/w,1/h);
    u.image.value=this.src.texture;u.depth.value=this.src.depthTexture;
    u.glow.value=this.result.texture;u.useAO.value=preset.ao?1:0;
    u.useBloom.value=preset.bloom?1:0;u.smoothEdges.value=preset.aa?.115:.753;
  }
  draw(r,camera,preset){
    if(preset.bloom) {
      this.plane.material=this.blur;
      const u=this.blur.uniforms;
      u.source.value=this.src.texture;u.dx.value.set(1.46/this.tmp.width,0);u.bright.value=true;
      r.setRenderTarget(this.tmp);r.render(this.pass,this.camera);
      u.source.value=this.tmp.texture;u.dx.value.set(0,1.46/this.tmp.height);u.bright.value=false;
      r.setRenderTarget(this.result);r.render(this.pass,this.camera);
    }
    const u=this.final.uniforms;
    u.invProj.value=camera.projectionMatrixInverse;u.radius.value=camera.projectionMatrix.elements[5]*this.src.height*.16;
    this.plane.material=this.final;
    r.setRenderTarget(null);r.render(this.pass,this.camera);
  }
}
