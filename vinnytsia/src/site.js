// What the drawn landmarks share: walls that are lit from below at night, windows, crosses, a flag. Local frame of a site: +z looks to the street, y from the ground.
import * as T from 'three';
import { Shape, U, canvas, plain, share, texture } from './kit.js';

export const lit = (m, k, warm = 'vec3(1.,.72,.42)', tier = 9, fall = .32) => { m.onBeforeCompile = s => { share(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vY;varying vec3 vNn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y;vNn=normal;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY;varying vec3 vNn;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uN*${k.toFixed(2)}*${warm}*(.35+.9*exp(-mod(vY,${tier.toFixed(1)})*${fall.toFixed(2)}))*(1.-.7*abs(vNn.y));`); }; m.customProgramCacheKey = () => 'lit' + k + warm + tier + fall; return m; };
export const glassM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .12, metalness: .55, emissive: '#ffb765', emissiveIntensity: 0 }), goldM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .24, metalness: .92 });
export const wallM = lit(plain({ roughness: .86, side: T.DoubleSide }), .55), stoneM = lit(plain({ roughness: .9, side: T.DoubleSide }), .8, 'vec3(1.,.56,.2)');
/** What else brightens at night: called with 0 by day to 1. */
export const lights = [];
export const lightMarks = k => { glassM.emissiveIntensity = k * .8; for (const f of lights) f(k); };

export class Site { // three materials, one place
  constructor(m = wallM) { this.w = new Shape(); this.g = new Shape(); this.o = new Shape(); this.m = m; }
  /** A window or door on a wall that looks along +z (turn: other walls), with a frame that stands proud. */
  win(x, y, z, w, h, { turn = 0, frame = '#efe9dc', arch = false, glass = '#39434c', f = .16, deep = .12 } = {}) {
    const a = new Shape(), q = new Shape(); a.box(w + f * 2, f, deep * 2, 0, h + f / 2 - (arch ? w * .08 : 0), 0, frame).box(f, h, deep * 2, -w / 2 - f / 2, h / 2, 0, frame).box(f, h, deep * 2, w / 2 + f / 2, h / 2, 0, frame).box(w + f * 3, f * .8, deep * 3, 0, -f * .4, 0, frame).box(.07, h, .08, 0, h / 2, .02, frame).box(w, .07, .08, 0, h * .66, .02, frame);
    if (arch) for (let i = 0; i < 8; i++) { const t = i / 8 * Math.PI, u = (i + 1) / 8 * Math.PI, R = w / 2 + f, r = w / 2, P = (k, s) => [Math.cos(s) * k, h + Math.sin(s) * k * .9, deep]; a.quad(P(R, t), P(R, u), P(r, u), P(r, t), frame); const flat = s => [...P(r, s).slice(0, 2), .01]; q.tri([0, h, .01], flat(t), flat(u), glass); }
    q.box(w, h, .04, 0, h / 2, 0, glass); const X = x, Z = z; this.w.add(a, X, y, Z, turn); this.g.add(q, X, y, Z, turn); return this;
  }
  cross(x, y, z, k = 1) { this.o.box(.12 * k, 1.7 * k, .12 * k, x, y + .85 * k, z, '#f2c860').box(.8 * k, .12 * k, .12 * k, x, y + 1.15 * k, z, '#f2c860').lathe([[0, 0], [.2 * k, .1 * k], [.2 * k, .3 * k], [0, .4 * k]], 8, x, y - .15, z, '#f2c860'); return this; }
  put(x, y, z, a) { const g = new T.Group(); g.add(this.w.mesh(this.m)); if (this.g.p.length) g.add(this.g.mesh(glassM, false)); if (this.o.p.length) g.add(this.o.mesh(goldM)); g.position.set(x, y, z); g.rotation.y = a; return g; }
}
export const mid = m => { const r = m.rr; return [(r[0] + r[4]) / 2, (r[1] + r[5]) / 2]; };
/** Turned so that local +z looks from the middle of the rectangle to the middle of its side k. */
export const facing = (m, k) => { const r = m.rr, [x, z] = mid(m), X = (r[k * 2] + r[(k * 2 + 2) % 8]) / 2, Z = (r[k * 2 + 1] + r[(k * 2 + 3) % 8]) / 2; const side = (i) => Math.hypot(r[i * 2] - r[(i * 2 + 2) % 8], r[i * 2 + 1] - r[(i * 2 + 3) % 8]); return { x, z, a: Math.atan2(X - x, Z - z), w: side(k), l: side((k + 1) % 4) }; };

/** The blue and yellow flag, waving. */
export function flag(x, y, z, turn, k = 1) {
  const [fc, fg] = canvas(64, 32); fg.fillStyle = '#2a62b8'; fg.fillRect(0, 0, 64, 16); fg.fillStyle = '#f5cf3a'; fg.fillRect(0, 16, 64, 16); const flag = new T.Mesh(new T.PlaneGeometry(2.4, 1.4, 12, 1).translate(1.2, 0, 0), new T.MeshStandardMaterial({ map: texture(fc), side: T.DoubleSide })); flag.material.onBeforeCompile = s => { share(s); s.uniforms.uT = U.time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z+=sin(position.x*3.-uT*6.)*.16*position.x;'); }; flag.position.set(x, y, z); flag.rotation.y = turn; flag.scale.setScalar(k); flag.castShadow = true; return flag;
}
/** A square bar from one point to another. */
export function beam(S, p, q, w, h, c) {
  const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], unit = (v, k) => { const l = Math.hypot(...v) || 1; return v.map(e => e / l * k); }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], n = unit(Math.hypot(d[0], d[2]) < 1e-3 ? [1, 0, 0] : [-d[2], 0, d[0]], w / 2), m = unit(x(n, d), h / 2), at = (o, i, j) => [0, 1, 2].map(k => o[k] + n[k] * i + m[k] * j), C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  C.forEach(([i, j], k) => { const [I, J] = C[(k + 1) % 4]; S.quad(at(p, i, j), at(q, i, j), at(q, I, J), at(p, I, J), c); }); S.quad(...C.map(([i, j]) => at(p, i, j)), c).quad(...C.map(([i, j]) => at(q, i, j)), c); return S;
}
