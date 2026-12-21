import {TAU, HALF, range, seq, mix, sides} from './math.js';
import {mat, light, steel, chrome, iron, charcoal, blue, navy, white, black, rubber, concrete, safety, red, brass} from './materials.js';
import {portal} from './infrastructure.js';
import {EDGE, STOPS, DOORS} from './timetable.js';
import {platformFurniture, publicClock} from './furniture.js';
export const stone=mat(0xd2d0cc,'stone',2.16,.235,.065);
export const cobalt=mat(0x144987,'porcelain',1.36,.188,.14);
const glazed=mat(0xf1ece3,'porcelain',1.36,.18,.063);
const baseTile=mat(0x929193,'porcelain',1.36,.34,.18);
const roof=mat(0xb2aaa0,'slats',[1.2,1.2],.42,.45);
const ribs=mat(0x807970,'satin',1.29,.32,.74);
const ceilingLight=light(0xffead0,5.34);
export const tactile=mat(0xfff5df,'tactile',.61,.39,.056);
const arrow=mat(0xffedc3,'enamel',1,.59,.08);
const ash=mat(0xab9f8f,'cement',2,.51,.02);
const cables=mat(0x4a4140,'polymer',1,.56,.21);
const panel=mat(0x9c9b95,'satin',1,.4,.46);
export const columnX=4.77;
export const ceiling=x=>5.075-1.44*((x-3.62)/5.84)**2;
const spacing=seq(-36,36,8).map(z=>[0,0,z]);
export function platformFloor(e,parent,floor=stone,far=9.43){
  const k=e.kit();
  k.box(concrete,5.51,-.758,0,7.72,1.296,80);
  k.box(ash,1.605,-.129,0,.15,.251,80);
  k.box(iron,1.557,-.061,0,.052,.123,80);
  k.box(steel,1.557,-.011,0,.052,.022,80);
  k.floor(ash,1.67,0,0,.18,80);
  k.floor(tactile,2.06,.004,0,.61,80);
  k.floor(white,2.405,.004,0,.079,80);
  k.floor(floor,(far+2.444)/2,0,0,far-2.444,80);
  k.floor(iron,2.45,.002,0,.014,80);
  k.floor(iron,8.97,.003,0,.02,80);
  k.box(rubber,1.628,-.54,0,.041,.057,80);
  k.box(iron,1.626,-.665,0,.05,.033,80);
  for(let z=-39;z<=39;z+=2) {
    k.box(iron,1.61,-.551,z,.084,.346,.075);
    if((z-1)%6===0)k.box(light(0xffd799,1.1),1.555,-.44,z,.024,.047,.82);
  }
  for(const z of DOORS) {
    k.local(2.72,.006,z,-HALF,b=>{
      for(const s of sides) {
        b.local(s*1.081,0,.06,0,g=>{
          for(const direction of sides)g.local(.096*direction,0,.05,0,y=>y.box(arrow,0,0,0,.31,.002,.071),0,0);
        });
      }
      b.floor(e.art.get('keep'),0,0,-.019,1.016,.156);
    });
    for(const f of sides)for(let i=0;i<2;i++) {
      k.local(2.81+i*.23,.007,z+1.095*f,0,b=>{
        for(const s of sides)b.local(0,0,.079*s,.78*s,t=>t.box(arrow,0,0,0,.205,.003,.056));
      });
    }
  }
  k.build('Terrazzo · tactile path · platform nosing',parent);
  for(const z of [-39.7,39.7]) {
    const a=e.kit();
    for(const x of seq(1.71,9.15,1.24))a.rod(iron,[x,0,z],[x,1.01,z],.031);
    for(const y of [.52,1.04])a.rod(steel,[1.71,y,z],[9.15,y,z],.037);
    a.build('End rail',parent);
  }
}
function tileWall(k,x,z,len,to,accent=cobalt) {
  const bands=[[-1.31,-.17,concrete],[-.17,.17,baseTile],[.17,.505,accent],[.505,2.546,glazed],[2.546,2.886,accent],[2.886,3.91,glazed]];
  for(const [low,high,m] of bands) {
    const a=z-len*.5,b=z+len*.5;
    k.quad(m,[x,high,a],[x,high,b],[x,low,b],[x,low,a],[[a,-high],[b,-high],[b,-low],[a,-low]],[.91,.91,.96,.96]);
  }
  for(const y of [.133,.51,2.55,2.89])k.box(steel,x+to*.005,y,z,.018,.019,len);
  k.box(iron,x+to*.027,.075,z,.055,.15,len);
  k.box(steel,x+to*.035,.157,z,.064,.016,len);
}
function roofPatch(k,m,low,high,yoff,z0,z1,n=36){
  k.grid(m,n,1,(u,v)=>{
    const x=mix(low,high,u),z=mix(z0,z1,v);
    return {p:[x,ceiling(x)+yoff,z],u:x,v:z,ao:.88+.12*Math.sin(Math.PI*u)};
  });
}
function shell(e,parent,accent=cobalt) {
  const k=e.kit();
  tileWall(k,-2.19,0,80,1,accent);
  for(const [a,b] of [[-40,-19],[-13,13],[19,40]])tileWall(k,9.43,(a+b)/2,b-a,-1,accent);
  roofPatch(k,roof,-2.23,9.48,0,-40,40,54);
  for(const x of [-1.985,-1.55,-.41,.975,2.315,2.936,4.46,5.04,6.68,7.39,8.94,9.25]){
    k.box(ribs,x,ceiling(x)-.033,0,.04,.071,80);
    k.box(steel,x+.014,ceiling(x)-.074,0,.018,.008,80);
  }
  for(const x of [-.95,2.62,7.02]) {
    const y=ceiling(x)-.115;
    k.box(iron,x,y+.027,0,.324,.111,80);
    k.box(charcoal,x,y-.039,0,.288,.035,80);
    for(const s of sides)k.box(chrome,x+s*.158,y-.047,0,.024,.039,80);
  }
  for(const x of [-1.77,8.91]){
    const y=ceiling(x)-.245;
    for(let i=0;i<3;i++){
      const l=x+i*.155;
      k.rod(i===0?iron:cables,[l,y,-40],[l,y,40],i===0?.073:.044,16,false);
    }
    k.box(iron,x+.15,y-.14,0,.54,.067,80);
    for(const f of sides)k.box(steel,x+.15+f*.259,y-.093,0,.02,.075,80);
  }
  k.build('Glazed concourse · ribbed vault · trunk lines',parent);
  const b=e.kit();
  for(const z of [-4,-2,0,2]) {
    const major=z===0;
    roofPatch(b,major?ribs:iron,-2.19,9.43,major?-.12:-.019,z-(major?.08:.013),z+(major?.08:.013));
    if(major)for(const s of sides){
      b.grid(ribs,36,1,(u,v)=>{
        const x=mix(-2.19,9.43,u);
        return {p:[x,ceiling(x)-.12*v,z+s*.08],u:x,v:v*.12};
      });
    }
  }
  for(const z of [-2,2]) {
    for(const x of [-1.77,8.91]) {
      const y=ceiling(x)-.245;
      b.box(steel,x+.15,y-.186,z,.645,.043,.074);
      for(const s of sides)b.rod(iron,[x+.15+s*.295,y-.16,z],[x+.15+s*.295,y+.38,z],.019);
      for(let i=0;i<3;i++)b.rod(steel,[x+i*.155,y,z-.061],[x+i*.155,y,z+.061],i===0?.088:.061,12,false);
    }
    for(const x of [1.38,6.14]){
      const y=ceiling(x)-.098;
      b.box(panel,x,y+.051,z,.593,.105,1.62,.02);
      b.box(black,x,y-.008,z,.521,.014,1.517);
      for(let i=0;i<19;i++)b.box(iron,x,y-.022,z-.722+i*.08,.52,.018,.029);
    }
  }
  for(const z of [-4,0])for(const x of [-.95,2.62,7.02]){
    const y=ceiling(x)-.18;
    b.box(steel,x,y,z,.316,.071,2.531,.018);
    b.box(ceilingLight,x,y-.043,z,.255,.028,2.368,.008);
    for(const s of sides)b.box(charcoal,x,y-.041,z+1.215*s,.286,.022,.045);
  }
  b.build('Soffit seams · filtered lights · vents',parent,spacing);
  for(const z of [-40,40])portal(e,parent,z,5.08);
}
export function columns(e,parent) {
  const k=e.kit(),x=columnX;
  const h=ceiling(x)-.095;
  k.lathe(steel,x,0,0,[[.015,.358],[.06,.37],[.142,.37],[.192,.321],[.24,.313],[h-.27,.313],[h-.2,.345],[h-.09,.36],[h,.45]],40);
  k.lathe(cobaltMetal,x,0,0,[[3.09,.315],[3.115,.32],[3.518,.32],[3.54,.316]],40);
  for(const y of [.014,.234,3.083,3.552,h-.29])k.lathe(chrome,x,0,0,[[y,.33],[y+.018,.33],[y+.026,.312]],40);
  k.lathe(iron,x,0,0,[[.005,.374],[.03,.374],[.041,.362]],40);
  k.lathe(black,x,0,0,[[h-.12,.357],[h-.085,.371]],40);
  k.shade(x,.009,0,2.7,2.7,.56);
  k.shade(x,.01,0,1.12,1.12,.87);
  k.face(e.art.get('serial'),x,.473,.313,.085,.035);
  k.rod(iron,[x+.311,.23,0],[x+.311,3.08,0],.006,6);
  k.build('Stainless colonnade · enamel bands',parent,spacing);
}
const cobaltMetal=mat(0x15457f,'enamel',1,.2,.52);
export function hanging(e,parent,x,y,z,w,h,name,roofAt=ceiling,frame=steel) {
  const k=e.kit();
  k.box(iron,0,0,0,w+.088,h+.08,.113,.027);
  for(const f of sides){
    k.local(0,0,.061*f,f===1?0:Math.PI,b=>{
      b.panel(frame,0,0,0,w+.049,h+.048,.025,.029);
      const key=typeof name==='string'?name:name[f>0?0:1];
      b.face(e.art.get(key),0,0,.014,w,h,.017);
      b.trim(black,0,0,.015,w+.012,h+.012,.017,.011);
    });
    const offset=f*w*.36,top=roofAt(x+offset)-y;
    k.rod(iron,[offset,h*.48,0],[offset,top+.06,0],.022,10);
    for(const j of [h*.5+.06,top-.04])k.rod(black,[offset,j-.045,0],[offset,j+.045,0],.043,10);
  }
  k.build('Wayfinding · '+name,parent).position.set(x,y,z);
}
export function lightbox(e,parent,key,x,y,z,yaw,w,h,frame=steel) {
  const k=e.kit();
  k.box(black,0,0,-.044,w+.096,h+.09,.094,.018);
  k.panel(frame,0,0,.019,w+.075,h+.064,.043,.032);
  k.face(e.art.get(key),0,0,.043,w,h,.009);
  k.trim(iron,0,0,.045,w+.016,h+.016,.014,.01);
  for(const f of sides)for(const g of sides)k.face(chrome,f*(w/2+.019),g*(h/2+.009),.046,.009,.009,.004);
  const o=k.build('Backlit frame · '+key,parent);
  o.position.set(x,y,z);o.rotation.y=yaw;
}
export function wayfinding(e,parent,id) {
  for(const z of [-32,-8,8,24])hanging(e,parent,5.333,3.148,z,3.285,.679,'station'+id);
  for(const z of [-24,0,32])hanging(e,parent,4.68,3.073,z,2.505,.636,'board'+id);
  for(const z of [-16,16])hanging(e,parent,7.62,2.78,z,2.61,.522,STOPS[id].line==='M2'&&STOPS[id].change!=null?'toM1':'exit');
  for(const [i,z] of seq(-36,36,6).entries()){
    if(i%3===1)lightbox(e,parent,'station'+id,-2.085,1.656,z,HALF,3.36,.695);
    else lightbox(e,parent,'poster'+([0,1,5,2,1,7,1,3,4,3,0,6,0][i]),-2.086,1.478,z,HALF,1.222,1.929);
  }
  for(const [j,z] of [-37,-29,-23,-10,-3,5,11,22,29,35].entries()){
    const map=j%3===1;
    lightbox(e,parent,map?'map':'poster'+[6,0,0,4,0,7,2,0,5,1][j],9.326,1.534,z,-HALF,map?1.211:1.18,1.818);
  }
}
// Central Plaza, and the same metre grid for the neighbourhood stops on the
// western extension: each keeps its own band colour on the tiles.
export const accents={3:mat(0x9a4a2a,'porcelain',1.36,.2,.12),4:mat(0x2f6b3a,'porcelain',1.36,.2,.12),
  5:mat(0x0f6f7a,'porcelain',1.36,.2,.12),6:mat(0x0f6f7a,'porcelain',1.36,.2,.12),7:mat(0x0f6f7a,'porcelain',1.36,.2,.12)};
export function central(e,world,id=0) {
  const s=STOPS[id],parent=e.group(s.name);
  parent.position.z=s.z;
  const station={...s,parent,blocks:[],seats:[],items:[],stairs:[],clocks:[]};
  platformFloor(e,parent);
  shell(e,parent,accents[id]||cobalt);
  columns(e,parent);
  wayfinding(e,parent,id);
  for(const z of [-29,-3,22])station.items.push({x:9.17,z:s.z+z,action:'map'});
  for(const z of seq(-36,36,8))station.blocks.push({x:columnX,z,r:.339});
  // The M2 half of the interchange has no street of its own: its two stair
  // openings are passages to the M1 platform instead.
  if(s.change!=null&&s.line==='M2')transferPassages(e,station);
  else if(s.change!=null)changeSign(e,station,-11.9);
  platformFurniture(e,station,!(s.change!=null&&s.line==='M2'));
  publicClock(e,station,4.762,3.12,-13.7);
  publicClock(e,station,4.762,3.12,18.32);
  world.stations.push(station);
  return station;
}

// Changing lines at Central Plaza: walk into a passage (M2 side) or up to the
// sign on the platform wall (M1 side) and press E. The two platforms share the
// same grid, so the change keeps you at the same place on the other one.
const passageFloor=mat(0xcfc9bd,'stone',2.16,.3,.06);
export function changeSign(e,s,z){
  lightbox(e,s.parent,'change'+s.line,9.326,1.62,z,-HALF,2,.75);
  s.items.push({x:9.0,z:s.z+z,action:'transfer'});
}
function transferPassages(e,s){
  const k=e.kit();
  for(const z of [-16,16]){
    k.floor(passageFloor,11.6,0,z,4.4,6);
    for(const f of sides){
      k.box(glazed,11.6,1.9,z+f*3.05,4.4,3.8,.1);
      k.box(cobalt,11.6,.34,z+f*2.99,4.4,.33,.02);
    }
    k.box(glazed,13.85,1.9,z,.1,3.8,6.2);
    k.box(roof,11.6,3.8,z,4.6,.1,6.2);
    k.box(ceilingLight,11.6,3.72,z,3.6,.03,.4);
    lightbox(e,s.parent,'changeM2',13.79,1.7,z,-HALF,3.6,1.35);
    s.items.push({x:13.2,z:s.z+z,action:'transfer'});
  }
  k.build('Transfer passages to the M1',s.parent);
  s.bounds=(x,z,r)=>x<=9.034||x<13.75-r&&Math.abs(Math.abs(z)-16)<2.98-r;
}
