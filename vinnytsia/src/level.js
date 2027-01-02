// At which height a house begins. The bake puts every house on the lowest ground under its walls; on a slope the street before its windows lies higher, and shop windows, boards and awnings measured from there
// stood in the pavement: until 2.1.2027 1,200 of the 2,797 boards hung half a metre too low or more, and 90 of them by over two. So the storeys are counted from the street. No three.js here.
import { ht } from './world.js';
import { known, plan } from './soborna.js';
import { PLACES } from './rooms.js';

/** The ground before a wall that begins at x, z and runs `l` metres along t, n outwards: heights from `u0` to `u1`, one for every metre or so, `o` metres before it. */
export function street({ x, z, t, n }, u0, u1, o = .6) { const k = Math.max(2, Math.ceil(u1 - u0)); return Array.from({ length: k + 1 }, (_, i) => { const u = u0 + (u1 - u0) * i / k; return ht(x + t[0] * u + n[0] * o, z + t[1] * u + n[1] * o); }); }
/** The floor behind such ground: in its middle, and nowhere more than `deep` under the pavement. Down the slope a plain base is seen under it, as at a real house. */
export const floorOf = (g, deep = .3) => { const lo = Math.min(...g), hi = Math.max(...g); return Math.max((lo + hi) / 2, hi - deep); };
/** How much higher than the bake has it a house described by hand begins: its storeys were counted on photographs, from the pavement of its main wall, so its roof goes up with them. Where one can walk in, the floor is at the door. */
export function lift(a, front, g, id) {
  const F = known(id, a); if (!F?.f.floors || F.f.own) return 0; const room = PLACES.find(p => p.way === F.way), e = plan(a, front, F)[0]; if (!e) return 0;
  const d = (room?.door ? ht(room.door[0], room.door[1]) : floorOf(street(e, 0, e.l))) - g; return d > .15 ? d : 0;
}
/** How far the walls of a house go down under its floor: on a slope the lowest corner of a lifted house lies 3.1 m under it. */
export const DEEP = 4;
/** Where the distant block of a house must stand otherwise than `low` has it, since the file of the distant city knows neither the street walls nor the boards: 'id,x of its first corner' -> [metres up, metres taller]. `FAR=1 node tools/check.mjs "from afar"` writes the lines that are missing. */
const FAR = {
  '9869,-3661': [0, 0.8], '414,-4924': [0, 2.5], '5934,-60': [0, 0.5], '3362,-159': [0, 0.3], '49,-151': [0, 0.5], '5057,-685': [-0.4, 0], '3512,-687': [-0.9, 0],
  '4126,-664': [0.5, 0], '3069,-567': [0, 0.7], '2826,-469': [0, 1.1], '2153,-899': [0.4, 0], '8275,-1285': [0, 0.7], '3278,-1257': [0, 1.1], '7481,-1697': [0, 0.4],
  '2705,-1833': [0, 2.9], '2001,-2239': [0, 0.6], '4554,-2669': [0, 0.8], '130,-3070': [0, 0.3], '770,-3333': [0, 2.5], '4602,280': [0, 0.7], '5591,89': [0, 0.6],
  '6594,908': [0.7, 0], '1408,1003': [0.4, 0], '243,1536': [0, 0.7], '1495,1747': [-0.7, 0], '2266,2861': [0, 0.7],
};
/** Floor and height of the distant block of a house, the same as near by. */
export function low({ a, h, g, id }, F) { const [up, more] = FAR[`${id},${Math.round(a[0])}`] || [0, 0]; return [g + (F ? lift(a, [], g, id) : 0) + up, (F ? F.f.h : h) + more]; }
/** The height of a plain house over the lowest ground under it. Where a place has its board the house stands over the pavement as high as the map has the house, or 3 m: a kiosk of 2 m dug into a slope had its name in the ground. */
export function stand(a, h, g, signs) { let up = g; for (const q of signs) { const i = q.e * 2, j = (i + 2) % a.length, X = a[j] - a[i], Z = a[j + 1] - a[i + 1], l = Math.hypot(X, Z); if (l > .3) up = Math.max(up, ...street({ x: a[i], z: a[i + 1], t: [X / l, Z / l], n: [-Z / l, X / l] }, Math.max(0, q.at - q.w / 2), Math.min(l, q.at + q.w / 2))); } return Math.max(h, up - g + Math.min(h, 3)); }
/** A plain wall along a street in pieces, each with its own floor: one piece while the street before it climbs less than 0.7 m, else a new one wherever it has climbed 0.6 m, between two bays `bw` wide.
 *  `top` is the roof: a storey of 3 m stays under it. [from, to, floor] */
export function pieces(w, l, bw, low, top) {
  const cap = y => Math.max(low, Math.min(y, top - 3)), all = street(w, 0, l); if (Math.max(...all) - Math.min(...all) < .7) return [[0, l, cap(floorOf(all))]];
  const n = Math.max(1, Math.round(l / bw)), out = []; for (let i = 0; i < n;) { let j = i + 1, g = street(w, l * i / n, l * j / n); while (j < n) { const q = street(w, l * i / n, l * (j + 1) / n); if (Math.max(...q) - Math.min(...q) > .6) break; g = q; j++; } out.push([l * i / n, l * j / n, cap(floorOf(g))]); i = j; } return out;
}
