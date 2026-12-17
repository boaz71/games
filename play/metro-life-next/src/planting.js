import {random,TAU,sides} from './math.js';
import {mat} from './materials.js';

const foliage= [0x849841,0x909c4d,0x5f7838,0x485e29,0x3d5c38,0x3e6541,0xa2ad59,0x52692e].map(c=>mat(c,25,1,.846));
const bark=mat(0x625142,'oak',.73,.93);
const trunkShade=mat(0x382d20,'oak',1.2,.94);

// The red channel stores leaf coverage, the other two store the amount
// of sun and the yellow pigment of individual leaves. No view-facing cards.
export function drawLeaves(c,w,h){
  const rnd=random(1140581);
  c.fillStyle='#000000';c.fillRect(0,0,w,h);
  const line=(x0,y0,x1,y1,size)=>{
    c.lineWidth=size;c.strokeStyle='rgb(255,67,60)';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
  };
  for(let j=0;j<19;j++){
    const a=j*2.4,dx=Math.cos(a),dy=Math.sin(a),len=121+rnd()*67;
    const x2=w*.5+dx*len,y2=h*.5+dy*len;
    line(w*.5,h*.5,x2,y2,4.1);
    for(let k=0;k<8;k++){
      const tx=w*.5+dx*len*(.284+.674*rnd()),ty=h*.5+dy*len*(.376+.622*rnd());
      const side=k%2?1:-1;
      const x=tx+side*dy*(32+rnd()*37),y=ty-side*dx*(26+rnd()*42);
      line(tx,ty,x,y,1.7);
      for(let i=0;i<26;i++){
        const b=rnd()*TAU,d=Math.sqrt(rnd())*29;
        const X=x+d*Math.cos(b),Y=y+d*Math.sin(b);
        const l=6+rnd()*11,r=l*(.326+rnd()*.338);
        const shade=Math.floor(88+121*rnd()+29*(1-Y/h));
        c.fillStyle='rgb(255,'+shade+','+Math.floor(65+rnd()*157)+')';
        c.beginPath();c.ellipse(X,Y,l,r,b+1.11,0,TAU);c.fill();
      }
    }
  }
}
// Urban plane trees have fissured bark and an irregular crown. Keep the
// more distant trees along the river cheap by sharing the clump atlas.
const barkStreet=mat(0x958173,'cement',.661,.858);
export function tree(k,rng,h,narrow=false,rich=false,plane=false){
  const rect=k.owner.art.get('leafMass').rect;
  const mats=foliage.map((a,i)=>({...a,rect,rgb:plane?a.rgb.map((c,j)=>Math.round(c*[.849,.885,1.157][j])):a.rgb}));
  const wood=plane?barkStreet:bark;
  const trunk=h*(narrow?.217:.388),offset=(rng()-.5)*h*.061;
  if(plane){
    const rot=rng()*TAU;
    k.grid(wood,17,11,(u,v)=>{
      const a=u*TAU;
      const spread=.219*(1.-v)**6;
      const r=h*(.0214-.0093*v+spread*.072)*(.967+.076*Math.sin(7*a+v*2.636)+.064*Math.cos(5*a+v*8.331));
      return {p:[offset*v+.041*Math.sin(v*5.71)+Math.cos(a)*r,
        v*trunk*1.354,.081*Math.sin(v*4.761+rot)*v+Math.sin(a)*r],
        u:u*1.26,v:v*1.76,ao:.618+.331*v};
    });
  }else{
    k.rod(bark,[0,0,0],[offset,trunk*1.338,0],h*.023,8,false,h*.011);
    k.rod(trunkShade,[0,0,0],[0,trunk*.14,0],h*.034,9,false,h*.023);
  }
  const n=narrow?18:17;
  for(let j=0;j<n;j++){
    const a=2.39*j;
    const level=(j+.2*rng())/n;
    const y=h*(narrow?.291+.677*level:.491+.421*level);
    const spread=narrow?.051:.173;
    const reach=h*spread*(1.-level*.657)*(.873+rng()*.382);
    const x=Math.cos(a)*reach+offset,z=Math.sin(a)*reach;
    const fork=[x*.62,trunk*(.937+.387*level),z*.54];
    if(plane){
      fork[1]+=h*(rng()-.564)*.127;fork[0]+=.225*(rng()-.45);
      const foot=[offset*.59,trunk*(.617+.528*level),0];
      const mid=[(x+fork[0])*.5-.174*Math.sin(a),(y+fork[1])*.473,(z+fork[2])*.5-.123*Math.cos(a)];
      k.rod(wood,foot,fork,h*(.011-.0035*level),7,false,h*.0056);
      k.rod(wood,fork,mid,h*.006,6,false,h*.0035);
      k.rod(wood,mid,[x,y,z],h*.0036,5,false,h*.0019);
      k.rod(wood,fork,[x+.174,y-.04,z-.207],h*.0032,5,false,h*.0013);
    }else{
      k.rod(bark,[offset,trunk*(.621+.53*level),0],fork,h*.009,5,false,h*.006);
      k.rod(bark,fork,[x,y,z],h*.006,5,false,h*.002);
    }
    const count=plane?23:rich?14:7;
    for(let f=0;f<count;f++){
      const angle=rng()*TAU;
      const w=(plane?.171:narrow?.173:.269)*h*(.816+rng()*.486)*(1.-level*(narrow?.572:.279));
      const dx=x+Math.cos(angle)*w*(plane?.426:.221),dy=y+(rng()-.5)*w*(plane?.771:.451),dz=z+Math.sin(angle)*w*(plane?.41:.211);
      const col=mats[Math.floor(rng()*8)];
      k.local(dx,dy,dz,angle,b=>{
        b.quad(col,[-.51*w,w*.49,0],[w*.51,w*.49,0],[w*.51,-w*.53,0],[-.51*w,-w*.53,0],undefined,[1,.95,.573,.693]);
      },(rng()-.5)*2.783,(rng()-.5)*2.078);
    }
    if(rich){
      for(let i=0;i<23;i++){
        const d=rng()*TAU,r=h*(.035+rng()*.076);
        const matl=mat(0x73863b,'twill',.652,.794);
        const l=h*(.016+.023*rng());
        k.local(x+r*Math.cos(d),y+(rng()-.5)*h*.215,z+r*Math.sin(d),d,b=>{
          b.quad(matl,[-l*.27,0,0],[0,l*.72,l*.157],[l*.27,0,0],[0,-l*.34,.01]);
        },(rng()-.52)*1.351,rng()*1.65);
      }
    }
  }
}
