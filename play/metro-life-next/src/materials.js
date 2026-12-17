import * as T from '../vendor/three.module.min.js';

const surfaces = ['stone','porcelain','satin','cement','moquette','tactile','slats','vinyl','enamel','ballast','brick','oak','polymer','twill'];
// Each material packs into eight bytes per vertex. Normal maps and albedo
// share the same layer and UV coordinates across the entire scene.
export function mat(color, surface='', scale=1, rough=.5, metal=0, power=0, mode='solid') {
  const layer=typeof surface==='number'?surface:surfaces.indexOf(surface)+1;
  return {rgb:[color>>16&255,color>>8&255,color&255],scale:Array.isArray(scale)?scale:[scale,scale],finish:[layer,Math.round(rough*255),Math.round(metal*255),Math.round(Math.min(power,8)*31)],mode};
}
export const light=(color=0xffefd0,strength=3)=>mat(color,'',1,.31,0,strength);
export const steel=mat(0xdee1e2,'satin',.82,.25,.87);
export const brass=mat(0xffc784,'satin',1,.31,.83);
export const chrome=mat(0xe4e6e7,'satin',.5,.15,.95);
export const iron=mat(0x767476,'satin',.6,.37,.75);
export const charcoal=mat(0x353638,'polymer',.4,.52,.24);
export const rubber=mat(0x202127,'polymer',.35,.68,.03);
export const black=mat(0x10151b,'enamel',.3,.3,.28);
export const white=mat(0xedece7,'enamel',.6,.37,.23);
export const blue=mat(0x18458c,'enamel',1,.22,.28);
export const navy=mat(0x102748,'enamel',1,.18,.28);
export const safety=mat(0xf6b52e,'enamel',1,.35,.16);
export const red=mat(0xd33729,'enamel',1,.37,.24);
export const concrete=mat(0xbfbdb6,'cement',3,.76);
export const glass=mat(0x7999ad,0,1,.09,.25,0,'glass');
export const smoked=mat(0x23303c,0,1,.1,.62,0,'glass');
export const seat=mat(0xffffff,'moquette',.52,.78,.02);
export const shadowMat=mat(0x1d1110,26,1,.6,0,0,'shade');
export const halo=(color=0xffe4bf,power=1)=>mat(color,27,1,.1,0,power,'halo');

export async function loadSurfaces(anisotropy) {
  const textures=[];
  for(const suffix of ['', '-n']){
    const ctx=Object.assign(document.createElement('canvas'),{width:512,height:512}).getContext('2d',{willReadFrequently:true});
    const pixels=new Uint8Array(512*512*4*surfaces.length);
    await Promise.all(surfaces.map(async (key,i)=>{
      const im=new Image();
      im.src='assets/surfaces/'+key+suffix+'.png';
      await im.decode();
      ctx.clearRect(0,0,512,512);
      ctx.drawImage(im,0,0);
      pixels.set(ctx.getImageData(0,0,512,512).data,512*512*4*i);
    }));
    const tex=new T.DataArrayTexture(pixels,512,512,surfaces.length);
    tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.generateMipmaps=true;tex.anisotropy=anisotropy;tex.needsUpdate=true;
    textures.push(tex);
  }
  return textures;
}
