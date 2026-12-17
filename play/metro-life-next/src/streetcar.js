import {mat,white,glass,black,iron,steel,light,rubber,brass,chrome} from './materials.js';
import {seq,sides,HALF} from './math.js';

const teal=mat(0x21655d,'enamel',1.178,.284,.493),trim=mat(0xf1d79e,'enamel',1,.361,.272);
const charcoal=mat(0x282825,'polymer',.617,.59,.231);
const shade=mat(0x283238,'',1,.137,.294);
const dome=mat(0x6f7874,'satin',1.371,.479,.62);
const marker=light(0xfff0cf,3.468),amber=light(0xffad42,1.482);
export const streetCarAt=t=>-102+((t+13.75)%40+40)%40*5.1;

function boulevard(e,street){
  const k=e.kit(),asphalt=mat(0x777575,'cement',5.816,.721,.06),paver=mat(0x999084,'stone',1.31,.697,.124);
  k.floor(asphalt,51.232,-.137,0,9.67,211);
  k.box(paver,56.028,-.114,0,.257,.256,195);
  k.floor(paver,62.233,0,0,12.29,197);
  for(const x of [49.15,53.03]){
    k.floor(paver,x,-.129,0,2.841,211);
    for(const f of sides){
      k.box(rubber,x+.72*f,-.119,0,.172,.015,211);
      k.box(steel,x+.736*f,-.107,0,.066,.011,211);
    }
    k.rod(charcoal,[x,5.186,-108],[x,5.186,108],.015,6,false);
  }
  const p=e.kit();
  p.lathe(dome,0,0,0,[[-.178,.16],[.46,.139],[.613,.111],[5.487,.069],[5.617,.051]],10);
  p.rod(iron,[0,5.298,0],[5.454,5.298,0],.034,6,false);
  p.rod(iron,[0,4.49,0],[2.67,5.296,0],.023,6,false);
  for(const x of [1.424,5.305]){
    p.rod(black,[x,5.168,0],[x,5.328,0],.054,8);
    p.rod(iron,[x,5.188,0],[x+.244,5.188,0],.02,6,false);
  }
  p.build('Via Lume · trolley wires',street.parent,seq(-84,84,21).map(z=>[47.723,-.002,z]));
  for(const f of sides){
    // Foot of the tramway bends behind the distant buildings.
    k.box(paver,51.11,-.143,f*83.728,10.272,.18,28.421);
    k.box(charcoal,51.349,1.963,f*88.014,14.363,5.012,.446);
    k.box(granite,51.419,5.041,f*87.874,16.141,1.322,2.491);
    for(const u of sides)k.box(granite,51.411+6.108*u,2.129,f*87.349,1.994,4.676,2.137);
  }
  k.build('Via Lume · embedded rails',street.parent);
}
const granite=mat(0x9f9184,'stone',2.317,.717);

export function tramway(e,street){
  boulevard(e,street);
  const tram=e.group('Aurelia · T4',street.parent);
  const k=e.kit();
  for(const f of sides)k.local(0,0,f*4.895,f>0?0:Math.PI,b=>{
    const len=9.262;
    b.box(teal,0,.829,0,2.392,.995,len,.168);
    b.box(black,0,1.997,0,2.37,1.571,len-.034,.14);
    b.box(trim,0,2.909,0,2.421,.366,len+.004,.156);
    b.box(teal,0,3.074,0,2.383,.236,len-.014,.111);
    b.box(dome,0,3.197,0,2.077,.279,len-.22,.134);
    b.box(dome,0,3.408,.009,1.668,.219,3.541,.063);
    for(let i=0;i<8;i++)b.box(iron,0,3.518,-1.312+i*.336,1.173,.042,.174);
    b.box(charcoal,0,.273,0,1.842,.322,len-.235,.063);
    for(const side of sides){
      b.local(side*1.196,0,0,side*HALF,c=>{
        c.box(steel,0,.407,0,len-.42,.092,.067);
        c.box(brass,0,1.097,0,len-.32,.024,.047);
        c.box(trim,0,1.197,0,len-.369,.076,.042);
        c.box(teal,0,2.852,0,len-.284,.048,.042);
        for(const x of [-3.758,-.993,.163,1.319,4.028]){
          const w=x>3?.662:1.074;
          c.panel(trim,x,2.003,-.005,w,1.372,.044,.109,3);
          c.face(black,x,2.003,.023,w-.096,1.269,.092,3);
          c.face(shade,x,2.003,.03,w-.134,1.211,.094,3);
          c.face(glass,x,2.003,.038,w-.146,1.211,.093,3);
          c.box(steel,x,2.31,.043,w-.117,.033,.019);
          c.box(amber,x,2.492,.041,w-.286,.021,.007);
        }
        for(const x of [-2.38,2.796]){
          c.panel(rubber,x,1.572,.041,1.552,2.343,.052,.094,3);
          for(const d of sides){
            c.panel(teal,x+.375*d,1.572,.077,.718,2.217,.032,.024,2);
            c.panel(black,x+.375*d,1.89,.1,.569,1.406,.022,.08,3);
            c.face(shade,x+.375*d,1.89,.12,.517,1.321,.061,3);
            c.face(glass,x+.375*d,1.89,.128,.517,1.321,.061,3);
            c.box(white,x+.375*d,.891,.107,.543,.047,.014);
          }
          c.box(marker,x,.469,.114,1.487,.027,.029);
        }
        c.face(e.art.get('tramSign'),.166,2.344,.057,1.046,.211);
        c.face(e.art.get('cityMetro'),-.04,.799,.023,.466,.466,.233);
      });
      for(const z of [-3.208,-2.095,2.091,3.204]){
        b.rod(black,[.788*side,.327,z],[1.122*side,.327,z],.342,18);
        b.rod(iron,[1.122*side,.327,z],[1.146*side,.327,z],.217,14);
        b.rod(steel,[1.146*side,.327,z],[1.168*side,.327,z],.104,12);
      }
      b.box(trim,side*1.071,1.952,4.487,.119,1.496,.244,.028);
      b.panel(black,side*.789,.854,4.615,.433,.258,.094,.089);
      b.face(f>0?marker:light(0xdd2515,1.875),side*.789,.889,4.666,.318,.091,.044);
      b.face(amber,side*.789,.78,4.666,.182,.034,.014);
    }
    b.shade(0,.018,0,4.536,13.731,.835);
    b.face(shade,0,2.01,4.621,2.082,1.546,.146);
    b.face(glass,0,2.01,4.637,2.062,1.54,.146);
    b.face(e.art.get('tramSign'),0,2.508,4.666,1.514,.302);
    b.rod(black,[-.672,1.312,4.65],[.205,1.845,4.669],.019);
    b.rod(black,[-.241,1.414,4.674],[.654,2.128,4.674],.023);
    b.box(iron,0,.459,4.57,2.189,.175,.229,.077);
    b.box(black,0,.24,4.63,1.579,.24,.196,.054);
  });
  for(const z of seq(-.306,.306,.076))k.box(charcoal,0,1.785,z,2.21,2.618,.051,.021);
  for(const f of sides){
    const x=.571*f;
    k.rod(iron,[x,3.417,-1.71],[x,4.651,-3.198],.048,7);
    k.rod(black,[x,4.651,-3.198],[x,5.258,-1.484],.029,7);
  }
  k.rod(black,[-.97,5.256,-1.484],[.97,5.256,-1.484],.046,8);
  k.build('T4 · green enamel and ivory',tram).traverse(m=>m.userData.moving=true);
  street.motion.push(t=>{
    const z=streetCarAt(t);
    tram.visible=Math.abs(z)<98.64;
    tram.position.set(49.15,-.095,z);
  });
}
