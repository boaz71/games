// The regulars, brought over from Metro Life (Godot): people of the line with names, work, a home and a destination,
// who say something of their own when you stop by them (E). They are travellers the crowd already moves along their
// timed journeys (crowd.js tags them), so where they are, where they go and when they are out of sight come from
// the same clock as the train. The line guide (T) says where each of them is now.
import {STOPS,clockAt,PERIOD} from './timetable.js';
import {whereNow,newsFor,dayOf,agoWords,friendsOf,moodOf} from './life.js';
import {HOMES} from './homes.js';
import {record} from './arena.js';

export const REGULARS={
  nyx:{name:"Nyx Orlan",role:"Cabin crew, Aurelia Air",home:"Kiln Hill",arena:"Nyx",
    lines:{before:"...evening flight. lisbon. i have done it two hundred and twelve times.",
      riding:"three stops. nineteen windows on this side. i count them.",
      after:"briefing in twenty minutes. sixty-one steps from the platform to the desks. i counted.",
      away:"Nyx is in the air right now.",
      home:"...you found my door. 7 kiln hill. two hundred and twelve tiles on the step. i counted them."},
    hello:"...you again. i remember your face.",
    topics:{work:"cabin crew. twelve years. four thousand three hundred landings. i count them all.",tip:"board at the second door from the front. it stops by the escalators. eleven seconds faster.",line:"the m1 takes two hundred and forty-six seconds for a round. i hear it in my sleep."},
    gift:{name:"Crew coffee voucher",text:"...take this. kettle & co. knows it. a coffee. you have been patient.",effect:"coffee"},
    arenaLines:{met:"...the crypt. you took me {d} times. i took you {k}. i counted.",never:"...you have never come to the crypt. i would remember."}},
  brakk:{name:"Brakk Tamsin",role:"Flower seller, Fiori / 18",home:"Lantern Row",arena:"Brakk",
    lines:{before:"THE VIOLETS COME IN ON THE FRUIT BOAT!!! IF THE M1 IS LATE AGAIN I AM WRITING TO THE MAYOR!!!",
      riding:"OLD MARKET NEXT!!! GET OUT ON THE RIVER SIDE, IT IS QUICKER!!!",
      after:"COME BY THE STALL!!! PRESSED VIOLETS, LIKE THE DAY THE STATION OPENED IN 1908!!!",
      away:"Brakk is at the stall in Market Square.",
      home:"YOU FOUND MY HOUSE!!! 21 LANTERN ROW!!! SMELL THOSE VIOLETS!!! THE BAKERY IS RIGHT THERE!!!"},
    hello:"YOU AGAIN!!! GOOD!!! I REMEMBER EVERYBODY!!!",
    topics:{work:"UP AT FOUR!!! FLOWER BOAT AT FIVE!!! STALL AT SEVEN!!! NOBODY WORKS HARDER!!!",tip:"THE BAKERY ON THE SQUARE THROWS OUT ITS BROKEN LOAVES AT CLOSING!!! FREE!!! DON'T TELL ANYONE!!!",line:"THE M1 WAS FORTY SECONDS LATE ON TUESDAY!!! I HAVE NOT FORGOTTEN!!! I NEVER FORGET!!!"},
    gift:{name:"Pressed violets",text:"FOR YOU!!! PRESSED THIS MORNING!!! DON'T SAY BRAKK NEVER GAVE YOU ANYTHING!!!",effect:""},
    arenaLines:{met:"YOU!!! FROM IRONCRYPT!!! {d} TO {k}!!! I REMEMBER EVERY ROCKET!!! TONIGHT, REMATCH!!!",never:"YOU HAVE NEVER FACED ME IN THE ARENA?!?! COME TONIGHT!!! I'LL BRING ROCKETS!!!"}},
  vesper:{name:"Vesper Moll",role:"Pilot, home from a long day",home:"Observatory Hill",arena:"Vesper",
    lines:{before:"Landed from Vienna at 17:02. Two minutes early. Home is two stops. Noted.",
      riding:"From the cockpit the viaduct is a straight line to the runway. Four point two kilometres exactly.",
      after:"Bread from Pane d’Oro, then sleep. Athens tomorrow, 06:40. I keep notes.",
      away:"Vesper is flying today.",
      home:"3 Observatory Hill. The telescope is for the weather over the runway. Mostly."},
    hello:"Evening. I remember you. I remember everyone. It is in my notes.",
    topics:{work:"Short hops. Vienna, Athens, Lisbon. Sixteen landings a week, every one written down.",tip:"Ask for the left side when you fly out. The river and the three domes pass under the wing at twelve hundred metres.",line:"The M1 is late three percent of the time. I time it. Someone has to."},
    gift:{name:"Window seat note",text:"Show this at desk 01. Left side, by the window. I have arranged it.",effect:"window"},
    arenaLines:{met:"The arena. You got me {d} times, I got you {k}. Over {g} games. It is all in my notes.",never:"We have not met in the arena. Yet. I will be watching for you."}},
  teo:{name:'Teo Varga',role:'Student of architecture',home:'Harbour Gate',
    lines:{before:'I draw the stations. The market vault has the best ribs on the whole line.',
      riding:'Look at the ceiling of the carriage when we come out at the viaduct, the light runs along it.',
      after:'Civic Gardens next. The fountain is my favourite thing to draw in the evening.',
      away:'Teo is at the studio.',
      home:'Welcome to my place! The light on the quay at this hour, look. I am drawing it.'},
    hello:"Oh, hi! Did you look at the ceilings like I said?",
    topics:{work:"Second year. My project is a station that breathes: the roof opens when the train pushes the air out.",tip:"Sit on the right going to the airport. Just after Old Market the wall opens and you see the whole basin.",line:"Every station on the M1 had a different architect. Look at the handrails, none of them match."},
    gift:{name:"Teo's sketch of the platform",text:"I drew you on the platform last week. You did not notice. Keep it.",effect:""}},
  ilse:{name:'Ilse Warrick',role:'Retired signal engineer',home:'Old Market',
    lines:{before:'I worked the signals on this line for thirty years.',
      riding:'Every evening I ride one round, end to end. Listen for the switch at Old Market.',
      after:'The timetable is 246 seconds, you know. I can still hear it.',
      away:'Ilse is resting.'},
    hello:"Good to see you again, young one.",
    topics:{work:"Thirty years in the signal box at Old Market. Levers, then buttons, then screens. The trains never noticed.",tip:"The train waits longest at the airport. If you are late, never run for it at Old Market, it does not wait there.",line:"In the great snow of 1987 the M1 kept running when every road was shut. We slept in the signal box."},
    gift:{name:"Brass signal key",text:"My old signal key. It opens nothing now, but it kept me lucky for thirty years.",effect:""}}
};
const order=['nyx','brakk','vesper','teo','ilse'];
export const TOPICS=[['work','Ask about their work'],['tip','Ask for a tip'],['line','Ask about the line']];

export class Residents{
  constructor(crowd){
    this.people=[];
    // At home: a second figure of the regular at their own door (crowd.js), shown
    // only while their day has them at home and awake.
    this.homes=[];
    for(const a of [...crowd.walkers,...crowd.actors]){
      if(a.homeOf){a.resident=a.homeOf;this.homes.push(a)}
      else if(a.resident&&REGULARS[a.resident])this.people.push(a);
    }
    this.people.sort((a,b)=>order.indexOf(a.resident)-order.indexOf(b.resident));
    this.met=new Map();
    this.checked=-1;
  }
  // Their own lives on the real clock (life.js): off the line when their day takes them elsewhere.
  update(){
    const t=Math.floor(Date.now()/5e3);
    if(t!==this.checked||!this.people[0]?.life){this.checked=t;for(const a of this.people)a.life=whereNow(a.resident)}
    for(const a of this.people){
      if(!a.life.line){a.actor.visible=false;a.offLife=true}
      else if(a.offLife){a.offLife=false;if(a.dest===undefined)a.actor.visible=true}   // (the seated ones: no journey shows them again)
    }
    for(const h of this.homes){
      const l=this.people.find(a=>a.resident===h.resident)?.life||whereNow(h.resident);
      h.atHome=!l.line&&/at home/.test(l.doing)&&!/asleep/.test(l.doing);
      h.actor.visible=h.atHome&&h.street.parent.visible;
    }
  }
  info(a){return REGULARS[a.resident]}
  // Where someone is now, in words.
  where(a){
    const l=a.life||whereNow(a.resident);
    if(!l.line)return l.doing[0].toUpperCase()+l.doing.slice(1)+' · on the M1 again at '+l.back;
    if(!a.actor.visible)return 'Not travelling now';
    if(a.on==null)return a.dest!=null?'On the M1 to '+STOPS[a.dest].name:'On the M1';
    const at=STOPS[a.on].name;
    return a.dest!=null&&a.on!==a.dest?'At '+at+', for the train to '+STOPS[a.dest].name:'At '+at;
  }
  phase(a){
    if(a.homeOf)return 'home';
    if(!a.actor.visible)return 'away';
    if(a.on==null)return 'riding';
    return a.dest!=null&&a.on===a.dest&&a.rode?'after':'before';
  }
  // The closest regular in front of the player, close enough to talk to.
  near(px,pz,yaw){
    let best=null,score=1.9;
    for(const a of [...this.people,...this.homes]){
      if(!a.actor.visible)continue;
      a.actor.getWorldPosition(this.v||=a.actor.position.clone());
      const dx=this.v.x-px,dz=this.v.z-pz,d=Math.hypot(dx,dz);
      const facing=-(dx*Math.sin(yaw)+dz*Math.cos(yaw))/(d||.001);
      if(d<1.9&&facing>.45&&d-.4*facing<score){best=a;score=d-.4*facing;a.cost=score}
    }
    return best;
  }
  // Talking: a greeting that remembers you (trip.friends keeps what each regular has told you between visits).
  talk(a,trip){
    const n=(this.met.get(a.resident)||0)+1;this.met.set(a.resident,n);
    const who=this.info(a),known=trip?.friends?.[a.resident];
    const line=(known||n>1)&&this.phase(a)!=='away'?who.hello+' '+who.lines[this.phase(a)]:who.lines[this.phase(a)];
    // what happened in their life since you last met (or lately, the first time)
    const seen=trip?.seen?.[a.resident],today=dayOf();
    const news=n===1?newsFor(a.resident,seen??null).map(e=>({when:agoWords(e.ago),text:e.text})):[];
    if(trip){trip.seen[a.resident]=today;trip.save()}
    const l=a.life||whereNow(a.resident);
    // their mood (life.js): their day, and the arena against you since you last met here
    const mood=this.mood(a.resident,trip);
    if(trip&&who.arena){const r=record(who.arena);if(r){trip.arenaSeen[a.resident]={k:r.k,d:r.d};trip.save()}}
    return {who,line,times:n,id:a.resident,news,until:a.homeOf?null:l.until,friends:friendsOf(a.resident),mood,home:HOMES[a.resident]};
  }
  mood(id,trip){
    const who=REGULARS[id],r=who?.arena?record(who.arena):null,seen=trip?.arenaSeen?.[id];
    const since=r&&seen?{k:Math.max(0,r.k-seen.k),d:Math.max(0,r.d-seen.d)}:r&&!seen?{k:r.k,d:r.d}:null;
    return moodOf(id,since);
  }
  // Knocking at a regular's door (homes.js): who opens, or where they are instead.
  knock(id){
    const who=REGULARS[id],h=this.homes.find(a=>a.resident===id),l=whereNow(id);
    if(h?.atHome)return {who,home:HOMES[id],open:true};
    return {who,home:HOMES[id],open:false,where:l.line?'out on the M1':l.doing,back:l.line?null:l.back};
  }
  // Ask about one of three topics. Each new topic is one step of friendship; at three they give you something.
  ask(id,topic,trip){
    const who=REGULARS[id];if(!who||!who.topics[topic])return null;
    const heard=trip.friends[id]||=[];
    const fresh=!heard.includes(topic);
    if(fresh)heard.push(topic);
    let gift=null;
    if(heard.length>=TOPICS.length&&!trip.gifts.includes(who.gift.name)){trip.gifts.push(who.gift.name);gift=who.gift}
    trip.save();
    return {line:who.topics[topic],fresh,friendship:heard.length,gift};
  }
}
export {clockAt,PERIOD};
