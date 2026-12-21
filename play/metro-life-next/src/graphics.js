import * as T from '../vendor/three.module.min.js';
import {terminalPrints} from './terminal-art.js';
import {instrumentScreen} from './instruments.js';
import {drawLeaves} from './planting.js';
import { airSigns } from './departures.js';
import { mat } from './materials.js';
import { heritagePrints } from './heritage.js';
import { editions } from './prints.js';
import { STOPS, clockAt, boardAt, lineOf } from './timetable.js';
import { random, TAU, range } from './math.js';

const blue='#10346b',navy='#102645',cream='#fff9ee',cobalt='#1558ab',gold='#ffc14a',coal='#07131e';
const font='"Segoe UI",Arial,sans-serif',serif='Georgia,serif';
function rect(c,x,y,w,h,color,r=0){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}
function line(c,points,color,width=1){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
}
function circle(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function label(c,txt,x,y,size,color=cream,weight=500,align='left',max=1900,f=font){
  c.font=weight+' '+size+'px '+f;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(txt,x,y,max);
}
function roundel(c,x,y,r,color,ink){
  circle(c,x,y,r,color);
  c.save();c.translate(x,y);c.scale(r/100,r/100);
  line(c,[[-62,40],[-12,-51],[7,-51],[60,40]],ink,19);
  line(c,[[-36,13],[15,13]],ink,17);
  c.restore();
}
function badge(c,x,y,h,bg=cream,ink=blue){
  rect(c,x,y,h*1.39,h,bg,h*.15);
  label(c,'M1',x+h*.695,y+h*.486,h*.71,ink,700,'center');
}
function gradient(c,h,top,bottom){
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bottom);return g;
}
function path(c,pts,col) {
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill();
}
class Atlas{
  constructor(size,layer,tall=size) {
    this.size=size;this.tall=tall;this.layer=layer;
    this.canvas=Object.assign(document.createElement('canvas'),{width:size,height:tall});
    this.ctx=this.canvas.getContext('2d',{alpha:false});
    this.texture=new T.CanvasTexture(this.canvas);
    this.texture.flipY=false;this.texture.anisotropy=4;
    this.free=[{x:0,y:0,w:size,h:tall}];this.items={};
  }
  add(key,w,h,draw,glow=.21,rough=.38,metal=.05){
    const S=this.size;
    // Best short-side fit. Keep any unoccupied strips, and prune those
    // contained in larger free rectangles to leave space for small decals.
    const W=w+16,H=h+16;
    const score=r=>Math.min(r.w-W,r.h-H)*S+Math.max(r.w-W,r.h-H);
    const target=this.free.filter(r=>r.w>=W&&r.h>=H).sort((a,b)=>score(a)-score(b))[0];
    if(!target)throw Error('Atlas full at '+key);
    const x=target.x+8,y=target.y+8,right=x+w+8,bottom=y+h+8;
    const next=[];
    for(const r of this.free){
      const b=r.y+r.h,d=r.x+r.w;
      if(r.x>=right||d<=target.x||r.y>=bottom||b<=target.y){next.push(r);continue}
      if(r.x<target.x)next.push({...r,w:target.x-r.x});
      if(r.y<target.y)next.push({...r,h:target.y-r.y});
      if(d>right)next.push({...r,x:right,w:d-right});
      if(b>bottom)next.push({...r,y:bottom,h:b-bottom});
    }
    this.free=next.filter((r,i)=>r.w>32&&r.h>32&&!next.some((s,j)=>i!==j&&
      s.x<=r.x&&s.y<=r.y&&s.x+s.w>=r.x+r.w&&s.y+s.h>=r.y+r.h&&(s.h*s.w>r.w*r.h||i>j)));
    const material={...mat(0xffffff,this.layer,1,rough,metal,glow),rect:[(x+.5)/S,(y+.5)/this.tall,(w-1)/S,(h-1)/this.tall]};
    this.items[key]={x,y,w,h,draw,material};
    this.paint(key);
  }
  paint(key) {
    const {x,y,w,h,draw}=this.items[key],c=this.ctx;
    c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
    c.lineJoin='round';c.lineCap='round';draw(c,w,h);c.restore();
    // Extrude the border into mip padding.
    c.drawImage(this.canvas,x,y,w,1,x,y-5,w,5);
    c.drawImage(this.canvas,x,y+h-1,w,1,x,y+h,w,5);
    c.drawImage(this.canvas,x,y,1,h,x-5,y,5,h);
    c.drawImage(this.canvas,x+w-1,y,1,h,x+w,y,5,h);
    this.texture.needsUpdate=true;
  }
}
function station(c,w,h,s) {
  const old=s.id===1,terminal=s.id===2;
  const ink=old?'#ffde9d':cream;
  rect(c,0,0,w,h,old?'#153e38':terminal?'#122434':{3:'#5a2a18',4:'#1e4326',5:'#0c4a52',6:'#0c4a52',7:'#0c4a52'}[s.id]||'#102f5e');
  if(old){
    c.strokeStyle='#d3ac6e';c.lineWidth=3;c.strokeRect(8,8,w-16,h-16);
    c.strokeRect(15,15,w-30,h-30);
  }
  const r=h*.55;
  if(terminal)badge(c,42,(h-r)/2,r,gold,navy);
  else{
    c.strokeStyle=ink;c.lineWidth=h*.0126;c.strokeRect(h*.18,h*.208,h*.8,h*.59);
    label(c,s.line||'M1',h*.58,h*.48,h*.392,ink,600,'center');
  }
  line(c,[[h*1.25,h*.16],[h*1.25,h*.84]],ink,2);
  label(c,s.name,h*1.46,h*.48,h*.435,ink,old?400:550,'left',w-h*1.7,old?serif:font);
}
function network(c,w,h){
  const seed=random(459);
  rect(c,0,0,w,h,'#efece1');
  c.save();c.translate(w*.44,h*.51);c.rotate(-.42);
  for(let i=-16;i<16;i++)for(let j=-16;j<16;j++){
    rect(c,i*47+4,j*54+3,39,47,seed()<.09?'#c9d7b9':'#e5ddce',3);
    if(seed()<.37)line(c,[[i*47,j*54+25],[(i+1)*47,j*54+25]],'#f9f6ef',4);
  }
  c.restore();
  c.lineWidth=39;c.strokeStyle='#92c5dc';c.beginPath();c.moveTo(0,790);
  c.bezierCurveTo(210,800,170,615,346,563);c.bezierCurveTo(460,532,517,603,690,595);c.stroke();
  const streets=[
    [[-20,540],[121,540],[259,400],[277,252],[359,174],[580,174]],
    [[129,944],[129,696],[315,506],[445,506],[581,364],[581,155]],
    [[308,191],[180,326],[180,603],[403,829],[595,829]],
    [[-30,273],[61,273],[444,660],[444,940]]
  ];
  for(const [i,road] of streets.entries()){
    line(c,road,'#fffefa',13);
    line(c,road,['#a27b57','#779193','#bd907f','#769469'][i],6);
    for(const [x,y] of road)circle(c,x,y,6,cream);
  }
  // The western extension runs down to Kiln Hill from Central Plaza.
  const points=[[70,762],[70,690],[150,610],[254,506],[254,404],[411,247],[535,247]];
  line(c,points,cream,33);line(c,points,cobalt,21);
  for(const [i,[x,y]] of [[4,points[0]],[3,points[2]],[0,points[3]],[1,points[4]],[2,points[6]]]){
    circle(c,x,y,21,navy);circle(c,x,y,14,cream);
    label(c,STOPS[i].name,x+(i===2?21:34),y+(i===2?46:1),27,navy,700,i===2?'right':'left');
  }
  circle(c,254,506,9,'#d24b37');
  // M2, the Harbour Line, from the Central Plaza interchange to the coast.
  const harbour=[[254,506],[360,560],[470,600],[590,640]];
  line(c,harbour,cream,29);line(c,harbour,'#0f6f7a',17);
  for(const [i,[x,y]] of [[6,harbour[2]],[7,harbour[3]]]){
    circle(c,x,y,18,'#0b3f46');circle(c,x,y,11,cream);
    label(c,STOPS[i].name,x+(i===7?-8:0),y+40,23,'#0b3f46',700,i===7?'right':'center');
  }
  circle(c,254,506,27,'#0b3f46');circle(c,254,506,19,cream);circle(c,254,506,9,'#d24b37');
  for(const [name,x,y] of [['GARDENS',105,447],['PORTO',490,741],['ISOLA',311,684],['RIVER LUME',484,551],['QUAY',88,296],['PARK',452,343]])label(c,name,x,y,14,'#71746f',600,'center');
  rect(c,0,0,w,119,navy);badge(c,24,29,60);label(c,'Airport Line',134,54,42,cream,600);
  label(c,'AURELIA   /   RAIL & CITY',137,92,14,'#accfe1',600);
  roundel(c,w-56,57,32,cream,navy);
  rect(c,0,h-162,w,162,cream);
  label(c,'Aurelia Metro',25,h-124,24,navy,700);
  label(c,'Journey information    •    Service runs daily',25,h-88,17,navy);
  label(c,'05:00 – 00:45     /     All stations are step-free',25,h-59,17,navy);
  label(c,'Network edition   04     •     aurelia.city',25,h-23,13,'#637384');
  for(let i=0;i<14;i++)for(let j=0;j<14;j++)if(seed()<.53)rect(c,w-118+6*i,h-128+6*j,6,6,navy);
}
function poster(c,w,h,i) {
  const rng=random(88+i),cx=w*.5;
  if(i===0){
    // Layered screen-print landscape.
    rect(c,0,0,w,h,gradient(c,h,'#edbca4','#fbdca2'));
    circle(c,cx*1.32,h*.383,91,'#ffe7ad');
    for(let j=0;j<5;j++) {
      const points=range(31,k=>[k*w/30,h*(.432+.047*j)+Math.sin(k*.21+j*2)*54-rng()*29+Math.cos(k*.33+j*2)*46]);
      path(c,[[0,h],...points,[w,h]],['#bd7467','#814a59','#523758','#23405a','#0d3046'][j]);
    }
    rect(c,0,h*.72,w,h*.28,gradient(c,h,'#ece6bc','#235679'));
    for(let k=0;k<140;k++)rect(c,rng()*w,h*(.72+rng()*.28),rng()*50+8,1.5,'#ffffff47');
    path(c,[[204,h],[156,h*.94],[274,h*.86],[68,h*.79],[97,h*.79],[317,h*.86],[221,h*.94],[299,h]],'#f7be87');
    label(c,'H I G H   C O U N T R Y',cx,53,16,'#3f3545',700,'center');
    label(c,'Liora',cx,129,118,'#302c44',400,'center',w,serif);
    label(c,'A little further from it all.',cx,211,22,'#433449',500,'center');
    label(c,'AURELIA    •    REGIONAL RAIL',cx,h-32,15,cream,700,'center');
  } else if(i===1) {
    rect(c,0,0,w,h,gradient(c,h,'#0a1834','#143973'));
    for(let j=0;j<137;j++)circle(c,rng()*w,rng()*h,rng()*1.35,'#ffffffa2');
    c.save();c.translate(cx,h*.515);c.rotate(-.48);
    for(let j=0;j<5;j++){
      c.beginPath();c.ellipse(0,0,272-j*18,83+(j*.9),j*.42,0,TAU);
      c.strokeStyle=['#e8b05a','#ffcf8f','#b6daee','#f8dbc9','#c78664'][j];
      c.lineWidth=2.6;c.stroke();
    }
    circle(c,94,57,43,'#f5ad52');circle(c,-95,-120,17,'#e5d7bb');
    c.restore();
    label(c,'ORBIT',cx,111,87,cream,350,'center',w,serif);
    label(c,'A U R E L I A   P L A N E T A R I U M',cx,176,16,'#c2dbeb',600,'center');
    label(c,'TO THE EDGE OF LIGHT',cx,h-108,24,cream,650,'center');
    label(c,'12 March — 18 August',cx,h-67,20,'#e3bd77',500,'center');
  } else if(i===2){
    rect(c,0,0,w,h,'#672823');
    for(let j=0;j<8;j++){
      c.save();c.translate(cx,h*.46);c.rotate(j*TAU/8);
      c.beginPath();c.ellipse(0,-125,65,149,0,0,TAU);c.fillStyle=j%2?'#e15529':'#f1894d';c.fill();c.restore();
    }
    circle(c,cx,h*.46,80,'#ffbb47');circle(c,cx,h*.46,38,'#75392b');
    label(c,'BLOOM',cx,75,95,'#fff5d5',700,'center',w-32,serif);
    label(c,'AT THE CIVIC GARDENS',cx,h-108,28,cream,700,'center');
    label(c,'Spring in Aurelia     /     Open daily',cx,h-65,18,'#ffe0cf',500,'center');
  } else {
    rect(c,0,0,w,h,'#efe3c7');
    circle(c,cx,h*.47,177,'#cc8f63');circle(c,cx,h*.47,160,'#994e2e');
    line(c,[[cx+83,h*.44],[cx+145,h*.44],[cx+145,h*.50],[cx+82,h*.50]],'#fff5e1',31);
    circle(c,cx,h*.47,113,'#fff5e1');circle(c,cx,h*.47,94,'#542511');
    for(let j=0;j<6;j++){circle(c,cx,h*.41+j*16,14+j*7,'#f6ddae');circle(c,cx,h*.41+j*16-8,10+j*7,'#a05423')}
    label(c,'Kettle & Co.',cx,110,71,'#4d2917',400,'center',w-40,serif);
    label(c,'EST.   1984    /    AURELIA',cx,168,17,'#4d2917',700,'center');
    label(c,'A moment of calm',cx,h-149,43,'#4d2917',400,'center',w-40,serif);
    label(c,'Freshly roasted at Terminal A1.',cx,h-88,24,'#6c3f27',500,'center');
  }
}
function dial(c,w,h,old) {
  rect(c,0,0,w,h,old?'#fff1cd':'#fffefa');
  for(let j=0;j<60;j++){
    const theta=j*TAU/60;
    const p=(r)=>[w/2+r*Math.sin(theta),h/2-r*Math.cos(theta)];
    line(c,[p(j%5===0?190:216),p(236)],old?'#573510':navy,j%5===0?11:4);
    if(old&&j%5===0)label(c,String(j===0?12:j/5),...p(158),43,'#573510',500,'center',100,serif);
  }
  roundel(c,w/2,162,28,blue,cream);
  label(c,'A U R E L I A',w/2,345,16,navy,700,'center');
}

import {gardensArt} from './garden-art.js';
import {neighbourhoodArt,changeArt} from './neighbourhood-art.js';
import {traders} from './trade-signs.js';

export class Art {
  constructor(){
    const main=this.main=new Atlas(4096,20);
    // Taller than wide since the western extension's signs joined it.
    const live=this.live=new Atlas(2048,21,2816);
    this.texture=main.texture;this.info=live.texture;
    const add=main.add.bind(main);
    // The western stops' name panels at half resolution: the main atlas is full.
    for(const s of STOPS.filter(q=>q.id<5))add('station'+s.id,s.id>=3?576:1152,s.id>=3?119:238,(c,w,h)=>station(c,w,h,s),.47,.57,0);
    for(let i=0;i<4;i++)add('poster'+i,512,806,(c,w,h)=>poster(c,w,h,i),.74);
    heritagePrints(add,{rect,line,label,circle,path,gradient,serif});
    editions(add,{rect,line,label,circle,gradient,path,roundel,serif});
    add('map',640,950,network,.36);
    for(let i=0;i<2;i++)add('clock'+i,512,512,(c,w,h)=>dial(c,w,h,i),.49);
    add('ticket',512,712,(c,w,h)=>{
      rect(c,0,0,w,h,gradient(c,h,navy,'#266698'));
      roundel(c,61,61,35,cream,navy);label(c,'Aurelia Metro',123,58,36,cream,600);
      label(c,'Tickets',37,167,70,cream,550);
      label(c,'Choose your journey',41,229,26,'#bad2e3');
      for(const [i,item] of ['Single ride','Day pass','Airport express'].entries()){
        rect(c,38,284+94*i,437,76,i===2?gold:cream,6);
        label(c,item,63,319+94*i,28,navy,650);label(c,['2.40','6.00','8.50'][i]+' €',447,320+94*i,24,blue,650,'right');
      }
      label(c,'EN    /    FR    /    IT    /    DE',43,h-75,19,cream,650);
      label(c,'Contactless payment',42,h-34,18,'#b6d5ff');
    },.95);
    add('longmap',1500,220,(c,w,h)=>{
      rect(c,0,0,w,h,'#f5f3e9');badge(c,30,30,80,cobalt,cream);
      label(c,'AIRPORT LINE',29,165,23,blue,700);
      line(c,[[329,122],[1293,122]],cobalt,18);
      const order=STOPS.filter(q=>q.line==='M1').sort((a,b)=>a.z-b.z);
      for(const [i,s] of order.entries()){
        const x=390+i*960/(order.length-1);
        circle(c,x,122,27,blue);circle(c,x,122,16,cream);
        label(c,s.name,x,50,30,navy,650,'center',230);
        label(c,(String(i+1).padStart(2,'0'))+'   •   '+['Plaza','Historic district','Gate A1','Homes & bakery','Park & kilns'][s.id],x,178,19,navy,500,'center',230);
      }
    },.33);
    add('fleet',640,127,(c,w,h)=>{
      rect(c,0,0,w,h,blue);roundel(c,65,63,45,cream,blue);
      label(c,'AURELIA',136,61,56,cream,650);line(c,[[427,24],[427,101]],cream,2);label(c,'M1   041',447,64,43,cream,600);
    },.18);
    add('exit',936,187,(c,w,h)=>{
      rect(c,0,0,w,h,'#112433');
      rect(c,0,0,344,h,gold);
      label(c,'↗  Exit',36,88,86,coal,650);
      label(c,'Tickets   ·   Street',396,94,57,cream,550);
    },.58);
    add('airport',940,203,(c,w,h)=>{
      rect(c,0,0,w,h,'#162736');label(c,'↑',32,87,136,gold,600);
      label(c,'Departures',173,94,78,cream,600);
      label(c,'A1',885,97,111,gold,700,'right');
    },.66);
    add('kettle',1120,201,(c,w,h)=>{
      rect(c,0,0,w,h,'#352117');label(c,'Kettle & Co.',w/2,98,146,'#fff1ce',500,'center',w-28,serif);
    },1.18);
    add('keep',600,95,(c,w,h)=>{
      rect(c,0,0,w,h,'#e5a62b');label(c,'MIND THE GAP',300,44,58,'#382c1e',800,'center');
    },.08);
    add('safety',496,195,(c,w,h)=>{
      rect(c,0,0,w,h,cream);rect(c,0,0,w,74,'#b82e22');
      label(c,'EMERGENCY',20,36,41,cream,750);
      label(c,'Passenger intercom',20,109,30,navy,650);
      label(c,'Press and wait for a reply.',20,154,23,navy);
    },.09);
    add('serial',324,129,(c,w,h)=>{
      rect(c,0,0,w,h,'#d9d8cc');label(c,'AT • C102–77',14,28,29,coal,700);
      const rng=random(771);
      for(let i=0;i<287;i+=rng()*6+2)rect(c,14+i,53,1+rng()*4,42,coal);
      label(c,'INSPECTED   14/06    •    R. LIFT',14,111,13,coal);
    },.05);
    add('paper',402,520,(c,w,h)=>{
      const rng=random(112);
      rect(c,0,0,w,h,'#eae1cc');label(c,'The Aurelia Review',201,44,43,'#382919',650,'center',371,serif);
      line(c,[[14,78],[387,78]],coal,3);
      label(c,'Airport line opens',14,114,35,navy,700);
      label(c,'New route links three districts',15,150,19,coal,500);
      rect(c,14,175,242,150,'#83745c');
      for(let i=0;i<27;i++)rect(c,16+i*8,197+rng()*47,8,80,'#aaa184');
      for(let j=0;j<3;j++)for(let i=0;i<45;i++){
        const py=176+i*7;if(j<2&&py<345)continue;
        rect(c,14+j*127,py,95+rng()*21,2,'#504737');
      }
    },.06);
    add('notice',250,326,(c,w,h)=>{
      rect(c,0,0,w,h,cream);rect(c,0,0,w,112,cobalt);
      label(c,'♿',w/2,53,79,cream,700,'center');
      label(c,'PRIORITY',w/2,155,31,navy,800,'center');
      label(c,'SEATING',w/2,188,31,navy,800,'center');
      label(c,'Please offer this seat',w/2,241,19,navy,500,'center');
      label(c,'to someone who',w/2,266,19,navy,500,'center');
      label(c,'needs it.',w/2,291,19,navy,500,'center');
    },.23);
    add('door',323,67,(c,w,h)=>{
      rect(c,0,0,w,h,'#f9c758');label(c,'←   KEEP CLEAR   →',w/2,32,29,coal,700,'center');
    },.14);
    add('timecard',480,300,(c,w,h)=>{
      rect(c,0,0,w,h,navy);roundel(c,51,54,26,cream,blue);
      label(c,'AURELIA',103,53,37,cream,700);
      label(c,'City Pass',33,148,50,cream,500);
      line(c,[[32,209],[448,209]],gold,6);
      label(c,'ALL ZONES    •    M1    /    001983',33,249,19,cream,500);
    },.12);
    this.sim=null;this.lastUpdate='';
    // One live board slot serves the whole western extension: it is painted
    // for whichever of those stations is nearest the eye (this.west).
    for(const stop of STOPS.filter(q=>q.id<3).concat([{id:'W'}]))live.add('board'+stop.id,1024-32,252,(c,w,h)=>{
      const t=this.sim?.t??0;
      const s=stop.id==='W'?STOPS[this.west??3]:stop;
      const b=lineOf(s).boardAt(s,t);
      rect(c,0,0,w,h,'#07121b');
      rect(c,0,0,w,65,'#122f50');label(c,'1',28,29,40,cream,700);
      label(c,s.name,92,30,35,cream,500);
      label(c,clockAt(t).join(':'),w-31,29,37,cream,600,'right');
      badge(c,24,91,56,s.line==='M2'?'#0f6f7a':cobalt,cream);
      label(c,b.destination.name,132,117,53,'#ffbf5d',600);
      label(c,b.here?'Boarding':b.remaining<=15?'Arriving':Math.ceil(b.remaining/60)+' min',w-26,117,45,'#ffc469',600,'right');
      line(c,[[27,174],[w-27,174]],'#678393',2);
      label(c,b.here?'Departure in '+b.remaining+' s':'All stops     •     Low-floor service',27,209,28,'#bfd6dd');
      label(c,'PLATFORM   01',w-26,209,24,'#8da5b7',600,'right');
    },1.02);
    live.add('dest',992,169,(c,w,h)=>{
      rect(c,0,0,w,h,'#070e13');
      const text=STOPS[this.sim?.routeEnd??2].name.toUpperCase();
      label(c,this.sim?.line||'M1',29,80,109,'#ffb748',700);
      label(c,text,222,82,92,'#ffc163',650,'left',w-250);
      for(let i=1;i<w;i+=7)rect(c,i,0,1.4,h,'#100c0763');
      for(let i=1;i<h;i+=7)rect(c,0,i,w,1.4,'#100c0763');
    },1.9);
    live.add('inside',992,182,(c,w,h)=>{
      const sim=this.sim;
      rect(c,0,0,w,h,'#0d2337');badge(c,23,44,94,cream,blue);
      label(c,sim?.stopped?'NOW AT':'NEXT STATION',194,43,31,'#ffc462',700);
      label(c,(sim?.stopped?sim.stop:sim?.next??STOPS[0]).name,192,114,72,cream,550,'left',770);
    },1.12);
    for(const s of STOPS)if(s.id>=3)live.items['board'+s.id]=live.items.boardW;
    airSigns(add,live,this,{rect,line,label,circle,path,gradient,serif});
    instrumentScreen(live,this,{rect,line,label,circle,path});
    add('leafMass',512,512,drawLeaves,0,.87);
    add('botanica',768,125,(c,w,h)=>{
      rect(c,0,0,w,h,'#203f3a');
      for(const x of [36,w-36])circle(c,x,h*.5,11,'#cfaf70');
      label(c,'THE  GLASSHOUSE',w*.5,h*.5,69,'#ffe8bb',500,'center',656,serif);
      for(const y of [6,h-8])rect(c,0,y,w,2,'#bc9a5c');
    },.43,.31);
    terminalPrints(add,live,this,{rect,line,label,circle,path,serif});
    gardensArt(add,{label,rect,line,circle,badge,serif});
    // The neighbourhood signs are painted at three quarters size to fit.
    const small=(k=.72)=>(key,w,h,draw,...rest)=>live.add(key,Math.round(w*k),Math.round(h*k),(c,W,H)=>{c.scale(k,k);draw(c,W/k,H/k)},...rest);
    neighbourhoodArt(small(),{label,rect,line,circle,serif});
    changeArt(small(.8),{label,rect,circle});
    // The M2's name panels live in the live atlas too (the main one is full).
    for(const s of STOPS.filter(q=>q.id>=5))live.add('station'+s.id,576,119,(c,w,h)=>station(c,w,h,s),.47,.57,0);
    traders(add,live,{label,rect,line,circle,serif});
  }
  get(key){return (this.main.items[key]||this.live.items[key]).material}
  update(sim,eyeZ=0){
    const west=STOPS.filter(q=>q.id>=3).reduce((a,q)=>Math.abs(q.z-eyeZ)<Math.abs(a.z-eyeZ)?q:a).id;
    const k=[Math.floor(sim.t),sim.visit,sim.stopped,west].join();
    if(k===this.lastUpdate)return;
    this.lastUpdate=k;this.sim=sim;this.west=west;
    for(const id of ['board0','board1','board2','boardW','dest','inside','gate','flights','cab','desk0','desk1','desk2','arrivals2'])this.live.paint(id);
  }
}
