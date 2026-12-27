// 3D story: five views, one scroll value p from 0 to 4.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './meshopt.js';
import model from './model.js';

const ORDER = ['55706','55705','55695','55694','55686','57140','57142','57143','57141','55687','55693','55692','55704','55703'];
const SEAT = {55695:[-.682,-.119,-1.397],55694:[-.557,-.347,-1.013],55686:[-.333,-.421,-.670],57140:[-.189,-.479,-.375],57142:[-.070,-.542,-.129],57143:[.066,-.518,.127],57141:[.188,-.474,.378],55687:[.327,-.419,.663],55693:[.528,-.335,1.005],55692:[.672,-.121,1.393]};
const HOME = {55706:[-4.356,6.949],55705:[-3.698,5.089],55695:[-3.227,3.613],55694:[-2.729,2.475],55686:[-2.178,1.428],57140:[-1.356,.734],57142:[-.460,.636],57143:[.457,.611],57141:[1.367,.735],55687:[2.167,1.401],55693:[2.743,2.438],55692:[3.235,3.597],55704:[3.686,5.057],55703:[4.343,6.929]};
// how each front tooth stands before the braces: dx, dy, dz, turn, tilt
const CROOKED = {55695:[.04,.04,0,.12,.05],55694:[-.05,-.08,0,-.20,-.09],55686:[.08,.05,.05,.24,.14],57140:[-.05,-.15,-.02,-.26,-.17],57142:[.05,.04,.10,.22,.13],57143:[-.05,-.12,-.03,-.20,.17],57141:[.07,.05,.06,.26,-.15],55687:[-.07,-.12,.02,-.24,-.14],55693:[.05,.05,0,.18,.09],55692:[-.04,-.03,0,-.12,-.05]};
const Z = .72; // height of the wire

const v = (x, y, z) => new THREE.Vector3(x, z, -y); // Blender axes to three.js axes
const clamp = x => Math.min(1, Math.max(0, x));
const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (6 * t - 15) + 10); };
const mix = (a, b, t) => a + (b - a) * t;

// camera for each view: position, target, lens
const WIDE = [[[0,-17,4.2],[-1.32,0,1.42],65],[[0,-14,3.2],[1.72,0,1.5],74],[[0,-14,3],[-1.6,0,1.72],70],[[-3.6,-12,3.2],[1.25,1.5,1.12],64],[[0,-13,8.2],[0,2.7,.95],52]];
const TALL = [[[0,-17,4],[.06,0,1.9],68],[[0,-14,3.2],[0,0,2.0],66],[[0,-14,3],[0,0,2.25],60],[[-2.4,-13,4],[-.2,1.5,2.0],50],[[0,-12.5,10.5],[0,3.1,2.0],33]];
// object places in each view: [x, y]
const PLACE = {
  molar:   { w: [[1.62,-.5],[0,0],[-9,0]],   t: [[1.0,-.6],[0,0],[-7,0]] },
  implant: { w: [[.15,1.35],[9,2],[0,0],[-9,2]], t: [[-.12,1.4],[6,2],[0,0],[-7,2]] },
  incisor: { w: [[-1.25,.1],[-9,1]],         t: [[-.92,0],[-6,1]] },
};

function studio(renderer) {
  const s = new THREE.Scene();
  const add = (w, h, x, y, z, k, c = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  const room = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p;void main(){float h=p.y;vec3 c=mix(vec3(.36,.36,.355),vec3(.66,.66,.665),smoothstep(-.1,.7,h));c=mix(c,vec3(.33,.33,.335),smoothstep(.0,-.10,h)*smoothstep(-.35,-.10,h));c=mix(c,vec3(.64,.63,.615),smoothstep(-.25,-.6,h));gl_FragColor=vec4(c,1.);}'
  }));
  s.add(room);
  add(9, 9, -12, 16, 13, 11); add(2, 13, -15, 4, 5, 9); add(6, 9, 15, 8, 12, 1.5); add(2.2, 12, 9, 8, -13, 4);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, .02).texture; g.dispose(); return t;
}

export async function start(canvas, getProgress, onReady) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  const scene = new THREE.Scene(); scene.environment = studio(renderer);
  const cam = new THREE.PerspectiveCamera(30, 1, 1, 80);

  const key = new THREE.DirectionalLight(0xfffaf4, 2.1); key.position.copy(v(-6, -6.5, 8)); key.target.position.copy(v(0, 1.8, 0));
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 16; key.shadow.blurSamples = 25; key.shadow.bias = -.0005;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
  scene.add(key, key.target);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(7.4, 64), new THREE.ShadowMaterial({ color: 0x3c3a3a, opacity: .17 }));
  floor.rotation.x = -Math.PI / 2; floor.position.copy(v(0, 1.8, 0)); floor.receiveShadow = true; scene.add(floor);

  const WHITE = new THREE.Color('#f8f6f1'), CORAL = new THREE.Color('#d8452a');
  const glaze = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .24, clearcoat: .7, clearcoatRoughness: .06, vertexColors: true });
  const white = glaze(WHITE.clone()), sick = glaze(CORAL.clone());
  const ti = new THREE.MeshStandardMaterial({ color: 0x5b5f66, metalness: 1, roughness: .38, vertexColors: true });
  const tp = new THREE.MeshStandardMaterial({ color: 0xb4b7bc, metalness: 1, roughness: .16 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xd9dbdf, metalness: 1, roughness: .17 });

  const buf = Uint8Array.from(atob(model), c => c.charCodeAt(0)).buffer;
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(buf, '');
  const part = {};
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o => { if (o.isMesh) part[o.name] = o; });
  // wrap a mesh in a group whose origin is the point it stands on
  const stand = (name, mat, at = [0, 0]) => {
    const m = part[name], g = new THREE.Group(), base = v(at[0], at[1], 0);
    m.matrixWorld.decompose(m.position, m.quaternion, m.scale); m.position.sub(base);
    m.material = mat; m.castShadow = true; g.add(m); return g;
  };
  // soften the baked shading a little
  for (const n in part) { const c = part[n].geometry.attributes.color; if (!c) continue; const a = new Float32Array(c.count * 3); for (let i = 0; i < c.count; i++) { const k = .4 + .6 * Math.pow(c.getX(i), .8); a[i * 3] = k; a[i * 3 + 1] = Math.pow(k, 1.04); a[i * 3 + 2] = Math.pow(k, 1.09); } part[n].geometry.setAttribute('color', new THREE.BufferAttribute(a, 3)); }

  const molar = stand('molar', sick), incisor = stand('incisor', white), implant = new THREE.Group(), crown = stand('crown', white);
  implant.add(stand('fixture', ti), stand('collar', tp), crown); scene.add(molar, incisor, implant);
  incisor.rotation.y = .245;

  const brGeo = part.bracket.geometry, brM = part.bracket;
  brM.matrixWorld.decompose(brM.position, brM.quaternion, brM.scale);
  const bracket = s => { const g = new THREE.Group(), m = new THREE.Mesh(brGeo, steel); m.position.copy(brM.position); m.quaternion.copy(brM.quaternion); m.scale.copy(brM.scale); m.castShadow = true; g.add(m); g.scale.setScalar(s); return g; };
  const tube = (pts, n, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), n, r, 7);

  const b0 = bracket(.92); b0.position.copy(v(0, -.424, .92)); incisor.add(b0);
  incisor.add(new THREE.Mesh(tube([v(-.62, -.41, .935), v(-.36, -.48, .92), v(0, -.5, .92), v(.36, -.48, .92), v(.62, -.41, .905)], 40, .026), steel));

  const arch = new THREE.Group(), teeth = {}, seats = []; scene.add(arch);
  ORDER.forEach((id, i) => {
    const g = stand('a' + id, white, HOME[id]); teeth[id] = g; g.userData.i = i; arch.add(g);
    if (SEAT[id]) { const [x, y, a] = SEAT[id], b = bracket(.6); b.position.copy(v(x, y, Z)); b.rotation.y = a; g.add(b); const e = new THREE.Object3D(); e.position.copy(v(0, -.13, 0)); b.add(e); seats.push([b, e]); }
  });
  const wire = new THREE.Mesh(new THREE.BufferGeometry(), steel); wire.castShadow = true; scene.add(wire);
  const ends = [new THREE.Vector3(), new THREE.Vector3()];

  let tall = false, W = 0, H = 0;
  function size() {
    const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; if (!W || !H) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, W < 760 ? 2 : 1.75)); renderer.setSize(W, H, false);
    tall = W / H < 1; cam.aspect = W / H; last = -9;
  }
  const place = (g, k, q) => { const a = PLACE[k][tall ? 't' : 'w'], i = Math.min(Math.floor(q), a.length - 1), n = Math.min(i + 1, a.length - 1), t = q - Math.floor(q); g.position.copy(v(mix(a[i][0], a[n][0], t), mix(a[i][1], a[n][1], t), 0)); };

  let last = -9, archState = -1;
  const P = new THREE.Vector3(), T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3();
  function draw(p) {
    const i = Math.min(3, Math.floor(p)), q = i + ease(.38, .92, p - i), f = q - i, K = tall ? TALL : WIDE; // q rests on each view
    const a = K[i], b = K[i + 1];
    P.copy(v(...a[0])).lerp(v(...b[0]), f); T.copy(v(...a[1])).lerp(v(...b[1]), f);
    const lens = mix(a[2], b[2], f);
    if (tall) cam.fov = 2 * Math.atan(18 / lens) * 57.2958;
    else { const as = Math.min(cam.aspect, 1.72); cam.fov = 2 * Math.atan(18 / lens / as) * 57.2958; }
    cam.position.copy(P); cam.lookAt(T); cam.updateProjectionMatrix();

    place(molar, 'molar', q); place(implant, 'implant', q); place(incisor, 'incisor', q);
    molar.rotation.y = mix(.10, .32, clamp(q)) + ease(1, 1.38, p) * .35;
    sick.color.lerpColors(CORAL, WHITE, ease(1.02, 1.36, p));
    const gap = ease(1.75, 2.34, p); // crown comes down on the implant
    crown.position.copy(v(0, 0, p < 1.2 ? 2.19 : mix(3.35, 2.19, gap))); crown.rotation.y = p < 1.2 ? 0 : (1 - gap) * .9;
    implant.rotation.y = ease(1.4, 2.35, p) * -.5;
    molar.visible = q < 1.98; incisor.visible = q < .98; implant.visible = q < .98 || (q > 1.02 && q < 2.98);

    arch.visible = p > 2.58; wire.visible = p > 2.96 && p < 3.75;
    if (arch.visible) {
      const straight = ease(3.03, 3.38, p), off = ease(3.5, 3.72, p);
      for (const id in teeth) {
        const g = teeth[id], n = g.userData.i, h = HOME[id], c = CROOKED[id] || [0, 0, 0, 0, 0], u = 1 - straight;
        const d = ease(2.60 + n * .011, 2.82 + n * .011, p), drop = (1 - d) * 9;
        g.position.copy(v(h[0] + c[0] * u, h[1] + c[1] * u, c[2] * u + drop)); g.rotation.set(0, c[3] * u + (1 - d) * .8, c[4] * u);
      }
      const bs = Math.max(.0001, ease(2.90, 2.99, p) * (1 - off)); seats.forEach(([s]) => s.scale.setScalar(.6 * bs));
      if (wire.visible) {
        arch.updateMatrixWorld(true);
        const pts = seats.map(([, e]) => e.getWorldPosition(new THREE.Vector3()));
        const path = []; pts.forEach((a, k) => { path.push(a); const b = pts[k + 1]; if (b) { const m = a.clone().add(b).multiplyScalar(.5), out = m.clone().setY(0).sub(v(0, 4.6, 0)).normalize(); path.push(m.addScaledVector(out, .05 + .07 * (1 - straight))); } });
        ends[0].copy(pts[0]).add(v(-.12, .55, 0)); ends[1].copy(pts[pts.length - 1]).add(v(.12, .55, 0));
        const key2 = straight + bs * 10; if (key2 !== archState) { archState = key2; wire.geometry.dispose(); wire.geometry = tube([ends[0], ...path, ends[1]], 190, .019 * clamp(bs * 1.2)); }
      }
    }
    renderer.render(scene, cam);
  }
  size(); new ResizeObserver(size).observe(canvas);

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = getProgress().p, t0 = performance.now(), first = true;
  function frame(now) {
    requestAnimationFrame(frame);
    const { p, on } = getProgress(), dt = Math.min(.1, (now - t0) / 1000); t0 = now;
    if (!on && !first) { cur = p; return; }
    cur = calm ? Math.round(p) : cur + (p - cur) * (1 - Math.exp(-dt * 7)); if (Math.abs(p - cur) < .0004 && !calm) cur = p;
    if (Math.abs(cur - last) > .00005 && W) { last = cur; draw(cur); }
    if (first) { first = false; onReady(); }
  }
  requestAnimationFrame(frame);
  return { draw: p => { last = -9; cur = p; draw(p); } };
}
