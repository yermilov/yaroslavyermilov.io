// Small things every part of the picture uses: a triangle collector with colours, canvases, shared uniforms.
import * as T from 'three';
export const U = { time: { value: 0 }, night: { value: 0 }, leaf: { value: 1 }, sun: { value: new T.Vector3(-.62, .44, .5).normalize() }, haze: { value: new T.Color('#e0c2a0') }, zenith: { value: new T.Color(.19, .40, .78) } };
export const col = c => c instanceof T.Color ? c : new T.Color(c);
export const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: false })]; };
export const texture = (c, srgb = true, aniso = 8) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; return t; };
export const NOISE = `float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n2(p)*.5+n2(p*2.03+7.1)*.27+n2(p*4.1+3.7)*.15+n2(p*8.2+1.3)*.08;}`;

export class Shape {
  constructor() { this.p = []; this.n = []; this.c = []; this.e = null; }
  v(p, n, c, e) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c.r, c.g, c.b); if (e) (this.e ||= []).push(...e); }
  tri(a, b, d, c, e) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l; c = col(c); this.v(a, n, c, e?.[0] || e); this.v(b, n, c, e?.[1] || e); this.v(d, n, c, e?.[2] || e); return this; }
  quad(a, b, d, f, c) { return this.tri(a, b, d, c).tri(a, d, f, c); }
  /** A box by its middle; top: how much narrower and shorter the upper side is. */
  box(w, h, l, x, y, z, c, { top = [1, 1], turn = 0, tilt = 0 } = {}) {
    const X = w / 2, Y = h / 2, Z = l / 2, q = [[-X, -Y, -Z], [X, -Y, -Z], [X, -Y, Z], [-X, -Y, Z], [-X * top[0], Y, -Z * top[1]], [X * top[0], Y, -Z * top[1]], [X * top[0], Y, Z * top[1]], [-X * top[0], Y, Z * top[1]]].map(([a, b, d]) => { const b2 = b * Math.cos(tilt) - d * Math.sin(tilt), d2 = b * Math.sin(tilt) + d * Math.cos(tilt); return [x + a * Math.cos(turn) + d2 * Math.sin(turn), y + b2, z - a * Math.sin(turn) + d2 * Math.cos(turn)]; });
    for (const [a, b, d, f] of [[4, 7, 6, 5], [0, 1, 2, 3], [0, 4, 5, 1], [2, 6, 7, 3], [1, 5, 6, 2], [3, 7, 4, 0]]) this.quad(q[a], q[b], q[d], q[f], c); return this;
  }
  /** A turned body: profile [[radius, height], ...] from the bottom up, `n` sides, smooth or faceted. */
  lathe(profile, n, x, y, z, c, { smooth = true, turn = 0, sx = 1, sz = 1 } = {}) {
    c = col(c); for (let i = 0; i + 1 < profile.length; i++) for (let k = 0; k < n; k++) {
      const [r0, h0] = profile[i], [r1, h1] = profile[i + 1], a = turn + k / n * 2 * Math.PI, b = turn + (k + 1) / n * 2 * Math.PI, at = (r, h, t) => [x + Math.sin(t) * r * sx, y + h, z + Math.cos(t) * r * sz], P = [at(r0, h0, a), at(r0, h0, b), at(r1, h1, b), at(r1, h1, a)];
      if (!smooth) { this.quad(P[0], P[1], P[2], P[3], c); continue; }
      const dh = h1 - h0, dr = r0 - r1, l = Math.hypot(dh, dr) || 1, N = t => [Math.sin(t) * dh / l, dr / l, Math.cos(t) * dh / l]; const [A, B] = [N(a), N(b)];
      for (const [q, m] of [[P[0], A], [P[1], B], [P[2], B], [P[0], A], [P[2], B], [P[3], A]]) this.v(q, m, c);
    } return this;
  }
  /** Copy of another shape, turned and moved. */
  add(s, x = 0, y = 0, z = 0, turn = 0, k = 1) { const C = Math.cos(turn), S = Math.sin(turn); for (let i = 0; i < s.p.length; i += 3) { const [a, b, d] = [s.p[i] * k, s.p[i + 1] * k, s.p[i + 2] * k], [n, m, o] = [s.n[i], s.n[i + 1], s.n[i + 2]]; this.p.push(x + a * C + d * S, y + b, z - a * S + d * C); this.n.push(n * C + o * S, m, -n * S + o * C); this.c.push(s.c[i], s.c[i + 1], s.c[i + 2]); } return this; }
  geometry() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); return g; }
  mesh(m, shadow = true) { const k = new T.Mesh(this.geometry(), m); k.castShadow = shadow; k.receiveShadow = true; return k; }
}
export const plain = (o = {}) => new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, ...o });
/** Free what a removed part of the scene held on the graphics card. */
export const dispose = g => g.traverse(o => { o.geometry?.dispose(); if (o.userData.own) { o.material.map?.dispose(); o.material.userData.kind?.dispose(); o.material.dispose(); } o.isInstancedMesh && o.dispose(); });
