import * as T from '../vendor/three.module.min.js';

// Small fast path for this local library's self-contained glTF 2 files.
// Skip unused metal/roughness JPEGs and resize during decoding. Skinning
// and the two extra index buffers are in the shared companion binary.
const readers={
  5123:Uint16Array,5125:Uint32Array,5126:Float32Array
};
const lengths={SCALAR:1,VEC2:2,VEC3:3};
export async function loadCharacter(name,full=false) {
  const response=await fetch('assets/people/'+name+'.glb');
  if(!response.ok)throw new Error('Missing model '+name);
  const buffer=await response.arrayBuffer(),header=new DataView(buffer);
  if(header.getUint32(0,true)!==0x46546c67||header.getUint32(4,true)!==2)throw new Error('Invalid GLB asset');
  const length=header.getUint32(12,true);
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,length)));
  const blobStart=28+length;
  const attr=id=>{
    const a=meta.accessors[id],v=meta.bufferViews[a.bufferView];
    if(v.byteStride||a.sparse)throw new Error('Expected tightly packed attributes in '+name);
    const stride=lengths[a.type];
    const input=new readers[a.componentType](buffer,blobStart+(v.byteOffset||0)+(a.byteOffset||0),a.count*stride);
    const values=a.componentType===5125&&meta.accessors[0].count<65536?new Uint16Array(input):input.slice();
    return new T.BufferAttribute(values,stride);
  };
  const m=meta.meshes[0].primitives[0],material=meta.materials[m.material];
  const g=new T.BufferGeometry();
  g.setAttribute('position',attr(m.attributes.POSITION));
  g.setAttribute('normal',attr(m.attributes.NORMAL));
  g.setAttribute('uv',attr(m.attributes.TEXCOORD_0));
  g.setIndex(attr(m.indices));
  async function texture(id,size,color){
    const image=meta.images[meta.textures[id].source],v=meta.bufferViews[image.bufferView];
    const file=new Blob([new Uint8Array(buffer,blobStart+(v.byteOffset||0),v.byteLength)],{type:image.mimeType});
    const bitmap=await createImageBitmap(file,{resizeWidth:size,resizeHeight:size,resizeQuality:'high',colorSpaceConversion:'none',premultiplyAlpha:'none'});
    const t=new T.Texture(bitmap);
    t.colorSpace=color?T.SRGBColorSpace:T.NoColorSpace;t.flipY=false;
    t.anisotropy=2;t.needsUpdate=true;
    return t;
  }
  const [map,normal]=await Promise.all([
    texture(material.pbrMetallicRoughness.baseColorTexture.index,full?2048:1024,true),
    texture(material.normalTexture.index,full?1024:512,false)
  ]);
  return {g,map,normal};
}
