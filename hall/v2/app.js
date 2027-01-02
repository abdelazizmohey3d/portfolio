import * as THREE from 'three';

/* ------------------------------------------------------------------ data */
const BOOTHS = [
  {key:'ibex',     name:'IBEX International', sub:'Pharma exhibition booth',      x:-12.5, z:8,   ry: Math.PI/2,  side:-1, imgs:['ibex-1','ibex-2','ibex-3','ibex-4']},
  {key:'ceva',     name:'Ceva',               sub:'Animal health booth',          x: 12.5, z:2,   ry:-Math.PI/2,  side: 1, imgs:['ceva-3','ceva-4','ceva-1','ceva-2']},
  {key:'rival',    name:'Rival Pharm',        sub:'Pharma exhibition booth',      x:-12.5, z:-4,  ry: Math.PI/2,  side:-1, imgs:['rival-1','rival-2']},
  {key:'povet',    name:'POVET Trade',        sub:'Veterinary products booth',    x: 12.5, z:-10, ry:-Math.PI/2,  side: 1, imgs:['povet-1','povet-2']},
  {key:'galaxy',   name:'GALAXY',             sub:'Exhibition booth',             x:-12.5, z:-16, ry: Math.PI/2,  side:-1, imgs:['galaxy-1','galaxy-2']},
  {key:'elitevet', name:'ELITEVET',           sub:'Animal health booth',          x: 12.5, z:-22, ry:-Math.PI/2,  side: 1, imgs:['elitevet-front','elitevet-hall']},
  {key:'egyco',    name:'EGYCO',              sub:'Poultry vaccine booth',        x: 0,    z:-29, ry: 0,           side:-1, imgs:['egyco-hall']}
];

const HALL = {w:38, zNear:26, zFar:-36, h:8.6};
const CENTER_Z = (HALL.zNear + HALL.zFar) / 2;

/* ------------------------------------------------------------------ boot */
const canvas = document.getElementById('stage');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
} catch (e) {
  document.getElementById('nofx').style.display = 'flex';
  document.getElementById('intro').style.display = 'none';
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d1218);
scene.fog = new THREE.Fog(0x131a22, 34, 95);

const camera = new THREE.PerspectiveCamera(58, innerWidth/innerHeight, 0.1, 220);

/* ------------------------------------------------------------------ light */
scene.add(new THREE.AmbientLight(0xdfe8f6, 0.95));
scene.add(new THREE.HemisphereLight(0xeaf2ff, 0x3a4048, 0.85));
const sun = new THREE.DirectionalLight(0xffffff, 1.15);
sun.position.set(14, 26, 18);
scene.add(sun);
const fill = new THREE.DirectionalLight(0xbfd6ff, 0.55);
fill.position.set(-16, 18, -22);
scene.add(fill);

/* ------------------------------------------------------------------ utils */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const mat = (o) => new THREE.MeshStandardMaterial(o);

/* ------------------------------------------------------------------ hall */
function buildHall() {
  const floorTex = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#4a515c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random()*0.035})`;
      g.fillRect(Math.random()*w, Math.random()*h, 3, 3);
    }
    g.strokeStyle = 'rgba(20,24,30,.55)'; g.lineWidth = 3;
    g.strokeRect(1, 1, w-2, h-2);
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 1;
    for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i*w/4, 0); g.lineTo(i*w/4, h); g.stroke(); }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(12, 16);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, HALL.zNear - HALL.zFar),
    mat({map:floorTex, color:0xffffff, roughness:0.42, metalness:0.22}));
  floor.rotation.x = -Math.PI/2;
  floor.position.set(0, 0, CENTER_Z);
  scene.add(floor);

  const ceilTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#59616d'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(15,18,24,.55)'; g.lineWidth = 5;
    g.strokeRect(2, 2, w-4, h-4);
  });
  ceilTex.wrapS = ceilTex.wrapT = THREE.RepeatWrapping;
  ceilTex.repeat.set(16, 22);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, HALL.zNear - HALL.zFar),
    new THREE.MeshStandardMaterial({map:ceilTex, color:0xffffff, emissive:0xffffff, emissiveMap:ceilTex, emissiveIntensity:0.5, roughness:0.95}));
  ceil.rotation.x = Math.PI/2;
  ceil.position.set(0, HALL.h, CENTER_Z);
  scene.add(ceil);

  const wallTex = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#767e8b'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, h*0.62); g.lineTo(w, h*0.62); g.stroke();
    g.strokeStyle = 'rgba(20,24,30,.28)'; g.lineWidth = 6;
    for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i*w/2, 0); g.lineTo(i*w/2, h); g.stroke(); }
  });
  wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
  wallTex.repeat.set(6, 1);
  const wallMat = mat({map:wallTex, roughness:0.9, metalness:0.05});
  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(HALL.zNear - HALL.zFar, HALL.h), wallMat);
    wall.position.set(s*HALL.w/2, HALL.h/2, CENTER_Z);
    wall.rotation.y = s > 0 ? -Math.PI/2 : Math.PI/2;
    scene.add(wall);
  }

  // far wall branding
  const brandTex = canvasTex(2048, 464, (g, w, h) => {
    g.fillStyle = '#767e8b'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(20,28,40,.10)'; g.fillRect(0, h*0.52, w, h*0.48);
    g.fillStyle = '#eef2f7'; g.fillRect(0, 0, w, h*0.44);
    const gr = g.createLinearGradient(w*0.22, 0, w*0.78, 0);
    gr.addColorStop(0, '#0e7f96'); gr.addColorStop(0.5, '#1d4ed8'); gr.addColorStop(1, '#6d3fd4');
    g.textAlign = 'center'; g.fillStyle = gr; g.font = '900 112px Arial';
    g.fillText('ABDELAZIZ MOHEY', w/2, h*0.2);
    g.fillStyle = '#16202e'; g.font = '700 44px Arial';
    g.fillText('3D EXHIBITION DESIGN', w/2, h*0.32);
    g.fillStyle = '#22d3ee'; g.fillRect(w*0.4, h*0.36, w*0.2, 5);
    g.fillStyle = 'rgba(22,32,46,.6)'; g.font = '500 34px Arial';
    g.fillText('3ds Max · V-Ray · Corona', w/2, h*0.56);
  });
  const far = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, HALL.h),
    mat({map:brandTex, emissive:0xffffff, emissiveMap:brandTex, emissiveIntensity:0.25, roughness:0.9}));
  far.position.set(0, HALL.h/2, HALL.zFar);
  scene.add(far);

  const nearTex = canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#767e8b'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(0, h*0.55, w, h*0.45);
  });
  const near = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, HALL.h), mat({map:nearTex, roughness:0.9}));
  near.rotation.y = Math.PI;
  near.position.set(0, HALL.h/2, HALL.zNear);
  scene.add(near);

  // ceiling light strips
  const stripMat = new THREE.MeshStandardMaterial({color:0xffffff, emissive:0xffffff, emissiveIntensity:2.2, roughness:1});
  for (let z = HALL.zNear - 3; z > HALL.zFar; z -= 6) {
    for (const x of [-10.6, -3.6, 3.6, 10.6]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.1, 0.34), stripMat);
      strip.position.set(x, HALL.h - 0.08, z);
      scene.add(strip);
    }
  }
  // structural columns
  const colMat = mat({color:0x9aa3b0, roughness:0.75, metalness:0.15});
  for (const cx of [-17.2, 17.2]) {
    for (let cz = HALL.zNear - 6; cz > HALL.zFar; cz -= 12) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.9, HALL.h, 0.9), colMat);
      col.position.set(cx, HALL.h/2, cz);
      scene.add(col);
    }
  }

  // hanging aisle banners
  for (const bz of [2]) {
    for (const bx of [-5.6, 5.6]) {
      const bt = canvasTex(512, 256, (g, w, h) => {
        g.fillStyle = '#0f1722'; g.fillRect(0, 0, w, h);
        g.strokeStyle = '#22d3ee'; g.lineWidth = 6; g.strokeRect(10, 10, w-20, h-20);
        g.textAlign = 'center'; g.fillStyle = '#eaf6ff'; g.font = '900 74px Arial';
        g.fillText('AM', w/2, h/2 + 6);
        g.fillStyle = '#8fa3b8'; g.font = '500 34px Arial';
        g.fillText('3D BOOTH DESIGN', w/2, h/2 + 62);
      });
      const ban = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3),
        new THREE.MeshStandardMaterial({map:bt, emissive:0xffffff, emissiveMap:bt, emissiveIntensity:0.35, roughness:0.9, side:THREE.DoubleSide}));
      ban.position.set(bx, 6.3, bz);
      scene.add(ban);
      for (const dx of [-1.1, 1.1]) {
        const wire = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.7, 0.03), mat({color:0x1b2029, roughness:0.6}));
        wire.position.set(bx + dx, 7.75, bz);
        scene.add(wire);
      }
    }
  }

  // plants beside the columns
  const leafMat = mat({color:0x2f6b3f, roughness:0.9});
  const potMat = mat({color:0x2a3038, roughness:0.8});
  for (const px of [-16.0, 16.0]) {
    for (const pz of [10, -2, -14, -26]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.6, 12), potMat);
      pot.position.set(px, 0.3, pz); scene.add(pot);
      const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), leafMat);
      bush.position.set(px, 1.1, pz); bush.scale.set(1, 1.35, 1); scene.add(bush);
    }
  }

  // aisle floor guide lights
  for (const x of [-8.4, 8.4]) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, HALL.zNear - HALL.zFar - 4),
      new THREE.MeshStandardMaterial({color:0x0a2a33, emissive:0x22d3ee, emissiveIntensity:0.9}));
    line.position.set(x, 0.012, CENTER_Z);
    scene.add(line);
  }
}
buildHall();

/* ------------------------------------------------------------------ booths */
const manager = new THREE.LoadingManager();
const loader = new THREE.TextureLoader(manager);
const pickables = [];
const boothGroups = [];

const M = {
  platform: mat({color:0x30363f, roughness:0.55, metalness:0.35}),
  white:    mat({color:0xf3f5f8, roughness:0.82, metalness:0.04}),
  dark:     mat({color:0x1b2029, roughness:0.6, metalness:0.3}),
  glow:     new THREE.MeshStandardMaterial({color:0x0b3b47, emissive:0x22d3ee, emissiveIntensity:1.5, roughness:1}),
  glowSoft: new THREE.MeshStandardMaterial({color:0x0b2f3a, emissive:0x7fd8ff, emissiveIntensity:1.0, roughness:1})
};

function nameTex(b) {
  return canvasTex(2048, 300, (g, w, h) => {
    g.fillStyle = '#f7f9fc'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#101722';
    g.textAlign = 'center'; g.font = '900 148px Arial';
    g.fillText(b.name.toUpperCase(), w/2, 150);
    g.fillStyle = '#4a5563'; g.font = '500 60px Arial';
    g.fillText(b.sub, w/2, 234);
    g.fillStyle = '#22d3ee'; g.fillRect(w*0.42, 264, w*0.16, 10);
  });
}

function buildBooth(b, index) {
  const g = new THREE.Group();
  g.position.set(b.x, 0, b.z);
  g.rotation.y = b.ry;
  scene.add(g);
  const pick = {b, index, meshes: []};
  const add = (mesh, isPick) => {
    g.add(mesh);
    if (isPick) { mesh.userData.booth = pick; pick.meshes.push(mesh); pickables.push(mesh); }
    return mesh;
  };

  // platform
  add(new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.2, 8.6), M.platform));
  g.children[0].position.set(0, 0.1, 0);
  const edge = add(new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.06, 0.1), M.glow));
  edge.position.set(0, 0.2, 4.28);

  // back wall + hero graphic
  const back = add(new THREE.Mesh(new THREE.BoxGeometry(8.0, 3.9, 0.18), M.white), true);
  back.position.set(0, 2.15, -3.9);
  const heroTex = loader.load(`img/${b.key}.webp`);
  heroTex.colorSpace = THREE.SRGBColorSpace;
  heroTex.anisotropy = 8;
  const hero = add(new THREE.Mesh(new THREE.PlaneGeometry(7.5, 3.2),
    mat({map:heroTex, roughness:0.75, metalness:0.02})), true);
  hero.position.set(0, 2.25, -3.8);

  // side wall + cropped detail panel
  const side = add(new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.5, 5.8), M.white), true);
  side.position.set(-b.side * 3.91, 1.95, -1.1);
  const cropTex = heroTex.clone();
  cropTex.needsUpdate = true;
  cropTex.wrapS = cropTex.wrapT = THREE.ClampToEdgeWrapping;
  cropTex.repeat.set(0.66, 0.66);
  cropTex.offset.set(0.17, 0.16);
  const crop = add(new THREE.Mesh(new THREE.PlaneGeometry(4.9, 2.9),
    mat({map:cropTex, roughness:0.8, metalness:0.02})), true);
  crop.rotation.y = b.side > 0 ? Math.PI/2 : -Math.PI/2;
  crop.position.set(-b.side * 3.8, 1.95, -1.1);

  // fascia with the client name
  const fascia = add(new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.78, 0.6), M.white), true);
  fascia.position.set(0, 4.5, -3.8);
  const face = add(new THREE.Mesh(new THREE.PlaneGeometry(8.4, 0.72),
    new THREE.MeshStandardMaterial({map:nameTex(b), emissive:0xffffff, emissiveMap:nameTex(b), emissiveIntensity:0.35, roughness:0.9})), true);
  face.position.set(0, 4.5, -3.49);
  const bar = add(new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.09, 0.1), M.glow));
  bar.position.set(0, 4.06, -3.52);

  // reception counter
  const counter = add(new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.05, 0.9), M.white), true);
  counter.position.set(b.side * 2.1, 0.72, 2.0);
  const top = add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.09, 1.05), M.dark));
  top.position.set(b.side * 2.1, 1.29, 2.0);
  const cstrip = add(new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.06, 0.06), M.glowSoft));
  cstrip.position.set(b.side * 2.1, 0.92, 2.46);

  // low display unit
  const unit = add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.95, 0.5), M.white), true);
  unit.position.set(-b.side * 2.0, 0.67, 1.7);
  const ustrip = add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 0.05), M.glowSoft));
  ustrip.position.set(-b.side * 2.0, 1.16, 1.96);
  const unitTex = heroTex.clone();
  unitTex.needsUpdate = true;
  unitTex.wrapS = unitTex.wrapT = THREE.ClampToEdgeWrapping;
  unitTex.repeat.set(0.4, 0.4);
  unitTex.offset.set(0.3, 0.28);
  const unitFace = add(new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.66),
    mat({map:unitTex, roughness:0.8})), true);
  unitFace.position.set(-b.side * 2.0, 0.74, 1.96);

  const plateTex = canvasTex(512, 96, (g, w, h) => {
    g.fillStyle = '#eef2f7'; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.fillStyle = '#1b2431'; g.font = '700 44px Arial';
    g.fillText(b.name.toUpperCase(), w/2, h/2 + 16);
  });
  const cplate = add(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.32),
    new THREE.MeshStandardMaterial({map:plateTex, emissive:0xffffff, emissiveMap:plateTex, emissiveIntensity:0.25, roughness:0.9})), true);
  cplate.position.set(b.side * 2.1, 0.72, 2.46);

  // stools
  const stoolMat = mat({color:0x8d96a3, roughness:0.4, metalness:0.6});
  for (const sx of [b.side * 1.0, b.side * 3.0]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.62, 10), stoolMat);
    leg.position.set(sx, 0.31, 3.2); g.add(leg);
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16), M.dark);
    seat.position.set(sx, 0.66, 3.2); g.add(seat);
  }

  // spot light over the stand
  const spot = new THREE.SpotLight(0xfff2df, 55, 24, 0.8, 0.65, 1.4);
  spot.position.set(0, 7.6, 2.2);
  const tgt = new THREE.Object3D();
  tgt.position.set(0, 1.6, -1.4);
  g.add(tgt);
  spot.target = tgt;
  g.add(spot);

  // soft floor glow under the stand
  const glowTex = canvasTex(256, 256, (c, w, h) => {
    const rg = c.createRadialGradient(w/2, h/2, 10, w/2, h/2, w/2);
    rg.addColorStop(0, 'rgba(150,220,255,.30)');
    rg.addColorStop(1, 'rgba(150,220,255,0)');
    c.fillStyle = rg; c.fillRect(0, 0, w, h);
  });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(13, 13),
    new THREE.MeshBasicMaterial({map:glowTex, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending}));
  glow.rotation.x = -Math.PI/2;
  glow.position.set(0, 0.21, 0);
  g.add(glow);

  boothGroups.push(g);
  return pick;
}

const picks = BOOTHS.map(buildBooth);

/* ------------------------------------------------------------------ path */
const START = {pos:new THREE.Vector3(0, 1.85, 23.4), look:new THREE.Vector3(0, 2.4, 8)};
const STOPS = [
  {pos:new THREE.Vector3(-4.6, 1.72, 10.7),  look:new THREE.Vector3(-12.5, 2.45, 7.3)},
  {pos:new THREE.Vector3( 4.6, 1.72, 4.7),   look:new THREE.Vector3( 12.5, 2.45, 1.3)},
  {pos:new THREE.Vector3(-4.6, 1.72, -1.3),  look:new THREE.Vector3(-12.5, 2.45, -4.7)},
  {pos:new THREE.Vector3( 4.6, 1.72, -7.3),  look:new THREE.Vector3( 12.5, 2.45, -10.7)},
  {pos:new THREE.Vector3(-4.6, 1.72, -13.3), look:new THREE.Vector3(-12.5, 2.45, -16.7)},
  {pos:new THREE.Vector3( 4.6, 1.72, -19.3), look:new THREE.Vector3( 12.5, 2.45, -22.7)},
  {pos:new THREE.Vector3( 0, 1.8, -18.6),   look:new THREE.Vector3( 0, 2.7, -29.4)}
];
const posPts = [START.pos, ...STOPS.map(s => s.pos)];
const lookPts = [START.look, ...STOPS.map(s => s.look)];
const posCurve = new THREE.CatmullRomCurve3(posPts, false, 'catmullrom', 0.35);
const lookCurve = new THREE.CatmullRomCurve3(lookPts, false, 'catmullrom', 0.35);
const LAST = STOPS.length;                       // prog runs 0..LAST
const toU = p => THREE.MathUtils.clamp(p / LAST, 0, 1);

/* ------------------------------------------------------------------ state */
const TRAVEL = 5.2, HOLD = 3.8;
const params = new URLSearchParams(location.search);
const state = {
  mode: 'tour',        // tour | manual
  prog: 0,
  dir: 1,
  i: 0,                // segment start index in tour
  phase: 'hold',
  t: 0,
  gallery: false
};
if (params.has('p')) {
  state.mode = 'manual';
  state.prog = THREE.MathUtils.clamp(parseFloat(params.get('p')) || 0, 0, LAST);
  state.target = state.prog;
  state.phase = 'parked';
}
const ease = k => k * k * (3 - 2 * k);

/* ------------------------------------------------------------------ camera */
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
function placeCamera(dt) {
  if (state.mode === 'tour' && !state.gallery) {
    state.t += dt;
    if (state.phase === 'travel') {
      const k = Math.min(1, state.t / TRAVEL);
      state.prog = state.i + state.dir * ease(k);
      if (k >= 1) { state.phase = 'hold'; state.t = 0; state.i += state.dir; }
    } else {
      state.prog = state.i;
      if (state.t >= HOLD) {
        const next = state.i + state.dir;
        if (next < 0 || next > LAST) { state.dir *= -1; state.phase = 'travel'; state.t = 0; }
        else { state.phase = 'travel'; state.t = 0; }
      }
    }
  } else if (state.mode === 'manual') {
    state.prog += (state.target - state.prog) * Math.min(1, dt * 3.2);
  }
  const u = toU(state.prog);
  camPos.copy(posCurve.getPoint(u));
  camLook.copy(lookCurve.getPoint(u));

  // settle drift so the camera never feels frozen
  const nearest = Math.round(state.prog);
  const settle = 1 - Math.min(1, Math.abs(state.prog - nearest) * 5);
  const time = simTime;
  camPos.x += Math.sin(time * 0.42) * 0.16 * settle;
  camPos.y += Math.sin(time * 0.61) * 0.05 * settle;
  camPos.z += Math.cos(time * 0.37) * 0.14 * settle;
  camLook.x += Math.sin(time * 0.29) * 0.22 * settle;

  camera.position.copy(camPos);
  camera.lookAt(camLook);
}

/* ------------------------------------------------------------------ input */
let dragging = false, lastY = 0, moved = 0;
function takeOver(target) {
  state.mode = 'manual';
  state.target = THREE.MathUtils.clamp(target, 0, LAST);
  document.getElementById('tourbtn').classList.add('off');
  document.getElementById('tourbtn').textContent = 'Auto tour · off';
}
function step(delta) {
  const base = state.mode === 'tour' ? Math.round(state.prog) : state.target;
  takeOver(base + delta);
}
addEventListener('wheel', e => {
  if (state.gallery) return;
  step(e.deltaY > 0 ? 1 : -1);
}, {passive:true});
addEventListener('keydown', e => {
  if (state.gallery) {
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowRight') showImage(imgIndex + 1);
    if (e.key === 'ArrowLeft') showImage(imgIndex - 1);
    return;
  }
  if (['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)) { e.preventDefault(); step(1); }
  if (['ArrowUp','ArrowLeft','PageUp'].includes(e.key)) { e.preventDefault(); step(-1); }
});
canvas.addEventListener('pointerdown', e => { dragging = true; lastY = e.clientY; moved = 0; });
addEventListener('pointermove', e => {
  if (!dragging) return;
  const dy = e.clientY - lastY;
  lastY = e.clientY; moved += Math.abs(dy);
  if (Math.abs(dy) > 22) { step(dy < 0 ? 1 : -1); }
});
addEventListener('pointerup', e => {
  if (dragging && moved < 6) pickAt(e.clientX, e.clientY);
  dragging = false;
});
document.getElementById('tourbtn').addEventListener('click', () => {
  const btn = document.getElementById('tourbtn');
  if (state.mode === 'tour') {
    takeOver(Math.round(state.prog));
  } else {
    state.mode = 'tour';
    state.i = THREE.MathUtils.clamp(Math.round(state.prog), 0, LAST);
    state.phase = 'hold'; state.t = 0; state.dir = state.i >= LAST ? -1 : 1;
    btn.classList.remove('off'); btn.textContent = 'Auto tour · on';
  }
});

/* ------------------------------------------------------------------ gallery */
const gal = document.getElementById('gal');
const galimg = document.getElementById('galimg');
const galthumbs = document.getElementById('galthumbs');
const galtitle = document.getElementById('galtitle');
const galcap = document.getElementById('galcap');
let imgIndex = 0, imgList = [];
function showImage(i) {
  if (!imgList.length) return;
  imgIndex = (i + imgList.length) % imgList.length;
  galimg.src = imgList[imgIndex].src;
  galcap.textContent = imgList[imgIndex].label + '  ·  ' + (imgIndex + 1) + ' / ' + imgList.length;
  [...galthumbs.children].forEach((c, k) => c.classList.toggle('on', k === imgIndex));
}
function openGallery(b) {
  imgList = b.imgs.map((n, k) => ({src:`../img/${n}.jpg`, label:`${b.name} · render ${k+1}`}));
  galtitle.textContent = b.name + ' — ' + b.sub;
  galthumbs.innerHTML = '';
  imgList.forEach((it, k) => {
    const t = document.createElement('img');
    t.src = it.src; t.loading = 'lazy';
    t.onclick = () => showImage(k);
    galthumbs.appendChild(t);
  });
  gal.classList.add('on');
  state.gallery = true;
  showImage(0);
}
function closeGallery() {
  gal.classList.remove('on');
  state.gallery = false;
}
document.getElementById('galclose').onclick = closeGallery;
document.getElementById('gprev').onclick = () => showImage(imgIndex - 1);
document.getElementById('gnext').onclick = () => showImage(imgIndex + 1);

const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
function pickAt(cx, cy) {
  pointer.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1);
  ray.setFromCamera(pointer, camera);
  const hit = ray.intersectObjects(pickables, false)[0];
  if (hit && hit.object.userData.booth) openGallery(hit.object.userData.booth.b);
}

/* ------------------------------------------------------------------ hud */
const baytext = document.getElementById('baytext');
const barfill = document.getElementById('barfill');
let lastLabel = '';
function updateHUD() {
  let label = 'The Exhibition Hall';
  const nearest = Math.round(state.prog);
  if (nearest > 0 && nearest <= LAST && Math.abs(state.prog - nearest) < 0.45) label = BOOTHS[nearest - 1].name;
  if (label !== lastLabel) { baytext.textContent = label; lastLabel = label; }
  barfill.style.width = (toU(state.prog) * 100).toFixed(1) + '%';
}

/* ------------------------------------------------------------------ loop */
let simTime = 0;
const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const dt = Math.min(0.05, clock.getDelta());
  simTime += dt;
  placeCamera(dt);
  updateHUD();
  renderer.render(scene, camera);
}

/* deterministic frame for stills: ?t=seconds replays the tour to that moment */
if (params.has('t')) {
  const target = Math.max(0, parseFloat(params.get('t')) || 0);
  state.mode = 'tour';
  for (let s = 0; s < target * 60; s++) { simTime += 1/60; placeCamera(1/60); }
  renderer.render(scene, camera);
  updateHUD();
} else if (!params.has('noloop')) {
  tick();
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

/* ------------------------------------------------------------------ intro */
const loadline = document.getElementById('loadline');
manager.onProgress = (u, d, total) => { loadline.textContent = `Loading ${Math.round(d / total * 100)}%`; };
manager.onLoad = () => { loadline.textContent = 'Ready'; };
manager.onError = () => { loadline.textContent = 'Some images failed to load'; };
document.getElementById('enter').addEventListener('click', () => {
  document.getElementById('intro').classList.add('gone');
});
if (params.has('p') || params.has('t') || params.has('nointro')) {
  document.getElementById('intro').classList.add('gone');
}

/* ------------------------------------------------------------------ dev hooks (harmless in production) */
window.__frame = (t) => {
  simTime = 0; state.mode = 'tour'; state.gallery = false;
  state.dir = 1; state.i = 0; state.phase = 'hold'; state.t = 0; state.prog = 0;
  const n = Math.round(t * 60);
  for (let s = 0; s < n; s++) { simTime += 1/60; placeCamera(1/60); }
  placeCamera(0);
  renderer.render(scene, camera);
  updateHUD();
  return {prog: state.prog, cam: camera.position.toArray().map(v => +v.toFixed(2))};
};
window.__dbg = {renderer, scene, camera, state};
