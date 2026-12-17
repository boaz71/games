// Car radio: procedural, original music generated live with WebAudio.
// Four fictional stations. A look-ahead scheduler queues 16th-note steps.
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const pick = a => a[Math.floor(Math.random() * a.length)];

export const STATIONS = [
  {name: 'תל אביב FM 102.4', style: 'house', bpm: 124},
  {name: 'רדיו ים 88.0', style: 'lofi', bpm: 80},
  {name: 'מזרחית 97.6', style: 'mizrahi', bpm: 104},
  {name: 'רוק 104.5', style: 'rock', bpm: 138},
];

export class Radio {
  constructor(ctx, dest) {
    this.ctx = ctx; this.station = Math.floor(Math.random() * STATIONS.length); this.active = false; this.timer = null;
    this.out = ctx.createGain(); this.out.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
    // tiny "car speaker" colouring
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000;
    this.out.connect(comp).connect(lp).connect(dest);
    this.bus = ctx.createGain(); this.bus.connect(this.out);
    // reverb send for pads / leads
    this.verb = ctx.createConvolver(); this.verb.buffer = this.impulse(2.2); const vg = ctx.createGain(); vg.gain.value = .35; this.verb.connect(vg).connect(this.out);
    this.noise = (() => { const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; })();
    const c = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; c[i] = Math.tanh(x * 6); } this.dist = c;
    this.step = 0; this.next = 0; this.bar = 0; this.seed();
  }
  impulse(sec) { const n = this.ctx.sampleRate * sec, b = this.ctx.createBuffer(2, n, this.ctx.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); } return b; }
  get name() { return STATIONS[this.station].name; }
  seed() { // new "song": random progression / melody variations per station
    const s = STATIONS[this.station].style;
    const progs = {house: [[57, 53, 48, 55], [50, 53, 48, 55], [57, 55, 53, 52]], lofi: [[53, 52, 50, 48], [50, 55, 48, 45], [53, 55, 52, 57]], mizrahi: [[50, 50, 48, 50], [50, 55, 48, 50]], rock: [[52, 48, 50, 45], [45, 48, 43, 50], [52, 50, 48, 50]]};
    this.bus.gain.value = {house: 1, lofi: 1.8, mizrahi: 1.7, rock: .9}[s];
    this.prog = pick(progs[s]); this.motif = Array.from({length: 16}, () => Math.random()); this.songBars = 0;
  }
  setActive(on) {
    if (on === this.active) return; this.active = on;
    const t = this.ctx.currentTime; this.out.gain.cancelScheduledValues(t); this.out.gain.setTargetAtTime(on ? .5 : 0, t, on ? .25 : .08);
    if (on) { this.next = t + .1; if (!this.timer) this.timer = setInterval(() => this.tick(), 25); }
    else setTimeout(() => { if (!this.active && this.timer) { clearInterval(this.timer); this.timer = null; } }, 600);
  }
  nextStation() { this.station = (this.station + 1) % STATIONS.length; this.step = 0; this.bar = 0; this.seed(); this.tune(); this.next = this.ctx.currentTime + .3; return this.name; }
  tune() { const t = this.ctx.currentTime, s = this.ctx.createBufferSource(); s.buffer = this.noise; const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2500; const g = this.ctx.createGain();
    g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); s.connect(f).connect(g).connect(this.out); s.start(t, Math.random()); s.stop(t + .3); }
  tick() {
    const st = STATIONS[this.station], dur = 60 / st.bpm / 4;
    while (this.next < this.ctx.currentTime + .15) {
      const swing = st.style === 'lofi' && this.step % 2 ? dur * .18 : 0;
      this[st.style](this.step % 16, this.next + swing, dur);
      this.next += dur; this.step++;
      if (this.step % 16 === 0) { this.bar++; if (++this.songBars >= 32) this.seed(); }
    }
  }
  // ---------- instruments
  env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  osc(type, f, t, d, vol, to = this.bus, filt) { const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); let n = o;
    if (filt) { const fl = this.ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(filt[0], t); fl.frequency.exponentialRampToValueAtTime(filt[1], t + d); fl.Q.value = filt[2] || 1; o.connect(fl); n = fl; }
    n.connect(g).connect(to); this.env(g, t, .005, vol, d); o.start(t); o.stop(t + d + .05); return o; }
  nz(t, d, vol, type, freq, q = 1, to = this.bus) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = this.ctx.createGain();
    s.connect(f).connect(g).connect(to); this.env(g, t, .002, vol, d); s.start(t, Math.random() * 1.5); s.stop(t + d + .05); }
  kick(t, v = .9) { const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); o.connect(g).connect(this.bus); this.env(g, t, .002, v, .32); o.start(t); o.stop(t + .4); }
  snare(t, v = .45) { this.nz(t, .16, v, 'bandpass', 1900, .8); this.osc('triangle', 190, t, .08, v * .6); }
  clap(t, v = .4) { for (let k = 0; k < 3; k++) this.nz(t + k * .011, .09, v, 'bandpass', 1300, 1.5); }
  hat(t, v = .12, open = false) { this.nz(t, open ? .2 : .035, v, 'highpass', 7500, .7); }
  pad(t, notes, d, vol = .05) { for (const m of notes) for (const det of [-7, 7]) { const o = this.osc('sawtooth', mtof(m), t, d, vol, this.verb, [1400, 700]); o.detune.value = det; const o2 = this.osc('sawtooth', mtof(m), t, d, vol * .7, this.bus, [1100, 600]); o2.detune.value = -det; } }
  chord(root, minor) { return [root, root + (minor ? 3 : 4), root + 7]; }
  // ---------- styles
  house(s, t, d) {
    const root = this.prog[this.bar % 4], minor = root % 12 === 9 || root % 12 === 2 || root % 12 === 4;
    if (s % 4 === 0) this.kick(t);
    if (s === 4 || s === 12) this.clap(t);
    if (s % 4 === 2) this.hat(t, .14, true); else if (s % 2) this.hat(t, .05);
    if (s % 4 === 2 || s === 15) this.osc('sawtooth', mtof(root - 12), t, d * 1.6, .22, this.bus, [900, 200, 6]);
    if (s === 0) this.pad(t, this.chord(root, minor).map(m => m + 12), d * 15, .022);
    if (this.bar % 8 >= 4 && [0, 3, 6, 10, 12].includes(s) && this.motif[s] > .3) { const n = this.chord(root, minor)[Math.floor(this.motif[s] * 3)] + 24; this.osc('square', mtof(n), t, d * 1.2, .05, this.verb, [3000, 800]); }
  }
  lofi(s, t, d) {
    const root = this.prog[this.bar % 4], seventh = [root, root + 4, root + 7, root + 11];
    if (s === 0 || s === 10 || (s === 7 && this.motif[7] > .5)) this.kick(t, .6);
    if (s === 4 || s === 12) { this.nz(t, .2, .22, 'bandpass', 1500, .6); }
    if (s % 2 === 0) this.hat(t, .05);
    if (s === 0 || s === 8) for (const m of seventh) { this.osc('sine', mtof(m + 12), t, d * 7, .05, this.verb); this.osc('triangle', mtof(m + 12), t, d * 5, .015); }
    if (s === 0 || s === 10) this.osc('sine', mtof(root - 12), t, d * 5, .3);
    if ([2, 6, 9, 14].includes(s) && this.motif[s] > .55) { const pent = [0, 2, 4, 7, 9]; this.osc('sine', mtof(root + 24 + pick(pent)), t, d * 3, .06, this.verb); }
    if (Math.random() < .25) this.nz(t + Math.random() * d, .006, .05, 'highpass', 3000); // vinyl crackle
  }
  mizrahi(s, t, d) {
    const hijaz = [0, 1, 4, 5, 7, 8, 10, 12], base = 62;
    if (s === 0 || s === 8) { this.osc('sine', 85, t, .25, .7); this.nz(t, .12, .3, 'lowpass', 400); }           // dum
    if (s === 3 || s === 6 || s === 12 || (s === 14 && this.motif[14] > .5)) this.nz(t, .05, .32, 'bandpass', 3800, 2); // tek
    if (s % 2 && this.motif[s] > .6) this.nz(t, .03, .14, 'bandpass', 5200, 3);                                   // ka
    if (s === 0) { this.osc('sawtooth', mtof(base - 24), t, d * 15, .12, this.bus, [500, 300]); this.pad(t, [base - 12, base - 5], d * 15, .018); }
    if (s % 2 === 0 && this.motif[s] > .25) { // oud/qanun-like plucked melody walking the Hijaz scale
      this.mel = this.mel === undefined ? 3 : Math.max(0, Math.min(hijaz.length - 1, this.mel + pick([-1, -1, 1, 1, 0, 2, -2])));
      const n = base + hijaz[this.mel] + (this.bar % 4 === 3 ? 12 : 0);
      if (this.motif[(s + 3) % 16] > .7) this.osc('sawtooth', mtof(n + 1), t, .05, .05, this.verb, [3000, 900]); // grace note
      this.osc('sawtooth', mtof(n), t + (this.motif[(s + 3) % 16] > .7 ? .05 : 0), d * 1.8, .09, this.verb, [3500, 500, 2]);
    }
  }
  rock(s, t, d) {
    const root = this.prog[Math.floor(this.bar / 1) % 4];
    if (s === 0 || s === 8 || s === 10) this.kick(t, 1);
    if (s === 4 || s === 12) this.snare(t, .55);
    if (s % 2 === 0) this.hat(t, .09);
    if (s === 0 && this.bar % 4 === 0) this.nz(t, 1.2, .18, 'highpass', 5000, .5); // crash
    if (s % 2 === 0) { // distorted power chord, palm-muted 8ths
      const sh = this.ctx.createWaveShaper(); sh.curve = this.dist; const g = this.ctx.createGain(), lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; sh.connect(lp).connect(g).connect(this.bus);
      const len = s % 8 === 6 ? d * 2 : d * 1.1; this.env(g, t, .004, .07, len);
      for (const m of [root - 12, root - 5, root]) { const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.connect(sh); o.start(t); o.stop(t + len + .05); }
      this.osc('sawtooth', mtof(root - 24), t, d, .14, this.bus, [600, 200]);
    }
  }
}
