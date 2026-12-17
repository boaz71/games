import * as T from '../vendor/three.module.min.js';
import {loadCharacter} from './glb.js';
import { vertex,fragment } from './shaders.js';
import { val } from './post.js';
import { roles,relaxSole } from './rigs.js';
import { Pose } from './poses.js';
import { clamp } from './math.js';

export function readSkins(bin){
  const skins=[];
  let cursor=0;
  while(cursor<bin.byteLength){
    const [id,count,mid,far]=new Uint32Array(bin,cursor,4);
    cursor+=16;
    const joint=new T.BufferAttribute(new Uint8Array(bin,cursor,count*4),4);
    const weight=new T.BufferAttribute(new Uint8Array(bin,cursor+count*4,count*4),4,true);
    cursor+=count*8;
    const lower=[mid,far].map(size=>{
      const list=new T.BufferAttribute(new Uint16Array(bin,cursor,size),1);
      cursor+=size*2;return list;
    });
    skins[id]={joint,weight,lower};cursor=(cursor+3)&~3;
  }
  return skins;
}

const position=new T.Vector3();
export class Library {
  constructor(e){
    this.e=e;this.all=new Map();
  }
  async load(ids){
    const buffer=await fetch('assets/people/skins.bin').then(r=>r.arrayBuffer());
    const skins=readSkins(buffer);
    await Promise.all([...new Set(ids)].map(async id=>{
      const {name,height}=roles[id];
      const {g,map,normal}=await loadCharacter(name,this.e.quality==='Cinematic');
      const {joint,weight,lower}=skins[id];
      if(joint.count!==g.attributes.position.count)throw new Error('Incompatible skin for '+name);
      g.computeBoundingBox();
      const y=g.boundingBox.min.y,scale=height/(g.boundingBox.max.y-y);
      g.translate(0,-y,0).scale(scale,scale,scale);
      relaxSole(g.attributes.position.array,id);
      g.setAttribute('joint',joint);g.setAttribute('weight',weight);
      g.boundingSphere=new T.Sphere(new T.Vector3(0,height/2,0),height*.797);
      const lods=[g,...lower.map(index=>{
        const simple=new T.BufferGeometry();
        simple.attributes=g.attributes;simple.boundingSphere=g.boundingSphere;
        simple.setIndex(index);return simple;
      })];
      this.all.set(id,{lods,map,normal});
    }));
  }
  make(id,parent,options={}){
    const data=this.all.get(id),role=roles[id],pose=new Pose(id,options.seed??id,options);
    const actor=this.e.group(role.name,parent),seated=options.sit||role.sits;
    const fabric=options.fabric||[role.sits?.569:.92,role.neck[1],.28,0];
    const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,
      side:T.FrontSide,defines:{PERSON:1},uniforms:{...this.e.uniforms,
        uBarista:val(options.stall!=null?2:options.staff?1:0),uBadge:val(new T.Vector4(...this.e.art.get(options.stall!=null?'merchant'+options.stall:'beans').rect)),
        uDiffuse:val(data.map),uNormal:val(data.normal),uWardrobe:val(new T.Vector3(...(options.lookTint||[1,1,1]))),
        uFabric:val(new T.Vector4(...fabric)),bones:val(pose.bones)}});
    const model=new T.Mesh(data.lods[0],material);
    actor.add(model);model.name=role.name;model.layers.enable(1);model.layers.enable(2);
    if(role.sits){model.position.z=.217;model.scale.x=.889}
    const scale=options.scale||1;
    actor.scale.set(scale,seated?1:scale,scale);
    const k=this.e.kit();
    k.shade(0,.01,.027,seated?1.12:1.56,seated?1.422:1.31,.54);
    if(!seated){
      k.shade(-.117,.009,.14,2.12,2.21,.24);
      k.shade(.172,.008,-.125,1.966,1.938,.21);
    }else{
      k.shade(0,.451,.066,.594,.505,.835);
      k.shade(0,.483,.132,.451,.332,.562);
    }
    k.shade(0,.013,seated?.407:.057,.731,seated?.769:.928,.54);
    if(!role.limbs||seated){
      for(const side of [-1,1])k.shade((seated?.156:.108)*side,.014,seated?.448:.013,.276,.491,.79);
    }
    if(id===0)k.shade(-.267,.012,-.337,.586,.473,.74);
    const shadow=k.build('Moving contact shadow',actor);
    const feet=[];
    if(role.limbs&&!seated)for(let j=0;j<2;j++){
      const foot=this.e.kit();
      foot.shade(0,.012,.048,.32,.507,.887);
      feet.push(foot.build('Foot contact',actor));
    }
    const update=(t,distance=0,weight=0,lean=0,steps=null)=>{
      actor.getWorldPosition(position);
      const d=position.distanceTo(this.e.camera.position);
      const far=this.e.camera.far;
      model.visible=d<far+1;shadow.visible=d<Math.min(far,38);
      if(!model.visible)return;
      const lod=d/this.e.preset.lod;
      model.geometry=data.lods[lod<7.8?0:lod<16?1:2];
      pose.update(t,distance,weight,lean,steps);
      for(let i=0;i<feet.length;i++){
        const foot=pose.feet[i],s=clamp(1-(foot[1]-.08)*5.3,.24,1);
        feet[i].visible=d<10;
        feet[i].position.set(foot[0],0,foot[2]);
        feet[i].scale.set(s,1,s);
      }
    };
    return {actor,model,pose,update,shadow,shadowGeometry:data.lods[2]};
  }
}
