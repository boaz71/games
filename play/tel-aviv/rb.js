// Realistic people from Microsoft Rocketbox (MIT): 18 avatars with native Bip01
// animations. Textures were converted from 2K TGA to 1K JPG/PNG and are named
// <part>_color.jpg / <part>_normal.jpg (part = body, head, equipment, helmet, ...).
import * as THREE from 'three';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const ROLES = {
  civMale: ['Male_Adult_01', 'Male_Adult_03', 'Male_Adult_05', 'Male_Adult_08', 'Business_Male_02', 'Delivery_Male_01'],
  civFemale: ['Female_Adult_01', 'Female_Adult_03', 'Female_Adult_05', 'Female_Adult_08', 'Female_Adult_11', 'Business_Female_02'],
  jogger: ['Sports_Male_01', 'Sports_Female_01'],
  soldier: ['Military_Male_01', 'Military_Female_01'],
  police: ['Police_Male_01'],
  player: ['Male_Adult_11'],
};
export const AVATARS = {male: ROLES.civMale, female: ROLES.civFemale};
const FEMALE = new Set(['Female_Adult_01', 'Female_Adult_03', 'Female_Adult_05', 'Female_Adult_08', 'Female_Adult_11', 'Business_Female_02', 'Sports_Female_01', 'Military_Female_01']);
const ANIMS = {
  male: {Idle: 'm_idle_breathe_01', Idle2: 'm_idle_breathe_02', Walk: 'm_walk_neutral_01', Stroll: 'm_walk_stroll_01', Cool: 'm_walk_cool_01',
         Jog: 'm_run_slow_01', Run: 'm_run_neutral', Phone: 'm_cell_phone_talk_01', Talk: 'm_gestic_talk_neutral_01'},
  female: {Idle: 'f_idle_breathe_01', Idle2: 'f_idle_breathe_02', Walk: 'f_walk_neutral_01', Stroll: 'f_walk_stroll_01', Cool: 'f_walk_cool_01',
           Jog: 'f_run_slow_01', Run: 'f_run_neutral', Phone: 'f_cell_phone_textmessage', Talk: 'f_gestic_talk_neutral_01'},
};
const WALK_SPEED = {Walk: 1.35, Stroll: 1.05, Cool: 1.3};
const BLANK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

function cleanClip(clip, name) {
  const c = clip.clone(); c.name = name;
  c.tracks = c.tracks.filter(t => !t.name.endsWith('.scale') && !t.name.startsWith('MotionExtractionHelper'));
  for (const t of c.tracks) if (t.name === 'Bip01.position') {
    const v = t.values, x0 = v[0], z0 = v[2];
    for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; }
  }
  return c;
}

// facial blendshapes we keep (out of ~170) -> short keys
const FACE_KEEP = {blinkL: 'AK_09_EyeBlinkLeft', blinkR: 'AK_10_EyeBlinkRight', jaw: 'AK_25_JawOpen', aa: 'AA_VI_10_aa', oh: 'AA_VI_13_O',
  ee: 'AA_VI_11_E', pp: 'AA_VI_01_PP', ss: 'AA_VI_07_SS', smileL: 'AK_44_MouthSmileLeft', smileR: 'AK_45_MouthSmileRight',
  brow: 'AK_03_BrowInnerUp', frownL: 'AK_30_MouthFrownLeft', frownR: 'AK_31_MouthFrownRight'};
// merge skinned meshes that share a material (one draw call per material, one face mesh)
function mergeByMaterial(root) {
  const groups = new Map();
  root.traverse(o => { if (o.isSkinnedMesh && !Array.isArray(o.material)) { const k = o.material.name; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(o); } });
  for (const [k, list] of groups) {
    if (list.length < 2) continue;
    const merged = mergeGeometries(list.map(m => m.geometry), false); if (!merged) continue;
    const first = list[0], sm = new THREE.SkinnedMesh(merged, first.material); sm.name = k;
    if (first.morphTargetDictionary) { sm.morphTargetDictionary = {...first.morphTargetDictionary}; sm.morphTargetInfluences = new Array(Object.keys(first.morphTargetDictionary).length).fill(0); }
    first.parent.add(sm); sm.position.copy(first.position); sm.quaternion.copy(first.quaternion); sm.scale.copy(first.scale);
    sm.bind(first.skeleton, first.bindMatrix);
    for (const m of list) m.parent.remove(m);
  }
}
function stripMorphs(mesh) {
  const dict = mesh.morphTargetDictionary, g = mesh.geometry;
  if (!dict || !g.morphAttributes.position) return null;
  const keep = [], map = {};
  for (const k in FACE_KEEP) { const full = Object.keys(dict).find(n => n.endsWith(FACE_KEEP[k])); if (full !== undefined) { map[k] = keep.length; keep.push(dict[full]); } }
  for (const attr of ['position', 'normal']) if (g.morphAttributes[attr]) g.morphAttributes[attr] = keep.map(i => g.morphAttributes[attr][i]);
  mesh.morphTargetDictionary = Object.fromEntries(Object.entries(map));
  mesh.morphTargetInfluences = new Array(keep.length).fill(0);
  return map;
}
function rgbHsl(r, g, b) { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l]; }
function hslRgb(h, s, l) { const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return [f(0), f(8), f(4)]; }
function processTexture(tex, fn) {
  const img = tex.image, c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), px = d.data;
  for (let i = 0; i < px.length; i += 4) { const o = fn(px[i] / 255, px[i + 1] / 255, px[i + 2] / 255); if (o) { px[i] = o[0] * 255; px[i + 1] = o[1] * 255; px[i + 2] = o[2] * 255; } }
  g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = tex.flipY; t.anisotropy = 8; return t;
}
// plain olive IDF-style uniform: keep fabric shading, drop the camo pattern and patches
const oliveTex = t => processTexture(t, (r, g, b) => { const l = .3 * r + .59 * g + .11 * b, k = .78 + .3 * l; return [.34 * k, .345 * k, .24 * k]; });
// outfit variant: rotate the hue of saturated clothing, leaving skin, denim and neutrals alone
const outfitTex = (t, shift) => processTexture(t, (r, g, b) => { const [h, s, l] = rgbHsl(r, g, b);
  if (s < .22 || l < .08 || l > .93) return null; if (h < 50 && s < .75 && l > .18) return null; if (h > 190 && h < 250) return null;
  return hslRgb((h + shift) % 360, Math.min(1, s * 1.05), l); });

export async function loadCharacterLibrary(onProgress) {
  const mgr = new THREE.LoadingManager();
  mgr.setURLModifier(u => /\.(tga|png|jpg|jpeg|psd)$/i.test(u) && !u.includes('/rb/') ? BLANK : u);
  const fbx = new FBXLoader(mgr), gltf = new GLTFLoader(), tl = new THREE.TextureLoader();
  const texCache = {};
  const tex = (url, srgb) => texCache[url] || (texCache[url] = tl.loadAsync(url).then(t => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }).catch(() => null));
  const names = [...new Set(Object.values(ROLES).flat())];
  const animFiles = [...new Set(Object.values(ANIMS).flatMap(o => Object.values(o)))];
  let done = 0; const total = names.length + animFiles.length;
  const step = () => onProgress && onProgress(`טוען דמויות ${++done}/${total}`);
  const animsP = Promise.all(animFiles.map(f => fetch(`models/rb/anims/${f}.json`).then(r => r.json()).then(j => { step(); return [f, THREE.AnimationClip.parse(j)]; })));
  const avatarsP = Promise.all(names.map(async n => {
    const dir = `models/rb/${n}/`;
    const obj = (await gltf.loadAsync(dir + n + '.glb')).scene;

    let faceMap = null; obj.traverse(o => { if (o.isSkinnedMesh && o.morphTargetDictionary) faceMap = stripMorphs(o) || faceMap; });
    obj.children.filter(c => c.isLight).forEach(c => obj.remove(c));
    const jobs = [];
    obj.traverse(o => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const out = mats.map(m => {
        const part = m.name.toLowerCase().replace(/^[a-z]*\d+_/, '');
        if (part.includes('opacity')) {
          const mm = new THREE.MeshStandardMaterial({name: m.name, alphaTest: .4, alphaToCoverage: true, side: THREE.DoubleSide, roughness: .8});
          jobs.push(tex(dir + 'opacity_color.png', true).then(t => { mm.map = t; if (!t) mm.visible = false; mm.needsUpdate = true; }));
          return mm;
        }
        const isHead = part.startsWith('head'), metal = /pistol|knife|glasses/.test(part);
        const mm = new THREE.MeshStandardMaterial({name: m.name, roughness: isHead ? .58 : metal ? .35 : .82, metalness: metal ? .6 : 0, envMapIntensity: isHead ? .55 : 1,
          normalScale: new THREE.Vector2(.85, .85)});
        if (part.startsWith('glasses')) { mm.transparent = true; mm.opacity = .55; mm.color.set('#222'); }
        const olive = /^Military/.test(n) && /body|equipment|helmet/.test(part);
        jobs.push(tex(`${dir}${part}_color.jpg`, true).then(t => { if (t) { mm.map = olive ? oliveTex(t) : t; mm.needsUpdate = true; } }));
        jobs.push(tex(`${dir}${part}_normal.jpg`, false).then(t => { if (t) { mm.normalMap = t; mm.needsUpdate = true; } }));
        return mm;
      });
      o.material = out.length === 1 ? out[0] : out;
    });
    await Promise.all(jobs);
    step();
    const holder = new THREE.Group(); obj.scale.setScalar(.01); holder.add(obj); holder.updateMatrixWorld(true);
    const toe = obj.getObjectByName('Bip01_L_Toe0'), foot = obj.getObjectByName('Bip01_L_Foot');
    if (toe && foot && toe.getWorldPosition(new THREE.Vector3()).z < foot.getWorldPosition(new THREE.Vector3()).z) holder.rotation.y = Math.PI;
    holder.userData.faceMap = faceMap;
    return [n, holder];
  }));
  const [anims, avatars] = await Promise.all([animsP, avatarsP]);
  const A = Object.fromEntries(anims), templates = Object.fromEntries(avatars);
  const clips = {};
  for (const g in ANIMS) { clips[g] = {}; for (const k in ANIMS[g]) if (A[ANIMS[g][k]]) clips[g][k] = cleanClip(A[ANIMS[g][k]], k); }
  return {templates, clips, outfits: {}};
}
// Builds two extra outfit colourways per civilian in the background (yields between avatars).
export async function buildOutfits(lib) {
  for (const n of [...ROLES.civMale, ...ROLES.civFemale]) {
    const t = lib.templates[n]; let body = null;
    t.traverse(o => { if (o.isSkinnedMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (/body/i.test(m.name) && m.map) body = m; }); });
    if (!body) continue;
    const variants = [];
    for (const sh of [rand(70, 150), rand(190, 290)]) { await new Promise(r => setTimeout(r, 0)); const m = body.clone(); m.map = outfitTex(body.map, sh); variants.push(m); }
    lib.outfits[n] = variants;
  }
}
export function applyOutfit(ch, lib) {
  const v = lib.outfits[ch.name]; if (!v || !v.length) return;
  const m = v[Math.floor(Math.random() * v.length)];
  for (const o of ch.meshes) o.material = Array.isArray(o.material) ? o.material.map(x => /body/i.test(x.name) ? m : x) : /body/i.test(o.material.name) ? m : o.material;
}
const rand = (a, b) => a + Math.random() * (b - a);

const pick = a => a[Math.floor(Math.random() * a.length)];
const PHONE_G = new THREE.BoxGeometry(.072, .148, .008), PHONE_M = new THREE.MeshStandardMaterial({color: 0x111214, roughness: .25, metalness: .6});
const SCREEN_G = new THREE.PlaneGeometry(.064, .136), SCREEN_M = new THREE.MeshStandardMaterial({color: 0x0a1a2a, emissive: 0x5aa0ff, emissiveIntensity: .6, roughness: .1});
export function createCharacter(lib, name, opts = {}) {
  const kind = FEMALE.has(name) ? 'female' : 'male';
  const holder = SkeletonUtils.clone(lib.templates[name]);
  const outfit = lib.outfits && lib.outfits[name] && lib.outfits[name].length && opts.outfit !== 0 && Math.random() < .67 ? pick(lib.outfits[name]) : null;
  const root = new THREE.Group(); root.add(holder);
  const meshes = [];
  let faceMesh = null;
  holder.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; meshes.push(o);
    if (o.morphTargetInfluences && o.morphTargetInfluences.length) faceMesh = o;
    if (outfit) o.material = Array.isArray(o.material) ? o.material.map(m => /body/i.test(m.name) ? outfit : m) : /body/i.test(o.material.name) ? outfit : o.material; } });
  const mixer = new THREE.AnimationMixer(holder);
  const clips = lib.clips[kind], actions = {}, weights = {};
  for (const n in clips) { const a = mixer.clipAction(clips[n]); a.play(); a.setEffectiveWeight(0); a.time = Math.random() * clips[n].duration; actions[n] = a; weights[n] = 0; }
  const idleAnim = opts.idle || 'Idle';
  weights[idleAnim] = 1; actions[idleAnim].setEffectiveWeight(1);
  mixer.update(0);
  const bone = n => holder.getObjectByName('Bip01_' + n);
  const fm = lib.templates[name].userData.faceMap;
  const face = faceMesh && fm ? {mesh: faceMesh, idx: fm, blinkT: rand(.5, 4), blink: 0, talkT: 0, vis: {}, mood: rand(0, .35), target: {}} : null;
  const ch = {root, holder, mixer, actions, weights, kind, name, meshes, face,
    walkAnim: opts.walk || pick(['Walk', 'Walk', 'Stroll', 'Cool']), idleAnim, jogger: !!opts.jogger,
    bones: {neck: bone('Neck'), rArm: bone('R_UpperArm'), rFore: bone('R_Forearm'), rHand: bone('R_Hand'), lArm: bone('L_UpperArm'), lFore: bone('L_Forearm'), lHand: bone('L_Hand'), head: bone('Head')}};
  // smartphone prop in the right hand, shown during phone animations
  if (ch.bones.rHand && actions.Phone) {
    const ph = new THREE.Group();
    const body = new THREE.Mesh(PHONE_G, PHONE_M); ph.add(body);
    const scr = new THREE.Mesh(SCREEN_G, SCREEN_M); scr.position.z = .0042; ph.add(scr);
    ph.scale.setScalar(100); if (kind === 'male') ph.position.set(4, 2, -2); else ph.position.set(7, 2.2, -2.5); ph.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    ph.visible = false; ch.bones.rHand.add(ph); ch.phone = ph;
  }
  root.updateMatrixWorld(true);
  for (const m of meshes) if (m.isSkinnedMesh) { m.computeBoundingSphere(); m.boundingSphere.radius *= 1.6; }
  root.userData.char = ch;
  return ch;
}

// speed in m/s. `override` forces a clip (e.g. 'Phone', 'Talk') while standing.
export function updateCharacter(ch, dt, speed, override, extra) {
  let target;
  if (speed < .2) target = override || ch.idleAnim;
  else if (speed < 3.0) target = ch.walkAnim;
  else if (speed < 5.2 && ch.actions.Jog) target = 'Jog';
  else target = 'Run';
  if (!ch.actions[target]) target = 'Idle';
  const k = Math.min(1, dt * 6);
  for (const n in ch.weights) {
    const w = ch.weights[n] += ((n === target ? 1 : 0) - ch.weights[n]) * k;
    ch.actions[n].setEffectiveWeight(w < .002 ? 0 : w);
  }
  if (ch.phone) ch.phone.visible = (ch.weights.Phone || 0) > .45;
  const ws = WALK_SPEED[ch.walkAnim] || 1.35;
  ch.actions[ch.walkAnim].timeScale = Math.max(.6, Math.min(1.9, speed / ws));
  if (ch.actions.Jog) ch.actions.Jog.timeScale = Math.max(.7, Math.min(1.5, speed / 3.4));
  ch.actions.Run.timeScale = Math.max(.7, Math.min(1.6, speed / 4.8));
  ch.mixer.update(dt);
  if (extra && extra.face && ch.face) updateFace(ch, dt, target, extra);
  if (extra && extra.look) lookAt(ch, extra.look, dt);
}

// --- faces: blinking, speech visemes, mood
const VIS = ['aa', 'oh', 'ee', 'pp', 'ss'];
function updateFace(ch, dt, clip, extra) {
  const F = ch.face, inf = F.mesh.morphTargetInfluences, I = F.idx, T = F.target;
  for (const k in I) T[k] = 0;
  if (extra.dead) { T.blinkL = T.blinkR = 1; T.jaw = .15; }
  else {
    F.blinkT -= dt; if (F.blinkT <= 0) { F.blink = .16; F.blinkT = rand(1.8, 5.5); }
    if (F.blink > 0) { F.blink -= dt; const b = 1 - Math.abs(F.blink - .08) / .08; T.blinkL = T.blinkR = Math.max(0, b); }
    const talking = clip === 'Talk' || (clip === 'Phone' && ch.kind === 'male');
    if (talking) { F.talkT -= dt; if (F.talkT <= 0) { F.talkT = rand(.07, .16); F.vk = Math.random() < .2 ? null : pick(VIS); F.va = rand(.35, 1); F.ja = rand(.05, .35); }
      if (F.vk) { T[F.vk] = F.va; T.jaw = F.ja; } if (Math.random() < dt * .4) F.mood = rand(.1, .7); }
    T.smileL = T.smileR = F.mood * (talking ? 1 : .6);
    if (extra.fear) { T.brow = .9; T.jaw = Math.max(T.jaw, .35); T.smileL = T.smileR = 0; T.frownL = T.frownR = .6; }
  }
  const k = Math.min(1, dt * 18);
  for (const key in I) { const i = I[key]; inf[i] += ((T[key] || 0) - inf[i]) * (key.startsWith('blink') ? Math.min(1, dt * 40) : k); }
}
// turn head/neck toward a world point (additive, after the animation)
const _v1 = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0);
function lookAt(ch, p, dt) {
  const head = ch.bones.head; if (!head) return;
  ch.root.updateMatrixWorld(true);
  const hp = head.getWorldPosition(_v1); const dx = p.x - hp.x, dz = p.z - hp.z;
  const fwdYaw = ch.root.rotation.y; let yaw = Math.atan2(dx, dz) - fwdYaw;
  while (yaw > Math.PI) yaw -= 2 * Math.PI; while (yaw < -Math.PI) yaw += 2 * Math.PI;
  const want = Math.abs(yaw) < 1.6 ? Math.max(-1, Math.min(1, yaw)) : 0;
  ch.lookYaw = (ch.lookYaw || 0) + (want - (ch.lookYaw || 0)) * Math.min(1, dt * 4);
  if (Math.abs(ch.lookYaw) < .01) return;
  // rotate about world up, split between neck and head
  for (const [b, w] of [[ch.bones.neck, .4], [head, .6]]) { if (!b) continue;
    _q1.setFromAxisAngle(_up, ch.lookYaw * w); const bq = b.getWorldQuaternion(_q2.clone()), pq = b.parent.getWorldQuaternion(new THREE.Quaternion());
    b.quaternion.copy(pq.invert().multiply(_q1.clone().multiply(bq))); b.updateMatrixWorld(true); }
}

export function applyAim(ch, dir) {
  ch.root.updateMatrixWorld(true);
  const aimBone = (b, child, d) => {
    if (!b || !child) return;
    const cur = child.getWorldPosition(new THREE.Vector3()).sub(b.getWorldPosition(new THREE.Vector3())).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(cur, d);
    const bq = b.getWorldQuaternion(new THREE.Quaternion()), pq = b.parent.getWorldQuaternion(new THREE.Quaternion());
    b.quaternion.copy(pq.invert().multiply(q.multiply(bq))); b.updateMatrixWorld(true);
  };
  const B = ch.bones;
  aimBone(B.rArm, B.rFore, dir); aimBone(B.rFore, B.rHand, dir);
  const hand = B.rHand.getWorldPosition(new THREE.Vector3()), ls = B.lArm.getWorldPosition(new THREE.Vector3());
  const d2 = hand.sub(ls).normalize(); aimBone(B.lArm, B.lFore, d2); aimBone(B.lFore, B.lHand, d2);
}
