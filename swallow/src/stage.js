// The bus stop as a place to fly in: builds it once, then draws it from wherever the game puts the eye.
// Everything is computed here: no model, texture or picture is loaded.
import * as THREE from 'three';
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

// where the old cameras of the scene stood and how bright each of its pictures was
const SEEN = [[4.5, 1.6, 9.5, 1.06], [-9.0, 1.5, 1.8, .82], [1.6, .45, 3.6, 1.26], [8.5, 2.6, -7.5, 1.0]];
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

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, 1, 0.05, 1200), made = {}, took = {};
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

  // one picture, as large as the card can keep up with
  let post, mir, cap = Q.game, W = 0, H = 0, mirrored = 0, had = false, count = 0, fresh = false; // fresh: the card has not drawn into targets of this size yet
  function fit(force) {
    const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(innerWidth * r), h = Math.round(innerHeight * r); if (!w || !h || (!force && w === W && h === H)) return false;
    W = w; H = h; renderer.setSize(W, H, false); post?.dispose(); mir?.dispose(); const k = Math.min(1, Math.sqrt(cap / (W * H))), a = Math.max(2, Math.round(W * k)), b = Math.max(2, Math.round(H * k)); post = new Post(renderer, a, b, 1, Q.samples);
    mir = new THREE.WebGLRenderTarget(Math.round(a * Q.mirror), Math.round(b * Q.mirror), { type: THREE.HalfFloatType, samples: Math.min(2, Q.samples), generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); ground.U.tRefl.value = mir.texture; ground.U.uReflOn.value = 1; mirrored = 0; fresh = true; camera.aspect = W / H; return true;
  }

  // what the puddle shows; drawn only while it is in sight, and every other time: the picture keeps the place it was seen from
  const mcam = new THREE.PerspectiveCamera(), MB = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), pond = new THREE.Box3(V3(-1.3, -.1, .7), V3(2.5, .0, 2.6)), sight = new THREE.Frustum(), PV = new THREE.Matrix4(), back = new THREE.Matrix4();
  function mirror() {
    const d = V3(); camera.getWorldDirection(d); mcam.position.set(camera.position.x, 2 * WATER_Y - camera.position.y, camera.position.z); mcam.up.set(-camera.up.x, camera.up.y, -camera.up.z); mcam.lookAt(mcam.position.x + d.x, mcam.position.y - d.y, mcam.position.z + d.z); mcam.updateMatrixWorld(); mcam.projectionMatrix.copy(camera.projectionMatrix);
    ground.U.mRefl.value.copy(MB).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
    const pl = new THREE.Plane(V3(0, 1, 0), -WATER_Y - .002).applyMatrix4(mcam.matrixWorldInverse), c = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = mcam.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(c.x) + e[8]) / e[0], (Math.sign(c.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); c.multiplyScalar(2 / c.dot(q)); e[2] = c.x; e[6] = c.y; e[10] = c.z + 1; e[14] = c.w; mcam.projectionMatrixInverse.copy(mcam.projectionMatrix).invert();
    const hide = [ground.mesh, stones, ...plants.group.children.filter(o => /^(sq|sp|t\d|w2|g1)/.test(o.name) && o.visible)]; for (const o of hide) o.visible = false; renderer.setRenderTarget(mir); renderer.clear(); renderer.render(scene, mcam); for (const o of hide) o.visible = true;
  }

  const eye = { at: V3(1e9), to: V3(), ev: 0 };
  /** One picture. cut: the eye has jumped, so nothing is smeared and nothing is remembered. inside: how far the eye has got used to the shade under the roof. */
  function draw({ dt = 1 / 60, cut = false, blur = .5, near = 0, inside = 0 } = {}) {
    if (lost) return; if (fit()) cut = true; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); PV.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); const p = camera.position, d = camera.getWorldDirection(V3());
    if (cut || eye.at.distanceTo(p) > .25 || eye.to.distanceTo(d) > .1) { eye.at.copy(p); eye.to.copy(d); plants.forView(camera); }
    let s = 0, w = 0; for (const [x, y, z, ev] of SEEN) { const k = 1 / ((p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2 + 6); s += k * ev; w += k; } const want = 1.12 * s / w * (1 + 1.1 * inside); eye.ev = cut || !eye.ev ? want : eye.ev + (want - eye.ev) * (1 - Math.exp(-dt * 2.5)); post.mOut.uniforms.toneMappingExposure.value = eye.ev;
    renderer.info.reset(); sight.setFromProjectionMatrix(PV); count++; if (sight.intersectsBox(pond) && (cut || !mirrored || count - mirrored > 1)) { mirror(); mirrored = count; }
    renderer.setRenderTarget(post.main); renderer.clear(); renderer.render(scene, camera); post.run(camera, had && !cut ? back : null, blur, near); back.copy(PV); had = true; if (fresh) { fresh = false; healthy(); }
  }
  // too slow in the hand? a smaller picture. The first moments after a change are not counted.
  let slow = [], wait = 40; function pace(ms) { if (wait > 0) { wait--; return; } slow.push(ms); if (slow.length < 40) return; const m = slow.sort((a, b) => a - b)[20]; slow = []; if (m > 21 && cap > 1.7e5) { cap = Math.max(1.6e5, Math.min(cap, W * H) * (m > 32 ? .5 : .72)); fit(true); wait = 30; } }

  scene.updateMatrixWorld(); fit(true); live = true; took.all = Math.round(performance.now() - T0);
  // for the tests in tools/
  const px = new Uint8Array(4), sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const measure = (n = 8, f = draw) => { sync(); const t = performance.now(); for (let i = 0; i < n; i++) f(); sync(); return +((performance.now() - t) / n).toFixed(1); };
  return { renderer, scene, camera, hard, rip: ground.U.uRip, plants, draw, pace, healthy, rest, took, level: LEVEL, measure, sync, get size() { return [W, H, post.main.width, post.main.height]; }, get triangles() { return renderer.info.render.triangles; } };
}
