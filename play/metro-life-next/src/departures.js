import {clockAt} from './timetable.js';

const cities=['Varenna','Liora','Westhaven','Solenne','Isola','Bellora','Mistral Bay','Cortavia'];
const concourse=['A1','A3','B2','B5','A4','A7','C3','A2'];
const initials=['AU','AU','LS','EV','AU','LS','EV','AU'];
export function flightsAt(t){
  return cities.map((city,i)=>{
    const first=764+300*i;
    const service=Math.max(0,Math.ceil((t-first)/3600));
    const departure=first+service*3600;
    const left=departure-t;
    return {city,departure,time:clockAt(departure).slice(0,2).join(':'),gate:concourse[i],
      code:initials[i]+' '+(204+31*i+service%12*2),status:left<90?'Closed':left<240?'Final call':left<701?'Boarding':'On time'};
  }).sort((a,b)=>a.departure-b.departure);
}
export const gateAt=t=>flightsAt(t).find(f=>f.gate==='A1');
// Arrivals: a flight lands every quarter hour from one of the same cities. Aurelia Air bags come to belt 1.
const fromCities=['Liora','Varenna','Bellora','Westhaven','Isola','Solenne','Cortavia','Mistral Bay'];
export function arrivalsAt(t){
  const slot=Math.floor((t+600)/900),list=[];
  for(let k=-2;k<4;k++){
    const n=slot+k,landing=n*900-600,left=landing-t,i=((n%8)+8)%8,au=i%2===0;
    list.push({city:fromCities[i],time:clockAt(landing).slice(0,2).join(':'),code:(au?'AU ':i%3?'LS ':'EV ')+(205+n%40*2),
      status:left>0?(left<420?'Landing':'Expected'):left>-900&&au?'Belt 1':'Landed'});
  }
  return list;
}

export function airSigns(add,live,art,{rect,line,label,circle,path,gradient,serif}){
  const base='#112436',chalk='#fff8e8',gold='#ffc156',pale='#a4cbe2',air='#174a93';
  const bird=(c,x,y,s,col)=>{
    c.save();c.translate(x,y);c.scale(s,s);
    path(c,[[0,44],[57,19],[110,-27],[79,27],[0,58]],col);
    path(c,[[17,15],[91,-7],[49,17],[9,26]],col);c.restore();
  };
  add('A1',832,332,(c,w,h)=>{
    rect(c,0,0,w,h,'#142742');
    label(c,'A1',w/2,154,224,chalk,550,'center');
    rect(c,40,h-13,w-80,4,'#9fb2bd');
  },.556,.52,0);
  add('A1-side',532,122,(c,w,h)=>{
    rect(c,0,0,w,h,base);
    label(c,'←',26,52,99,gold,600);
    label(c,'Gate A1',174,59,59,chalk,600);
  },.684);
  live.add('security',704,80,(c,w,h)=>{
    rect(c,0,0,w,h,base);label(c,'↓',20,40,52,gold,600);
    label(c,'Security',66,40,40,chalk,600);
    line(c,[[276,14],[276,66]],'#567387',2);
    label(c,'Lanes 1 · 2',298,40,33,pale,550);
    label(c,'Gate A1 →',w-20,40,33,gold,600,'right');
  },.67);
  add('checkin',844,146,(c,w,h)=>{
    rect(c,0,0,w,h,base);label(c,'↗',34,68,91,gold,600);
    label(c,'Transfers',162,68,68,chalk,600);
    line(c,[[520,25],[520,121]],'#567387',2);
    label(c,'B  ·  C',589,67,75,gold,600);
  },.67);
  add('back',848,178,(c,w,h)=>{
    rect(c,0,0,w,h,base);label(c,'↓',37,82,112,gold,500);
    rect(c,158,32,187,114,'#164984',16);
    label(c,'M1',251,87,78,chalk,650,'center');
    label(c,'City trains',398,84,66,chalk,550);
  },.613);
  add('airline',1136,161,(c,w,h)=>{
    rect(c,0,0,w,h,'#eeede6');
    bird(c,39,58,1.47,air);
    label(c,'AURELIA   AIR',237,79,111,air,600);
    rect(c,235,144,831,5,'#52a3b2');
  },.062,.38,.15);
  add('wing',555,613,(c,w,h)=>{
    rect(c,0,0,w,h,gradient(c,h,'#114182','#0872a5'));
    bird(c,55,262,4.19,chalk);bird(c,171,436,3.4,'#50bfcc');
  },.032,.391,.064);
  add('runway',510,266,(c,w,h)=>{
    rect(c,0,0,w,h,'#24201b');
    label(c,'A1',125,123,141,gold,700,'center');
    rect(c,w/2,0,w/2,h,gold);label(c,'→',381,126,171,base,700,'center');
  },.326);
  add('gateSign',677,185,(c,w,h)=>{
    rect(c,0,0,w,h,base);bird(c,32,66,1.222,chalk);
    label(c,'Aurelia Air',182,73,79,chalk,600);
    label(c,'A1     /     PRIORITY',187,146,24,pale,700);
  },.577);
  add('registrar',360,123,(c,w,h)=>{
    rect(c,0,0,w,h,'#edece8');
    label(c,'AU-293',w/2,59,78,base,700,'center');
  },.051);
  add('cafeMenu',800,562,(c,w,h)=>{
    rect(c,0,0,w,h,'#211c18');
    label(c,'Coffee',45,78,74,chalk,400,'left',381,serif);
    label(c,'K E T T L E    &    C O .',755,85,17,gold,500,'right');
    line(c,[[44,142],[756,142]],'#a28764',2);
    for(const [i,[drink,amount]] of [['Espresso','2.20'],['House white','3.60'],['Cappuccino','3.80'],['Hand brew','4.00'],['Hot chocolate','3.60'],['Tea from Liora','3.00']].entries()){
      label(c,drink,46,189+59*i,33,chalk,500);
      label(c,amount,743,189+59*i,29,gold,500,'right');
    }
  },.497,.61,0);
  add('patisserie',800,562,(c,w,h)=>{
    rect(c,0,0,w,h,'#211c18');
    label(c,'The bakery',45,78,67,chalk,400,'left',422,serif);
    label(c,'B A K E D   D A I L Y',754,85,17,gold,500,'right');
    line(c,[[44,142],[756,142]],'#a28764',2);
    for(const [i,[dish,amount]] of [['Butter croissant','2.80'],['Dark chocolate muffin','3.10'],['Almond crescent','3.40'],['Salted caramel roll','3.30'],['Hazelnut praline','3.75'],['Apricot tart','3.50']].entries()){
      label(c,dish,46,189+59*i,33,chalk,500);
      label(c,amount,743,189+59*i,29,gold,500,'right');
    }
  },.44,.61,0);
  for(const [j,[text,price]] of [['Croissant','2.80'],['Muffin','3.10'],['Almond','3.40']].entries()){
    add('price'+j,240,114,(c,w,h)=>{
      rect(c,0,0,w,h,'#fbf2d5');
      label(c,text,120,34,33,'#301c11',650,'center',213,serif);
      label(c,price,120,83,27,'#6f3921',650,'center');
    },.097,.6,0);
  }
  add('beans',352,435,(c,w,h)=>{
    rect(c,0,0,w,h,'#e3d5b7');circle(c,176,176,107,'#423024');
    label(c,'K',172,173,143,chalk,500,'center',200,serif);
    label(c,'KETTLE   &   CO.',176,332,31,base,650,'center');
    label(c,'HOUSE BLEND   /   250 G',176,385,18,'#805636',600,'center');
  },.125);
  const accent=f=>f.status==='On time'?'#86eab9':f.status==='Boarding'?'#91d8ff':f.status==='Closed'?'#ef907c':gold;
  live.add('gate',992,262,(c,w,h)=>{
    const f=gateAt(art.sim?.t??0);
    rect(c,0,0,w,h,'#122542');label(c,'A1',126,130,130,chalk,600,'center');
    line(c,[[233,38],[233,220]],'#708294',2);
    label(c,f.time+'    '+f.code,280,65,42,'#b6d8ec',600);
    label(c,f.city.toUpperCase(),279,160,78,chalk,600,'left',428);
    label(c,f.status,953,162,43,accent(f),550,'right',208);
  },.903);
  live.add('flights',1392,882,(c,w,h)=>{
    const t=art.sim?.t??0;
    rect(c,0,0,w,h,'#081526');
    rect(c,0,0,w,146,base);
    bird(c,45,64,1.1,gold);label(c,'Departures',224,70,76,chalk,600);
    label(c,clockAt(t).slice(0,2).join(':'),1326,69,64,chalk,450,'right');
    const x=[51,307,718,962,1129];
    ['TIME','DESTINATION','FLIGHT','GATE','STATUS'].forEach((title,j)=>label(c,title,x[j],188,24,pale,550));
    for(const [i,f] of flightsAt(t).entries()){
      const y=262+i*78;
      if(i%2===0)rect(c,0,y-39,w,78,'#112134');
      [f.time,f.city,f.code,f.gate,f.status].forEach((msg,j)=>label(c,msg,x[j],y,j===4?36:41,j===4?accent(f):j===3?gold:chalk,530));
    }
  },.93);
  const tiny=k=>draw=>(c,w,h)=>{c.save();c.scale(k,k);draw(c,w/k,h/k);c.restore()};
  const small=draw=>(c,w,h)=>{c.save();c.scale(.5,.5);draw(c,w/.5,h/.5);c.restore()};
  // the arrivals board by baggage claim (terminal.js), repainted with the clock
  live.add('arrivals2',280,176,tiny(.4)((c,w,h)=>{
    const t=art.sim?.t??0;
    rect(c,0,0,w,h,'#081526');rect(c,0,0,w,140,base);
    bird(c,45,60,1.05,gold);label(c,'Arrivals',224,70,74,chalk,600);
    label(c,clockAt(t).slice(0,2).join(':'),w-40,69,60,chalk,450,'right');
    const x=[51,300,760,1040];
    ['TIME','FROM','FLIGHT','STATUS'].forEach((title,j)=>label(c,title,x[j],184,24,pale,550));
    for(const [i,f] of arrivalsAt(t).entries()){
      const y=258+i*104;
      if(i%2===0)rect(c,0,y-52,w,104,'#112134');
      const col=f.status==='Belt 1'?'#91d8ff':f.status==='Landed'?'#86eab9':f.status==='Landing'?gold:chalk;
      [f.time,f.city,f.code,f.status].forEach((msg,j)=>label(c,msg,x[j],y,j===3?40:46,j===3?col:chalk,530));
    }
  }),.93);
  // the departures flow (terminal.js): the way from the platform, the check-in hall, the arrivals exit, the shop
  live.add('claim',352,49,small((c,w,h)=>{
    rect(c,0,0,w,h,base);rect(c,22,30,40,32,gold,5);rect(c,34,22,16,10,gold,3);
    label(c,'Baggage claim',80,49,40,chalk,600);
    label(c,'Belt 1',w-20,49,34,gold,600,'right');
  }),.67);
  live.add('gateA2',352,84,small((c,w,h)=>{
    rect(c,0,0,w,h,'#142742');
    label(c,'A2',30,90,112,chalk,600);
    label(c,'Bus gate',230,70,40,gold,600);
    label(c,'Cortavia',230,118,32,pale,550);
  }),.67);
  live.add('departures',280,40,small((c,w,h)=>{
    rect(c,0,0,w,h,base);label(c,'↑',22,40,50,gold,600);
    label(c,'Departures',64,40,38,chalk,600);
    label(c,'Check-in',w-20,40,30,pale,550,'right');
  }),.67);
  live.add('checkinHall',352,49,small((c,w,h)=>{
    rect(c,0,0,w,h,base);label(c,'→',22,49,56,gold,600);
    label(c,'Check-in hall',74,49,42,chalk,600);
    line(c,[[396,18],[396,80]],'#567387',2);
    label(c,'Desks 01–03',418,49,32,pale,550);
  }),.67);
  live.add('arrivals',352,49,small((c,w,h)=>{
    rect(c,0,0,w,h,base);label(c,'↓',22,49,56,gold,600);
    rect(c,70,22,82,54,'#164984',9);label(c,'M1',111,50,36,chalk,650,'center');
    label(c,'Exit · City trains',172,49,38,chalk,600);
  }),.67);
  live.add('noentry',352,49,small((c,w,h)=>{
    rect(c,0,0,w,h,'#2a1416');circle(c,48,49,30,'#d8382c');rect(c,30,44,36,10,chalk);
    label(c,'Arrivals only',98,40,34,chalk,600);
    label(c,'Departures: check-in hall ↑',98,74,24,'#e8b9a8',500);
  }),.67);
  live.add('selfCheck',320,46,small((c,w,h)=>{
    rect(c,0,0,w,h,base);bird(c,22,22,.45,chalk);
    label(c,'Self check-in',86,46,38,chalk,600);
    label(c,'Aurelia Air',w-20,46,28,gold,550,'right');
  }),.67);
  live.add('dutyfree',500,46,small((c,w,h)=>{
    rect(c,0,0,w,h,'#141a22');
    label(c,'AURELIA',w/2-170,47,44,'#d9b06a',600,'right');
    label(c,'DUTY  FREE',w/2-140,47,44,chalk,600);
    rect(c,40,h-12,w-80,3,'#d9b06a');
  }),.67);
}
