import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Palette
const BG = 0x090713;
const VIOLET = 0x9b5cff;
const BLUE = 0x5b8cff;
const MAGENTA = 0xe66bff;
const CYAN = 0x55e6d1;
const TEXT = 0xf2edff;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Procedural nebula: 3D value-noise fbm baked once into an equirect canvas ----------
const hash = (x, y, z) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const sm = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
  const c = (dz) => lerp(
    lerp(hash(xi, yi, zi + dz), hash(xi + 1, yi, zi + dz), xf),
    lerp(hash(xi, yi + 1, zi + dz), hash(xi + 1, yi + 1, zi + dz), xf), yf);
  return lerp(c(0), c(1), zf);
}
function fbm(x, y, z) {
  let a = 0.5, s = 0;
  for (let i = 0; i < 4; i++) { s += a * vnoise(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5; }
  return s;
}
function nebulaTexture(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  const img = g.createImageData(w, h);
  const bg = [9, 7, 19], violet = [155, 92, 255], blue = [91, 140, 255], magenta = [230, 107, 255];
  for (let y = 0; y < h; y++) {
    const phi = ((y + 0.5) / h) * Math.PI;
    for (let x = 0; x < w; x++) {
      const th = ((x + 0.5) / w) * Math.PI * 2;
      const dx = Math.sin(phi) * Math.cos(th), dy = Math.cos(phi), dz = Math.sin(phi) * Math.sin(th);
      const n1 = fbm(dx * 2.2 + 3, dy * 2.2, dz * 2.2);
      const n2 = fbm(dx * 3.4, dy * 3.4 + 7, dz * 3.4);
      let cloud = clamp((n1 - 0.41) * 2.4);
      cloud *= cloud;
      const toBlue = clamp((n2 - 0.35) * 2.5);
      const toMag = clamp((n1 * n2 - 0.26) * 4) * 0.45;
      const k = cloud * 0.32; // keep it subtle so text stays readable
      const i = (y * w + x) * 4;
      for (let ch = 0; ch < 3; ch++) {
        const col = lerp(lerp(violet[ch], blue[ch], toBlue), magenta[ch], toMag);
        img.data[i + ch] = Math.min(255, bg[ch] + col * k);
      }
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,0.5)');
  r.addColorStop(0.4, 'rgba(255,255,255,0.1)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// Reflection environment: the nebula plus coloured light panels and thin white strips
// (the strips are what make long, crisp highlights run along the bevels).
function makeEnv(renderer, nebula) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ map: nebula, side: THREE.BackSide })));
  const panel = (color, w, h, pos, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel(VIOLET, 12, 7, [8, 4, 3], 2.0);
  panel(BLUE, 10, 6, [-8, 1, 5], 1.9);
  panel(MAGENTA, 9, 4, [0, -7, 4], 1.6);
  panel(CYAN, 6, 3, [-5, 6, -4], 1.4);
  panel(TEXT, 14, 0.35, [0, 6, 6], 5);
  panel(TEXT, 0.3, 10, [7, 0, -3], 4);
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, 0.02);
  pm.dispose();
  s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return rt;
}

// ---------- Star / dust layers: one tiny shader, per-point size, phase (twinkle) and colour ----------
function starLayer({ n, box, size, max, opacity, soft, drift = 0, tw = 0, seed, colors, px }) {
  const r = mulberry32(seed);
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), sz = new Float32Array(n), ph = new Float32Array(n);
  const pal = colors.map((h) => new THREE.Color(h));
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (r() - 0.5) * box[0];
    pos[i * 3 + 1] = (r() - 0.5) * box[1];
    pos[i * 3 + 2] = box[2] - r() * box[3];
    pal[Math.floor(r() * pal.length)].toArray(col, i * 3);
    sz[i] = size * (0.5 + r() * r() * 1.6);
    ph[i] = r();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
  g.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: px }, uMax: { value: max }, uOpacity: { value: opacity }, uSoft: { value: soft }, uDrift: { value: drift }, uTw: { value: tw } },
    vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aPhase;
      uniform float uTime, uPx, uMax, uDrift, uTw; varying vec3 vC; varying float vA;
      void main(){
        vec3 p = position;
        p.y += sin(uTime * 0.15 + aPhase * 20.0) * uDrift;
        p.x += cos(uTime * 0.11 + aPhase * 13.0) * uDrift * 0.6;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uPx * 30.0 / max(-mv.z, 0.1), 1.0 * uPx, uMax * uPx);
        vC = aColor;
        vA = 1.0 - uTw * (0.5 + 0.5 * sin(uTime * (0.6 + aPhase * 1.4) + aPhase * 40.0));
      }`,
    fragmentShader: `uniform float uOpacity, uSoft; varying vec3 vC; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = pow(clamp(1.0 - 2.0 * d, 0.0, 1.0), uSoft) * vA * uOpacity;
        gl_FragColor = vec4(vC, a);
        #include <colorspace_fragment>
      }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  return pts;
}

export function createScene(canvas, { reduced }) {
  const mobile = window.matchMedia('(max-width: 720px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
  const px = Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(px);
  renderer.setClearColor(BG);
  renderer.transmissionResolutionScale = mobile ? 0.5 : 0.75; // cheaper refraction buffer (ignored by older builds)

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BG, 0.03);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);

  // ---- Environment ----
  const nebulaTex = nebulaTexture(mobile ? 256 : 512, mobile ? 128 : 256);
  const env = makeEnv(renderer, nebulaTex);
  const nebula = new THREE.Mesh(
    new THREE.SphereGeometry(120, 32, 16),
    new THREE.MeshBasicMaterial({ map: nebulaTex, side: THREE.BackSide, fog: false, depthWrite: false })
  );
  nebula.renderOrder = -1;
  scene.add(nebula);

  scene.add(new THREE.AmbientLight(0x6a5cb0, 0.3));
  const key = new THREE.PointLight(0xcdbbff, 30, 40);
  scene.add(key);

  // ---- Hero: thick iridescent glass cube around a dark reflective core ----
  const core = new THREE.Group();
  const spin = new THREE.Group();
  spin.rotation.set(0.5, 0.6, 0.1);
  core.add(spin);

  const glass = new THREE.Mesh(
    new RoundedBoxGeometry(2.1, 2.1, 2.1, mobile ? 3 : 6, 0.2),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0, roughness: 0.02,
      transmission: 1, thickness: 2.4, ior: 1.52, dispersion: mobile ? 0 : 0.5,
      iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 760],
      attenuationColor: new THREE.Color(0x7a4dff), attenuationDistance: 2.6,
      clearcoat: 1, clearcoatRoughness: 0.03, envMap: env.texture, envMapIntensity: 1.5,
      side: THREE.DoubleSide,
    })
  );
  const innerGeo = new RoundedBoxGeometry(1.1, 1.1, 1.1, 3, 0.1);
  const inner = new THREE.Mesh(innerGeo, new THREE.MeshStandardMaterial({ color: 0x07050f, metalness: 1, roughness: 0.12, envMap: env.texture, envMapIntensity: 1.2 }));
  inner.add(new THREE.LineSegments(new THREE.EdgesGeometry(innerGeo, 30), new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.4 })));
  spin.add(inner, glass);

  const tint = (c, i, x, y, z) => { const l = new THREE.PointLight(c, i, 14); l.position.set(x, y, z); core.add(l); return l; };
  const lv = tint(VIOLET, 40, 3, 2, 2.5);
  const lc = tint(CYAN, 26, -3, -1.5, 2);
  const lm = tint(MAGENTA, 30, 0, -3, 1.5);

  const glowTex = glowTexture();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: VIOLET, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false, opacity: 0.45 }));
  glow.scale.setScalar(11);
  glow.position.z = -2;
  core.add(glow);
  scene.add(core);

  // ---- Focus glyphs (AI, Data, Python, Security) and project slabs ----
  const dark = new THREE.MeshStandardMaterial({ color: 0x15112a, metalness: 0.85, roughness: 0.28, envMap: env.texture, envMapIntensity: 0.9 });
  const solid = (c) => new THREE.MeshBasicMaterial({ color: c });
  const glyphs = [];
  const addGlyph = (obj, x, y, z) => {
    obj.position.set(x, y, z);
    obj.userData.baseY = y;
    obj.userData.s = 1;
    scene.add(obj);
    glyphs.push(obj);
  };
  addGlyph(new THREE.Mesh(new THREE.OctahedronGeometry(0.7), new THREE.MeshBasicMaterial({ color: CYAN, wireframe: true, transparent: true, opacity: 0.85 })), 3, 1, -3);
  const stack = new THREE.Group();
  [0, 0.28, 0.56].forEach((y) => {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.16, 28), dark);
    d.position.y = y;
    const e = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.01, 6, 40), solid(BLUE));
    e.rotation.x = Math.PI / 2;
    e.position.y = y + 0.08;
    stack.add(d, e);
  });
  addGlyph(stack, -3, -0.6, -6);
  addGlyph(new THREE.Mesh(new THREE.TorusKnotGeometry(0.5, 0.14, 80, 10), dark), 3.2, -1, -9);
  const lock = new THREE.Group();
  lock.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.5), dark));
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 8, 24, Math.PI), solid(MAGENTA));
  shackle.position.y = 0.35;
  lock.add(shackle);
  addGlyph(lock, -3, 0.8, -12);

  const slabs = [[-3.5, 0.5, -15], [0, -0.4, -18], [3.5, 0.5, -21]].map(([x, y, z]) => {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x120e24, metalness: 0.6, roughness: 0.25, transparent: true, opacity: 0.85,
      envMap: env.texture, envMapIntensity: 0.8, emissive: VIOLET, emissiveIntensity: 0.04,
    });
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.7, 0.08), mat);
    m.position.set(x, y, z);
    m.userData.base = y;
    scene.add(m);
    return m;
  });
  let active = -1;
  let focused = -1;

  // ---- Star and dust layers: different depths, sizes and parallax strengths ----
  const starCols = [TEXT, TEXT, TEXT, TEXT, 0xb9c8ff, BLUE, VIOLET, MAGENTA, CYAN];
  const dustCols = [VIOLET, VIOLET, BLUE, MAGENTA];
  const L = (o) => starLayer({ px, ...o });
  const layers = [
    { pts: L({ n: mobile ? 450 : 1100, box: [200, 120, 25, 130], size: 1.6, max: 2.2, opacity: 0.85, soft: 2.5, tw: 0.35, seed: 21, colors: starCols }), k: 0.3 },
    { pts: L({ n: mobile ? 150 : 350, box: [90, 55, 15, 70], size: 2.2, max: 3.2, opacity: 0.9, soft: 2.2, tw: 0.4, seed: 22, colors: starCols }), k: 0.9 },
    { pts: L({ n: mobile ? 40 : 90, box: [40, 24, 10, 45], size: 3.2, max: 4.5, opacity: 1, soft: 2, tw: 0.3, seed: 23, colors: starCols }), k: 1.8 },
    { pts: L({ n: mobile ? 50 : 130, box: [30, 18, 8, 36], size: 5, max: 9, opacity: 0.22, soft: 1.3, drift: 0.35, seed: 24, colors: dustCols }), k: 2.6 },
  ];
  layers.forEach((l) => scene.add(l.pts));

  // ---- State ----
  let target = 0, progress = 0, tx = 0, ty = 0, mx = 0, my = 0, raf = 0, lost = false;
  let baseScale = 1, baseY = 0;
  const END = -20;

  function draw() {
    const p = progress;
    camera.position.set(mx * 0.6, -my * 0.4 + Math.sin(p * Math.PI * 2) * 0.5, 9 + p * (END - 9));
    camera.lookAt(mx * 0.3, 0, camera.position.z - 10);
    nebula.position.copy(camera.position).multiplyScalar(0.9);
    layers.forEach((l) => l.pts.position.set(-mx * l.k, my * l.k * 0.6, 0));

    // Scroll: the cube recedes and its glow cools as you leave the hero.
    const fade = 1 - clamp(p * 4);
    core.scale.setScalar(baseScale * (1 - clamp(p * 3) * 0.35));
    glow.material.opacity = 0.12 + 0.33 * fade;
    key.intensity = 22 + 20 * clamp(p * 4);

    slabs.forEach((s, i) => {
      const on = i === active;
      s.material.emissiveIntensity += ((on ? 0.8 : 0.04) - s.material.emissiveIntensity) * 0.12;
      s.position.y = s.userData.base + (on ? 0.12 : 0);
    });
    glyphs.forEach((g, i) => {
      g.userData.s += ((i === focused ? 1.4 : 1) - g.userData.s) * 0.12;
      g.scale.setScalar(g.userData.s);
    });
    renderer.render(scene, camera);
  }

  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    target = h > 0 ? window.scrollY / h : 0;
    if (reduced) { progress = target; draw(); }
  };
  const onMove = (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  const onResize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    const narrow = camera.aspect < 0.9;
    baseY = narrow ? 1.5 : 0;
    core.position.set(narrow ? 0 : 2.5, baseY, 0); // right side of the hero on desktop
    baseScale = narrow ? 0.7 : 1;
    camera.updateProjectionMatrix();
    draw();
  };

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const s = t * 0.001;
    progress += (target - progress) * 0.06;
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;

    // Slow rotation, gentle float, slight lean toward the pointer.
    spin.rotation.set(0.5 + Math.sin(s * 0.15) * 0.06 + my * 0.22, 0.6 + s * 0.1 + mx * 0.35, 0.1);
    inner.rotation.y = -s * 0.07;
    core.position.y = baseY + Math.sin(s * 0.6) * 0.14;

    key.position.set(3 + mx * 4, 3 - my * 3, 6);
    lv.position.set(Math.cos(s * 0.4) * 3 + mx * 1.5, 2 - my, 2.5);
    lc.position.set(-3 + Math.sin(s * 0.35) * 1.2, -1.5 + Math.cos(s * 0.3), 2);
    lm.position.set(Math.sin(s * 0.3) * 2, -3, 1.5 + Math.cos(s * 0.45));

    glyphs.forEach((g, i) => {
      g.rotation.y = s * 0.3 + i;
      g.position.y = g.userData.baseY + Math.sin(s + i) * 0.15;
    });
    layers.forEach((l) => { l.pts.material.uniforms.uTime.value = s; });
    nebula.rotation.y = s * 0.004 + mx * 0.03;
    draw();
  }

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !lost) raf = requestAnimationFrame(frame);
  };
  const onLost = (e) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); };

  canvas.addEventListener('webglcontextlost', onLost);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  if (!reduced) {
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(frame);
  }
  onResize();
  onScroll();

  return {
    setActive(i) { active = i; if (reduced) draw(); },
    setFocus(i) { focused = i; if (reduced) draw(); },
    dispose() {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('webglcontextlost', onLost);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((o) => {
        o.geometry?.dispose();
        [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); });
      });
      nebulaTex.dispose();
      glowTex.dispose();
      env.dispose();
      renderer.dispose();
    },
  };
}
