import * as T from '../vendor/three.module.min.js';
import { loadSurfaces } from './materials.js';
import { Kit } from './mesh.js';
import { vertex, fragment } from './shaders.js';
import { Finishing, val } from './post.js';
import { sunlightUniforms,exposeTerminal } from './daylight.js';
import { FACE,installProbes } from './probes.js';
import { TIDE } from './basin.js';
import { STOPS } from './timetable.js';

export const presets={
  // Phones and tablets (touch.js picks it by default): a lower internal resolution, shorter range, no mirrors.
  Mobile:     {limit: 760,aa:0,post:false,mirror:0,ao:false,bloom:false,range:76,lod:.45,aniso:1},
  Performance:{limit: 900,aa:0,post:false,mirror:0,ao:false,bloom:false,range:85,lod:.58,aniso:2},
  Balanced:   {limit:1152,aa:0,post:true,mirror:.29,ao:false,bloom:true,range:94,lod:.78,aniso:4},
  High:       {limit:1600,aa:0,post:true,mirror:.44,ao:true,bloom:true,range:104,lod:1,aniso:6},
  Cinematic:  {limit:2560,aa:4,post:true,mirror:.65,ao:true,bloom:true,range:145,lod:1.38,aniso:8}
};

export class Engine {
  constructor(canvas){
    this.canvas=canvas;
    const r=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
    r.setClearColor(0x0b101a,1);
    r.info.autoReset=false;
    const gl=r.getContext();
    const ext=gl.getExtension('WEBGL_debug_renderer_info');
    this.gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'WebGL 2';
    this.fp16=!!gl.getExtension('EXT_color_buffer_float')||!!gl.getExtension('EXT_color_buffer_half_float');
    this.camera=new T.PerspectiveCamera(61,16/9,.035,170);
    this.camera.rotation.order='YXZ';
    this.mirrorCam=this.camera.clone();
    this.scene=new T.Scene();
    this.lods=[];
    this.post=new Finishing();
    this.project=new T.Matrix4();
    this.materials={};this.counter=0;
    // Restrict costly full lighting to visible surfaces. Use the identical
    // world-to-clip expression as the colour pass with a small positive
    // polygon offset for precision near curved trim and flush decals.
    this.occluder=new T.ShaderMaterial({
      colorWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,
      vertexShader:`
        void main(){
          mat4 world=modelMatrix;
          #ifdef USE_INSTANCING
            world=world*instanceMatrix;
          #endif
          vec4 p=world*vec4(position,1.);
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,fragmentShader:'void main(){gl_FragColor=vec4(0.);}'
    });
    this.prepass=true;
  }
  async init(art){
    this.art=art;
    const [[color,detail],irradiance,heritage]=await Promise.all([
      loadSurfaces(4),new T.TextureLoader().loadAsync('assets/irradiance.png'),
      new T.TextureLoader().loadAsync('assets/market-light.png')
    ]);
    for(const map of [irradiance,heritage]){map.flipY=false;map.anisotropy=4;map.needsUpdate=true}
    this.uniforms={...sunlightUniforms(),
      uCoast:val(0),uReflectY:val(.022),uLighting:val(irradiance),uHeritage:val(heritage),uColor:val(color),uDetail:val(detail),uArt:val(art.texture),uInfo:val(art.info),
      uRoom:val(null),uCabin:val(null),uFloor:val(null),uProject:val(this.project),
      uGlaze:val(null),uPane:val(0),uGlazeProject:val(new T.Matrix4()),
      uMirror:val(0),uQuality:val(1),uCapture:val(0),uProbes:val(0),uDirect:val(0),uResolution:val(new T.Vector2()),
      uTrain:val(0),uHead:val(1),uDoor:val(0),uWarning:val(0),uTime:val(0),uNight:val(0),uExposure:val(.918),
      uStops:val(new T.Vector3(...STOPS.map(s=>s.z))),uWest:val(new T.Vector2(...STOPS.filter(s=>s.id===3||s.id===4).map(s=>s.z))),uHarbour:val(new T.Vector3(...STOPS.filter(s=>s.line==='M2').map(s=>s.z)))
    };
    for(const type of ['solid','glass','shade','halo']){
      const transparent=type!=='solid';
      this.materials[type]=new T.ShaderMaterial({
        vertexShader:vertex,fragmentShader:fragment,uniforms:this.uniforms,defines:{[type.toUpperCase()]:1},
        transparent,side:T.DoubleSide,depthWrite:!transparent,forceSinglePass:true,
        blending:type==='halo'?T.AdditiveBlending:T.NormalBlending,
        polygonOffset:type==='shade',polygonOffsetFactor:-1,polygonOffsetUnits:-1
      });
    }
  }
  kit(){return new Kit(this)}
  instances(source,places){
    const mesh=new T.InstancedMesh(source.geometry,source.material,places.length);
    mesh.name=source.name;mesh.userData={...source.userData};mesh.renderOrder=source.renderOrder;
    const a=new T.Matrix4();
    places.forEach(([x,y,z,yaw=0],i)=>mesh.setMatrixAt(i,a.makeRotationY(yaw).setPosition(x,y,z)));
    mesh.computeBoundingSphere();
    return mesh;
  }
  group(name,parent=this.scene){
    const group=new T.Group();group.name=name;parent.add(group);return group;
  }
  resize(quality,w=innerWidth,h=innerHeight,override=false){
    const r=this.renderer;
    if(!this.fp16)quality='Performance';
    this.quality=quality;
    const preset=this.preset=presets[quality];
    const s=override?1:Math.min(devicePixelRatio||1,preset.limit/Math.max(w,h));
    const width=Math.max(4,Math.round(w*s)),height=Math.max(4,Math.round(h*s));
    this.camera.aspect=w/h;this.camera.far=preset.range;
    this.camera.updateProjectionMatrix();
    r.setSize(width,height,false);
    const u=this.uniforms;
    u.uResolution.value.set(width,height);u.uQuality.value=Object.keys(presets).indexOf(quality);u.uDirect.value=+!preset.post;
    this.post.resize(width,height,preset);
    this.mirror?.dispose();
    this.mirror=null;
    if(preset.mirror)this.mirror=new T.WebGLRenderTarget(Math.ceil(width*preset.mirror),Math.ceil(height*preset.mirror),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
    this.glaze?.dispose();
    this.glaze=null;u.uGlaze.value=null;u.uPane.value=0;
    if(preset.mirror)this.glaze=new T.WebGLRenderTarget(Math.ceil(width*preset.mirror),Math.ceil(height*preset.mirror),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
    for(const t of [u.uColor,u.uDetail,u.uArt]){
      t.value.anisotropy=Math.min(r.capabilities.getMaxAnisotropy(),preset.aniso);t.value.needsUpdate=true;
    }
    this.counter=0;
  }
  // Probes are rendered from this instance of the station and car, once.
  bake(world,cached=null){
    const r=this.renderer, u=this.uniforms;
    this.basin=world.basin;this.gardens=world.gardens;this.orlo=world.square;this.west=world.districts.filter(z=>z!==world.gardens&&z!==world.square);
    exposeTerminal(this,world);
    const make=(x,y,z)=>{
      const rt=new T.WebGLCubeRenderTarget(FACE,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
      const cam=new T.CubeCamera(.05,z>370?212:y>7?143:46,rt);
      cam.position.set(x,y,z);cam.update(r,this.scene);
      return rt;
    };
    this.scene.traverse(obj=>{
      if(!obj.isMesh)return;
      if(obj.userData.type==='solid'&&!obj.name.startsWith('City blocks')&&/Terrazzo|Glazed concourse|Car \d|Plug door|Aerodynamic shell|Portal|Soffit seams|colonnade|Tunnel lining|barrel|arcades|island|glass and brass|fins|steel and glass|Airfield curtain|Transfers|Transfer gallery|bridge entrance|Apron · taxiway|AM-38|Maple soffit|Stairway|Ticket dispenser|ochre district|stone quays|mouths of the bore|Glasshouse|Bridge · cap/.test(obj.name))
        obj.layers.enable(5);
      if(!obj.userData.noReflection&&!/Sleepers|Ballast|Permanent|Tunnel|moquette|grips|Seat backs|M1 trucks|Underfloor|Distant|Passing lamps|Segment joints|portal|bellows|Terrazzo|Marble borders|Geometric inlay/.test(obj.name))
        obj.layers.enable(1);
    });
    for(const item of this.lods)if(item.far)item.group.visible=false;
    if(cached){
      installProbes(this,cached);
      return;
    }
    u.uCapture.value=2;
    // Capture the platform without the train. Otherwise the windscreen
    // reflects its own car and a ghost service remains after departure.
    world.train.parent.visible=false;
    const sky=world.stations[2].sky;
    this.gardens.parent.visible=false;
    this.orlo.parent.visible=false;
    this.rooms=world.stations.map(s=>{
      this.bindSun(false,s.id);
      for(const zone of world.districts)zone.stairs.visible=s.id===zone.id;
      for(const t of world.stations)t.parent.visible=s===t;
      sky.visible=s.id===2;
      return make(s.probeX??3.73,1.53,s.z+2.4);
    });
    for(const s of world.stations)s.parent.visible=false;
    this.bindSun(false,1);this.orlo.parent.visible=true;
    this.orlo.stairs.visible=true;
    this.canal=make(48.18,9.127,309.82);
    this.orlo.stairs.visible=false;
    this.orlo.parent.visible=false;
    this.westProbes={};
    for(const zone of this.west){
      this.bindSun(false,zone.id);zone.parent.visible=true;zone.stairs.visible=true;
      this.westProbes[zone.id]=make(32.34,9.01,zone.z+13.7);
      zone.parent.visible=false;zone.stairs.visible=false;
    }
    this.bindSun(false,0);this.gardens.parent.visible=true;
    this.gardens.stairs.visible=true;
    this.square=make(32.34,9.01,13.7);
    this.gardens.stairs.visible=false;
    this.gardens.parent.visible=false;
    this.bindSun(true);this.basin.parent.visible=true;
    this.harbour=make(0,1.51,this.basin.parent.position.z);
    this.bindSun(false);this.basin.parent.visible=false;sky.visible=false;
    world.stations[0].parent.visible=true;this.gardens.stairs.visible=true;
    world.train.parent.visible=true;
    u.uCapture.value=2.25;
    this.cabin=make(.06,1.42,0);
    u.uCapture.value=0;u.uProbes.value=1;
    u.uRoom.value=this.rooms[0].texture;u.uCabin.value=this.cabin.texture;
  }
  markCabin(train){
    train.traverse(o=>{
      if(!o.isMesh||o.material.transparent||/trucks|Underfloor|Aerodynamic shell|Distant straps/.test(o.name))return;
      o.layers.enable(2);
    });
  }
  windows(state){
    const {camera:c,uniforms:u,renderer:r}=this;
    u.uPane.value=0;u.uGlaze.value=null;
    if(!this.glaze||Math.abs(c.position.x)>1.26||Math.abs(c.position.z-state.z)>22.15||c.position.y<.16||c.position.y>2.43)return;
    const dir=c.getWorldDirection(new T.Vector3());
    if(Math.abs(dir.x)<(this.preset.ao?.18:.465))return;
    const side=Math.sign(dir.x);
    const virtual=this.mirrorCam;
    virtual.copy(c);virtual.layers.set(2);
    virtual.position.x=side*2.75-c.position.x;
    dir.x*=-1;
    virtual.up.set(0,1,0).applyQuaternion(c.quaternion);virtual.up.x*=-1;
    virtual.lookAt(dir.add(virtual.position));virtual.far=18;
    virtual.updateProjectionMatrix();virtual.updateMatrixWorld();
    u.uGlazeProject.value.multiplyMatrices(virtual.projectionMatrix,virtual.matrixWorldInverse);
    u.uCapture.value=side>0?3:4;
    r.setRenderTarget(this.glaze);r.render(this.scene,virtual);
    u.uCapture.value=0;u.uGlaze.value=this.glaze.texture;u.uPane.value=side;
  }
  draw(state){
    const {preset,camera:c,renderer:r,uniforms:u,scene}=this;
    const near=STOPS.reduce((a,b)=>Math.abs(c.position.z-a.z)<Math.abs(c.position.z-b.z)?a:b);
    const coast=this.basin.parent.visible;
    const oldTown=this.orlo.parent.visible;
    const westZone=this.west.find(z=>z.parent.visible);
    const outside=(this.gardens.parent.visible||oldTown||!!westZone)&&(c.position.x>18.18||c.position.y>7.364);
    this.bindSun(coast,near.id);
    const far=coast?259:outside?154:near.id===2?Math.max(182,preset.range*1.66):preset.range;
    if(c.far!==far){c.far=far;c.updateProjectionMatrix()}
    u.uRoom.value=coast?this.harbour.texture:outside?(oldTown?this.canal:westZone?(this.westProbes?.[westZone.id]||this.square):this.square).texture:(this.rooms[near.id]||this.rooms[0]).texture;
    u.uTrain.value=state.z;u.uHead.value=state.direction;u.uDoor.value=state.doors;u.uTime.value=state.t;u.uWarning.value=state.warning?1:0;
    r.info.reset();
    this.casters?.render();
    const v=new T.Vector3();
    for(const {group,cutoff,far=false} of this.lods){
      group.getWorldPosition(v);group.visible=(v.distanceToSquared(c.position)<(cutoff*preset.lod)**2)!==far;
    }
    const tidal=coast?TIDE:this.orlo.level+this.orlo.tide;
    const showWater=this.mirror&&c.position.y>tidal&&
      (coast&&Math.abs(c.position.z-this.basin.parent.position.z)<94||oldTown&&outside&&c.position.x>33.7);
    // Terrazzo is excluded from the mirror layer. Keep the wall plinths
    // just below the platform too. The low-resolution reflection is filtered
    // across their contact line and would otherwise sample the city behind it.
    u.uReflectY.value=showWater?tidal:near.id!==2?-.14:.022;
    const showMirror=!coast&&!outside&&this.mirror&&c.position.y>.11&&c.position.y<9.8&&c.position.x>1.2&&c.position.x<34&&STOPS.some(s=>Math.abs(s.z-c.position.z)<47);
    u.uMirror.value=0;
    this.windows(state);
    if(showMirror||showWater){
      const mirror=this.mirrorCam;
      mirror.copy(c);mirror.layers.set(1);
      mirror.position.y=(showWater?tidal*2:0)-c.position.y;
      const dir=c.getWorldDirection(v);
      dir.y*=-1;
      mirror.up.set(0,1,0).applyQuaternion(c.quaternion);
      mirror.up.y*=-1;
      mirror.lookAt(dir.add(mirror.position));
      mirror.far=showWater?245:Math.min(c.far,near.id===2?130:60);mirror.updateProjectionMatrix();mirror.updateMatrixWorld();
      this.project.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
      u.uFloor.value=null;u.uCapture.value=1;
      r.setRenderTarget(this.mirror);r.render(scene,mirror);
      u.uCapture.value=0;u.uFloor.value=this.mirror.texture;u.uMirror.value=1;
    }
    r.setRenderTarget(preset.post?this.post.src:null);
    if(this.prepass){
      scene.overrideMaterial=this.occluder;
      const mask=c.layers.mask;c.layers.set(5);
      r.render(scene,c);
      c.layers.mask=mask;scene.overrideMaterial=null;
      r.autoClear=false;
    }
    r.render(scene,c);
    r.autoClear=true;
    if(preset.post)this.post.draw(r,c,preset);
    this.counter++;
    this.calls=r.info.render.calls;this.triangles=r.info.render.triangles;
  }
}
