import {mat,brass,white,black,rubber,steel,chrome} from './materials.js';
import {TAU,HALF,random,sides} from './math.js';


const cafe=mat(0x1e514a,'enamel',.94,.331,.27);
const charcoal=mat(0x293437,'enamel',.72,.354,.464);
const stripe=mat(0xfff1ce,'twill',.713,.616);
const linen=mat(0x922d29,'twill',.72,.653);
const wicker=mat(0xc8925c,'oak',.566,.442,.145);
const weave=mat(0x986542,'moquette',.253,.74);
const ceramic=mat(0xf1ecd8,'stone',1.48,.355,.137);
const coffee=mat(0x6b341c,'',1,.347);
export const chair=(k)=>{
  for(const d of sides){
    k.tube(wicker,[[.23*d,0,-.209],[.192*d,.25,-.151],[.196*d,.44,-.177],[.221*d,.707,-.25],[.24*d,.885,-.246]],.019,13,6);
    k.rod(wicker,[.223*d,.007,.197],[.17*d,.433,.152],.024,7,true,.019);
    k.rod(cafe,[.207*d,.211,.196],[.198*d,.211,-.179],.015,7,false);
  }
  for(const z of [-.188,.179])k.rod(wicker,[-.21,.247,z],[.21,.247,z],.018,7,false);
  k.local(0,.424,0,0,g=>{
    g.panel(wicker,0,0,0,.437,.439,.032,.068,3);
    g.face(weave,0,0,.018,.395,.389,.039,3);
  },-HALF);
  k.tube(wicker,[[-.217,.741,-.217],[-.19,.898,-.257],[0,.937,-.283],[.203,.883,-.257],[.217,.752,-.218]],.022,16,7);
  k.grid(weave,9,1,(u,v)=>{
    const a=(u-.5)*1.37;
    return {p:[.327*Math.sin(a),.657+v*.219-.034*a*a,.069-.328*Math.cos(a)-v*.024],u:u*.434,v:v*.186};
  });
  k.shade(0,.012,0,.947,.844,.369);
};
export function parasol(k){
  const peak=3.322,base=2.29;
  k.rod(wicker,[0,.045,0],[0,peak+.086,0],.034);
  k.rod(brass,[0,peak,0],[0,peak+.149,0],.06,9,true,.027);
  for(let i=0;i<14;i++){
    const panel=i%2?stripe:linen;
    const profile=(u,v)=>{
      const radius=1.867*u,angle=(i+v)*TAU/14;
      const y=peak-u*.681+u*(1-v)*v*.143-.074*Math.sin(u*Math.PI);
      return [Math.sin(angle)*radius,y,Math.cos(angle)*radius];
    };
    k.grid(panel,6,3,(u,v)=>({p:profile(u,v),u:u*1.86,v:v*.71}));
    k.grid(panel,4,1,(u,v)=>{
      const [x,y,z]=profile(1,u);
      return {p:[x,y-(.159+.071*Math.sin(u*Math.PI))*v,z],u:u*.72,v:v*.201};
    });
    k.rod(wicker,[0,base+.11,0],profile(.72,0),.014,5,false);
    k.rod(wicker,profile(.72,0),profile(1,0),.014,5,false);
    k.rod(brass,profile(1,0),[profile(1,0)[0],profile(1,0)[1]-.045,profile(1,0)[2]],.021,6);
  }
}

function bistro(e,street){
  const tables=e.kit(),shelter=e.kit(),seats=e.kit(),visits=[],shades=[],places=[];
  for(const [i,[x,z]] of [[20.91,-10.183],[20.91,-6.57],[20.91,-2.953],[23.925,-7.863],[23.925,-3.705]].entries()){
    visits.push([x,0,z]);
    street.blocks.push({x,z,r:.423});
    for(const d of sides){
      const tz=z+.752*d,yaw=d>0?Math.PI:0;
      places.push([x,0,tz,yaw]);
      street.seats.push({x,z:tz,yaw,seat:true,terrace:true});
      street.blocks.push({x,z:tz,halfX:.207,halfZ:.227});
    }
    if(i>=3)shades.push([x-.29,0,z]);
  }
  chair(seats);
  seats.build('Lume · bentwood and cane',street.parent,places);
  parasol(shelter);
  shelter.build('Lume · canvas parasols',street.parent,shades);
  tables.lathe(cafe,0,0,0,[[.017,.24],[.054,.239],[.076,.19],[.116,.101],[.142,.059],[.598,.046],[.674,.143],[.692,.21]],12);
  tables.rod(brass,[0,.698,0],[0,.743,0],.423,25);
  tables.rod(ceramic,[0,.739,0],[0,.758,0],.409,27);
  tables.shade(0,.016,0,1.767,1.508,.428);
  tables.shade(0,.018,0,.721,.7,.66);
  tables.rod(white,[-.194,.761,.154],[-.194,.771,.154],.093,14);
  tables.lathe(white,-.183,.77,.151,[[0,.039],[.065,.057],[.073,.057],[.075,.051],[.023,.042]],17);
  tables.rod(coffee,[-.183,.82,.151],[-.183,.837,.151],.051,16);
  tables.tube(white,[[-.14,.834,.151],[-.105,.823,.151],[-.104,.799,.151],[-.147,.782,.151]],.008,11,6);
  tables.local(.144,.764,-.167,-.211,k=>k.floor(e.art.get('paper'),0,0,0,.175,.243));
  tables.build('Lume · espresso and the newspaper',street.parent,visits);
  const k=e.kit();
  for(const f of sides){
    k.local(0,.525,0,0,q=>{
      q.panel(wicker,0,.042,f*.126,.577,.921,.04,.017);
      q.local(0,.042,f*.152,f===1?0:Math.PI,l=>l.face(e.art.get('bistro'),0,0,0,.512,.831));
      for(const side of sides)q.box(wicker,.279*side,-.043,f*.128,.038,1.081,.046);
    },f*.238);
  }
  k.rod(brass,[-.325,1.042,0],[.325,1.042,0],.023);
  const board=k.build('Lume · pavement menu',street.parent);
  board.position.set(25.116,0,-10.812);board.rotation.y=2.353;
  street.items.push({action:'lumeCafe',x:25.116,z:-10.812});
  street.blocks.push({x:25.116,z:-10.812,r:.291});
}

export function bicycle(k,paint){
  // Tyres, wheel spokes, two triangular frame sections and a swept bar.
  for(const x of [-.514,.514]){
    const circle=(m,r,width)=>k.tube(m,Array.from({length:28},(_,j)=>{
      const a=TAU*j/28;
      return [x+Math.cos(a)*r,.345+Math.sin(a)*r,0];
    }),width,28,5,true);
    circle(rubber,.329,.018);
    circle(steel,.309,.008);
    for(let j=0;j<16;j++){
      const a=j*TAU/16;
      k.rod(ironPin,[x,.344,j%2?.037:-.037],[x+.312*Math.cos(a),.344+.312*Math.sin(a),0],.0027,3,false);
    }
    k.rod(steel,[x,.345,-.056],[x,.345,.056],.021,8);
  }
  for(const [a,b] of [
    [[-.514,.345],[-.132,.705]],[[-.514,.345],[.016,.31]],
    [[.016,.31],[.385,.682]],[[.016,.31],[-.148,.755]],[[-.132,.705],[.365,.75]]
  ])k.rod(paint,[...a,0],[...b,0],.017,7);
  for(const f of sides)k.rod(paint,[.513,.345,.04*f],[.378,.689,.039*f],.013,7);
  k.rod(chrome,[.387,.68,0],[.297,.948,0],.017,7);
  k.rod(chrome,[-.216,.897,0],[-.089,.604,0],.018,7);
  k.rod(steel,[.015,.309,-.064],[.015,.309,.064],.078,14);
  for(const f of sides){
    k.rod(steel,[.015,.309,.064*f],[.085*f,.309+.125*f,.064*f],.009);
    k.box(black,.085*f,.309+.125*f,.114*f,.065,.022,.132);
    k.tube(steel,[[.298,.946,0],[.329,.927,.138*f],[.332,.974,.218*f],[.267,1.034,.253*f]],.011,8,6);
    k.rod(rubber,[.27,1.033,.252*f],[.142,1.045,.259*f],.018,7);
  }
  k.ellipsoid(rubber,-.176,.88,0,.136,.034,.068,10);
  k.box(white,.394,.741,0,.058,.086,.074,.014);
}
const ironPin=mat(0x989b9c,'satin',.63,.331,.676);
function rack(e,street){
  const k=e.kit(),colors=[0x48957c,0xc84926,0xe1b04b,0x3868a3];
  for(let j=0;j<5;j++){
    const z=(j-2)*.774;
    k.tube(steel,[[-.313,0,z],[-.313,.656,z],[-.254,.732,z],[.237,.731,z],[.312,.657,z],[.311,0,z]],.026,20,7);
    if(j!==2)k.local(.089,0,z+.083,0,b=>bicycle(b,mat(colors[j>2?j-1:j],'enamel',1,.243,.271)),.09);
    k.shade(0,.016,z,2.125,.48,.406);
  }
  const rows=[[23.352,0,24.626,.13],[42.277,0,-29.502,HALF]];
  k.build('Via Lume · cycle stands',street.parent,rows);
  for(const [x,,z,angle]of rows){
    street.blocks.push({x,z,halfX:angle===HALF?1.813:1.1,halfZ:angle===HALF?.914:1.842});
  }
}
export function squareLife(e,street){
  bistro(e,street);
  rack(e,street);
}
