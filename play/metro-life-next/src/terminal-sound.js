// The sound of Airport Terminal, layered over the recorded crowd, cups and engines of sound.js. All of it is made
// here with Web Audio (no recordings): suitcases rolling past, the arches and trays at security, the hum and clack
// of the baggage carousel, soft music in Aurelia Duty Free, and the air hum of the aircraft cabin. Everything goes
// to the scene's own mix (volume, mute and the hall's echo) and fades with distance from where it happens.
import {clamp} from './math.js';
import {toLocal} from './cabin.js';

const Z=680;                                   // Airport Terminal (timetable)
export const CAROUSEL={x:16.6,z:-21.7};        // terminal.js
const SHOP={x:16.6,z:12.5},LANES={x:18,z:18.6};

export class TerminalSound{
  constructor(scene){
    this.scene=scene;const ctx=this.ctx=scene.ctx;
    this.out=ctx.createGain();this.out.gain.value=1;this.out.connect(scene.sends);
    const n=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=n.getChannelData(0);
    let b=0;for(let i=0;i<d.length;i++){b=.97*b+.03*(Math.random()*2-1);d[i]=(Math.random()*2-1)*.6+b*4}
    this.noise=n;
    // the carousel: a low motor and its belt
    this.belt=this.voice([[52,'sawtooth',.5],[104,'sine',.3],[156,'sine',.12]],380);
    // duty free: a slow, quiet four-chord pad
    this.pad=this.voice([[261.6,'sine',.4],[329.6,'sine',.32],[392,'sine',.28],[493.9,'sine',.18]],1900);
    this.chords=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];
    // the cabin: filtered noise, the air conditioning
    this.cabin=this.hiss(320,.0);
    this.next={roll:2,beep:4,tray:6,clack:0};this.chord=-1;
  }
  voice(parts,cut){
    const ctx=this.ctx,g=ctx.createGain(),f=ctx.createBiquadFilter(),p=ctx.createStereoPanner();
    f.type='lowpass';f.frequency.value=cut;g.gain.value=0;
    f.connect(p);p.connect(g);g.connect(this.out);
    const oscs=parts.map(([hz,type,amp])=>{
      const o=ctx.createOscillator(),a=ctx.createGain();o.type=type;o.frequency.value=hz;a.gain.value=amp;
      o.connect(a);a.connect(f);o.start();return o;
    });
    return {g,p,oscs};
  }
  hiss(cut){
    const ctx=this.ctx,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
    src.buffer=this.noise;src.loop=true;f.type='lowpass';f.frequency.value=cut;g.gain.value=0;
    src.connect(f);f.connect(g);g.connect(this.out);src.start();
    return {g};
  }
  burst(t,{gain,pan=0,freq=900,q=1.2,len=.3,rate=1,trem=0}){
    const ctx=this.ctx,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),p=ctx.createStereoPanner();
    src.buffer=this.noise;src.playbackRate.value=rate;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;
    p.pan.value=clamp(pan,-.95,.95);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+Math.min(.4,len*.25));
    g.gain.setValueAtTime(gain,t+len*.6);g.gain.exponentialRampToValueAtTime(.0004,t+len);
    src.connect(f);f.connect(g);
    if(trem){const m=ctx.createGain(),o=ctx.createOscillator(),d=ctx.createGain();o.frequency.value=trem;d.gain.value=.5;m.gain.value=.5;o.connect(d);d.connect(m.gain);o.start(t);o.stop(t+len);g.connect(m);m.connect(p)}
    else g.connect(p);
    p.connect(this.out);src.start(t,Math.random()*1.5);src.stop(t+len+.05);
  }
  beep(t,gain,pan,hz){
    const ctx=this.ctx,o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner();
    o.type='sine';o.frequency.value=hz;p.pan.value=clamp(pan,-.95,.95);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.01);g.gain.setValueAtTime(gain,t+.11);g.gain.linearRampToValueAtTime(0,t+.14);
    o.connect(g);g.connect(p);p.connect(this.out);o.start(t);o.stop(t+.16);
  }
  // camera position in the world; where: 'hall', 'plane' or null (elsewhere)
  update(eye,where,sim){
    const ctx=this.ctx,t=ctx.currentTime,s=this.scene;
    const set=(param,v,tau=.25)=>param.setTargetAtTime(v,t,tau);
    const near=(x,z,k)=>1/(1+k*((eye.x-x)**2+(eye.z-Z-z)**2));
    const hall=where==='hall'?1:0,plane=where==='plane'?1:0;
    const pan=(x,z)=>s.pan(x,Z+z);
    // the carousel motor and its belt slats clacking over the rollers
    const belt=hall*near(CAROUSEL.x,CAROUSEL.z,.03);
    set(this.belt.g.gain,.05*belt);set(this.belt.p.pan,pan(CAROUSEL.x,CAROUSEL.z)*.8);
    if(belt>.12&&t>this.next.clack){this.next.clack=t+.62+Math.random()*.2;this.burst(t,{gain:.05*belt,pan:pan(CAROUSEL.x,CAROUSEL.z),freq:1800,q:4,len:.07,rate:1.4})}
    // duty free music
    const shop=hall*near(SHOP.x,SHOP.z,.012);
    set(this.pad.g.gain,.035*shop,.6);set(this.pad.p.pan,pan(SHOP.x,SHOP.z)*.5);
    const c=Math.floor(t/7.5)%4;
    if(c!==this.chord){this.chord=c;this.chords[c].forEach((hz,i)=>this.pad.oscs[i].frequency.setTargetAtTime(hz,t,1.2))}
    // the cabin air
    set(this.cabin.g.gain,.06*plane,.5);
    if(!hall)return;
    // suitcases rolling past, somewhere in the hall
    if(t>this.next.roll){
      this.next.roll=t+3+Math.random()*7;
      const a=Math.random()*6.28,r=2+Math.random()*8;
      const x=eye.x+Math.cos(a)*r,z=eye.z-Z+Math.sin(a)*r;
      this.burst(t,{gain:.045/(1+.04*r*r)+.008,pan:pan(x,z),freq:700+Math.random()*500,q:.9,len:2+Math.random()*2,rate:.7,trem:11+Math.random()*6});
    }
    // security: the arch chimes now and then, trays clatter on the rollers
    const lanes=near(LANES.x,LANES.z,.02);
    if(lanes>.05&&t>this.next.beep){
      this.next.beep=t+7+Math.random()*12;
      const hi=Math.random()<.3;
      this.beep(t,.05*lanes,pan(LANES.x,LANES.z),hi?1480:880);if(hi)this.beep(t+.18,.05*lanes,pan(LANES.x,LANES.z),1110);
    }
    if(lanes>.05&&t>this.next.tray){
      this.next.tray=t+3+Math.random()*6;
      for(let i=0;i<3;i++)this.burst(t+i*.09+Math.random()*.04,{gain:.06*lanes,pan:pan(LANES.x-1,LANES.z+1.5),freq:2600+i*300,q:6,len:.12,rate:1.6});
    }
  }
}
// Where the camera is, for the terminal's sound: in the hall, aboard (the bridge or the cabin), or elsewhere.
export function placeOf(eye){
  const z=eye.z-Z;
  if(Math.abs(z)>40)return null;
  if(eye.x>31.8&&z>-23.6&&z<-12.5){
    const [lx,lz]=toLocal(eye.x,z);
    if(lx>3.8&&lx<29&&Math.abs(lz)<2)return 'plane';
    return 'hall';
  }
  return eye.x>9.6&&eye.x<32.3?'hall':null;
}
