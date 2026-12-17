import {loadProbes} from './probes.js';
import {merchants} from './market-guide.js';
import {Engine,presets} from './renderer.js';
import {MovingShadows} from './moving-shadows.js';
import {World} from './world.js';
import {populate,loadCast} from './crowd.js';
import {SoundScene} from './sound.js';
import {Art} from './graphics.js';
import {tripAt,boardAt,STOPS} from './timetable.js';
import {Player,START} from './player.js';
import {Interface,readSettings} from './ui.js';
import {directTour,TOUR_DURATION} from './tour.js';
import {clamp,mix} from './math.js';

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
    // Optional local deep links offer a quick way to inspect another stop.
    this.chooseStart(params.get('start'));
    this.clock=0;this.fps=0;
    this.tourTime=0;this.tourDuration=TOUR_DURATION;
    this.marketVisits=new Set();
    this.ui=new Interface(this);
    this.input();
  }
  chooseStart(name){
    const station=({airport:2,market:1,'market-exit':1,square:1})[name];
    this.startId=Number.isInteger(station)?station:0;
    this.streetStart=name==='gardens'||name==='square';
    this.exitStart=name==='exit'||name==='market-exit';
    this.time=this.startId===2?135.8:this.startId===1?69.74:-2.88;
    const p=this.player;
    p.reset(this.startId);
    if(this.startId===2){
      Object.assign(p,{x:19.535,z:692.481,yaw:-.196,pitch:-.043});
    }else if(this.exitStart){
      Object.assign(p,{x:6.881,z:14.749+STOPS[this.startId].z,yaw:-Math.PI/2,pitch:.223});
    }else if(this.streetStart){
      Object.assign(p,this.startId===0?
        {x:30.474,z:16.825,elevation:this.world.gardens.level,yaw:-.342,pitch:-.027}:
        {x:29.9,z:336.8,elevation:this.world.square.level,yaw:-1.19,pitch:.016});
    }else if(this.startId===1){
      Object.assign(p,{x:3.367,z:347.816,yaw:-.172,pitch:-.057});
    }
    this.sim=tripAt(this.time);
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
      this.audioReady=this.sound.init().catch(err=>{
        console.warn('Sound unavailable',err);this.ui.toast('Audio could not be loaded');
      });
    }catch(err){console.warn('Audio unavailable',err)}
  }
  action(what) {
    if(what==='map')what='guide';
    if(what.startsWith('start-')){
      this.chooseStart(what.slice(6));this.ui.capUntil=this.ui.msgUntil=0;
      this.keys.clear();this.drag=null;
      what='enter';
    }
    const p=this.player;
    if(['enter','restart','tour'].includes(what))this.enableAudio();
    if(what==='enter'||what==='restart'){
      if(what==='restart'){p.reset();this.time=-14;this.sim=tripAt(this.time)}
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
      this.marketVisits.add(id);this.resume();
      this.ui.toast(merchants[id].item+'  ·  Saved in your line guide (T)',3500);
    }else if(['locations','settings','guide','help','pause','info','ticket','coffee','lumeCafe','gate','heritage','flights','airportInfo','folio','drop0','drop1','drop2'].includes(what)){
      this.open(what);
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
      const next=boardAt(STOPS[p.stationId],this.time);
      if(!next.here)this.time+=Math.max(0,next.remaining-12);
      this.sim=tripAt(this.time);this.ui.arrive(p.onStreet?p.station.exit:STOPS[p.stationId].name);this.resume();
    }else if(what==='take-guide'){
      const first=!this.guidebook;this.guidebook=true;
      this.resume();
      if(first)this.ui.toast('Guide saved  ·  Press T to read it on the train');
    }else if(what==='pass'||what==='coffee-take'){
      this[what==='pass'?'pass':'coffee']=true;
      this.resume();this.ui.toast(what==='pass'?'City Pass collected  ·  All zones':'Enjoy your coffee.');
    }
  }
  endTour(){
    Object.assign(this,this.beforeTour);this.sim=tripAt(this.time);this.ui.capUntil=0;this.redraw=true;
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
        this.drag=[ev.clientX,ev.clientY];canvas.setPointerCapture?.(ev.pointerId);
        if(ev.pointerType==='mouse')this.capture();
      }
    });
    window.addEventListener('pointermove',ev=>{
      if(this.panel||this.mode!=='play')return;
      if(document.pointerLockElement===canvas)mouse(ev.movementX,ev.movementY);
      else if(this.drag){
        mouse(ev.clientX-this.drag[0],ev.clientY-this.drag[1]);
        this.drag=[ev.clientX,ev.clientY];
      }
    });
    window.addEventListener('pointerup',()=>this.drag=null);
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
        if(this.panel==='guide'&&code==='KeyT')this.action('back');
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
      if(code==='KeyE'){
        this.player.interact(this.sim,key=>this.action(key));return;
      }
      this.keys.add(code);
      if(code==='Space'||code.startsWith('Arrow'))ev.preventDefault();
    });
    window.addEventListener('keyup',ev=>this.keys.delete(ev.code));
    window.addEventListener('blur',()=>{this.keys.clear();this.drag=null});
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
      this.time+=dt;sim=tripAt(this.time);
      const key=this.keys;
      const yaw=Number(key.has('ArrowRight'))-Number(key.has('ArrowLeft'));
      const pitch=Number(key.has('ArrowDown'))-Number(key.has('ArrowUp'));
      this.player.look(yaw*dt*1.63,pitch*dt*1.23);
      const wasAbove=this.player.onStreet;
      this.player.update(dt,key,sim,(surface,id)=>this.sound?.step(surface,id));
      this.player.camera(c,sim,this.settings);c.fov=this.player.cab?clamp(desiredFov+7,60,83):desiredFov;
      if(!wasAbove&&this.player.onStreet)this.ui.arrive(this.player.station.exit);
      else if(wasAbove&&!this.player.onStreet)this.ui.arrive(this.player.station.name);
      else if(sim.stopped&&!this.sim.stopped&&!this.player.onStreet&&(this.player.aboard||this.player.stationId===sim.stop.id))this.ui.arrive(sim.stop.name);
    }
    c.updateProjectionMatrix();
    this.world.update(sim,this.mode==='play'&&!this.player.free&&!this.player.aboard?this.player:null);
    this.sound?.update(sim,this.sim,c,this.player,this.mode);
    this.sim=sim;e.draw(sim);
    this.ui.update(now);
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
  const locationName=new Map([['market','Old Market'],['market-exit','Old Market'],['square','Market Square'],['airport','Airport Terminal'],['gardens','Civic Gardens']]).get(params.get('start'))||'Central Plaza';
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
    e.casters=new MovingShadows(e,world);
  }
  e.markCabin(world.train.parent);
  const game=new Experience(e,world,settings,qa);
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
    window.metro={view,engine:e,world,game,tripAt,directTour,stages};
    console.log('Loading (ms) '+JSON.stringify(stages));
  }
  else game.run();
}
boot().catch(fail);
