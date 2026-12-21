import * as T from '../vendor/three.module.min.js';
import {STOPS} from './timetable.js';
import {random} from './math.js';
import {tone} from './shaders.js';

// One late afternoon. Both the sky and the terrace shadow camera share the
// direction. The sky is generated from a 3D view ray and moving cloud layers.
export const sunlight=new T.Vector3(.711,.192,-.678).normalize();

export function atmosphere(e,s){
  const pixels=new Uint8Array(256*256);
  const rng=random(278);
  for(let i=0;i<pixels.length;i++)pixels[i]=rng()*256;
  const noise=new T.DataTexture(pixels,256,256,T.RedFormat);
  noise.wrapS=noise.wrapT=T.RepeatWrapping;
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter;
  noise.generateMipmaps=true;noise.needsUpdate=true;
  const vertexShader=`
  varying vec3 viewRay;
  void main(){
    viewRay=position;
    vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=p.xyww;
  }`;
  const fragmentShader=`
    uniform vec3 uSun;
    uniform float uTime;
    uniform sampler2D detail;
    uniform float uCapture;
    uniform float uDirect;
    uniform vec2 uResolution;
    varying vec3 viewRay;
    ${tone}
    float density(vec2 p){
      float v=0.;
      mat2 m=mat2(.811,.585,-.585,.811);
      float amplitude=.528;
      for(int i=0;i<6;i++){
        v+=amplitude*texture2D(detail,p).r;
        p=m*p*2.146;amplitude*=.485;
      }
      return v;
    }
    void main(){
      vec3 d=normalize(viewRay);
      // Downstairs only a ray through an actual opening can see the sky.
      // In particular the far clip of the bore must remain dark even
      // while looking obliquely past a stairwell.
      if(cameraPosition.z<363.&&cameraPosition.y<7.443){
        float height=7.448-cameraPosition.y;
        vec2 floorPoint=cameraPosition.xz+d.xz*(height/max(.00001,d.y));
        float station=cameraPosition.z<160.?0.:320.;
        if(d.y<=0.||floorPoint.x<18.107||floorPoint.x>27.209||
           abs(abs(floorPoint.y-station)-16.)>3.119)discard;
      }
      float cosine=clamp(dot(d,uSun),0.,1.);
      float up=max(0.,d.y);
      float low=exp(-up*4.62);
      vec3 zenith=mix(vec3(.346,.658,1.173),vec3(.037,.147,.416),smoothstep(.134,.918,up));
      vec3 horizon=mix(vec3(1.1,.95,.846),vec3(2.84,1.366,.572),pow(cosine,4.));
      vec3 color=mix(zenith,horizon,low);
      vec2 pos=(cameraPosition.xz+d.xz*1280./max(.013,up+.022))/54600.;
      pos.y*=1.38;
      vec2 wind=vec2(uTime*.000036,uTime*.000012);
      float edge=smoothstep(.008,.126,up);
      float f=density(pos+wind);
      float cloud=smoothstep(.524,.757,f)*edge;
      float silver=smoothstep(.25,.66,density(pos-.00132*uSun.xz+wind));
      float glow=pow(cosine,7.);
      vec3 light=mix(vec3(1.15,1.091,1.047),vec3(2.745,1.569,.68),glow);
      vec3 shadow=mix(vec3(.387,.411,.498),vec3(.737,.548,.429),glow);
      color=mix(color,mix(light,shadow,silver*silver),cloud);
      float wisps=smoothstep(.46,.731,density(pos*vec2(.654,3.17)+.38-wind*.55));
      color+=edge*wisps*vec3(.33,.226,.17)*(.351+glow);
      color+=vec3(1.98,1.09,.4)*pow(cosine,62.);
      color+=vec3(4.17,2.67,1.06)*pow(cosine,552.);
      color+=vec3(21.5,17.,10.35)*(1.-smoothstep(.006,.0108,length(d-uSun)));
      color=mix(color,vec3(.394,.348,.314),smoothstep(.001,.115,-d.y));
      color*=.827;
      if(uCapture>1.5&&uCapture<2.5)color=sqrt(clamp(color/2.6,0.,1.));
      else if(uDirect>.5)color=grade(color,gl_FragCoord.xy/uResolution);
      gl_FragColor=vec4(color,1.);
    }
  `;
  const u=e.uniforms;
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,
    uniforms:{uSun:u.uSun,uTime:u.uTime,uCapture:u.uCapture,uDirect:u.uDirect,uResolution:u.uResolution,detail:{value:noise}},
    side:T.BackSide,depthWrite:false,depthTest:true,depthFunc:T.LessEqualDepth});
  const sky=new T.Mesh(new T.BoxGeometry(2,2,2),mat);
  sky.name='Atmosphere';sky.frustumCulled=false;sky.renderOrder=198;
  sky.layers.enable(1);s.sky=sky;e.scene.add(sky);
}

export function sunlightUniforms(){
  return {uMovingMap:{value:null},uMovingReady:{value:0},uMovingProject:{value:new T.Matrix4()},
    uSun:{value:sunlight},uSunMap:{value:null},uSunProject:{value:new T.Matrix4()},
    uShadowStep:{value:new T.Vector2()},uSunReady:{value:0}};
}

// An orthographic depth pass is shared across every viewpoint, including
// the ground reflection and the train. Glass and moving geometry are omitted.
export function exposeTerminal(e,world){
  const station=world.stations[2];
  if(!station)return;
  const u=e.uniforms,r=e.renderer;
  // Sample the same alpha mask as the canopies. A solid quad in this pass
  // would leave broad rectangular shadows across the paving and windows.
  const depth=new T.ShaderMaterial({side:T.DoubleSide,colorWrite:false,
    uniforms:{picture:u.uArt},
    vertexShader:`
      attribute vec4 finish;
      varying vec3 coords;
      void main(){
        coords=vec3(uv,finish.x*255.);
        vec4 local=vec4(position,1.);
        #ifdef USE_INSTANCING
          local=instanceMatrix*local;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*local;
      }`,
    fragmentShader:`
      uniform sampler2D picture;
      varying vec3 coords;
      void main(){
        if(abs(coords.z-25.)<.49&&texture2D(picture,coords.xy).r<.41)discard;
        gl_FragColor=vec4(0.);
      }`});
  for(const item of e.lods)if(item.far)item.group.visible=false;
  e.scene.overrideMaterial=depth;
  const map=(group,point,width,height,length,up,down,reach)=>{
    const scale=Math.min(1,r.capabilities.maxTextureSize/width);
    const w=width*scale,h=height*scale;
    const target=new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
    target.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
    target.depthTexture.minFilter=target.depthTexture.magFilter=T.NearestFilter;
    const c=new T.OrthographicCamera(-length,length,up,down,.5,reach*2);
    c.position.copy(point).addScaledVector(sunlight,reach);c.lookAt(point);c.updateMatrixWorld();
    c.layers.set(3);
    const before=group.visible;
    group.visible=true;
    group.traverse(m=>{
      if(m.userData.type==='solid'&&!m.userData.moving&&!/Baggage tug|Taxiing|Conveyor|Far range|moored sloops/.test(m.name))m.layers.enable(3);
    });
    r.setRenderTarget(target);r.render(e.scene,c);r.setRenderTarget(null);
    group.traverse(m=>m.layers.disable(3));
    group.visible=before;
    const project=new T.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
    return {target,project,step:new T.Vector2(1/w,1/h)};
  };
  e.sunMain=map(station.parent,new T.Vector3(27,.45,STOPS[2].z),4096,2048,64,30,-18,126);
  e.sunWater=map(world.basin.parent,new T.Vector3(0,0,world.basin.parent.position.z),3072,1536,145,63,-47,253);
  e.sunSquare=map(world.gardens.parent,new T.Vector3(32,8.78,0),3072,1536,43,30,-12,135);
  e.sunOrlo=map(world.square.parent,new T.Vector3(54,8.86,320),3072,1536,65,31,-18,141);
  // The western neighbourhoods (Lantern Row, Kiln Hill), one map each.
  e.sunWest={};
  for(const zone of [world.lanterns,world.kiln,world.harbour,world.hill])if(zone)e.sunWest[zone.id]=map(zone.parent,new T.Vector3(36,8.8,zone.z),2048,1024,48,30,-12,135);
  e.scene.overrideMaterial=null;depth.dispose();
  // which: the station whose street is in view (0 Civic Gardens, 1 Market
  // Square, 3 and 4 the western neighbourhoods); anything else is the terminal.
  e.bindSun=(coast,which=-1)=>{
    const m=coast?e.sunWater:which===1?e.sunOrlo:which===0?e.sunSquare:e.sunWest[which]||e.sunMain;
    if(u.uSunMap.value===m.target.depthTexture)return;
    u.uShadowStep.value.copy(m.step);u.uSunProject.value.copy(m.project);
    u.uSunMap.value=m.target.depthTexture;u.uCoast.value=Number(coast);
  };
  e.bindSun(false);
  u.uSunReady.value=1;
}
