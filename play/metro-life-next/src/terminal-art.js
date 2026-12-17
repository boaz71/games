import {flightsAt} from './departures.js';
import {random} from './math.js';

export function terminalPrints(add,live,art,{rect,label,line,circle,path,serif}){
  const forest='#173c36',gold='#ecd29d',paper='#fff5d9',sky='#a3daf2',ink='#122637';
  const book=(c,x,y,s,tint)=>{
    c.save();c.translate(x,y);c.scale(s,s);
    path(c,[[-65,-21],[-5,6],[-5,19],[-65,-8]],tint);
    path(c,[[65,-21],[5,6],[5,19],[65,-8]],tint);
    path(c,[[-47,-43],[-5,-17],[-5,-3],[-47,-30]],tint);
    path(c,[[47,-43],[5,-17],[5,-3],[47,-30]],tint);c.restore();
  };
  add('folio',628,162,(c,w,h)=>{
    rect(c,0,0,w,h,forest);
    book(c,91,86,1,gold);
    label(c,'Folio',193,60,99,paper,550,'left',391,serif);
    label(c,'B O O K S    &    J O U R N A L S',197,129,21,gold,600,'left',406);
    line(c,[[426,65],[603,65]],gold,1.6);
  },.79,.4,.04);
  const cities=['LUME','Varenna','Solenne','AURELIA'];
  for(let i=0;i<4;i++)add('read'+i,159,224,(c,w,h)=>{
    const rng=random(169+i);
    const dark=['#1d413d','#223b4c','#592718','#1d3143'][i];
    const warm=['#d5ba7e','#e8946b','#ecba58','#80b4b6'][i];
    rect(c,0,0,w,h,dark);
    rect(c,8,8,w-16,h-16,warm,1);
    circle(c,98,93,29,paper);
    for(let j=0;j<3;j++){
      const a=104+j*18;
      let pts=[[8,h-8],[8,a]];
      for(let x=8;x<=152;x+=11)pts.push([x,a+25*Math.sin(x*.032+j*2.04)+rng()*10]);
      pts.push([w-8,a],[w-8,h-8]);path(c,pts,[dark,'#69847b',dark][j]);
    }
    for(let j=0;j<11;j++){
      const x=rng()*136+11,base=157+rng()*20;
      rect(c,x,base,2+rng()*7,1,paper);
    }
    label(c,cities[i],80,37,34,dark,700,'center',132,serif);
    label(c,'C I T Y    G U I D E S',80,h-28,11,paper,700,'center',131);
  },.155,.63,0);
  add('travelDesk',624,129,(c,w,h)=>{
    rect(c,0,0,w,h,ink);
    circle(c,59,64,36,'#ffc353');label(c,'i',59,65,58,ink,800,'center',58,serif);
    label(c,'Travel information',123,62,52,paper,600,'left',474);
  },.681);
  add('baggage',564,131,(c,w,h)=>{
    rect(c,0,0,w,h,ink);
    rect(c,45,29,36,39,gold,5);rect(c,51,36,24,34,ink,2);rect(c,26,45,74,53,gold,7);
    rect(c,42,48,4,47,ink);rect(c,81,48,4,47,ink);
    label(c,'Bag drop',134,66,68,paper,600,'left',359);
    label(c,'↑',503,63,81,gold,600,'center');
  },.82);
  for(let i=0;i<3;i++)live.add('desk'+i,594,177,(c,w,h)=>{
    const flight=flightsAt(art.sim?.t??0).find(q=>q.gate===['A1','A3','A4'][i]);
    rect(c,0,0,w,h,'#11345d');
    rect(c,0,0,129,h,'#085477');
    label(c,'0'+(i+1),66,89,77,paper,600,'center',112);
    label(c,flight.code+'    /    '+flight.time,151,37,31,sky,600);
    label(c,flight.city,151,108,65,paper,600,'left',335);
    label(c,flight.gate,531,109,39,gold,650,'center');
    rect(c,148,159,424,4,'#51c7ce');
  },.856);
}
