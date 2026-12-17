// Tel Aviv Port (נמל תל אביב): wooden deck with dunes, hangars turned into
// restaurants/bars, a marina with moored yachts, breakwater + lighthouse,
// parking lot, and the striped power-station chimneys across the water.
// Everything procedural. Area: x [-415,-110], z [-690,-512] (north = -z).
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const PORT = {x0: -415, x1: -110, z0: -690, z1: -512, basin: {x0: -415, x1: -282, z0: -690, z1: -632}};

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

export function buildPort(ctx) {
  const {scene, addCollider, label, planeT, M, seaMat, nightMats, addPalm, I} = ctx;
  const P = PORT;
  // ---------- materials
  const woodTex = canvasTex(256, 256, g => {
    for (let i = 0; i < 16; i++) { const y = i * 16, l = 38 + Math.random() * 14; g.fillStyle = `hsl(28,${30 + Math.random() * 12}%,${l}%)`; g.fillRect(0, y, 256, 15);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y + 15, 256, 1); const cut = Math.random() * 256; g.fillRect(cut, y, 1.5, 15);
      for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(${Math.random() < .5 ? '60,35,20' : '255,230,200'},.08)`; g.fillRect(Math.random() * 256, y + Math.random() * 15, 20 + Math.random() * 40, 1); } } });
  const woodMat = new THREE.MeshStandardMaterial({map: woodTex, roughness: .82});
  const corrTex = canvasTex(128, 64, g => { for (let x = 0; x < 128; x += 8) { const gr = g.createLinearGradient(x, 0, x + 8, 0); gr.addColorStop(0, '#d9dadb'); gr.addColorStop(.5, '#f4f5f5'); gr.addColorStop(1, '#bfc1c3'); g.fillStyle = gr; g.fillRect(x, 0, 8, 64); } });
  const stoneMat = M('#a49c8c', {roughness: .95});

  // ---------- ground: deck, access road, parking lot
  const deck = planeT(P.x1 - P.x0, P.z1 - P.z0, woodMat, (P.x0 + P.x1) / 2, .05, (P.z0 + P.z1) / 2, 4);
  const asph = M('#3b3c40', {roughness: .9});
  planeT(22, 100, asph, -300, .07, -580, 5);                        // Hayarkon continues into the port
  planeT(34, 64, asph, -272, .068, -594, 5);                        // parking lot
  for (let z = -622; z <= -566; z += 3.2) { const s = new THREE.Mesh(new THREE.PlaneGeometry(5, .12), M('#e8e8e2')); s.rotation.x = -Math.PI / 2; s.position.set(-276, .075, z); scene.add(s); }

  // ---------- marina basin, quays, breakwater, lighthouse
  const B = P.basin;
  const water = new THREE.Mesh(new THREE.PlaneGeometry(B.x1 - B.x0, B.z1 - B.z0), seaMat); water.rotation.x = -Math.PI / 2; water.position.set((B.x0 + B.x1) / 2, .09, (B.z0 + B.z1) / 2); scene.add(water);
  addCollider(B.x0 - 10, B.x1, B.z0 - 30, B.z1, .6);
  const quay = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .9, d), stoneMat); m.position.set(x, .3, z); m.receiveShadow = true; scene.add(m); };
  quay(B.x1 - B.x0, 1.2, (B.x0 + B.x1) / 2, B.z1 + .6); quay(1.2, B.z1 - B.z0, B.x1 + .6, (B.z0 + B.z1) / 2);
  // breakwater of rocks along the north + west of the basin
  const rockG = new THREE.DodecahedronGeometry(1, 0), rocks = [];
  for (let x = B.x0 - 12; x < B.x1; x += 2.2) rocks.push([x, B.z0 - 1 + rand(-1, 1)]);
  for (let z = B.z0; z < B.z1 + 40; z += 2.4) rocks.push([B.x0 - 8 + rand(-1, 1), z]);
  const rim = new THREE.InstancedMesh(rockG, M('#8d8679', {roughness: 1}), rocks.length * 2); const o = new THREE.Object3D(); let ri = 0;
  for (const [x, z] of rocks) for (let k = 0; k < 2; k++) { o.position.set(x + rand(-.8, .8), rand(-.2, .5), z + rand(-.8, .8)); o.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3)); o.scale.setScalar(rand(1, 1.9)); o.updateMatrix(); rim.setMatrixAt(ri++, o.matrix); }
  rim.castShadow = rim.receiveShadow = true; scene.add(rim);
  { const lh = new THREE.Group(); const segs = 5;
    for (let k = 0; k < segs; k++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(1.25 - k * .08, 1.3 - k * .08, 2.2, 16), M(k % 2 ? '#f4f4f2' : '#d33a2f', {roughness: .5})); m.position.y = 1.1 + k * 2.2; m.castShadow = true; lh.add(m); }
    const lamp = new THREE.MeshStandardMaterial({color: 0xfff2c0, emissive: 0xffd27a, emissiveIntensity: 0}); nightMats.push([lamp, 4]);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 1.2, 12), lamp); top.position.y = segs * 2.2 + .6; lh.add(top);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(.95, .9, 12), M('#d33a2f')); cap.position.y = segs * 2.2 + 1.65; lh.add(cap);
    lh.position.set(B.x0 - 8, .3, B.z0 - 2); scene.add(lh); addCollider(B.x0 - 9.5, B.x0 - 6.5, B.z0 - 3.5, B.z0 - .5, 14); }

  // ---------- pontoons + yachts
  const hullShape = (L, W) => { const s = new THREE.Shape(); s.moveTo(-W / 2, -L / 2); s.lineTo(W / 2, -L / 2); s.lineTo(W / 2, L * .15); s.quadraticCurveTo(W / 2, L * .42, 0, L / 2); s.quadraticCurveTo(-W / 2, L * .42, -W / 2, L * .15); s.closePath(); return s; };
  const yacht = (L, sail, color) => {
    const g = new THREE.Group(), W = L * .33;
    const hull = new THREE.ExtrudeGeometry(hullShape(L, W), {depth: 1.1, bevelEnabled: true, bevelThickness: .25, bevelSize: .2, bevelSegments: 3, curveSegments: 10}); hull.rotateX(Math.PI / 2); hull.translate(0, 1.1, 0);
    const hm = new THREE.Mesh(hull, M(color, {roughness: .3, metalness: .1})); hm.castShadow = true; g.add(hm);
    const stripe = new THREE.ExtrudeGeometry(hullShape(L * 1.005, W * 1.02), {depth: .12, bevelEnabled: false, curveSegments: 10}); stripe.rotateX(Math.PI / 2); stripe.translate(0, .55, 0); g.add(new THREE.Mesh(stripe, M(pick(['#1d4fb8', '#123', '#b3262d', '#0d6b5e']))));
    const deckG = new THREE.ShapeGeometry(hullShape(L * .96, W * .94), 10); deckG.rotateX(-Math.PI / 2); deckG.translate(0, 1.36, 0); g.add(new THREE.Mesh(deckG, woodMat));
    const cab = new THREE.Mesh(new THREE.BoxGeometry(W * .62, .75, L * .32), M('#f6f6f4', {roughness: .3})); cab.position.set(0, 1.75, -L * .05); cab.castShadow = true; g.add(cab);
    const win = new THREE.Mesh(new THREE.BoxGeometry(W * .64, .26, L * .28), M('#0d1216', {roughness: .1, metalness: .6})); win.position.set(0, 1.85, -L * .05); g.add(win);
    if (sail) { const mast = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, L * 1.25, 8), M('#d8dbe0', {metalness: .8, roughness: .3})); mast.position.set(0, 1.4 + L * .62, L * .08); mast.castShadow = true; g.add(mast);
      const boom = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, L * .45, 6), M('#d8dbe0', {metalness: .8, roughness: .3})); boom.rotation.x = Math.PI / 2; boom.position.set(0, 2.5, L * .08 - L * .22); g.add(boom);
      const furled = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, L * .42, 8), M(pick(['#1d4fb8', '#e8e2d2', '#8b2a2a']))); furled.rotation.x = Math.PI / 2; furled.position.set(0, 2.65, L * .08 - L * .22); g.add(furled); }
    else { const fly = new THREE.Mesh(new THREE.BoxGeometry(W * .5, .5, L * .2), M('#f6f6f4')); fly.position.set(0, 2.35, -L * .02); g.add(fly); }
    return g;
  };
  const pontoonMat = woodMat;
  for (const z of [-650, -671]) {
    const pt = new THREE.Mesh(new THREE.BoxGeometry(B.x1 - B.x0 - 14, .4, 2.2), pontoonMat); pt.position.set((B.x0 + B.x1) / 2 + 7, .2, z); pt.receiveShadow = true; scene.add(pt);
    for (let x = B.x0 + 10; x < B.x1 - 8; x += 7.2) for (const side of [-1, 1]) {
      if (Math.random() < .18) continue;
      const L = rand(8, 13), y = yacht(L, Math.random() < .65, pick(['#f7f7f5', '#f7f7f5', '#f2efe6', '#1b2a3a']));
      y.position.set(x + rand(-.4, .4), -.25, z + side * (L / 2 + 1.6)); y.rotation.y = side > 0 ? Math.PI : 0; y.rotation.z = rand(-.03, .03); y.userData.bob = Math.random() * 6; scene.add(y); ctx.boats.push(y);
    }
  }
  const finger = new THREE.Mesh(new THREE.BoxGeometry(2.2, .4, B.z1 - B.z0 - 4), pontoonMat); finger.position.set(B.x1 - 8, .2, (B.z0 + B.z1) / 2 + 2); scene.add(finger);

  // ---------- hangars (restaurants / bars) with barrel roofs
  const corr = corrTex.clone(); corr.repeat.set(6, 1); corr.needsUpdate = true;
  const hangarMat = new THREE.MeshStandardMaterial({map: corr, roughness: .5, metalness: .3});
  const roofMat = new THREE.MeshStandardMaterial({map: corrTex, roughness: .45, metalness: .45, color: '#cfd3d6'});
  const glassLit = new THREE.MeshStandardMaterial({color: 0x26313b, emissive: 0xffc982, emissiveIntensity: 0, roughness: .1, metalness: .5}); nightMats.push([glassLit, 1.2]);
  const names = [['מסעדת דגים', '#1d4fb8'], ['בר הנמל', '#b3262d'], ['קפה ים', '#2f8f57'], ['גלידה', '#e6a321'], ['שוק האיכרים', '#7a4fb0']];
  const hangars = [[-205, -538], [-205, -572], [-205, -606], [-205, -640], [-205, -674]];
  hangars.forEach(([x, z], i) => {
    const w = 40, d = 30, h = 6;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hangarMat); body.position.set(x, h / 2, z); body.castShadow = body.receiveShadow = true; scene.add(body);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(d / 2, d / 2, w + .4, 24, 1, false, -Math.PI / 2, Math.PI), roofMat); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, .42); roof.position.set(x, h, z); roof.castShadow = true; scene.add(roof);
    // glass front facing the deck (west), canopy, sign
    const front = new THREE.Mesh(new THREE.BoxGeometry(.2, 4.2, d - 4), glassLit); front.position.set(x - w / 2 - .05, 2.3, z); scene.add(front);
    for (let k = -2; k <= 2; k++) { const mul = new THREE.Mesh(new THREE.BoxGeometry(.25, 4.2, .15), M('#2b2d31')); mul.position.set(x - w / 2 - .1, 2.3, z + k * (d - 4) / 5); scene.add(mul); }
    const can = new THREE.Mesh(new THREE.BoxGeometry(5, .15, d - 2), M('#2b2d31')); can.position.set(x - w / 2 - 2.4, 4.6, z); can.castShadow = true; scene.add(can);
    const [txt, col] = names[i % names.length];
    const sign = canvasTex(512, 96, g => { g.fillStyle = col; g.fillRect(0, 0, 512, 96); g.fillStyle = '#fff'; g.font = 'bold 60px Rubik, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(txt, 256, 50); });
    const sm = new THREE.MeshStandardMaterial({map: sign, emissive: 0xffffff, emissiveMap: sign, emissiveIntensity: .2}); nightMats.push([sm, .9]);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.9), sm); sg.position.set(x - w / 2 - .2, 5.5, z); sg.rotation.y = -Math.PI / 2; scene.add(sg);
    addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2, h + 5);
    // terrace: tables + umbrellas on the deck
    for (let k = 0; k < 4; k++) { const tz = z - d / 2 + 4 + k * (d - 8) / 3, tx = x - w / 2 - 7;
      I.pole.add(tx, 0, tz, 0, 1, 2.5, 1); pick(I.umb).add(tx, 2.5, tz, Math.random());
      I.benchSeat && I.benchSeat.add(tx, .74, tz, 0, .9, .05, .9); }
  });
  label('נמל תל אביב', -205, 20, -600, 2.2, '#9fe3ff');

  // ---------- deck dunes (the famous wavy boardwalk) + palms + lamps
  const dune = (cx, cz, sx, sz, hgt) => {
    const g = new THREE.PlaneGeometry(sx, sz, 28, 28); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (sx / 2), z = p.getZ(i) / (sz / 2), r = Math.min(1, Math.hypot(x, z)); p.setY(i, hgt * Math.pow(Math.cos(r * Math.PI / 2), 2)); }
    g.computeVertexNormals(); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sx / 4, uv.getY(i) * sz / 4);
    const m = new THREE.Mesh(g, woodMat); m.position.set(cx, .05, cz); m.receiveShadow = m.castShadow = true; scene.add(m);
    addCollider(cx - sx * .3, cx + sx * .3, cz - sz * .3, cz + sz * .3, hgt);
  };
  dune(-372, -560, 18, 12, 1.4); dune(-355, -596, 22, 14, 1.8); dune(-385, -612, 14, 10, 1.1); dune(-340, -540, 12, 9, .9);
  for (let z = -525; z > -625; z -= 14) { addPalm(-318, z, rand(8, 10)); addPalm(-252, z - 7, rand(8, 10)); }
  for (let x = -405; x < -290; x += 18) addPalm(x, -628, rand(7, 9));

  // ---------- across the water: power station with striped chimneys, river mouth
  const far = new THREE.Mesh(new THREE.PlaneGeometry(2400, 900), seaMat); far.rotation.x = -Math.PI / 2; far.position.set(200, -.25, -1150); scene.add(far);
  const station = new THREE.Mesh(new THREE.BoxGeometry(90, 26, 40), M('#cfc9bd')); station.position.set(-120, 13, -830); scene.add(station);
  const land = new THREE.Mesh(new THREE.PlaneGeometry(600, 120), M('#b9b3a6')); land.rotation.x = -Math.PI / 2; land.position.set(-60, -.1, -830); scene.add(land);
  for (const x of [-150, -95]) for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(3.2 - k * .1, 3.4 - k * .1, 10, 16), M(k % 2 ? '#f2f2f0' : '#c8342b')); m.position.set(x, 26 + 5 + k * 10, -830); scene.add(m); }
  label('תחנת רידינג', -120, 120, -830, 2, '#ffffff');

  // ---------- peds paths on the port
  return [{x0: -392, x1: -322, z0: -626, z1: -524}, {x0: -262, x1: -250, z0: -686, z1: -522}];
}
