// The way from one place to another by street: for the line on the map, for drivers and for people on foot.
import { B, along, clamp, deck, finished, ht, inside, project, roadAt, squareAt, squares, touch, wrap } from './world.js';
import { blind, reachable, trail, turns } from './law.js';
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
export const side = (q, o) => ({ x: q.x - cos(q.a) * o, z: q.z + sin(q.a) * o });       // o metres to the right of a heading
export const usable = e => e.fit ??= [0, e.len / 2, e.len].every(s => { const q = along(e, s); return finished(q.x, q.z, 8); });

class Heap {
  constructor() { this.a = []; }
  add(k, v) { const a = this.a; let i = a.push([k, v]) - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; for (let i = 0; ;) { let k = i; for (const c of [i * 2 + 1, i * 2 + 2]) if (c < a.length && a[c][0] < a[k][0]) k = c; if (k === i) break; [a[k], a[i]] = [a[i], a[k]]; i = k; } } return top; }
}
/** Marks the streets one can both reach and leave: on foot, and by car with its one-way signs. Without this a way may begin in a yard that leads nowhere. */
export function reach() {
  if (B.reach) return; B.reach = true; const good = B.edges.filter(usable);
  const flood = (start, ways) => { const seen = new Uint8Array(B.nodes), q = [start]; seen[start] = 1; while (q.length) for (const m of ways[q.pop()]) if (!seen[m]) { seen[m] = 1; q.push(m); } return seen; }, lists = () => Array.from({ length: B.nodes }, () => []);
  const any = lists(), on = lists(), off = lists(); for (const e of good) { any[e.a].push(e.b); any[e.b].push(e.a); on[e.a].push(e.b); off[e.b].push(e.a); if (!e.one) { on[e.b].push(e.a); off[e.a].push(e.b); } }
  let best = null; for (const e of good.filter(e => e.rank < 4).slice(0, 40)) { const s = flood(e.a, any); let n = 0; for (const v of s) n += v; if (!best || n > best.n) best = { n, s, e }; } if (!best) return;
  const f = flood(best.e.a, on), b = flood(best.e.a, off); for (const e of good) { e.foot = best.s[e.a] === 1; e.drive = [e.a, e.b].every(n => f[n] && b[n]); }
}
const nearest = (x, z, ok) => { let r = roadAt(x, z, ok); for (let k = 1; !r.e && k < 14; k++) for (let i = 0; i < 8 && !r.e; i++) r = roadAt(x + sin(i * .785) * k * 24, z + cos(i * .785) * k * 24, ok); return r; };
/** Does a straight line cross a house? */
export const crossed = (x, z, X, Z) => { const n = Math.ceil(hyp(X - x, Z - z) / .8); for (let i = 1; i < n; i++) if (inside(x + (X - x) * i / n, z + (Z - z) * i / n)) return true; return false; };
/** A drive that runs into a house or squeezes past its corner; one with an archway of its own does not. The game has a wall there, so people take it only when there is no other way. Known for good once its squares are loaded. */
const arch = e => { if (e.cls !== 'service') return false; if (e.arch !== undefined) return e.arch; const p = e.p; let r = false, all = true; for (let i = 0; i < p.length; i += 3) { all &&= !!squareAt(p[i], p[i + 1]); } for (let s = 0; s <= e.len && !r; s += .8) { const q = along(e, s); r = [[0, 0], [.45, 0], [-.45, 0], [0, .45], [0, -.45]].some(([x, z]) => inside(q.x + x, q.z + z)); } if (all) e.arch = r; return r; };
/** A* over the streets. Returns { steps: [[edge, direction], ...], s0, s1, len } or null. walk: one-way signs do not count. */
export function find(from, to, walk = false, limit = 9000) {
  reach(); const fine = e => walk ? e.foot : e.drive, a = nearest(from.x, from.z, fine), z = nearest(to.x, to.z, fine), back = e => walk || !e.one; if (!a.e || !z.e) return null;
  const goal = z.e, g = project(goal, to.x, to.z).s, s0 = a.s, END = -1, dist = new Map(), prev = new Map(), open = new Heap(), done = new Set(), slow = e => walk ? (arch(e) ? 40 : e.rank < 3 ? 1.15 : 1) : ({ service: arch(e) ? 40 : 2.4, living_street: 2, residential: 1.35, unclassified: 1.2 }[e.cls] || 1);
  const est = n => { const p = B.at[n]; return p ? hyp(p[0] - to.x, p[1] - to.z) * .98 : 0; }, add = (n, d, p) => { if (d < (dist.get(n) ?? 1e9)) { dist.set(n, d); prev.set(n, p); open.add(d + (n === END ? 0 : est(n)), n); } };
  add(a.e.b, (a.e.len - s0) * slow(a.e), [a.e, 1, null]); if (back(a.e)) add(a.e.a, s0 * slow(a.e), [a.e, -1, null]);
  if (a.e === goal && (g >= s0 || back(goal))) add(END, Math.abs(g - s0), [goal, g >= s0 ? 1 : -1, null]);
  for (let n = 0; open.a.length && n < limit; n++) {
    const [, k] = open.pop(); if (done.has(k)) continue; done.add(k); if (k === END) break; const d = dist.get(k);
    if (k === goal.a) add(END, d + g * slow(goal), [goal, 1, k]); if (k === goal.b && back(goal)) add(END, d + (goal.len - g) * slow(goal), [goal, -1, k]);
    for (const [e, dir] of B.all[k]) if (fine(e) && (dir > 0 || back(e))) add(dir > 0 ? e.b : e.a, d + e.len * slow(e), [e, dir, k]);
  }
  if (!done.has(END)) return null; const steps = []; for (let n = END; n !== null;) { const p = prev.get(n); steps.unshift(p); n = p[2]; } return { steps, s0, s1: g, len: dist.get(END) };
}
/** The way of a driver who is in street e, faces dir and has gone s metres of it, to the best of several places: { e, dir, s (metres along the street as it is drawn), cost }. He never turns round, and at a crossing he takes only the turns `turns(e, dir, before)` names (law.js). `head.past`: the streets he came by, since some turns are forbidden only to who came from there. `head.room`: how near before him a goal may be. `head.fits`: which turns (as `turns` names them) he can still take out of the first street. Returns { steps, s1, long, goal } or null. */
export function course(head, goals, turns, limit = 30000) {
  reach(); const ends = new Map(), key = (e, d) => e.id * 2 + (d > 0 ? 1 : 0), then = (past, l) => [...past, ...l.map(q => key(...q))].slice(-3), fit = new Heap(), best = new Map(), slow = e => ({ service: 6, living_street: 2, residential: 1.35, unclassified: 1.2 }[e.cls] || 1), X = goals.reduce((s, g) => s + g.x, 0) / goals.length, Z = goals.reduce((s, g) => s + g.z, 0) / goals.length, R = Math.max(0, ...goals.map(g => hyp(g.x - X, g.z - Z)));
  for (const g of goals) { const k = key(g.e, g.dir); ends.set(k, [...ends.get(k) || [], g]); } const gone = (g, e) => g.dir > 0 ? g.s : e.len - g.s, est = (e, d) => { const p = B.at[d > 0 ? e.b : e.a]; return Math.max(0, hyp(p[0] - X, p[1] - Z) - R) * .98; };
  /* a node is the END of a street, so that which street one came by is known there; where the streets before it count too, it is a node for each way there */ const add = (cost, e, dir, from, steps, long, past) => { const k = from || !head.fits ? trail(past, key(e, dir)) : -1 /* he may come by here again, in another lane, and then every turn is open */; if (cost < (best.get(k) ?? 1e9)) { best.set(k, cost); fit.add(cost + est(e, dir), { e, dir, from, steps, long, cost, past, k }); } }, end = (cost, long, from, step, g) => fit.add(cost + g.cost, { g, from, steps: [step], long });
  const enter = (cost, long, e, dir, from, before, past, s = 0) => { for (const g of ends.get(key(e, dir)) || []) if (from ? gone(g, e) >= 0 : gone(g, e) > s + (head.room ?? 30)) end(cost + (gone(g, e) - s) * slow(e), long + gone(g, e) - s, before.length ? { from, steps: before } : from, [e, dir], g); add(cost + (e.len - s) * slow(e), e, dir, from, [...before, [e, dir]], long + e.len - s, past); };
  enter(0, 0, head.e, head.dir, null, [], (head.past || []).slice(-3), head.s); for (let n = 0; fit.a.length && n < limit; n++) {
    const [, v] = fit.pop(); if (v.g) { const steps = []; for (let q = v; q; q = q.from) steps.unshift(...q.steps); return { steps, s1: v.g.s, long: v.long, goal: v.g }; } if (v.cost > best.get(v.k)) continue;
    for (const t of turns(v.e, v.dir, v.past)) { if (!v.from && head.fits && !head.fits(t)) continue; let cost = v.cost, long = v.long; for (const [e] of t.slice(0, -1)) { cost += e.len; long += e.len; } const [e, dir] = t.at(-1); if (e === v.e) cost += 900; /* turns back in a dead end: only when there is no other way */ if (e.drive) enter(cost, long, e, dir, v, t.slice(0, -1), then(v.past, [[v.e, v.dir], ...t.slice(0, -1)])); }
  } return null;
}
const span = ({ steps, s0, s1 }, i) => { const [e, dir] = steps[i]; return [e, dir, i ? (dir > 0 ? 0 : e.len) : s0, i === steps.length - 1 ? s1 : dir > 0 ? e.len : 0]; };
/** The way of the player's car: by the turns that are allowed, from whichever end of his street is the better one to leave by. From the very street he is in to the very street he wants; where no way leads out of the one or into the other, from or to the nearest that has one. */
export function drive(from, to) {
  reach(); const dirs = e => e.one ? [1] : [1, -1], leaves = e => dirs(e).some(d => !blind().has(e.id * 2 + (d > 0 ? 1 : 0))), pick = (p, ok) => { const a = nearest(p.x, p.z, e => e.drive), b = a.e && ok(a.e) ? a : nearest(p.x, p.z, e => e.drive && ok(e)); return (a.e === b.e ? [a] : [a, b]).filter(q => q.e); }, A = pick(from, leaves), Z = pick(to, reachable);
  for (const b of Z) for (const a of A) {
    if (a.e === b.e && (b.s >= a.s || !a.e.one)) return { steps: [[a.e, b.s >= a.s ? 1 : -1]], s0: a.s, s1: b.s }; /* in the same street; behind him in a one-way street is all the way round */ const q = along(b.e, b.s), ends = dirs(b.e).map(dir => ({ e: b.e, dir, s: b.s, cost: 0, x: q.x, z: q.z }));
    const l = dirs(a.e).map(dir => course({ e: a.e, dir, s: dir > 0 ? a.s : a.e.len - a.s }, ends, turns, reachable(b.e) ? 30000 : 1500 /* only from close by */)).filter(Boolean).sort((p, q) => p.long - q.long); if (l.length) return { steps: l[0].steps, s0: a.s, s1: l[0].s1 };
  } return null;
}
/** The line on the map and for the bot: [[x, z], ...] on the right side of the street. `against` is set when no legal way exists. */
export function route(from, to, walk = false) {
  const r = walk ? find(from, to, true) : drive(from, to); if (!r) return walk ? [] : Object.assign(route(from, to, true), { against: true }); const out = [];
  r.steps.forEach((_, i) => { const [e, dir, a, b] = span(r, i), n = Math.max(1, Math.ceil(Math.abs(b - a) / 5)); for (let k = 0; k <= n; k++) { const q = along(e, a + (b - a) * k / n); if (dir < 0) q.a += Math.PI; const p = side(q, e.one ? 0 : Math.min(2.6, e.w / 4)); out.push([p.x, p.z]); } }); return out;
}
/** May one stand at this point, r metres clear of everything? And go straight from one point to another? A fence is thinner than a step, so the way is looked at every 80 cm. */
const open_ = (x, z, r) => { if (!squareAt(x, z)) return false; const b = deck(x, z), y = ht(x, z); return !!(b || y > .3 && !inside(x, z)) && !touch(x, z, r, b ? b.y ?? y : y, true).length; };
export const straightOn = (x, z, X, Z) => { const n = Math.ceil(hyp(X - x, Z - z) / .8); for (let k = 1; k < n; k++) if (!open_(x + (X - x) * k / n, z + (Z - z) * k / n, .45)) return false; return true; };
/** On foot across squares and yards, where no street goes: a search over a grid of three metres that keeps off walls, fences and water, its corners cut where nothing stands between. [[x, z], ...], or null: too far, no way, or its squares are not loaded. A house as the goal is reached when one stands before it, a closed yard when one stands at its wall. */
export function stroll(from, to, far = 460, limit = 9000) {
  const C = 3, D = hyp(to.x - from.x, to.z - from.z); if (D > far) return null; const seen = new Map(), key = (i, j) => (i + 512) * 1024 + j + 512, free = (i, j) => { const k = key(i, j); let v = seen.get(k); if (v === undefined) { const x = from.x + i * C, z = from.z + j * C; seen.set(k, v = open_(x, z, .4)); } return v; };
  const I = Math.round((to.x - from.x) / C), J = Math.round((to.z - from.z) / C); let near = 0; if (!free(I, J)) for (near = 2; near < 18; near++) if (Array.from({ length: 16 }, (_, k) => free(Math.round(I + sin(k * .3927) * near), Math.round(J + cos(k * .3927) * near))).some(Boolean)) break; if (near > 17) return null; if (near) near++;
  const open = new Heap(), best = new Map([[key(0, 0), 0]]), prev = new Map(), done = new Set(), est = (i, j) => Math.max(0, hyp(i - I, j - J) - near); open.add(est(0, 0), [0, 0]); let end = null, by = null; for (let n = 0; open.a.length && n < limit; n++) {
    const [, [i, j]] = open.pop(), k = key(i, j); if (done.has(k)) continue; done.add(k); const e = hyp(i - I, j - J); if (!by || e < by.e) by = { e, p: [i, j] }; if (est(i, j) < .7) { end = [i, j]; break; } const d = best.get(k);
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b || Math.abs(i + a) > 500 || Math.abs(j + b) > 500) continue; const q = key(i + a, j + b); if (done.has(q) || !free(i + a, j + b) || a && b && !(free(i + a, j) && free(i, j + b))) continue; const w = d + hyp(a, b); if (w < (best.get(q) ?? 1e9) && straightOn(from.x + i * C, from.z + j * C, from.x + (i + a) * C, from.z + (j + b) * C)) { best.set(q, w); prev.set(q, [i, j]); open.add(w + est(i + a, j + b), [i + a, j + b]); } }
  }
  if (!end && by && by.e * C < (near ? 40 : 12)) end = by.p; /* a house with a closed yard, a spot behind a fence: as near as one can come */ if (!end) return null; const l = []; for (let p = end; p; p = prev.get(key(...p))) l.unshift(p); const clear = (a, b) => straightOn(from.x + a[0] * C, from.z + a[1] * C, from.x + b[0] * C, from.z + b[1] * C);
  const out = [l[0]]; for (let i = 0; i < l.length - 1;) { let k = Math.min(l.length - 1, i + 60); while (k > i + 1 && !clear(l[i], l[k])) k--; out.push(l[k]); i = k; } return out.map(([i, j]) => [from.x + i * C, from.z + j * C]);
}
const kerb = e => { if (e.cls === 'service' || e.dirt) return Math.max(.4, e.w / 2 - .7); if (e.bridge) { const q = along(e, e.len / 2), d = deck(q.x, q.z); if (d) return Math.max(e.w / 2 - .6, Math.min(e.w / 2 + 1.4, d.half - .9 - Math.abs(d.o))); } return e.w / 2 + 1.8; };
/** A step on the pavement o metres from the middle of the street, or nearer to it where a house stands right at the kerb. */
const beside = (q, o) => { const s = Math.sign(o); for (let k = Math.abs(o); k > 0; k -= .4) { const p = side(q, k * s), w = side(q, (k + .4) * s); if (!inside(p.x, p.z) && !inside(w.x, w.z)) return p; } return side(q, 0); };
const big = e => e.cls !== 'service' && !e.dirt, quiet = e => ['residential', 'living_street', 'unclassified'].includes(e.cls);
/** The zebras of the map, each on its street: `e.stripes`, the metres along it. A square brings its own, and they are looked through once. */
function stripes() { for (const s of squares.values()) if (!s.striped) { s.striped = true; for (const [k, x, z] of s.prop) if (k === 'zebra') { const { e, s: at, gap } = roadAt(x, z, big); if (e && gap < 0 && !(e.stripes ||= []).some(v => Math.abs(v - at) < 2)) e.stripes.push(at); } } }
/** Does a straight line cross the roadway of a street? */
const over = (p, q) => { const n = Math.ceil(hyp(q.x - p.x, q.z - p.z)), last = new Map(); for (let i = 0; i <= n; i++) { const x = p.x + (q.x - p.x) * i / n, z = p.z + (q.z - p.z) * i / n, { e, s } = roadAt(x, z, big); if (!e) continue; const c = along(e, s), o = -(x - c.x) * cos(c.a) + (z - c.z) * sin(c.a); if (Math.abs(o) < .3 || o * (last.get(e) ?? o) < 0) return true; last.set(e, o); } return false; };
/** How far before a crossing a pavement ends: where the widest of the other streets lets it. */
const mouth = (e, n) => { let w = 0; for (const [o] of B.all[n]) if (o !== e && o.cls !== 'service') w = Math.max(w, o.w); return w ? Math.min(e.len * .42, w / 2 + 1.6) : 0; };
/** Do streets meet here? A drive into a yard makes no corner. */
const corner = n => new Set(B.all[n].filter(([o]) => big(o)).map(([o]) => o)).size > 2;
/** The zebras of the same street past its end `n`, where the map only begins a new piece of it and no other street comes in: { trail: the pieces up to it, [edge, the way one goes away in it, from, to], far: metres from that end }, not farther than `most`. */
function onward(e, n, most) {
  const out = [], trail = []; for (let far = 0, k = 0; far < most && k < 6 && !corner(n); k++) { const l = B.all[n].filter(([o]) => o !== e && big(o)); if (l.length !== 1) break; const [o, d] = l[0]; for (const s of o.stripes || []) { const m = far + (d > 0 ? s : o.len - s); if (m < most) out.push({ trail: [...trail, [o, d, d > 0 ? 0 : o.len, s]], far: m }); } trail.push([o, d, d > 0 ? 0 : o.len, d > 0 ? o.len : 0]); far += o.len; e = o; n = d > 0 ? o.b : o.a; } return out;
}
/** What it costs to go over a street, in metres of way: on a zebra, at a corner, in the middle of a quiet street and of another. So for a zebra one goes up to 80 m more than for a corner. */
const ZEBRA = 10, CORNER = 90, MIDDLE = 220, NEVER = 700;
/** The way on foot along the pavements: [[x, z], ...] from door to door, or null. Streets are crossed on a zebra if it is not far, else at a corner, and between corners only where there is neither. `hand`: the side to begin on. */
export function footway(from, to, hand = 0) {
  stripes(); const straight = hyp(from.x - to.x, from.z - to.z), line = [[from.x, from.z], [to.x, to.z]], near = straight < 26; if (near && !over(from, to)) return line; const r = find(from, to, true, 2600); return r && pavements(r, from, to, hand);
}
/** Which side of every street of the way one walks on, where one changes it, and round which corners: the cheapest of all. Sides: 1 to the right of the way one goes, -1 to the left. */
function pavements(r, from, to, hand) {
  const N = r.steps.length, off = (p, e, s) => { const q = along(e, s); return -(p.x - q.x) * cos(q.a) + (p.z - q.z) * sin(q.a); }, at = (e, s, o) => { const p = beside(along(e, s), kerb(e) * o); return [p.x, p.z]; };
  const legs = r.steps.map((_, i) => { let [e, dir, a, b] = span(r, i); const A = dir > 0 ? e.a : e.b, Z = dir > 0 ? e.b : e.a; if (i) a += dir * mouth(e, A); if (i < N - 1) b -= dir * mouth(e, Z); const l = { e, dir, a, b, A, Z, none: (b - a) * dir <= 0 }; if (!big(e)) return { ...l, cost: 0, z: (a + b) / 2 };
    // the best place to change sides in this street. Before its first metre and after its last one goes there and back
    const beyond = s => 2 * Math.max(0, (a - s) * dir, (s - b) * dir), ends = [[e.a, mouth(e, e.a)], [e.b, e.len - mouth(e, e.b)]].filter(([n]) => corner(n)), all = [...(e.stripes || []).map(s => [s, ZEBRA]), ...ends.map(([, s]) => [s, CORNER]), [b, quiet(e) ? MIDDLE : NEVER]].filter(([s]) => (!i || (s - a) * dir >= 0) || l.none).filter(([s]) => i === N - 1 || (b - s) * dir >= 0 || l.none);
    let cost = 1e9, z = b, via = null; for (const [s, c] of all) if (c + beyond(s) < cost) { cost = c + beyond(s); z = s; }
    for (const [go, n, from] of [[!i && -1, A, Math.abs(a - (dir > 0 ? 0 : e.len))], [i === N - 1 && 1, Z, Math.abs(b - (dir > 0 ? e.len : 0))]]) if (go) for (const v of onward(e, n, 40 - from)) if (ZEBRA + 2 * (from + v.far) < cost) { cost = ZEBRA + 2 * (from + v.far); const s = go < 0 ? a : b; via = { go, trail: [[e, dir * go, s, dir * go > 0 ? e.len : 0], ...v.trail] }; }
    return { ...l, cost, z, via }; });
  // round the corner from one street into the next: the streets that lie between them on that side are crossed at their mouths, or on the zebra a little way in
  const turn = (i, h) => { const p = legs[i], q = legs[i + 1], n = p.Z, bear = (e, away) => { const c = along(e, away ? Math.min(6, e.len / 2) : e.len - Math.min(6, e.len / 2)); return c.a + (away ? 0 : Math.PI); }, b0 = bear(p.e, p.dir < 0), round = v => ((v - b0) * h % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), end = round(bear(q.e, q.dir > 0)), pts = []; let cost = 0;
    for (const [o, d] of B.all[n].filter(([o]) => o !== p.e && o !== q.e && big(o)).map(v => [...v, round(bear(v[0], v[1] > 0))]).filter(v => v[2] < end).sort((a, b) => a[2] - b[2])) { const m = mouth(o, n), far = s => d > 0 ? s : o.len - s, side_ = h * d, clear = s => { const l = [1, -1].map(k => at(o, far(s), k)); return [p.e, q.e].every(e => { const [u, v] = l.map(([x, z]) => { const r = project(e, x, z); return r.d > e.w / 2 && off({ x, z }, e, r.s); }); return u * v > 0; }); }, z = (o.stripes || []).map(far).filter(s => s < m + 40 && clear(s)).sort((a, b) => a - b)[0]; let on = z ?? m; while (z === undefined && on < m + 12 && on < o.len - 1 && !clear(on)) on += 3; /* a street that parts at a sharp angle lies in the other one at first: one crosses it where it has come out */ const s = far(on); cost += z === undefined ? corner(n) ? quiet(o) ? 20 : CORNER : quiet(o) ? MIDDLE : NEVER : ZEBRA + 2 * Math.max(0, z - m); if (z !== undefined || clear(on)) pts.push(at(o, s, side_), at(o, s, -side_)); } return { cost, pts }; };
  const first = legs[0], last = legs[N - 1], sideAt = (p, l, s) => { const o = off(p, l.e, s) * l.dir; return !big(l.e) || Math.abs(o) < .5 ? 0 : Math.sign(o); }, s0 = hand || sideAt(from, first, r.s0), s1 = sideAt(to, last, r.s1); let best = [1, -1].map(h => ({ h, cost: s0 && s0 !== h ? 1e9 : 0, was: null }));
  legs.forEach((l, i) => { const into = best, out = [1, -1].map(h => { const stay = into.find(b => b.h === h), other = into.find(b => b.h !== h), c = other.cost + l.cost; return c < stay.cost ? { h, cost: c, was: other, change: true } : { h, cost: stay.cost, was: stay, change: false }; }); if (i < N - 1) { const t = out.map(o => turn(i, o.h)); best = out.map((o, k) => ({ h: o.h, cost: o.cost + t[k].cost, was: o, pts: t[k].pts })); } else best = out; });
  let o = best.filter(b => !s1 || b.h === s1).sort((a, b) => a.cost - b.cost)[0]; const plan = []; for (let i = N - 1; i >= 0; i--) { const pts = i < N - 1 ? o.pts : []; if (i < N - 1) o = o.was; plan.unshift({ h: o.h, change: o.change, pts }); o = o.was; }
  const out = [[from.x, from.z]], walk = (l, a, b, h) => { const n = Math.max(1, Math.ceil(Math.abs(b - a) / 7)); for (let k = 0; k <= n; k++) out.push(at(l.e, a + (b - a) * k / n, h * l.dir)); };
  // where two streets part at a sharp angle a zebra lies further on than the next pavement begins, or before this one ends: that much of it one does not walk there and back
  legs.forEach((l, i) => { if (l.none) return; const { change, pts } = plan[i], came = plan[i - 1]?.pts.at(-1), on = (p, s) => { const q = clamp(project(l.e, ...p).s * l.dir, l.a * l.dir, l.b * l.dir) * l.dir; return change ? s(q * l.dir, l.z * l.dir) * l.dir : q; }; if (came) l.a = on(came, Math.min); if (pts[0]) l.b = on(pts[0], Math.max); if ((l.b - l.a) * l.dir < 0) l.b = l.a; });
  legs.forEach((l, i) => { const { h, change, pts } = plan[i]; if (change && l.via) { const { trail, go } = l.via, over = () => { for (const [e, d, s, t] of trail) walk({ e, dir: d * go }, s, t, -h); for (const [e, d, s, t] of [...trail].reverse()) walk({ e, dir: d * go }, t, s, h); }; if (go < 0) { over(); if (!l.none) walk(l, l.a, l.b, h); } else { if (!l.none) walk(l, l.a, l.b, -h); over(); } } else if (change) { if (l.none) out.push(at(l.e, l.z, -h * l.dir), at(l.e, l.z, h * l.dir)); else { walk(l, l.a, l.z, -h); walk(l, l.z, l.b, h); } } else if (!l.none) walk(l, l.a, l.b, h); out.push(...pts); });
  out.push([to.x, to.z]); return out.filter((p, i) => !i || i === out.length - 1 || hyp(p[0] - out[i - 1][0], p[1] - out[i - 1][1]) > .05);
}
/** The way by bicycle: on the right edge of the street, by its one-way signs. */
export function cycleway(from, to) { const r = find(from, to, false, 2600); return r && edgeways(r, from, to, 1, e => Math.max(.3, e.w / 2 - 1)); }
function edgeways(r, from, to, hand, kerb) {
  const [e0, d0] = r.steps[0], q0 = along(e0, r.s0), h = hand || (((from.x - q0.x) * -cos(q0.a) + (from.z - q0.z) * sin(q0.a)) * d0 > 0 ? 1 : -1), out = [[from.x, from.z]];
  r.steps.forEach((_, i) => { let [e, dir, a, b] = span(r, i); const o = kerb(e) * h * dir;
    if (i) a += dir * mouth(e, dir > 0 ? e.a : e.b); if (i < r.steps.length - 1) b -= dir * mouth(e, dir > 0 ? e.b : e.a); if ((b - a) * dir <= 0) return; const n = Math.max(1, Math.ceil(Math.abs(b - a) / 7)); for (let k = 0; k <= n; k++) { const p = beside(along(e, a + (b - a) * k / n), o); out.push([p.x, p.z]); } });
  out.push([to.x, to.z]); return out;
}
/** Where a house or a shop is entered: a point before the wall that looks to the street, and the way out of it. */
export function door(h) {
  if (h.door) return h.door; const a = h.a; if (!a) return h.door = { x: h.x, z: h.z, nx: 0, nz: 0 }; let best = null;
  for (let i = 0; i < a.length; i += 2) { const j = (i + 2) % a.length, X = a[j] - a[i], Z = a[j + 1] - a[i + 1], l = hyp(X, Z); if (l < 2.2) continue; const nx = -Z / l, nz = X / l, x = (a[i] + a[j]) / 2 + nx * .7, z = (a[i + 1] + a[j + 1]) / 2 + nz * .7, r = roadAt(x, z), k = (r.e ? r.gap : 40) + (inside(x + nx, z + nz) ? 60 : 0) + (ht(x, z) < .3 ? 90 : 0); if (!best || k < best.k) best = { k, x, z, nx, nz }; }
  return h.door = best || { x: h.x, z: h.z, nx: 0, nz: 0 };
}
/** A driver who uses only the keys a person has. */
export function bot(way) {
  let k = 0, slow = 0, rev = 0; return c => { if (!way.length) return { go: 0, turn: 0, brake: false, look: c.a, there: false };
    while (k < way.length - 1 && hyp(way[k][0] - c.x, way[k][1] - c.z) < 4.5 + Math.abs(c.v || 0) * .45) k++;
    const da = wrap(Math.atan2(way[k][0] - c.x, way[k][1] - c.z) - c.a), f = way[Math.min(way.length - 1, k + 4)], db = Math.abs(wrap(Math.atan2(f[0] - c.x, f[1] - c.z) - c.a)), want = 12.5 - Math.min(9, (Math.abs(da) + db) * 7), d = hyp(way.at(-1)[0] - c.x, way.at(-1)[1] - c.z), last = k >= way.length - 2 && d < 7;
    slow = !last && Math.abs(c.v || 0) < .5 ? slow + 1 : 0; if (slow > 50) { rev = 75; slow = -40; } if (rev-- > 0) return { go: -1, turn: clamp(da * 2.4, -1, 1), brake: false, look: c.a, there: false };
    return { go: last ? (c.v > .4 ? -1 : 0) : (c.v || 0) < want ? .8 : (c.v || 0) > want + 1.5 ? -.7 : 0, turn: clamp(-da * 2.4, -1, 1), brake: false, look: c.a, there: last && Math.abs(c.v || 0) < 1.2 };
  };
}
