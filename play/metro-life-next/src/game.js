import {loadProbes} from './probes.js';
import {merchants} from './market-guide.js';
import {Engine,presets} from './renderer.js';
import {MovingShadows} from './moving-shadows.js';
import {World} from './world.js';
import {populate,loadCast} from './crowd.js';
import {SoundScene} from './sound.js';
import {Art} from './graphics.js';
import {tripAt,boardAt,STOPS,lineOf,M2} from './timetable.js';
import {Touch,touchScreen} from './touch.js';
import {PeopleDebug} from './people-debug.js';
import {Player,START} from './player.js';
import {Interface,readSettings} from './ui.js';
import {directTour,TOUR_DURATION} from './tour.js';
import {clamp,mix} from './math.js';
import {Trip,FARE,DAY_PASS,PRICES,DUTY_FREE} from './trip.js';
import {life,whereNow,eventsOn,newsFor,dayOf} from './life.js';
import {Residents} from './residents.js';
import {gateAt} from './departures.js';
import {flow,PLAN} from './flow.js';
import {TerminalSound,placeOf} from './terminal-sound.js';
import {arena,connect as arenaConnect,setName as arenaName,meet as arenaMeet} from './arena.js';
import {toWorld,rowX,CABIN_FLOOR,A as PLANE} from './cabin.js';

const params=new URLSearchParams(location.search);
const note=document.querySelector('#note');
const loading=document.querySelector('#load');
const canvas=document.querySelector('#world');
function fail(err){console.error(err);loading.hidden=false;note.textContent=err.message||String(err);window.fatal=note.textContent}
window.addEventListener('unhandledrejection',ev=>fail(ev.reason));
canvas.addEventListener('webglcontextlost',ev=>{ev.preventDefault();fail(Error('The graphics context was lost. Reload to return to Central Plaza.'))});
class Experience{
  constructor(e,world,settings,qa) {
    this.engine=e;this.world=world;this.settings=settings;this.qa=qa;
    this.mode='welcome';this.panel=null;this.hidden=false;this.showFPS=false;
    this.keys=new Set();this.player=new Player(world);this.time=-2.88;
    // The traveller's card, purchases and missions (trip.js), kept between visits.
    this.trip=new Trip(qa?null:undefined);this.player.trip=this.trip;
    // Optional local deep links offer a quick way to inspect another stop.
    this.chooseStart(params.get('start'));
    this.clock=0;this.fps=0;
    this.tourTime=0;this.tourDuration=TOUR_DURATION;
    this.marketVisits=new Set();
    this.ui=new Interface(this);
    this.input();
  }
  chooseStart(name){
    const station=({airport:2,market:1,'market-exit':1,square:1,lanterns:3,'lantern-row':3,kiln:4,'kiln-hill':4,interchange:5,harbour:6,'harbour-gate':6,observatory:7,'observatory-hill':7})[name];
    this.startId=Number.isInteger(station)?station:0;
    this.streetStart=['gardens','square','lanterns','kiln','harbour','observatory'].includes(name);
    this.exitStart=name==='exit'||name==='market-exit';
    this.time=this.startId===2?135.8:this.startId===1?69.74:-2.88;
    const p=this.player;
    p.reset(this.startId);
    if(this.startId===2){
      Object.assign(p,{x:12.2,z:701.2,yaw:-2.75,pitch:-.04});   // the check-in hall, from the platform entrance
    }else if(this.exitStart){
      Object.assign(p,{x:6.881,z:14.749+STOPS[this.startId].z,yaw:-Math.PI/2,pitch:.223});
    }else if(this.streetStart){
      const west=this.world.districts.find(z=>z.id===this.startId&&this.startId>2);
      Object.assign(p,west?{x:30.474,z:16.825+west.z,elevation:west.level,yaw:-.342,pitch:-.027}:this.startId===0?
        {x:30.474,z:16.825,elevation:this.world.gardens.level,yaw:-.342,pitch:-.027}:
        {x:29.9,z:336.8,elevation:this.world.square.level,yaw:-1.19,pitch:.016});
    }else if(this.startId===1){
      Object.assign(p,{x:3.367,z:347.816,yaw:-.172,pitch:-.057});
    }
    this.sim=this.lineSim();
  }
  // The train of the line the player is on (or last got off).
  lineSim(time=this.time){return lineOf(this.player.stationId).tripAt(time)}
  // Changing lines at Central Plaza keeps the same place on the other platform.
  transfer(){
    const p=this.player,from=STOPS[p.stationId],to=STOPS[from.change];
    if(to==null||p.aboard)return;
    p.stationId=to.id;p.z+=to.z-from.z;
    if(p.x>9.03)p.x=8.4;
    this.sim=this.lineSim();this.redraw=true;
    this.ui.toast((to.line==='M2'?'M2  ·  Harbour Line':'M1  ·  Airport Line')+'  ·  '+to.name,3200);
    this.mission('change');
  }
  resize(){
    this.engine.resize(this.settings.quality,innerWidth,innerHeight,this.qa);
    this.redraw=true;
  }
  open(panel) {
    this.keys.clear();this.drag=null;
    if(this.mode==='tour')return this.endTour();
    this.parentPanel=['pause','airportInfo','guide','drop0','drop1','drop2'].includes(this.panel)?this.panel:null;
    this.panel=panel;this.ui.open(panel);
    if(document.pointerLockElement)document.exitPointerLock();
    this.sound?.pause(true);
  }
  capture(){
    if(this.touch)return;   // touch screens look by dragging (touch.js)
    if(this.mode==='play'&&!this.panel&&document.pointerLockElement!==canvas){
      try{
        const p=canvas.requestPointerLock?.();
        if(p?.catch)p.catch(()=>this.ui.toast('Hold and drag to look around'));
      }catch{this.ui.toast('Hold and drag to look around')}
    }
  }
  resume(){
    this.panel=this.parentPanel=null;this.ui.refresh();this.capture();
    this.sound?.pause(this.mode==='welcome');
    this.last=performance.now();
  }
  settingsChanged(key){
    if(key==='quality'||key==='fov'){
      this.resize();
      if(this.panel==='settings')document.getElementById('graphics-note').textContent=this.engine.canvas.width+' × '+this.engine.canvas.height+' · WebGL 2';
    }
    this.sound?.level(this.settings);this.ui.refresh();
  }
  enableAudio(){
    if(this.sound||!window.AudioContext)return;
    try{
      const ctx=new AudioContext({latencyHint:'interactive'});
      this.sound=new SoundScene(ctx,this.settings,(line,duration)=>this.ui.caption(line,duration));
      this.audioReady=this.sound.init().then(()=>{this.ambience=new TerminalSound(this.sound)}).catch(err=>{
        console.warn('Sound unavailable',err);this.ui.toast('Audio could not be loaded');
      });
    }catch(err){console.warn('Audio unavailable',err)}
  }
  action(what,hint) {
    if(what==='transfer'){this.transfer();return}
    if(what.startsWith?.('home:')){
      const k=this.world.residents?.knock(what.slice(5));if(!k)return;
      const first=k.who.name.split(' ')[0];
      this.ui.toast(k.open?first+' is at home · '+k.home.address:'Nobody answers at '+k.home.address+' · '+first+' is '+k.where+(k.back?' · back on the M1 at '+k.back:''),4200);
      this.mission('knock');
      return;
    }
    if(what==='talk'&&hint?.resident){
      this.talking={...this.world.residents.talk(hint.resident,this.trip),a:hint.resident,answer:null};
      if(this.talking.who.arena)arenaMeet(this.talking.who.arena,'talk',{where:this.player.aboard?'the M1':this.player.onStreet?this.player.station.exit:this.player.station.name});
      this.open('talk');
      if(this.world.residents.met.size>=3)this.mission('meet');
      return;
    }
    if(what.startsWith('ask-')&&this.talking){
      const res=this.world.residents.ask(this.talking.id,what.slice(4),this.trip);
      if(!res)return;
      this.talking.answer=res;
      const ar=this.talking.who.arena;
      if(ar&&res.fresh)arenaMeet(ar,'topic',{topic:what.slice(4)});
      if(ar&&res.gift)arenaMeet(ar,'gift');
      if(res.gift){
        if(res.gift.effect==='coffee'){this.trip.voucher=true;this.trip.save()}
        this.mission('friend');
      }
      this.ui.open('talk');return;
    }
    if(what==='arena-name'){
      const v=document.getElementById('arena-name')?.value||'';
      if(v.trim())arenaName(v).then(()=>{
        const p=this.player,who=this.talking?.who?.arena;     // this conversation counts too
        if(who)arenaMeet(who,'talk',{where:p.aboard?'the M1':p.onStreet?p.station.exit:p.station.name});
        this.ui.open('talk');
      });
      return;
    }
    if(what==='map')what='guide';
    if(what.startsWith('start-')){
      this.chooseStart(what.slice(6));this.ui.capUntil=this.ui.msgUntil=0;
      this.keys.clear();this.drag=null;
      what='enter';
    }
    const p=this.player;
    if(['enter','restart','tour'].includes(what))this.enableAudio();
    if(what==='enter'||what==='restart'){
      if(what==='restart'){p.reset();this.time=-14;this.sim=this.lineSim()}
      this.mode='play';this.hidden=false;this.resume();
      this.ui.arrive(p.onStreet?p.station.exit:STOPS[p.stationId].name);
      this.ui.tutorialUntil=performance.now()+7500;
    }else if(what==='back'){
      if(this.parentPanel){
        this.panel=this.parentPanel;this.parentPanel=null;this.ui.open(this.panel);
      }else this.resume();
    }else if(/^merchant[0-4]$/.test(what)){
      this.open(what);
    }else if(/^sample[0-4]$/.test(what)){
      const id=Number(what.at(-1));
      if(!this.trip.buy(this.trip.stallPrice(id),merchants[id].item))return this.short();
      this.marketVisits.add(id);this.resume();
      this.ui.toast(merchants[id].item+'  ·  '+this.trip.money(this.trip.stallPrice(id))+'  ·  Saved in your line guide (T)',3500);
      this.mission('stall');
    }else if(['locations','settings','guide','help','pause','info','ticket','coffee','lumeCafe','gate','heritage','flights','airportInfo','folio','drop0','drop1','drop2','missions','security','dutyfree','aircraft','claim','gate2'].includes(what)){
      this.open(what);
      if(what==='flights'&&this.player.stationId===2)this.mission('departures');
    }else if(what==='mute'){
      this.settings.muted=!this.settings.muted;this.ui.save();this.settingsChanged('muted');
      if(this.mode==='play')this.ui.toast(this.settings.muted?'Sound off':'Sound on',1500);
    }else if(what==='fullscreen'){
      if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
      else document.documentElement.requestFullscreen()?.catch(()=>this.ui.toast('Fullscreen is unavailable'));
    }else if(what==='tour'){
      if(this.mode==='tour')return this.endTour();
      this.beforeTour={mode:this.mode,time:this.time,hidden:this.hidden};
      this.mode='tour';this.hidden=false;this.tourTime=0;this.keys.clear();
      if(document.pointerLockElement)document.exitPointerLock();
      this.resume();
    }else if(what==='wait'&&!p.aboard){
      const next=lineOf(p.stationId).boardAt(STOPS[p.stationId],this.time);
      if(!next.here)this.time+=Math.max(0,next.remaining-12);
      this.sim=this.lineSim();this.ui.arrive(p.onStreet?p.station.exit:STOPS[p.stationId].name);this.resume();
    }else if(what==='newtrip'){
      this.trip.reset();this.pass=this.coffee=this.guidebook=false;this.marketVisits.clear();
      this.ui.open('missions');this.ui.toast('A new trip  ·  '+this.trip.money()+' on your card');
    }else if(what==='land'){
      // the flight back: you land at Aurelia, still in your seat's row, and leave by the jet bridge
      const fl=this.trip.flight;if(!fl)return;
      this.trip.arrival={code:fl.code.replace(/\d+$/,n=>String(+n+1)),from:fl.city,seat:fl.seat};
      this.trip.endFlight();this.seated=false;
      const [x,z]=toWorld(rowX(parseInt(fl.seat))+.05,0);
      Object.assign(this.player,{stationId:2,aboard:false,seat:null,transition:null,x,z:STOPS[2].z+z,elevation:CABIN_FLOOR,yaw:Math.atan2(Math.cos(PLANE.yaw),-Math.sin(PLANE.yaw)),pitch:-.05});
      this.watchFlow();this.resume();
      this.say('Welcome to Aurelia. Aurelia Air flight '+this.trip.arrival.code+' from '+this.trip.arrival.from+' has arrived at gate A1. Baggage will be on belt 1, by the arrivals exit.');
    }else if(what==='takebag'){
      if(!this.trip.arrival)return;
      this.trip.arrival=null;this.trip.bought.push('Your suitcase, from belt 1');this.trip.save();
      this.resume();this.ui.toast('Your bag  ·  the arrivals exit to the M1 is just behind you',3600);this.mission('bag');
    }else if(what==='kiosk'){
      this.open('drop0');
    }else if(/^dfs[0-2]$/.test(what)){
      const item=DUTY_FREE[Number(what.at(-1))];
      if(!this.trip.buy(item.price,item.name+' (Aurelia Duty Free)'))return this.short();
      this.resume();this.ui.toast(item.name+'  ·  '+this.trip.money(item.price)+'  ·  in your bag',3200);
    }else if(what==='checkin'){
      let f=gateAt(this.sim.t);
      if(f.status==='Closed'){       // too late for this one: the next A1 flight, an hour later
        this.ui.toast('Check-in for '+f.code+' has closed  ·  you are on the next flight',3500);
        f=gateAt(f.departure+1);
      }
      if(!this.trip.checkIn(f,code=>this.world.stations[2].seats.some(q=>q.cabin===code&&q.occupied))){this.ui.toast('This flight is full · choose a later one',3600);return}
      this.ui.open('drop0');this.mission('checkin');
    }else if(what==='drink'){
      this.coffee=false;this.ui.open('security');this.ui.toast('Coffee finished  ·  no liquids in your bag');
    }else if(what==='screen'){
      if(!this.trip.screen())return;
      this.resume();this.ui.toast('Cleared security  ·  Gate A1 is beside the glass wall',3600);this.mission('security');
    }else if(what==='waitboard'){
      // sit at the gate until boarding begins (701 s before departure, departures.js)
      const fl=this.trip.flight;if(!fl?.departure)return;
      const start=fl.departure-701+3;
      if(this.time<start){this.time=start;this.sim=this.lineSim()}
      this.ui.open('gate');this.ui.toast('Boarding has started  ·  '+fl.code+' to '+fl.city,3000);
    }else if(what==='rebook'){
      this.trip.endFlight();this.ui.open('drop0');
    }else if(what==='board'){
      if(!this.trip.board())return;
      this.resume();this.ui.toast('Boarding pass scanned  ·  the doors are open, walk down the jet bridge',4200);
    }else if(what==='newflight'){
      this.trip.endFlight();this.seated=false;
      if(this.player.stationId===2&&this.player.x>27)Object.assign(this.player,{x:24.4,z:STOPS[2].z-9.6,yaw:-2.4,elevation:0,seat:null,transition:null});
      this.resume();this.ui.toast('Back in the terminal  ·  the arrivals exit leads to the M1',3600);
    }else if(what==='takeoff'){
      this.seated=true;this.mission('fly');this.open('aircraft');
    }else if(what==='take-guide'){
      if(!this.guidebook&&!this.trip.buy(PRICES.guide,'Folio city guide'))return this.short();
      const first=!this.guidebook;this.guidebook=true;
      this.resume();
      if(first)this.ui.toast('Guide saved  ·  Press T to read it on the train');
    }else if(what==='pass'){
      if(!this.trip.dayPass&&!this.trip.buyDayPass())return this.short();
      this.pass=true;this.resume();this.ui.toast('Day pass on your card  ·  All zones, all day');this.mission('daypass');
    }else if(what==='coffee-take'){
      const lume=this.panel==='lumeCafe';
      if(!lume&&this.trip.voucher){
        this.trip.voucher=false;this.trip.bought.push('Coffee at Kettle & Co. (from Nyx)');this.trip.save();
        this.coffee=true;this.resume();this.ui.toast('Coffee on Nyx  ·  the crew voucher is used');this.mission('coffee');return;
      }
      if(!this.trip.buy(lume?PRICES.lume:PRICES.coffee,lume?'Espresso at Caffè Lume':'Coffee at Kettle & Co.'))return this.short();
      this.coffee=true;this.resume();this.ui.toast('Enjoy your coffee  ·  '+this.trip.money(lume?PRICES.lume:PRICES.coffee));
      if(!lume)this.mission('coffee');
    }
  }
  short(){this.ui.toast('Not enough on your card  ·  '+this.trip.money()+' left',3000)}
  mission(id){
    const m=this.trip.achieve(id);
    if(m)this.ui.toast('Mission done: '+m.text+'  ·  +'+m.pts+' points  ·  +3.00 on your card',4200);
  }
  // What the player has just done that a mission asks for (each frame of play).
  watchMissions(){
    const p=this.player,was=this.wasAboard;
    if(p.aboard&&!was){this.mission('ride');this.rodeFrom=p.stationId}
    if(!p.aboard&&was&&p.stationId===2&&this.rodeFrom!==2)this.mission('airport');
    if(p.aboard&&p.seat)this.mission('seat');
    if(p.cab)this.mission('front');
    if(p.onStreet)this.mission(['gardens','market',null,'lanterns','kiln',null,'harbour','observatory'][p.stationId]);
    this.wasAboard=p.aboard;
  }
  // flow.js: what the doors and barriers of the airport let through now
  watchFlow(){
    const st=this.trip.flight?.stage,p=this.player;
    flow.screened=st==='screened'||st==='boarded';flow.boarded=st==='boarded';
    flow.arriving=!!this.trip.arrival;this.world.stations[2].claimMine=flow.arriving;
    // the flight does not wait: the gate closes 90 s before departure
    const fl=this.trip.flight;
    if(fl?.departure!=null&&(st==='checked'||st==='screened')&&this.sim.t>fl.departure-90){
      this.trip.miss();
      this.say('Gate A1 is now closed. Passengers for flight '+fl.code+' who have not boarded, please see desk 01.');
      this.ui.toast('You missed '+fl.code+'  ·  desk 01 puts you on the next flight',4500);
    }
    if(p.stationId===2&&!p.aboard){
      const z=p.z-STOPS[2].z;
      if(p.x>PLAN.wall+.05&&z<PLAN.line)flow.airside=true;
      else if(p.x<8.75||z>PLAN.line+.3)flow.airside=false;
    }else flow.airside=false;
    // in the cabin: the seat on the boarding pass closes the door
    const seat=p.seat?.spot?.cabin;
    if(seat&&seat!==this.lastSeat){
      this.lastSeat=seat;
      if(st==='boarded'&&seat===this.trip.flight.seat&&!this.seated)setTimeout(()=>this.action('takeoff'),900);
      else if(st==='boarded'&&seat!==this.trip.flight.seat)this.ui.toast('This is seat '+seat+'  ·  yours is '+this.trip.flight.seat,3000);
    }
    if(!seat)this.lastSeat=null;
  }
  // Boarding calls for Gate A1, heard anywhere in the terminal: when the flight starts boarding, at the final call
  // (repeated while it lasts) and when the gate closes. A chime, a caption, and a voice from the browser's own speech.
  gateCalls(sim){
    const p=this.player;
    if(p.stationId!==2||p.aboard){this.lastStatus=null;return}
    const f=gateAt(sim.t),t=sim.t,fl=this.trip.flight;
    if(f.code!==this.lastCode){this.lastCode=f.code;this.lastStatus=f.status;this.nextCall=t+25;return}
    let line=null;
    const mine=fl&&fl.code===f.code&&fl.stage!=='boarded';
    if(f.status!==this.lastStatus){
      this.lastStatus=f.status;
      line=f.status==='Boarding'?'Aurelia Air flight '+f.code+' to '+f.city+' is now boarding at gate A1. Please have your boarding pass ready.':
        f.status==='Final call'?'This is the final call for flight '+f.code+' to '+f.city+'. Please go immediately to gate A1.':
        f.status==='Closed'?'Flight '+f.code+' to '+f.city+' is now closed. Gate A1 is closed.':null;
      this.nextCall=t+(f.status==='Final call'?60:120);
    }else if((f.status==='Boarding'||f.status==='Final call')&&t>this.nextCall){
      this.nextCall=t+(f.status==='Final call'?60:120);
      line=f.status==='Final call'?'Final call for flight '+f.code+' to '+f.city+', gate A1.':'Flight '+f.code+' to '+f.city+' is boarding at gate A1.';
    }
    if(!line&&t>(this.nextGeneral??(this.nextGeneral=t+70))&&performance.now()-(this.lastSayAt||0)>20000){   // (never on top of another call)
      this.nextGeneral=t+150;
      const general=[
        'Please keep your baggage with you at all times. Unattended baggage may be removed.',
        'Baggage from Aurelia Air flight AU 205 from Liora is now arriving on belt 1.',
        'Trains to the city: the M1 to Old Market and Central Plaza leaves from the platform, through the arrivals exit.',
        'Liquids over one hundred millilitres must be left before security.'];
      line=general[(this.generalIndex=(this.generalIndex??-1)+1)%general.length];
    }
    if(!line)return;
    if(mine&&f.status==='Final call')line+=' Passenger in seat '+fl.seat+', your gate is closing.';
    this.say(line);
  }
  say(line){
    this.lastCall=line;this.lastSayAt=performance.now();
    this.ui.caption(line,Math.max(5000,line.length*70));
    this.chime();
    try{
      if(window.speechSynthesis&&!this.settings.muted&&!this.qa){
        const u=new SpeechSynthesisUtterance(line);
        const voice=speechSynthesis.getVoices().find(v=>/en-GB/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));
        if(voice)u.voice=voice;
        u.rate=.95;u.volume=Math.min(1,this.settings.volume/100);
        speechSynthesis.cancel();setTimeout(()=>speechSynthesis.speak(u),900);
      }
    }catch{}
  }
  chime(){
    const ctx=this.sound?.ctx;if(!ctx||this.settings.muted)return;
    const t=ctx.currentTime;
    [[659,0],[523,.32],[392,.64]].forEach(([f,d])=>{
      const o=ctx.createOscillator();o.type='sine';o.frequency.value=f;
      const g=ctx.createGain();g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.09,t+d+.02);g.gain.exponentialRampToValueAtTime(.0005,t+d+.9);
      o.connect(g);g.connect(this.sound.sends);o.start(t+d);o.stop(t+d+1);
    });
  }
  endTour(){
    Object.assign(this,this.beforeTour);this.sim=this.lineSim();this.ui.capUntil=0;this.redraw=true;
    if(this.mode==='play'){this.open('pause');return}
    this.resume();
  }
  input(){
    const canvas=this.engine.canvas;
    const mouse=(x,y)=>{
      const s=.00042+this.settings.sensitivity*.000045;
      this.player.look(x*s,y*s);
    };
    canvas.addEventListener('pointerdown',ev=>{
      if(this.panel||this.mode!=='play'||ev.button!==0)return;
      if(!document.pointerLockElement){
        // (one finger looks while another holds the joystick: follow only this pointer)
        this.drag=[ev.clientX,ev.clientY];this.dragId=ev.pointerId;this.dragScale=ev.pointerType==='touch'?2.3:1;try{canvas.setPointerCapture?.(ev.pointerId)}catch{}
        if(ev.pointerType==='mouse')this.capture();
      }
    });
    window.addEventListener('pointermove',ev=>{
      if(this.panel||this.mode!=='play')return;
      if(document.pointerLockElement===canvas)mouse(ev.movementX,ev.movementY);
      else if(this.drag&&ev.pointerId===this.dragId){
        mouse((ev.clientX-this.drag[0])*this.dragScale,(ev.clientY-this.drag[1])*this.dragScale);
        this.drag=[ev.clientX,ev.clientY];
      }
    });
    window.addEventListener('pointerup',ev=>{if(ev.pointerId===this.dragId||ev.pointerType==='mouse')this.drag=null});
    window.addEventListener('pointercancel',ev=>{if(ev.pointerId===this.dragId)this.drag=null});
    document.addEventListener('pointerlockchange',()=>{
      if(document.pointerLockElement===canvas)this.drag=null;
      else if(this.mode==='play'&&!this.panel&&!this.qa)this.open('pause');
    });
    window.addEventListener('keydown',ev=>{
      if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
      const code=ev.code;if(ev.repeat)return;
      if(code==='Escape'){
        if(this.mode==='tour')this.endTour();
        else if(this.panel)this.action('back');
        else if(this.mode==='play')this.open('pause');
        return;
      }
      if(this.panel){
        if(this.panel==='guide'&&code==='KeyT'||this.panel==='missions'&&code==='KeyJ')this.action('back');
        return;
      }
      if(code==='KeyM')return this.action('mute');
      if(code==='KeyC')return this.action('tour');
      if(this.mode==='welcome'){
        if(code==='Enter'&&ev.target.tagName!=='BUTTON')this.action('enter');
        return;
      }
      if(code==='KeyH'){this.hidden=!this.hidden;this.ui.refresh();return}
      if(code==='KeyP'){this.showFPS=!this.showFPS;this.ui.refresh();return}
      if(this.mode!=='play')return;
      if(code==='KeyV'){
        const p=this.player;
        if(p.toggleCab()){
          this.keys.clear();
          this.ui.toast(p.cab?'Front view  ·  V to return':p.seat?'Back in your seat':'Back in the carriage');
        }else this.ui.toast(p.aboard?'Finish boarding or sitting first':'Board M1 for a view from the cab');
        return;
      }
      if(code==='KeyF'){
        this.player.toggleFree(this.sim);this.ui.toast(this.player.free?'Free camera  ·  Space up  /  Q down':'Back on foot');return;
      }
      if(code==='KeyT')return this.open('guide');
      if(code==='KeyJ')return this.open('missions');
      if(code==='KeyE'){
        this.player.interact(this.sim,(key,h)=>this.action(key,h));return;
      }
      this.keys.add(code);
      if(code==='Space'||code.startsWith('Arrow'))ev.preventDefault();
    });
    window.addEventListener('keyup',ev=>this.keys.delete(ev.code));
    window.addEventListener('blur',()=>{this.keys.clear();this.drag=null});
    if(touchScreen())this.touch=new Touch(this);
    if(new URLSearchParams(location.search).get('debug')==='people')this.peopleDebug=new PeopleDebug(this);
    window.addEventListener('resize',()=>this.resize());
    document.addEventListener('visibilitychange',()=>{
      this.last=performance.now();
      if(document.hidden&&this.mode==='play'&&!this.panel&&!this.qa)this.open('pause');
    });
  }
  frame(dt,now=performance.now()) {
    const e=this.engine,c=e.camera;
    let sim=this.sim;
    const desiredFov=this.mode==='welcome'?57:this.settings.fov;
    if(this.mode==='welcome'){
      this.clock+=dt;
      if(this.startId===0)this.time=-1.758-1.13*Math.exp(-this.clock*.185);
      else this.time=(this.startId===2?135.8:69.74)+1.411*(1-Math.exp(-this.clock*.166));
      sim=tripAt(this.time);
      const start=this.startId||this.streetStart||this.exitStart?this.player:START;
      c.position.set(start.x+Math.sin(this.clock*.12)*.056,(start.elevation||0)+1.643,start.z+.19*Math.exp(-this.clock*.26));
      c.rotation.set(start.pitch,start.yaw,0,'YXZ');
      c.fov=desiredFov;
    }else if(this.mode==='tour'){
      this.tourTime+=dt;
      if(this.tourTime>=this.tourDuration){this.endTour();return}
      const shot=directTour(this.tourTime);
      sim=shot.sim;this.time=sim.t;this.tourLabel=shot.label;
      c.fov=shot.fov;c.position.set(...shot.eye);c.lookAt(...shot.at);
    }else{
      this.time+=dt;sim=this.lineSim();
      const key=this.keys;
      const yaw=Number(key.has('ArrowRight'))-Number(key.has('ArrowLeft'));
      const pitch=Number(key.has('ArrowDown'))-Number(key.has('ArrowUp'));
      this.player.look(yaw*dt*1.63,pitch*dt*1.23);
      const wasAbove=this.player.onStreet;
      this.player.update(dt,key,sim,(surface,id)=>this.sound?.step(surface,id));
      this.player.camera(c,sim,this.settings);c.fov=this.player.cab?clamp(desiredFov+7,60,83):desiredFov;
      this.watchMissions();
      this.watchFlow();
      this.gateCalls(sim);
      if(!wasAbove&&this.player.onStreet)this.ui.arrive(this.player.station.exit);
      else if(wasAbove&&!this.player.onStreet)this.ui.arrive(this.player.station.name);
      else if(sim.stopped&&!this.sim.stopped&&!this.player.onStreet&&(this.player.aboard||this.player.stationId===sim.stop.id))this.ui.arrive(sim.stop.name);
    }
    c.updateProjectionMatrix();
    // The M1 drives the crowd; the line the player is on drives the signs.
    const m1=sim.line==='M2'?tripAt(sim.t):sim;
    this.world.update(m1,this.mode==='play'&&!this.player.free&&!this.player.aboard?this.player:null,M2.tripAt(sim.t),sim);
    this.sound?.update(sim,this.sim,c,this.player,this.mode);
    if(this.ambience&&this.mode!=='welcome')this.ambience.update(c.position,placeOf(c.position),sim);
    this.sim=sim;e.draw(sim);
    this.ui.update(now);
    this.touch?.update();
    this.peopleDebug?.update();
    this.redraw=false;
  }
  run(){
    this.last=performance.now();
    const loop=now=>{
      const ms=now-this.last;
      if(this.panel&&!this.redraw||this.mode==='welcome'&&ms<39&&!this.redraw){
        requestAnimationFrame(loop);return;
      }
      this.last=now;
      if(ms>0)this.fps=mix(this.fps||1000/ms,1000/ms,.064);
      this.frame(this.panel?0:clamp(ms*.001,0,.152),now);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
async function boot(){
  const qa=params.has('qa');
  const announce=async (message,percent)=>{
    note.textContent=message;
    document.querySelector('#loaded').style.width=percent+'%';
    // Give the browser a chance to paint between the heavier tasks.
    await new Promise(resolve=>setTimeout(resolve,22));
  };
  const locationName=new Map([['lanterns','Lantern Row'],['lantern-row','Lantern Row'],['kiln','Kiln Hill Park'],['kiln-hill','Kiln Hill'],['interchange','Central Plaza · M2'],['harbour','Harbour Gate'],['harbour-gate','Harbour Gate'],['observatory','Observatory Hill'],['observatory-hill','Observatory'],['market','Old Market'],['market-exit','Old Market'],['square','Market Square'],['airport','Airport Terminal'],['gardens','Civic Gardens']]).get(params.get('start'))||'Central Plaza';
  const stages={},mark=phase=>stages[phase]=Math.round(performance.now());
  mark('modules');
  const probes=params.get('probes')==='live'?null:loadProbes();
  await announce('Opening '+locationName+'…',7);
  const e=new Engine(canvas);
  mark('graphics');
  const settings=readSettings(e.gpu);
  if(Object.hasOwn(presets,params.get('preset')))settings.quality=params.get('preset');
  e.quality=e.fp16?settings.quality:'Performance';
  // Decode the cast while the GPU textures and procedural meshes are built.
  const cast=(!qa||!params.has('casting'))?loadCast(e).then(lib=>{mark('cast');return lib}):null;
  cast?.catch(fail);
  await announce('Drawing maps and signs…',16);
  const art=new Art();mark('prints');
  await announce('Loading the train and station finishes…',28);
  await e.init(art);mark('textures');
  e.resize(settings.quality,innerWidth,innerHeight,qa);
  await announce('Building the Airport Line…',46);
  const world=new World(e);mark('geometry');
  e.camera.position.set(START.x,1.65,START.z);
  await announce('Lighting the platforms and streets…',66);
  const cached=await probes;stages.cached=!!cached;
  world.update(tripAt(0));e.bake(world,cached);mark('probes');
  if(cast){
    await announce('Bringing in the passengers…',81);
    world.crowd=await populate(e,world,await cast,true);mark('people');
    world.residents=new Residents(world.crowd);
    e.casters=new MovingShadows(e,world);
  }
  e.markCabin(world.train.parent);
  const game=new Experience(e,world,settings,qa);
  arenaConnect().then(on=>{if(on)console.log('IronCrypt Arena link on')});
  function view({time=-2,eye=[3.3,1.65,31],at=[3.15,1.58,20],fov=61,relative=false}={}){
    const sim=tripAt(time),c=e.camera;
    if(relative){
      eye=[eye[0],eye[1],eye[2]+sim.z];at=[at[0],at[1],at[2]+sim.z];
    }
    c.fov=fov;c.updateProjectionMatrix();c.position.set(...eye);c.lookAt(...at);
    world.update(sim);e.draw(sim);
    return {gpu:e.gpu,quality:e.quality,calls:e.calls,triangles:e.triangles,time:sim.t,z:sim.z};
  }
  await announce('Preparing your view of '+locationName+'…',93);
  game.frame(0);
  loading.hidden=true;
  mark('firstFrame');
  if(qa){
    window.metro={view,engine:e,world,game,tripAt,directTour,stages,life:{state:life,whereNow,eventsOn,newsFor,dayOf}};
    console.log('Loading (ms) '+JSON.stringify(stages));
  }
  else game.run();
}
boot().catch(fail);
