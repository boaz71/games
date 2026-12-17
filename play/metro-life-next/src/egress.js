import * as T from '../vendor/three.module.min.js';

// The lower concourse and street are joined by two stairwells. Test the
// aperture halfway along each stairwell before submitting the other room.
// Keep the steps themselves in both views. The wide boxes include handrails,
// signs, and headroom above the uppermost tread.
const apertures=[-16,16].map(z=>({
  z,
  first:new T.Box3(new T.Vector3(9.3,-.112,z-3.22),new T.Vector3(9.6,3.79,z+3.22)),
  upper:new T.Box3(new T.Vector3(17.98,3.078,z-3.29),new T.Vector3(18.411,7.324,z+3.29))
}));

export class Egress{
  constructor(){
    this.clip=new T.Frustum();
    this.project=new T.Matrix4();this.translation=new T.Matrix4();
  }
  update(camera,uncut=false,z=0){
    const c=camera.position;
    const local=c.z-z;
    this.lower=true;this.street=false;
    if(Math.abs(local)>116.98)return;
    if(uncut){this.street=true;return}
    camera.updateMatrixWorld();
    this.clip.setFromProjectionMatrix(this.project.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(this.translation.makeTranslation(0,0,z)));
    if(c.x>17.91||c.y>7.306){
      this.street=true;
      if(c.y<7.446&&c.x<18.67)return;
      this.lower=apertures.some(a=>{
        const out=Math.max(0,c.x-27.06);
        if(Math.abs(local-a.z)>3.51+out*.765)return false;
        if(c.x>28&&c.y<10.6&&c.x>9.43+17.68*(c.y-3.812)/3.589+.55)return false;
        return this.clip.intersectsBox(a.first);
      });
    }else{
      this.street=apertures.some(a=>{
        if(c.x>8.977&&Math.abs(a.z-local)<3.42)return true;
        return this.clip.intersectsBox(a.first)&&this.clip.intersectsBox(a.upper)
          &&Math.abs(a.z-local)<3.29+.82*(9.57-c.x);
      });
    }
  }
}
