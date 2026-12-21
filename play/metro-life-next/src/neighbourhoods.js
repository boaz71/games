// The western extension above ground: Lantern Row (a square of terraced homes,
// a bakery and a laundrette under strings of lanterns) and Kiln Hill Park
// (lawns, a pond and the old pottery with its bottle kiln). Both share the
// Central Plaza stair shafts and metre grid (createExits), so the walkable
// square is the same 28 x 64 m; buildings stand round its edges.
import {mat,light,glass,iron,black,white,brass,steel,concrete} from './materials.js';
import {HALF,TAU,sides,random,seq} from './math.js';
import {tree} from './planting.js';
import {createExits,entrance,TOP} from './gardens.js';
import {bench} from './furniture.js';
import {HOMES} from './homes.js';
import {chair,parasol,bicycle} from './cafe.js';
import {twinLanterns} from './street.js';

const paving=mat(0xc9b89c,'stone',2.4,.5,.1),kerb=mat(0x8d867c,'stone',1.4,.5,.12);
const asphalt=mat(0x6c6a68,'cement',5,.74,.05),slate=mat(0x4b4f58,'slats',[1.4,.7],.55,.2);
const terracotta=mat(0xa4573a,'slats',[1.2,.6],.6,.1),stone=mat(0xd8ccb6,'stone',1.6,.5,.08);
const oak=mat(0x6e4a2e,'oak',1,.5,.05),greenPaint=mat(0x2f4a3a,'enamel',1,.35,.2);
const windowGlass=mat(0x3a4651,0,1,.12,.4,0,'glass');
const warm=light(0xffd59a,2.2),lantern=light(0xffc06a,4.2);
const grass=mat(0x6f9c43,'twill',2.4,.95,0),gravel=mat(0xd6c9aa,'stone',2.2,.85,.02);
const water=mat(0x2f5560,0,1,.06,.5,0,'glass'),brick=mat(0x9a5838,'brick',1.6,.75,.02);
const stuccos=[0xe6c9a0,0xd9a184,0xe9dfc8,0xc98f6a,0xd6c38c,0xb9c2b0,0xe3b9a3,0xcfd3d6].map(c=>mat(c,'',1,.86,.02));

// A surface seen from both sides (awnings, gable ends).
const both=(k,m,a,b,c,d)=>{k.quad(m,a,b,c,d);k.quad(m,d,c,b,a)};
// One house of a terrace, front face at local +z, centred on x=0, standing on y=0.
function house(e,b,w,h,paint,opts={}){
  const depth=opts.depth??9,floors=opts.floors??3,story=(h-.6)/floors;
  b.box(paint,0,h/2,-depth/2,w,h,depth);
  b.box(stone,0,.42,.03,w+.02,.84,.08);
  b.box(stone,0,h-.16,.12,w+.08,.32,.3);
  b.box(stone,0,h+.06,.05,w+.12,.12,.2);
  // Pitched roof along the row.
  const top=h+.12,ridge=top+2.1;
  const roof=opts.roof??terracotta;
  b.quad(roof,[-w/2,ridge,-depth/2],[w/2,ridge,-depth/2],[w/2,top,.25],[-w/2,top,.25]);
  b.quad(roof,[w/2,ridge,-depth/2],[-w/2,ridge,-depth/2],[-w/2,top,-depth-.25],[w/2,top,-depth-.25]);
  for(const s of sides)both(b,paint,[s*w/2,top,.1],[s*w/2,top,-depth-.1],[s*w/2,ridge-.05,-depth/2],[s*w/2,ridge-.05,-depth/2]);
  if(opts.chimney)b.box(brick,w*.3,ridge+.3,-depth*.6,.7,1.6,.7);
  const count=Math.max(1,Math.floor(w/2.3)),gap=w/count;
  for(let f=0;f<floors;f++){
    const y=.6+story*(f+.5)+(f===0?.1:0);
    for(let i=0;i<count;i++){
      const x=-w/2+gap*(i+.5);
      if(f===0&&opts.shop){continue}
      if(f===0&&i===(opts.door??0)){
        b.box(stone,x,1.25,.06,1.36,2.5,.12);
        b.box(opts.doorPaint??oak,x,1.12,.1,1.06,2.24,.06);
        b.box(brass,x+.36,1.1,.14,.05,.05,.05);
        b.box(windowGlass,x,2.36,.12,.9,.28,.02);
        if(opts.number)b.face(e.art.get('houseNo'),x,2.75,.14,.22,.22);
        continue;
      }
      const lit=((i*7+f*3+(opts.seed??0))%5)<2;
      b.box(stone,x,y,.05,1.18,1.7,.1);
      b.box(lit?warm:windowGlass,x,y+.02,.11,.94,1.46,.02);
      b.box(white,x,y+.02,.125,.05,1.46,.02);
      b.box(white,x,y+.25,.125,.94,.045,.02);
      b.box(stone,x,y-.9,.16,1.3,.09,.24);
      // Shutters on the upper floors.
      if(f>0)for(const s of sides)b.box(opts.shutter??greenPaint,x+s*.78,y,.1,.36,1.6,.04);
      if(f>0&&opts.balcony&&i===Math.floor(count/2)){
        b.box(stone,x,y-.95,.55,1.9,.12,1.0);
        for(const s of seq(-.85,.85,.17))b.rod(iron,[x+s,y-.9,1.0],[x+s,y-.05,1.0],.012,5);
        b.rod(iron,[x-.9,y-.05,1.02],[x+.9,y-.05,1.02],.022,6);
      }
    }
  }
  if(opts.shop){
    const {sign,awning}=opts.shop;
    b.box(stone,0,1.6,.05,w-.4,3.2,.1);
    b.box(warm,0,1.45,.1,w-1.2,2.2,.03);
    b.box(windowGlass,0,1.45,.12,w-1.2,2.2,.02);
    for(const x of seq(-w/2+.9,w/2-.9,(w-1.8)/3))b.box(black,x,1.45,.13,.06,2.2,.03);
    b.box(black,0,3.02,.12,w-.5,.5,.06);
    b.face(e.art.get(sign),0,3.02,.16,Math.min(w-.8,4.2),.46);
    if(awning){
      const y=2.78;
      both(b,awning,[-w/2+.3,y,.15],[w/2-.3,y,.15],[w/2-.3,y-.55,1.55],[-w/2+.3,y-.55,1.55]);
      b.box(awning,0,y-.67,1.55,w-.6,.24,.02);
    }
  }
}
// A row of houses along local +x, all fronts facing local +z.
function terrace(e,k,x0,z,widths,h,opts={}){
  let x=x0;
  widths.forEach((w,i)=>{
    const o={seed:i,number:true,door:i%2,balcony:i%2===0,...(opts.each?.(i)||{})};
    k.local(x+w/2,0,z,0,b=>house(e,b,w,(o.h??h),stuccos[(i+(opts.offset??0))%stuccos.length],o));
    x+=w;
  });
}
function lamp(k,x,z){
  k.rod(black,[x,0,z],[x,4.2,z],.06,8);
  k.lathe(black,x,0,z,[[0,.16],[.4,.12],[.42,.07]],10);
  k.box(black,x,4.3,z,.36,.08,.36);
  k.box(lantern,x,4.05,z,.26,.42,.26);
  k.box(black,x,4.5,z,.2,.3,.2);
}
function frame(k){
  // Edges of the square: kerb, a road on the far side and the paving.
  k.floor(paving,(TOP+46.235)/2,0,0,46.235-TOP,65);
  for(const [a,b] of [[-32.5,-19],[-13,13],[19,32.5]])k.floor(paving,(17.89+TOP)/2,0,(a+b)/2,TOP-17.89,b-a);
  k.box(kerb,46.33,-.06,0,.22,.24,65);
  k.floor(asphalt,51.3,-.14,0,9.8,90);
  k.floor(paving,57.6,0,0,3,90);
  k.box(kerb,56.1,-.06,0,.2,.24,90);
  for(const x of seq(48,54.5,2.2))k.floor(white,x,-.13,26,1.1,.3);
  k.floor(concrete,83,-.3,0,54,180);
}
function plantedTree(k,street,x,z,h,seed){
  k.local(x,0,z,0,b=>{
    b.box(kerb,0,.22,0,1.5,.44,1.5);
    b.floor(gravel,0,.45,0,1.3,1.3);
    b.local(0,.44,0,seed,t=>tree(t,random(seed*97|0),h,false,true));
  });
  street.blocks.push({x,z,halfX:.8,halfZ:.8,low:true});
}

export function lanternRow(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  frame(k);
  // Terraces on three sides and across the road; the west row stands over the stair shafts.
  k.local(17.6,0,0,HALF,b=>terrace(e,b,-40,0,[6.2,5.4,7,5.8,6.4,5.2,6.8,6.6,5.6,6.2,7.2,11.6],12.4,{offset:2}));
  k.local(58.9,0,0,-HALF,b=>terrace(e,b,-45,0,[6,6.6,5.4,7.2,5.8,6.6,5,6.4,6.2,5.6,7,6.4,5.6,4.8,5.4],11.6,{offset:0,
    each:i=>i===4?{shop:{sign:'libri',awning:mat(0x3a2d4f,'twill',1,.8)}}:i===7?{shop:{sign:'fiori',awning:mat(0x4e7a3a,'twill',1,.8)}}:{}}));
  k.local(10,0,33,Math.PI,b=>terrace(e,b,-36.3,0,[7.4,6.2,9.6,6.8,10.3],12,{offset:4,
    each:i=>i===2?{shop:{sign:'forno',awning:mat(0xa8452c,'twill',1,.8)}}:i===4?{h:13.6}:{}}));
  k.local(10,0,-33,0,b=>terrace(e,b,-4,0,[6.6,7.2,9.2,6,11.3],12,{offset:5,
    each:i=>i===2?{shop:{sign:'bolle',awning:mat(0x2b6f8a,'twill',1,.8)}}:i===0?{chimney:true}:{}}));
  // Strings of lanterns across the square, from the west row to the lamp posts.
  const glowKit=e.kit();
  for(const z of [-24,-8,8,24]){
    const a=[18.2,6.1,z],b=[44.9,4.6,z+(z>0?4:-4)];
    const pts=[];
    for(let i=0;i<=14;i++){
      const u=i/14,sag=Math.sin(u*Math.PI)*.9;
      pts.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-sag,a[2]+(b[2]-a[2])*u]);
    }
    k.tube(black,pts,.012,28,4);
    for(const p of pts.slice(1,-1)){
      glowKit.ellipsoid(lantern,p[0],p[1]-.22,p[2],.13,.17,.13,8);
      glowKit.rod(black,[p[0],p[1],p[2]],[p[0],p[1]-.08,p[2]],.01,4);
    }
  }
  glowKit.build('Lantern Row · paper lanterns',street.parent);
  // A notice board by the bakery.
  k.local(41,0,-30.6,0,b=>{
    for(const x of [-.75,.75])b.rod(oak,[x,0,0],[x,2.1,0],.05,6);
    b.box(oak,0,1.45,0,1.7,1.4,.08);
    b.face(e.art.get('lrNotice'),0,1.45,.05,1.0,1.33);
  });
  street.items.push({x:41,z:s.z-29.6,action:'info'});
  k.build('Lantern Row · terraces, bakery and laundrette',street.parent);
  const t=e.kit();
  for(const [x,z,h,seed] of [[33,-23,7.8,3],[33,23,8.4,5],[41,-12,6.9,7],[41,12,7.3,9],[30.5,0,8.8,11]])plantedTree(t,street,x,z,h,seed);
  t.build('Lantern Row · plane trees in planters',street.parent);
  for(const [x,z,yaw] of [[36.4,-23,0],[36.4,23,Math.PI],[44,-18,-HALF],[44,18,-HALF],[30.5,-3,HALF]])bench(e,street,x,z,yaw,4,'old');
  liven(e,street,{lamps:[[44.6,-26],[44.6,-8],[44.6,8],[44.6,26],[21,27],[21,-27]],beds:[[36,14,3,1.4],[36,-14,3,1.4]],fountain:[37,0],cafe:[[24.5,28.5],[27.5,28.5],[30.5,28.5]],bikes:[24,-27,0],bins:[[27.4,-8],[45,0],[34,26]]});
  homeFronts(e,street);
  return street;
}

export function kilnHill(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  frame(k);
  // The park: lawns either side of a gravel walk, and a round pond.
  for(const [z0,z1] of [[-31,-9],[9,31]]){
    k.floor(grass,37.6,.02,(z0+z1)/2,15,z1-z0);
    k.box(kerb,37.6,.04,z0,15.2,.09,.12);k.box(kerb,37.6,.04,z1,15.2,.09,.12);
  }
  k.floor(gravel,37.6,.015,0,15.2,18);
  const pond=[37.6,0];
  k.lathe(stone,pond[0],0,pond[1],[[0,3.2],[.42,3.2],[.5,3.0],[.42,2.82],[.08,2.82]],40);
  k.lathe(water,pond[0],0,pond[1],[[.3,2.86],[.31,0]],40);
  k.lathe(stone,pond[0],0,pond[1],[[.3,.35],[1.2,.28],[1.3,.6],[1.36,.55]],16);
  street.blocks.push({x:pond[0],z:pond[1],r:3.25,low:true});
  // The pottery across the road: a brick workshop and its bottle kiln.
  k.local(58.9,0,-8,-HALF,b=>{
    b.box(brick,0,3.4,-6,16,6.8,12);
    b.quad(slate,[-8,6.8,.3],[8,6.8,.3],[8,9.4,-6],[-8,9.4,-6]);
    b.box(stone,0,3.6,.03,16.1,.3,.08);
    for(const x of [-5.5,-2.5,2.5,5.5]){
      b.box(stone,x,2.2,.05,1.9,2.6,.1);b.box(warm,x,2.2,.1,1.6,2.3,.03);b.box(windowGlass,x,2.2,.12,1.6,2.3,.02);
    }
    b.box(oak,0,1.4,.08,1.8,2.8,.08);
    b.box(black,0,4.6,.1,6.2,.8,.06);b.face(e.art.get('kiln'),0,4.6,.14,5.8,.72);
    b.lathe(brick,10.6,0,-4,[[0,4.2],[2.5,4.4],[6,3.6],[9,2.1],[11.6,1.15],[12.4,1.22],[12.6,1.1]],28);
    b.lathe(black,10.6,0,-4,[[12.6,1.1],[12.62,0]],28);
  });
  // Cottages on the hill to north and south, and a tea room facing the park.
  k.local(10,0,33,Math.PI,b=>terrace(e,b,-36.3,0,[8,7.2,9.4,7.6,8.1],9.2,{offset:1,
    each:i=>({floors:2,roof:slate,chimney:i%2===0,...(i===2?{shop:{sign:'tea',awning:mat(0x2f4a40,'twill',1,.8)}}:{})})}));
  k.local(10,0,-33,0,b=>terrace(e,b,-4,0,[8.4,7,9,7.6,8.3],9.2,{offset:3,each:i=>({floors:2,roof:slate,chimney:i%2===1})}));
  k.local(17.6,0,0,HALF,b=>terrace(e,b,-40,0,[9.4,8.6,10,9,9.8,8.4,9.2,7.6,8],9.6,{offset:6,each:()=>({floors:2,roof:slate})}));
  k.local(58.9,0,22,-HALF,b=>terrace(e,b,-10,0,[7.6,8,7.4],9.2,{offset:2,each:()=>({floors:2,roof:slate,chimney:true})}));
  k.local(58.9,0,-34,-HALF,b=>terrace(e,b,-11,0,[7,8,7],9.2,{offset:4,each:()=>({floors:2,roof:slate})}));
  // Park gates and a sign.
  k.local(45.6,0,0,-HALF,b=>{
    for(const s of sides){b.box(stone,s*9.2,1.2,0,.7,2.4,.7);b.box(stone,s*9.2,2.48,0,.86,.16,.86)}
    b.box(greenPaint,0,2.9,0,4.2,.7,.08);b.face(e.art.get('park'),0,2.9,.05,4,.66);
    for(const s of sides)b.rod(black,[s*1.9,0,0],[s*1.9,2.6,0],.05,6);
  });
  k.build('Kiln Hill Park · lawns, pond and pottery',street.parent);
  const t=e.kit();
  for(const [x,z,h,seed] of [[27,-25,9.6,21],[30,-14,8.2,23],[42,-24,10.4,25],[27,25,9.2,27],[31.5,15,8.8,29],[42.5,23,10.8,31],[44,-14,7.4,33],[44.5,14,7.8,35]]){
    t.local(x,0,z,seed,b=>tree(b,random(seed*131|0),h,false,true));
    street.blocks.push({x,z,r:.45});
  }
  t.build('Kiln Hill Park · oaks and limes',street.parent);
  for(const [x,z,yaw] of [[37.6,-6.4,0],[37.6,6.4,Math.PI],[32,0,HALF],[43.2,0,-HALF]])bench(e,street,x,z,yaw,4,'old');
  liven(e,street,{lamps:[[44.6,-26],[44.6,-7],[44.6,7],[44.6,26],[22,-27],[22,27]],beds:[[24.5,-3.5,1.4,2.6],[24.5,3.5,1.4,2.6]],cafe:[[23,28.5],[26,28.5],[29,28.5]],bikes:[21,-28,0],bins:[[33,-9],[33,9],[44.5,-18]]});
  homeFronts(e,street);
  return street;
}

// M2 · Harbour Gate: brick warehouses turned into homes and a fish market on a
// square that ends at the quay; boats moored along it, open water beyond.
const blueDoor=mat(0x1f4a6e,'enamel',1,.35,.2),hull=mat(0xe8e2d4,'enamel',1,.3,.1);
const hullDark=mat(0x24435c,'enamel',1,.3,.15),deck=mat(0x8a6a48,'oak',1,.6,.02);
const sea=mat(0x2b5866,0,1,.05,.55,0,'glass'),quayStone=mat(0xa79c8a,'stone',1.8,.6,.08);
// A small fishing boat floating at the quay: hull, bow, wheelhouse and mast.
function boat(k,x,z,len,yaw,paint){
  k.local(x,-1.35,z,yaw,b=>{
    const w=2.4,h=1.5,body=len*.78;
    b.box(paint,0,h/2,-len*.1,w,h,body);
    b.box(mat(0x8f2f24,'enamel',1,.4,.1),0,.18,-len*.1,w+.02,.36,body+.02);
    // the bow: two slanted sides meeting at the stem
    for(const s of sides)b.quad(paint,[s*w/2,h,body/2-len*.1],[0,h,len/2],[0,0,len/2-.4],[s*w/2,0,body/2-len*.1]);
    b.quad(paint,[-w/2,h,body/2-len*.1],[w/2,h,body/2-len*.1],[0,h,len/2],[0,h,len/2]);
    b.box(deck,0,h+.03,-len*.1,w-.2,.06,body-.2);
    b.box(white,0,h+.75,-len*.22,1.5,1.4,1.9);
    b.box(paint,0,h+1.5,-len*.22,1.7,.1,2.1);
    b.box(windowGlass,0,h+.95,-len*.22+.96,1.2,.5,.02);
    b.rod(iron,[0,h,len*.18],[0,h+5.2,len*.18],.05,6);
    b.rod(iron,[0,h+3.6,len*.18],[0,h+.4,-len*.42],.012,4);
    b.box(mat(0xf2b134,'enamel',1,.4,.1),.9,h+.25,len*.05,.35,.35,.35);
  });
}
export function harbourGate(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  k.floor(paving,(TOP+46.235)/2,0,0,46.235-TOP,65);
  for(const [a,b] of [[-32.5,-19],[-13,13],[19,32.5]])k.floor(paving,(17.89+TOP)/2,0,(a+b)/2,TOP-17.89,b-a);
  // The quay: a stone edge at x=46.3, bollards, the water a metre down.
  k.floor(quayStone,49,0,0,5.4,90);
  k.box(quayStone,51.8,-.6,0,.4,1.2,90);
  for(const z of seq(-40,40,8)){k.lathe(black,47.6,0,z,[[0,.16],[.5,.14],[.56,.2],[.62,0]],10)}
  k.floor(sea,120,-1.05,0,136,400);
  boat(k,54.6,-20,9,.04,hull);boat(k,55,-4,7.5,-.03,hullDark);boat(k,54.8,14,10,.02,hull);boat(k,55.2,30,8,0,hullDark);
  // Warehouses turned homes on the west row, and terraces facing the square.
  k.local(17.6,0,0,HALF,b=>terrace(e,b,-40,0,[11,9.6,12,10.4,11.2,12.4,13.4],13.2,{offset:3,
    each:i=>({floors:3,roof:slate,shutter:blueDoor,doorPaint:blueDoor,balcony:i%3===0})}));
  k.local(10,0,33,Math.PI,b=>terrace(e,b,-36.3,0,[7.6,6.4,12,7,7.3],11.4,{offset:6,
    each:i=>i===2?{shop:{sign:'pesce',awning:mat(0x2a5d7a,'twill',1,.8)},shutter:blueDoor}:{shutter:blueDoor,roof:slate}}));
  k.local(10,0,-33,0,b=>terrace(e,b,-4,0,[7.2,8,9.6,7,8.5],11.4,{offset:1,
    each:i=>i===2?{shop:{sign:'porto',awning:mat(0xb0472c,'twill',1,.8)}}:{shutter:blueDoor,roof:slate}}));
  // Rope and a mast lamp along the quay.
  k.build('Harbour Gate · quay, warehouses and fish market',street.parent);
  for(const [x,z,yaw] of [[44.6,-12,-HALF],[44.6,12,-HALF],[36,-22,0],[36,22,Math.PI]])bench(e,street,x,z,yaw,4,'old');
  const t=e.kit();
  for(const [x,z,h,seed] of [[33,-14,7.4,41],[33,14,7.8,43],[40,0,8.2,45]])plantedTree(t,street,x,z,h,seed);
  t.build('Harbour Gate · trees in planters',street.parent);
  street.blocks.push({x:47.6,z:0,halfX:.2,halfZ:45,low:true});
  liven(e,street,{lamps:[[44.2,-28],[44.2,-8],[44.2,8],[44.2,28]],beds:[[24,-4,1.4,3],[24,6,1.4,3]],cafe:[[23,-28.5],[26,-28.5],[29,-28.5]],bikes:[40,27,HALF],bins:[[30,-9],[42,20]],far:[1.1,5.2],noAvenue:true});
  homeFronts(e,street);
  return street;
}

// M2 · Observatory Hill: the civic library with its colonnade on the west
// row, the observatory and its dome across the road, and houses between.
const marble=mat(0xe9e4d8,'stone',2,.42,.06),dome=mat(0x7d8c8e,'satin',1.2,.35,.7);
export function observatoryHill(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  frame(k);
  k.floor(grass,37.6,.02,-22,15,16);k.floor(grass,37.6,.02,22,15,16);
  // The library: a long stone front with columns, over the stair shafts.
  k.local(17.6,0,0,HALF,b=>{
    b.box(marble,0,7,-6,64,14,12);
    b.box(marble,0,14.4,.2,65,.8,.8);
    b.box(marble,0,1,1.6,40,2,3.2);
    for(let i=0;i<12;i++){
      const x=-18.15+i*3.3;
      b.lathe(marble,x,2,2.6,[[0,.55],[.4,.48],[9.4,.42],[9.8,.6],[10.2,.62]],16);
    }
    b.box(marble,0,12.6,2.6,40.6,.8,1.4);
    b.quad(marble,[-20.3,13,3.3],[20.3,13,3.3],[0,16.6,3.3],[0,16.6,3.3]);
    for(const x of seq(-15,15,6)){b.box(windowGlass,x,6.5,.05,2.2,4.2,.02);b.box(warm,x,6.5,.04,2,4,.02)}
    b.box(oak,0,4.4,.06,3,4.6,.06);
    b.box(black,0,11.6,2.62+.75,9,1,.06);b.face(e.art.get('library'),0,11.6,3.42,8.6,.94);
  });
  // The observatory across the road, with its dome and slit.
  k.local(62,0,0,-HALF,b=>{
    b.box(marble,0,5,-8,22,10,16);
    b.box(marble,0,10.2,.15,22.4,.4,.5);
    for(const x of [-7,-3.5,3.5,7]){b.box(windowGlass,x,4,.05,1.6,3.2,.02);b.box(warm,x,4,.04,1.4,3,.02)}
    b.box(oak,0,1.6,.06,2.4,3.2,.06);
    b.box(black,0,8.2,.1,10,1,.06);b.face(e.art.get('observatory'),0,8.2,.14,9.6,.94);
    b.lathe(marble,0,10,-8,[[0,6.2],[1.6,6.2],[1.6,5.8]],32);
    b.lathe(dome,0,11.6,-8,[[0,5.8],[1.6,5.5],[3.1,4.6],[4.3,3.1],[5.1,1.6],[5.4,.2],[5.42,0]],32);
    b.box(black,0,14.4,-8+3.6,1.1,5.4,.3);
  });
  k.local(10,0,33,Math.PI,b=>terrace(e,b,-36.3,0,[8,8.4,7.6,8.8,7.5],11,{offset:2,each:i=>({roof:slate,chimney:i%2===0,...(i===1?{shop:{sign:'libri2',awning:mat(0x5a3a2a,'twill',1,.8)}}:{})})}));
  k.local(10,0,-33,0,b=>terrace(e,b,-4,0,[7.8,8.6,8,7.6,8.3],11,{offset:5,each:i=>({roof:slate,chimney:i%2===1})}));
  k.local(58.9,0,-45,-HALF,b=>terrace(e,b,0,0,[7.4,8,7.6],10,{offset:3,each:()=>({roof:slate,floors:2})}));
  k.local(58.9,0,22,-HALF,b=>terrace(e,b,-10,0,[7.6,8,7.4],10,{offset:7,each:()=>({roof:slate,floors:2})}));
  // A sundial in the middle of the square.
  k.lathe(marble,36,0,0,[[0,1.2],[.25,1.1],[.3,.5],[1.05,.42],[1.12,.6],[1.18,0]],20);
  k.local(36,1.18,0,0,b=>b.quad(iron,[0,0,-.5],[0,0,.5],[0,.55,-.5],[0,.55,-.5]));
  street.blocks.push({x:36,z:0,r:1.25,low:true});
  k.build('Observatory Hill · library, observatory and houses',street.parent);
  const t=e.kit();
  for(const [x,z,h,seed] of [[31,-24,9.4,51],[41,-20,8.8,53],[31,24,9,55],[41,20,9.6,57]]){
    t.local(x,0,z,seed,b=>tree(b,random(seed*131|0),h,false,true));street.blocks.push({x,z,r:.45});
  }
  t.build('Observatory Hill · lindens',street.parent);
  for(const [x,z,yaw] of [[36,-4.2,0],[36,4.2,Math.PI],[44,-12,-HALF],[44,12,-HALF]])bench(e,street,x,z,yaw,4,'old');
  liven(e,street,{lamps:[[44.6,-26],[44.6,-8],[44.6,8],[44.6,26],[22,-27],[22,27]],beds:[[30,-10,3,1.4],[30,10,3,1.4]],cafe:[[32,28.5],[35,28.5]],bikes:[24,27,0],bins:[[40,-6],[28,6]]});
  homeFronts(e,street);
  return street;
}

// The regulars' own houses (homes.js): a nameplate by the door, a knocker, and
// something of theirs at the front. Called by each neighbourhood for its homes.
const petals=[0xb04fc0,0x7a3fd0,0xf2d24a,0xe8745a,0xffffff].map(c=>mat(c,'',1,.7,0));
const leaf=mat(0x3f6b2e,'',1,.8,0);
export function homeFronts(e,street){
  const k=e.kit();
  for(const [id,h] of Object.entries(HOMES)){
    if(h.station!==street.id)continue;
    const out=h.yaw===0?1:-1,[dx,dz]=h.door,fz=h.front[1];
    // nameplate and a brass knocker beside the door
    k.local(dx+.95,0,dz-out*.28,h.yaw,b=>{
      b.box(brass,0,1.62,.02,.5,.2,.03);b.face(e.art.get('home'+id),0,1.62,.04,.46,.17);
    });
    k.local(dx,0,dz-out*.25,h.yaw,b=>b.lathe(brass,0,1.32,.06,[[0,.07],[.02,.08],[.04,0]],10));
    // a doormat
    k.local(dx,0,dz+out*.3,h.yaw,b=>b.floor(mat(0x6b4a2a,'twill',1,.9),0,.006,0,1.1,.6));
    if(h.feature==='flowers'){
      for(const y of [5.55,9.35])k.local(h.front[0],0,fz+out*.28,h.yaw,b=>{
        b.box(mat(0x7a4a2a,'oak',1,.6),0,y,0,h.width-.6,.28,.32);
        for(let i=0;i<Math.round((h.width-.8)/.16);i++){
          const x=-(h.width-.8)/2+i*.16;
          b.ellipsoid(leaf,x,y+.2,.02,.1,.08,.1,6);
          b.ellipsoid(petals[(i*7+(y>6?3:0))%petals.length],x+.03,y+.27,.05,.055,.045,.055,6);
        }
      });
    }else if(h.feature==='telescope'){
      k.local(h.front[0],0,fz+out*.9,h.yaw,b=>{
        const y=4.95;
        for(const a of [0,2.1,4.2])b.rod(black,[0,y,0],[Math.sin(a)*.35,y-1.0,Math.cos(a)*.35-.2],.015,5);
        b.rod(brass,[0,y,0],[0,y+.55,.75],.07,12);b.rod(black,[0,y+.55,.75],[0,y+.6,.82],.08,12);
      });
    }else if(h.feature==='easel'){
      k.local(dx-1.5,0,dz+out*.55,h.yaw+(out>0?0:0),b=>{
        b.rod(oak,[-.35,0,.2],[0,1.75,0],.022,5);b.rod(oak,[.35,0,.2],[0,1.75,0],.022,5);b.rod(oak,[0,0,-.4],[0,1.7,0],.02,5);
        b.box(oak,0,.95,.16,.9,.04,.06);
        b.box(white,0,1.3,.13,.8,.62,.02);b.face(e.art.get('sketch'),0,1.3,.145,.76,.58);
      });
      street.blocks.push({x:dx-1.5,z:dz+out*.55,r:.45,low:true});
    }else if(h.feature==='numbers'){
      for(let i=0;i<4;i++)k.local(dx,0,dz+out*(.75+i*.1),h.yaw,b=>b.box(stone,0,.06-i*.015,0,1.4,.12-i*.03,.1));
      k.local(dx+1.3,0,dz+out*.45,h.yaw,b=>{b.lathe(mat(0x9b6a4a,'',1,.7),0,0,0,[[0,.18],[.32,.22],[.36,.24],[.38,0]],10);b.ellipsoid(leaf,0,.5,0,.22,.2,.22,8)});
    }
    street.items.push({x:dx,z:street.z+dz+out*.35,action:'home:'+id});
  }
  k.build(street.name+' · the regulars\' front doors',street.parent);
}

// What makes the original squares feel lived in, for the new ones: banded
// paving, twin lanterns, a café terrace you can sit at, raised flower beds,
// bicycles, bins, a fountain, and the rest of the city rising behind the rows.
const band=mat(0x8f8576,'stone',1.6,.52,.1),brass2=mat(0xd9b06a,'satin',1,.3,.8);
const cafeGreen=mat(0x1e514a,'enamel',.94,.331,.27),ceramic=mat(0xf1ecd8,'stone',1.48,.355,.137);
const shrubGreens=[0x3d662b,0x60773b,0x439155,0x405f37,0x7d9347].map(c=>mat(c,'twill',1.2,.8,0));
const blooms=[0xffce64,0xf6ebd9,0xd65759,0xc19cde,0xff8959,0xe2557a].map(c=>mat(c,'',1,.7,.03,.1));
const farWall=[0xcdb79a,0xb9a389,0xd9c9ad,0xa8988a,0xc7a58a].map(c=>mat(c,'',1,.9,0));
const farGlass=light(0xffd9a0,.9),farDark=mat(0x39424c,'',1,.4,.2);
export function liven(e,street,spec){
  const k=e.kit(),rng=random(street.id*977+13);
  // a row of street trees on the far pavement across the road
  if(!spec.noAvenue){
    const t=e.kit();
    for(const z of seq(-40,40,10))t.local(57.6,0,z+2,z,b=>tree(b,random((z+77)*31|0),8.5+((z*7)%3),false,true));
    t.build(street.name+' · avenue trees',street.parent);
  }
  // banded paving: two long bands and cross strips, like Civic Gardens
  for(const x of [29.6,40.2])k.floor(band,x,.003,0,.16,64);
  for(const z of [-30,-20,-12,12,20,30])k.floor(band,37.2,.002,z,17.8,.12);
  // twin lanterns
  const lamps=spec.lamps.map(([x,z])=>{street.blocks.push({x,z,r:.2});return [x,0,z,HALF]});
  twinLanterns(e,street,lamps);
  // raised flower beds
  for(const [x,z,w,d] of spec.beds||[]){
    k.box(band,x,.24,z,w+.3,.48,d+.3);
    k.floor(mat(0x5b4632,'ballast',1.4,.9),x,.49,z,w,d);
    for(let i=0;i<Math.round(w*d*7);i++){
      const px=x+(rng()-.5)*(w-.2),pz=z+(rng()-.5)*(d-.2),r=.13+rng()*.12;
      k.ellipsoid(shrubGreens[i%5],px,.55+r*.6,pz,r,r*.8,r,7);
      if(rng()<.55)k.ellipsoid(blooms[(i*3)%blooms.length],px+(rng()-.5)*.1,.62+r*1.1,pz+(rng()-.5)*.1,.06,.05,.06,6);
    }
    street.blocks.push({x,z,halfX:w/2+.18,halfZ:d/2+.18,low:true});
  }
  // a small fountain
  if(spec.fountain){
    const [x,z]=spec.fountain;
    k.lathe(band,x,0,z,[[0,2.1],[.48,2.1],[.55,1.9],[.48,1.75],[.12,1.75]],32);
    k.lathe(mat(0x2f5560,0,1,.06,.5,0,'glass'),x,0,z,[[.4,1.78],[.41,0]],32);
    k.lathe(band,x,0,z,[[.4,.3],[1.1,.22],[1.2,.75],[1.3,.7],[1.36,.12],[1.5,.18],[1.55,0]],16);
    k.lathe(mat(0xbfd8e0,0,1,.05,.3,0,'glass'),x,1.55,z,[[0,.04],[.5,.16],[.2,.5],[.05,.62]],12);
    street.blocks.push({x,z,r:2.15,low:true});
  }
  k.build(street.name+' · paving, beds and fountain',street.parent);
  // a café terrace: tables, cane chairs (you can sit), parasols
  if(spec.cafe){
    const tables=e.kit(),seats=e.kit(),shade=e.kit(),places=[],tops=[],umbrellas=[];
    for(const [x,z] of spec.cafe){
      tops.push([x,0,z]);umbrellas.push([x,0,z]);street.blocks.push({x,z,r:.42});
      for(const d of sides){
        const tz=z+.75*d,yaw=d>0?Math.PI:0;
        places.push([x,0,tz,yaw]);
        street.seats.push({x,z:street.z+tz,yaw,seat:true,terrace:true});
        street.blocks.push({x,z:tz,halfX:.207,halfZ:.227});
      }
    }
    chair(seats);seats.build(street.name+' · café chairs',street.parent,places);
    parasol(shade);shade.build(street.name+' · parasols',street.parent,umbrellas);
    tables.lathe(cafeGreen,0,0,0,[[.017,.24],[.054,.239],[.076,.19],[.116,.101],[.142,.059],[.598,.046],[.674,.143],[.692,.21]],12);
    tables.rod(brass2,[0,.698,0],[0,.743,0],.423,25);tables.rod(ceramic,[0,.739,0],[0,.758,0],.409,27);
    tables.lathe(white,-.183,.77,.151,[[0,.039],[.065,.057],[.073,.057],[.075,.051],[.023,.042]],12);
    tables.build(street.name+' · café tables',street.parent,tops);
  }
  // bicycles at a stand
  if(spec.bikes){
    const [x,z,yaw]=spec.bikes,b=e.kit(),colours=[0x48957c,0xc84926,0xe1b04b,0x3868a3];
    for(let j=0;j<4;j++){
      const o=(j-1.5)*.78;
      b.tube(steel,[[-.31,0,o],[-.31,.66,o],[-.25,.73,o],[.24,.73,o],[.31,.66,o],[.31,0,o]],.026,16,6);
      if(j!==1)b.local(.09,0,o+.08,0,q=>bicycle(q,mat(colours[j],'enamel',1,.25,.27)),.09);
    }
    const g=b.build(street.name+' · cycle stand',street.parent);g.position.set(x,0,z);g.rotation.y=yaw;
    street.blocks.push({x,z,halfX:Math.abs(Math.sin(yaw))>.5?1.6:.9,halfZ:Math.abs(Math.sin(yaw))>.5?.9:1.6});
  }
  // bins
  const bins=e.kit();
  bins.lathe(cafeGreen,0,0,0,[[0,.26],[.85,.24],[.9,.28],[.95,0]],12);bins.lathe(brass2,0,0,0,[[.6,.245],[.66,.245]],12);
  bins.build(street.name+' · litter bins',street.parent,(spec.bins||[]).map(([x,z])=>{street.blocks.push({x,z,r:.3,low:true});return [x,0,z]}));
  // the rest of the city behind the rows
  const far=e.kit();
  const [a0,a1]=spec.far||[-2.6,2.6];
  for(let i=0;i<34;i++){
    const a=a0+(a1-a0)*i/33,dist=95+rng()*40,cx=36+Math.cos(a)*dist,cz=Math.sin(a)*dist*1.3;
    const w=12+rng()*16,d=10+rng()*10,h=24+rng()*24,yaw=Math.atan2(36-cx,-cz);   // windows face the square
    far.local(cx,0,cz,yaw,b=>{
      b.box(farWall[i%5],0,h/2,0,w,h,d);
      b.box(farDark,0,h+.9,0,w*.95,1.8,d*.95);
      for(let f=1;f<h/3.2-1;f++)for(let j=0;j<Math.floor(w/2.6);j++){
        const x=-w/2+1.3+j*2.6;
        b.box(rng()<.35?farGlass:farDark,x,f*3.2,d/2+.02,1.1,1.6,.04);
      }
    });
  }
  far.build('City blocks · '+street.name,street.parent);
}
