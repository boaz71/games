import {merchants} from './market-guide.js';
import {presets} from './renderer.js';
import {STOPS, clockAt, boardAt} from './timetable.js';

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
  ['W A S D','Walk'],['Mouse','Look around'],['Shift','Run'],['E','Board, sit or interact'],['V','Front view on board'],['F','Free camera'],['Space / Q','Rise or descend in free camera'],['T','Line guide'],['C','Cinematic tour'],['H','Hide interface'],['M','Mute sound'],['P','Frame rate'],['Esc','Pause or return']
];

const $=id=>document.getElementById(id);
const storage='aurelia-m1-preferences-v1';
export function readSettings(gpu) {
  const defaults={quality:/HD Graphics 4|SwiftShader|llvmpipe/i.test(gpu)?'Performance':'Balanced',volume:52,muted:false,fov:63,sensitivity:35,motion:true,captions:true};
  try {
    const pref=JSON.parse(localStorage.getItem(storage));
    if(pref&&Object.hasOwn(presets,pref.quality)){
      for(const [key,v] of Object.entries(defaults))if(typeof pref[key]===typeof v)defaults[key]=pref[key];
    }
  }catch{}
  return defaults;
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
        <div id="quick" class="glass"><kbd>WASD</kbd> Walk <i></i> <span>Mouse to look</span> <i></i> <kbd>E</kbd> Interact <i></i> <kbd>Esc</kbd> Menu</div>
        <div id="dot"></div>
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
    const stops=g.world.stations;
    const id=g.player.aboard?g.sim.stop.id:g.player.stationId;
    const stop=STOPS[id],board=boardAt(stop,g.sim.t);
    const line=`<div class="line-guide">${stops.map(st=>`<div class="stop${id===st.id?' here':''}"><strong>${st.name}</strong><small>${st.exit}</small></div>`).join('')}</div>`;
    const location=g.player.aboard?'On board M1':g.player.onStreet?stops[id].exit:stop.name;
    const controls=`<dl class="keys">${helpList.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}</dl>`;
    let title='',body='';
    if(key==='locations'){
      title='Choose starting point';
      body='<div class="where">M1 &nbsp; / &nbsp; CENTRAL PLAZA</div>'+btn('start-central','Central Plaza platform')+btn('start-exit','Stairs to Civic Gardens')+btn('start-gardens','Civic Gardens')+
        '<div class="where">M1 &nbsp; / &nbsp; OLD MARKET</div>'+btn('start-market','Old Market platform')+btn('start-market-exit','Stairs to Market Square')+btn('start-square','Market Square')+
        '<div class="where">M1 &nbsp; / &nbsp; AIRPORT TERMINAL</div>'+btn('start-airport','Departures hall');
    }else if(key==='settings'){
      title='Settings';
      body=`<label class="quality">Graphics quality<select data-setting="quality">${Object.keys(presets).map(p=>`<option ${s.quality===p?'selected':''}>${p}</option>`).join('')}</select></label>
      <div id="graphics-note">${g.engine.canvas.width} × ${g.engine.canvas.height} &nbsp;·&nbsp; WebGL 2</div>
      ${row('fov','Field of view',45,88)}${row('sensitivity','Look sensitivity',5,100)}${row('volume','Volume',0,100)}
      ${toggle('motion','Head movement')}${toggle('captions','Announcement captions')}${toggle('muted','Mute audio')}
      <div class="setting-actions">${btn('fullscreen','Fullscreen')}${btn('back','Done',true)}</div>`;
    }else if(key==='guide'||key==='info'||key==='ticket'){
      title=key==='ticket'?'Travel card':'Airport Line';
      const countdown=board.here?'Boarding now':g.player.aboard&&!g.sim.stopped?'Next stop · '+g.sim.next.name:'Next train in '+Math.floor(board.remaining/60)+':'+String(board.remaining%60).padStart(2,'0');
      body=`<div class="board-info"><b class="m1">M1</b> ${g.player.aboard?STOPS[g.sim.routeEnd].name:board.destination.name}<small>${countdown}</small></div>${line}`;
      if(key==='ticket')body+=`<div class="ticket"><strong>City Pass</strong><span>Aurelia Metro</span><small>Day ticket &nbsp; / &nbsp; All zones</small></div>
      <p>A complimentary pass for travel on the M1. You can also board without a ticket.</p>${btn('pass',g.pass?'Pass collected':'Take free pass',true)}`;
      else body+=`<p>Follow the yellow paving to the M1. Walk through open doors or press E near a doorway. Face a free seat to sit down.</p>
      ${g.player.aboard?'<p>Press V to look out of the front window. Press V again to return to your place.</p>':''}
      ${!g.player.aboard&&id===0?g.player.onStreet?
        '<p>Both glass roofs beside the shops lead down to Central Plaza. Follow the blue M1 sign to the platform.</p>':
        '<p>To reach Civic Gardens, follow either yellow Exit sign opposite the train. Walk up both flights to the street.</p>':''}
      ${!g.player.aboard&&id===1?g.player.onStreet?
        '<p>Look for the two blue M1 signs beside the stalls to return to Old Market. Cross the arched bridge for the opposite quay.</p>':
        '<p>Both exits opposite the train lead to Market Square. Walk up the stairs, then continue past the stalls to Via Orlo and the canal.</p>':''}
      ${g.pass?'<div class="where">CITY PASS &nbsp; · &nbsp; ALL ZONES</div>':''}
      ${g.marketVisits.size?'<h3>Market Square</h3><p>'+[...g.marketVisits].map(i=>merchants[i].item+' · '+merchants[i].name).join('<br>')+'</p>':''}
      ${g.guidebook?btn('folio','Read the Folio guide'):''}
      ${g.player.aboard||board.here?'':btn('wait','Wait for next train')}${btn('back','Return',true)}`;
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
        btn('take-guide',g.guidebook?'Back to the journey':'Keep a copy',true);
    }else if(['drop0','drop1','drop2'].includes(key)){
      const desk=Number(key.at(-1)),gate=['A1','A3','A4'][desk];
      const f=flightsAt(g.sim.t).find(q=>q.gate===gate);
      title='Desk 0'+(desk+1);
      body='<div class="where">AURELIA AIR &nbsp; / &nbsp; BAG DROP</div>'+
        '<div class="ticket"><strong>'+f.city+'</strong><span>'+f.code+' &nbsp; · &nbsp; '+f.time+'</span><small>Gate '+gate+' &nbsp; / &nbsp; '+f.status+'</small></div>'+
        '<p>'+(desk===0?'Gate A1 is beside the glass wall, just beyond Kettle &amp; Co.':'Only the A1 lounge is open for exploration on this concourse.')+'</p>'+
        btn('flights','All departures')+btn('back','Return',true);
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
        (g.marketVisits.has(index)?'<p>Saved in your line guide. Press T to read it on your journey.</p>':btn('sample'+index,shop.action+' · Free',true))+
        btn('back','Back to the market',g.marketVisits.has(index));
    }else if(key==='lumeCafe'){
      title='Caffè Lume';
      body='<div class="where">CIVIC GARDENS &nbsp; · &nbsp; SINCE 1932</div>'+
        '<p>Our café opened on the morning the Meridian fountain first ran. The sun still reaches the terrace just in time for the afternoon espresso.</p>'+
        '<h3>Affogato della casa</h3><p>Vanilla gelato, espresso and a little candied lemon. Find a seat under the striped umbrellas.</p>'+
        btn('coffee-take',g.coffee?'Back to the square':'Try the house espresso',true);
    }else if(key==='gate'||key==='coffee'){
      title=key==='gate'?'Gate A1':'Kettle & Co.';
      const f=gateAt(g.sim.t);
      body=key==='gate'?'<div class="board-info"><b class="m1">A1</b> '+f.code+'<small>'+f.time+' &middot; '+f.status+'</small></div><h3>'+f.city+'</h3><p>The departure lounge is open. Aircraft boarding is outside the playable area.</p>'+btn('back','Return',true):
       '<p>Our house espresso, a little hot milk and a view over the airfield.</p>'+btn('coffee-take',g.coffee?'Enjoy your coffee':'Take a complimentary coffee',true);
    }else{
      title='Paused';
      body=`<div class="where">${lineName}<i></i>${location}</div>
        ${btn('back','Resume',true)}
        ${btn('guide','Line guide')}${btn('settings','Settings')}${btn('help','Controls')}${btn('tour','Watch tour')}
        ${!g.player.aboard&&!board.here?btn('wait','Wait for next train'):''}
        ${btn('locations','Choose starting point')}${btn('restart','Return to Central Plaza')}
        <div class="setting-actions">${round('mute','Sound','sound')}${round('fullscreen','Fullscreen','full')}</div>`;
    }
    $('sheet').innerHTML=`<div class="sheet-head">${nav}${round('back','Back','close')}</div><h2 id="sheet-title">${title}</h2>${body}`;
    $('sheet').dataset.section=key;$('sheet').scrollTop=0;this.refresh();
  }
  toast(text,ms=2400) {
    const el=$('message');el.textContent=text;el.hidden=false;this.msgUntil=performance.now()+ms;
  }
  arrive(name){
    $('station').innerHTML='<b class="m1">M1</b>'+name;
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
