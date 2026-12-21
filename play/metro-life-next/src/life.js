// The regulars' own lives, on the real clock. Each has a week of their own (work, sleep, the café, the arena):
// they are on the M1 only in the hours their day takes them there, and otherwise the line guide says where they
// are and when they are back. Every real day also leaves something behind - a shift, a quarrel, a kindness -
// worked out from the date alone (the same for every player, nothing runs while nobody plays), so when you come
// back they can tell you what happened while you were away. Pure functions; the clock can be set for tests
// (?now=2026-12-21T10:30 in the address, or life.at).

const EPOCH=Date.UTC(2026,11,1);              // day 0 of their lives in the game: 1 December 2026
export const life={at:null};
try{const q=new URLSearchParams(globalThis.location?.search||'').get('now');if(q&&!isNaN(new Date(q)))life.at=q}catch{}
export function now(){return life.at!=null?new Date(life.at):new Date()}
// days since the epoch in local time, and the hour of the day as a decimal
export function dayOf(d=now()){return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-EPOCH)/864e5)}
export function hourOf(d=now()){return d.getHours()+d.getMinutes()/60}
const weekday=day=>((day+2)%7+7)%7;          // 1 Dec 2026 is a Tuesday (0 = Sunday)

// small seeded random numbers, so a day is the same for everybody
function rand(...k){let h=2166136261;for(const c of k.join('|')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,list)=>list[Math.floor(r()*list.length)];

// A day: [from hour, to hour, what, line?]. line = on the M1 (in the game); the rest are places in their life.
const DAYS={
  nyx(day){
    const flies=[0,1,3,4].includes(((day%7)+7)%7);
    return flies?[[0,9,'asleep at home on Kiln Hill'],[9,12,'at home on Kiln Hill, counting the tiles'],[12,15.5,'',true],[15.5,23,'in the air, Lisbon and back'],[23,24,'',true]]:
      [[0,10,'asleep at home on Kiln Hill'],[10,13,'',true],[13,18,'at the window table in Kettle & Co.'],[18,22,'',true],[22,24,'at home on Kiln Hill']];
  },
  brakk(day){
    return weekday(day)===1?[[0,7,'asleep at home on Lantern Row'],[7,8,'at home on Lantern Row, watering the window boxes'],[8,13,'',true],[13,16,"at the mayor's office, complaining"],[16,21,'',true],[21,23.5,'in IronCrypt Arena'],[23.5,24,'asleep at home on Lantern Row']]:
      [[0,4,'asleep at home on Lantern Row'],[4,6,'at the river, for the flower boat'],[6,7,'at home on Lantern Row, watering the window boxes'],[7,9.5,'',true],[9.5,17,'at the stall in Market Square'],[17,20.5,'',true],[20.5,23,'in IronCrypt Arena'],[23,24,'asleep at home on Lantern Row']];
  },
  vesper(day){
    return day%2===0?[[0,5,'asleep at home on Observatory Hill'],[5,7.5,'',true],[7.5,17,'flying: Athens and back'],[17,20,'',true],[20,22,"at Pane d'Oro, writing notes"],[22,24,'asleep at home on Observatory Hill']]:
      [[0,8,'asleep at home on Observatory Hill'],[8,12,'at home on Observatory Hill, writing notes'],[12,16,'',true],[16,19.5,'in IronCrypt Arena'],[19.5,23,'',true],[23,24,'asleep at home on Observatory Hill']];
  },
  teo(day){
    const w=weekday(day);
    return w===0||w===6?[[0,1,'',true],[1,10,'asleep at home at Harbour Gate'],[10,11,'at home at Harbour Gate, drawing the quay'],[11,19,'',true],[19,24,'drawing the fountain in Civic Gardens']]:
      [[0,1,'',true],[1,8,'asleep at home at Harbour Gate'],[8,10,'',true],[10,16,'at the studio'],[16,21.5,'',true],[21.5,24,'at home at Harbour Gate']];
  },
  ilse(){return [[0,7,'asleep in Old Market'],[7,9.5,'in her garden in Old Market'],[9.5,14,'',true],[14,17,'resting'],[17,23,'',true],[23,24,'asleep in Old Market']]}
};
const clock=h=>{const m=Math.round(h*60)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};

// Where someone is right now in their life: {line, doing, until, back (next hour on the M1, or null)}.
export function whereNow(id,d=now()){
  const day=dayOf(d),h=hourOf(d),plan=DAYS[id]?.(day);
  if(!plan)return {line:true,doing:'',until:null,back:null};
  const i=plan.findIndex(b=>h>=b[0]&&h<b[1]),b=plan[i]||plan.at(-1);
  if(b[3])return {line:true,doing:'',until:clock(b[1]),back:null};
  let back=plan.slice(i+1).find(x=>x[3])?.[0],tomorrow=false;
  if(back==null){back=DAYS[id](day+1).find(x=>x[3])[0];tomorrow=true}
  return {line:false,doing:b[2],until:clock(b[1]),back:(tomorrow?'tomorrow ':'')+clock(back)};
}

// What a day left behind. Each regular has a few things that can happen to them; some days two of them meet.
const OWN={
  nyx:[[17,'counted {n} landings. four thousand {L} now.'],[14,'a passenger cried at take-off. i held her hand for nineteen minutes.'],
    [20,'lisbon was fogged in. we circled eleven times. i counted.'],[11,'found a coin on the platform. 1908. i kept it.'],[16,'the m1 was two seconds late. nobody noticed but me.']],
  brakk:[[18,'SOLD {n} BUNCHES!!! A RECORD!!! WELL, A RECORD FOR A {W}!!!'],[9,'THE FLOWER BOAT WAS LATE!!! I WROTE TO THE MAYOR!!! TWICE!!!'],
    [22,'WON FOUR ROUNDS IN A ROW IN THE ARENA LAST NIGHT!!! ROCKETS!!!'],[13,'A PIGEON STOLE A WHOLE TULIP!!! I CHASED IT TO OLD MARKET!!!'],[17,'RAIN ALL AFTERNOON!!! NOT ONE VIOLET SOLD!!! NOT ONE!!!']],
  vesper:[[16,'Athens and back. Landed {n} minutes early. Noted.'],[18,'A gust on final at Vienna. Smooth anyway. It is in the notes.'],
    [21,'Filled notebook number {N}. Started number {N1}.'],[12,'The M1 was late again. Three percent. Still three percent.'],[19,'Lost in the arena. Twice. That is in the notes too.']],
  teo:[[15,'My tutor liked the breathing roof! Well, she said "interesting".'],[18,'I drew the Old Market vault for three hours. Got the ribs right this time.'],
    [20,'Fell asleep on the M1 and rode to the airport. Twice.'],[11,'Spilled coffee on the station drawing. Started again.'],[17,'Someone on the platform asked if they could buy a sketch!']],
  ilse:[[12,'Heard the switch at Old Market click wrong. I told the young ones.'],[9,'My tomatoes are finally red.'],
    [19,'Rode two rounds instead of one. The evening was too nice.'],[15,'Found my old timetable from 1987 in a drawer.'],[20,'A child asked me what the signals mean. We talked for an hour.']]
};
// How each of those days leaves them: +1 a good day, -1 a bad one (same order as OWN).
const OWN_MOOD={nyx:[0,1,-1,1,0],brakk:[1,-1,1,-1,-1],vesper:[1,0,0,-1,-1],teo:[1,1,-1,-1,1],ilse:[-1,1,1,1,1]};
const PAIRS=[['brakk','vesper'],['nyx','ilse'],['teo','ilse'],['brakk','teo'],['nyx','vesper'],['vesper','ilse'],['brakk','nyx']];
const NAMES={nyx:'Nyx',brakk:'Brakk',vesper:'Vesper',teo:'Teo',ilse:'Ilse'};
// [good, bad] for each pair, from each side: what A says about B
const MEET={
  'brakk|vesper':[['VESPER BOUGHT VIOLETS!!! FOR NOBODY, VESPER SAYS!!! HA!!!','Brakk gave me violets. I wrote down the date.'],['VESPER SAYS MY SHOUTING IS "NOTED"!!! NOTED!!!','Brakk shouted at me about the late train. As if I drive it.']],
  'nyx|ilse':[['ilse and i counted trains together. forty-one. she was right about the switch.','Nyx sat with me and counted trains. A good quiet girl.'],['ilse said i count too much. there is no such thing.','Nyx would not stop counting the trains out loud.']],
  'teo|ilse':[['Ilse told me about the snow of 1987. I drew her in the signal box!','Teo drew me. I look like a general.'],['Ilse says my station would never pass the fire rules.','Teo wants a roof that breathes. Roofs should keep still.']],
  'brakk|teo':[['TEO DREW MY STALL!!! I HUNG IT UP!!! EVERYBODY STOPS TO LOOK!!!','Brakk hung my drawing on the stall! With a clothes peg.'],['TEO SAT ON MY TULIPS!!! ART STUDENTS!!!','I sat on some tulips. Brakk is still shouting.']],
  'nyx|vesper':[['vesper flew me home from lisbon. the landing was perfect. i counted the bumps. none.','Nyx was in my cabin today. Excellent crew. Noted.'],['vesper corrected my count. vesper was wrong.','Nyx counted the bumps on my landing. Out loud.']],
  'vesper|ilse':[['Ilse checked my M1 lateness numbers. They hold. Good.','Vesper showed me a notebook full of train times. My kind of person.'],['Ilse says three percent is not late. It is late.','Vesper says the M1 is late. In my day it was never late.']],
  'brakk|nyx':[['NYX BROUGHT ME A COFFEE!!! WITHOUT SAYING A WORD!!! FRIENDS!!!','brakk gave me a flower. i counted the petals. thirty-four.'],['NYX COUNTS MY FLOWERS EVERY TIME!!! I KNOW HOW MANY I HAVE!!!','brakk is loud. i measured. ninety-one decibels.']]
};
const WORDS=['TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY','MONDAY'];

// Everything a day left: [{who, hour, text}] (text in their own voice; a meeting gives one line to each side).
export function eventsOn(day){
  const out=[];
  for(const id of Object.keys(OWN)){
    const r=rand('own',id,day);
    if(r()<.55)continue;                          // a quiet day
    const entry=pick(r,OWN[id]),[hour,text]=entry,mood=OWN_MOOD[id][OWN[id].indexOf(entry)];
    out.push({who:id,hour,mood,text:text.replace('{n}',id==='brakk'?40+Math.floor(r()*140):id==='nyx'?2+Math.floor(r()*3):1+Math.floor(r()*9))
      .replace('{L}',300+Math.floor(day*2.6)).replace('{W}',WORDS[((day%7)+7)%7]).replace('{N}',212+Math.floor(day/9)).replace('{N1}',213+Math.floor(day/9))});
  }
  const r=rand('pair',day);
  if(r()<.6){
    const [a,b]=pick(r,PAIRS),good=r()<.5+.08*(bond(a,b,day-1)),k=a+'|'+b,[sa,sb]=MEET[k][good?0:1],hour=12+Math.floor(r()*9);
    out.push({who:a,hour,text:sa,with:b,good,mood:good?1:-1},{who:b,hour,text:sb,with:a,good,mood:good?1:-1});
  }
  return out;
}
// How two of them get on, from every meeting so far (-3 .. 3).
const bonds=new Map();
export function bond(a,b,day){
  if(day<0)return 0;
  const k=[a,b].sort().join('|')+'@'+day;
  if(bonds.has(k))return bonds.get(k);
  // walk forward from the last remembered day (no deep recursion)
  let start=day;while(start>0&&!bonds.has([a,b].sort().join('|')+'@'+(start-1)))start--;
  let v=start>0?bonds.get([a,b].sort().join('|')+'@'+(start-1)):0;
  for(let d=start;d<=day;d++){
    const m=eventsOn(d).find(e=>e.who===a&&e.with===b);
    if(m)v=Math.max(-3,Math.min(3,v+(m.good?1:-1)));
    bonds.set([a,b].sort().join('|')+'@'+d,v);
  }
  return v;
}
// What `id` has to tell you since `since` (a day number; null = never met): up to two things, the newest first.
export function newsFor(id,since,d=now()){
  const today=dayOf(d),h=hourOf(d),out=[];
  const from=since==null?today-1:Math.max(since,today-6);
  for(let day=today;day>=from&&out.length<2;day--){
    const list=eventsOn(day).filter(e=>e.who===id&&(day<today||e.hour<=h)&&(since==null||day>since));
    for(const e of list.reverse()){if(out.length<2)out.push({...e,day,ago:today-day})}
  }
  return out;
}
// Their mood now (step 3): what today and yesterday left them with, and, on the
// IronCrypt server, how the arena went against you since you last met in the city
// (arena: {k: their kills on you, d: yours on them} since then, or null).
const MOODS={
  nyx:{up:'...a good day. i counted nothing that went wrong.',down:'...not a good day. i stopped counting at eleven.',
    won:'...the crypt. {k} to {d}. i counted every one. you were slow.',lost:'...{d} to {k}. you were fast. i will count better.'},
  brakk:{up:'WHAT A DAY!!! EVERYTHING SMELLS OF VIOLETS!!!',down:'BAD DAY!!! DON\'T ASK!!! ACTUALLY ASK!!! NO, DON\'T!!!',
    won:'{k} TO {d}!!! I GOT YOU {k} TIMES!!! I TOLD THE WHOLE MARKET!!!',lost:'{d} TO {k}?!?! YOU GOT LUCKY!!! REMATCH TONIGHT!!! ROCKETS!!!'},
  vesper:{up:'A good day. Everything went according to the notes.',down:'A poor day. I have written it down and closed the book.',
    won:'{k} to {d} in the arena. A clean result. Noted.',lost:'You beat me {d} to {k}. I have studied the notes. It will not happen twice.'},
  teo:{up:'Today was great! I drew all afternoon and nothing went wrong.',down:'Ugh, one of those days. Even my pencil broke.'},
  ilse:{up:'A fine day, young one. The trains ran like clockwork.',down:'My knees and the switch at Old Market. Both creaking today.'}
};
export function moodOf(id,arena=null,d=now()){
  const today=dayOf(d),h=hourOf(d);
  let score=0;
  for(const e of eventsOn(today))if(e.who===id&&e.hour<=h)score+=e.mood||0;
  for(const e of eventsOn(today-1))if(e.who===id)score+=.5*(e.mood||0);
  const m=MOODS[id]||{};
  if(arena&&(arena.k||arena.d)&&m.won){
    const won=arena.k>arena.d,even=arena.k===arena.d;
    score+=even?0:won?2:-2;
    const line=(even?m.up:won?m.won:m.lost).replaceAll('{k}',arena.k).replaceAll('{d}',arena.d);
    return {score,word:won?'proud after the arena':even?'even with you in the arena':'sore after the arena',line,arena:true};
  }
  const word=score>=.5?'in a good mood':score<=-.5?'in a bad mood':'calm';
  return {score,word,line:score>=.5?m.up:score<=-.5?m.down:'',arena:false};
}
export function agoWords(n){return n===0?'today':n===1?'yesterday':n+' days ago'}
export function friendsOf(id,d=now()){
  const day=dayOf(d);
  return Object.keys(NAMES).filter(o=>o!==id).map(o=>({name:NAMES[o],v:bond(id,o,day)})).filter(f=>f.v).sort((x,y)=>y.v-x.v);
}
export {clock,NAMES};
