// The regulars, brought over from Metro Life (Godot): people of the line with names, work, a home and a destination,
// who say something of their own when you stop by them (E). They are travellers the crowd already moves along their
// timed journeys (crowd.js tags them), so where they are, where they go and when they are out of sight come from
// the same clock as the train. The line guide (T) says where each of them is now.
import {STOPS,clockAt,PERIOD} from './timetable.js';

export const REGULARS={
  nyx:{name:'Nyx Orlan',role:'Cabin crew, Aurelia Air',home:'Civic Gardens',
    lines:{before:'Evening flight to Lisbon tonight. I always take the M1 out, the shuttle bus makes me late.',
      riding:'Three stops and I am at work. Fifteen years of this view and I still look out at the bridge.',
      after:'Briefing in twenty minutes. If you are flying with us, the coffee at Kettle is better than ours.',
      away:'Nyx is in the air right now.'},
    hello:"You again! Still finding your way around the line?",
    topics:{work:"Twelve years with Aurelia Air. The best part is the hour before landing, when the whole cabin goes quiet.",tip:"Board at the second door from the front. At the airport it stops right by the escalators.",line:"My grandmother took the first M1 to the airport, when there were only propeller planes. She wore gloves for it."},
    gift:{name:"Crew coffee voucher",text:"Take this. Kettle &amp; Co. knows it. Your next coffee there is on me.",effect:"coffee"}},
  brakk:{name:'Brakk Tamsin',role:'Flower seller, Fiori / 18',home:'Central Plaza',
    lines:{before:'The violets come in on the fruit boat. I go down to the market every afternoon to press them.',
      riding:'Old Market next. Mind you get out on the river side, it is quicker up the steps.',
      after:'Come by the stall. Pressed violets, the way the station opened in 1908.',
      away:'Brakk is at the stall in Market Square.'},
    hello:"Ah, my customer from the platform!",
    topics:{work:"Up at four for the flower boat, at the stall by seven. My hands smell of violets until midnight.",tip:"At Market Square the bakery puts its broken loaves in a basket at closing. Free, if you are there in time.",line:"Before the M1, flowers went by cart over the old bridge. Half of them were wilted by the time they reached the square."},
    gift:{name:"Pressed violets",text:"For you. Pressed this morning. Keep them in your guide.",effect:""}},
  vesper:{name:'Vesper Moll',role:'Pilot, home from a long day',home:'Old Market',
    lines:{before:'Landed from Vienna an hour ago. Home is above the market, two stops.',
      riding:'I fly over this line every evening. From up there the Lume is a ribbon of light.',
      after:'Bread from Pane d’Oro, then sleep. Tomorrow is Athens.',
      away:'Vesper is flying today.'},
    hello:"Hello again, fellow traveller.",
    topics:{work:"Short hops, mostly. Vienna, Athens, Lisbon. Sixteen landings a week, and no two are the same.",tip:"Ask for a window on the left when you fly out. The river and the three domes pass right under the wing.",line:"From the cockpit the M1 viaduct points straight at the runway. On foggy mornings we line up on it."},
    gift:{name:"Window seat note",text:"Show this at desk 01. They will put you by a window, on the left side.",effect:"window"}},
  teo:{name:'Teo Varga',role:'Student of architecture',home:'Central Plaza',
    lines:{before:'I draw the stations. The market vault has the best ribs on the whole line.',
      riding:'Look at the ceiling of the carriage when we come out at the viaduct, the light runs along it.',
      after:'Civic Gardens next. The fountain is my favourite thing to draw in the evening.',
      away:'Teo is at the studio.'},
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
    for(const a of [...crowd.walkers,...crowd.actors])if(a.resident&&REGULARS[a.resident])this.people.push(a);
    this.people.sort((a,b)=>order.indexOf(a.resident)-order.indexOf(b.resident));
    this.met=new Map();
  }
  info(a){return REGULARS[a.resident]}
  // Where someone is now, in words.
  where(a){
    if(!a.actor.visible)return 'Not travelling now';
    if(a.on==null)return a.dest!=null?'On the M1 to '+STOPS[a.dest].name:'On the M1';
    const at=STOPS[a.on].name;
    return a.dest!=null&&a.on!==a.dest?'At '+at+', for the train to '+STOPS[a.dest].name:'At '+at;
  }
  phase(a){
    if(!a.actor.visible)return 'away';
    if(a.on==null)return 'riding';
    return a.dest!=null&&a.on===a.dest&&a.rode?'after':'before';
  }
  // The closest regular in front of the player, close enough to talk to.
  near(px,pz,yaw){
    let best=null,score=1.9;
    for(const a of this.people){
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
    return {who,line,times:n,id:a.resident};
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
