// The law of the streets, as the map has it (tiles/traffic.js, made by tools/traffic.mjs): which turns are forbidden, which lane leads where, who gives way
// at a crossing without lights; and the way of a driver to any part of the city, by streets he may take. No picture and no cars here.
// A street driven in one direction is one number, `way(e, d)` in world.js. Turns are searched for from the END of a street, so that what is forbidden to whoever comes from there is known.
import { B, along, clamp, finished, knot, project, way, wrap } from './world.js';
import { reach } from './nav.js';
const abs = Math.abs, hyp = Math.hypot, CLASS = { trunk: 0, primary: 0, motorway: 0, secondary: 1, tertiary: 2, unclassified: 3, residential: 3, living_street: 4, service: 5 };
/** Metres a second a driver counts on, stops and lights included. A yard is no way through. */
const FLOW = { trunk: 13, motorway: 15, primary: 11, secondary: 10, tertiary: 8.5, unclassified: 6.5, residential: 5.5, living_street: 3, service: 1.1 };
let L = null;
export const law = () => L, dirOf = k => k & 1 ? 1 : -1, streetOf = k => B.edges[k >> 1], headOf = k => { const e = B.edges[k >> 1]; return k & 1 ? e.b : e.a; };

/** Takes the tile. Called once, right after setBase and setFar. */
export function setLaw(v) {
  L = { ban: new Set(), over: [], arrows: new Map(), count: new Map(v.count), sign: new Map(v.sign.map(([k, kind, s]) => [k, { kind, s }])), ring: new Set(v.ring), shut: new Set(v.shut), outs: new Map(), rank: new Map(), lanes: new Map(), use: new Map(), brink: new Map(), outlet: new Map(), nook: new Map(), graph: null, zones: null, blind: null, cut: null };
  for (let i = 0; i < v.ban.length; i += 2) L.ban.add(v.ban[i] * 65536 + v.ban[i + 1]); for (const p of v.path) L.over.push(p); for (const [k, ...l] of v.lanes) L.arrows.set(k, l);
}
/** Is the turn from one street into the next forbidden? `before`: the streets driven before the first, the last one last: some turns are forbidden only to whoever came from there. */
export const banned = (a, b, before = []) => L.ban.has(a * 65536 + b) || L.over.some(p => p.at(-1) === b && p.at(-2) === a && p.slice(0, -2).every((k, i, l) => before.at(i - l.length) === k));
const open = e => e.ok ??= [0, e.len].every(s => { const q = along(e, s); return finished(q.x, q.z, 12); });
/** How far the way turns from the end of one street to the beginning of the next: more than zero is to the left. Taken over the last and the first metres, not over the last bend of the line. */
export const turn = (a, b) => { const e = streetOf(a), k = streetOf(b), h = (e, d, end) => { const s = Math.min(6, e.len / 2), u = along(e, (d > 0) === end ? e.len : 0), v = along(e, (d > 0) === end ? e.len - s : s), X = end ? u.x - v.x : v.x - u.x, Z = end ? u.z - v.z : v.z - u.z; return Math.atan2(X, Z); }; return wrap(h(k, dirOf(b), false) - h(e, dirOf(a), true)); };
const exits = k => { const e = streetOf(k); return B.all[headOf(k)].filter(([f, d]) => f !== e && (d > 0 || !f.one) && f.drive && f.p.length && open(f)).map(([f, d]) => way(f, d)).filter(q => !L.ban.has(k * 65536 + q)); }, turnable = k => !streetOf(k).one && !L.ban.has(k * 65536 + (k ^ 1));
const flood = (k, of) => { const seen = new Set([k]), l = [k]; while (l.length) for (const q of of(l.pop())) if (!seen.has(q)) { seen.add(q); l.push(q); } return seen; };
/** The streets, each in one direction, from whose end nobody gets back into the city: every way on is forbidden or leads into another of them. A driver starts in none and turns into none. */
export function blind() {
  if (L.blind) return L.blind; reach(); const E = B.edges.length * 2, into = Array.from({ length: E }, () => []), all = []; for (let k = 0; k < E; k++) { const e = streetOf(k); if (!e.drive || !e.p.length || !open(e) || e.one && !(k & 1)) continue; all.push(k); for (const q of exits(k)) into[q].push(k); if (turnable(k)) into[k ^ 1].push(k); }
  let best = new Set(); for (const k of all.filter(k => streetOf(k).rank < 4).slice(0, 12)) if (!best.has(k)) { const seen = flood(k, q => into[q]); if (seen.size > best.size) best = seen; }
  return L.blind = new Set(all.filter(k => !best.has(k)));
}
/** ...and those where no way ends: every turn into them is forbidden or begins in another of them, or they lie at the edge of what is built, or inside a described crossing, which a driver clears before he stops. Taken from the very graph the ways are searched in, so that a goal is never set where the search cannot come. Whoever is already in such a street drives on along it. */
export function cut() {
  if (L.cut) return L.cut; const G = graph(), no = blind(), to = s => G.arcs[s].map(a => a.to); let come = new Set(), s = G.of.findIndex((k, s) => s < G.E && streetOf(k).drive && streetOf(k).rank < 4 && G.arcs[s].length && !no.has(k));
  for (let i = 0; i < 3 && s >= 0; i++) { come = flood(s, to); s = [...come].at(-1); } /* begun anew from the far end: a first street nobody can come into would count itself and what follows it */ const l = new Set([...come].map(s => G.of[s])); L.cut = new Set(); for (let k = 0; k < G.E; k++) if (!l.has(k)) L.cut.add(k); return L.cut;
}
/** May a way end in street e, driven one way or the other? */
export const reachable = e => !cut().has(way(e, 1)) || !e.one && !cut().has(way(e, -1));
/** Where one may go from the end of a street: numbers of streets, from the left one to the right one. Yards are among them, and going back where nothing else is left. */
export function outs(k) {
  let l = L.outs.get(k); if (l) return l; const no = blind(), e = streetOf(k), all = exits(k).filter(q => !no.has(q));
  const soft = all.filter(q => abs(turn(k, q)) < 2.5 || streetOf(q).cls === 'service'); l = soft.some(q => streetOf(q).cls !== 'service') ? soft : all; /* nobody turns back on himself where the two halves of a divided street meet, unless there is no other way */
  if (!l.length && turnable(k) && !no.has(k ^ 1)) l = [k ^ 1]; /* no way on and none back: a big road that leaves the baked city */ l.sort((a, b) => turn(k, b) - turn(k, a)); L.outs.set(k, l); return l;
}
/** Half the width of the widest street that meets street e at crossing n. */
export function mouth(n, e) { let w = 0; for (const [k] of B.all[n]) if (k !== e && k.cls !== 'service') w = Math.max(w, k.w); return (w || e.w) / 2; }
/** From l metres before (or behind, `out`) a crossing on, how far one must be from it to stand in nobody else's street. Where wide streets part at a sharp angle they lie over one another for twenty metres and more: a car at a line 9.6 m from the middle stood across the way out of the street beside it, and the crossing locked. */
function apart(k, l, out) {
  const e = streetOf(k), d = dirOf(k), n = out ? headOf(k ^ 1) : headOf(k), from = (d > 0) !== !!out, foes = B.all[n].map(([f]) => f).filter(f => f !== e && f.drive && f.cls !== 'service' && f.len > 8), max = Math.min(l + 16, e.len - 6), offs = lanes(k).offs; if (!knot(n)) return l;
  for (let v = l; v < max; v += .5) { const q = along(e, from ? e.len - v : v), a = q.a + (d > 0 ? 0 : Math.PI); if (!offs.some(o => { const x = q.x - Math.cos(a) * o, z = q.z + Math.sin(a) * o; return foes.some(f => { const p = project(f, x, z); return p.s > .5 && p.s < f.len - .5 && p.d < f.w / 2 + .5; }); })) return v; } return Math.max(l, max);
}
/** Metres before its end that a street has its stop line: at a light where it is painted (ground.js), else where the street it runs into begins. */
export function brink(k) {
  const was = L.brink.get(k); if (was !== undefined) return was; reach(); const e = streetOf(k), n = headOf(k), w = mouth(n, e), v = B.signal.has(n) ? !e.one && e.rank < 5 && e.len > 26 ? 9.6 : Math.max(e.w / 2 + 1.4, w + 1) : w + .7, l = apart(k, Math.min(v, Math.max(1, e.len - 6))); L.brink.set(k, l); return l;
}
/** Metres from its beginning where the crossing behind a driver ends: whoever stands there is in nobody's way. */
export function outlet(k) { const was = L.outlet.get(k); if (was !== undefined) return was; reach(); const e = streetOf(k), l = apart(k, Math.min(mouth(headOf(k ^ 1), e) + .7, Math.max(1, e.len - 6)), true); L.outlet.set(k, l); return l; }
/** Metres before the middle of a crossing where the nose of him stands who comes by street a, turns left into b and lets those pass who come towards him. Two and a half where the streets meet squarely; where one of them goes on at a sharp angle to his street, so far back that they get by. */
export function nook(a, b) {
  const key = a * 65536 + b, was = L.nook.get(key); if (was !== undefined) return was; reach(); const n = headOf(a), lane = (k, v, o) => { const e = streetOf(k), q = along(e, dirOf(k) > 0 ? v : e.len - v), h = q.a + (dirOf(k) > 0 ? 0 : Math.PI); return [q.x - Math.cos(h) * o, q.z + Math.sin(h) * o]; }, his = [], len = streetOf(a).len, max = Math.max(2.5, Math.min(brink(a), len - 1)), o = lanes(a).offs[0];
  for (const [e, d] of B.all[n]) { const h = way(e, -d); if (h === a || !e.drive || e.cls === 'service' || e.one && dirOf(h) < 0 || abs(turn(a, h ^ 1)) >= .7) continue; for (const q of outs(h)) if (q !== b && !leftward(h, q) && meets(a, b, h, q)) for (const x of lanes(q).offs) for (let v = 0; v < Math.min(24, streetOf(q).len); v++) his.push(lane(q, v, x)); }
  let l = 2.5; for (let v = max; v > 2.5; v -= .5) { const [x, z] = lane(a, len - v, o); if (his.some(p => Math.hypot(p[0] - x, p[1] - z) < 2.6)) { l = Math.min(max, v + .5); break; } } L.nook.set(key, l); return l;
}
/** Every way on from the end of a street for a driver who came by the streets `before`, the last one last. Each is a list of [street, direction]: one street, or all the streets in a described crossing (junctions.js). */
export function turns(e, d, before = []) { const k = way(e, d), p = B.app.get(k); return p ? p.mv.map(m => m.steps.slice(1)) : outs(k).filter(q => !banned(k, q, before)).map(q => [[streetOf(q), dirOf(q)]]); }
/** What a search has to know of a driver in street k who came by the streets `before`: k itself, or a number of its own where the way he came forbids him a turn further on. */
export const trail = (before, k) => graph().next(before, k);

// --- lanes
/** The lanes of a street in one direction: { n, offs: how far to the right of its middle each runs, the left one first }. The map says how many there are, or how many both directions have together; where it is silent they are as many as fit. */
export function lanes(k) {
  let l = L.lanes.get(k); if (l) return l; const e = streetOf(k), wide = e.one ? e.w : e.w / 2, own = L.count.get(k), said = own || (e.lanes ? e.one ? e.lanes : e.lanes / 2 | 0 : 0), fit = e.one ? e.w > 6 ? 2 : 1 : e.w > 12.4 ? 2 : 1;
  const n = clamp(said || fit, 1, Math.max(1, Math.floor(wide / 2.55))), offs = Array.from({ length: n }, (_, i) => e.one ? -e.w / 2 + wide * (i + .5) / n : Math.max(1.2, wide * (i + .5) / n)); /* in a narrow street two cars that meet pass with a wheel on the verge, and not nose to nose */ L.lanes.set(k, l = { n, offs }); return l;
}
/** The lanes that lead from the end of a street into the next one, as numbers from the left. Arrows on the map say so; where there are none, one turns left from the left lane and right from the right one, and straight on from any. */
export function lanesInto(k, to) {
  const key = k * 65536 + to, was = L.use.get(key); if (was) return was; const { n } = lanes(k); let l = [...Array(n).keys()]; if (n > 1) {
    const t = turn(k, to), sort = q => { const t = turn(k, q); return t > 2.5 || t < -2.9 ? 'u' : t > .6 ? 'l' : t < -.6 ? 'r' : 't'; }, mine = sort(to), all = outs(k).filter(q => streetOf(q).cls !== 'service'), kinds = new Set(all.map(sort)), arrows = L.arrows.get(k), read = arrows?.length === n ? l.filter(i => arrows[i].includes(mine) || !arrows[i]) : [];
    if (read.length) l = read; else if (mine === 'u') l = [0]; else if (mine === 't') { const side = all.filter(q => sort(q) === 't'); if (side.length > 1) { const i = side.indexOf(to); l = l.filter(j => Math.min(side.length - 1, Math.floor(j * side.length / n)) === i || n < side.length); } } /* a fork: the left branch from the left lanes */
    else if (kinds.has('t')) l = [mine === 'l' ? 0 : n - 1]; else if (kinds.has('l') && kinds.has('r')) l = l.filter(i => mine === 'l' ? i < Math.ceil(n / 2) : i >= Math.floor(n / 2)); /* the street ends at another: half of the lanes to each side */ if (!l.length) l = [t > 0 ? 0 : n - 1]; }
  L.use.set(key, l); return l;
}

// --- who goes first where there is no light
/** Of whoever comes to a crossing along street k: 0 the main road, 1 nobody has more right than others, 2 gives way, 3 stops first. Signs of the map say so; a roundabout goes before its entries; where there are no signs the bigger street is the main one, and out of a yard one gives way to all. */
export function right(k) {
  let r = L.rank.get(k); if (r !== undefined) return r; const e = streetOf(k), s = L.sign.get(k), n = headOf(k), others = B.all[n].filter(([f, d]) => f !== e && (d < 0 || !f.one)).map(([f, d]) => way(f, -d)), c = CLASS[e.cls] ?? 3;
  if (s) r = s.kind + 1; else if (L.ring.has(e.id)) r = 0; else if (others.some(q => L.ring.has(q >> 1))) r = 2; else if (others.some(q => L.sign.has(q)) && e.cls !== 'service') r = 0; else { const best = Math.min(...others.map(q => CLASS[streetOf(q).cls] ?? 3), 9); r = best < c ? 2 : others.some(q => (CLASS[streetOf(q).cls] ?? 3) === c) ? c < 3 && others.filter(q => (CLASS[streetOf(q).cls] ?? 3) === c).length === 1 && abs(wrap(turn(k, others.find(q => (CLASS[streetOf(q).cls] ?? 3) === c) ^ 1))) < .8 ? 0 : 1 : 0; }
  L.rank.set(k, r); return r;
}
/** Does the way from a into b go to the left, and so across those who come the other way? One measure for all who ask: where two rules had each its own, a slight turn fell between them, and nobody gave way. */
export const leftward = (a, b) => turn(a, b) > .45;
/** Do the ways of two drivers through one crossing meet? The first goes from a to b, the second from c to d (d unknown: any). Two that end in one street do; one who turns right meets nobody else; two who come towards each other meet when one of them turns left. */
export function meets(a, b, c, d) {
  if (d === undefined) return true; if (b === d) return true; const s = (a, b) => leftward(a, b) ? 'l' : turn(a, b) < -.6 ? 'r' : 't', m = s(a, b), h = s(c, d); if (m === 'r' || h === 'r') return false;
  return abs(turn(a, c ^ 1)) < .7 ? m === 'l' !== (h === 'l') : true;
}
/** Does whoever comes along c, going to d, go before the one who comes along a and goes to b, by the law? By the signs; between equals whoever has nobody on his right; and one who turns left lets those who come towards him pass first. */
export function first(c, d, a, b) {
  const R = right(a), H = right(c); if (Math.min(H, 2) !== Math.min(R, 2)) return H < R; const t = turn(a, c ^ 1); if (abs(t) < .7) { const mine = leftward(a, b), his = d !== undefined && leftward(c, d); return mine && !his; } /* he comes towards us */ return t < -.7; /* c comes from the right when its street leads away to the right of us */
}

// --- the way to a part of the city
/** Seconds a street takes. */
const cost = k => { const e = streetOf(k); return e.len / (FLOW[e.cls] || 5) * (e.dirt ? 2 : 1) * (L.shut.has(e.id) ? 5 : 1); };
/** The streets as a graph: a node is a street driven in one direction, an arc a turn that is allowed. To turn back in a dead end is allowed and dear: with a turn forbidden at the light the way led half a street through one yard to turn round there. Where a turn is forbidden only to whoever came by a certain street, the street between has a second node for him. */
function graph() {
  if (L.graph) return L.graph; reach(); const E = B.edges.length * 2, of = [], arcs = [], into = [], virt = new Map(), from = [], mid = new Set(); for (let k = 0; k < E; k++) of.push(k);
  for (const p of L.over) for (let i = 1; i < p.length - 1; i++) { mid.add(p[i]); const key = p.slice(0, i + 1).join(); if (!virt.has(key)) { virt.set(key, of.length); of.push(p[i]); from.push(p.slice(0, i + 1)); } }
  const next = (list, q) => { if (mid.has(q)) for (let i = 0; i < list.length; i++) { const v = virt.get([...list.slice(i), q].join()); if (v !== undefined) return v; } return q; };
  for (let s = 0; s < of.length; s++) { const k = of[s], e = streetOf(k), list = s < E ? [k] : from[s - E], out = arcs[s] = []; if (!e.drive || e.one && !(k & 1)) continue; for (const w of turns(e, dirOf(k), list.slice(0, -1))) { const last = w.at(-1), q = way(...last); if (!last[0].drive) continue;
    const t = turn(k, way(...w[0])), n = headOf(k); let c = q === (k ^ 1) ? 150 : abs(t) > 2.5 ? 25 : t > .6 ? 5 : t < -.6 ? 2 : 0; c += B.signal.has(n) ? 9 : right(k) > 1 && B.all[n].length > 2 ? 5 : 0; for (const [f, d] of w.slice(0, -1)) c += cost(way(f, d)); out.push({ to: next([...list, ...w.slice(0, -1).map(f => way(...f))], q), via: w, c, s }); } }
  for (let s = 0; s < of.length; s++) into.push([]); for (const l of arcs) for (const a of l) into[a.to].push(a); return L.graph = { E, of, arcs, into, virt, next };
}
/** Which way to a set of goals from every street of the city at once: from the goals backwards. It is worked on in portions (`work`, how many streets), so that no frame of the picture waits for it. */
class Table {
  constructor(goals) { const G = graph(); this.D = new Float32Array(G.of.length).fill(1e9); this.A = new Array(G.of.length).fill(null); this.goals = new Set(goals); this.k = []; this.v = []; this.done = false; G.of.forEach((k, s) => { if (this.goals.has(k)) { this.D[s] = 0; this.add(0, s); } }); }
  add(k, v) { const a = this.k, b = this.v; let i = a.length; a.push(k); b.push(v); while (i) { const p = (i - 1) >> 1; if (a[p] <= k) break; a[i] = a[p]; b[i] = b[p]; i = p; } a[i] = k; b[i] = v; }
  pop() { const a = this.k, b = this.v, top = b[0], key = a[0], k = a.pop(), v = b.pop(), n = a.length; if (n) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && a[c + 1] < a[c]) c++; if (a[c] >= k) break; a[i] = a[c]; b[i] = b[c]; i = c; } a[i] = k; b[i] = v; } this.at = key; return top; }
  work(n = 1e9) { const G = graph(); while (n-- > 0 && this.k.length) { const s = this.pop(); if (this.at > this.D[s] + 1e-3) continue; const c = this.D[s] + cost(G.of[s]) * (this.D[s] ? 1 : .5); for (const a of G.into[s]) if (c + a.c < this.D[a.s] - 1e-3) { this.D[a.s] = c + a.c; this.A[a.s] = a; this.add(this.D[a.s], a.s); } } if (!this.k.length) this.done = true; return this.done; }
}
/** The parts of the city people drive to and from: a square of 1.4 km each, with the street one comes to there, how many live there (`home`) and how many places of work, shops and schools it has (`work`). The big roads out of the city are among them (`gate`). */
export function zones() {
  if (L.zones) return L.zones; reach(); const S = 1400, by = new Map(), at = (x, z) => { const k = Math.floor(x / S) + '_' + Math.floor(z / S); return by.get(k) || by.set(k, { home: 0, work: 0, x: 0, z: 0, n: 0 }).get(k); };
  for (const h of B.homes || []) { const q = at(h.x, h.z), w = Math.max(1, h.h / 3); q.home += w; q.x += h.x; q.z += h.z; q.n++; } for (const p of B.poi) { const q = at(p.x, p.z); q.work++; q.x += p.x; q.z += p.z; q.n++; }
  const fine = B.edges.filter(e => e.drive && e.rank > 1 && e.cls !== 'service' && !e.dirt && e.len > 40 && !L.shut.has(e.id) && open(e) && reachable(e)), list = []; for (const q of by.values()) { if (q.n < 12) continue; q.x /= q.n; q.z /= q.n; let best = null; for (const e of fine) { const a = B.at[e.a], b = B.at[e.b], d = hyp((a[0] + b[0]) / 2 - q.x, (a[1] + b[1]) / 2 - q.z); if (!best || d < best.d) best = { d, e }; } if (best && best.d < 700) list.push({ ...q, e: best.e, gate: false }); }
  const [x0, x1, z0, z1] = B.box, rim = B.edges.filter(e => e.drive && e.rank < 4 && open(e) && reachable(e)).map(e => { const a = B.at[e.a], b = B.at[e.b], x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; return { e, x, z, d: Math.min(x - x0, x1 - x, z - z0, z1 - z) }; }).filter(q => q.d < 500 && q.e.len > 30).sort((a, b) => a.d - b.d); for (const q of rim) if (!list.some(o => o.gate && hyp(o.x - q.x, o.z - q.z) < 900)) list.push({ home: 0, work: 0, n: 0, ...q, gate: true });
  const H = list.reduce((s, q) => s + q.home, 0) || 1, K = list.reduce((s, q) => s + q.work, 0) || 1, G = list.filter(q => q.gate).length || 1; list.forEach((q, i) => { q.i = i; q.home = q.gate ? .12 / G : q.home / H * .88; q.work = q.gate ? .12 / G : q.work / K * .88; q.table = null; }); return L.zones = list;
}
const table = z => z.table ||= new Table(z.e.one ? [way(z.e, 1)] : [way(z.e, 1), way(z.e, -1)]);
/** Works out ahead of need which way leads to the parts of the city: `n` streets of it, true when nothing is left to do. The page does it a little in every frame, since one part of the city takes longer than a frame has. */
export function study(n) { if (L.known) return true; for (const z of zones()) { const t = table(z); if (!t.done) { t.work(n); return false; } } return L.known = true; }
/** Is all of that known? */
export const known = () => !!L.known;
/** The way from the end of street e, driven in direction d, to zone z: [[street, direction], ...], the first of them that street itself. `before`: the numbers of the streets driven before it. Null when no street leads there. */
export function lead(z, e, d, before = []) {
  const G = graph(), t = table(z); if (!t.done) t.work(); let s = G.next(before.slice(-3), way(e, d)); const out = [[e, d]]; if (t.D[s] > 1e8) return null; for (let n = 0; t.A[s] && n < 3000; n++) { out.push(...t.A[s].via); s = t.A[s].to; } return out;
}
/** Seconds from there to zone z. */
export const long = (z, e, d) => { const t = table(z); if (!t.done) t.work(); return t.D[way(e, d)]; };
/** A part of the city, by what draws there: `home` or `work` is how much each of the two weighs. */
export function draw(home, work, rand, but = () => false) { const l = zones().filter(z => !but(z)), w = l.map(z => z.home * home + z.work * work); let r = rand() * w.reduce((a, b) => a + b, 0), i = 0; while (i < l.length - 1 && (r -= w[i]) > 0) i++; return l[i] || null; }
