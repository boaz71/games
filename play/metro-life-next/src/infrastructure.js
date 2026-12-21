import {TAU, HALF, seq, range, sides, mix} from './math.js';
import {mat, light, steel, iron, charcoal, rubber, concrete, chrome, safety, red, white, black, blue} from './materials.js';
import {STOPS} from './timetable.js';
const railSteel=mat(0xc8b9a4,'satin',.38,.235,.72);
const rust=mat(0x9d6950,'cement',.52,.65,.43);
const ballast=mat(0xa99881,'ballast',1.28,.93);
const sleeper=mat(0x8c7963,'cement',1.46,.8);
const lining=mat(0x9d9c98,'cement',3.76,.9);
const lintel=mat(0x746958,'cement',1.45,.84);
const ochre=mat(0xd79b4d,'enamel',1,.44,.25);
const lamp=light(0xffcf89,3.2);
const conduit=mat(0x675f56,'satin',.68,.47,.56);

// Railhead is 1.04 m below the passenger floor. Model the foot, web and head
// separately to retain a slim polished line along the track in perspective.
export function tracks(e,parent,z0,z1) {
  for(let start=z0;start<z1-.01;start+=40) {
    const zEnd=Math.min(z1,start+40);
    const length=zEnd-start,middle=(zEnd+start)*.5;
    const group=e.group('Permanent way',parent);group.position.z=middle;
    const k=e.kit();
    k.floor(ballast,0,-1.285,0,4.32,length);
    for(const s of sides){
      const x=s*.72;
      k.box(rust,x,-1.171,0,.149,.022,length);
      k.box(rust,x,-1.107,0,.027,.107,length);
      k.box(railSteel,x,-1.052,0,.071,.038,length,.008);
      k.box(iron,s*1.247,-1.157,0,.042,.033,length);
      k.box(rubber,s*1.305,-1.19,0,.029,.028,length);
    }
    k.build('Ballast · running rails',group);
    const sleeperKit=e.kit();
    sleeperKit.box(sleeper,0,-1.25,0,2.29,.135,.237);
    for(const s of sides) {
      const x=s*.72;
      sleeperKit.box(iron,x,-1.18,0,.29,.022,.18);
      for(const f of sides)sleeperKit.box(rust,x+.097*f,-1.149,0,.053,.06,.091);
    }
    sleeperKit.build('Sleepers and clips',group,range(Math.round(length/.625),i=>[0,0,-length/2+(i+.5)*.625]),43);
  }
}
function arc(t,r=2.18){
  const theta=Math.PI*(1-t);
  return [Math.cos(theta)*r,1.25+Math.sin(theta)*r];
}
function tunnelBand(k,m,r,depth,z) {
  k.grid(m,32,1,(u,v)=>({p:[...arc(u,r),z+depth*(v-.5)],u:u*r*Math.PI,v:v*depth}));
  for(const s of sides){
    k.box(m,s*(r+.028),0,z,.056,2.5,depth);
    k.grid(m,32,1,(u,v)=>({p:[...arc(u,r+v*.105),z+depth*s/2],u:u*r*Math.PI,v:v*.105}));
  }
}
const servicePaint=mat(0x54636b,'enamel',1,.41,.38);
const weathered=mat(0x8b867d,'cement',1.4,.735);
const hatch=mat(0xadaea7,'satin',2,.44,.41);
const marker=light(0x9fffc4,1.8);
function stationEnd(k,e,z,height,stripe) {
  const side=-Math.sign(z);
  // Precast arch segments with a recessed expansion joint and a bolt plate.
  for(let i=0;i<17;i++) {
    const a=(i+.021)/17,b=(i+.979)/17,bracket=arc((i+.5)/17,2.26);
    const trimRadius=2.369+(i===8?.09:0);
    k.grid(i%3===1?lining:weathered,4,1,(u,v)=>({
      p:[...arc(mix(a,b,u),mix(2.081,trimRadius,v)),z+side*.162],u:u*.39,v:v*.314,ao:.93
    }));
    k.grid(lintel,4,1,(u,v)=>({
      p:[...arc(mix(a,b,u),trimRadius),z+side*v*.162],u:u*.39,v:v*.162
    }));
    for(const end of [a,b])k.grid(lintel,1,1,(u,v)=>({
      p:[...arc(end,mix(2.081,trimRadius,u)),z+side*v*.162],u:u*.314,v:v*.162
    }));
    if(i%2===0)k.rod(iron,[...bracket,z+side*.162],[...bracket,z+side*.19],.035,6);
  }
  const face=(x,y,d,fn)=>k.local(x,y,z+side*d,side>0?0:Math.PI,fn);
  face(5.937,0,.078,b=>{
    b.box(stripe,0,2.373,0,7.457,.267,.026);
    for(const f of sides)b.box(steel,0,2.374+f*.152,.005,7.45,.018,.037);
    for(let j=0;j<3;j++)b.rod(j===1?iron:conduit,[-3.678,2.98+j*.149,.097],[3.731,2.98+j*.149,.097],j===2?.039:.059,10);
    for(const x of seq(-3.44,3.71,1.39)){
      b.box(charcoal,x,3.146,.037,.144,.641,.071,.016);
      for(let j=0;j<3;j++)b.rod(steel,[x-.033,2.98+j*.149,.097],[x+.033,2.98+j*.149,.097],j===2?.05:.071,10);
    }
  });
  // Staggered trunking and the feed to the small control cabinet.
  face(2.773,0,.11,b=>{
    for(let j=0;j<3;j++) {
      const x=(j-1)*.104,d=.63+j*.116;
      b.tube(j===2?ochre:conduit,[[x,0,.015],[x,2.486,.015],[x,2.56,.015],[x+.09*side,2.618,.015],[side*d,2.618,.015],[side*(d+.087),2.72,.015],[side*(d+.087),3.284,.015]],.032,12,7);
    }
    for(const y of [.316,.993,1.72,2.321])b.box(iron,0,y,.049,.346,.041,.034);
  });
  face(3.565,0,.09,b=>{
    b.box(iron,0,1.43,.056,.745,.983,.151,.024);
    b.box(hatch,0,1.434,.137,.709,.948,.047,.019);
    for(const x of [-.241,0,.241])b.rod(charcoal,[x,.341,.077],[x,.952,.077],.041,9);
    b.box(iron,.251,1.377,.169,.029,.177,.04);
    b.face(e.art.get('serial'),-.131,1.759,.165,.281,.112);
    for(let i=0;i<7;i++)b.box(iron,-.052,1.05+i*.026,.164,.38,.012,.006);
    b.rod(marker,[-.19,1.437,.164],[-.19,1.437,.171],.019,9);
  });
  for(const x of [4.723,5.819,8.524])face(x,1.54,.106,b=>{
    b.box(iron,0,0,.011,.91,.935,.059,.019);
    b.face(black,0,0,.043,.851,.864);
    for(let i=0;i<15;i++)b.local(0,i*.056-.393,.061,0,q=>q.box(conduit,0,0,0,.856,.028,.063),.351);
    b.box(hatch,0,0,.089,.026,.88,.025);
    for(const f of sides)b.box(steel,f*.439,0,.053,.025,.931,.022);
    b.face(e.art.get('serial'),-.217,-.518,.013,.163,.065);
    b.box(iron,-.217,-.518,-.012,.19,.083,.04);
  });
  face(7.185,0,.153,b=>{
    b.box(iron,0,1.089,-.02,1.389,2.198,.141,.019);
    b.box(black,0,1.049,.056,1.233,2.108,.025);
    b.panel(servicePaint,0,1.066,.081,1.189,2.039,.043,.012);
    for(const h of [.31,1.072,1.86])b.rod(steel,[-.61,h-.058,.094],[-.61,h+.058,.094],.016,8);
    b.box(steel,0,.206,.106,1.142,.292,.024,.007);
    b.face(e.art.get('depot'),0,1.551,.107,.477,.254);
    b.panel(iron,.489,1.013,.134,.079,.213,.057,.018);
    b.rod(chrome,[.352,1.042,.174],[.495,1.042,.174],.019,9);
    b.box(black,.779,1.156,.019,.109,.217,.11,.015);
    b.box(marker,.779,1.23,.082,.069,.017,.018);
    b.face(e.art.get('service'),0,2.383,.01,1.062,.189);
    b.box(iron,0,2.666,.021,.821,.101,.172,.017);
    b.panel(lamp,0,2.654,.12,.747,.065,.053,.029);
  });
  face(2.967,.735,.349,b=>{
    b.box(iron,0,0,0,1.057,.387,.037,.023);
    b.face(e.art.get('trackLimit'),0,0,.022,.998,.319,.016);
  });
}
export function portal(e,parent,z,height,stripe=blue) {
  const k=e.kit();
  k.grid(concrete,36,1,(u,v)=>{
    const [x,y]=arc(u);
    return {p:[x,mix(y,height,v),z],u:x,v:-mix(y,height,v)};
  });
  k.box(concrete,5.91,height/2-.58,z,7.46,height+1.24,.12);
  // Close the reveal between the 2.18 m bore, the wall tiles and the
  // springing of the vault, including the space below the track bed.
  k.box(concrete,-2.324,height*.5-.654,z,.312,height+1.348,.13);
  k.box(iron,5.97,.16,z,7.54,.32,.27);
  stationEnd(k,e,z,height,stripe);
  for(let j=0;j<3;j++)tunnelBand(k,j===0?lintel:concrete,2.07+j*.052,.24,z+Math.sign(z)*j*.28);
  for(const s of sides){
    k.box(charcoal,s*2.105,1.12,z,.21,2.22,.4);
    for(const y of seq(.18,2,.29)){
      k.local(s*2.094,y,z-.212*Math.sign(z),0,b=>b.box(safety,0,0,0,.23,.14,.014),0,-.46);
    }
  }
  const depth=-Math.sign(z);
  k.local(-1.866,1.23,z+depth*.195,depth>0?0:Math.PI,b=>{
    b.box(charcoal,0,0,0,.24,.63,.3,.032);
    b.box(iron,-.146*depth,0,-.08,.245,.102,.118);
    b.tube(black,[[0,-.294,-.04],[0,-.497,-.04],[-.196*depth,-.62,-.04],[-.296*depth,-.694,-.04]],.023,9,7);
    for(const f of sides){
      b.rod(iron,[0,.15*f,.139],[0,.15*f,.191],.09,16);
      b.rod(f>0?light(0x34ff9c,2.3):rubber,[0,.15*f,.191],[0,.15*f,.201],.076,16);
      b.box(black,0,.15*f+.092,.202,.227,.023,.148,.006);
    }
  });
  k.build('Portal · nested concrete rings',parent);
}
export function tunnels(e,stops=STOPS.filter(s=>s.line==='M1')){
  const parent=e.group(stops[0].line+' · running tunnels');
  const west=Math.min(...stops.map(s=>s.z)),east=Math.max(...stops.map(s=>s.z));
  tracks(e,parent,west-160,east+160);
  // Bores between consecutive stations (each box is 80 m long), plus the
  // run-out beyond each end. The reservoir crossing near Old Market stays open.
  const byZ=stops.map(s=>s.z).sort((a,b)=>a-b),spans=[[west-160,west-40]];
  for(let i=1;i<byZ.length;i++){
    const [a,b]=[byZ[i-1]+40,byZ[i]-40];
    if(a===360&&b===640)spans.push([360,400],[560,640]);else spans.push([a,b]);
  }
  spans.push([east+40,east+160]);
  for(const [z0,z1] of spans){
    for(let start=z0;start<z1;start+=40) {
      const group=e.group('Lined bore',parent);group.position.z=start+20;
      const k=e.kit();
      k.grid(lining,24,1,(u,v)=>({p:[...arc(u,2.23),v*40-20],u:u*7,v:v*40}));
      for(const s of sides) {
        k.box(lining,2.31*s,-.024,0,.16,2.57,40);
        k.box(lintel,1.955*s,-.94,0,.45,.38,40);
        k.box(ochre,2.19*s,.35,0,.035,.054,40);
        for(let i=0;i<4;i++)k.rod(i===2?ochre:conduit,[2.03*s,-.28+i*.105,-20],[2.03*s,-.28+i*.105,20],i===0?.054:.03,8,false);
        k.box(iron,2.04*s,.937,0,.094,.11,40);
      }
      k.rod(iron,[0,3.14,-20],[0,3.14,20],.061,8,false);
      k.build('Tunnel lining · services',group);
      const ribs=e.kit();
      tunnelBand(ribs,lintel,2.166,.093,0);
      for(const s of sides){
        ribs.box(iron,s*2.085,-.16,0,.265,.053,.072);
        ribs.box(iron,s*2.085,-.38,0,.265,.053,.072);
        ribs.box(iron,s*2.12,.04,0,.046,1.1,.105);
      }
      ribs.build('Segment joints · cable hangers',group,seq(-20,18,2).map(z=>[0,0,z]),64);
      const p=e.kit();
      for(const z of seq(Math.ceil(start/14)*14,start+39.99,14)) {
        for(const s of sides){
          p.local(1.983*s,1.46,z-start-20,-s*HALF,b=>{
            b.box(iron,0,0,-.065,.98,.24,.13,.028);
            b.panel(lamp,0,0,.027,.84,.109,.053,.05);
            b.glow(0,0,.074,2.7,1.6,1.7);
            b.face(e.art.get('serial'),0,-.413,-.052,.35,.15);
          });
        }
      }
      p.build('Passing lamps',group);
    }
  }
}
