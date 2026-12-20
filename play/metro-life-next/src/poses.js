import * as T from '../vendor/three.module.min.js';
import { roles,BONE_COUNT } from './rigs.js';
import { clamp,mix,smooth,TAU,range } from './math.js';

// Local-space bones transform a source landmark to a new target. Linear
// skinning happens in the vertex shader, including for the reflected view.
const b=new T.Euler(),pivot=new T.Vector3(),p0=new T.Vector3();
function hinge(out,bind,target,rx=0,ry=0,rz=0){
  out.makeRotationFromEuler(b.set(rx,ry,rz,'YXZ'));
  pivot.set(...bind).applyMatrix4(out);
  out.setPosition(target[0]-pivot.x,target[1]-pivot.y,target[2]-pivot.z);
}
function limb(out,start,end,a,c){
  // Map the sagittal bind bone to the IK segment with length correction.
  // A small lateral shear narrows a wide stance when the actor walks.
  const y=end[1]-start[1],z=end[2]-start[2];
  const v=c[1]-a[1],w=c[2]-a[2];
  const len2=y*y+z*z;
  const stretch=1/len2,normalize=1/Math.sqrt(len2*(v*v+w*w));
  const sy=(v*y)*stretch+w*z*normalize,sz=(v*z)*stretch-w*y*normalize;
  const tz=(w*z)*stretch+v*y*normalize,ty=(w*y)*stretch-v*z*normalize;
  const x=(c[0]-a[0])-(end[0]-start[0]);
  out.set(1,x*y/len2,x*z/len2,0, 0,sy,sz,0, 0,ty,tz,0, 0,0,0,1);
  p0.set(...start).applyMatrix4(out);
  out.setPosition(a[0]-p0.x,a[1]-p0.y,a[2]-p0.z);
}
function solveKnee(hip,ankle,upper,lower) {
  const a=ankle[1]-hip[1],b=ankle[2]-hip[2],L=Math.hypot(a,b);
  // Near extension a rigid two-link solve can flip straight within one
  // frame. Ease the last few millimetres of reach, then rescale both
  // segments together so the shoe still lands at its exact contact point.
  const reach=upper+lower;
  const gap=reach-L-.0016;
  const fitted=Math.max(.05,reach-.0016-.5*(gap+Math.sqrt(gap*gap+.009*.009)));
  const d=(upper*upper+fitted*fitted-lower*lower)*L/(2*fitted*fitted);
  const k=Math.sqrt(Math.max(.00002,(upper*L/fitted)**2-d*d));
  return [mix(hip[0],ankle[0],.55),hip[1]+(a*d+b*k)/L,hip[2]+(b*d-a*k)/L];
}
const fract=n=>n-Math.floor(n);
// Heel and toe pivots are measured from the ankle in the flat-footed pose.
const sole={
  0:[[.065,-.018,.189],[.085,-.012,.171]],
  2:[[.087,-.042,.214],[.085,-.096,.171]],
  3:[[.078,-.059,.211],[.078,-.059,.211]],
  6:[[.071,-.058,.152],[.071,-.062,.165]],
  7:[[.089,-.066,.226],[.089,-.066,.226]],
  13:[[.075,-.063,.196],[.075,-.063,.196]]
};
function gait(phase,stride,weight,id,j,stairs=false) {
  // Each stance foot travels backward at the exact speed of the carrier.
  // The heel peels off before the toe. Clearance peaks before mid-swing.
  const f=fract(phase);
  const swing=clamp((f-.57)/.43);
  const roll=weight*(.634*smooth(.443,.622,f)*(1-smooth(.624,.895,f))
      -.151*(1-smooth(0,.119,f)+smooth(.887,1,f)));
  const lift=weight*Math.sin(Math.PI*Math.pow(swing,.765))**2*(stairs?.094:.066);
  const dz=weight*stride*((stairs?.285:.245)-f+smooth(0,1,swing));
  const [height,heel,toe]=sole[id][j];
  const pivot=roll>0?toe:heel;
  const y=height*Math.cos(roll)+pivot*Math.sin(roll)+lift;
  const z=dz+pivot*(1-Math.cos(roll))+height*Math.sin(roll);
  return {y,z,roll};
}

export class Pose{
  constructor(id,seed,options={}){
    this.bones=range(BONE_COUNT,()=>new T.Matrix4());
    this.id=id;this.role=roles[id];this.seed=seed;
    this.options=options;
    this.feet=[[0,0,0],[0,0,0]];
  }
  update(t,distance=0,weight=0,lean=0,steps=null) {
    const {id,seed,role,bones:m,options:o}=this;
    const seat=o.sit||role.sits,rig=role.limbs,s=role.height/1.807;
    const idle=t*(.85+fract(seed*.358)*.25)+seed;
    const breath=Math.sin(idle*1.64)+.15*Math.sin(idle*3.28);
    const shift=Math.sin(.73*idle)*.75+Math.cos(1.33*idle)*.25;
    const glance=smooth(.28,.88,Math.cos(.62*idle))*Math.sin(.302*idle-.34);
    let bend=lean+(.006+.004*breath),twist=.028*shift,rock=.005*Math.cos(.86*idle);
    const stride=o.stride||1.17*s;
    const phase=distance/stride,cycle=TAU*phase;
    const blend=steps?steps.blend*weight:0;
    const wave=steps?TAU*steps.phase:cycle;
    const swing=mix(Math.cos(cycle-.197),Math.cos(wave-.197),blend)*weight;
    bend+=blend*(steps?.grade>0?.094:.032);
    if(rig&&!o.still){
      const h=role.hips,side=.021*Math.sin(cycle-.27)*weight,rx=seat?.032:.016;
      const bob=mix(Math.cos(cycle*2-.26),Math.cos(wave*2-.26),blend);
      const base=seat?.534:h[1]-.002+weight*(-.019*s-.025*bob)-.052*blend;
      const center=seat?-.019:0;
      const lateral=side+.013*shift*(1-weight);
      const yaw=-.083*swing,roll=.023*Math.sin(cycle+.357)*weight;
      hinge(m[0],h,[lateral,base,center],rx,yaw,roll);
      twist+=.192*swing;bend+=.031*weight;
      for(let j=0;j<2;j++){
        const [hip,knee,ankle,tilt]=rig[j],idx=3+j*3,sign=j*2-1;
        const f=gait(phase+j*.5,stride,weight,id,j);
        if(blend>0){
          const step=gait(steps.phase+j*.5,steps.stride,weight,id,j,true);
          // Place the shoe just behind the tread centre. Lift the toe
          // early so it clears the lip of the next riser.
          const u=fract(steps.phase+j*.5),swing=clamp((u-.57)/.43);
          const clearance=Math.sin(Math.PI*swing)**2*.054;
          f.z=mix(f.z,step.z-(steps.grade>0?.061:.022),blend);
          f.y=mix(f.y,step.y+steps.grade*step.z+clearance+.009,blend);
          f.roll=mix(f.roll,step.roll*.71,blend);
        }
        const foot=this.feet[j];
        const wide=seat?(id===6?.081:.145):mix(.11,.058,weight);
        foot[0]=wide*sign;foot[1]=f.y;foot[2]=seat?.465:f.z+.035*shift*(1-weight)*sign;
        const top=[lateral+sign*.081,base+sign*.083*roll,center-sign*.081*yaw];
        // Measure the standing reach from each mesh's hip and ankle.
        // Equal-height people can have different leg and torso proportions.
        const reach=h[1]-sole[id][j][0]+.004;
        const joint=seat?[sign*(id===6?.073:.137),.527,id===6?.375:.403]:solveKnee(top,foot,reach*.51,reach*.49);
        limb(m[idx],hip,knee,top,joint);
        limb(m[idx+1],knee,ankle,joint,foot);
        hinge(m[idx+2],ankle,foot,(seat?0:f.roll)-tilt,sign*.053);
      }
      if(id===0){
        // Keep the roller on its wheels and allow a little fabric movement.
        m[11].makeTranslation(-h[0],blend*(.159-.264*(steps?.grade??0)),-h[2]);
        hinge(m[12],h,[lateral,base,center+.008],-.056,-.12*swing,.014*shift);
      }
    }else{
      m[0].identity();m[11].identity();m[12].identity();
      rock+=shift*(seat?.007:.012);
    }
    const chest=role.chest,neck=role.neck;
    const y=.0045*breath;
    hinge(m[1],chest,[chest[0],chest[1]+y,chest[2]],bend,twist,rock);
    m[1].premultiply(m[0]);
    const nod=(o.bow||0)+.033*Math.sin(.958*idle)+.011*Math.sin(idle*2.344);
    const turn=(o.look||0)+glance*.355+.038*Math.sin(1.46*idle);
    hinge(m[2],neck,neck,nod,turn-twist*.52,-.018*shift);
    m[2].premultiply(m[1]);
    if(id===2){
      const shoulder=[-.223,1.46,-.038],other=[.221,1.46,-.019];
      hinge(m[9],shoulder,shoulder,-.035-.135*swing,.01,.031*swing);
      m[9].premultiply(m[1]);
      hinge(m[10],other,other,.443+.236*swing,0,-.03*swing);
      m[10].premultiply(m[1]);
      const handle=[-.27,.857,.006];
      hinge(m[11],handle,handle,.035+.048*swing);
      m[11].premultiply(m[9]);
    }else if(id===0){
      const r=[.23,1.325,.022];
      hinge(m[10],r,r,.224+.195*swing);
      m[10].premultiply(m[1]);
      // A long coat limits the distance between the knees.
      m[9].copy(m[1]);
    }
  }
}
