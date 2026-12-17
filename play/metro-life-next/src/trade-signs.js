export function traders(add,live,{label,rect,line,circle,serif}){
  const cream='#ffe8be',ink='#143934';
  add('marketHall',806,138,(c,w,h)=>{
    rect(c,0,0,w,h,ink);
    for(const y of [7,h-10])rect(c,0,y,w,3,'#cb9151');
    for(const x of [38,w-38]){
      circle(c,x,69,20,'#cc975c');circle(c,x,69,13,ink);
      line(c,[[x-10,70],[x+10,70]],cream,4);
    }
    label(c,'MARKET  SQUARE',403,65,76,cream,460,'center',659,serif);
  },.58,.451);
  const colors=['#742e26','#214834','#473152','#1d3852','#594332','#205252'];
  for(const [i,name]of ['Pane d’Oro','Verde','Fiori  /  18','La Darsena','Spezia','Via Orlo'].entries()){
    live.add('merchant'+i,299,76,(c,w,h)=>{
      rect(c,0,0,w,h,colors[i]);
      c.lineWidth=1.7;c.strokeStyle='#c38f51';c.strokeRect(4,4,w-8,h-8);
      label(c,name,w*.5,h*.459,45,cream,460,'center',268,serif);
    },.38);
  }
  live.add('orlo',306,91,(c,w,h)=>{
    rect(c,0,0,w,h,'#164056');rect(c,5,5,w-10,h-10,cream);rect(c,8,8,w-16,h-16,'#164056');
    label(c,'VIA   ORLO',w*.5,h*.478,39,cream,550,'center',w-29,serif);
  },.235);
  for(const [i,t] of ['2,50','1,80','3,20','4,90'].entries()){
    add('price'+i,105,52,(c,w,h)=>{
      rect(c,0,0,w,h,'#1c2c25');
      label(c,t,w*.5,h*.439,36,'#fff6df',410,'center',w-12,serif);
    },.374);
  }
}
