import {merchants} from './market-guide.js';
import {presets} from './renderer.js';
import {STOPS, clockAt, boardAt, nearestDoor, DOOR_WIDTH, lineOf} from './timetable.js';
const SIDE=1.464;                    // the platform side of the car (player.js sill)
import {MISSIONS,FARE,DAY_PASS,PRICES,DUTY_FREE} from './trip.js';
import {TOPICS,REGULARS} from './residents.js';
import {now as lifeNow} from './life.js';
import {arena,record} from './arena.js';
import {stationClear} from './player.js';

const glyphs = {
  play:'<path fill="currentColor" stroke="none" d="M7 4 20 12 7 20Z"/>',
  right:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6"/>',
  settings:'<circle cx="12" cy="12" r="3.2"/><path d="m9.6 3 .4-1h4l.7 2.9 2 .96 2.77-.91 1.97 3.44-2.08 2.04v3.08l2.08 2.04-1.97 3.44-2.8-.91-1.97.96L14 22h-4l-.7-2.96-2-.96-2.77.91-1.97-3.44 2.08-2.04v-3.08L2.56 8.4l1.97-3.44 2.8.91 1.97-.96z"/>',
  full:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  help:'<path d="M3 5h18v14H3zM6 9h1m4 0h1m4 0h1M6 12h1m4 0h1m4 0h1M9 15h6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>'
};
const icon=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[name]+'</svg>';
const round=(action,title,glyph)=>'<button data-action="'+action+'" class="round" aria-label="'+title+'" title="'+title+'">'+icon(glyph)+'</button>';
const btn=(action,name,solid=false)=>'<button data-action="'+action+'" class="'+(solid?'primary':'secondary')+'">'+name+icon('right')+'</button>';
const lineName='<span class="m1">M1</span><span>Airport Line</span>';
import { gateAt,flightsAt } from './departures.js';
const nav='<div class="brand"><img src="assets/roundel.svg" alt="">Aurelia <i></i> Metro</div>';
const helpList=[
  ['W A S D','Walk'],['Mouse','Look around'],['Shift','Run'],['E','Board, sit or interact'],['V','Front view on board'],['F','Free camera'],['Space / Q','Rise or descend in free camera'],['T','Line guide'],['J','Missions'],['C','Cinematic tour'],['H','Hide interface'],['M','Mute sound'],['P','Frame rate'],['Esc','Pause or return']
];

const $=id=>document.getElementById(id);
const storage='aurelia-m1-preferences-v1';
export function readSettings(gpu) {
  const phone=matchMedia('(pointer: coarse)').matches;
  const defaults={quality:phone?'Mobile':/HD Graphics 4|SwiftShader|llvmpipe/i.test(gpu)?'Performance':'Balanced',volume:52,muted:false,fov:63,sensitivity:35,motion:true,captions:true};
  try {
    const pref=JSON.parse(localStorage.getItem(storage));
    if(pref&&Object.hasOwn(presets,pref.quality)){
      for(const [key,v] of Object.entries(defaults))if(typeof pref[key]===typeof v)defaults[key]=pref[key];
    }
  }catch{}
  return defaults;
}
function pass(g){
  const fl=g.trip.flight;if(!fl)return '';
  return '<div class="ticket"><strong>'+fl.city+'</strong><span>'+fl.code+' &nbsp; · &nbsp; seat '+fl.seat+' &nbsp; · &nbsp; '+fl.time+'</span><small>BOARDING PASS &nbsp; / &nbsp; Gate '+fl.gate+' &nbsp; / &nbsp; '+({checked:'checked in',screened:'security cleared',boarded:'boarded',missed:'missed'})[fl.stage]+'</small></div>';
}
export class Interface{
  constructor(game){
    this.game=game;
    this.root=document.createElement('div');this.root.id='ui';document.body.appendChild(this.root);
    this.root.innerHTML=`
      <div id="welcome">
        <div class="identity"><img src="assets/roundel.svg" alt=""><span>GROWBYTES <i></i> LIVING WORLDS</span></div>
        <div class="intro">
          <div class="eyebrow">${lineName}<i></i><span>Aurelia</span></div>
          <h1>Metro Life <em>Next</em></h1>
          <div class="actions">
            ${btn('enter',game.streetStart?(game.startId===1?'Explore Market Square':'Explore the square'):game.exitStart?(game.startId===1?'Walk to Market Square':'Walk to the street'):game.startId===2?'Explore terminal':'Enter station',true)}
            <button data-action="tour" class="watch"><span>${icon('play')}</span>Watch tour</button>
          </div>
          <button data-action="locations" class="places">Choose starting point ${icon('right')}</button>
        </div>
        <div class="utilities">${round('mute','Sound','sound')}${round('fullscreen','Fullscreen','full')}${round('settings','Settings','settings')}</div>
      </div>
      <div id="hud" hidden>
        <div id="station" class="glass"></div>
        <div id="wallet" class="glass"></div>
        <div id="quick" class="glass"><kbd>WASD</kbd> Walk <i></i> <span>Mouse to look</span> <i></i> <kbd>E</kbd> Interact <i></i> <kbd>Esc</kbd> Menu</div>
        <div id="quick-touch" class="glass">Joystick to walk <i></i> Drag to look <i></i> Tap the round button to act</div>
        <div id="dot"></div>
        <div id="tags"></div>
        <div id="context" class="glass" hidden></div>
        <div id="caption" hidden></div>
        <div id="message" class="glass" hidden></div>
        <div id="performance" class="glass" hidden></div>
        <div id="tour" hidden><div class="top-band"></div><div class="base-band"><span>METRO LIFE NEXT</span><span id="tour-label"></span><span>ESC &nbsp; RETURN</span></div><div id="tour-progress"></div></div>
      </div>
      <div id="overlay" hidden><section id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"></section></div>`;
    this.root.addEventListener('click',ev=>{
      const b=ev.target.closest('button[data-action]');
      if(b)game.action(b.dataset.action);
    });
    this.root.addEventListener('input',ev=>{
      const el=ev.target,k=el.dataset.setting;if(!k)return;
      const v=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value;
      game.settings[k]=v;this.save();
      if(el.type==='range')$(k+'-out').textContent=this.display(k);
      game.settingsChanged(k);
    });
    this.refresh();
  }
  save(){
    try{localStorage.setItem(storage,JSON.stringify(this.game.settings))}catch{}
  }
  display(key){return this.game.settings[key]+(key==='fov'?'°':'%')}
  refresh(){
    const {settings:s,mode,panel,hidden,showFPS}=this.game;
    $('welcome').hidden=mode!=='welcome'||!!panel;
    $('hud').hidden=!!panel||mode==='welcome'||hidden;
    $('overlay').hidden=!panel;
    $('performance').hidden=!showFPS;
    $('tour').hidden=mode!=='tour';
    $('dot').hidden=mode!=='play';
    this.root.classList.toggle('cinema',mode==='tour');
    for(const b of this.root.querySelectorAll('[data-action="mute"]')){
      b.innerHTML=icon(s.muted?'mute':'sound');b.title=s.muted?'Unmute (M)':'Mute (M)';
      b.setAttribute('aria-label',b.title);
    }
  }
  open(key) {
    const g=this.game,s=g.settings;
    const row=(key,title,min,max)=>`<label class="slider"><span>${title}</span><output id="${key}-out">${this.display(key)}</output><input data-setting="${key}" type="range" min="${min}" max="${max}" value="${s[key]}"></label>`;
    const toggle=(key,title)=>`<label class="toggle"><span>${title}</span><input type="checkbox" data-setting="${key}" ${s[key]?'checked':''}></label>`;
    const id=g.player.aboard?g.sim.stop.id:g.player.stationId;
    const stop=STOPS[id],board=lineOf(stop).boardAt(stop,g.sim.t);
    const stops=g.world.stations,byLine=stops.filter(q=>q.line===stop.line).sort((a,b)=>a.z-b.z);
    const line=`<div class="line-guide">${byLine.map(st=>`<div class="stop${id===st.id?' here':''}"><strong>${st.name}</strong><small>${st.exit}</small></div>`).join('')}</div>`;
    const location=g.player.aboard?'On board M1':g.player.onStreet?stops[id].exit:stop.name;
    const controls=`<dl class="keys">${helpList.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}</dl>`;
    let title='',body='';
    if(key==='locations'){
      title='Choose starting point';
      // Compact, two to a row, so every station fits without scrolling.
      const group=(title,items)=>'<div class="where">'+title+'</div><div class="places">'+items.map(([k,n])=>btn('start-'+k,n)).join('')+'</div>';
      body=group('M1 &nbsp; / &nbsp; AIRPORT LINE',[['central','Central Plaza platform'],['gardens','Civic Gardens'],['market','Old Market platform'],['square','Market Square'],['airport','Airport departures'],['exit','Stairs to the gardens']])+
        group('M1 &nbsp; / &nbsp; LANTERN ROW · KILN HILL',[['lantern-row','Lantern Row platform'],['lanterns','Lantern Row square'],['kiln-hill','Kiln Hill platform'],['kiln','Kiln Hill Park']])+
        group('M2 &nbsp; / &nbsp; HARBOUR LINE',[['interchange','Central Plaza · M2'],['harbour-gate','Harbour platform'],['harbour','Harbour Gate quay'],['observatory-hill','Observatory platform'],['observatory','Observatory Hill']]);
    }else if(key==='settings'){
      title='Settings';
      body=`<label class="quality">Graphics quality<select data-setting="quality">${Object.keys(presets).map(p=>`<option ${s.quality===p?'selected':''}>${p}</option>`).join('')}</select></label>
      <div id="graphics-note">${g.engine.canvas.width} × ${g.engine.canvas.height} &nbsp;·&nbsp; WebGL 2</div>
      ${row('fov','Field of view',45,88)}${row('sensitivity','Look sensitivity',5,100)}${row('volume','Volume',0,100)}
      ${toggle('motion','Head movement')}${toggle('captions','Announcement captions')}${toggle('muted','Mute audio')}
      <div class="setting-actions">${btn('fullscreen','Fullscreen')}${btn('back','Done',true)}</div>`;
    }else if(key==='guide'||key==='info'||key==='ticket'){
      title=key==='ticket'?'Travel card':stop.line==='M2'?'Harbour Line':'Airport Line';
      const countdown=board.here?'Boarding now':g.player.aboard&&!g.sim.stopped?'Next stop · '+g.sim.next.name:'Next train in '+Math.floor(board.remaining/60)+':'+String(board.remaining%60).padStart(2,'0');
      body=`<div class="board-info"><b class="m1">${stop.line}</b> ${g.player.aboard?STOPS[g.sim.routeEnd].name:board.destination.name}<small>${countdown}</small></div>${line}`;
      if(key==='ticket')body+=`<div class="ticket"><strong>Travel card · ${g.trip.money()}</strong><span>Aurelia Metro</span><small>${g.trip.dayPass?'Day pass &nbsp; / &nbsp; All zones':'Pay as you go &nbsp; / &nbsp; '+FARE.toFixed(2)+' a ride'}</small></div>
      <p>${g.trip.dayPass?'Your day pass covers every ride today.':'Your card taps at the train doors: each ride costs '+FARE.toFixed(2)+'. A day pass covers every ride today.'}</p>${btn('pass',g.trip.dayPass?'Day pass on your card':'Buy a day pass · '+DAY_PASS.toFixed(2),true)}`;
      else body+=`<p>Follow the yellow paving to the M1. Walk through open doors or press E near a doorway. Face a free seat to sit down.</p>
      ${g.player.aboard?'<p>Press V to look out of the front window. Press V again to return to your place.</p>':''}
      ${!g.player.aboard&&id===0?g.player.onStreet?
        '<p>Both glass roofs beside the shops lead down to Central Plaza. Follow the blue M1 sign to the platform.</p>':
        '<p>To reach Civic Gardens, follow either yellow Exit sign opposite the train. Walk up both flights to the street.</p>':''}
      ${!g.player.aboard&&id===1?g.player.onStreet?
        '<p>Look for the two blue M1 signs beside the stalls to return to Old Market. Cross the arched bridge for the opposite quay.</p>':
        '<p>Both exits opposite the train lead to Market Square. Walk up the stairs, then continue past the stalls to Via Orlo and the canal.</p>':''}
      ${g.pass?'<div class="where">CITY PASS &nbsp; · &nbsp; ALL ZONES</div>':''}
      ${g.world.residents?'<h3>Regulars now <small>· '+new Date(lifeNow()).toTimeString().slice(0,5)+' your time</small></h3><p>'+g.world.residents.people.map(a=>{const m=g.world.residents.mood(a.resident,g.trip);return '<b>'+g.world.residents.info(a).name+'</b> · '+g.world.residents.where(a)+(m.word!=='calm'?' · <i>'+m.word+'</i>':'')}).join('<br>')+'</p>':''}
      ${Object.keys(g.trip.friends).length?'<h3>Friends on the line</h3><p>'+Object.entries(g.trip.friends).map(([k,v])=>'<b>'+REGULARS[k].name+'</b> · '+'♥'.repeat(v.length)+'♡'.repeat(TOPICS.length-v.length)).join('<br>')+'</p>':''}
      ${g.trip.gifts.length?'<h3>Gifts</h3><p>'+g.trip.gifts.join('<br>')+(g.trip.voucher?'<br><i>The coffee voucher is still unused</i>':'')+'</p>':''}
      ${g.marketVisits.size?'<h3>Market Square</h3><p>'+[...g.marketVisits].map(i=>merchants[i].item+' · '+merchants[i].name).join('<br>')+'</p>':''}
      ${g.guidebook?btn('folio','Read the Folio guide'):''}
      ${g.player.aboard||board.here?'':btn('wait','Wait for next train')}${btn('back','Return',true)}`;
    }else if(key==='dutyfree'){
      title='Aurelia Duty Free';
      body='<div class="where">AIRSIDE &nbsp; / &nbsp; AFTER SECURITY</div><p>Spirits and wine along the wall, perfume at the mirrored counters, chocolates and travel goods on the oak shelves.</p>'+
        DUTY_FREE.map((it,i)=>'<h3>'+it.name+' · '+it.price.toFixed(2)+'</h3><p>'+it.note+'</p>'+btn('dfs'+i,'Buy · '+g.trip.money(it.price))).join('')+btn('back','Return',true);
    }else if(key==='aircraft'){
      const fl=g.trip.flight;
      title=fl?'Welcome aboard':'Aircraft door';
      body=!fl||fl.stage!=='boarded'?'<p>The cabin crew check every boarding pass at the door.</p>'+btn('back','Return',true):
        g.seated?'<div class="ticket"><strong>'+fl.city+'</strong><span>'+fl.code+' &nbsp; · &nbsp; seat '+fl.seat+'</span><small>DOORS CLOSED &nbsp; / &nbsp; PUSHBACK</small></div><p>The door thumps shut. The engines spool up, the terminal slides past the window, and the lights of the M1 viaduct fall behind as you climb over the Lume.</p>'+btn('land','A day in '+fl.city+' · fly back to Aurelia',true)+btn('newflight','Back to the terminal'):
        '<div class="ticket"><strong>'+fl.city+'</strong><span>'+fl.code+' &nbsp; · &nbsp; seat '+fl.seat+'</span><small>AURELIA AIR &nbsp; / &nbsp; doors close at '+fl.time+'</small></div>'+
        '<p>“Good evening, welcome aboard. Row '+parseInt(fl.seat)+' is down the aisle; '+fl.seat+' is on your '+(/[AC]$/.test(fl.seat)?'right':'left')+' as you walk back, '+(/[AF]$/.test(fl.seat)?'by the window':'on the aisle')+'.” The cabin smells of coffee. Find your seat and sit down (E).</p>'+
        btn('back','Find my seat',true)+btn('newflight','Back to the terminal');
    }else if(key==='claim'){
      const ar=g.trip.arrival;
      title='Baggage claim';
      body='<div class="where">BELT 1 &nbsp; / &nbsp; ARRIVALS</div>'+(ar?
        '<div class="ticket"><strong>'+ar.from+' → Aurelia</strong><span>'+ar.code+' &nbsp; · &nbsp; belt 1</span><small>BAGGAGE ON THE BELT</small></div><p>Your suitcase is the dark red one with the yellow tag, riding round with the others.</p>'+btn('takebag','Lift your suitcase off the belt',true)+btn('back','Wait')
        :'<p>Belt 1 is delivering bags from AU 205 from Liora. Nothing for you yet: fly somewhere first.</p>'+btn('back','Return',true));
    }else if(key==='gate2'){
      const f=flightsAt(g.sim.t).find(q=>q.gate==='A2');
      title='Gate A2';
      body='<div class="board-info"><b class="m1">A2</b> '+f.code+'<small>'+f.time+' &middot; '+f.status+'</small></div><h3>'+f.city+'</h3><p>A bus gate: when the flight is called, the glass doors open and the bus takes you across the apron to the aircraft. Today it is checked in at the airline desks only.</p>'+btn('back','Return',true);
    }else if(key==='security'){
      const fl=g.trip.flight;
      title='Security';
      body='<div class="where">LANES 1 &nbsp; · &nbsp; 2 &nbsp; / &nbsp; GATE A1</div>'+(
        !fl?'<p>Boarding pass, please. Check in at desk 01 first, by the bookshop.</p>'+btn('back','Return',true):
        fl.stage!=='checked'?'<p>You have already been screened. Gate A1 is beside the glass wall.</p>'+btn('back','Return',true):
        g.coffee?pass(g)+'<p>No liquids over 100 ml through the arch. Your coffee from Kettle &amp; Co. has to stay here.</p>'+btn('drink','Finish the coffee',true)+btn('back','Return'):
        pass(g)+'<p>Coat and phone into a grey tray, the tray onto the rollers. Then walk through the arch when the lamp turns green.</p>'+btn('screen','Put your things in a tray and walk through',true)+btn('back','Return'));
    }else if(key==='talk'&&g.talking){
      const {who,line,times,a,id,answer}=g.talking;
      const heard=g.trip.friends[id]||[],n=heard.length;
      title=who.name;
      const mood=g.talking.mood,home=g.talking.home;
      body='<div class="where">'+who.role.toUpperCase()+' &nbsp; / &nbsp; '+(home?'LIVES AT '+home.address.toUpperCase():'LIVES BY '+who.home.toUpperCase())+(mood&&mood.word!=='calm'?' &nbsp; / &nbsp; '+mood.word.toUpperCase():'')+'</div>'+
        '<div class="friendship">'+'♥'.repeat(n)+'♡'.repeat(TOPICS.length-n)+'<small>'+(n>=TOPICS.length?'Friends':n?'Getting to know each other':'Strangers')+'</small></div>'+
        '<blockquote class="said">“'+(answer?answer.line:line)+'”</blockquote>'+
        (!answer&&mood?.line?'<blockquote class="said life mood"><small>'+(mood.arena?'AFTER THE ARENA':'TODAY')+'</small>“'+mood.line+'”</blockquote>':'')+
        (!answer&&g.talking.news?.length?'<div class="news">'+g.talking.news.map(e=>'<blockquote class="said life"><small>'+e.when.toUpperCase()+'</small>“'+e.text+'”</blockquote>').join('')+'</div>':'')+
        (answer?.gift?'<div class="ticket"><strong>'+answer.gift.name+'</strong><span>'+answer.gift.text+'</span><small>A GIFT FROM '+who.name.split(' ')[0].toUpperCase()+' &nbsp; / &nbsp; SAVED IN YOUR LINE GUIDE</small></div>':'')+
        (answer?'':'<p>'+g.world.residents.where(a)+'.'+(g.talking.until?' On the line until '+g.talking.until+', your time.':'')+(times>1?' You have talked '+times+' times today.':'')+
          (g.talking.friends?.length?' Gets on '+g.talking.friends.map(f=>(f.v>0?'well':'badly')+' with '+f.name).join(', ')+'.':'')+'</p>')+
        (who.arena&&arena.online?(!arena.name?
          '<div class="arena-ask"><label>Your name in IronCrypt Arena <input id="arena-name" maxlength="24" autocomplete="off" spellcheck="false"></label>'+btn('arena-name','So '+who.arena+' remembers you there too')+'</div>':
          (()=>{if(arena.taken)return '<p class="small">The name '+arena.name+' is already held by another player in Aurelia. Choose yours in the settings to be remembered.</p>';const r=record(who.arena);if(!r)return '';const met=r.k+r.d+r.games>0;
            return '<blockquote class="said arena">“'+(met?who.arenaLines.met:who.arenaLines.never).replace('{k}',r.k).replace('{d}',r.d).replace('{g}',Math.max(1,r.games))+'”</blockquote><p class="small">IronCrypt Arena · '+arena.name+'</p>'})()):'')+
        TOPICS.map(([t,label])=>btn('ask-'+t,(heard.includes(t)?'✓ ':'')+label)).join('')+btn('back','Goodbye',true);
    }else if(key==='missions'){
      title='Missions';
      body='<div class="where">YOUR TRIP &nbsp; / &nbsp; '+g.trip.points+' POINTS &nbsp; / &nbsp; CARD '+g.trip.money()+'</div><div class="missions">'+
        MISSIONS.map(m=>'<div class="mission'+(g.trip.done.has(m.id)?' done':'')+'"><span>'+(g.trip.done.has(m.id)?'✓':'○')+'</span><strong>'+m.text+'</strong><small>'+m.pts+'</small></div>').join('')+
        '</div><p>Each mission done puts 3.00 back on your card. Your trip is kept on this browser.</p>'+btn('back','Return',true)+btn('newtrip','Start a new trip');
    }else if(key==='help'){
      title='Controls';body=controls+'<p>Click the scene to capture the mouse. You can also hold the left mouse button and drag to look around.</p>'+btn('back','Return',true);
    }else if(key==='flights'){
      title='Departures';
      body='<div class="flight-list">'+flightsAt(g.sim.t).map(f=>
        '<div><b>'+f.time+'</b><span>'+f.city+'</span><span>'+f.gate+'</span><small>'+f.status+'</small></div>'
      ).join('')+'</div>'+btn('back','Return',true);
    }else if(key==='airportInfo'){
      title='Airport Terminal';
      body='<div class="where">TRAVEL INFORMATION &nbsp; / &nbsp; CONCOURSE A</div>'+
        '<h3>Gate A1</h3><p>Look for the blue sign by the windows. The departure screens show the next flight.</p>'+
        '<h3>Inside the hall</h3><p>Follow the timber ceiling to Kettle &amp; Co. and Folio. Desks 01 to 03 are just beyond the bookshop.</p>'+
        '<h3>City trains</h3><p>The M1 to Central Plaza calls at Old Market. Return to the yellow tactile strip to board.</p>'+
        btn('flights','View departures')+btn('back','Return',true);
    }else if(key==='folio'){
      title='Folio';
      body='<div class="where">BOOKS &amp; JOURNALS &nbsp; / &nbsp; CITY GUIDES</div>'+
        '<div class="city-book"><strong>The glasshouse</strong><small>Chapter 1 &nbsp; / &nbsp; Across the Lume</small></div>'+
        '<p>For years the last ferry of the evening waited for a lantern in the conservatory. Its keeper crossed the water after closing the glass roof by hand.</p>'+
        '<p>Look out on the platform side of the train between Old Market and the airport. The three copper domes catch the last of the light.</p>'+
        btn('take-guide',g.guidebook?'Back to the journey':'Buy a copy · '+PRICES.guide.toFixed(2),true);
    }else if(['drop0','drop1','drop2'].includes(key)){
      const desk=Number(key.at(-1)),gate=['A1','A3','A4'][desk];
      const f=flightsAt(g.sim.t).find(q=>q.gate===gate);
      title='Desk 0'+(desk+1);
      body='<div class="where">AURELIA AIR &nbsp; / &nbsp; BAG DROP</div>'+
        '<div class="ticket"><strong>'+f.city+'</strong><span>'+f.code+' &nbsp; · &nbsp; '+f.time+'</span><small>Gate '+gate+' &nbsp; / &nbsp; '+f.status+'</small></div>'+
        (desk===0&&g.trip.flight?.stage==='missed'?pass(g)+'<p>You missed '+g.trip.flight.code+'. No charge: we will put you on the next flight to '+f.city+'.</p>'+btn('rebook','Rebook on the next flight',true):
         desk===0?pass(g)||'<p>Check in here for this flight. Your bag goes on the belt; you keep your boarding pass. Then the security lanes across the hall, Duty Free, and Gate A1 by the airfield windows.</p>'+btn('checkin','Check in for '+f.code,true):'<p>Only the A1 lounge is open for exploration on this concourse. Desk 01 checks in for it.</p>')+
        btn('flights','All departures')+btn('back','Return',desk!==0||!!g.trip.flight);
    }else if(key==='heritage'){
      title='Old Market';
      body='<div class="where">AURELIA WALKS &nbsp; / &nbsp; 1908 &ndash; 2025</div>'+
        '<p>The first train arrived at dawn, bringing flowers, milk and fresh bread to the river stalls. Today the original market clock still keeps time above the brass stairway.</p>'+
        '<p>Walk up either staircase to the market. Follow the stalls to Via Orlo and the arched bridge across the canal.</p>'+
        '<p>The ceramic picture between the staircases shows the arched bridge over the River Lume, the twin clock towers and three sailing barges.</p>'+btn('back','Return',true);
    }else if(/^merchant[0-4]$/.test(key)){
      const index=Number(key.at(-1)),shop=merchants[index];
      title=shop.name;
      body='<div class="where">MARKET SQUARE &nbsp; / &nbsp; '+shop.craft.toUpperCase()+'</div>'+
        '<h3>'+shop.item+'</h3><p>'+shop.note+'</p>'+
        (g.marketVisits.has(index)?'<p>Saved in your line guide. Press T to read it on your journey.</p>':btn('sample'+index,shop.action+' · '+g.trip.money(g.trip.stallPrice(index)),true))+
        btn('back','Back to the market',g.marketVisits.has(index));
    }else if(key==='lumeCafe'){
      title='Caffè Lume';
      body='<div class="where">CIVIC GARDENS &nbsp; · &nbsp; SINCE 1932</div>'+
        '<p>Our café opened on the morning the Meridian fountain first ran. The sun still reaches the terrace just in time for the afternoon espresso.</p>'+
        '<h3>Affogato della casa</h3><p>Vanilla gelato, espresso and a little candied lemon. Find a seat under the striped umbrellas.</p>'+
        btn('coffee-take',g.coffee?'Another espresso · '+PRICES.lume.toFixed(2):'Try the house espresso · '+PRICES.lume.toFixed(2),true);
    }else if(key==='gate'||key==='coffee'){
      title=key==='gate'?'Gate A1':'Kettle & Co.';
      const f=gateAt(g.sim.t);
      const fl=g.trip.flight;
      body=key==='gate'?'<div class="board-info"><b class="m1">A1</b> '+f.code+'<small>'+f.time+' &middot; '+f.status+'</small></div><h3>'+f.city+'</h3>'+(
        !fl?'<p>Boarding pass, please. Check in at desk 01 and go through security first.</p>'+btn('back','Return',true):
        fl.stage==='checked'?pass(g)+'<p>You have not been through security yet. The lanes run across the hall, just south of the check-in desks.</p>'+btn('back','Return',true):
        fl.stage==='missed'?pass(g)+'<p>The doors have closed and the bridge is pulling back from the aircraft. Desk 01 will put you on the next flight, free of charge.</p>'+btn('back','Return',true):
        fl.stage==='screened'&&fl.departure!=null&&g.sim.t<fl.departure-701?pass(g)+'<p>Boarding starts at '+clockAt(fl.departure-701).slice(0,2).join(':')+'. Take a seat by the window; the gate staff will call you.</p>'+btn('waitboard','Sit and wait for boarding',true)+btn('back','Return'):
        fl.stage==='screened'?pass(g)+'<p>Your boarding pass is scanned at the gate. The bridge leads to the aircraft at stand A1.</p>'+btn('board','Board '+fl.code+' to '+fl.city,true)+btn('back','Not yet'):
        pass(g)+'<p>Your pass has been scanned. The doors behind the desk are open: walk through the connector and down the jet bridge to the aircraft door.</p>'+btn('back','Return',true)):
       '<p>Our house espresso, a little hot milk and a view over the airfield.</p>'+btn('coffee-take',(g.coffee?'Another coffee · ':'Buy a coffee · ')+PRICES.coffee.toFixed(2),true);
    }else{
      title='Paused';
      body=`<div class="where">${lineName}<i></i>${location}</div>
        ${btn('back','Resume',true)}
        ${btn('guide','Line guide')}${btn('missions','Missions')}${btn('settings','Settings')}${btn('help','Controls')}${btn('tour','Watch tour')}
        ${!g.player.aboard&&!board.here?btn('wait','Wait for next train'):''}
        ${btn('locations','Choose starting point')}${btn('restart','Return to Central Plaza')}
        <div class="setting-actions">${round('mute','Sound','sound')}${round('fullscreen','Fullscreen','full')}</div>`;
    }
    $('sheet').innerHTML=`<div class="sheet-head">${nav}${round('back','Back','close')}</div><h2 id="sheet-title">${title}</h2>${body}`;
    $('sheet').dataset.section=key;$('sheet').scrollTop=0;this.refresh();
  }
  // A name over each regular within a few metres, so they can be told apart from the other passengers.
  nameTags(off){
    const g=this.game,rs=g.world.residents,box=$('tags');
    if(!rs)return;
    if(!this.tags){
      this.tags=rs.people.map(a=>{
        const el=document.createElement('div');el.className='tag';
        const who=rs.info(a);el.innerHTML='<b>'+who.name+'</b><small>'+who.role+'</small>';
        box.appendChild(el);return el;
      });
      this.tagV=new (g.engine.camera.position.constructor)();
    }
    const c=g.engine.camera,v=this.tagV,W=innerWidth,H=innerHeight;
    rs.people.forEach((a,i)=>{
      const el=this.tags[i];
      let show=!off&&g.mode==='play'&&a.actor.visible;
      if(show){
        a.actor.getWorldPosition(v);
        const d=v.distanceTo(c.position);
        show=d<12&&this.inSight(v,a);
        v.y+=a.on==null&&a.resident==='ilse'?1.38:1.84;
        v.project(c);
        show=show&&v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05;
        if(show){
          el.style.transform='translate('+((v.x+1)/2*W).toFixed(1)+'px,'+((1-v.y)/2*H).toFixed(1)+'px) translate(-50%,-100%)';
          el.style.opacity=Math.min(1,(12-d)/3).toFixed(2);
        }
      }
      el.hidden=!show;
    });
  }
  // Is the regular at v in plain sight? The walls, pillars and counters of the station (its walking plan) stand
  // between them and the player along the floor; a different level (street above, platform below) hides them too.
  // A riding regular is inside the carriage; the car's sides, with their doors, and the walls at the car ends
  // (the gangways at +/-8 m) stand between the inside and the platform.
  inSight(v,a=null){
    const g=this.game,p=g.player,sim=g.sim;
    if(Math.abs(v.y-p.elevation)>2.5)return false;
    const from=p.position(sim),dx=v.x-from.x,dz=v.z-from.z,d=Math.hypot(dx,dz);
    const inside=a?a.on==null:v.x<1.46;
    if(p.aboard!==inside){
      // through the side of the car: only through a door that stands open
      if(Math.abs(dx)<1e-4)return false;
      const t=(SIDE-from.x)/dx,zc=from.z+dz*t,rel=zc-sim.z;
      if(t<0||t>1)return false;
      if(!(sim.stopped&&sim.doors>.5&&Math.abs(rel-nearestDoor(rel))<DOOR_WIDTH*.5*sim.doors-.05))return false;
    }else if(inside){
      // both aboard: the end walls between cars, except the gangway opening
      const z0=from.z-sim.z,z1=v.z-sim.z;
      for(const end of [-8,8]){
        if((z0-end)*(z1-end)>=0)continue;
        const x=from.x+dx*(end-z0)/(z1-z0);
        if(Math.abs(x)>.301)return false;
      }
      return true;
    }
    // on the platform floor: walls, pillars and counters of the station plan
    const s=g.world.stations[p.aboard?sim.stop.id:p.stationId];
    for(let t=.45;t<d-.7;t+=.2){
      const x=from.x+dx*t/d,z=from.z+dz*t/d;
      if(x<1.53)continue;
      if(!stationClear(s,x,z,.01,true))return false;
    }
    return true;
  }
  toast(text,ms=2400) {
    const el=$('message');el.textContent=text;el.hidden=false;this.msgUntil=performance.now()+ms;
  }
  arrive(name){
    const line=this.game.player.line||'M1';
    $('station').innerHTML='<b class="m1'+(line==='M2'?' m2':'')+'">'+line+'</b>'+name;
    this.stationUntil=performance.now()+4650;
  }
  caption(text,duration=5000){
    $('caption').textContent=text;this.capUntil=performance.now()+duration;
  }
  update(now){
    const g=this.game;
    if(g.panel||g.hidden||g.mode==='welcome')return;
    const tour=g.mode==='tour';
    const h=tour?null:g.player.hint(g.sim);
    const str=h?.label;
    if(this.label!==str){
      $('context').innerHTML=str?(h.passive?'':'<kbd>E</kbd> ')+str:'';
      this.label=str;
    }
    $('context').hidden=!str;
    $('message').hidden=!(now<this.msgUntil)||tour;
    $('quick').hidden=tour||!!str||!(now<this.tutorialUntil);
    $('station').hidden=tour||!(now<this.stationUntil);
    $('wallet').hidden=tour;
    this.nameTags(tour);
    const fl=g.trip.flight,w=g.trip.money()+(g.trip.dayPass?' · day pass':'')+' · '+g.trip.points+' pts'+(fl?' · '+fl.code+' '+(fl.stage==='missed'?'missed · desk 01':fl.stage==='boarded'?'on board':(()=>{const left=fl.departure!=null?Math.max(0,Math.floor(fl.departure-90-g.sim.t)):null;return (fl.stage==='checked'?'checked in':'cleared')+(left!=null?' · gate closes in '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'')})()):'')+(g.trip.arrival?' · '+g.trip.arrival.code+' landed, bag on belt 1':'');
    if(this.walletText!==w){$('wallet').innerHTML='<span>Card</span> '+w;this.walletText=w}
    $('caption').hidden=!g.settings.captions||!(now<this.capUntil)||!tour&&g.player.onStreet;
    if(tour){
      $('tour-progress').style.transform='scaleX('+(g.tourTime/g.tourDuration)+')';
      $('tour-label').textContent=g.tourLabel;
    }
    if(g.showFPS&&now>(this.fpsTimer||0)){
      $('performance').textContent=Math.round(g.fps)+' fps  ·  '+g.engine.canvas.width+' × '+g.engine.canvas.height+'  ·  '+g.engine.quality;
      this.fpsTimer=now+400;
    }
  }
}
