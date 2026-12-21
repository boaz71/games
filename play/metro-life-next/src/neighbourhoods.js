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
import {block} from './facades.js';

// each square its own paving: warm cobbles, harbour setts, gravel-stone, pale flags
const cobbles=mat(0xcdb898,'stone',.95,.86,.03),setts=mat(0x8f8a82,'stone',1.05,.84,.04),kilnStone=mat(0xd3c6a8,'stone',1.15,.86,.03),flags=mat(0xe0d6c2,'stone',1.9,.74,.05);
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
function frame(k,pave=paving){
  // Edges of the square: kerb, a road on the far side and the paving.
  k.floor(pave,(TOP+46.235)/2,0,0,46.235-TOP,65);
  for(const [a,b] of [[-32.5,-19],[-13,13],[19,32.5]])k.floor(pave,(17.89+TOP)/2,0,(a+b)/2,TOP-17.89,b-a);
  k.box(kerb,46.33,-.06,0,.22,.24,65);
  k.floor(asphalt,51.3,-.14,0,9.8,90);
  k.floor(paving,57.6,0,0,3,90);
  k.box(kerb,56.1,-.06,0,.2,.24,90);
  for(const x of seq(48,54.5,2.2))k.floor(white,x,-.13,26,1.1,.3);
  k.floor(concrete,83,-.3,0,54,180);
}
function plantedTree(k,street,x,z,h,seed){
  k.local(x,0,z,0,b=>{
    b.box(kerb,0,.22,0,1.5,.44,1.5);b.shade(0,.01,0,2.3,2.3,.5);
    b.floor(gravel,0,.45,0,1.3,1.3);
    b.local(0,.44,0,seed,t=>tree(t,random(seed*97|0),h,false,true));
  });
  street.blocks.push({x,z,halfX:.8,halfZ:.8,low:true});
}


// The rows round a square, from the building families (facades.js). rows: [[x, z, yaw, start, houses]],
// each house {w, ground, levels, sign, goods, awning, home, ...}; houses run along the row's local +x
// from `start`. back: rows behind the first ones (taller, plainer) so roofs and upper floors of the
// next streets show above. Records where each regular's door ended up (homes.js).
function rowsOf(e,street,style,seed,rows,back=[]){
  const b=block(e,street,style,seed);
  for(const [ox,oz,yaw,start,houses] of rows){
    let x=start;
    for(const h of houses){
      const c=x+h.w/2,X=ox+c*Math.cos(yaw),Z=oz-c*Math.sin(yaw);
      const r=b.house(X,Z,yaw,h);
      if(h.home){const H=HOMES[h.home];Object.assign(H,{door:r.door,front:[r.front[0],r.front[2]],width:r.width,yaw,gh:r.gh})}
      x+=h.w;
    }
  }
  // a third, distant ring: the skyline of the rest of the city (flat windows, no dormers)
  const ring=[[10,72,Math.PI,-70,9],[10,-72,0,-70,9],[-22,0,HALF,-80,10],[104,0,-HALF,-80,10]].filter(r=>!(style==='harbour'&&r[0]>100));
  for(const [ox,oz,yaw,start,n] of ring)back.push([ox,oz,yaw,start,Array.from({length:n},(_,i)=>15+((i*7+seed*3)%5)*1.6),{far:true,levels:5+((seed+ox)%3+3)%3,depth:14}]);
  for(const [ox,oz,yaw,start,widths,extra] of back){
    let x=start;
    // (second rows show only their upper floors over the first: flat windows, as Codex's background blocks)
    for(const w of widths){const c=x+w/2;b.house(ox+c*Math.cos(yaw),oz-c*Math.sin(yaw),yaw,{w,hero:false,ground:'plain',far:true,...extra});x+=w}
  }
  b.finish();
  return b;
}

export function lanternRow(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  frame(k,cobbles);
  // Terraces on three sides and across the road; the west row stands over the stair shafts.
  rowsOf(e,street,'lantern',3,[
    [17.6,0,HALF,-40,[{w:7.2,ground:'door'},{w:6.4},{w:8,ground:'door',levels:3},{w:7,balcony:true},{w:6.6,ground:'door'},{w:7.8,levels:3},{w:7,ground:'door'},{w:6.8},{w:7.6,ground:'door',boxes:true},{w:8.6,levels:3},{w:7}]],
    [58.9,0,-HALF,-45,[{w:7,ground:'door'},{w:6.6},{w:8,ground:'door',levels:3},{w:6.2},{w:8.4,ground:'shop',sign:'libri',goods:'books',awning:0x3a2d4f,room:0x6a4a3a},{w:6.8,ground:'door'},{w:7.4,levels:3},{w:8.6,ground:'shop',sign:'fiori',goods:'flowers',awning:0x4e7a3a,room:0x8a6a45},{w:6.6,ground:'door'},{w:7,balcony:true},{w:7.6,ground:'door'},{w:6.4},{w:7.4,ground:'door'}]],
    [10,33,Math.PI,-36.3,[{w:7.4,ground:'door'},{w:6.2},{w:9.6,ground:'shop',sign:'forno',goods:'bread',awning:0xa8452c,room:0xa8743e,levels:3},{w:6.8,ground:'door',boxes:true},{w:10.3,levels:3}]],
    [10,-33,0,-4,[{w:6.6},{w:7.2,ground:'door'},{w:9.2,ground:'shop',sign:'bolle',goods:'books',awning:0x2b6f8a,room:0x7a8a90},{w:6,ground:'door',home:'brakk',boxes:true,doorBay:1,color:0xd99a8a,levels:3},{w:11.3,ground:'door',levels:3}]]
  ],[
    [5,0,HALF,-48,[9,10,8.6,11,9.4,10,10.2,9.8,10],{levels:5,roof:'tile'}],
    [10,46,Math.PI,-48,[10,9,11,9.6,10.4],{levels:4}],[10,-46,0,-6,[10.6,9,11,9.4,10],{levels:4}],
    [72,0,-HALF,-50,[10,11,9.4,10.6,9,10,10.2,9.8,10],{levels:5}]
  ]);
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
  liven(e,street,{lamps:[[44.6,-26],[44.6,-8],[44.6,8],[44.6,26],[21,27],[21,-27]],beds:[[36,14,3,1.4],[36,-14,3,1.4]],fountain:[37,0],motif:'rose',cafe:[[24.5,28.5],[27.5,28.5],[30.5,28.5]],bikes:[24,-27,0],bins:[[27.4,-8],[45,0],[34,26]]});
  homeFronts(e,street);
  return street;
}

export function kilnHill(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  frame(k,kilnStone);
  // The park: lawns either side of a gravel walk, and a round pond.
  for(const [z0,z1] of [[-31,-9],[9,31]]){
    lawnPatch(k,37.6,(z0+z1)/2,15,z1-z0);
    k.box(kerb,37.6,.04,z0,15.2,.09,.12);k.box(kerb,37.6,.04,z1,15.2,.09,.12);
  }
  k.floor(gravel,37.6,.015,0,15.2,18);
  // a winding gravel path across both lawns
  for(const pts of [[[28,-30],[31.5,-22],[29.5,-15],[33,-9.5]],[[33,9.5],[30,16],[32.5,23],[29.5,30]],[[41.5,-30],[43.4,-21],[40.5,-13],[42,-9.4]]]){
    const c=new CatmullRom(pts),N=24;
    k.grid(gravel,1,N,(u,v)=>{const [x,z,dx,dz]=c.at(v),l=Math.hypot(dx,dz)||1;return {p:[x+(u-.5)*1.5*dz/l,.03,z-(u-.5)*1.5*dx/l],u:u*1.5,v:v*12}});
  }
  const pond=[37.6,0];
  // a pond with natural banks: an irregular shore of stones, reeds and water lilies
  const shore=a=>2.85+.2*Math.sin(3*a+.6)+.12*Math.cos(5*a);
  k.grid(mat(0x6f6a4e,'ballast',1.2,.9,.02),48,1,(u,v)=>{const a=u*TAU,r=shore(a)+v*.35;return {p:[pond[0]+Math.cos(a)*r,.06-v*.05,pond[1]+Math.sin(a)*r],u:a*3,v:v}});
  k.grid(water,48,1,(u,v)=>{const a=u*TAU,r=shore(a)*v;return {p:[pond[0]+Math.cos(a)*r,.07,pond[1]+Math.sin(a)*r],u:a,v:v}});
  const prng=random(907),stoneTone=[0x9a9286,0x857d72,0xb0a796].map(c=>mat(c,'stone',.6,.8,.05));
  for(let i=0;i<34;i++){const a=i/34*TAU+prng()*.1,r=shore(a)+.05;k.ellipsoid(stoneTone[i%3],pond[0]+Math.cos(a)*r,.08,pond[1]+Math.sin(a)*r,.2+prng()*.18,.1+prng()*.08,.16+prng()*.14,7)}
  const reed=mat(0x6a7f3a,'',1,.8,0),cattail=mat(0x5a3a22,'',1,.8,0),pad=mat(0x3f6b2e,'',1,.6,.02),lily=mat(0xf2c6d6,'',1,.6,0,.1);
  for(const a0 of [.4,2.1,3.9,5.2])for(let j=0;j<9;j++){const a=a0+(prng()-.5)*.5,r=shore(a)-.25-prng()*.3,x=pond[0]+Math.cos(a)*r,z=pond[1]+Math.sin(a)*r,h=.8+prng()*.6;
    k.rod(reed,[x,.07,z],[x+(prng()-.5)*.2,.07+h,z+(prng()-.5)*.2],.012,4);if(j%3===0)k.ellipsoid(cattail,x,.07+h*.85,z,.03,.09,.03,5)}
  for(let i=0;i<14;i++){const a=prng()*TAU,r=.8+prng()*1.6,x=pond[0]+Math.cos(a)*r,z=pond[1]+Math.sin(a)*r;k.ellipsoid(pad,x,.085,z,.24,.012,.22,9);if(i%4===0)k.ellipsoid(lily,x+.05,.12,z,.07,.04,.07,6)}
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
    // the kiln's iron hoops, the workshop chimney, wide timber doors
    for(const [y,r] of [[1.5,4.37],[3.4,4.12],[5.4,3.6],[7.3,2.85]])b.lathe(iron,10.6,y,-4,[[0,r+.04],[.12,r+.04]],28);
    b.box(brick,-5.5,9.3,-8.5,1.1,4,1.1);b.box(limestone2,-5.5,11.35,-8.5,1.3,.15,1.3);
    for(const f of sides)b.box(oak,f*.62,1.5,.12,1.2,3,.08);b.box(iron,0,3.05,.14,2.6,.1,.1);
    // pots on shelves and stacked by the door, a cart of clay
    const glazes=[0xb4643f,0x3f6d8a,0xe3d6bd,0x5f8a6a,0xa63c2e,0xd9b46a].map(c=>mat(c,'',1,.45,.05,.05));
    for(const x of [-4.2,4.2]){
      for(const y of [.5,1.1,1.7])b.box(oak,x,y,.55,2.6,.06,.5);
      for(const f of sides)b.rod(oak,[x+f*1.25,0,.55],[x+f*1.25,1.9,.55],.035,5);
      for(const [j,y] of [.53,1.13,1.73].entries())for(let i=0;i<6;i++){const h=.2+((i*3+j)%4)*.06;b.lathe(glazes[(i+j*2)%6],x-1.05+i*.42,y,.55,[[0,.06],[h*.35,.11],[h*.8,.08],[h,.06],[h+.01,0]],10)}
    }
    for(let i=0;i<5;i++)b.lathe(glazes[i%6],2.2+(i%3)*.5,0,1.25+Math.floor(i/3)*.55,[[0,.16],[.25,.26],[.55,.2],[.62,.17],[.63,0]],12);
    b.local(-2.6,0,1.6,.3,q=>{q.box(oak,0,.65,0,1.2,.45,.8);for(const f of sides)q.lathe(oak,f*.66,.4,0,[[0,.4],[.06,.4],[.08,0]],12);q.ellipsoid(mat(0x9a6a4a,'',1,.9,0),0,.92,0,.5,.18,.32,8);q.rod(oak,[0,.6,-.4],[0,.5,-1.5],.03,5)});
  });
  // Cottages on the hill to north and south, and a tea room facing the park.
  rowsOf(e,street,'kiln',4,[
    [10,33,Math.PI,-36.3,[{w:8,ground:'door'},{w:7.2,ground:'door',home:'nyx',levels:2,color:0xe6e0d2},{w:9.4,ground:'shop',sign:'tea',goods:'tea',awning:0x2f4a40,room:0x7a5a3a},{w:7.6,ground:'door'},{w:8.1}]],
    [10,-33,0,-4,[{w:8.4,ground:'door'},{w:7},{w:9,ground:'door',levels:2},{w:7.6,ground:'door'},{w:8.3}]],
    [17.6,0,HALF,-40,[{w:9.4,ground:'door'},{w:8.6},{w:10,ground:'door',levels:2},{w:9},{w:9.8,ground:'door'},{w:8.4},{w:9.2,ground:'door'},{w:7.6},{w:8,ground:'door'}]],
    [58.9,22,-HALF,-10,[{w:7.6,ground:'door'},{w:8,ground:'door'},{w:7.4}]],
    [58.9,-34,-HALF,-11,[{w:7,ground:'door'},{w:8},{w:7,ground:'door'}]]
  ],[
    [5,0,HALF,-48,[10,9.4,11,9,10.6,9.6,10,10.4,9.8],{levels:3}],
    [10,46,Math.PI,-48,[10,9,11,9.6,10.4],{levels:3}],[10,-46,0,-6,[10.6,9,11,9.4,10],{levels:3}],
    [72,0,-HALF,-50,[10,11,9.4,10.6,9,10,10.2,9.8,10],{levels:4}]
  ]);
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
  for(const z of [-10.6,10.6]){t.local(44.1,0,z,z,b=>tree(b,random((z+40)*53|0),9.5,true,true));street.blocks.push({x:44.1,z,r:.35})}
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
// A fishing boat: a curved hull (round bilge, sheer rising to the bow, a pointed stem), a rubbing strake,
// deck, wheelhouse with windows, mast and a boom, a few fenders. It floats at the quay.
function boat(k,x,z,len,yaw,paint){
  k.local(x,-1.15,z,yaw,b=>{
    const W=1.35,D=1.25;
    const half=u=>{const bow=u>.62?1-((u-.62)/.38)**2:1,stern=u<.06?.86+u*2.3:1;return W*Math.max(.02,bow)*stern};
    const sheer=u=>D+.35*Math.max(0,u-.5)**2*4;
    b.grid(paint,20,10,(u,v)=>{const a=(v-.5)*Math.PI,hw=half(u),zz=(u-.42)*len;
      return {p:[Math.sin(a)*hw,sheer(u)-Math.cos(a)*D*(u>.62?1-(u-.62)*.9:1),zz],u:zz,v:v*3}});
    b.grid(mat(0x8f2f24,'enamel',1,.4,.1),20,1,(u,v)=>({p:[(v-.5)*2*half(u)*1.01,.02+v*0,(u-.42)*len],u,v}));
    for(const s of [-1,1])b.tube(mat(0x5a3a22,'oak',1,.6),Array.from({length:12},(_,i)=>{const u=.03+i*.085;return [s*half(u)*1.02,sheer(u)-.12,(u-.42)*len]}),.05,24,5);
    b.grid(deck,1,16,(u,v)=>({p:[(u-.5)*2*half(v*.97)*.94,sheer(v*.97)-.08,(v*.97-.42)*len],u,v}));
    const cz=-.12*len;
    b.box(white,0,sheer(.3)+.6,cz,1.5,1.25,1.9);b.box(paint,0,sheer(.3)+1.27,cz,1.7,.1,2.1);
    for(const s of [-1,1])b.box(windowGlass,s*.76,sheer(.3)+.78,cz,.02,.42,1.4);
    b.box(windowGlass,0,sheer(.3)+.8,cz+.96,1.2,.45,.02);
    b.rod(iron,[0,sheer(.6),.16*len],[0,sheer(.6)+5.4,.16*len],.05,6);
    b.rod(iron,[0,sheer(.6)+1.4,.16*len],[0,sheer(.6)+1.3,-.3*len],.035,5);
    b.rod(iron,[0,sheer(.6)+5.2,.16*len],[0,sheer(.95)+.1,.53*len],.01,4);
    for(const zz of [-.25,.05,.3])b.ellipsoid(mat(0xe8e2d4,'',1,.5,.05),-half(.5)-.12,sheer(.5)-.6,zz*len,.12,.22,.12,8);
    b.box(mat(0xf2b134,'enamel',1,.4,.1),.75,sheer(.4)+.18,.0,.4,.36,.4);
  });
}
export function harbourGate(e,s){
  const street=createExits(e,s);
  for(const z of [-16,16])entrance(e,street,z);
  const k=e.kit();
  k.floor(setts,(TOP+46.235)/2,0,0,46.235-TOP,65);
  for(const [a,b] of [[-32.5,-19],[-13,13],[19,32.5]])k.floor(setts,(17.89+TOP)/2,0,(a+b)/2,TOP-17.89,b-a);
  // The quay: a stone edge at x=46.3, bollards, the water a metre down.
  k.floor(quayStone,49,0,0,5.4,90);
  k.box(quayStone,51.8,-.6,0,.4,1.2,90);
  for(const z of seq(-40,40,8)){k.lathe(black,47.6,0,z,[[0,.16],[.5,.14],[.56,.2],[.62,0]],10)}
  k.floor(sea,120,-1.05,0,136,400);
  boat(k,54.6,-20,9,.04,hull);boat(k,55,-4,7.5,-.03,hullDark);boat(k,54.8,14,10,.02,hull);boat(k,55.2,30,8,0,hullDark);
  // Warehouses turned homes on the west row, and terraces facing the square.
  rowsOf(e,street,'harbour',6,[
    [17.6,0,HALF,-40,[{w:11,ground:'arches',brick:true,levels:4},{w:9.6,ground:'door'},{w:12,ground:'arches',brick:true,levels:4},{w:10.4,ground:'door',balcony:true},{w:11.2,ground:'arches',brick:true,levels:4},{w:12.4,ground:'door'},{w:13.4,ground:'arches',brick:true,levels:4}]],
    [10,33,Math.PI,-36.3,[{w:7.6,ground:'door'},{w:6.4,ground:'door',home:'teo',levels:3,color:0xe8dcc6},{w:12,ground:'shop',sign:'pesce',goods:'fish',awning:0x2a5d7a,room:0x8a9aa0},{w:7,ground:'door'},{w:7.3}]],
    [10,-33,0,-4,[{w:7.2,ground:'door'},{w:8},{w:9.6,ground:'shop',sign:'porto',goods:'coffee',awning:0xb0472c,room:0x9a6b45},{w:7,ground:'door'},{w:8.5,ground:'door'}]]
  ],[
    [5,0,HALF,-48,[11,10,12,10.6,11.4,12,11],{levels:5,brick:true}],
    [10,46,Math.PI,-48,[10,9,11,9.6,10.4],{levels:5}],[10,-46,0,-6,[10.6,9,11,9.4,10],{levels:5}]
  ]);
  // Rope and a mast lamp along the quay.
  k.build('Harbour Gate · quay, warehouses and fish market',street.parent);
  for(const [x,z,yaw] of [[44.6,-12,-HALF],[44.6,12,-HALF],[36,-22,0]])bench(e,street,x,z,yaw,4,'old');
  harbourDetail(e,street);
  const t=e.kit();
  for(const [x,z,h,seed] of [[33,-14,7.4,41],[33,14,7.8,43],[40,0,8.2,45]])plantedTree(t,street,x,z,h,seed);
  t.build('Harbour Gate · trees in planters',street.parent);
  street.blocks.push({x:47.6,z:0,halfX:.2,halfZ:45,low:true});
  liven(e,street,{lamps:[[44.2,-28],[44.2,-8],[44.2,8],[44.2,28]],beds:[[24,-4,1.4,3],[24,6,1.4,3]],cafe:[[23,-28.5],[26,-28.5],[29,-28.5]],bikes:[40,27,HALF],bins:[[30,-9],[42,20]],far:[1.1,5.2],noAvenue:true,motif:'rails'});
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
  frame(k,flags);
  lawnPatch(k,37.6,-22,15,16);lawnPatch(k,37.6,22,15,16);
  civicLibrary2(e,street,k);
  observatory(e,street,k);
  parterres(e,street,k);
  rowsOf(e,street,'observatory',7,[
    [10,33,Math.PI,-36.3,[{w:8,ground:'door'},{w:8.4,ground:'shop',sign:'libri2',goods:'charts',awning:0x5a3a2a,room:0x6a4a3a},{w:7.6,ground:'door'},{w:8.8,ground:'door'},{w:7.5}]],
    [10,-33,0,-4,[{w:7.8,ground:'door'},{w:8.6},{w:8,ground:'door',home:'vesper',balcony:true,levels:3},{w:7.6,ground:'door'},{w:8.3}]],
    [58.9,-45,-HALF,0,[{w:7.4,ground:'door'},{w:8},{w:7.6,ground:'door'}]],
    [58.9,22,-HALF,-10,[{w:7.6,ground:'door'},{w:8},{w:7.4,ground:'door'}]]
  ],[
    [10,46,Math.PI,-48,[10,9,11,9.6,10.4],{levels:5}],[10,-46,0,-6,[10.6,9,11,9.4,10],{levels:5}],
    [76,0,-HALF,-50,[10,11,9.4,10.6,9,10,10.2,9.8,10],{levels:5}],[2,0,HALF,-48,[11,10,12,10.6,11.4,12,11],{levels:6}]
  ]);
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
  liven(e,street,{lamps:[[44.6,-26],[44.6,-8],[44.6,8],[44.6,26],[22,-27],[22,27]],beds:[[30,-10,3,1.4],[30,10,3,1.4]],cafe:[[32,28.5],[35,28.5]],bikes:[24,27,0],bins:[[40,-6],[28,6]],motif:'meridian',centre:[36,0]});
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
      // (the window boxes come with the house: facades.js)
    }else if(h.feature==='telescope'){
      k.local(h.front[0],0,fz+out*.62,h.yaw,b=>{
        const y=(h.gh??3.9)+1.55;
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
const band=mat(0x9a8e7e,'stone',1.6,.7,.06),brass2=mat(0xd9b06a,'satin',1,.3,.8);
const cafeGreen=mat(0x1e514a,'enamel',.94,.331,.27),ceramic=mat(0xf1ecd8,'stone',1.48,.355,.137);
const shrubGreens=[0x3d662b,0x60773b,0x439155,0x405f37,0x7d9347].map(c=>mat(c,'twill',1.2,.8,0));
const blooms=[0xffce64,0xf6ebd9,0xd65759,0xc19cde,0xff8959,0xe2557a].map(c=>mat(c,'',1,.7,.03,.1));
const farWall=[0xcdb79a,0xb9a389,0xd9c9ad,0xa8988a,0xc7a58a].map(c=>mat(c,'',1,.9,0));
const farGlass=light(0xffd9a0,.9),farDark=mat(0x5a5550,'',1,.5,.1);
export function liven(e,street,spec){
  const k=e.kit(),rng=random(street.id*977+13);
  // a row of street trees on the far pavement across the road
  if(!spec.noAvenue){
    const t=e.kit();
    for(const z of seq(-40,40,10))t.local(57.6,0,z+2,z,b=>tree(b,random((z+77)*31|0),8.5+((z*7)%3),false,true));
    t.build(street.name+' · avenue trees',street.parent);
  }
  // banded paving, like Civic Gardens: granite strips every few metres make panels
  for(const x of [28.6,35.8,43,45.9])k.floor(band,x,.003,0,.16,64);
  for(let z=-28;z<=28;z+=8)k.floor(band,37.2,.002,z,17.8,.12);
  const motif=spec.motif;
  if(motif==='rose'&&spec.fountain){
    // a compass rose of light and dark stone round the fountain
    const [fx,fz]=spec.fountain,lightStone=mat(0xe6dcc6,'stone',1,.8,.04),darkStone=mat(0x6f665d,'stone',1,.8,.05);
    for(let i=0;i<16;i++){const a=i*TAU/16,r=i%2?4.2:5.6,m=i%4===0?darkStone:lightStone;
      k.quad(m,[fx+Math.cos(a-.2)*2.3,.004,fz+Math.sin(a-.2)*2.3],[fx+Math.cos(a)*r,.004,fz+Math.sin(a)*r],[fx+Math.cos(a+.2)*2.3,.004,fz+Math.sin(a+.2)*2.3],[fx+Math.cos(a+.2)*2.3,.004,fz+Math.sin(a+.2)*2.3])}
    k.lathe(darkStone,fx,.002,fz,[[0,6.2],[.003,6]],48);
  }else if(motif==='meridian'&&spec.centre){
    const [cx,cz]=spec.centre,brassLine=mat(0xd9b06a,'satin',1,.3,.8);
    for(let i=0;i<12;i++){const a=i*TAU/12;k.local(cx+Math.cos(a)*5,0,cz+Math.sin(a)*5,-a,b=>b.floor(brassLine,0,.005,0,7,.05))}
    for(const r of [3,7.5])k.lathe(mat(0x8f8576,'stone',1,.7,.05),cx,.003,cz,[[0,r+.12],[.002,r]],48);
  }else if(motif==='rails'){
    // the old dock railway: two pairs of rails across the square to the quay
    for(const z of [-9.5,10.5])for(const f of [-.72,.72]){k.box(steel,37,.012,z+f,18,.03,.07);k.box(iron,37,.004,z+f,18,.01,.16)}
  }
  // twin lanterns
  const lamps=spec.lamps.map(([x,z])=>{street.blocks.push({x,z,r:.2});return [x,0,z,HALF]});
  twinLanterns(e,street,lamps);
  // raised flower beds
  for(const [x,z,w,d] of spec.beds||[]){
    k.box(band,x,.24,z,w+.3,.48,d+.3);k.shade(x,.01,z,w+1.1,d+1.1,.5);
    k.floor(mat(0x5b4632,'ballast',1.4,.9),x,.49,z,w,d);
    // leaf cards with the leaf texture, as Codex's beds in Civic Gardens (no balls), and a few flowers
    const leafRect=e.art.get('leafMass').rect,greens=[0x3d662b,0x60773b,0x439155,0x405f37,0x7d9347].map(c=>({...mat(c,25,1,.816),rect:leafRect}));
    for(let j=0;j<Math.round(w*d*40);j++){
      const ax=rng()-.5,az=rng()-.5,mid=1-.91*(ax*ax+az*az),h=.55*(.45+.45*rng())*mid,span=.32+.22*rng();
      k.local(x+ax*(w-.15),.49+h*.64,z+az*(d-.15),rng()*TAU,q=>q.quad(greens[Math.floor(rng()*5)],[-span*.5,h*.76,0],[span*.5,h*.76,0],[span*.5,-h*.94,.07],[-span*.5,-h*.94,.07],undefined,[.94,1,.46,.37]),(rng()-.5)*1.2,(rng()-.5)*1.3);
    }
    for(let j=0;j<Math.round(w*d*5);j++)k.ellipsoid(blooms[(j*3)%blooms.length],x+(rng()-.5)*(w-.3),.82+rng()*.22,z+(rng()-.5)*(d-.3),.055,.045,.055,6);
    street.blocks.push({x,z,halfX:w/2+.18,halfZ:d/2+.18,low:true});
  }
  // a small fountain
  if(spec.fountain&&spec.motif==='rose'){
    // Lantern Row's own fountain: an octagonal basin, a column with three bowls,
    // and on top a wrought-iron lantern that is lit
    const [x,z]=spec.fountain,iron2=mat(0x2a2e2c,'enamel',.7,.4,.5);
    k.lathe(band,x,0,z,[[0,2.15],[.5,2.15],[.58,2.0],[.52,1.8],[.12,1.8]],8);
    k.lathe(mat(0x2f5560,0,1,.06,.5,0,'glass'),x,0,z,[[.42,1.82],[.43,0]],8);
    k.lathe(band,x,0,z,[[.42,.42],[1.0,.3],[1.05,.95],[1.18,.95],[1.22,.2],[2.0,.18],[2.05,.6],[2.15,.6],[2.2,.14],[2.9,.12],[2.95,.32],[3.05,.12]],16);
    for(const [y,r] of [[1.12,.92],[2.12,.58],[3.0,.3]])k.lathe(mat(0xbfd8e0,0,1,.05,.3,0,'glass'),x,y,z,[[0,r],[.04,r*.94],[.06,0]],16);
    for(let i=0;i<8;i++){const a=i*TAU/8;k.rod(mat(0xbfd8e0,0,1,.05,.3,0,'glass'),[x+Math.cos(a)*.9,1.15,z+Math.sin(a)*.9],[x+Math.cos(a)*1.55,.45,z+Math.sin(a)*1.55],.02,4)}
    k.rod(iron2,[x,3.05,z],[x,3.5,z],.05,6);
    for(let i=0;i<4;i++){const a=i*HALF+.4;k.rod(iron2,[x+Math.cos(a)*.22,3.5,z+Math.sin(a)*.22],[x+Math.cos(a)*.22,4.15,z+Math.sin(a)*.22],.02,4)}
    k.box(lantern,x,3.82,z,.32,.55,.32);k.lathe(iron2,x,4.15,z,[[0,.3],[.25,.05],[.35,0]],8);
    street.blocks.push({x,z,r:2.2,low:true});
  }else if(spec.fountain){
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

}

// Harbour Gate, round 2: the working harbour. A covered fish market with its
// stalls, the quay's coping, steps down to the water, ladders, ropes from the
// bollards to the boats, crates, nets and buoys; more boats; a breakwater with a
// lighthouse, a crane on the pier and the far shore with its town, so the sea
// does not end in nothing.
const castIron=mat(0x2f4a44,'enamel',.72,.32,.5),zincRoof=mat(0x7d8a8a,'satin',1.4,.4,.6),ice=mat(0xe8f2f4,'',1,.2,.1);
const rope=mat(0xc9b48a,'twill',.4,.8),net=mat(0x2c4a3e,'twill',.25,.85),buoyRed=mat(0xd9532c,'enamel',1,.35,.1);
const crateWood=mat(0x9a7448,'oak',.8,.6,.03),whiteTower=mat(0xf1ece2,'cement',2,.6),redBand=mat(0xb23a2a,'enamel',1,.4,.1);
const fishSilver=mat(0xb9c4cc,'satin',1,.3,.6),fishPink=mat(0xd9907a,'',1,.5,.05);
function harbourDetail(e,street){
  const k=e.kit(),rng=random(4111);
  // the sea: a band of gentle waves by the quay, flat beyond
  const wave=mat(0x35606a,0,1,.04,.55,0,'glass');
  k.grid(wave,60,40,(u,v)=>{const x=52+u*60,z=-60+v*120;return {p:[x,-1.0+.05*Math.sin(x*.9+z*.35)+.035*Math.sin(z*1.3-x*.4),z],u:x*.3,v:z*.3}});
  // quay coping, mooring rings, steps down to the water, ladders
  for(let z=-44;z<44;z+=1.25)k.box(granite2,51.45,.07,z,.6,.16,1.2);
  for(const z of [-30,-14,2,18,34])k.lathe(iron,51.82,-.25,z,[[0,.11],[.02,.13],[.04,0]],10);
  for(let i=0;i<7;i++)k.box(granite2,52.3+i*.34,-.08-i*.15,-5.2,.36,.16,2.2);
  k.box(granite2,53.5,-.55,-6.4,2.6,1.1,.3);
  for(const z of [12,-26])for(const f of [-.22,.22]){k.rod(iron,[51.95,.5,z+f],[51.95,-1.4,z+f],.025,6);for(let y=.3;y>-1.4;y-=.3)k.rod(iron,[51.95,y,z-.22],[51.95,y,z+.22],.018,5)}
  // ropes from the bollards to the boats
  for(const [z,bz] of [[-24,-20],[-8,-4],[8,14],[32,30]]){
    const a=[47.6,.55,z],b=[54.6,.45,bz],pts=[];
    for(let i=0;i<=10;i++){const t=i/10;pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*.45,a[2]+(b[2]-a[2])*t])}
    k.tube(rope,pts,.025,14,4);
  }
  // crates and a net rack with buoys, by the quay
  const crates=e.kit();
  crates.box(crateWood,0,.3,0,.8,.6,.6);for(const y of [.12,.48])crates.box(mat(0x7a5a38,'oak',.8,.6),0,y,0,.82,.06,.62);
  const spots=[[45.2,16.4,0],[45.2,17.3,.1],[45.25,16.8,.05,.6],[45.2,19.2,-.08],[45.1,-30.5,.3],[44.4,-30.6,0]];
  crates.build('Harbour · crates',street.parent,spots.map(([x,z,y,h])=>[x,h||0,z,y]));
  street.blocks.push({x:45.2,z:17.8,halfX:.5,halfZ:1.9},{x:44.75,z:-30.55,halfX:.85,halfZ:.4});
  k.local(45.3,0,-18,0,b=>{
    for(const z of [-1.6,1.6]){b.rod(crateWood,[0,0,z],[0,2.4,z],.05,6)}
    b.rod(crateWood,[0,2.4,-1.7],[0,2.4,1.7],.04,6);
    b.grid(net,10,8,(u,v)=>({p:[.05*Math.sin(u*9)+.1*v,2.38-v*1.9-Math.sin(u*Math.PI)*.25,-1.6+u*3.2],u:u*3.2,v:v*1.9}));
    for(const z of [-1.1,-.3,.6])b.ellipsoid(buoyRed,.15,1.2+((z*10)%3)*.1,z,.18,.22,.18,10);
  });
  street.blocks.push({x:45.3,z:-18,halfX:.35,halfZ:1.75});
  // the fish market: cast-iron columns, a zinc roof, three stalls under it
  const m=e.kit(),[mx,mz]=[36.5,21.5];
  for(const x of [-3,3])for(const z of [-3.6,3.6]){
    m.lathe(castIron,mx+x,0,mz+z,[[0,.2],[.3,.16],[.4,.11],[3.5,.09],[3.7,.18],[3.85,.2]],10);street.blocks.push({x:mx+x,z:mz+z,r:.22});
  }
  for(const z of [-3.6,3.6])m.box(castIron,mx,3.9,mz+z,6.4,.22,.18);
  for(const x of [-3,3])m.box(castIron,mx+x,3.9,mz,.18,.22,7.4);
  for(const f of sides){
    m.quad(zincRoof,[mx-3.6,3.95,mz+f*4.2],[mx+3.6,3.95,mz+f*4.2],[mx+3.6,5.4,mz],[mx-3.6,5.4,mz]);
    m.quad(zincRoof,[mx+3.6,5.4,mz],[mx-3.6,5.4,mz],[mx-3.6,3.95,mz+f*4.2],[mx+3.6,3.95,mz+f*4.2]);
    for(let i=0;i<7;i++){const x=mx-3+i;m.tube(castIron,[[x,3.95,mz+f*4.1],[x,4.6,mz+f*2.4],[x,5.32,mz]],.03,8,4)}
  }
  m.box(castIron,mx,5.45,mz,7.3,.12,.3);
  m.box(black,mx,4.35,mz-4.15,3.4,.55,.06);m.face(e.art.get('pesce'),mx,4.35,mz-4.12,3.2,.5);
  for(const [i,x] of [-2.1,0,2.1].entries()){
    const sx=mx+x,sz=mz-.6;
    m.box(crateWood,sx,.45,sz,1.7,.9,1.1);
    m.box(ice,sx,.95,sz,1.6,.1,1.0);
    for(let j=0;j<9;j++)m.ellipsoid(j%4===3?fishPink:fishSilver,sx-.65+(j%5)*.32,1.04,sz-.3+Math.floor(j/5)*.45+(rng()-.5)*.1,.07,.04,.19,7);
    m.box(white,sx,1.6,sz+.7,1.7,.03,.03);
    m.box(iron,sx+.6,1.15,sz+.35,.22,.04,.22);m.rod(iron,[sx+.6,1.0,sz+.35],[sx+.6,1.15,sz+.35],.02,5);
    street.blocks.push({x:sx,z:sz,halfX:.9,halfZ:.6,low:true});
    if(i!==1)for(let c=0;c<2;c++)m.box(crateWood,sx-.5+c*1.0,.22,sz+1.5,.6,.44,.45);
  }
  street.blocks.push({x:mx,z:mz+.9,halfX:2.9,halfZ:.3,low:true});
  // an anchor on a stone plinth in the middle of the square, and the boat-trip kiosk on the quay
  m.box(granite2,35.4,.45,0,2,.9,2);m.box(granite2,35.4,.95,0,1.6,.12,1.6);
  m.rod(iron,[35.4,1,0],[35.4,3.4,0],.09,8);m.rod(iron,[35.4,3.2,-.6],[35.4,3.2,.6],.06,6);
  m.tube(iron,[[35.4,1.05,-1.0],[35.4,1.4,-.8],[35.4,1.15,-.2],[35.4,1.0,0],[35.4,1.15,.2],[35.4,1.4,.8],[35.4,1.05,1.0]],.07,16,6);
  m.lathe(iron,35.4,3.45,0,[[0,.18],[.06,.2],[.12,0]],10);
  street.blocks.push({x:35.4,z:0,halfX:1.05,halfZ:1.05,low:true});
  m.box(mat(0x23404f,'enamel',.8,.35,.2),44.7,1.3,-3,1.4,2.6,2.2);m.box(white,44.7,2.7,-3,1.7,.2,2.5);
  m.box(darkGlass2,44,1.5,-3,.04,1,1.6);m.box(black,43.98,2.25,-3,.04,.36,1.9);m.local(43.95,2.25,-3,-HALF,q=>q.face(e.art.get('porto'),0,0,0,1.8,.34));
  street.blocks.push({x:44.7,z:-3,halfX:.8,halfZ:1.2})
  m.build('Harbour Gate · fish market',street.parent);
  // more boats: a sailing boat with its sail furled, and two rowing boats by the steps
  k.local(55.8,-1.15,-36,.05,b=>{
    b.box(white,0,.5,0,2.0,1.0,7.0);for(const s of sides)b.quad(white,[s*1,1,3.5],[0,1,5],[0,0,4.6],[s*1,0,3.5]);
    b.box(crateWood,0,1.04,0,1.8,.06,6.6);
    b.rod(steel,[0,1,1.2],[0,9.5,1.2],.07,6);b.rod(steel,[0,2.6,1.2],[0,2.6,-2.6],.05,6);
    b.tube(mat(0xf4efe2,'twill',.5,.7),[[0,2.65,1.1],[0,2.75,-.6],[0,2.7,-2.5]],.18,10,8);
    b.rod(steel,[0,9.4,1.2],[0,1.1,4.6],.012,4);b.rod(steel,[0,9.4,1.2],[0,1.1,-3.3],.012,4);
  });
  for(const [z,c] of [[-3.2,0x2f6b8a],[-1.6,0xb23a2a]])k.local(53.6,-1.08,z,HALF+.1,b=>{
    b.box(mat(c,'enamel',1,.4,.1),0,.2,0,.95,.4,2.8);b.box(crateWood,0,.36,0,.8,.05,2.6);
    for(const zz of [-.6,.5])b.box(crateWood,0,.42,zz,.82,.04,.24);
  });
  // the breakwater and its lighthouse; a crane on the pier; the far shore
  k.box(granite2,105,-.6,-62,110,1.2,5);
  for(let x=52;x<160;x+=3.4)k.box(granite2,x,-.9+((x*13)%7)*.03,-59.2+((x*7)%5)*.2,2.4,1.3,1.6);
  k.lathe(whiteTower,158,0,-62,[[0,3],[1,2.8],[14,1.9],[14.4,2.4],[14.8,2.4]],20);
  for(const y of [3.5,8,12.2])k.lathe(redBand,158,y,-62,[[0,2.78-y*.064],[1.4,2.7-y*.064]],20);
  k.lathe(darkGlass2,158,14.8,-62,[[0,1.6],[2.2,1.6],[2.3,1.2]],16);
  k.lathe(redBand,158,17.1,-62,[[0,1.8],[1.4,.4],[1.6,0]],16);
  k.ellipsoid(light(0xfff2c8,4),158,15.9,-62,.7,.7,.7,10);
  k.box(granite2,75,-.3,48,40,1.6,10);
  k.local(80,1,48,.6,b=>{
    for(const s of sides)for(const t of sides)b.rod(castIron,[s*1.6,0,t*1.6],[s*.9,14,t*.9],.12,6);
    for(let y=2;y<14;y+=2.4)for(const s of sides){b.rod(castIron,[s*1.5,y,-1.4],[s*1.5,y,1.4],.06,5);b.rod(castIron,[-1.4,y,s*1.5],[1.4,y,s*1.5],.06,5)}
    b.box(mat(0xd9a43a,'enamel',1,.4,.2),0,14.6,0,2.6,2.2,3);
    b.rod(castIron,[0,15.2,0],[18,22,0],.25,6);b.rod(castIron,[0,15.2,0],[-6,15.8,0],.3,6);b.box(granite2,-6.4,15.4,0,2,1.6,2);
    b.rod(steel,[17.6,21.8,0],[17.6,8,0],.03,4);b.box(crateWood,17.6,7.4,0,1.4,1.2,1.4);
  });
  k.build('Harbour Gate · quay, ropes, boats, breakwater and lighthouse',street.parent);
  // the far shore: a low hill and a town along the water
  const far=e.kit();
  far.ellipsoid(mat(0x8a9070,'',1,.95,0),330,-20,0,40,34,260,18);
  for(let z=-200,i=0;z<200;z+=11,i++){
    const h=6+((z*17)%9+9)%9,w=9+((z*7)%4+4)%4;
    far.box([farWall[0],farWall[2],farWall[4]][i%3],290,h/2,z,9,h,w);
    far.box(terracotta2,290,h+1,z,9.4,2,w+.2);
  }
  far.lathe(whiteTower,288,0,40,[[0,2.4],[26,1.6],[27,0]],10);
  far.build('Harbour Gate · the far shore',street.parent);
}
const granite2=mat(0x9a8f84,'stone',1.6,.6,.08),darkGlass2=mat(0x3a4651,0,1,.12,.4,0,'glass'),terracotta2=mat(0xa65a3c,'',1,.8,.05);

// Observatory Hill, round 2: the library's front (rusticated base, tall windows
// under pediments between pilasters, a portico of eight columns on a podium,
// dentils and an attic balustrade), the observatory (on a terrace, a portico, a
// drum with pilasters, a ribbed dome with its slit and the telescope looking out)
// and the classical gardens (box hedges, an armillary sphere, a statue).
const lawn=mat(0x5d7d3c,'twill',2.2,.92,0),hedge=mat(0x3b5a2c,'twill',.8,.9,0);
function civicLibrary2(e,street,k){
  k.local(17.6,0,0,HALF,b=>{
    b.box(marble,0,7.5,-6,64,15,12);
    for(let y=.4;y<4;y+=.5)b.box(granite2,0,y,.03,64,.44,.1);
    b.box(marble,0,4.15,.15,64,.3,.36);
    for(let x=-30;x<=30;x+=4.4){
      if(Math.abs(x)<12.6)continue;
      b.box(marble,x-2.2,9,.12,.7,9.2,.26);
      b.box(limestone2,x,8.4,.1,2.3,5.6,.14);b.box(windowGlass,x,8.4,.17,1.8,5.0,.02);b.box(warm,x,8.4,.16,1.6,4.8,.02);
      for(const yy of [7.1,9.6])b.box(marble,x,yy,.2,1.8,.06,.05);b.box(marble,x,8.4,.2,.06,5,.05);
      b.box(marble,x,5.45,.28,2.6,.16,.36);
      b.quad(marble,[x-1.5,11.4,.32],[x+1.5,11.4,.32],[x,12.2,.32],[x,12.2,.32]);b.box(marble,x,11.33,.25,3.1,.14,.3);
    }
    // portico on its podium (between the stair exits)
    b.box(marble,0,.6,1.7,24,1.2,3.4);
    for(let i=0;i<3;i++)b.box(granite2,0,.2+i*.2-.6,3.5+i*.35-.0,22-i*.6,.2,.4);
    for(let i=0;i<8;i++){const x=-10.5+i*3;b.lathe(marble,x,1.2,2.6,[[0,.6],[.35,.52],[.5,.46],[9.6,.4],[9.9,.56],[10.3,.62],[10.4,.62]],16)}
    b.box(marble,0,12.1,2.2,24.4,.8,2.4);b.box(limestone2,0,11.55,3.36,24.4,.3,.12);
    b.box(black,0,11.95,3.4,9,.7,.05);b.face(e.art.get('library'),0,11.95,3.43,8.6,.66);
    b.quad(marble,[-12.4,12.5,3.3],[12.4,12.5,3.3],[0,15.6,3.3],[0,15.6,3.3]);
    b.quad(marble,[0,15.6,1.1],[12.4,12.5,1.1],[12.4,12.5,3.4],[0,15.6,3.4]);b.quad(marble,[-12.4,12.5,1.1],[0,15.6,1.1],[0,15.6,3.4],[-12.4,12.5,3.4]);
    b.ellipsoid(limestone2,0,13.4,3.35,1.1,.55,.1,12);
    b.box(oak,0,3.6,.07,3.2,4.8,.06);for(const f of sides)b.box(marble,f*1.9,3.6,.2,.4,5,.3);
    // dentils and the attic balustrade
    for(let x=-31.8;x<=31.8;x+=.42)b.box(limestone2,x,14.75,.2,.2,.18,.22);
    b.box(marble,0,15.1,.15,64.4,.4,.6);
    for(let x=-31.6;x<=31.6;x+=.36)b.lathe(marble,x,15.3,.05,[[0,.08],[.12,.11],[.3,.06],[.5,.1],[.6,.08]],6);
    b.box(marble,0,15.95,.05,64,.14,.3);
  });
  street.blocks.push({x:19.9,z:0,halfX:2.3,halfZ:11.6,low:true});
}
function observatory(e,street,k){
  k.local(62,0,0,-HALF,b=>{
    b.box(granite2,0,.75,-8,26,1.5,18);
    for(let i=0;i<4;i++)b.box(granite2,0,.19+i*.37-.0,1.5+i*.35,9-i*.5,.38,.4);
    b.box(marble,0,6,-8,22,9,16);
    for(const x of [-10.6,-5.3,5.3,10.6])b.box(marble,x,6,.12,.7,9,.26);
    for(const x of [-8,-2.7,2.7,8]){
      b.box(limestone2,x,5.6,.1,2,4.4,.12);b.box(windowGlass,x,5.4,.17,1.5,3.6,.02);b.box(warm,x,5.4,.16,1.3,3.4,.02);
      b.lathe(limestone2,x,7.2,.13,[[0,.78],[.05,.8],[.1,0]],12);
    }
    b.box(marble,0,10.6,.2,22.6,.4,.6);b.box(limestone2,0,10.95,.25,22.8,.3,.7);
    // portico
    for(const x of [-3.6,-1.2,1.2,3.6])b.lathe(marble,x,1.5,1.8,[[0,.42],[.3,.36],[6.8,.3],[7.1,.42],[7.3,.46]],14);
    b.box(marble,0,9.15,1.4,8.6,.7,2.2);b.quad(marble,[-4.3,9.5,2.5],[4.3,9.5,2.5],[0,11.4,2.5],[0,11.4,2.5]);
    b.box(oak,0,3.4,.08,2.4,3.8,.06);
    b.box(black,0,8.3,2.52,7.6,.66,.04);b.face(e.art.get('observatory'),0,8.3,2.55,7.4,.62);
    // the drum, its pilasters and the ribbed dome with the slit
    const cz=-8;
    b.lathe(marble,0,11.1,cz,[[0,6.5],[.3,6.4],[2.6,6.3],[2.9,6.6],[3.2,6.2]],40);
    for(let i=0;i<20;i++){const a=i*TAU/20;b.local(Math.sin(a)*6.42,12.4,cz+Math.cos(a)*6.42,a,q=>{q.box(marble,0,0,0,.5,2.4,.16);if(i%2)q.box(darkGlass2,0,.1,.06,.36,1.3,.02)})}
    const prof=[[0,6.1],[1.4,5.85],[2.8,5.1],[3.9,4],[4.7,2.6],[5.2,1.2],[5.35,.3]];
    b.lathe(dome,0,14.3,cz,prof,40);
    for(let i=0;i<16;i++){const a=i*TAU/16;b.tube(brass2,prof.map(([y,r])=>[Math.sin(a)*(r+.04),14.3+y,cz+Math.cos(a)*(r+.04)]),.06,14,4)}
    b.local(0,14.3,cz,0,q=>{for(const [y0,y1,r0,r1] of [[0,1.4,6.15,5.9],[1.4,2.8,5.9,5.15],[2.8,3.9,5.15,4.05],[3.9,4.7,4.05,2.65],[4.7,5.3,2.65,1.2]])q.quad(darkGlass2,[-.55,y0,r0+.02],[.55,y0,r0+.02],[.55,y1,r1+.02],[-.55,y1,r1+.02])});
    b.rod(mat(0xe8e2d4,'satin',1,.3,.5),[0,15.8,cz+3],[0,19.6,cz+6.6],.32,12);
    b.lathe(limestone2,0,19.6,cz,[[0,.7],[.9,.6],[1.1,.8],[1.25,0]],12);
    b.rod(iron,[0,20.8,cz],[0,22.4,cz],.04,6);b.box(iron,.5,22.2,cz,1,.04,.04);
  });
}
function parterres(e,street,k){
  for(const f of sides){
    const z0=f*16,z1=f*28,zc=f*22,x0=34.8,x1=40.2,h=.5;
    for(const z of [z0,z1]){k.box(hedge,(x0+x1)/2,h/2,z,x1-x0,h,.45);street.blocks.push({x:(x0+x1)/2,z,halfX:(x1-x0)/2,halfZ:.23,low:true})}
    for(const x of [x0,x1])for(const [a,b] of [[z0,zc-f*1.6],[zc+f*1.6,z1]]){const zz=(a+b)/2,len=Math.abs(b-a);k.box(hedge,x,h/2,zz,.45,h,len);street.blocks.push({x,z:zz,halfX:.23,halfZ:len/2,low:true})}
    for(const [a,b] of [[[x0+.4,z0+f*.4],[36.6,zc-f*1.4]],[[x1-.4,z0+f*.4],[38.6,zc-f*1.4]],[[x0+.4,z1-f*.4],[36.6,zc+f*1.4]],[[x1-.4,z1-f*.4],[38.6,zc+f*1.4]]]){
      const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,len=Math.hypot(b[0]-a[0],b[1]-a[1]),yaw=Math.atan2(b[0]-a[0],b[1]-a[1]);
      k.local(mx,0,mz,yaw,q=>q.box(hedge,0,.2,0,.3,.4,len));
    }
    k.lathe(limestone2,37.5,0,zc,[[0,.7],[.5,.6],[.6,.42],[1.3,.38],[1.4,.55],[1.5,0]],12);
    if(f>0){
      for(const [rx,rz] of [[0,0],[HALF,0],[.5,.9]])k.local(37.5,2.6,zc,rx,q=>q.tube(brass2,Array.from({length:25},(_,i)=>[Math.cos(i*TAU/24)*.95,Math.sin(i*TAU/24)*.95,0]),.04,24,5,true),rz);
      k.rod(brass2,[37.5,1.5,zc],[37.5,3.7,zc],.03,5);k.ellipsoid(brass2,37.5,2.6,zc,.14,.14,.14,8);
    }else{
      k.lathe(marble,37.5,1.5,zc,[[0,.42],[.6,.36],[1.4,.26],[1.7,.2],[1.85,.12],[1.95,0]],12);
      k.ellipsoid(marble,37.5,3.62,zc,.13,.16,.13,8);
      k.rod(marble,[37.55,3.0,zc],[37.9,3.9,zc],.05,5);k.ellipsoid(brass2,37.95,4.05,zc,.2,.2,.2,10);
    }
    street.blocks.push({x:37.5,z:zc,r:.8,low:true});
  }
}
const limestone2=mat(0xdac6a9,'cement',2.74,.637),brass2b=0;

// A smooth curve through points (Catmull-Rom), sampled with its direction.
class CatmullRom{
  constructor(p){this.p=p}
  at(t){
    const p=this.p,n=p.length-1,s=Math.min(n-1e-6,t*n),i=Math.floor(s),u=s-i;
    const P=j=>p[Math.max(0,Math.min(n,j))],a=P(i-1),b=P(i),c=P(i+1),d=P(i+2);
    const f=(k)=>.5*((2*b[k])+(-a[k]+c[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(-a[k]+3*b[k]-3*c[k]+d[k])*u*u*u);
    const g=(k)=>.5*((-a[k]+c[k])+2*(2*a[k]-5*b[k]+4*c[k]-d[k])*u+3*(-a[k]+3*b[k]-3*c[k]+d[k])*u*u);
    return [f(0),f(1),g(0),g(1)];
  }
}

// Lawns, round 3: mown stripes in two greens with a darker, longer edge (a flat
// saturated green reads as a carpet).
const mownA=mat(0x6c8646,'twill',2.4,.95,0),mownB=mat(0x5e7a3e,'twill',2.4,.95,0),verge=mat(0x4d6633,'twill',1.6,.95,0);
function lawnPatch(k,x,z,w,d){
  k.floor(verge,x,.018,z,w,d);
  const n=Math.max(3,Math.round((w-.8)/1.6));
  for(let i=0;i<n;i++)k.floor(i%2?mownA:mownB,x-(w-.8)/2+(i+.5)*(w-.8)/n,.022,z,(w-.8)/n,d-.8);
}
