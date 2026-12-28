// The bus stop, live. Everything is computed here: no model, texture or picture is loaded.
// The page (index.html) loads this file only when the visitor asks for the scene.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { LEVEL, Q } from './quality.js';
import { G, WATER_Y } from './common.js';
import { makeSky, skyMesh } from './sky.js';
import { Post } from './post.js';
import { shelterGeometry, bakeSurface, bakedMaterial } from './shelter.js';
import { bakeGI, GI_DEPTH } from './gi.js';
import { mosaic } from './mosaic.js';
import { bench, bicycle, poles, hardMaterial } from './props.js';
import { makeGround, pebbles } from './ground.js';
import { makePlants } from './plants.js';
import { shadowMap } from './shadows.js';

// the four cameras of the experiment; ev is how bright each picture was exposed
export const VIEWS = {
  A: { p: [4.5, 1.6, 9.5], t: [-0.2, 1.3, -0.8], fov: 35, ev: 1.06 },
  B: { p: [-9.0, 1.5, 1.8], t: [0.0, 1.4, -0.6], fov: 35, ev: 0.82 },
  C: { p: [1.6, 0.45, 3.6], t: [-0.6, 1.25, -1.5], fov: 45, ev: 1.26 },
  D: { p: [8.5, 2.6, -7.5], t: [0.0, 1.2, 0.0], fov: 35, ev: 1.0 },
};
const NARROW = 46 * Math.PI / 180; // a tall window still has to hold the whole shelter
const V3 = (...a) => new THREE.Vector3(...a);

// canvas: where to draw. onStep(i, n): the i-th of n parts is being made. onLost(): the card gave up later, while the scene was live.
export async function start({ canvas, onStep, onLost }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }), gl = renderer.getContext();
  if (!renderer.extensions.has('EXT_color_buffer_float')) throw Error('no float targets');
  renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = false;
  let lost = false, live = false, bad = ''; const giveUp = () => { lost = true; if (live) { live = false; onLost(); } }; canvas.addEventListener('webglcontextlost', giveUp);
  renderer.debug.onShaderError = (_, program, vs, fs) => { bad = gl.getProgramInfoLog(program) || gl.getShaderInfoLog(vs) || gl.getShaderInfoLog(fs) || 'a shader'; };
  Q.samples = Math.min(Q.samples, gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)?.[0] || 0); // this format may have fewer than MAX_SAMPLES, which is all three.js asks about
  if (gl.getParameter(gl.MAX_3D_TEXTURE_SIZE) < GI_DEPTH || gl.getParameter(gl.MAX_TEXTURE_SIZE) < Math.max(Q.sky, Q.sheet, Q.mosaic, Q.map, Q.sh0, Q.sh1)) throw Error('textures too small'); // WebGL 2 promises only 256 and 2048

  // wait until the card has really finished, so that no browser takes the long work for a hang
  const frame = () => new Promise(r => { const t = setTimeout(r, 120); requestAnimationFrame(() => { clearTimeout(t); r(); }); });
  const rest = async () => { const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); do { await frame(); if (lost) throw Error('context lost'); } while (gl.clientWaitSync(s, 0, 0) === gl.TIMEOUT_EXPIRED); gl.deleteSync(s); healthy(); };
  // a texture the card had no room for, or a target it cannot draw into, throws nothing: the picture just stays black
  const healthy = () => { for (let i = 0, e; i < 9 && (e = gl.getError()); i++) if (e === gl.OUT_OF_MEMORY || e === gl.INVALID_FRAMEBUFFER_OPERATION) bad ||= 'WebGL error ' + e; if (bad && !lost) { const starting = !live; giveUp(); renderer.forceContextLoss(); if (starting) throw Error(bad); } }; // dropping the context frees the memory at once, where the browser lets a page do it

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, 0.08, 1200), made = {}, took = {};
  const hard = hardMaterial(), parts = [
    async () => { await makeSky(renderer, rest); scene.add(made.sky = skyMesh()); },
    () => bakeGI(renderer, rest),
    async () => { for (const g of shelterGeometry()) { scene.add(new THREE.Mesh(g, bakedMaterial(bakeSurface(renderer, g)))); await rest(); } },
    () => { scene.add(mosaic(renderer)); },
    () => { scene.add(bench(renderer), new THREE.Mesh(bicycle(), hard), new THREE.Mesh(poles(), hard)); },
    async () => { made.ground = makeGround(renderer); scene.add(made.ground.mesh); await rest(); scene.add(made.stones = pebbles(made.ground)); },
    () => { made.plants = makePlants(made.ground); scene.add(made.plants.group); },
    async () => {
      const { sky, plants } = made; sky.visible = false;
      plants.forShadow(-14, 13, -13, 9, true); shadowMap(renderer, scene, 0, V3(-13, -.1, -11), V3(12, 3.4, 9), Q.sh0, Q.sh0 / 2); await rest();
      plants.forShadow(-60, 130, -62, 14, false); shadowMap(renderer, scene, 1, V3(-50, 0, -60), V3(120, 6.5, 12), Q.sh1, Q.sh1h); sky.visible = true; await rest();
      // what stands around the inside of the shelter, for reflections there
      const rt = new THREE.WebGLCubeRenderTarget(Q.cube, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = new THREE.CubeCamera(.05, 1200, rt); cc.position.set(.1, 1.15, -.75); cc.updateMatrixWorld();
      G.uPack.value = 0; plants.forShadow(-20, 20, -20, 12, false); cc.update(renderer, scene); G.uPack.value = 1; G.tLocal.value = rt.texture; G.uLocal.value = 1;
    },
  ];
  const T0 = performance.now(); for (let i = 0; i < parts.length; i++) { onStep(i, parts.length); await frame(); const t = performance.now(); await parts[i](); await rest(); took[i] = Math.round(performance.now() - t); }
  const { ground, stones, plants } = made;

  // two sizes of the picture: a sharp one for a still camera, a small one while it moves
  let still, move, mir, moveCap = Q.move, W = 0, H = 0; const unproven = new Set(); // sizes the card has not drawn into yet: three.js makes a target at its first use
  function fit(force) {
    const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(innerWidth * r), h = Math.round(innerHeight * r); if (!w || !h || (!force && w === W && h === H)) return;
    W = w; H = h; renderer.setSize(W, H, false); for (const x of [still, move, mir]) x?.dispose();
    const n = W * H, s = Math.min(1.15, Math.sqrt(Q.still / n)), k = Math.min(1, Math.sqrt(moveCap / n)), mw = Math.round(W * s * Q.mirror), mh = Math.round(H * s * Q.mirror);
    unproven.clear(); still = new Post(renderer, W, H, s, Q.samples); move = new Post(renderer, Math.round(W * k), Math.round(H * k), 1, Q.samples);
    mir = new THREE.WebGLRenderTarget(mw, mh, { type: THREE.HalfFloatType, samples: Q.samples, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); ground.U.tRefl.value = mir.texture; ground.U.uReflOn.value = 1; unproven.add(still).add(move);
    camera.aspect = W / H; lens();
  }

  // mirror image in the plane of the puddle
  const mcam = new THREE.PerspectiveCamera(), MB = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  function mirror() {
    const d = V3(); camera.getWorldDirection(d); mcam.position.set(camera.position.x, 2 * WATER_Y - camera.position.y, camera.position.z); mcam.up.set(0, 1, 0); mcam.lookAt(mcam.position.x + d.x, mcam.position.y - d.y, mcam.position.z + d.z); mcam.updateMatrixWorld(); mcam.projectionMatrix.copy(camera.projectionMatrix);
    ground.U.mRefl.value.copy(MB).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
    const pl = new THREE.Plane(V3(0, 1, 0), -WATER_Y - .002).applyMatrix4(mcam.matrixWorldInverse), c = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = mcam.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(c.x) + e[8]) / e[0], (Math.sign(c.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); c.multiplyScalar(2 / c.dot(q)); e[2] = c.x; e[6] = c.y; e[10] = c.z + 1; e[14] = c.w; mcam.projectionMatrixInverse.copy(mcam.projectionMatrix).invert();
    const hide = [ground.mesh, stones, ...plants.group.children.filter(o => /^(sq|sp|t\d|w2|g1)/.test(o.name) && o.visible)]; for (const o of hide) o.visible = false; renderer.setRenderTarget(mir); renderer.clear(); renderer.render(scene, mcam); for (const o of hide) o.visible = true;
  }

  // the camera walks round the shelter: never into it, into the ground or into the sunflowers
  const controls = new OrbitControls(camera, quietWheel(canvas)); Object.assign(controls, { enablePan: false, enableDamping: true, dampingFactor: .12, rotateSpeed: .4, minDistance: 4.2, maxDistance: 13, minPolarAngle: 66 * Math.PI / 180, maxPolarAngle: 99 * Math.PI / 180 });
  let base = 35, seenAt = V3(1e9), seenTo = V3();
  function lens() { camera.fov = Math.max(base, Math.min(62, 2 * Math.atan(Math.tan(NARROW / 2) / camera.aspect) * 180 / Math.PI)); camera.updateProjectionMatrix(); seenAt.set(1e9, 0, 0); }
  function place() {
    const p = camera.position, S = THREE.MathUtils.smoothstep, t = controls.target, out = p.clone().sub(t).normalize();
    for (let i = 0; i < 30 && p.x > -3.2 && p.x < 3.35 && p.z > -2.85 && p.z < .95 && p.y < 3.4; i++) p.addScaledVector(out, .1);
    p.y = Math.max(p.y, .42 + 2.08 * S(-p.z, 2.6, 4.4) + .55 * S(p.z, 6, 8.5)); camera.lookAt(t); camera.updateMatrixWorld();
    let s = 0, w = 0; for (const v of Object.values(VIEWS)) { const k = 1 / (p.distanceToSquared(V3(...v.p)) + .05); s += k * v.ev; w += k; } const ev = 1.12 * s / w; still.mOut.uniforms.toneMappingExposure.value = move.mOut.uniforms.toneMappingExposure.value = ev;
    const d = camera.getWorldDirection(V3()); if (seenAt.distanceTo(p) > .3 || seenTo.distanceTo(d) > .03) { seenAt.copy(p); seenTo.copy(d); plants.forView(camera); }
  }
  function draw(post) { renderer.info.reset(); mirror(); renderer.setRenderTarget(post.main); renderer.clear(); renderer.render(scene, camera); post.run(camera); if (unproven.delete(post)) healthy(); }

  // draw only when something changed; the loop sleeps the rest of the time
  let raf = 0, changed = 0, last = 0, slow = [], jumped = false; const drawnAt = V3();
  const kick = () => { if (!raf && !lost) { last = 0; raf = requestAnimationFrame(loop); } };
  function loop(t) {
    raf = -1; if (lost) return; fit(); controls.update(); place(); // whether it moved is measured here: at its nearest and farthest OrbitControls reports a change on every frame, from rounding
    if (camera.position.distanceToSquared(drawnAt) > 1e-8) { drawnAt.copy(camera.position); changed = jumped ? -1e9 : t; } jumped = false;
    if (t - changed < 160) { draw(move); if (last) pace(t - last); last = t; raf = requestAnimationFrame(loop); } else { draw(still); last = raf = 0; }
  }
  // too slow in the hand? a smaller picture while it moves
  function pace(ms) { slow.push(ms); if (slow.length < 14) return; const m = slow.sort((a, b) => a - b)[7]; slow = []; if (m > 42 && moveCap > 1.6e5) { moveCap *= .6; fit(true); } }
  controls.addEventListener('change', kick);
  addEventListener('resize', kick); new ResizeObserver(kick).observe(canvas.parentElement);

  function view(name) { const v = VIEWS[name]; base = v.fov; controls.enableDamping = false; controls.update(); camera.position.set(...v.p); controls.target.set(...v.t); controls.update(); controls.enableDamping = true; if (W) lens(); jumped = true; kick(); }
  function turn(dx, dy, zoom = 1) { const o = camera.position.clone().sub(controls.target), s = new THREE.Spherical().setFromVector3(o); s.theta += dx; s.phi = THREE.MathUtils.clamp(s.phi + dy, controls.minPolarAngle, controls.maxPolarAngle); s.radius = THREE.MathUtils.clamp(s.radius * zoom, controls.minDistance, controls.maxDistance); camera.position.copy(controls.target).add(o.setFromSpherical(s)); kick(); }

  view('A'); fit(true); place(); draw(still); await rest(); live = true; took.all = Math.round(performance.now() - T0);
  // for the tests in tools/
  const px = new Uint8Array(4), sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const measure = (post, n = 8) => { sync(); const t = performance.now(); for (let i = 0; i < n; i++) draw(post); sync(); return +((performance.now() - t) / n).toFixed(1); };
  const probe = () => { fit(); controls.update(); place(); draw(still); const seen = { level: LEVEL, at: camera.position.toArray().map(x => +x.toFixed(2)), triangles: renderer.info.render.triangles, still: measure(still), move: measure(move), size: [W, H], inner: [still.main.width, still.main.height], moving: [move.main.width, move.main.height], fill: (() => { const t = performance.now(); for (let i = 0; i < 5; i++) plants.forView(camera); return +((performance.now() - t) / 5).toFixed(1); })() }; draw(still); return seen; };
  const kinds = () => { const o = {}; for (const c of plants.group.children) if (c.visible) { const k = c.name.replace(/\d$/, ''); o[k] = (o[k] || 0) + Math.round(c.count * c.geometry.index.count / 3000); } o.ground = Math.round(ground.tris / 1000); o.stones = Math.round(stones.children.reduce((s, c) => s + c.count * (c.geometry.index?.count || c.geometry.attributes.position.count) / 3000, 0)); return o; };
  return { view, turn, took, probe, kinds, level: LEVEL, camera, isStill: () => !raf };
}

// a plain wheel belongs to the page around the scene; a pinch or ctrl + wheel comes closer
function quietWheel(el) { el.addEventListener('wheel', e => { if (!e.ctrlKey) e.stopImmediatePropagation(); }, { capture: true }); return el; }

window.BUS = { start };
