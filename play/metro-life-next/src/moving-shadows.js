import * as T from '../vendor/three.module.min.js';
import {sunlight} from './daylight.js';
import {STOPS} from './timetable.js';
import {vertex} from './shaders.js';

// A narrow orthographic light frustum covers the occupied part of the hall.
// Reuse the bound skeletons and their current LOD. The station architecture
// remains in its higher resolution static shadow map.
export class MovingShadows {
  constructor(e,world){
    this.e=e;
    const w=2048,h=512;
    this.light=new T.OrthographicCamera(-43,43,8.5,-8.5,.4,141);
    this.square=world.gardens;this.oldTown=world.square;
    const centre=new T.Vector3(17,1.02,STOPS[2].z);
    this.terminalPoint=centre;this.streetPoint=new T.Vector3(35,8.239,0);
    this.hallPoint=new T.Vector3(41,8.239,STOPS[1].z);
    this.quayPoint=new T.Vector3(75,8.239,STOPS[1].z);
    this.centre=centre;
    this.light.position.copy(centre).addScaledVector(sunlight,71);
    this.light.lookAt(centre);this.light.updateMatrixWorld();
    this.target=new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
    this.target.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
    this.target.depthTexture.minFilter=T.NearestFilter;
    this.target.depthTexture.magFilter=T.NearestFilter;
    this.scene=new T.Scene();
    this.casters=[];
    this.airport=world.stations[2];
    const fragmentShader='void main(){gl_FragColor=vec4(0.);}';
    const create=(m,person,proxy=null)=>{
      const material=person?new T.ShaderMaterial({
        vertexShader:vertex,fragmentShader,colorWrite:false,side:T.DoubleSide,
        defines:{PERSON:1},uniforms:{bones:m.material.uniforms.bones}
      }):new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
      const replica=new T.Mesh(m.geometry,material);
      replica.matrixAutoUpdate=false;replica.matrixWorldAutoUpdate=false;
      this.scene.add(replica);
      this.casters.push({source:m,actor:person,replica,proxy});
    };
    for(const a of [...world.crowd.actors,...world.crowd.walkers]){
      if(a.actor.parent===this.airport.parent||a.actor.parent===this.square.parent||a.actor.parent===this.oldTown.parent||a.actor.parent===e.scene)create(a.model,a.actor,a.shadowGeometry);
    }
    this.square.parent.traverse(m=>{
      if(m.userData.type==='solid'&&/T4 ·|Carry-on bag/.test(m.name))create(m,null);
    });
    this.airport.parent.traverse(m=>{
      if(m.userData.type==='solid'&&m.name.includes('Carry-on bag'))create(m,null);
    });
    e.uniforms.uMovingProject.value.multiplyMatrices(this.light.projectionMatrix,this.light.matrixWorldInverse);
  }
  render(){
    const {renderer:r,uniforms:u,camera}=this.e;
    u.uMovingReady.value=0;
    const square=this.square.parent.visible&&camera.position.x>16.44;
    const market=this.oldTown.parent.visible&&camera.position.x>16.44;
    if(!market&&!square&&(!this.airport.parent.visible||Math.abs(camera.position.z-this.airport.z)>48||camera.position.x>39))return;
    const point=square?this.streetPoint:market?(camera.position.x>64?this.quayPoint:this.hallPoint):this.terminalPoint;
    if(this.centre!==point){
      this.centre=point;
      this.light.position.copy(point).addScaledVector(sunlight,71);
      this.light.lookAt(point);this.light.updateMatrixWorld();
      u.uMovingProject.value.multiplyMatrices(this.light.projectionMatrix,this.light.matrixWorldInverse);
    }
    for(const {source,actor,replica,proxy} of this.casters){
      replica.visible=source.visible&&(!actor||actor.visible);
      if(!replica.visible)continue;
      source.updateWorldMatrix(true,false);
      const p=source.matrixWorld.elements;
      replica.visible=square||market?p[12]>17.7&&Math.abs(p[14]-point.z)<43:
        p[12]>1.49&&Math.abs(p[14]-this.airport.z)<42;
      // A shadow texel covers 4 cm. The reduced mesh keeps the outline,
      // joints and stance without rendering the full face a second time.
      replica.geometry=proxy||source.geometry;
      replica.matrixWorld.copy(source.matrixWorld);
    }
    r.setRenderTarget(this.target);r.render(this.scene,this.light);
    u.uMovingMap.value=this.target.depthTexture;u.uMovingReady.value=1;
  }
}
