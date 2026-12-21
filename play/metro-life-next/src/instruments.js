import {STOPS,clockAt} from './timetable.js';

// Traction and line monitor mounted below the driver's forward field of view.
// Drawn into the shared service board atlas once a second using journey time.
export function instrumentScreen(live,owner,{rect,line,label,circle,path}) {
  const ice='#cee4e5',aqua='#6bedd9',slate='#728ca5',amber='#ffce78';
  const mono='Consolas, monospace';
  live.add('cab',608,352,(c,w,h)=>{
    const sim=owner.sim;
    const stop=sim?.stopped?sim.stop:sim?.next??STOPS[0];
    const speed=Math.abs(sim?.speed||0)*3.6;
    const distance=Math.ceil(Math.abs(stop.z-(sim?.z??0)));
    const direction=sim?.direction??1;
    rect(c,0,0,w,h,'#091827');
    rect(c,0,0,w,47,'#173653');
    rect(c,9,8,58,31,'#a2cdfe',4);
    label(c,'M1',38,25,22,'#10233c',800,'center');
    label(c,'CR-41   /   014',85,24,20,ice,600,'left',220,mono);
    label(c,clockAt(sim?.t??0).join(':'),w-13,24,23,ice,600,'right',190,mono);
    const point=(a,r)=>[151+Math.cos(a)*r,184+Math.sin(a)*r];
    const ang=v=>Math.PI*(.752+1.494*v/80);
    const arc=(a,b,tint,wide)=>{
      c.lineWidth=wide;c.strokeStyle=tint;c.beginPath();c.arc(151,184,111,ang(a),ang(b));c.stroke();
    };
    arc(0,80,'#37536a',10);arc(60,80,'#784854',7);
    if(speed>0)arc(0,speed,aqua,8);
    for(let i=0;i<=80;i+=2){
      const a=ang(i);
      line(c,[point(a,102),point(a,i%10===0?93:99)],ice,i%10===0?3:1);
      if(i%10===0)label(c,String(i),...point(a,80),16,ice,500,'center',29,mono);
    }
    const a=ang(speed);
    path(c,[point(a,112),point(a+.085,62),point(a-.085,62)],amber);
    label(c,String(Math.round(speed)),151,181,68,'#f1fcfa',600,'center',123,mono);
    label(c,'km/h',151,228,21,slate,600,'center');
    const ratio=Math.min(1,Math.abs(sim?.accel||0)/1.43);
    const draw=(sim?.accel||0)*direction>=0;
    for(let j=0;j<20;j++){
      let hue='#20384c';
      if(draw&&j>=10&&j<10+ratio*10)hue=aqua;
      if(!draw&&j<10&&j>=10-ratio*10)hue=amber;
      rect(c,41+j*11,282,9,14,hue,1);
    }
    rect(c,291,60,2,240,'#254561');
    label(c,sim?.stopped?'AT PLATFORM':'APPROACH',315,81,17,slate,700);
    label(c,stop.name,315,116,30,ice,600,'left',274);
    label(c,sim?.stopped?Math.max(0,Math.ceil(sim.departure))+' s':distance+' m',315,162,33,aqua,600,'left',255,mono);
    line(c,[[331,215],[559,215]],'#537993',5);
    const mine=STOPS.filter(q=>q.line===(sim?.line||'M1'));
    const zs=mine.map(q=>q.z),lo=Math.min(...zs),hi=Math.max(...zs),at=z=>331+228*(z-lo)/(hi-lo);
    for(const s of mine){
      const x=at(s.z);
      circle(c,x,215,10,s===stop?ice:slate);circle(c,x,215,5,'#0f2034');
      label(c,s.code,x,245,17,s===stop?ice:slate,700,'center');
    }
    const cursor=at(Math.max(lo,sim?.z??0));
    path(c,[[cursor,205],[cursor-8,192],[cursor+8,192]],amber);
    const state=sim?.warning?'DOORS CLOSING':sim?.doors>.01?'AT PLATFORM':sim?.stopped?'READY':'IN SERVICE';
    circle(c,322,288,7,sim?.warning?amber:aqua);
    label(c,state,342,288,19,sim?.warning?amber:ice,700);
    rect(c,0,312,w,40,'#132f41');
    for(const [j,key]of ['LINE','ATO','CAR 01','CAR 02','CAR 03'].entries()){
      circle(c,23+118*j,332,4,aqua);
      label(c,key,36+118*j,333,16,ice,600);
    }
  },.886);
}
