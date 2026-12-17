import * as T from '../vendor/three.module.min.js';

// These linear, square-root encoded cube maps are used only for indirect
// specular light. Geometry, mirror views, moving sunlight and glass still
// render from the current camera. The live bake remains available for edits.
export const FACE=192,MAPS=7;
const bytes=FACE*FACE*4;
export function unpackProbes(data){
  if(data.byteLength!==bytes*6*MAPS)throw Error('Invalid size for reflection probes');
  let offset=0;
  return Array.from({length:MAPS},()=>{
    const faces=Array.from({length:6},()=>{
      const face=new T.DataTexture(data.subarray(offset,offset+bytes),FACE,FACE);
      offset+=bytes;
      return face;
    });
    const texture=new T.CubeTexture(faces);
    texture.flipY=false;
    texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;
    texture.needsUpdate=true;
    return {texture};
  });
}
export async function loadProbes(){
  if(typeof DecompressionStream==='undefined')return null;
  try{
    const file=await fetch('assets/reflections.bin');
    if(!file.ok)throw Error('Cannot load reflection probes');
    const stream=file.body.pipeThrough(new DecompressionStream('gzip'));
    const data=new Uint8Array(await new Response(stream).arrayBuffer());
    return unpackProbes(data);
  }catch(error){
    console.warn('Rebuilding local reflection probes.',error);
    return null;
  }
}
export function installProbes(e,maps){
  e.rooms=maps.slice(0,3);
  [e.canal,e.square,e.harbour,e.cabin]=maps.slice(3);
  const u=e.uniforms;
  u.uProbes.value=1;u.uCapture.value=0;u.uRoom.value=e.rooms[0].texture;u.uCabin.value=e.cabin.texture;
}
