// Things with weight: cars, bins, people knocked off their feet. Everything moves on a plane and may turn; bumps, falls and flights are a height of their own.
// A body: { x, z, a, y, vx, vz, w, m, L, W } with w the turn in radians a second, L and W half the length and the width. Its nose looks along (sin a, cos a).
import { clamp, floor, touch, wrap } from './world.js';
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
export const SIZE = { car: [[2.1, .88, 1250], [2.25, .9, 1500], [2.35, .97, 1950], [2.6, 1.02, 2300]], boat: [2.4, .8, 450] };
export const weigh = b => { if (b.kind === 'boat') [b.L, b.W, b.m] = SIZE.boat; else if (b.kind === 'bin') { b.L = b.W = .24; b.m = 28; } else if (b.kind === 'bike') { b.L = .86; b.W = .26; b.m = 86; } else [b.L, b.W, b.m] = SIZE.car[b.type || 0]; b.I = b.m * (b.L * b.L + b.W * b.W) / 3; b.vx ||= 0; b.vz ||= 0; b.w ||= 0; b.dents ||= []; return b; };
export const speedAt = (b, rx, rz) => [b.vx + b.w * rz, b.vz - b.w * rx];

/** Two things meet at (px, pz); n points from b to a. b may be null: a wall. Returns how fast they came together. */
export function strike(a, b, px, pz, nx, nz, { bounce = .18, rub = .35 } = {}) {
  const ax = px - a.x, az = pz - a.z, bx = b ? px - b.x : 0, bz = b ? pz - b.z : 0, [ux, uz] = speedAt(a, ax, az), [qx, qz] = b ? speedAt(b, bx, bz) : [0, 0], rx = ux - qx, rz = uz - qz, vn = rx * nx + rz * nz; if (vn >= 0) return 0;
  const inv = (c, x, z, X, Z) => c ? 1 / c.m + (z * X - x * Z) ** 2 / c.I : 0, k = inv(a, ax, az, nx, nz) + inv(b, bx, bz, nx, nz), j = -(1 + bounce) * vn / k;
  const push = (c, x, z, X, Z, f) => { if (!c) return; c.vx += X * f / c.m; c.vz += Z * f / c.m; c.w += (z * X - x * Z) * f / c.I; };
  push(a, ax, az, nx, nz, j); push(b, bx, bz, nx, nz, -j);
  const tx = -nz, tz = nx, vt = rx * tx + rz * tz, kt = inv(a, ax, az, tx, tz) + inv(b, bx, bz, tx, tz), f = clamp(-vt / kt, -rub * j, rub * j); push(a, ax, az, tx, tz, f); push(b, bx, bz, tx, tz, -f);
  return -vn;
}
const axes = b => [[sin(b.a), cos(b.a), b.L], [-cos(b.a), sin(b.a), b.W]];
export const corners = b => { const [[fx, fz, l], [sx, sz, w]] = axes(b); return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => [b.x + fx * l * i + sx * w * j, b.z + fz * l * i + sz * w * j]); };
const within = (b, x, z, e = .02) => { const X = x - b.x, Z = z - b.z; return axes(b).every(([ux, uz, h]) => Math.abs(X * ux + Z * uz) < h + e); };
/** Do two boxes overlap? The shortest way out: { nx, nz, deep, x, z }, n from b to a, (x, z) where they touch. */
export function meet(a, b) {
  const X = a.x - b.x, Z = a.z - b.z, R = hyp(a.L, a.W) + hyp(b.L, b.W); if (X * X + Z * Z > R * R) return null;
  const A = axes(a), Q = axes(b); let best = null; for (const [ux, uz] of [...A, ...Q]) { const d = X * ux + Z * uz, r = [...A, ...Q].reduce((s, [x, z, h]) => s + Math.abs(x * ux + z * uz) * h, 0), deep = r - Math.abs(d); if (deep <= 0) return null; if (!best || deep < best.deep) best = { deep, nx: d < 0 ? -ux : ux, nz: d < 0 ? -uz : uz }; }
  let n = 0, x = 0, z = 0; for (const [p, q] of [[a, b], [b, a]]) for (const [cx, cz] of corners(p)) if (within(q, cx, cz)) { x += cx; z += cz; n++; }
  if (n) { best.x = x / n; best.z = z / n; } else { const k = Math.min(1, b.L / (a.L + b.L)); best.x = b.x + X * k; best.z = b.z + Z * k; } return best;
}
/** Remember the two worst dents, in the car's own measure, for the picture. */
export function dent(c, px, pz, hard) { if (hard < 3.2 || !c.dents) return; const X = px - c.x, Z = pz - c.z, f = X * sin(c.a) + Z * cos(c.a), s = -X * cos(c.a) + Z * sin(c.a), k = clamp((hard - 2) * .045, 0, .55), o = c.dents.find(d => hyp(d[0] - s, d[1] - f) < .8); if (o) o[2] = Math.min(.75, o[2] + k * .6); else if (c.dents.length < 2) c.dents.push([s, f, k]); else { const w = c.dents[0][2] < c.dents[1][2] ? 0 : 1; if (c.dents[w][2] < k) c.dents[w] = [s, f, k]; } }

const RINGS = b => b.L < .5 ? [[0, b.W]] : [[b.L - b.W, b.W], [0, b.W], [-(b.L - b.W), b.W]];
/** Against walls, trunks, posts. Calls hit(speed, post, x, z) for every blow. */
export function fixed(b, hit) {
  const w = b.last && hyp(b.last[0] - b.x, b.last[1] - b.z) < 1.5 ? b.last : null; // where it was after the last step, unless it has been put elsewhere since: that tells from which side it comes to the railing of a bridge
  let worst = 0; for (let turn = 0; turn < 2; turn++) { let any = false; for (const [t, r] of RINGS(b)) {
    const px = b.x + sin(b.a) * t, pz = b.z + cos(b.a) * t; for (const c of touch(px, pz, r, b.y || 0, false, w && { x: w[0] + sin(w[2]) * t, z: w[1] + cos(w[2]) * t })) {
      const cx = px - c.nx * (r - c.deep), cz = pz - c.nz * (r - c.deep), v = -(speedAt(b, cx - b.x, cz - b.z)[0] * c.nx + speedAt(b, cx - b.x, cz - b.z)[1] * c.nz);
      if (c.post && hit && v > 0 && hit(v, c.post, cx, cz) === 'gives') continue;
      any = true; b.x += c.nx * c.deep; b.z += c.nz * c.deep; const h = strike(b, null, cx, cz, c.nx, c.nz, { bounce: c.wall ? .12 : .2, rub: c.wall ? .3 : .12 }); if (h > worst) worst = h; if (!c.post && hit && h > 0) hit(h, null, cx, cz);
    } } if (!any) break; }
  b.last = [b.x, b.z, b.a]; return worst;
}
/** Two loose things push each other. `still(b)` tells whether b must not be moved. */
export function pair(a, b, hit) {
  if (Math.abs((a.y || 0) - (b.y || 0)) > 2.2) return 0; const c = meet(a, b); if (!c) return 0; const k = b.m > 9e3 ? 1 : a.m > 9e3 ? 0 : b.m / (a.m + b.m);
  a.x += c.nx * c.deep * k; a.z += c.nz * c.deep * k; b.x -= c.nx * c.deep * (1 - k); b.z -= c.nz * c.deep * (1 - k); const h = strike(a, b, c.x, c.z, c.nx, c.nz); if (h > 0) { dent(a, c.x, c.z, h * Math.min(1, 1.6 * b.m / (a.m + b.m))); dent(b, c.x, c.z, h * Math.min(1, 1.6 * a.m / (a.m + b.m))); hit?.(h, c.x, c.z); } return h;
}
/** Up and down: on the wheels while the ground carries them, in the air when it falls away faster. */
export function height(b, dt, reach = 1.35) {
  const s = sin(b.a), c = cos(b.a), y = b.y ?? 0, f = floor(b.x + s * reach, b.z + c * reach, y + .9), r = floor(b.x - s * reach, b.z - c * reach, y + .9), g = (f + r) / 2; b.slope = (f - r) / 2 / reach;
  const rise = clamp((g - (b.g ?? g)) / dt, -14, 9); b.g = g; b.vy = (b.vy || 0) - 9.8 * dt; if (y + b.vy * dt > g + .015 && y - g < 6) { b.y = y + b.vy * dt; b.air = (b.air || 0) + dt; return 0; }
  const blow = b.air > .12 ? rise - b.vy : 0; b.y = y > g + .4 || g > y + .9 ? y + clamp(g - y, -.4, .4) : g; b.vy = rise; b.air = 0; return Math.max(0, blow);
}
/** A car nobody drives, sliding until it stops. */
export function slide(b, dt, grip = 1) {
  const fx = sin(b.a), fz = cos(b.a); let f = b.vx * fx + b.vz * fz, s = -b.vx * fz + b.vz * fx; if (!b.air) { const l = 5.5 * grip * dt, k = 8 * grip * dt; f -= clamp(f, -l, l); s -= clamp(s, -k, k); b.w -= clamp(b.w, -3.4 * grip * dt, 3.4 * grip * dt); b.w *= Math.exp(-dt * 1.2); }
  b.vx = fx * f - fz * s; b.vz = fz * f + fx * s; b.x += b.vx * dt; b.z += b.vz * dt; b.a = wrap(b.a + b.w * dt); b.v = f; b.roll = (b.roll || 0) + f * dt * .3; return Math.abs(f) + Math.abs(s) + Math.abs(b.w) < .02;
}
/** Is a circle within a box-shaped body? The way out: { nx, nz, deep } or null. */
export function boxed(b, x, z, r) {
  const X = x - b.x, Z = z - b.z, s = Math.sin(b.a), c = Math.cos(b.a), f = X * s + Z * c, o = -X * c + Z * s, F = b.L - .15, W = b.W, df = Math.abs(f) - F, dw = Math.abs(o) - W; if (df > r || dw > r) return null;
  let nf, no, deep; if (df > 0 && dw > 0) { const l = Math.hypot(df, dw); if (l > r) return null; nf = df / l * Math.sign(f); no = dw / l * Math.sign(o); deep = r - l; } else if (df > dw) { nf = Math.sign(f) || 1; no = 0; deep = r - df; } else { nf = 0; no = Math.sign(o) || 1; deep = r - dw; }
  return { nx: s * nf - c * no, nz: c * nf + s * no, deep };
}
