import * as T from '../vendor/three.module.min.js';
import {clamp,mix,smooth,random} from './math.js';
import {STOPS} from './timetable.js';
import {cuesFor,sinceEvent} from './cues.js';
import {outdoorSamples} from './outdoor-sound.js';
import {ferryAt} from './ferry.js';
import {streetCarAt} from './streetcar.js';

function gainNode(ctx,value,output){
  const node=ctx.createGain();node.gain.value=value;
  if(output)node.connect(output);
  return node;
}
function filter(ctx,type,frequency,Q,output){
  const n=ctx.createBiquadFilter();
  n.type=type;n.frequency.value=frequency;n.Q.value=Q;
  if(output)n.connect(output);
  return n;
}
function reflection(ctx,seconds,out){
  const ir=ctx.createBuffer(2,Math.floor(ctx.sampleRate*seconds),ctx.sampleRate);
  const rnd=random(1246);
  for(let side=0;side<2;side++){
    const a=ir.getChannelData(side);
    let b=0;
    for(let i=0;i<a.length;i++){
      const t=i/ctx.sampleRate;
      b=.816*b+.184*(rnd()*2-1);
      a[i]=b*Math.exp(-6.25*t/seconds)*smooth(.019,.079,t);
    }
    for(const n of [.031,.049,.072,.091,.137,.173]){
      const i=Math.round((n+rnd()*.012)*ctx.sampleRate);
      if(i<a.length)a[i]=Math.exp(-n*6.1)*2.1*(side?-1:1);
    }
  }
  const c=ctx.createConvolver();
  c.buffer=ir;c.connect(out);
  return filter(ctx,'lowpass',4646,.57,c);
}
function set(param,x,t,tau=.064){
  param.setTargetAtTime(x,t,tau);
}
const seekable=new Set(['brake','approach','unseal','seal','drive']);
const pattern={
  signature:[[0,659.255,.486,.103],[.255,987.77,.51,.08],[.523,880,.744,.077]],
  release:[[0,554.36,.29,.083],[.149,739.99,.449,.072]],
  warning:[[0,739.989,.193,.096],[.393,739.989,.181,.098],[.786,739.989,.183,.102],[1.179,739.989,.187,.103],[1.572,739.989,.192,.102],[1.965,554.36,.393,.115]]
};
const loadJson=async name=>fetch('assets/sound/'+name+'.json').then(r=>r.json());
const nearStop=z=>STOPS.reduce((a,b)=>Math.abs(z-a.z)<Math.abs(z-b.z)?a:b);

// All scheduling accepts explicit audio time. OfflineAudioContext can render
// the actual game mix and its timed events alongside a stepped camera tour.
export class SoundScene{
  constructor(ctx,settings,caption=null,offline=false){
    this.ctx=ctx;this.settings=settings;this.offline=offline;
    this.caption=caption;this.rnd=random(1852);
    this.ready=false;this.paused=false;
    this.samples={};this.loops={};this.motors=[];
    this.right=new T.Vector3();this.eye=new T.Vector3();
    this.running=new Set();this.steps=new WeakMap();
    this.master=gainNode(ctx,0,ctx.destination);
    this.limit=ctx.createDynamicsCompressor();
    this.limit.threshold.value=-13;this.limit.ratio.value=4.1;this.limit.knee.value=11;
    this.limit.attack.value=.004;this.limit.release.value=.257;
    this.limit.connect(this.master);
    this.bus=filter(ctx,'highpass',32,.65,this.limit);
    this.room=gainNode(ctx,.285,reflection(ctx,2.48,this.bus));
    this.car=gainNode(ctx,.163,reflection(ctx,.495,this.bus));
    this.sends=gainNode(ctx,1,this.bus);this.sends.connect(this.room);this.sends.connect(this.car);
    this.tracks=filter(ctx,'lowpass',8300,.615,this.sends);
    const speaker=filter(ctx,'lowpass',4040,.778,this.sends);
    this.stationAudio=speaker;
    this.speaker=filter(ctx,'highpass',241,.797,speaker);
    const resonance=filter(ctx,'peaking',1960,1.54,this.speaker);
    resonance.gain.value=2.2;this.speaker=resonance;
    const echo=ctx.createDelay(.55);echo.delayTime.value=.112;
    speaker.connect(echo);echo.connect(gainNode(ctx,.167,this.room));
    this.level(settings);
  }
  async init(){
    const [lines,library]=await Promise.all([loadJson('lines'),loadJson('library')]);
    this.lines=lines;this.library=library;
    const entries=Object.keys(library).concat(Object.keys(lines));
    await Promise.all(entries.map(async name=>{
      const response=await fetch('assets/sound/'+name+(name in lines?'.wav':'.ogg'));
      if(!response.ok)throw new Error('Could not load sound '+name);
      this.samples[name]=await this.ctx.decodeAudioData(await response.arrayBuffer());
    }));
    outdoorSamples(this.ctx,this.samples);
    for(const [name,source,channel] of [
      ['leftAir','extractor'],['rightAir','extractor'],['nearCrowd','voices'],['farCrowd','voices'],
      ['coffee','cups'],['distant','tube'],['airport','turbine'],
      ['rails','rolling',this.tracks],['bogie','flange',this.tracks],['rush','tube',this.tracks],
      ['cabin','extractor',this.tracks],
      ['shuttle','launch'],['water','cascade'],['leaves','sycamores'],['streetcar','rolling']
    ])this.loops[name]=this.loop(source,channel);
    for(const [ratio,amplitude] of [[.5,.011],[1,.022],[1.008,.006],[2.02,.007],[5.03,.004],[7.024,.002]]){
      const ctx=this.ctx,osc=ctx.createOscillator();
      const node=gainNode(ctx,0,this.tracks);
      osc.type='sine';osc.frequency.value=91.67*ratio;osc.connect(node);
      osc.start();this.motors.push({osc,node,ratio,amplitude});
    }
    this.ready=true;
    return this;
  }
  level(settings){
    this.settings=settings;
    const gain=settings.muted?0:1.524*Math.pow(settings.volume*.01,1.29);
    set(this.master.gain,gain,this.ctx.currentTime,.048);
  }
  pause(value){
    if(this.offline)return;
    this.paused=value;
    if(value)this.ctx.suspend().catch(()=>{});
    else this.ctx.resume().catch(()=>{});
  }
  loop(name,channel=this.sends){
    const ctx=this.ctx,src=ctx.createBufferSource(),p=ctx.createStereoPanner();
    src.buffer=this.samples[name];src.loop=true;
    src.connect(p);
    const gain=gainNode(ctx,0,channel);p.connect(gain);
    src.start(0,this.rnd()*src.buffer.duration);
    return {gain:gain.gain,pan:p.pan,rate:src.playbackRate,src};
  }
  adjust(name,gain,pan,rate,t){
    const loop=this.loops[name];
    set(loop.gain,Math.max(0,gain),t,.091);
    set(loop.pan,clamp(pan,-.986,.986),t,.092);
    set(loop.rate,rate,t,.141);
  }
  pan(x,z){
    const dx=x-this.eye.x,dz=z-this.eye.z;
    return clamp((this.right.x*dx+this.right.z*dz)/Math.hypot(dx,dz,1.7),-.92,.92);
  }
  play(key,t,amp,pan=0,rate=1,bus=this.sends,offset=0){
    const ctx=this.ctx,src=ctx.createBufferSource(),buffer=this.samples[key];
    if(!buffer||amp<.001||offset*rate>=buffer.duration-.01)return;
    const p=ctx.createStereoPanner();p.pan.value=clamp(pan,-1,1);
    const gain=gainNode(ctx,amp,bus);
    if(offset>.103){
      gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(amp,t+.059);
    }
    src.buffer=buffer;src.playbackRate.value=rate;
    src.connect(p);p.connect(gain);
    const sound={src,gain,end:t+buffer.duration/rate-offset,key};
    this.running.add(sound);
    src.onended=()=>this.running.delete(sound);
    src.start(t,offset*rate);
    return sound;
  }
  bell(key,t,amp,pan){
    const ctx=this.ctx;
    for(const [delay,pitch,length,level] of pattern[key]){
      const start=t+delay;
      for(const [ratio,strength,fall] of [[1,1,.44],[2.005,.217,.248],[3.007,.102,.204]]){
        const osc=ctx.createOscillator(),p=ctx.createStereoPanner();
        const g=gainNode(ctx,0,this.sends);
        p.pan.value=pan;osc.frequency.value=pitch*ratio;
        osc.connect(p);p.connect(g);
        const a=amp*level*strength;
        g.gain.setValueAtTime(0,start);
        g.gain.linearRampToValueAtTime(a,start+.014);
        g.gain.exponentialRampToValueAtTime(.000027,start+length*(.88+fall));
        osc.start(start);osc.stop(start+length*1.38+.024);
      }
    }
  }
  step(surface,id,time=this.ctx.currentTime){
    if(!this.ready||this.paused)return;
    const outside=surface==='square';
    this.play((outside?'stone':surface)+(id%2),time,outside?.142:.184,(id%2?1:-1)*.18,(outside?.806:.911)+.165*this.rnd());
  }
  fade(t){
    for(const s of this.running){
      if(s.end<t){this.running.delete(s);continue}
      s.gain.gain.cancelScheduledValues(t);
      set(s.gain.gain,0,t,.035);s.src.stop(t+.175);
    }
    this.running.clear();
  }
events(sim,state,t,seek){
    const {station,inside,level,pan,indoor}=state;
    const elapsed=seek?.005:sim.t-this.last;
    for(const event of cuesFor(sim.line)){
      const {source,sound,rate}=event;
      const delta=sinceEvent(sim.t,event);
      const late=seek&&seekable.has(sound)&&delta<12.3;
      if(delta>elapsed+.000001&&!late)continue;
      if(!seek&&delta>=elapsed&&elapsed>0)continue;
      const fixed=typeof source==='number',train=source==='train';
      let amount=event.gain;
      if(fixed){
        if(station.id!==source||indoor<.1)continue;
        amount*=indoor*mix(1,.102+.227*sim.doors,inside);
      }else if(source==='car'){
        amount*=mix(level*.091,1,inside);
      }else if(source==='local'){
        amount*=mix(level,1,inside);
      }else amount*=level*mix(1,.625,inside);
      if(amount<.008)continue;
      const bearing=fixed?this.pan(4.72,Math.round(this.eye.z/15)*15)*.516:pan*(train?.829:.342);
      if(pattern[sound])this.bell(sound,t,amount,bearing);
      else if(this.lines[sound]){
        if(t<(this.paUntil??0)-.09)continue;
        const line=this.play(sound,t,amount*.979,bearing,1,this.speaker);
        if(line&&amount>.282){
          this.caption?.(this.lines[sound],(line.end-t+.303)*1000);
          this.paUntil=line.end;
        }
      }else this.play(sound,t,amount,bearing,rate,this.tracks,late?delta:0);
    }
  }
  nearbySteps(player,sim,t,seek){
    const crowd=player?.world?.crowd;
    if(!crowd)return;
    for(const a of crowd.walkers){
      if(!a.actor.visible||a.speed<.3)continue;
      const p=a.actor.position,d=this.eye.distanceTo(p);
      if(d>12)continue;
      const phase=Math.floor(a.progress*2/(a.pose.options.stride||1.17));
      const old=this.steps.get(a);this.steps.set(a,phase);
      if(old==null||old===phase||seek)continue;
      this.play((p.x<1.473?'car':p.y>.15?'stairs':'stone')+(phase%2),t,
          .123/(1+.224*d*d),this.pan(p.x,p.z),.841+.214*this.rnd());
    }
  }
  update(sim,previous,camera,player,mode,t=this.ctx.currentTime){
    if(!this.ready||this.paused||mode==='welcome')return;
    if(this.last===sim.t)return;
    const seek=this.last==null||sim.t<this.last||sim.t-this.last>.52;
    if(seek){this.fade(t);this.paUntil=0}
    const pos=this.eye.copy(camera.position),{x,z}=pos;
    this.right.set(1,0,0).applyQuaternion(camera.quaternion);
    const station=nearStop(z);
    const street=station.id!==2?smooth(14.4,25.74,x)*smooth(3.8,7.9,pos.y):0;
    const market=station.id===1?street:0,park=street-market;
    const hall=market/(1+.013*(x-38.52)**2+.012*Math.max(0,Math.abs(z-station.z)-9)**2);
    const indoor=(1-street)*(1-smooth(36,46,Math.abs(z-station.z))),airport=station.id===2?indoor:0;
    const dz=z-sim.z,behind=Math.max(0,Math.abs(dz)-23);
    const inside=(1-smooth(1.16,1.725,Math.abs(x)))*(1-smooth(23.15,24.06,Math.abs(dz)))*(1-smooth(2.3,3.12,pos.y));
    const distance=Math.hypot(Math.max(0,Math.abs(x)-1.22),behind,pos.y-1.06);
    const level=(1-.996*street)*(1-smooth(60,112,distance))/(1+.055*distance+.00053*distance*distance);
    const pan=this.pan(0,sim.z+clamp(dz,-22.6,22.6))*(1-.853*inside);
    const speed=Math.abs(sim.speed),run=clamp(speed/14.3),travel=Math.sqrt(run);
    // The listener reaches the bridge at a different time in each car.
    const basin=1-smooth(73.1,82.2,Math.abs(z-480));
    const tunnel=(1-indoor)*(1-basin)*travel;
    const hears=1-inside*(.739-.453*sim.doors);
    const crowd=hears*indoor,lo=t*.263;
    const wander=t*.452;
    const stationBed=hears*(1-.967*street)*(.86+.14*indoor)*(1-basin*.903);
    const lounge=airport*smooth(5.32,16.7,x);
    const diffuse=station.id===1?1.129:station.id===2?1.381:.935;
    const pa=t<(this.paUntil||0)?.741:1;
    const energy=level*pa,light=.943+.057*Math.sin(6.15*t);
    set(this.stationAudio.frequency,4040-3310*street,t,.13);
    set(this.room.gain,.041+.314*stationBed*diffuse,t,.16);
    set(this.car.gain,.166*inside*(1-.273*basin),t,.11);
    set(this.tracks.frequency,mix(8530,3010,inside*(1-sim.doors))*(1-.588*smooth(14,49,distance)),t);
    this.adjust('leftAir',.109*stationBed*light,-.674,.81,t);
    this.adjust('rightAir',.084*stationBed,.736,1.021,t);
    this.adjust('nearCrowd',(.084*crowd+.027*inside+.082*park+.137*hall+.016*market)*(.86+.156*Math.cos(wander))*pa,
      this.pan(market>.21?38.58:8.171,station.z+(market>.21?6.74:16.83))*.79,.931,t);
    this.adjust('farCrowd',(.043*crowd+.015*inside+.067*park+.088*hall+.013*market)*(.845+.155*Math.cos(.761*wander)),
      this.pan(market>.21?40.225:4.385,station.z-11.326)*.728,1.046,t);
    const cups=lounge/(1+.111*Math.hypot(x-17.6,z-station.z-2.19));
    const cafeX=market>.1?34.496:20.1,cafeZ=market>.1?316.855:-6.5;
    const terrace=street/(1+.126*Math.hypot(x-cafeX,z-cafeZ));
    this.adjust('coffee',cups*.24+.183*terrace,this.pan(street>.3?cafeX:17.6,street>.3?cafeZ:station.z+2.19),.992,t);
    this.adjust('airport',lounge*.207*(.85+.134*Math.cos(lo)),this.pan(47,station.z+3.96),.783,t);
    this.adjust('distant',stationBed*(.035+.062*smooth(.146,1,Math.cos(.176*t+2.09))),
      this.pan(0,station.z-43)*.83,.611+.068*Math.sin(lo),t);
    this.adjust('cabin',(.047+.152*inside)*level,this.pan(.4,sim.z+14)*.366,.857,t);
    this.adjust('rails',energy*travel*(.386+.131*tunnel-.068*basin)*(.732+.268*inside),
      pan*.758,.579+.446*run,t);
    this.adjust('bogie',energy*run*(.118+.173*(1-inside))*(.916+.084*Math.sin(sim.z*.372)),pan,.425+.629*travel,t);
    this.adjust('rush',energy*(.137*run+.181*tunnel+.087*travel-.055*basin*travel),pan*.841,.53+.63*run,t);
    const load=sim.accel*Math.sign(sim.speed);
    const torque=(.723+.265*load)*smooth(0,.72,speed);
    const whine=46.48+speed*10.95+.11*Math.sin(6.94*t);
    for(const {osc,node,ratio,amplitude} of this.motors){
      set(osc.frequency,whine*ratio,t,.042);
      set(node.gain,amplitude*energy*torque*(1-.318*inside)*(1-.387*run),t,.071);
    }
    if(!seek&&speed>.36&&level>.042){
      // A pair of axles on each bogie passes fixed rail joints.
      const carriage=clamp(Math.round(dz/16),-1,1);
      for(const d of [-5.49,-3.77,3.77,5.49]){
        const offset=16*carriage+d;
        if(Math.floor((sim.z+offset)/18.39)===Math.floor((this.lastZ+offset)/18.39))continue;
        const volume=energy*(.264-.093*inside)*travel/(1+.051*Math.abs(dz-offset));
        this.play(d>0?'joint0':'joint1',t,volume,this.pan(0,sim.z+offset)*.686,.794+.382*run,this.tracks);
      }
    }
    if(street>0||this.wasOutside){
      const tramZ=streetCarAt(sim.t),pass=this.pan(49.15,tramZ);
      const d=Math.hypot(x-49.15,Math.max(0,Math.abs(tramZ-z)-8.5));
      const blend=park/(1+.067*d+.0031*d*d);
      this.adjust('streetcar',blend*.216,pass,.733+.021*Math.tanh((z-tramZ)*.23),t);
      if(!seek&&streetCarAt(this.last)<-10.44&&tramZ>=-10.44)this.play('tramBell',t,park*.31/(1+.038*d),pass,.997);
      const boat=ferryAt(sim.t);
      const range=Math.hypot(x-boat.x,z-(station.z+boat.z));
      this.adjust('shuttle',market*.509*(.66+.34*boat.speed)/(1+.0062*range*range),
        this.pan(boat.x,station.z+boat.z),.69+.251*boat.speed,t);
      // 17:42:16 is world zero. Ring at the quarter hours, including 17:45.
      if(market>.3&&!seek&&Math.floor((sim.t-164)/900)>Math.floor((this.last-164)/900)){
        this.play('bells',t,market*.34/(1+.013*Math.hypot(x-96.4,z-333)),this.pan(96.4,333)*.612);
      }
      const river=market*.249/(1+.025*Math.max(0,Math.abs(x-68.75)-13)**2);
      this.adjust('water',park*.547/(1+.031*Math.hypot(x-34.647,z)**2)+river,
        market>.1?this.pan(68.75,z-4.15):this.pan(34.647,0),market>.1?.652:1,t);
      this.adjust('leaves',street*.229,.531*(market>.1?this.pan(50.417,326):this.pan(27,10)),market>.1?.88:1,t);
    }
    this.wasOutside=street>0;
    this.events(sim,{inside,station,indoor,level,pan},t,seek);
    this.nearbySteps(player,sim,t,seek);
    this.last=sim.t;this.lastZ=sim.z;
  }
}
