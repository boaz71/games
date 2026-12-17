import {random,range,TAU} from './math.js';

// Physical posters in the station and matching cards in the cars. The same
// designs are screen-printed in landscape and portrait formats.
export function editions(add, {rect,line,label,circle,gradient,path,roundel,serif}) {
  const parchment='#ffe6ba', polar='#fff8e4', pine='#123431', ink='#182741';
  const stroke=(c,x,y,w,h,paint,weight=2)=>{
    c.strokeStyle=paint;c.lineWidth=weight;c.strokeRect(x,y,w,h);
  };
  function conservatory(c) {
    const rng=random(537);
    rect(c,0,0,512,806,gradient(c,806,'#224841','#071e21'));
    circle(c,256,337,162,'#d4b277');
    for(let j=0;j<4;j++){
      const r=165-j*17;
      c.beginPath();c.arc(256,335,r,Math.PI,TAU);
      c.lineWidth=4;c.strokeStyle=pine;c.stroke();
    }
    for(let j=-9;j<=9;j++){
      const t=j*.15;
      line(c,[[256,335],[256+Math.sin(t)*165,335-165*Math.cos(t)]],pine,3);
    }
    rect(c,94,334,324,267,'#eec588');
    for(let x=94;x<=420;x+=36)line(c,[[x,335],[x,620]],pine,4);
    for(let y=334;y<=606;y+=68)line(c,[[94,y],[418,y]],pine,4);
    for(let j=0;j<19;j++) {
      const x=26+rng()*460, h=rng()*247+87;
      const col=['#265344','#0b2a2b','#3d6850','#0a2726'][j%4];
      c.save();c.translate(x,601);c.rotate(rng()*.87-.44);
      line(c,[[0,0],[1,-h]],col,3);
      for(let k=1;k<10;k++){
        const a=k/10, y=-h*a;
        for(const f of [-1,1]) {
          const r=15+Math.sin(a*3)*28;
          c.beginPath();c.ellipse(f*r*.762,y-11,r,7+r*.143,-f*.583,0,TAU);c.fillStyle=col;c.fill();
          line(c,[[1,y+7],[f*r*1.47,y-26]],'#e4b86d55',1);
        }
      }
      c.restore();
    }
    rect(c,0,586,512,228,pine);
    label(c,'N I G H T    G A R D E N S',256,67,19,parchment,600,'center');
    label(c,'The Glasshouse',256,125,54,polar,400,'center',465,serif);
    label(c,'After hours',256,637,56,parchment,400,'center',413,serif);
    label(c,'Music among the palms',256,694,24,polar,400,'center');
    label(c,'FRIDAYS    19:30    /    RIVER QUAY',256,745,16,parchment,600,'center');
    for(const x of [20,26])stroke(c,x,x,512-2*x,806-2*x,'#ccb07e',x===20?3:1);
  }
  function fly(c) {
    const rng=random(176);
    rect(c,0,0,512,806,gradient(c,628,'#5698ad','#ffcb99'));
    for(let j=0;j<15;j++)rect(c,520*rng(),178+259*rng(),92+rng()*148,1+rng()*4,'#ffffff4e',10);
    circle(c,332,374,117,'#ffe9a5');
    for(let i=0;i<4;i++){
      const ps=range(22,j=>[j*27,432+52*i-62*Math.sin(j*.37+i*1.896)-48*rng()]);
      path(c,[[0,806],...ps,[566,806]],['#be8078','#a86060','#744856','#3a3451'][i]);
    }
    rect(c,0,567,512,239,gradient(c,762,'#ee9c5c','#183453'));
    for(let j=0;j<177;j++){
      const y=567+rng()*249;
      rect(c,322+(rng()-.5)*(y-535),y,3+rng()*46,2,'#ffcb95a4',2);
    }
    for(let j=0;j<7;j++){
      const x=j*82-28;
      rect(c,x,504,13,84,ink);
      c.beginPath();c.arc(x+48,556,39,Math.PI,TAU);c.lineWidth=12;c.strokeStyle=ink;c.stroke();
    }
    rect(c,0,498,512,19,ink);
    for(let i=0;i<17;i++)rect(c,30*i+2,481,27,13,ink,2);
    c.save();c.translate(246,326);c.rotate(-.405);
    path(c,[[-147,-4],[-174,-45],[-161,-45],[-123,-14],[-14,-12],[-69,-104],[-46,-104],[45,-11],[110,-11],[137,-6],[147,1],[142,7],[119,11],[25,12],[-93,83],[-122,83],[-32,12],[-115,9],[-158,29],[-175,29],[-151,4]],polar);
    rect(c,-114,0,236,3,'#db6339');
    rect(c,113,-7,18,5,ink,2);
    for(let j=-9;j<=9;j++)circle(c,10*j,-4,1.75,ink);
    line(c,[[-185,-12],[-500,-12]],'#fff8e4a9',3);
    line(c,[[-185,8],[-500,8]],'#fff8e4a9',3);
    c.restore();
    label(c,'Varenna',256,80,91,polar,400,'center',465,serif);
    label(c,'O N E    H O U R    A W A Y',256,153,19,polar,650,'center');
    label(c,'AURELIA  AIR',256,702,41,polar,700,'center');
    label(c,'Daily from Terminal A1',256,751,21,polar,500,'center');
  }
  function market(c){
    rect(c,0,0,512,806,'#ebd9b5');
    const crimson='#963629';
    for(let x=-8;x<512;x+=48){
      rect(c,x,0,48,55,x%96===40?crimson:polar,[0,0,24,24]);
    }
    label(c,'SINCE    •    1908',256,112,15,crimson,700,'center');
    label(c,'Old Market',256,175,78,pine,600,'center',450,serif);
    label(c,'Food  ·  Flowers  ·  Antiques',256,244,25,pine,400,'center',430,serif);
    circle(c,256,478,183,'#629093');
    for(const x of [139,256,373]){
      rect(c,x-45,386,90,176,parchment);
      c.beginPath();c.arc(x,389,45,Math.PI,TAU);c.fillStyle=parchment;c.fill();
      circle(c,x,389,30,pine);rect(c,x-30,389,60,150,pine);
      for(let y=415;y<515;y+=22)line(c,[[x-30,y],[x+30,y]],parchment,2);
      line(c,[[x,356],[x,513]],parchment,3);
    }
    rect(c,67,491,378,69,crimson);
    for(let x=71;x<433;x+=25)rect(c,x,491,13,68,polar);
    for(let j=0;j<2;j++)for(let k=0;k<5;k++){
      const x=119+70*k-j*4,y=567+j*45;
      circle(c,x,y,34,pine);circle(c,x,y,31,(j+k)%3?'#d5612e':'#daa447');
      c.beginPath();c.ellipse(x+12,y-29,23,9,-.612,0,TAU);c.fillStyle='#437359';c.fill();
    }
    label(c,'Every Saturday',256,698,42,crimson,500,'center',416,serif);
    label(c,'VIA ORLO    /    7 AM  –  2 PM',256,753,19,pine,700,'center');
    stroke(c,14,7,484,782,pine,2);
  }
  function music(c){
    rect(c,0,0,512,806,'#29213d');
    const colors=['#f46748','#db3c45','#f8cf87','#9ab9ac'];
    for(let i=0;i<57;i++){
      const r=262-i*4.3;
      c.beginPath();c.arc(256,390,r,Math.sin(i*.062),4.896+i*.031);
      c.strokeStyle=colors[Math.floor(i/14)%4];c.lineWidth=1.9;c.stroke();
    }
    for(let i=0;i<9;i++){
      const h=i<4?540-i*99:143+(i-4)*59;
      rect(c,204+i*20,160,10,h,parchment);
    }
    label(c,'AURELIA   /   AUTUMN   SEASON',256,55,18,parchment,600,'center');
    label(c,'Philharmonic',256,110,53,polar,400,'center',449,serif);
    label(c,'D V O Ř Á K',256,712,52,polar,550,'center');
    label(c,'NEW WORLD    ·    LYRIC HALL',256,766,19,parchment,500,'center');
  }
  for(const [i,paint] of [conservatory,fly,market,music].entries()){
    add('poster'+(4+i),512,806,(c,w,h)=>{
      paint(c);
      const rng=random(i*149+316);
      for(let j=0;j<6000;j++)rect(c,rng()*w,rng()*h,1.7,1.7,j%2?'#ffedc118':'#19090011');
    },.665);
  }
  const cards=[
    [pine,parchment,'Night Gardens','Music among the palms   /   Fridays at the Glasshouse'],
    ['#ede0c4','#5b2d16','Kettle & Co.','Fresh coffee at Airport Terminal    ·    Gate A1'],
    ['#284566','#ffe5b1','See Varenna','Fly daily with Aurelia Air    /    AU 204'],
    ['#7a3037',polar,'Old Market','Saturday mornings   ·   Via Orlo   ·   Since 1908']
  ];
  for(const [i,[bg,fg,name,promo]] of cards.entries()){
    add('campaign'+i,896,127,(c,w,h)=>{
      rect(c,0,0,w,h,bg);
      c.save();c.translate(123,62);
      if(i===0)for(let j=0;j<20;j++){
        c.rotate(TAU/20);
        c.beginPath();c.ellipse(0,-64,13,54,0,0,TAU);
        c.strokeStyle=fg;c.lineWidth=2;c.stroke();
      }
      if(i===1){
        circle(c,0,0,94,'#af744a');circle(c,0,0,79,polar);circle(c,0,0,69,'#80452d');
        for(let j=0;j<5;j++){circle(c,0,-32+j*17,12+j*8,parchment);circle(c,0,-38+j*17,9+j*8,'#80452d')}
      }
      if(i===2) {
        circle(c,1,-13,68,'#f4ac68');
        for(let j=0;j<4;j++)path(c,[[-143,74],[-36+27*j,-42+16*j],[142,74]],['#cb725a','#81384a','#453251','#232f4d'][j]);
      }
      if(i===3)for(let j=0;j<9;j++){
        c.rotate(TAU/9);c.beginPath();c.ellipse(0,-37,15,43,0,0,TAU);c.fillStyle=j%2?'#d25432':parchment;c.fill();
      }
      c.restore();
      label(c,name,539,44,51,fg,500,'center',546,serif);
      label(c,promo,539,97,21,fg,550,'center',595);
    },.26,.44,0);
  }
  add('depot',480,255,(c,w,h)=>{
    rect(c,0,0,w,h,'#efe7d3');
    rect(c,0,0,w,106,'#ba3425');
    label(c,'NO ENTRY',w/2,49,66,polar,700,'center');
    label(c,'Staff only',w/2,153,47,ink,600,'center');
    label(c,'Keep this door closed',w/2,214,28,ink,500,'center');
  },.12);
  add('service',768,140,(c,w,h)=>{
    rect(c,0,0,w,h,ink);roundel(c,78,70,44,polar,ink);
    label(c,'M1',160,67,76,polar,650);line(c,[[305,23],[305,117]],'#768599',2);
    label(c,'PLANT   /   EL–06',339,67,46,polar,600);
  },.26);
  add('trackLimit',412,128,(c,w,h)=>{
    rect(c,0,0,w,h,polar);circle(c,64,64,46,'#ba3326');rect(c,33,53,62,22,polar);
    label(c,'No access',141,44,43,ink,700);
    label(c,'End of platform',142,89,28,ink,500);
  },.15);
  add('inspection',256,302,(c,w,h)=>{
    rect(c,0,0,w,h,parchment);rect(c,0,0,w,71,pine);
    label(c,'AURELIA   METRO',16,34,25,polar,650);
    for(const [i,msg] of ['CLASS    CR-41','SERIES   041 / A','DEPOT   ISOLA','YEAR     2025'].entries()){
      label(c,msg,15,99+41*i,22,ink,620);
      line(c,[[15,119+41*i],[240,119+41*i]],ink,1);
    }
    label(c,'CAR  CONTROL   /   ALBA WORKS',13,276,13,ink,700);
  },.03);
}
