// Building families for the new neighbourhoods, built on Codex's terraces in
// arcades.js: the same recessed window modules and wrought balconies (instanced,
// one draw for all of them), the same limestone bands, quoins and bronze
// downpipes, the same shop-front method (a real room behind the glass). What
// each family adds: its own palette, ground floors (shops with their goods,
// entrances with steps and fanlights, warehouse arches), pitched tile or slate
// roofs or a mansard, dormers, chimneys, window boxes.
//
//   const b=block(e,street,'lantern',seed);
//   b.house(X,Z,yaw,{w:7,levels:3,ground:'door'});   // front at local z=0, facing local +z
//   b.finish();
import {mat,black,iron,brass,steel,white,glass,light} from './materials.js';
import {random,sides,HALF,TAU} from './math.js';
import {windowModule,balcony} from './arcades.js';

const limestone=mat(0xdac6a9,'cement',2.74,.637),reveal=mat(0xf0dbbc,'cement',1.682,.581);
const granite=mat(0x8d8178,'stone',1.92,.465,.079),rustic=mat(0xb7a993,'stone',1.4,.6,.06);
const bronze=mat(0x43372a,'satin',.217,.36,.53),joinery=mat(0x523629,'oak',.839,.447,.06);
const terracotta=mat(0xa65a3c,'slats',[1.3,.55],.62,.08),slate=mat(0x48444a,'slats',1.612,.416,.282);
const leadRoof=mat(0x41766c,'satin',2.875,.502,.389),brickRed=mat(0x8f4f36,'brick',2.2,.76,.02);
const lightbulb=light(0xffdc99,3.2),warmRoom=light(0xffc98a,.55),darkGlass=mat(0x2d3a44,'',1,.12,.4);
const potClay=mat(0xb4643f,'',1,.7,.02),farPane=mat(0x4f7083,'',1,.146,.361),farLit=mat(0xd9ba78,'',1,.326,0,.282);

export const STYLES={
  // Lantern Row's pastels: warm ochres and creams with a few blue-grey, sage and rose houses between them
  lantern:{bodies:[0xf6d09e,0xfbe9c8,0xf4bd8e,0xf6dbb2,0xc9dce0,0xf1a989,0xf7d49a,0xd9e6c8,0xf3c2bf,0xf0d8a8],brick:0,stucco:true,
    roof:'tile',levels:[2,3],ground:3.9,shutters:[1,4,1,0,4,2],decor:[0x7e3433,0x21534b,0x304959,0x563728,0x295043,0x754329]},
  kiln:{bodies:[0xf4ecda,0xeedcb8,0xe3c9a0,0xf2e6cc,0xe9cf9e,0xdfe2d6],brick:4,stucco:true,
    roof:'slate',levels:[1,2],ground:3.6,shutters:[4,1,0,4,2,1],decor:[0x2f4a3a,0x5a3a2a,0x3b4a5a,0x6b2f1c]},
  harbour:{bodies:[0xeee4d0,0xc6dadc,0xe8d6b2,0xf2e8d4,0xd2e0d8,0xe6cfa6],brick:0,stucco:true,
    roof:'slate',levels:[3,4],ground:4.1,shutters:[1,4,0,4,1,3],decor:[0x1f4a6e,0x2a5d7a,0x7a2e1c,0x23404f]},
  observatory:{bodies:[0xf3e8d2,0xeadcc0,0xe2d2b4,0xf5ecda,0xdfcfae],brick:0,stone:true,
    roof:'mansard',levels:[3,4],ground:4.2,shutters:[0,3,0,5,3,0],decor:[0x2b2f45,0x41504a,0x5a3a2a,0x23404f]}
};
const bodyMat=new Map();
function body(color,brick,stone){
  const k=color+':'+brick+':'+stone;
  if(!bodyMat.has(k))bodyMat.set(k,brick?mat(color,'brick',2.2,.76,.02):stone?mat(color,'stone',1.735,.579,.045):mat(color,'cement',2.613,.714,.027));
  return bodyMat.get(k);
}

// Small instanced pieces.
function windowBoxes(e,parent,places){
  if(!places.length)return;
  const k=e.kit(),blooms=[0xd65759,0xffce64,0xc19cde,0xf6ebd9,0xe2557a].map(c=>mat(c,'',1,.7,.03,.1)),leaf=mat(0x46703a,'twill',1.1,.8);
  k.box(joinery,0,0,.2,1.28,.24,.3);
  // leaf cards and small flower heads: a few dozen triangles, not hundreds (instanced on every box)
  const leafRect=e.art.get('leafMass').rect,leafCard={...mat(0x46703a,25,1,.816),rect:leafRect};
  for(let i=0;i<7;i++){
    const x=-.54+i*.18;
    k.local(x,.2,.2,i*.9,q=>q.quad(leafCard,[-.14,.16,0],[.14,.16,0],[.14,-.05,.04],[-.14,-.05,.04]),.25,0);
    k.box(blooms[i%5],x+.04,.29,.25,.07,.06,.07);
  }
  k.build('Window boxes',parent,places);
}
function chimneys(e,parent,places){
  if(!places.length)return;
  const k=e.kit();
  k.box(brickRed,0,.8,0,.78,1.6,.95);
  k.box(limestone,0,1.66,0,.92,.12,1.08);
  for(const x of [-.17,.17])k.lathe(potClay,x,1.72,0,[[0,.12],[.32,.09],[.36,.11],[.4,0]],5);
  k.build('Chimney stacks',parent,places);
}
function dormers(e,parent,places,tile){
  if(!places.length)return;
  const k=e.kit();
  k.box(white,0,.75,-.2,1.25,1.5,1.4);
  k.face(darkGlass,0,.75,.51,.8,1.05);
  for(const f of sides)k.box(white,.42*f,.75,.52,.1,1.15,.06);
  k.box(white,0,.75,.53,.8,.07,.06);
  k.box(limestone,0,.17,.55,1.0,.08,.12);
  k.quad(tile,[-.75,1.5,.6],[0,2.1,.6],[0,2.1,-.9],[-.75,1.5,-.9]);
  k.quad(tile,[0,2.1,.6],[.75,1.5,.6],[.75,1.5,-.9],[0,2.1,-.9]);
  k.build('Dormers',parent,places);
}

// What sits in a shop window, by trade: on three shelves at the back and on a
// low display table behind the glass.
const goodsColors={bread:[0xd69a52,0xc98a44,0xe6b26a,0xa8672f],books:[0x7c2f2a,0x2f4a6b,0x3d5a35,0xb98a3a,0x5a3a5e,0xe0d6c0],
  flowers:[0xd65759,0xffce64,0xc19cde,0xf6ebd9,0xe2557a,0xff8959],fish:[0xb9c4cc,0xd7dde0,0x9aa7ae,0xc98b6a],
  pottery:[0xb4643f,0x3f6d8a,0xe3d6bd,0x5f8a6a,0xa63c2e],tea:[0x2f4a40,0xb98a3a,0x7a2e1c,0xe9dcc4],
  coffee:[0xf1ecd8,0x6b341c,0xd69a52,0xe6b26a],charts:[0xe9dcc4,0x2b2f45,0xb98a3a,0x41504a]};
function goods(k,type,x0,x1,y,z,rng){
  const cs=(goodsColors[type]||goodsColors.books).map(c=>mat(c,'',1,.55,.04,.12));
  const c=()=>cs[Math.floor(rng()*cs.length)];
  for(let x=x0+.08;x<x1-.08;){
    if(type==='bread'){k.ellipsoid(c(),x,y+.07,z,.12,.07,.07,8);x+=.26}
    else if(type==='flowers'){k.lathe(steel,x,y,z,[[0,.08],[.2,.1],[.22,0]],8);for(let i=0;i<5;i++)k.ellipsoid(c(),x+(rng()-.5)*.12,y+.3+rng()*.08,z+(rng()-.5)*.08,.05,.045,.05,5);x+=.24}
    else if(type==='fish'){k.box(white,x+.15,y+.03,z,.32,.06,.24);for(let i=0;i<3;i++)k.ellipsoid(c(),x+.06+i*.09,y+.09,z,.04,.025,.11,6);x+=.36}
    else if(type==='pottery'){const h=.12+rng()*.18;k.lathe(c(),x,y,z,[[0,.04],[h*.35,.08],[h*.8,.06],[h,.045],[h+.01,0]],10);x+=.2}
    else if(type==='tea'||type==='coffee'){k.lathe(c(),x,y,z,[[0,.06],[.16,.06],[.17,.05],[.2,0]],8);x+=.18}
    else{const h=.16+rng()*.12;k.box(c(),x,y+h/2,z,.045,h,.17);x+=.055+(rng()<.12?.06:0)}
  }
}

export function block(e,street,style,seed=1){
  const S=STYLES[style],rng=random(seed*7919+17);
  const fl=e.kit(),shops=e.kit(),openings=Array.from({length:6},()=>[]),balconies=[],boxes=[],stacks=[],roofDormers=[];
  const tile=S.roof==='tile'?terracotta:slate;
  function house(X,Z,yaw,o={}){
    const w=o.w??7,levels=o.levels??(S.levels[0]+Math.floor(rng()*(S.levels[1]-S.levels[0]+1)));
    const gh=(o.groundH??S.ground)+(rng()-.5)*.2,story=3.2,height=gh+levels*story,depth=o.depth??10;
    const brick=o.brick??(S.brick&&Math.floor(rng()*S.brick)===0);
    const paint=body(o.color??S.bodies[Math.floor(rng()*S.bodies.length)],brick,S.stone);
    const lower=brick||S.stucco?paint:rustic;
    const kind=o.kind??S.shutters[Math.floor(rng()*S.shutters.length)];
    const decor=mat(S.decor[Math.floor(rng()*S.decor.length)],'enamel',.67,.353,.19);
    const place=(dx,y,z)=>[X+dx*Math.cos(yaw)+z*Math.sin(yaw),y,Z-dx*Math.sin(yaw)+z*Math.cos(yaw),yaw];
    const ground=o.ground??'plain',hero=o.hero??true,roofType=o.roof??S.roof;
    const bays=Math.max(2,Math.floor(w/2.45)),bayX=i=>w*((i+.5)/bays-.5);
    const doorBay=o.doorBay??(bays>2?1:0);
    fl.local(X,0,Z,yaw,b=>{
      // upper storeys over a recessed ground storey (its front 0.35 m back)
      b.box(paint,0,(height+gh)/2,-depth/2,w-.016,height-gh,depth);
      if(ground!=='shop')b.box(lower,0,gh/2,-depth/2-.35,w-.016,gh,depth-.7);
      b.box(granite,0,.3,.04,w,.6,.14);
      b.shade(0,.012,.55,w+.3,1.1,.42);
      for(const y of [gh,height-.25])b.box(y===gh?limestone:reveal,0,y,.12,w,.18,.42);
      b.box(limestone,0,height,.2,w+.08,.16,.74);
      if(hero){
        for(let f=1;f<levels;f++)b.box(limestone,0,gh+story*f,.04,w,.09,.12);
        for(const f of sides){
          if(!brick)for(let j=0;j<Math.floor((height-gh-.2)/.49);j++)b.box(limestone,(w*.5-.27)*f,gh+.25+j*.49,.05,j%2?.52:.37,.47,.13);
        }
        b.rod(bronze,[w*.5-.06,.25,.36],[w*.5-.06,height+.05,.36],.06,8);
        b.box(bronze,0,height+.14,.56,w,.1,.13);
      }
      // ground storey: piers carry the front; between them a door, windows or a shop
      const pier=(x,wd)=>{b.box(lower,x,gh/2,-.17,wd,gh,.36);if(!S.stucco)for(let y=.62;y<gh-.2;y+=.42)b.box(granite,x,y,.015,wd+.02,.03,.04)};
      if(ground==='shop'){
        const sw=w-.9,room=2.3;
        for(const f of sides)pier(f*(w/2-.22),.44);
        b.box(paint,0,gh/2,-depth/2-room,w-.016,gh,depth-2*room);
        // the room behind the glass
        shops.local(X,0,Z,yaw,q=>{
          const inside=mat(o.room??0x9a6b45,'oak',1.02,.61,.03,.31);
          q.box(inside,0,gh/2,-room,sw,gh,.08);
          q.box(joinery,0,.06,-room/2,sw,.12,room);
          q.box(limestone,0,gh-.05,-room/2,sw,.1,room);
          for(const f of sides)q.box(inside,f*sw/2,gh/2,-room/2,.06,gh,room);
          q.box(warmRoom,0,gh-.14,-room/2,sw-.4,.03,.6);
          for(let j=0;j<3;j++){const y=1.05+j*.48;q.box(joinery,0,y,-room+.25,sw-.2,.05,.45);goods(q,o.goods,-sw/2+.1,sw/2-.1,y+.03,-room+.25,rng)}
          q.box(joinery,0,.5,-.75,sw-.3,.08,.75);q.box(joinery,0,.25,-.75,sw-.4,.5,.6);
          goods(q,o.goods,-sw/2+.3,-.7,.54,-.75,rng);goods(q,o.goods,.7,sw/2-.3,.54,-.75,rng);
          for(let x=-sw/2+.9;x<sw/2-.5;x+=1.6){q.rod(bronze,[x,gh-.6,-.9],[x,gh-.1,-.9],.01,5,false);q.ellipsoid(lightbulb,x,gh-.66,-.9,.08,.07,.08,8)}
          // shop front: riser, glass, mullions, door, fascia with the sign, awning
          q.box(decor,0,.32,-.14,sw,.62,.26);
          q.face(glass,0,1.95,-.2,sw,2.5);
          const panes=Math.max(2,Math.round(sw/1.4));
          for(let j=0;j<=panes;j++)q.box(decor,-sw/2+j*sw/panes,1.95,-.15,.07,2.56,.1);
          q.box(decor,0,3.25,-.15,sw,.12,.12);
          q.box(decor,0,gh-.42,.02,w-.6,.62,.3);
          for(const y of [gh-.74,gh-.1])q.box(brass,0,y,.18,w-.62,.035,.04);
          if(o.sign)q.face(e.art.get(o.sign),0,gh-.42,.175,Math.min(w-.9,4.4),.5);
          if(o.awning){
            const aw=mat(o.awning,'twill',.61,.72),cream=mat(0xfff1ce,'twill',.71,.62),n=Math.floor(sw/.3)|1;
            for(let j=0;j<n;j++){const x0=-sw/2+j*sw/n,x1=x0+sw/n,m=j%2?cream:aw;
              q.quad(m,[x0,gh-.78,.2],[x1,gh-.78,.2],[x1,gh-1.35,1.6],[x0,gh-1.35,1.6]);q.quad(m,[x0,gh-1.35,1.6],[x1,gh-1.35,1.6],[x1,gh-.78,.2],[x0,gh-.78,.2]);
              q.face(m,(x0+x1)/2,gh-1.45,1.6,x1-x0,.2)}
            for(const f of sides)q.rod(bronze,[f*(sw/2-.05),gh-1.9,.22],[f*(sw/2-.05),gh-1.35,1.58],.02,6,false);
          }
          q.rod(brass,[.35,1.0,-.12],[.35,1.4,-.12],.016,6);
        });
      }else{
        const edges=[];for(let i=0;i<=bays;i++)edges.push(w*(i/bays-.5));
        edges.forEach((x,i)=>pier(i===0?x+.2:i===bays?x-.2:x,i===0||i===bays?.4:.5));
        for(let i=0;i<bays;i++){
          const x=bayX(i);
          if(ground==='door'&&i===doorBay){
            b.box(limestone,x,gh/2,-.3,1.5,gh,.1);
            b.box(joinery,x,1.3,-.33,1.08,2.5,.08);
            for(const y of [.75,1.7])b.box(decor,x,y,-.28,.92,.04,.03);
            b.face(darkGlass,x,2.85,-.3,.95,.5);
            b.rod(brass,[x+.38,1.15,-.28],[x+.38,1.15,-.22],.02,6);
            b.box(granite,x,.08,.32,1.7,.16,.62);b.box(granite,x,.2,.12,1.5,.14,.32);
            if(o.number!==false)b.face(e.art.get('houseNo'),x+.7,2.3,-.12,.2,.2);
          }else if(ground==='arches'){
            b.box(darkGlass,x,gh*.42,-.34,w/bays-.6,gh*.84,.04);
            for(let s=0;s<=8;s++){const a=Math.PI*s/8,r=(w/bays-.6)/2;b.local(x+Math.cos(a)*r*1.04,gh*.84-r*.15+Math.sin(a)*r*.62,-.05,0,q=>q.box(brickRed,0,0,0,.32,.26,.3),0,0,a-HALF)}
            for(const f of sides)b.box(joinery,x+f*(w/bays-.6)/4,1.3,-.3,(w/bays-.6)/2-.05,2.6,.06);
          }else openings[kind].push(place(x,1.95,-.28));
        }
      }
      // roof
      const ridge=height+depth*.34+(rng()-.5)*.4;
      if(roofType==='mansard'){
        const attic=2.4;
        b.quad(leadRoof,[-w/2,height,.2],[w/2,height,.2],[w/2,height+attic,-1.2],[-w/2,height+attic,-1.2]);
        b.box(leadRoof,0,height+attic*.47,-depth/2-.6,w,attic,depth-1.4);
        for(const f of sides)b.quad(leadRoof,[w*.5*f,height,.2],[w*.5*f,height+attic,-1.2],[w*.5*f,height+attic,-1.28],[w*.5*f,height,-1.28]);
        for(let i=0;i<bays;i++){
          const x=bayX(i);
          b.box(leadRoof,x,height+attic*.47,-.6,1.25,attic*.8,1.42);
          b.face(darkGlass,x,height+attic*.46,.125,.86,attic*.62);
          b.box(limestone,x,height+attic*.86,-.22,1.37,.17,1.07);
        }
        stacks.push(place(-w*.3,height+attic-.1,-depth*.5),place(w*.3,height+attic-.1,-depth*.5));
      }else{
        const t=roofType==='tile'?terracotta:slate;
        b.quad(t,[-w/2-.05,ridge,-depth/2],[w/2+.05,ridge,-depth/2],[w/2+.05,height+.1,.62],[-w/2-.05,height+.1,.62]);
        b.quad(t,[w/2+.05,ridge,-depth/2],[-w/2-.05,ridge,-depth/2],[-w/2-.05,height+.1,-depth-.6],[w/2+.05,height+.1,-depth-.6]);
        b.box(t,0,ridge+.06,-depth/2,w+.1,.14,.3);
        for(const f of sides){
          b.quad(paint,[w/2*f,height+.08,.5],[w/2*f,ridge,-depth/2],[w/2*f,ridge,-depth/2],[w/2*f,height+.08,-depth-.5]);
          b.quad(paint,[w/2*f,height+.08,-depth-.5],[w/2*f,ridge,-depth/2],[w/2*f,ridge,-depth/2],[w/2*f,height+.08,.5]);
        }
        if(hero&&(o.dormers??rng()<.55)){
          const slope=(ridge-height)/(depth/2+.62);
          for(let i=0;i<bays;i++)if(i%2===(bays>2?1:0)||bays===2&&i===0){
            const zz=-1.6,yy=height+.1+(.62-zz)*slope;
            roofDormers.push(place(bayX(i),yy-.1,zz));
          }
        }
        stacks.push(place(w/2-.45,ridge-.4,-depth*.42));
        if(rng()<.5)stacks.push(place(-w/2+.45,ridge-.6,-depth*.62));
      }
    });
    // upper windows (Codex's modules), balconies and window boxes
    for(let f=0;f<levels;f++){
      const y=gh+1.64+story*f;
      for(let i=0;i<bays;i++){
        const x=bayX(i);
        const kd=rng()<.18?Math.floor(rng()*6):kind;
        if(o.far){   // distant rows: flat windows, as Codex's background blocks
          fl.local(X,0,Z,yaw,q=>{q.face(rng()<.2?farLit:farPane,x,y,.03,1.25,2);q.box(limestone,x,y-1.07,.07,1.5,.12,.26)});
          continue;
        }
        openings[kd].push(place(x,y,.057));
        if(hero&&f===0&&(o.balcony??(levels>2&&rng()<.45))&&i===Math.floor(bays/2))balconies.push(place(x,y-1.114,.06));
        else if(hero&&(o.boxes??S.boxes??(rng()<.22)))boxes.push(place(x,y-1.2,.08));
      }
    }
    // where the door is, in street coordinates (the regulars' homes use it)
    const dx=ground==='door'?bayX(doorBay):0;
    const [px,,pz]=place(dx,0,.9);
    return {door:[px,pz],front:place(0,0,0),width:w,height,levels,gh};
  }
  function finish(name){
    fl.build((name||street.name)+' · facades',street.parent);
    shops.build((name||street.name)+' · shop rooms and fronts',street.parent);
    for(const [i,places] of openings.entries())windowModule(e,street.parent,places,i);
    balcony(e,street.parent,balconies);
    windowBoxes(e,street.parent,boxes);
    chimneys(e,street.parent,stacks);
    dormers(e,street.parent,roofDormers,tile);
  }
  return {house,finish,rng};
}
