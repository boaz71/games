import {mat,brass,black,iron,light,white} from './materials.js';
import {HALF,TAU,sides,random,seq} from './math.js';
import {tree} from './planting.js';

const bronze=mat(0x39443b,'enamel',.81,.367,.623),hardwood=mat(0xc08452,'oak',[1.7,.66],.478,.124);
const foliage=mat(0x62763b,'twill',1.26,.741),lime=mat(0xc8b28e,'stone',1.73,.504,.06);
const soil=mat(0x766143,'ballast',1.7,.848),zinc=mat(0x6e7976,'satin',.61,.501,.596);
const bright=light(0xffdea4,2.841);
const granite=mat(0xa59687,'stone',1.84,.551,.082);
const blossom=[0xffce64,0xf6ebd9,0xd65759,0xc19cde,0xff8959].map(c=>mat(c,'',1,.696,.03,.13));

function gardenSeats(e,street){
  const k=e.kit(),places=[];
  for(const side of sides){
    places.push([34.647,0,side*8.063,side>0?Math.PI:0]);
    places.push([34.647,0,side*21.938,side>0?Math.PI:0]);
    places.push([27.548,0,side*6.971,HALF]);
    places.push([41.167,0,side*5.71,-HALF]);
  }
  // Curved steamed oak with a small backwards rake.
  for(let i=0;i<6;i++){
    const z=(i-2.5)*.096,y=.439+.018*Math.sin(i*.581-.671);
    k.box(hardwood,0,y,z,2.37,.052,.085,.008);
    for(const f of sides)k.rod(zinc,[.887*f,y+.025,z],[.887*f,y+.029,z],.008,6);
  }
  for(let j=0;j<4;j++)k.local(0,.586+j*.104,-.275-j*.018,0,b=>b.box(hardwood,0,0,0,2.37,.09,.051,.009),-.183);
  for(const f of sides){
    const x=.888*f;
    k.tube(bronze,[[x,0,.243],[x,.32,.182],[x,.409,.014],[x,.423,-.177],[x,.571,-.3],[x,.918,-.363]],.037,19,8);
    k.rod(bronze,[x,.021,-.231],[x,.407,-.169],.038);
    for(const d of sides)k.box(bronze,x,.029,.241*d,.171,.044,.159,.018);
    k.tube(bronze,[[x,.358,.217],[x,.631,.195],[x,.678,.079],[x,.666,-.281]],.029,17,8);
    k.box(hardwood,x,.686,-.029,.069,.039,.41,.012);
  }
  k.shade(0,.013,0,3.916,1.852,.463);
  k.shade(0,.016,-.071,3.054,.956,.511);
  k.build('Park bench · oak and bronze',street.parent,places);
  for(const [x,,z,yaw] of places){
    street.blocks.push({x,z,halfX:yaw===0||yaw===Math.PI?1.182:.324,halfZ:yaw===0||yaw===Math.PI?.324:1.182});
    for(const d of [-.592,0,.592])street.seats.push({x:x+Math.cos(yaw)*d,z:z-Math.sin(yaw)*d,yaw,seat:true,garden:true});
  }
}

function streetTrees(e,street){
  const k=e.kit(),leaves=e.kit(),flowers=e.kit(),rng=random(799);
  const greenery=[0x3d662b,0x60773b,0x439155,0x405f37,0x7d9347].map(color=>({...mat(color,25,1,.816),rect:e.art.get('leafMass').rect}));
  const shrub=(x,y,z,w,h,d,count)=>{
    // Crossed sprays shade the soil between the flowers. Use the same leaf
    // masks for shadows and colour instead of a solid geometric envelope.
    for(let j=0;j<Math.round(w*d*46);j++){
      const a=rng()-.5,b=rng()-.5,mid=1-.91*(a*a+b*b);
      const canopy=h*(.392+.39*rng())*mid;
      const m=greenery[Math.floor(rng()*greenery.length)];
      const span=.378+.246*rng();
      k.local(x+a*w,y+canopy*.646,z+b*d,rng()*TAU,q=>{
        q.quad(m,[-span*.5,canopy*.761,0],[span*.5,canopy*.761,0],
          [span*.5,-canopy*.94,.078],[-span*.5,-canopy*.94,.079],undefined,[.942,1,.458,.37]);
      },(rng()-.5)*1.267,(rng()-.5)*1.33);
    }
    const offset=Math.floor(rng()*blossom.length);
    for(let i=0;i<count;i++){
      const u=(rng()-.5)*.89,v=(rng()-.5)*.89;
      const floret=blossom[(offset+i%2)%blossom.length];
      const px=x+u*w,pz=z+v*d,py=y+h*(.683+.367*rng());
      const centre=mat(0xffc55b,'',1,.588,.04,.118);
      flowers.local(px,py,pz,rng()*TAU,b=>{
        b.rod(foliage,[0,-.284,0],[0,.063,0],.005,3,false);
        for(const f of sides){
          b.quad(foliage,[0,-.136,0],[.045*f,-.109,.032],[.127*f,.006,.019],[.032*f,-.082,-.043]);

        }
        for(let n=0;n<6;n++)b.local(0,.081,0,n*TAU/6,q=>{
          q.quad(floret,[0,0,0],[.021,.017,.031],[.009,.034,.067],[-.023,.021,.041]);
        });
        b.ellipsoid(centre,0,.087,0,.017,.012,.018,4);
      });
    }
  };
  const round=[],sites=[];
  for(const f of sides){
    for(const [x,z,h]of [[43.221,12.671,8.724],[43.221,23.626,7.81],[26.463,24.448,7.934],[26.627,6.974,7.312],[35.026,27.759,6.408]]){
      round.push([x,0,z*f,rng()*TAU]);sites.push([x,z*f,h]);
      street.blocks.push({x,z:z*f,r:.642});
    }
    for(const z of [10.107,24.161]){
      const x=34.647,w=5.67,d=2.26;
      k.local(x,0,z*f,0,b=>{
        b.box(granite,0,.249,0,w,.49,d,.035);
        b.box(lime,0,.508,0,w+.092,.104,d+.094,.021);
        b.box(soil,0,.564,0,w-.224,.027,d-.222);
        b.shade(0,.014,0,w*1.538,d*1.912,.531);
      });
      street.blocks.push({x,z:z*f,halfX:w*.5+.041,halfZ:d*.5+.041});
      for(const a of sides)sites.push([x+a*1.481,z*f,7.17+rng()*1.628]);
      for(let j=-2;j<3;j++)shrub(x+j*1.02,.574,z*f,1.15,.481+rng()*.154,1.746,14);
    }
    for(const z of [20.542,29.527,11.391,1.517]){
      const x=18.995;
      k.lathe(lime,x,0,z*f,[[0,.274],[.078,.287],[.164,.248],[.57,.413],[.69,.428],[.72,.36]],12);
      k.rod(soil,[x,.635,z*f],[x,.689,z*f],.37,12);
      k.shade(x,.013,z*f,1.728,1.657,.477);
      shrub(x,.674,z*f,.8,.485,.812,13);
      street.blocks.push({x,z:z*f,r:.433});
    }
  }
  const grille=e.kit();
  grille.lathe(zinc,0,0,0,[[.008,.844],[.035,.827],[.041,.312],[.026,.241]],20);
  for(let j=0;j<24;j++)grille.local(0,0,0,j*TAU/24,g=>g.box(bronze,0,.041,.587,.031,.006,.387));
  grille.shade(0,.045,0,2.151,2.146,.57);
  grille.build('Tree grates',street.parent,round);
  for(const [x,z,h] of sites)leaves.local(x,0,z,rng()*TAU,b=>tree(b,rng,h,false,true,true));
  for(const f of sides)for(let j=0;j<7;j++)leaves.local(57.564,0,(12.496+j*8.139)*f,rng()*TAU,b=>tree(b,rng,5.56+2.34*rng()));
  leaves.build('Civic Gardens · plane trees',street.parent);
  k.build('Terrace planting · carved limestone',street.parent);
  flowers.build('Asters and lilies',street.parent);
}

function lamps(e,street){
  const places=[];
  for(const f of sides){
    for(const [x,z] of [[28.723,10.786],[28.723,22.225],[40.33,10.68],[40.33,22.14],[26.793,2.921],[42.419,1.07]]){
      places.push([x,0,f*z,HALF]);street.blocks.push({x,z:f*z,r:.198});
    }
  }
  twinLanterns(e,street,places);
}
// The bronze twin lantern of Civic Gardens, at each of `places` ([x,0,z,yaw]).
export function twinLanterns(e,street,places){
  const k=e.kit();
  k.lathe(bronze,0,0,0,[[0,.225],[.104,.226],[.139,.181],[.37,.16],[.53,.154],[.653,.125],[.752,.108],[.819,.118],[.893,.094],[3.381,.068],[3.575,.116],[3.617,.119],[3.779,.037]],12);
  for(const y of [.55,.839,3.527])k.rod(brass,[0,y,0],[0,y+.029,0],y<.6?.164:.12,12,false);
  k.ellipsoid(brass,0,3.841,0,.079,.108,.079,9);
  k.shade(0,.014,0,1.317,1.316,.699);
  for(const f of sides){
    k.tube(bronze,[[0,2.91,0],[.115*f,3.211,0],[.345*f,3.371,0],[.518*f,3.473,0],[.528*f,3.623,0]],.031,12,6);
    k.rod(bronze,[0,3.518,0],[.528*f,3.51,0],.032,8);
    k.lathe(bronze,.528*f,0,0,[[3.566,.041],[3.678,.136],[3.723,.158]],10);
    k.lathe(bright,.528*f,0,0,[[3.719,.116],[3.773,.157],[4.087,.198],[4.146,.169]],8);
    k.lathe(bronze,.528*f,0,0,[[4.114,.213],[4.155,.222],[4.258,.104],[4.351,.04],[4.391,.009]],10);
    for(let j=0;j<4;j++){
      const a=j*HALF;
      k.rod(bronze,[.528*f+.139*Math.sin(a),3.719,.139*Math.cos(a)],[.528*f+.21*Math.sin(a),4.127,.21*Math.cos(a)],.013,5,false);
    }
  }
  k.build((street.id===0?'Promenade':street.name)+' · twin lanterns',street.parent,places);
}
function boulevardRail(e,street){
  const pos=seq(-31,31,2).map(z=>[46.127,0,z]);
  const k=e.kit();
  k.lathe(bronze,0,0,0,[[0,.098],[.129,.091],[.187,.061],[.866,.052],[.914,.071],[.974,.063]],9);
  k.rod(brass,[0,.969,0],[0,1.011,0],.071,10);
  k.ellipsoid(bronze,0,1.054,0,.076,.089,.079,8);
  for(const y of [.147,.84,.927])k.box(bronze,0,y,0,.059,.036,2.001);
  for(const f of sides)k.rod(bronze,[0,.156,-.991*f],[0,.834,.991*f],.016,6,false);
  k.build('Avenue · crossed rails',street.parent,pos);
}
export function greenStreets(e,street){
  gardenSeats(e,street);
  streetTrees(e,street);
  lamps(e,street);
  boulevardRail(e,street);
}
