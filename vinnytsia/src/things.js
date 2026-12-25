// Street furniture: kerbs, lamps, fences, benches, stops, signals; tram rails and wires.
import * as T from 'three';
import { B, along, deck, floor, ht, project, roadAt, squares } from './world.js';
import { Shape, U, canvas, col, plain, texture } from './kit.js';

let M; const mats = () => M ||= { steel: plain({ roughness: .55, metalness: .35 }), stone: plain({ roughness: .92, side: T.DoubleSide }), glow: new T.MeshBasicMaterial({ color: '#fff3da', toneMapped: false }), pool: pool(), wire: new T.LineBasicMaterial({ color: '#3a3f44', transparent: true, opacity: .75 }), rail: new T.MeshStandardMaterial({ color: '#8c8780', roughness: .34, metalness: .85 }) };
const pool = () => { const [c, g] = canvas(128), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,196,120,1)'); r.addColorStop(.35, 'rgba(255,176,92,.42)'); r.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new T.MeshBasicMaterial({ map: texture(c), transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }); };
export const lightStreets = k => { const m = mats(); m.pool.opacity = .95 * k; m.glow.color.setRGB(1, .93 - .12 * k, .84 - .3 * k).multiplyScalar(1 + k * 2.2); };

let lampG; const lamp = () => { if (lampG) return lampG; const s = new Shape(), h = new Shape(), c = '#565d5f'; s.lathe([[.17, -.3], [.17, .5], [.1, .62], [.075, 7.2], [.05, 7.6]], 8, 0, 0, 0, c); let p = [7.5, 0]; for (let i = 1; i <= 6; i++) { const t = i / 6 * 1.45, q = [7.5 + Math.sin(t) * .75, (1 - Math.cos(t)) * 1.5]; s.box(.07, .07, Math.hypot(q[0] - p[0], q[1] - p[1]) + .04, 0, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, c, { tilt: -Math.atan2(q[0] - p[0], q[1] - p[1]) }); p = q; } s.box(.26, .09, .74, 0, 8.24, 1.62, c); h.box(.2, .03, .6, 0, 8.18, 1.62, '#ffffff'); return lampG = [s.geometry(), h.geometry()]; };
const many = (g, m, l, f, shadow = true) => { const k = new T.InstancedMesh(g, m, l.length), o = new T.Object3D(); l.forEach((v, i) => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); f(o, v, i); o.updateMatrix(); k.setMatrixAt(i, o.matrix); }); k.castShadow = shadow; k.receiveShadow = shadow; k.computeBoundingSphere(); return k; };
const signC = () => { const [c, g] = canvas(128); g.fillStyle = '#1f5fae'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#fff'; g.fillRect(18, 18, 92, 92); g.fillStyle = '#1f2a36'; g.font = '700 74px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Т', 64, 68); return texture(c); };

const mury = p => p[0] > 40 && p[0] < 120 && p[1] > -75 && p[1] < 5;   // the monastery wall stands far taller than the map says
export function* thingsOf(s) {
  const g = new T.Group(), m = mats(), S = new Shape(), K = new Shape(), kerb = '#bdb6aa', near = [];
  for (const a of s.kerb) for (let i = 0; i + 3 < a.length; i += 2) { const [x, z, X, Z] = [a[i], a[i + 1], a[i + 2], a[i + 3]], l = Math.hypot(X - x, Z - z), n = Math.ceil(l / 4); if (l < .1) continue; const nx = -(Z - z) / l * .1, nz = (X - x) / l * .1; for (let j = 0; j < n; j++) { const t = j / n, u = (j + 1) / n, A = [x + (X - x) * t, z + (Z - z) * t], Q = [x + (X - x) * u, z + (Z - z) * u], y = ht(...A), Y = ht(...Q), h = .13; K.quad([A[0] - nx, y + h, A[1] - nz], [Q[0] - nx, Y + h, Q[1] - nz], [Q[0] + nx, Y + h, Q[1] + nz], [A[0] + nx, y + h, A[1] + nz], kerb); for (const e of [-1, 1]) K.quad([A[0] + nx * e, y - .1, A[1] + nz * e], [Q[0] + nx * e, Y - .1, Q[1] + nz * e], [Q[0] + nx * e, Y + h, Q[1] + nz * e], [A[0] + nx * e, y + h, A[1] + nz * e], '#9f988c'); } }
  yield;
  for (const [kind, h, a] of s.fence) for (let i = 0; i + 3 < a.length; i += 2) {
    const [x, z, X, Z] = [a[i], a[i + 1], a[i + 2], a[i + 3]], l = Math.hypot(X - x, Z - z), n = Math.max(1, Math.round(l / 2.5)), t = Math.atan2(X - x, Z - z), old = kind === 1 && mury([x, z]); if (l < .1) continue;
    for (let j = 0; j < n; j++) { const u = (j + .5) / n, cx = x + (X - x) * u, cz = z + (Z - z) * u, y = ht(cx, cz), d = l / n;
      if (old) { K.box(1.1, 6.4, d + .06, cx, y + 1.9, cz, (j * 7 + i) % 3 ? '#b98a5c' : '#ad7b50', { turn: t }).box(1.5, .22, d + .06, cx, y + 5.2, cz, '#7c6a58', { turn: t }); if (j % 4 === 2) for (const e of [-1, 1]) K.box(2.6, 5, 1.2, cx + Math.cos(t) * e * .9, y + 1.4, cz - Math.sin(t) * e * .9, '#a87a50', { turn: t, top: [.35, .85] }); }
      else if (kind === 1) K.box(.28, h + .5, d + .05, cx, y + h / 2 - .25, cz, '#a99c88', { turn: t }).box(.4, .1, d + .05, cx, y + h, cz, '#8b8174', { turn: t });
      else if (kind === 2) K.box(.8, h + .3, d + .1, cx, y + h / 2 - .15, cz, '#56703a', { turn: t, top: [.85, 1] });
      else { S.box(.07, h, .07, x + (X - x) * j / n, ht(x + (X - x) * j / n, z + (Z - z) * j / n) + h / 2, z + (Z - z) * j / n, '#4d5458'); for (const e of [.25, h - .1]) S.box(.04, .05, d, cx, y + e, cz, '#4d5458', { turn: t }); for (let e = 0; e < 8; e++) { const v = (j + (e + .5) / 8) / n; S.box(.025, h - .3, .025, x + (X - x) * v, y + h / 2, z + (Z - z) * v, '#4d5458'); } } }
  }
  yield;
  const sg = []; for (const p of s.prop) { const [kind, x, z, a] = p, y = floor(x, z, 99), at = (o, f) => [x + Math.cos(a) * o + Math.sin(a) * f, z - Math.sin(a) * o + Math.cos(a) * f];
    if (kind === 'bench') { for (const o of [-.7, .7]) { const [X, Z] = at(o, 0); S.box(.07, .45, .5, X, y + .2, Z, '#3c4144', { turn: a }); } for (const f of [-.16, 0, .16]) { const [X, Z] = at(0, f); K.box(1.8, .05, .13, X, y + .46, Z, '#a36f42', { turn: a }); } for (const h of [.65, .82]) { const [X, Z] = at(0, -.26); K.box(1.8, .12, .04, X, y + h, Z, '#a36f42', { turn: a }); } }
    if (kind === 'light') { S.box(.12, 3.3, .12, x, y + 1.6, z, '#4b5154'); S.box(.32, .95, .26, x, y + 2.9, z, '#1f2325', { turn: a }); for (const [i, c] of ['#d8372a', '#5a4a1a', '#1d3d2a'].entries()) { const [X, Z] = at(0, .15); S.box(.2, .2, .04, X, y + 3.2 - i * .29, Z, c, { turn: a }); } }
    if (kind === 'bus') { for (const o of [-1.7, 1.7]) for (const f of [-.6, .6]) { const [X, Z] = at(o, f); S.box(.08, 2.4, .08, X, y + 1.2, Z, '#3f464a'); } S.box(3.9, .1, 1.7, x, y + 2.42, z, '#46606e', { turn: a }); const [X, Z] = at(0, -.62); near.push([X, y + 1.25, Z, a, 3.4, 2]); K.box(2.6, .07, .4, ...(([u, v]) => [u, y + .5, v])(at(0, -.35)), '#a36f42', { turn: a }); sg.push([...at(2.2, .5), y, a]); S.box(.06, 2.9, .06, at(2.2, .5)[0], y + 1.45, at(2.2, .5)[1], '#5b6266'); } }
  if (S.p.length) g.add(S.mesh(m.steel)); if (K.p.length) g.add(K.mesh(m.stone)); yield;
  if (near.length) g.add(many(new T.PlaneGeometry(1, 1), M.pane ||= new T.MeshStandardMaterial({ color: '#a9c3cc', transparent: true, opacity: .35, roughness: .08, metalness: .3, side: T.DoubleSide, depthWrite: false }), near, (o, v) => { o.position.set(v[0], v[1], v[2]); o.rotation.y = v[3]; o.scale.set(v[4], v[5], 1); }, false));
  if (sg.length) g.add(many(new T.PlaneGeometry(.62, .62), M.sign ||= new T.MeshStandardMaterial({ map: signC(), side: T.DoubleSide, roughness: .5 }), sg, (o, v) => { o.position.set(v[0], v[2] + 2.75, v[1]); o.rotation.y = v[3]; }));
  if (s.lamps.length) { const [a, b] = lamp(), f = (o, v) => { o.position.set(v[0], ht(v[0], v[1]), v[1]); o.rotation.y = v[2]; }; g.add(many(a, m.steel, s.lamps, f), many(b, m.glow, s.lamps, f, false)); const q = many(M.disc ||= new T.PlaneGeometry(21, 21).rotateX(-Math.PI / 2), m.pool, s.lamps, (o, v) => { const X = v[0] + Math.sin(v[2]) * 2, Z = v[1] + Math.cos(v[2]) * 2, e = 4, dx = (ht(X + e, Z) - ht(X - e, Z)) / (2 * e), dz = (ht(X, Z + e) - ht(X, Z - e)) / (2 * e); o.position.set(X, ht(X, Z) + .1, Z); o.rotation.set(Math.atan(-dz) * -1, 0, Math.atan(dx)); }, false); q.renderOrder = 2; q.name = 'pool'; g.add(q); }
  return g;
}
export const rails = () => {
  const g = new T.Group(), m = mats(), p = [], w = []; for (const l of B.rail) {
    const n = Math.ceil(l.len / 2.5), at = (s, o, h) => { const q = along(l, s), x = q.x - Math.cos(q.a) * o, z = q.z + Math.sin(q.a) * o; return [x, floor(q.x, q.z, q.y + 1) + h, z]; };
    for (let i = 0; i < n; i++) for (const o of [-.5, .5]) { const a = l.len * i / n, b = l.len * (i + 1) / n, A = at(a, o - .03, .035), C = at(a, o + .03, .035), D = at(b, o + .03, .035), E = at(b, o - .03, .035); p.push(...A, ...C, ...D, ...A, ...D, ...E); }
    for (let i = 0; i < n; i += 4) w.push(...at(l.len * i / n, 0, 5.75), ...at(l.len * Math.min(n, i + 4) / n, 0, 5.75));
  }
  for (const s of squares.values()) for (const v of s.lamps) { let best = null; for (const l of B.rail) { const q = project(l, v[0], v[1]); if (q.d < 13 && (!best || q.d > best.d)) best = { ...q, l }; } if (best) { const q = along(best.l, best.s), y = ht(v[0], v[1]) + 6.7, Y = floor(q.x, q.z, q.y + 1) + 5.95; w.push(v[0], y, v[1], q.x, Y, q.z); } }
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.computeVertexNormals(); const r = new T.Mesh(G, m.rail); m.rail.side = T.DoubleSide; r.receiveShadow = true; const L = new T.BufferGeometry(); L.setAttribute('position', new T.Float32BufferAttribute(w, 3)); g.add(r, new T.LineSegments(L, m.wire)); return g;
};
