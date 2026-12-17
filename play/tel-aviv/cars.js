// Procedural, original vehicles (no real brands). 12 body types built from side
// profiles: extruded, tapered in plan, rounded shoulders, crowned roof/hood.
// Each car: paint body, glass greenhouse (roof painted), shaped head/tail lamps,
// grille, chrome & black trim, interior, Israeli plates, 4 spinning/steering
// wheels and a soft contact shadow. Detail parts live in userData.detail (LOD).
import * as THREE from 'three';
import {mergeGeometries, toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';

// ---------- helpers
function mono(pts) { // monotone cubic interpolation y(u)
  const n = pts.length, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; } }
  return u => { if (u <= xs[0]) return ys[0]; if (u >= xs[n - 1]) return ys[n - 1]; let i = 0; while (u > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (u - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1]; };
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const NI = g => g.index ? g.toNonIndexed() : g;
function clean(g) { g = NI(g); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k); if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.attributes.normal) g.computeVertexNormals(); return g; }
function merge(list) { return mergeGeometries(list.filter(Boolean).map(clean)); }
function colorize(g, hex) { g = clean(g); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
function box(w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) { const g = new THREE.BoxGeometry(w, h, d); if (rz) g.rotateZ(rz); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); g.translate(x, y, z); return g; }
function tube(points, r) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), Math.max(8, points.length * 2), r, 6, false); }
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// ---------- body types (u in [-1,1], +1 = front; y metres; W = half width)
const CARPLAN = [[-1, .84], [-.95, .95], [-.82, .99], [-.5, 1], [.5, 1], [.82, .985], [.95, .94], [1, .84]];
const BOXPLAN = [[-1, .96], [-.98, 1], [.98, 1], [1, .95]];
const TYPES = {
  sedan: {L: 4.7, W: .91, r: .33, clear: .27, wheelU: [-.58, .57], gh: [-.64, .34], doors: 4, plan: CARPLAN, crown: .04, sh: 1,
    belt: [[-1, .62], [-.98, .86], [-.93, .97], [-.8, 1.0], [-.64, 1.0], [.3, .97], [.38, .95], [.65, .91], [.88, .86], [.96, .8], [1, .7]],
    roof: [[-.64, .99], [-.56, 1.2], [-.45, 1.38], [-.3, 1.45], [-.05, 1.47], [.08, 1.43], [.2, 1.24], [.34, .96]]},
  hatch: {L: 4.15, W: .89, r: .32, clear: .27, wheelU: [-.62, .6], gh: [-.95, .37], doors: 4, plan: CARPLAN, crown: .04, sh: 1,
    belt: [[-1, .66], [-.99, .9], [-.96, .98], [-.85, 1.0], [.3, .97], [.4, .94], [.65, .9], [.88, .85], [.96, .79], [1, .69]],
    roof: [[-.95, 1.0], [-.93, 1.25], [-.88, 1.42], [-.75, 1.5], [0, 1.52], [.12, 1.48], [.24, 1.28], [.37, .96]]},
  city: {L: 3.5, W: .82, r: .29, clear: .26, wheelU: [-.66, .64], gh: [-.95, .45], doors: 2, plan: CARPLAN, crown: .04, sh: 1,
    belt: [[-1, .62], [-.99, .88], [-.96, .97], [-.8, .99], [.35, .96], [.5, .93], [.75, .89], [.92, .83], [1, .7]],
    roof: [[-.95, .99], [-.93, 1.3], [-.88, 1.48], [-.7, 1.56], [.05, 1.57], [.18, 1.52], [.32, 1.3], [.45, .95]]},
  wagon: {L: 4.85, W: .91, r: .33, clear: .28, wheelU: [-.56, .57], gh: [-.95, .34], doors: 4, plan: CARPLAN, crown: .04, sh: 1, rails: true,
    belt: [[-1, .66], [-.99, .9], [-.96, .99], [-.85, 1.02], [.3, .98], [.38, .96], [.65, .92], [.88, .87], [.96, .81], [1, .7]],
    roof: [[-.95, 1.02], [-.94, 1.28], [-.9, 1.44], [-.8, 1.49], [0, 1.5], [.08, 1.46], [.2, 1.26], [.34, .97]]},
  coupe: {L: 4.55, W: .92, r: .34, clear: .25, wheelU: [-.58, .58], gh: [-.66, .32], doors: 2, plan: CARPLAN, crown: .045, sh: 1,
    belt: [[-1, .58], [-.98, .8], [-.93, .9], [-.75, .93], [.3, .91], [.4, .88], [.65, .84], [.88, .78], [.96, .72], [1, .62]],
    roof: [[-.66, .92], [-.5, 1.12], [-.35, 1.27], [-.15, 1.32], [0, 1.31], [.12, 1.2], [.32, .9]]},
  sport: {L: 4.45, W: .96, r: .34, clear: .2, wheelU: [-.58, .56], gh: [-.6, .3], doors: 2, plan: CARPLAN, crown: .05, sh: 1.2, spoiler: true,
    belt: [[-1, .5], [-.98, .72], [-.93, .8], [-.7, .84], [-.3, .85], [.2, .8], [.45, .7], [.8, .57], [.96, .48], [1, .4]],
    roof: [[-.6, .84], [-.45, 1.0], [-.3, 1.1], [-.1, 1.13], [.05, 1.1], [.18, .96], [.3, .8]]},
  suv: {L: 4.8, W: .96, r: .38, clear: .38, wheelU: [-.58, .57], gh: [-.94, .36], doors: 4, plan: CARPLAN, crown: .04, sh: .8, rails: true, flares: true, tw: .27,
    belt: [[-1, .8], [-.99, 1.05], [-.96, 1.13], [-.85, 1.16], [.3, 1.14], [.4, 1.12], [.65, 1.09], [.88, 1.05], [.96, 1.0], [1, .9]],
    roof: [[-.94, 1.15], [-.93, 1.45], [-.9, 1.7], [-.82, 1.79], [0, 1.81], [.1, 1.77], [.24, 1.5], [.36, 1.12]]},
  pickup: {L: 5.35, W: .97, r: .39, clear: .42, wheelU: [-.62, .6], gh: [-.26, .36], doors: 4, plan: CARPLAN, crown: .03, sh: .7, flares: true, bed: true, tw: .28,
    belt: [[-1, .85], [-.99, 1.08], [-.97, 1.13], [-.26, 1.14], [.3, 1.13], [.4, 1.12], [.65, 1.09], [.88, 1.05], [.96, 1.0], [1, .9]],
    roof: [[-.26, 1.13], [-.25, 1.5], [-.23, 1.74], [-.18, 1.82], [.12, 1.82], [.2, 1.72], [.28, 1.45], [.36, 1.12]]},
  van: {L: 5.2, W: .99, r: .36, clear: .32, wheelU: [-.6, .6], gh: [.1, .55], doors: 2, plan: BOXPLAN, crown: .02, sh: .3, tw: .26,
    belt: [[-1, .7], [-.995, 2.0], [-.97, 2.1], [.08, 2.12], [.1, 1.22], [.5, 1.15], [.65, 1.07], [.9, .98], [.98, .88], [1, .76]],
    roof: [[.1, 2.12], [.3, 2.11], [.38, 1.9], [.46, 1.5], [.55, 1.14]]},
  minibus: {L: 5.5, W: 1.0, r: .37, clear: .33, wheelU: [-.6, .6], gh: [-.97, .55], doors: 0, plan: BOXPLAN, crown: .02, sh: .3, pillarStep: 1.1, tw: .26,
    belt: [[-1, .72], [-.995, 1.1], [-.98, 1.2], [.4, 1.18], [.5, 1.12], [.65, 1.06], [.9, .98], [.98, .88], [1, .76]],
    roof: [[-.97, 1.2], [-.965, 1.95], [-.95, 2.2], [-.9, 2.25], [.3, 2.26], [.38, 2.1], [.46, 1.6], [.55, 1.13]]},
  bus: {L: 12, W: 1.27, r: .5, clear: .32, wheelU: [-.47, .57], gh: [-.985, .995], doors: 0, plan: BOXPLAN, crown: .02, sh: .2, pillarStep: 1.45, tw: .32, bus: true,
    belt: [[-1, .7], [-.997, 1.3], [-.99, 1.4], [.99, 1.4], [.997, 1.3], [1, .7]],
    roof: [[-.985, 1.4], [-.982, 2.8], [-.975, 3.05], [-.95, 3.1], [.95, 3.1], [.975, 3.05], [.985, 2.85], [.995, 1.4]]},
  truck: {L: 7.2, W: 1.22, r: .48, clear: .5, wheelU: [-.45, .72], gh: [.44, .82], doors: 2, plan: BOXPLAN, crown: .015, sh: .3, tw: .32, truck: true,
    belt: [[-1, 1.0], [-.995, 3.2], [-.98, 3.3], [.4, 3.32], [.42, 1.4], [.6, 1.38], [.85, 1.3], [.97, 1.18], [1, 1.0]],
    roof: [[.44, 1.38], [.46, 2.5], [.5, 2.65], [.68, 2.66], [.74, 2.4], [.82, 1.32]]},
};
const LAMPS = {sedan: [1, 1, .14, 1], hatch: [.95, 1.12, .2, .9], city: [.72, 1.55, .1, .7], wagon: [1.02, .95, .16, 1], coupe: [1.15, .62, .26, .8], sport: [1.2, .52, .32, .55],
  suv: [1.05, 1.5, .1, 1.6], pickup: [1, 1.65, .05, 1.9], van: [.9, 1.4, .06, 1.2], minibus: [.9, 1.35, .06, 1.1], bus: [1, 1.2, 0, .8], truck: [.9, 1.3, 0, 1.4]};
for (const k in TYPES) TYPES[k].lamp = LAMPS[k];
export const VEHICLE_TYPES = Object.keys(TYPES);

// ---------- materials
const paintCache = {};
function paintMat(color) { return paintCache[color] || (paintCache[color] = new THREE.MeshPhysicalMaterial({color, metalness: .5, roughness: .3, clearcoat: 1, clearcoatRoughness: .06})); }
const glassMat = new THREE.MeshPhysicalMaterial({color: 0x070b0f, metalness: .35, roughness: .03, clearcoat: 1, transparent: true, opacity: .84, envMapIntensity: 1.5});
const darkGlass = new THREE.MeshPhysicalMaterial({color: 0x05080b, metalness: .4, roughness: .05, clearcoat: 1});
const chromeMat = new THREE.MeshStandardMaterial({color: 0xd9dde2, metalness: 1, roughness: .12});
const trimMat = new THREE.MeshStandardMaterial({color: 0x161719, roughness: .62, metalness: .1});
const wheelMat = new THREE.MeshStandardMaterial({vertexColors: true, metalness: .55, roughness: .36});
const interiorMat = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .85});
const grilleTex = canvasTex(256, 64, g => { g.fillStyle = '#060607'; g.fillRect(0, 0, 256, 64); g.strokeStyle = '#3a3c40'; g.lineWidth = 2;
  for (let y = 0; y < 72; y += 10) for (let x = (y / 10) % 2 * 8; x < 264; x += 16) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); } g.closePath(); g.stroke(); } });
const grilleMat = new THREE.MeshStandardMaterial({map: grilleTex, metalness: .6, roughness: .4});
const headTex = canvasTex(128, 48, g => { const gr = g.createLinearGradient(0, 0, 0, 48); gr.addColorStop(0, '#e8edf1'); gr.addColorStop(1, '#8f99a3'); g.fillStyle = gr; g.fillRect(0, 0, 128, 48);
  for (const x of [34, 72]) { g.fillStyle = '#5b6570'; g.beginPath(); g.arc(x, 26, 13, 0, 7); g.fill(); g.fillStyle = '#fbfdff'; g.beginPath(); g.arc(x, 26, 8, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.fillRect(8, 6, 112, 5); });
const headEm = canvasTex(128, 48, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#fff'; for (const x of [34, 72]) { g.beginPath(); g.arc(x, 26, 9, 0, 7); g.fill(); } g.fillRect(8, 6, 112, 5); });
const tailTex = canvasTex(128, 48, g => { g.fillStyle = '#3d0507'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#c4141b'; g.fillRect(6, 8, 116, 10); g.fillRect(6, 26, 116, 6); g.fillStyle = '#e9e9e9'; g.fillRect(90, 36, 30, 8); });
const tailEm = canvasTex(128, 48, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#ff2a22'; g.fillRect(6, 8, 116, 10); g.fillRect(6, 26, 116, 6); });
export const carLightMats = {
  head: new THREE.MeshStandardMaterial({map: headTex, emissive: 0xffffff, emissiveMap: headEm, emissiveIntensity: .25, metalness: .6, roughness: .15}),
  tail: new THREE.MeshStandardMaterial({map: tailTex, emissive: 0xffffff, emissiveMap: tailEm, emissiveIntensity: .35, roughness: .25}),
};
carLightMats.head.userData.base = .25; carLightMats.tail.userData.base = .35;
const plateMats = [];
function plateMat() {
  if (plateMats.length < 14) {
    const n = () => Math.floor(Math.random() * 10);
    const t = canvasTex(256, 56, g => { g.fillStyle = '#f6c90e'; g.fillRect(0, 0, 256, 56); g.fillStyle = '#1d4fb8'; g.fillRect(0, 0, 30, 56); g.fillStyle = '#fff'; g.font = 'bold 14px Arial'; g.fillText('IL', 6, 34);
      g.strokeStyle = '#111'; g.lineWidth = 3; g.strokeRect(2, 2, 252, 52); g.fillStyle = '#111'; g.font = 'bold 36px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(Math.random() < .5 ? `${n()}${n()}${n()}-${n()}${n()}-${n()}${n()}${n()}` : `${n()}${n()}-${n()}${n()}${n()}-${n()}${n()}`, 143, 30); });
    plateMats.push(new THREE.MeshStandardMaterial({map: t, roughness: .4}));
  }
  return plateMats[Math.floor(Math.random() * plateMats.length)];
}
const signMat = (text, bg, fg, w = 256) => { const t = canvasTex(w, 64, g => { g.fillStyle = bg; g.fillRect(0, 0, w, 64); g.fillStyle = fg; g.font = 'bold 40px Rubik, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(text, w / 2, 34); });
  return new THREE.MeshStandardMaterial({map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .3, roughness: .5}); };
const taxiSign = signMat('מונית', '#ffd21f', '#111'), sherutSign = signMat('מונית שירות', '#ffd21f', '#111', 384);
const busSign = (() => { const t = canvasTex(512, 64, g => { g.fillStyle = '#111'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#ffb21a'; g.font = 'bold 40px Rubik, Arial'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.textAlign = 'right'; g.fillText('תחנה מרכזית', 440, 34); g.textAlign = 'center'; g.font = 'bold 46px Arial'; g.fillText('18', 478, 34); });
  return new THREE.MeshStandardMaterial({map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1, roughness: .4}); })();
const policeText = (() => { const t = canvasTex(256, 64, g => { g.fillStyle = '#1846b0'; g.font = 'bold 50px Rubik, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText('משטרה', 128, 34); });
  return new THREE.MeshStandardMaterial({map: t, transparent: true, roughness: .4}); })();
const busDoorMat = new THREE.MeshStandardMaterial({color: 0x101418, metalness: .3, roughness: .2});
const blueStripe = new THREE.MeshPhysicalMaterial({color: 0x1846b0, metalness: .4, roughness: .35, clearcoat: 1});
const greenStripe = new THREE.MeshPhysicalMaterial({color: 0x2a8a4a, metalness: .4, roughness: .35, clearcoat: 1});
const shadowTex = canvasTex(128, 128, g => { const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.9)'); gr.addColorStop(.6, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const shadowMat = new THREE.MeshBasicMaterial({map: shadowTex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4});

// ---------- geometry builders
function extrudeSide(pts, depth, bevel, steps) {
  const sh = new THREE.Shape(); pts.forEach(([z, y], i) => i ? sh.lineTo(-z, y) : sh.moveTo(-z, y)); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {depth: depth - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .8, bevelSegments: 4, curveSegments: 1, steps});
  g.rotateY(Math.PI / 2); g.translate(-(depth - 2 * bevel) / 2, 0, 0); return g;
}
function lensGeo(pts, depth) {
  const sh = new THREE.Shape(); pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {depth, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2});
  g.computeBoundingBox(); const b = g.boundingBox, p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - b.min.x) / (b.max.x - b.min.x), (p.getY(i) - b.min.y) / (b.max.y - b.min.y));
  return g;
}
function wheelGeo(r, tw) {
  const rr = r * .66, parts = [];
  const prof = [[rr, -tw / 2], [r - .045, -tw / 2], [r - .01, -tw / 2 + .03], [r, -tw / 2 + .06], [r, tw / 2 - .06], [r - .01, tw / 2 - .03], [r - .045, tw / 2], [rr, tw / 2]].map(([a, b]) => new THREE.Vector2(a, b));
  const tyre = new THREE.LatheGeometry(prof, 28); tyre.rotateZ(-Math.PI / 2); parts.push(colorize(tyre, '#121212'));
  const barrel = new THREE.CylinderGeometry(rr, rr, tw * .9, 24, 1, true); barrel.rotateZ(Math.PI / 2); parts.push(colorize(barrel, '#5a5d61'));
  const disc = new THREE.CylinderGeometry(rr * .72, rr * .72, .025, 24); disc.rotateZ(Math.PI / 2); disc.translate(tw / 2 - .1, 0, 0); parts.push(colorize(disc, '#6e6a66'));
  const face = new THREE.Shape(); face.absarc(0, 0, rr + .004, 0, Math.PI * 2, false);
  const nsp = 5, rh = rr * .3, ro = rr * .86;
  for (let k = 0; k < nsp; k++) { const a0 = k * Math.PI * 2 / nsp + .3, a1 = a0 + Math.PI * 2 / nsp - .6, h = new THREE.Path();
    h.absarc(0, 0, ro, a0, a1, false); h.absarc(0, 0, rh, a1, a0, true); h.closePath(); face.holes.push(h); }
  const fg = new THREE.ExtrudeGeometry(face, {depth: .035, bevelEnabled: true, bevelThickness: .008, bevelSize: .006, bevelSegments: 1, curveSegments: 24});
  fg.rotateY(Math.PI / 2); fg.translate(tw / 2 - .07, 0, 0); parts.push(colorize(fg, '#c9cdd2'));
  const hub = new THREE.CylinderGeometry(rh * .55, rh * .6, .04, 12); hub.rotateZ(Math.PI / 2); hub.translate(tw / 2 - .03, 0, 0); parts.push(colorize(hub, '#9aa0a6'));
  const g = mergeGeometries(parts); const g2 = g.clone(); g2.rotateY(Math.PI);
  return {pos: g, neg: g2};
}

const GEO = {};
function buildType(name) {
  if (GEO[name]) return GEO[name];
  const d = TYPES[name], belt = mono(d.belt), roof = mono(d.roof), plan = mono(d.plan), L2 = d.L / 2, W = d.W, clear = d.clear, R = d.r + .06;
  const tw = d.tw || .22;
  const sec = t => 1 - d.sh * .075 * Math.pow(clamp((t - .7) / .3, 0, 1), 2) - .05 * Math.pow(clamp((.18 - t) / .18, 0, 1), 2);
  const tOf = (u, y) => clamp((y - clear) / Math.max(.05, belt(u) - clear), 0, 1);
  const sideX = (u, y) => W * plan(u) * sec(tOf(u, y));
  const glassX = (u, k) => W * .92 * plan(u) * (1 - .22 * k) + .03;
  // ---- lower body: loft of cross-sections (smooth grid, round arches, open cabin tub)
  const arches = d.wheelU.map(u => u * L2).sort((a, b) => a - b);
  const bottomAt = z => { let y = clear; for (const zc of arches) { const dz = z - zc; if (Math.abs(dz) < R) y = Math.max(y, d.r + Math.sqrt(R * R - dz * dz)); } return y; };
  const see = !d.bus && !d.truck;
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const tubAt = u => { let c = see ? smooth(d.gh[0] - .01, d.gh[0] + .05, u) * (1 - smooth(d.gh[1] - .12, d.gh[1] - .05, u)) : 0;
    if (d.bed) c = Math.max(c, smooth(-.99, -.94, u) * (1 - smooth(-.32, -.28, u))); return c; };
  const halfRing = u => { const z = u * L2, b = Math.min(bottomAt(z), belt(u) - .12), top = belt(u), hw = W * plan(u), c = tubAt(u), floor = clear + .22, cr = d.crown;
    const r = [[0, b], [hw * .9, b], [hw * .965, b + .045]];
    for (const k of [.12, .35, .58, .78]) { const y = b + .06 + (top - .1 - b - .06) * k; r.push([hw * sec(tOf(u, y)), y]); }
    r.push([hw * (1 - d.sh * .065), top - .045], [hw * (1 - d.sh * .1), top - .008]);
    const open = [[hw * .86, top - .03], [hw * .78, floor + .1], [hw * .5, floor], [0, floor]];
    const shut = [[hw * .84, top + cr * .45], [hw * .62, top + cr * .78], [hw * .32, top + cr * .95], [0, top + cr]];
    for (let i = 0; i < 4; i++) r.push([shut[i][0] + (open[i][0] - shut[i][0]) * c, shut[i][1] + (open[i][1] - shut[i][1]) * c]);
    return r; };
  const loft = (nz, u0, u1, ringFn, closed, caps) => {
    const pos = [], idx = []; let M = 0;
    for (let i = 0; i <= nz; i++) { const u = u0 + (u1 - u0) * i / nz, h = ringFn(u); const ring = closed ? [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y])] : [...h, ...h.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
      M = ring.length; for (const [x, y] of ring) pos.push(x, y, u * L2); }
    for (let i = 0; i < nz; i++) for (let j = 0; j < (closed ? M : M - 1); j++) { const j2 = (j + 1) % M, a0 = i * M + j, b0 = (i + 1) * M + j, c0 = i * M + j2, d0 = (i + 1) * M + j2; idx.push(a0, c0, b0, c0, d0, b0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const out = [g];
    if (caps) for (const [i, sgn] of [[0, -1], [nz, 1]]) { const cp = [], cy = pos.slice(i * M * 3, (i + 1) * M * 3); let my = 0; for (let j = 0; j < M; j++) my += cy[j * 3 + 1]; my /= M; const zc = cy[2];
      for (let j = 0; j < M; j++) { const j2 = (j + 1) % M, A = [cy[j * 3], cy[j * 3 + 1], zc], B = [cy[j2 * 3], cy[j2 * 3 + 1], zc]; if (sgn > 0) cp.push(0, my, zc, ...A, ...B); else cp.push(0, my, zc, ...B, ...A); }
      const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cg.computeVertexNormals(); out.push(cg); }
    return out; };
  // ring order: closed ring runs bottom-centre -> right side up -> top -> left side down
  const bodyParts = loft(140, -1, 1, halfRing, true, true);
  const FZ = L2;
  // mirrors (paint) merged into body
  const g0 = d.gh[0], g1 = d.gh[1], uws = g1 - .03, zws = uws * L2;
  const myy = belt(uws) + .09, mx = glassX(uws, .1) + .07;
  const mirrors = !d.bus ? [box(.15, .1, .09, mx, myy, zws - .22), box(.15, .1, .09, -mx, myy, zws - .22), box(.07, .03, .04, mx - .07, myy - .03, zws - .2), box(.07, .03, .04, -mx + .07, myy - .03, zws - .2)] : [];
  let body = merge([...bodyParts, ...mirrors]);
  // ---- greenhouse: open ring (left sill -> roof -> right sill), sections shrink to form windshield / rear glass
  const ghRing = u => { const yb = belt(u) - .04, yt = Math.max(yb + .004, roof(u)), hb = W * .92 * plan(u), cr = d.crown * .8, r = [];
    for (const k of [0, .3, .6, .82, .94]) r.push([hb * (1 - .22 * k), yb + (yt - yb) * k]);
    r.push([hb * .74, yt - (yt - yb) * .01 + cr * .3], [hb * .55, yt + cr * .7], [hb * .28, yt + cr * .93], [0, yt + cr]);
    return r; };
  let gh = loft(70, g0, g1, ghRing, false, false)[0].toNonIndexed();
  const roofMax = Math.max(...d.roof.map(q => q[1]));
  { const p = gh.attributes.position, a = [], b = [], v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
    for (let i = 0; i < p.count; i += 3) { v0.fromBufferAttribute(p, i); v1.fromBufferAttribute(p, i + 1); v2.fromBufferAttribute(p, i + 2);
      const n = v1.sub(v0).cross(v2.sub(v0)).normalize(); (n.y > .8 ? b : a).push(i, i + 1, i + 2); }
    gh.setIndex([...a, ...b]); gh.clearGroups(); gh.addGroup(0, a.length, 0); gh.addGroup(a.length, b.length, 1); }
  // ---- black trim: pillars, rockers, seams, flares, bumper lips, rails, bed
  const trim = [], chrome = [];
  if (!d.bus) {
    const edgeX = u => W * .92 * plan(u) * .76 + .012, edgeY = u => Math.max(belt(u) - .02, roof(u) + d.crown * .2 - .015);
    const uTF = d.roof[d.roof.length - 3][0], uTR = d.roof[2][0];
    for (const s of [-1, 1]) {
      const rail = [], aP = [], cP = [];
      for (let k = 0; k <= 30; k++) { const u = g0 + .005 + (g1 - g0 - .01) * k / 30; rail.push(new THREE.Vector3(s * edgeX(u), edgeY(u), u * L2)); }
      for (let k = 0; k <= 10; k++) { const u = uTF + (g1 - .01 - uTF) * k / 10; aP.push(new THREE.Vector3(s * edgeX(u), edgeY(u), u * L2)); }
      if (uTR - g0 > .03) for (let k = 0; k <= 10; k++) { const u = g0 + .01 + (uTR - g0 - .01) * k / 10; cP.push(new THREE.Vector3(s * edgeX(u), edgeY(u), u * L2)); }
      trim.push(tube(rail, .018), tube(aP, .045)); if (cP.length) trim.push(tube(cP, .05));
    }
  }
  const pillar = (u, w = .1) => { for (const s of [-1, 1]) { const yb = belt(u), yt = roof(u) - .03, xb = glassX(u, 0) - .012, xt = glassX(u, 1) - .03, h = Math.hypot(yt - yb, xb - xt);
    trim.push(box(.02, h, w, s * (xb + xt) / 2, (yb + yt) / 2, u * L2, 0, 0, s * Math.atan2(xb - xt, yt - yb))); } };
  if (d.doors === 4 && !d.bed) pillar((g0 + g1) / 2 - .02, .12);
  if (d.bed) pillar(g0 + .02, .14);
  if (d.pillarStep) { const n = Math.floor((g1 - g0) * L2 / d.pillarStep); for (let k = 1; k < n; k++) pillar(g0 + (g1 - g0) * k / n, d.bus ? .14 : .09); }
  const zA = arches[0] + R, zB = arches[arches.length - 1] - R;
  for (const s of [-1, 1]) trim.push(box(.04, .13, zB - zA, s * (sideX(0, clear + .08) + .012), clear + .07, (zA + zB) / 2));
  trim.push(box(W * 2 * plan(1) * .82, .14, .05, 0, clear + .1, FZ), box(W * 2 * plan(-1) * .82, .13, .05, 0, clear + .1, -FZ));
  if (d.doors) { // door seams + chrome handles
    const uMid = (g0 + g1) / 2 - .02, uRear = Math.max(g0 + .07, d.wheelU[0] + (d.r + .14) / L2);
    const seams = d.doors === 4 ? [uws - .02, uMid, uRear] : [uws - .02, Math.max(uMid - .05, d.wheelU[0] + (d.r + .2) / L2)];
    for (const u of seams) for (const s of [-1, 1]) { const y0 = clear + .14, y1 = belt(u) - .03; trim.push(box(.012, y1 - y0, .012, s * (sideX(u, (y0 + y1) / 2) + .004), (y0 + y1) / 2, u * L2)); }
    const handles = d.doors === 4 ? [uMid - .04, uRear - .04] : [seams[1] - .04];
    for (const u of handles) for (const s of [-1, 1]) { const y = belt(u) - .14; chrome.push(box(.025, .035, .16, s * (sideX(u, y) + .012), y, u * L2 + .06)); }
  }
  if (!d.bus && !d.truck) for (const s of [-1, 1]) { const ptsC = []; for (let k = 0; k <= 16; k++) { const u = g0 + .02 + (g1 - g0 - .05) * k / 16; ptsC.push(new THREE.Vector3(s * (glassX(u, 0) + .005), belt(u) - .03, u * L2)); } chrome.push(tube(ptsC, .012)); }
  if (d.flares) for (const zc of arches) for (const s of [-1, 1]) { const u = zc / L2, t = new THREE.TorusGeometry(R + .02, .055, 6, 18, Math.PI); t.rotateY(Math.PI / 2); t.translate(s * (sideX(u, d.r) + .015), d.r, zc); trim.push(t); }
  if (d.rails) for (const s of [-1, 1]) { const ptsR = []; for (let k = 0; k <= 12; k++) { const ua = d.roof[2][0] + .02, ub = d.roof[d.roof.length - 3][0] - .02, u = ua + (ub - ua) * k / 12; ptsR.push(new THREE.Vector3(s * (glassX(u, 1) - .1), roof(u) + .06, u * L2)); } trim.push(tube(ptsR, .025)); }
  if (d.spoiler) { trim.push(box(W * 1.7, .04, .3, 0, belt(-.95) + .14, -L2 + .25), box(.05, .14, .1, W * .6, belt(-.95) + .07, -L2 + .25), box(.05, .14, .1, -W * .6, belt(-.95) + .07, -L2 + .25)); }
  chrome.push(new THREE.CylinderGeometry(.04, .04, .18, 10).rotateX(Math.PI / 2).translate(-W * .55, clear + .08, -FZ - .02));
  // ---- lights, grille, plates
  const scale = Math.min(1.25, W / .9), lw = .24 * scale * d.lamp[0], lh = .07 * scale * d.lamp[1];
  const hy = Math.min(belt(.97) - .07 - lh, belt(1) + .02 - lh), hx = W * plan(1) - lw - .03, hz = FZ + .004;
  const headR = lensGeo([[-lw, -lh * .7], [lw * .9, -lh], [lw, lh * .3], [lw * .85, lh], [-lw * .9, lh * .8]], .05);
  const headL = lensGeo([[lw, -lh * .7], [lw * .9, lh * .8], [-lw * .85, lh], [-lw, lh * .3], [-lw * .9, -lh]], .05);
  const yaw = d.lamp[2];
  const heads = merge([headR.clone().rotateY(yaw).translate(hx, hy, hz), headL.clone().rotateY(-yaw).translate(-hx, hy, hz)]);
  const ty = Math.min(belt(-.97) - .08 - lh, belt(-1) + .02 - lh), tx = W * plan(-1) - lw - .03, tz = -FZ - .004;
  const tails = merge([headL.clone().rotateY(Math.PI - yaw).translate(tx, ty, tz), headR.clone().rotateY(Math.PI + yaw).translate(-tx, ty, tz)]);
  const gW = Math.max(.4, 2 * (hx - lw) - .08), gy = hy;
  const grille = merge([new THREE.PlaneGeometry(gW, .154 * scale * d.lamp[3]).translate(0, gy - (.154 * scale * d.lamp[3] - lh * 2) / 2, FZ + .012), new THREE.PlaneGeometry(gW * 1.3, .13).translate(0, clear + .27, FZ + .012)]);
  const plates = merge([new THREE.PlaneGeometry(.52, .115).translate(0, clear + .27, FZ + .03), new THREE.PlaneGeometry(.52, .115).rotateY(Math.PI).translate(0, Math.max(clear + .28, ty - .17), -FZ - .03)]);
  // ---- interior (seats, dash, steering wheel) for cars with visible cabins
  let interior = null;
  if (!d.bus && !d.truck) {
    const parts = [], fy = clear + .25, by = belt(uws);
    parts.push(colorize(box(W * 1.6, .14, .45, 0, by - .04, zws - .3), '#1b1b1d'));
    const sz = Math.max(zws - 1.05, g0 * L2 + .6);
    for (const s of [-1, 1]) { parts.push(colorize(box(.5, .14, .52, s * .38, by - .43, sz), '#26272a'), colorize(box(.48, .62, .12, s * .38, by - .1, sz - .3, -.18), '#26272a'), colorize(box(.26, .16, .1, s * .38, by + .28, sz - .34), '#26272a')); }
    if (zws - 1.95 > g0 * L2 + .35 && d.doors !== 2) parts.push(colorize(box(W * 1.45, .14, .5, 0, by - .43, zws - 1.95), '#26272a'), colorize(box(W * 1.45, .6, .12, 0, by - .12, zws - 2.25, -.2), '#26272a'));
    const sw = new THREE.TorusGeometry(.17, .022, 6, 20); sw.rotateX(-.35); sw.translate(.38, by + .05, zws - .62); parts.push(colorize(sw, '#0e0e0e'));
    parts.push(colorize(box(W * 1.7, .02, Math.abs(zws - g0 * L2) - .1, 0, fy, (zws + g0 * L2) / 2), '#2a2b2d'));
    interior = mergeGeometries(parts);
  }
  const wheels = wheelGeo(d.r, tw);
  const wheelPos = []; for (const u of d.wheelU) for (const s of [-1, 1]) wheelPos.push({x: s * (sideX(u, d.r) - tw / 2 + .05), z: u * L2, s, front: u > 0});
  return GEO[name] = {def: d, body, gh, trim: merge(trim), chrome: merge(chrome), heads, tails, grille, plates, interior, wheels, wheelPos, belt, roof, plan, sideX, glassX, L2, roofMax};
}

// ---------- types per kind
function pickW(list) { let t = list.reduce((s, x) => s + x[1], 0) * Math.random(); for (const [v, w] of list) { if ((t -= w) <= 0) return v; } return list[0][0]; }
const KIND_TYPES = {
  car: () => pickW([['sedan', 4], ['hatch', 3], ['city', 2], ['wagon', 2], ['coupe', 1], ['suv', 3], ['pickup', 1], ['van', 1]]),
  taxi: () => pickW([['sedan', 3], ['wagon', 2]]), police: () => pickW([['sedan', 3], ['suv', 1]]), sport: () => 'sport',
  sherut: () => 'minibus', bus: () => 'bus', truck: () => 'truck',
};

export function makeCarMesh(kind, color, opts = {}) {
  const type = opts.type || (KIND_TYPES[kind] || KIND_TYPES.car)();
  const G = buildType(type), d = G.def;
  if (type === 'bus') color = '#f1f1ee'; else if (type === 'truck') color = '#f4f4f2'; else if (type === 'minibus') color = '#f2f2f0';
  const g = new THREE.Group(), shell = new THREE.Group(), detail = new THREE.Group(); g.add(shell); shell.add(detail);
  const paint = paintMat(color);
  const body = new THREE.Mesh(G.body, paint); body.castShadow = true; body.receiveShadow = true; shell.add(body);
  const cab = new THREE.Mesh(G.gh, [d.bus || d.truck ? darkGlass : glassMat, paint]); cab.castShadow = true; shell.add(cab);
  const trim = new THREE.Mesh(G.trim, trimMat); trim.castShadow = true; shell.add(trim);
  shell.add(new THREE.Mesh(G.heads, carLightMats.head), new THREE.Mesh(G.tails, carLightMats.tail));
  detail.add(new THREE.Mesh(G.chrome, chromeMat), new THREE.Mesh(G.grille, grilleMat), new THREE.Mesh(G.plates, plateMat()));
  if (G.interior) detail.add(new THREE.Mesh(G.interior, interiorMat));
  const wheels = [];
  for (const w of G.wheelPos) { const pivot = new THREE.Group(); pivot.position.set(w.x, d.r, w.z); const m = new THREE.Mesh(w.s > 0 ? G.wheels.pos : G.wheels.neg, wheelMat); m.castShadow = true; pivot.add(m); g.add(pivot); wheels.push({pivot, mesh: m, front: w.front}); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(d.W * 2 + .7, d.L + .8), shadowMat); shadow.rotation.x = -Math.PI / 2; shadow.position.y = .045; g.add(shadow);
  const ud = {body: shell, paint: body, cab, type, wheels, detail, shadow, len: d.L, hw: d.W, r: d.r};
  const midBelt = G.belt(0), roofZ = (d.roof[2][0] + d.roof[d.roof.length - 3][0]) / 2 * G.L2;
  if (kind === 'police') {
    const band = new THREE.Mesh(new THREE.BoxGeometry(d.W * 2 * .985 + .03, .13, d.L * .74), blueStripe); band.position.set(0, (d.clear + midBelt) / 2 + .05, 0); shell.add(band);
    for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .26), policeText); t.position.set(s * (G.sideX(0, midBelt - .45) + .03), midBelt - .43, -.15); t.rotation.y = s * Math.PI / 2; shell.add(t); }
    ud.red = new THREE.MeshStandardMaterial({color: 0x550000, emissive: 0xff0000, emissiveIntensity: 0});
    ud.blue = new THREE.MeshStandardMaterial({color: 0x000055, emissive: 0x2266ff, emissiveIntensity: 0});
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, .32), trimMat); bar.position.set(0, G.roofMax + .05, roofZ); shell.add(bar);
    const r = new THREE.Mesh(new THREE.BoxGeometry(.54, .12, .28), ud.red); r.position.set(.3, G.roofMax + .15, roofZ);
    const b = new THREE.Mesh(new THREE.BoxGeometry(.54, .12, .28), ud.blue); b.position.set(-.3, G.roofMax + .15, roofZ); shell.add(r, b);
  }
  if (kind === 'taxi' || type === 'minibus') {
    const m = type === 'minibus' ? sherutSign : taxiSign, w = type === 'minibus' ? .95 : .62;
    const sign = new THREE.Mesh(new THREE.BoxGeometry(w, .2, .26), [trimMat, trimMat, m, trimMat, m, m]); sign.position.set(0, G.roofMax + .12, type === 'minibus' ? G.L2 * .2 : roofZ); shell.add(sign);
  }
  if (type === 'bus') {
    for (const s of [-1, 1]) { const band = new THREE.Mesh(new THREE.BoxGeometry(.03, .32, d.L * .96), greenStripe); band.position.set(s * (d.W + .005), .95, 0); shell.add(band);
      const top = new THREE.Mesh(new THREE.BoxGeometry(.03, .12, d.L * .96), greenStripe); top.position.set(s * (d.W * .92 + .02), 1.36, 0); shell.add(top); }
    const front = new THREE.Mesh(new THREE.BoxGeometry(d.W * 1.9, .3, .03), greenStripe); front.position.set(0, .95, G.L2 + .01); shell.add(front);
    const dsp = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .26), busSign); dsp.position.set(0, 2.82, G.L2 * .997 + .02); shell.add(dsp);
    for (const z of [G.L2 - 1.2, -.3]) { const door = new THREE.Mesh(new THREE.BoxGeometry(.012, 1.05, 1.1), busDoorMat); door.position.set(-d.W - .004, .88, z); shell.add(door);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(.016, 1.05, .04), trimMat); fr.position.set(-d.W - .006, .88, z); shell.add(fr); }
  }
  if (type === 'truck') {
    const stripe = ['#c8382f', '#2a6fc9', '#2f8f57', '#e6a321'][Math.floor(Math.random() * 4)];
    for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.03, .25, G.L2 * 1.3), paintMat(stripe)); b.position.set(s * (d.W + .005), 1.75, -G.L2 * .32); shell.add(b); }
  }
  g.userData = ud;
  return g;
}

// ---------- parked scooter (single merged, vertex-coloured geometry; white parts tint via instanceColor)
export function makeScooterGeometry() {
  const parts = [];
  const prof = [[-.62, .34], [-.7, .55], [-.62, .74], [-.16, .78], [-.06, .56], [.22, .46], [.36, .56], [.44, 1.0], [.5, 1.04], [.56, .96], [.52, .5], [.6, .3], [.2, .24], [-.42, .26]];
  const sh = new THREE.Shape(); prof.forEach(([z, y], i) => i ? sh.lineTo(-z, y) : sh.moveTo(-z, y)); sh.closePath();
  const shell = new THREE.ExtrudeGeometry(sh, {depth: .22, bevelEnabled: true, bevelThickness: .06, bevelSize: .04, bevelSegments: 3, curveSegments: 1}); shell.rotateY(Math.PI / 2); shell.translate(-.11, 0, 0);
  shell.deleteAttribute('normal');
  parts.push(colorize(toCreasedNormals(shell, .8), '#ffffff'));
  parts.push(colorize(box(.28, .1, .55, 0, .83, -.38), '#1a1a1a'));
  for (const z of [-.5, .55]) { const t = new THREE.TorusGeometry(.17, .055, 8, 18); t.rotateY(Math.PI / 2); t.translate(0, .22, z); parts.push(colorize(t, '#141414'));
    const h = new THREE.CylinderGeometry(.11, .11, .08, 14); h.rotateZ(Math.PI / 2); h.translate(0, .22, z); parts.push(colorize(h, '#9aa0a6')); }
  parts.push(colorize(tube([new THREE.Vector3(-.32, 1.1, .48), new THREE.Vector3(0, 1.13, .5), new THREE.Vector3(.32, 1.1, .48)], .018), '#222'));
  parts.push(colorize(box(.06, .3, .06, 0, .75, .56, .25), '#333'), colorize(box(.14, .08, .05, 0, .98, .6), '#f4f4ee'));
  const g = mergeGeometries(parts); g.rotateZ(-.08);
  return g;
}
