import {HALF,sides,mix,clamp,seq,range} from './math.js';
import {mat,light,steel,iron,chrome,brass,black,white,red,navy,rubber,safety,glass} from './materials.js';

const lo=12.678,tread=.387,rise=.169,n=25,run=n*tread,hi=lo+run;
const height=rise*n,landing=29.612,center=-27.573;
const width=3.716,spacing=.963,half=.716,rate=.629;

const maple=mat(0xe4c59d,'oak',[2.513,4.811],.479,.059);
const alloy=mat(0x9d9b9a,'satin',.677,.369,.684);
const trim=mat(0x5c6369,'satin',.72,.354,.559);
const granite=mat(0xc6bdac,'stone',2.7,.281,.048);
const grooved=mat(0x959494,'slats',[.236,.321],.401,.632);
const neon=light(0xffe3bd,1.81);
const green=light(0x2fec9d,1.813);
const coral=light(0xfb4931,1.78);
const rail=mat(0x81929d,24,1,.101,.139,0,'glass');

function stepHeight(x){return clamp((x-lo)/run)*height}
export function movingWalk(){
  const between=(x,z)=>x>lo-.691&&x<hi+.691&&Math.abs(Math.abs(z-center)-spacing)<half;
  return {
    inside(x,z,r){
      const dz=Math.abs(z-center);
      if(x<=lo-1.074-r||x>=landing+r||dz>width+r)return true;
      // A continuous barrier runs around the upper floor. Its only openings
      // are the two landing plates at the heads of the stairs.
      if(x>=hi+.891+r)return x<landing-.315-r&&dz<width-.174-r;
      if(x>hi-.102-r&&dz>1.75)return false;
      if(dz>spacing+half+.192+r)return true;
      return Math.abs(dz-spacing)<half-.042-r;
    },
    ground(x,z){
      const dz=Math.abs(z-center);
      if(x<lo||x>=landing||dz>width)return 0;
      if(x>=hi+.9||dz<spacing+half+.13)return stepHeight(x);
      return 0;
    },
    belt(x,z){
      if(!between(x,z))return 0;
      return z>center?rate:-rate;
    }
  };
}

function gallery(e,s){
  const k=e.kit();
  const mid=(hi+landing)/2,w=landing-hi;
  k.box(maple,mid,height*.499,0,w,height-.023,width*2,.023);
  k.box(iron,mid,.162,0,w+.048,.324,width*2+.052);
  k.box(steel,mid,height-.171,0,w+.079,.194,width*2+.115);
  k.box(neon,mid,height-.31,0,w+.038,.027,width*2+.019);
  k.floor(granite,mid,height,0,w,width*2);
  for(const f of sides) {
    const z=f*(width-.118);
    k.box(rail,mid,height+.575,z,w-.207,1.158,.044);
    k.box(steel,mid,height+1.165,z,w,.053,.113,.014);
    for(const x of seq(hi+.163,landing,1.317)){
      k.rod(iron,[x,height-.034,z],[x,height+1.175,z],.021,8);
      k.box(steel,x,height+.045,z,.116,.165,.089);
    }
    const zz=f*2.756;
    k.box(rail,hi+.058,height+.565,zz,.042,1.133,1.611);
    k.box(steel,hi+.058,height+1.166,zz,.081,.067,1.763,.013);
    k.box(iron,hi+.058,height+.572,f*1.893,.081,1.148,.055);
    // Thin flutes underline the change in level from the lower concourse.
    for(const x of seq(hi+.059,landing-.039,.125))k.box(maple,x,2.019,f*(width+.042),.097,3.456,.087);
  }
  k.box(iron,landing-.097,height+1.613,0,.26,3.404,width*2);
  k.box(maple,landing-.044,height+3.107,0,.671,.642,width*2+.143);
  k.local(landing-.279,height,0,-HALF,b=>{
    for(const d of sides){
      b.panel(black,d*1.44,1.355,0,2.708,2.693,.131,.038);
      for(const j of sides){
        b.face(rail,d*1.44+j*.632,1.327,.079,1.211,2.404,.016);
        b.box(neon,d*1.44+j*.632,2.543,.094,1.178,.054,.021);
        b.box(steel,d*1.44+j*.636,1.147,.124,1.216,.059,.062);
      }
    }
    b.face(e.art.get('checkin'),0,3.082,.147,3.031,.52,.03);
  });
  k.local(landing+.019,0,0,HALF,b=>b.face(e.art.get('airline'),0,5.426,.088,4.157,.583));
  k.build('Transfer gallery',s.parent).position.z=center;
}


function stringer(k,z){
  // Solid plinths with glazed balustrades, moulded rails, foot lighting,
  // curved return loops and supports.
  const path=[
    [lo-.998,.473],[lo-.968,.754],[lo-.811,.958],[lo-.35,1.011],
    [lo,1.054],[lo+.62,1.275],[hi-.58,height+.766],[hi,height+.963],
    [hi+.478,height+1.002],[hi+.881,height+.889],[hi+.984,height+.611],[hi+.92,height+.392]
  ];
  k.tube(rubber,path.map(([x,y])=>[x,y,z]),.056,36,9);
  for(const d of sides){
    const out=z+d*.048;
    k.grid(rail,path.length-1,1,(u,v,j)=>{
      const [x,y]=path[j];
      return {p:[x,mix(stepHeight(x)+.177,y-.059,v),out],u:x,v:v*.794};
    });
    k.grid(alloy,1,1,(u,v)=>{
      const x=mix(lo,hi+.011,u);
      return {p:[x,v*(u*height+.26),z+d*.083],u:x,v:-v*4.444};
    });
  }
  for(const x of seq(lo+.31,hi,1.17)){
    k.box(iron,x,stepHeight(x)+.553,z,.031,.863,.121);
    k.box(chrome,x,stepHeight(x)+.844,z,.067,.056,.131,.011);
  }
  k.box(steel,lo-.512,.178,z,1.121,.34,.212,.058);
  k.box(steel,hi+.391,height+.123,z,.967,.337,.212,.037);
  for(const y of [.05,.18]){
    k.rod(steel,[lo-.092,y,z],[hi-.092,height+y,z],.081,8);
    for(const d of sides)k.rod(y>.1?iron:neon,[lo-.085,y,z+d*.098],[hi-.085,height+y,z+d*.098],.017,6);
  }
}
function staircase(e,s,z,dir){
  const p=e.group('Escalator '+(dir>0?'up':'down'),s.parent);p.position.z=z;
  const k=e.kit();
  for(const d of sides){
    stringer(k,d*half);
    for(const [x,y,sign] of [[lo-1.067,0,-1],[hi+.864,height,1]]){
      k.box(black,x,y+.242,d*half,.107,.354,.197,.033);
      k.local(x+sign*.064,y+.271,d*half,sign*HALF,b=>{
        b.rod(sign*dir<0?green:coral,[0,0,0],[0,0,.016],.072,14);
        if(sign*dir>0)b.box(white,0,0,.025,.113,.024,.021);
        else{
          b.box(white,0,0,.026,.019,.092,.019);
          for(const f of sides)b.local(.023*f,.022,.025,0,a=>a.box(white,0,0,0,.021,.061,.021),0,.751*f);
        }
      });
    }
  }
  k.box(black,(lo+hi)/2,0,0,run+1.568,.082,1.514);
  for(const [x,y] of [[lo-1.113,.021],[hi+1.116,height+.022]]){
    k.box(iron,x,y,0,1.128,.061,1.474);
    k.floor(grooved,x,y+.032,0,.962,1.414);
    for(const d of sides)k.box(safety,x+.535*d,y+.038,0,.033,.014,1.435);
  }
  k.grid(trim,1,1,(u,v)=>{
    const x=mix(lo,hi,u);
    return {p:[x,height*u-.208,(v-.5)*1.446],u:x,v:v*1.446};
  });
  k.shade((lo+hi)/2,.015,0,run+6,2.992,.723);
  k.build('Escalator · brushed side and rail',p);
  const step=e.kit();
  step.box(alloy,0,-.107,0,tread+.004,.209,1.363);
  step.floor(grooved,0,0,0,tread,1.342);
  step.box(safety,-tread*.46,.001,0,.026,.01,1.357);
  step.box(trim,-tread*.505,-.113,0,.011,.117,1.347);
  for(const d of sides)step.box(safety,0,.001,.655*d,tread,.008,.032);
  const group=step.build('Conveyor treads',p,range(n+4,i=>[lo+tread*(i-2),stepHeight(lo+tread*(i-2)),0]));
  const mesh=group.children[0],transform=mesh.matrix.clone();
  mesh.userData.moving=true;
  s.motion.push(t=>{
    const travel=(t*rate*dir/tread)%1;
    for(let j=0;j<n+4;j++){
      const x=lo-2*tread+((j+travel+n+4)%(n+4))*tread;
      const h=stepHeight(x);
      mesh.setMatrixAt(j,transform.makeTranslation(x,h+.01,0));
    }
    mesh.instanceMatrix.needsUpdate=true;
  });
}

export function escalators(e,s){
  const walk=movingWalk(),bounds=s.bounds;
  s.ground=walk.ground;s.belt=walk.belt;
  s.bounds=(x,z,r)=>bounds(x,z,r)&&walk.inside(x,z,r);
  gallery(e,s);
  for(const d of sides)staircase(e,s,center+spacing*d,d);
  const k=e.kit();
  k.local(lo-1.681,3.01,0,-HALF,b=>{
    b.panel(iron,0,0,0,2.894,.567,.143,.029);
    b.face(e.art.get('checkin'),0,0,.081,2.819,.481,.018);
    for(const d of sides)b.rod(iron,[d*.966,.231,0],[d*.966,4.869,0],.022,9);
  });
  k.build('Transfers · mezzanine',s.parent).position.z=center;
}
