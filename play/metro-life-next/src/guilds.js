import {mat,brass,white,black,iron,glass,light} from './materials.js';
import {random,sides,HALF,TAU,seq,mix} from './math.js';
import {tree} from './planting.js';

const ochres=[0xc8724e,0xefbc85,0xd6995e,0xbb8965,0xe9c99a,0xdea885,0xf3dbb2,0xe5aa73];
const masonry=mat(0xd1683e,'brick',2.146,.782),lime=mat(0xf6dfbd,'stone',1.639,.604,.029);
const bronze=mat(0x473e33,'satin',.561,.392,.541),basalt=mat(0x77675b,'stone',1.61,.562);
const eave=mat(0x8d3b27,'slats',1.347,.671),teal=mat(0x386250,'enamel',.854,.463,.12);
const wood=mat(0xb3794d,'oak',1.373,.538),wine=mat(0x76292e,'enamel',.647,.514,.034);
const copper=mat(0x488272,'satin',.78,.438,.452),honey=light(0xffd28c,2.67);
const night=mat(0x303a3b,'',1,.283,.271),terra=mat(0xd57748,'cement',.644,.721);
const gold=mat(0xffcc7b,'satin',1,.334,.641);
const darkpanes=[0x435153,0x414345,0x564c40,0x674833,0x4c534a,0x27353b].map(c=>mat(c,'',1,.216,.368));
const ochreLight=mat(0xffcd7d,'',1,.214,.148,.461);

// Every arch is made from individually jointed wedge stones.
function arch(k,x,y,z,r,d,finish=lime,count=13){
  const position=(a,h)=>[x+Math.sin(a)*h,y+Math.cos(a)*h,z];
  for(let j=0;j<count;j++){
    const a=(j+.016)*Math.PI/count-HALF,b=(j+.983)*Math.PI/count-HALF;
    const h=r+d*(j===(count-1)/2?1.334:1);
    k.quad(finish,position(a,r),position(a,h),position(b,h),position(b,r));
    const left=position(a,r),right=position(b,r);
    k.quad(finish, left,right,[right[0],right[1],z-.241],[left[0],left[1],z-.241]);
  }
}

function lantern(k,x,y,z){
  k.local(x,y,z,0,b=>{
    b.box(bronze,0,0,0,.09,.294,.106);
    b.rod(bronze,[0,.088,0],[0,.202,.36],.016,6);
    b.lathe(bronze,0,0,.374,[[-.303,.043],[-.244,.119],[-.19,.09]],8);
    b.lathe(honey,0,0,.374,[[-.205,.098],[.081,.144]],6);
    b.lathe(bronze,0,0,.374,[[.074,.17],[.107,.162],[.19,.039],[.233,.012]],6);
  });
}
function gate(k,e,x,w,id,index){
  const r=w*.335;
  // Dark interior depth, layered fanlight, glazed double leaves and latch.
  k.box(lime,x-w*.5+.147,1.852,.135,.306,3.74,.473);
  k.box(basalt,x-w*.5+.147,.301,.171,.354,.605,.501);
  k.box(lime,x+w*.5-.146,1.873,.124,.306,3.747,.46);
  k.box(basalt,x+w*.5-.146,.301,.152,.354,.612,.511);
  k.face(night,x,1.963,.032,2*r,1.813+r*2,r,7);
  k.box(bronze,x,1.186,.071,2*r,2.374,.077);
  for(const side of sides){
    k.box(lime,x+(r+.085)*side,1.151,.131,.171,2.334,.213);
    k.box(wood,x+r*.493*side,1.169,.131,r*.936,2.322,.067);
    k.face(darkpanes[(id+index)%6],x+r*.493*side,1.446,.168,r*.785,1.584);
    k.face(glass,x+r*.493*side,1.446,.172,r*.785,1.584);
    for(const y of [.661,1.547,2.149])k.box(wood,x+r*.493*side,y,.195,r*.876,.044,.057);
    k.box(wood,x+r*.493*side,1.437,.195,.042,1.577,.053);
    k.rod(gold,[x+.116*side,.955,.249],[x+.116*side,1.208,.249],.021,7);
    k.box(lime,x+(r+.081)*side,2.286,.19,.325,.124,.233);
  }
  k.box(wood,x,2.339,.196,r*2,.092,.122);
  for(let i=-3;i<=3;i++){
    const a=i*.413;
    k.rod(bronze,[x,2.341,.074],[x+r*Math.sin(a),2.343+r*Math.cos(a),.074],.017,5,false);
  }
  arch(k,x,2.324,.252,r,.193,lime);
  k.box(basalt,x,.057,.233,w-.539,.106,.558);
  if(index%2===0)lantern(k,x-w*.5+.127,2.369,.34);
  if(index===1){
    k.box(teal,x,2.779,.27,1.838,.512,.091);
    k.face(e.art.get('merchant'+id%6),x,2.779,.321,1.758,.439);
  }
}
function windows(e,places,s,k){
  const place=k%3===0?teal:k%3===1?wood:wine;
  const b=e.kit(),pane=k===5?ochreLight:darkpanes[k];
  b.face(pane,0,0,.03,1.036,1.793);
  for(const f of sides){
    b.box(lime,.589*f,0,.088,.121,1.898,.128);
    b.box(wood,.491*f,0,.105,.042,1.71,.109);
    if(k!==2&&k!==4)b.local(.652*f,0,.116,-f*(.179+.146*k),q=>{
      q.box(place,.229*f,0,0,.436,1.886,.068);
      q.face(mat([0x31564b,0x826244,0x67312b][k%3],'slats',.631,.521),.233*f,0,.038,.369,1.733);
      for(const y of [.431,-.457])q.box(place,.231*f,y,.054,.432,.07,.031);
    });
  }
  for(const y of [-.849,.158,.85])b.box(wood,0,y,.081,.989,.054,.053);
  b.box(wood,0,0,.076,.042,1.69,.069);
  b.box(lime,0,.937,.058,1.419,.111,.188);
  b.box(lime,0,-.939,.133,1.453,.144,.417);
  if(k===1||k===3||k===5){
    b.box(lime,0,-.949,.406,1.811,.162,.959);
    for(const y of [-.77,-.144])b.box(bronze,0,y,.851,1.863,.044,.049);
    for(let j=-6;j<=6;j++)b.box(bronze,j*.144,-.495,.851,.021,.754,.019);
    for(const f of sides)b.box(bronze,.863*f,-.142,.432,.042,.05,.917);
    if(k!==1)for(const f of sides){
      b.lathe(terra,.442*f,-.862,.553,[[0,.131],[.238,.174],[.266,.196],[.31,.174]],8);
      const m=mat(0x587639,'',1,.842);
      for(let j=0;j<7;j++){
        const a=j*2.4;
        b.ellipsoid(m,.442*f+Math.sin(a)*.154,-.495+.038*Math.cos(j*5),.544+Math.cos(a)*.127,.129,.117,.132,5);
        b.ellipsoid(k===3?wine:ochreLight,.442*f+Math.cos(a)*.123,-.377,.549+Math.sin(a)*.126,.054,.059,.071,4);
      }
    }
  }else if(k===4)arch(b,0,.926,.172,.512,.155,lime,9);
  b.build('Guild houses · recessed windows',s.parent,places);
}

function houses(e,s){
  const rng=random(3712),bays=Array.from({length:6},()=>[]);
  function house(x,z,yaw,w,id,stories,close=true,metro=false){
    const k=e.kit(),color=mat(ochres[id%8],id%4===0?'brick':'cement',id%4===0?2.216:1.873,.77);
    const top=4.011+stories*2.893,span=2.542;
    const cols=Math.max(2,Math.floor(w/span));
    k.box(color,0,top*.5-.154,-3.739,w,top+.308,7.478);
    k.box(basalt,0,.191,.016,w,.418,.238);
    for(const y of [3.814,top-.243,top]){
      k.box(lime,0,y,.074,w,.163,.286);
      k.box(basalt,0,y+.096,.041,w,.047,.443);
    }
    for(let i=0;i<cols;i++){
      const u=w*((i+.5)/cols-.5);
      if(close&&!metro)gate(k,e,u,w/cols,id,i);
      else{
        k.face(night,u,1.496,.011,1.534,2.78,.446);
        k.box(bronze,u,1.482,.021,.084,2.645,.078);
        k.box(lime,u,3.026,.07,1.754,.165,.261);
      }
      for(let j=0;j<stories;j++){
        const y=5.272+j*2.893;
        if(close)bays[Math.floor(rng()*6)].push([x+u*Math.cos(yaw),y,z-u*Math.sin(yaw),yaw]);
        else{
          k.face(darkpanes[Math.floor(rng()*6)],u,y,.031,1.153,1.749);
          k.box(lime,u,y-.909,.091,1.314,.105,.257);
          k.box(lime,u,y,.108,.047,1.654,.038);
          k.box(wood,u,y+.161,.114,1.146,.042,.066);
        }
      }
    }
    if(metro){
      k.box(masonry,0,1.816,.093,w,3.659,.217);
      k.face(e.art.get('station1'),0,1.179,.208,3.784,.777);
      for(const f of sides)lantern(k,f*2.371,2.431,.209);
      k.face(e.art.get('orlo'),0,2.85,.211,1.163,.346);
    }
    if(close){
      k.rod(bronze,[w*.5-.066,.127,.242],[w*.5-.066,top+.092,.242],.068,8);
      for(const y of seq(.497,top,2.651))k.rod(iron,[w*.5-.066,y,.242],[w*.5-.066,y+.069,.242],.084,8,false);
      for(const u of seq(-w/2+.19,w/2,.426))k.box(wood,u,top-.192,.193,.092,.147,.516);
    }
    const h=1.994+.516*rng();
    for(const f of sides){
      const edge=f>0?.582:-7.656;
      k.quad(eave,[-w/2,top,edge],[w/2,top,edge],[w/2,top+h,-3.619],[-w/2,top+h,-3.619]);
      const u=w*.5*f;
      k.quad(color,[u,top,.398],[u,top+h,-3.619],[u,top,-7.615],[u,top,-4.275]);
      k.box(masonry,w*.294*f,top+h-.488,-3.144,.81,2.21,.691);
      k.box(lime,w*.294*f,top+h+.636,-3.144,.902,.146,.785);
      k.rod(terra,[w*.294*f,top+h+.684,-3.144],[w*.294*f,top+h+1.026,-3.144],.181,8);
    }
    k.rod(terra,[-w*.5,top+h,-3.619],[w*.5,top+h,-3.619],.112,8);
    const row=k.build('Guild house · '+id,s.parent);
    row.position.set(x,0,z);row.rotation.y=yaw;
  }
  // Five contrasting blocks wrap the square. The east bank is set further
  // back to give a continuous public walk beside the water.
  for(const [j,[z,w,id,n,exit]]of [[-25.573,13.146,1,3],[-16,6,0,3,true],[-6.751,12.498,3,4],[6.249,13.502,5,3],[16,6,4,4,true],[25.573,13.146,6,3]].entries())house(18.144,z,HALF,w,id,n,true,exit);
  for(const f of sides){
    const yaw=f===1?Math.PI:0;
    for(let j=0;j<3;j++)house(24.182+j*12.176,32.026*f,yaw,12.178,j+(f>0?2:5),f>0?4-j:2+j%2);
    for(let j=0;j<4;j++)house(52.356,(46.501+j*11.694)*f,HALF,11.704,(j+2)%8,2+j%3,false);
    for(let j=0;j<3;j++)house(86.19,(46.584+j*11.694)*f,-HALF,11.704,j,3-j%3,false);
    for(let j=0;j<3;j++)house(59.11+j*10.375,78.867*f,yaw,10.394,j+1,4,false);
  }
  for(let j=0;j<6;j++)house(93.378,(j-2.5)*10.78,-HALF,10.799,(j+2)%8,j<3?2:j%2+3);
  for(const [i,row]of bays.entries())windows(e,row,s,i);
}
function campanile(e,s,x,z,h){
  const k=e.kit(),base=h-7,wall=mat(0xedbd84,'brick',1.927,.674);
  k.box(wall,0,base*.5,-.24,4.986,base,4.987);
  for(const y of [base-5.216,base-.633,base,base+.365,base+4.878])k.box(lime,0,y,-.24,5.421,.233,5.447);
  for(const f of sides)for(const g of sides){
    k.box(lime,f*2.267,base*.5,-.24+g*2.26,.534,base,.534);
    k.lathe(lime,f*2.144,base,-.24+g*2.144,[[.2,.427],[.657,.411],[.761,.29],[3.911,.262],[4.137,.387],[4.238,.478]],10);
  }
  for(let j=0;j<4;j++){
    k.local(0,base,-.24,j*HALF,b=>{
      b.face(e.art.get('clock1'),0,-2.863,2.502,3.062,3.062,1.53,14);
      b.trim(brass,0,-2.863,2.522,3.268,3.268,1.634,.115,.079,12);
      for(const [i,len]of [.698,1.134].entries()){
        const d=e.kit();
        d.box(bronze,0,.441*len,0,.116,len*1.212,.047);
        const hand=d.build('Orlo · tower clock hand',s.parent);
        const a=HALF*j;
        hand.position.set(x+Math.sin(a)*(2.572+i*.064),base-2.863,z-.24+Math.cos(a)*(2.572+i*.064));
        hand.rotation.order='YXZ';hand.rotation.y=a;
        s.motion.push(t=>hand.rotation.z=-(t+17*3600+42*60+16)*TAU/[43200,3600][i]);
      }
      arch(b,0,2.389,2.427,1.91,.441,lime,15);
    });
  }
  k.box(lime,0,base+4.463,-.24,5.147,.58,5.149);
  k.rod(wood,[-2.113,base+3.396,0],[2.114,base+3.396,0],.156,8);
  k.lathe(bronze,0,base,-.24,[[.991,1.116],[1.161,1.123],[1.49,.859],[1.907,.718],[2.701,.64],[2.891,.41],[3.441,.101]],24);
  k.ellipsoid(gold,0,base+.913,-.24,.176,.296,.176);
  const outline=[[4.923,3.342],[5.121,3.427],[5.284,3.06],[5.641,2.531],[6.069,2.13],[7.11,1.69],[7.844,1.039],[8.193,.436],[8.657,.11]];
  k.lathe(copper,0,base,-.24,outline,16);
  for(let j=0;j<8;j++)k.tube(gold,outline.map(([y,r])=>[r*Math.sin(j*TAU/8),y+base,-.24+r*Math.cos(j*TAU/8)]),.046,14,5);
  k.ellipsoid(gold,0,base+8.583,-.24,.261,.334,.268);
  k.rod(gold,[0,base+8.557,-.24],[0,base+10.731,-.24],.06,8,false,.017);
  const group=k.build('Orlo · twin bell towers',s.parent);group.position.set(x,0,z);
}

function embankment(e,s){
  const plants=e.kit(),rng=random(9847),post=e.kit(),row=[];
  for(const [x,z]of [[50.496,-26.437],[50.326,-10.219],[50.39,-1.937],[50.316,9.099],[51.127,22.472],
    [86.617,-25.288],[86.67,-7.678],[86.633,2.297],[86.609,11.741],[86.529,21.763],
    [23.254,24.376],[23.79,-25.814],[23.415,6.146],[23.778,-6.551]]){
    plants.local(x,0,z,rng()*TAU,g=>{
      g.lathe(terra,0,0,0,[[0,.487],[.057,.509],[.531,.648],[.628,.686],[.734,.702],[.754,.608]],14);
      g.rod(basalt,[0,.702,0],[0,.733,0],.619,12);
      g.rod(lime,[0,.593,0],[0,.633,0],.691,14,false);
      g.shade(0,.017,0,2.234,2.239,.684);
      g.local(0,.681,0,0,q=>tree(q,rng,4.284+1.343*rng(),false,true,true));
    });
    s.blocks.push({x,z,r:.674});
  }
  const cypress=e.kit();
  tree(cypress,rng,6.789,true);
  const alleys=[];
  for(const f of sides)for(let i=0;i<8;i++){
    alleys.push([54.195,0,f*(35.571+i*5.547),i],[83.485,0,f*(35.199+i*5.613),i]);
  }
  cypress.build('Orlo · distant cypress',s.parent,alleys);
  for(const side of sides){
    for(const z of [-28.16,-8.5,6.6,23.157]){
      const x=side===1?83.494:54.091;
      row.push([x,0,z]);s.blocks.push({x,z,r:.158});
    }
    const x=88.049,z=31.692*side;
    plants.box(masonry,x,.288,z,10.877,.612,.33);
    plants.box(lime,x,.626,z,10.917,.082,.488);
    for(let j=0;j<=36;j++)plants.box(bronze,82.95+j*.287,.977,z,.022,.758,.021);
    plants.box(bronze,x,1.345,z,10.722,.041,.043);
  }
  plants.build('Orlo · stone pots and limes',s.parent);
  post.lathe(iron,0,0,0,[[.008,.164],[.124,.19],[.155,.173],[.57,.112],[.807,.079],[3.181,.046],[3.33,.157],[3.478,.207]],10);
  post.lathe(honey,0,0,0,[[3.451,.148],[3.891,.256]],6);
  post.lathe(bronze,0,0,0,[[3.886,.268],[3.972,.192],[4.057,.113],[4.184,.018]],6);
  for(let i=0;i<6;i++){
    const a=i*TAU/6;
    post.rod(iron,[.161*Math.cos(a),3.451,.161*Math.sin(a)],[.254*Math.cos(a),3.891,.254*Math.sin(a)],.012,5,false);
  }
  post.shade(0,.014,0,.997,.881,.54);
  post.build('Orlo · lanterns',s.parent,row);
}

export function waterside(e,street){
  houses(e,street);
  campanile(e,street,96.414,5.121,25.611);
  campanile(e,street,96.488,20.881,25.611);
  embankment(e,street);
}
