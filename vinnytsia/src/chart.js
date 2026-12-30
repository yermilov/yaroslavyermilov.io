// The map: small and round in the corner, or on the screen of the phone, to move, enlarge, search and set a mark on. The taxi app (uklon.js) draws the same city on boards of its own.
import { B, along, clamp, inside, rnd } from './world.js';
import { liner, route, straightOn, stroll } from './sim.js';
import { SIGHTS } from './talk.js';
import { canvas } from './kit.js';
import { EN, say } from './words.js';
import { isOpen } from './hours.js';
import { LOOKS, rankOf } from './truth.js';
import { HUE, INKS, shape } from './glyphs.js';

const flat = (p, a, st = 2) => { for (let i = 0; i < a.length; i += st) p[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); }, INK = '#23211d', PAPER = '#fffaf0', RED = '#d8512f', BLUE = '#1f63ae', DOTS = .25, LINE = { tram: BLUE, trolley: '#2f7d55', bus: '#c08a1e' }, TAU = Math.PI * 2;
const pin = (g, x, y, r, f, s) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); g.lineWidth = r * .32; g.strokeStyle = s; g.stroke(); };
const arrow = (g, a, k) => { g.save(); g.rotate(a); g.scale(k, k); g.beginPath(); g.moveTo(0, -11); g.lineTo(8, 9); g.lineTo(0, 4.5); g.lineTo(-8, 9); g.closePath(); g.fillStyle = INK; g.fill(); g.lineWidth = 2.2; g.strokeStyle = PAPER; g.stroke(); g.restore(); };
/** A picture that lies beside the page; `at` is called when it has come. */
const shots = new Map(); export const shot = (name, at) => { let i = shots.get(name); if (!i) { i = new Image(); i.src = `pics/${name}.webp`; shots.set(name, i); } if (i.complete && i.naturalWidth) return i; if (at) i.addEventListener('load', at, { once: true }); return null; };

/** How the same city looks: in the corner of the game, in the map app, in the taxi app. Roads from the widest to the yards. */
export const STYLE = {
  mini: { land: '#e9e2d0', lawn: '#c3d2a0', wood: '#b2c791', works: '#e1dac8', water: '#8fb7c9', house: '#cfc3ac', mark: '#b4573a', train: '#9b9285', quay: '#d8cbb2', roads: ['#fff9ea', '#fff9ea', '#f6f0e0', '#f6f0e0'], tram: BLUE },
  map: { land: '#f5f3f3', lawn: '#d3f8e1', wood: '#c3f1d5', works: '#f8f1e2', water: '#90daee', house: '#e8e4e9', edge: '#d9d4dc', mark: '#dcd0ea', train: '#b7bdc8', quay: '#e6e2e8', roads: ['#a9bbd8', '#bccae0', '#d5dee7', '#e2e8ee'], tram: '#6aa9ff', street: '#5d6b7c', big: '#43536b', halo: 'rgba(255,255,255,.92)', part: '#3c4043', wet: '#2b7f99' },
  taxi: { land: '#f0f0f0', lawn: '#e9ede9', wood: '#e3eae3', works: '#eeeeee', water: '#d4e0e8', house: '#ededed', edge: '#cbcbcb', mark: '#e4dfcd', train: '#d6d6d6', quay: '#e6e6e6', roads: ['#d8d8d8', '#dddddd', '#e4e4e4', '#e8e8e8'], tram: '#d0d0d0', street: '#8d8d8d', big: '#777777', halo: 'rgba(255,255,255,.9)', part: '#7a7a7a', wet: '#8aa3b2' },
};
/** Which places are worth a pin first, when there is no room for all. */
const WORTH = { culture: 1.1, hotel: 1, market: 1, park: 1, church: .85, cafe: .8, sport: .6, fuel: .55, food: .5, pharmacy: .45, post: .4, study: .4, bank: .35, shop: .3, car: .2, care: .2 };
/** Where the name of the river stands: x, z, how it leans. */
const RIVER = [[150, -690, -.35], [600, -330, 1.25], [905, 60, .5]];

/** The lines and areas of the city, made once for every map there is. */
class Plan {
  constructor() {
    const river = this.river = new Path2D(); for (const [o, hs] of B.river) { flat(river, o); river.closePath(); for (const h of hs) { flat(river, h); river.closePath(); } }
    this.land = [0, 1, 2].map(k => { const p = new Path2D(); for (const [kind, a] of B.land) if ((kind === 1 ? 1 : [0, 3, 6, 7].includes(kind) ? 0 : 2) === k) { flat(p, a); p.closePath(); } return p; });
    const roads = new Map(); for (const e of B.edges) { const w = Math.max(3, Math.round(e.w * (e.rank < 5 ? 1.1 : .9) / 2) * 2), c = e.rank < 3 ? 0 : e.rank < 5 ? 1 : e.rank < 8 ? 2 : 3, k = `${c} ${w}`; let p = roads.get(k); if (!p) roads.set(k, p = new Path2D()); flat(p, e.p, 3); } this.roads = [...roads].map(([k, p]) => ({ c: +k[0], w: +k.slice(2), p })).sort((a, b) => b.c - a.c);
    this.rail = new Path2D(); for (const l of B.rail) flat(this.rail, l.p, 3); this.train = new Path2D(); for (const l of B.railway || []) flat(this.train, l, 2); this.marks = new Path2D(); for (const m of Object.values(B.marks)) if (m.r) { flat(this.marks, m.r); this.marks.closePath(); } this.homes = new Map(); this.quays = new Path2D(); for (const [out] of B.trains?.quay || []) { flat(this.quays, out); this.quays.closePath(); }
  }
  houses(key) { let p = this.homes.get(key); if (!p) { p = new Path2D(); for (const b of B.far[key].blocks) { flat(p, b.a); p.closePath(); } this.homes.set(key, p); } return p; }
  /** The same houses, one path for each line of the legend. */
  known(look, key) { const k = look + key; let l = this.homes.get(k); if (!l) { l = LOOKS[look].map(() => null); B.far[key].blocks.forEach((b, n) => { const p = l[rankOf(look, key, n)] ||= new Path2D(); flat(p, b.a); p.closePath(); }); this.homes.set(k, l); } return l; }
  /** The city itself, in metres: the caller has set the scale k (pixels in a metre) and shows x0..x1, z0..z1. */
  city(g, k, x0, z0, x1, z1, S = STYLE.mini, look = null, d = 1) {
    g.fillStyle = S.land; g.fillRect(x0, z0, x1 - x0, z1 - z0); g.lineCap = g.lineJoin = 'round'; for (const [i, c] of [[2, S.works], [0, S.lawn], [1, S.wood]]) { g.fillStyle = c; g.fill(this.land[i]); } g.fillStyle = S.water; g.fill(this.river, 'evenodd');
    if (k > .12 * d || look) { const edge = S.edge && k > .5 * d; g.lineWidth = d / k; g.strokeStyle = S.edge; g.fillStyle = S.house; for (const key in B.far) { const [i, j] = key.split('_').map(Number), T = B.tile; if (i * T < x1 && (i + 1) * T > x0 && j * T < z1 && (j + 1) * T > z0) { if (look) this.known(look, key).forEach((p, r) => { if (p) { g.fillStyle = LOOKS[look][r][0]; g.fill(p); } }); else { g.fill(this.houses(key)); if (edge) g.stroke(this.houses(key)); } } } g.fillStyle = look ? LOOKS[look][0][0] : S.mark; g.fill(this.marks); }
    g.lineWidth = Math.max(1.6, .9 * d / k); g.strokeStyle = S.train; g.stroke(this.train); g.fillStyle = S.quay; g.fill(this.quays); for (const r of this.roads) { if (r.c > 1 && k < .1 * d && r.w < 5 || r.c > 2 && k < .2 * d) continue; g.lineWidth = Math.max(r.w, [2.4, 1.6, .8, .7][r.c] * d / k); g.strokeStyle = S.roads[r.c]; g.stroke(r.p); } g.lineWidth = Math.max(1.4, d / k); g.strokeStyle = S.tram; g.stroke(this.rail);
  }
}
let plan = null; const thePlan = () => plan ||= new Plan();

// --- what is written on it
/** Words and pins that never lie on each other: whoever comes first has the place. */
class Room {
  constructor(W, H) { this.W = W; this.H = H; this.l = new Map(); }
  cells(q, f) { for (let i = Math.floor(q[0] / 128); i <= Math.floor(q[2] / 128); i++) for (let j = Math.floor(q[1] / 128); j <= Math.floor(q[3] / 128); j++) if (f(`${i} ${j}`)) return true; return false; }
  free(q) { return q[2] > 0 && q[3] > 0 && q[0] < this.W && q[1] < this.H && !this.cells(q, k => this.l.get(k)?.some(p => p[0] < q[2] && p[2] > q[0] && p[1] < q[3] && p[3] > q[1])); }
  take(q) { this.cells(q, k => { const l = this.l.get(k); if (l) l.push(q); else this.l.set(k, [q]); }); }
}
/** A long name goes into two lines, broken near its middle. */
const parts = s => { if (s.length < 15) return [s]; let best = -1; for (let i = 0; i < s.length; i++) if (s[i] === ' ' && Math.abs(i - s.length / 2) < Math.abs(best - s.length / 2)) best = i; return best < 3 || best > s.length - 3 ? [s] : [s.slice(0, best), s.slice(best + 1)]; };
const FONT = '"Google Sans", Roboto, system-ui, -apple-system, sans-serif', QUIET = { cafe: '#cf9a70', food: '#6fa3cf', shop: '#6fa3cf', market: '#6fa3cf', hotel: '#c79ab9', culture: '#ab93cf', pharmacy: '#d68b95', park: '#8fb596' };
const inked = (g, l, x, y, size, c, halo, align) => { g.textAlign = align; g.lineJoin = 'round'; g.lineWidth = size * .3; g.strokeStyle = halo; g.fillStyle = c; for (const f of ['strokeText', 'fillText']) l.forEach((s, i) => g[f](s, x, y + i * size * 1.12)); };
/** One pin of the map app: a coloured disc with a white picture on a little foot, its tip in the place itself. Kept as a picture. */
const pins = new Map(); const pinOf = (kind, d, on = true, r = 11, hue = on ? HUE[kind] : '#a9b1ba') => { const k = `${kind} ${d} ${hue} ${r}`; let c = pins.get(k); if (!c) { let g; [c, g] = canvas(Math.ceil((r * 2 + 8) * d), Math.ceil((r * 2 + 14) * d)); g.scale(d, d); g.translate(r + 4, r + 3); g.shadowColor = 'rgba(40,40,60,.35)'; g.shadowBlur = 3 * d; g.shadowOffsetY = d; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, r + 1.5, 0, 7); g.moveTo(-4.500, r - 1); g.lineTo(0, r + 7); g.lineTo(4.500, r - 1); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = hue; g.beginPath(); g.arc(0, 0, r, 0, 7); g.moveTo(-3, r - 1); g.lineTo(0, r + 4.500); g.lineTo(3, r - 1); g.fill(); g.fillStyle = '#fff'; const s = r * 1.36 / 24; g.scale(s, s); g.translate(-12, -12); g.fill(shape(kind), 'evenodd'); pins.set(k, c); } return c; };
/** A box with round corners. Firefox has a roundRect() of its own only since 112. */
const rounded = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const stopOf = (kind, d) => { const k = `stop ${kind} ${d}`; let c = pins.get(k); if (!c) { let g; [c, g] = canvas(Math.ceil(18 * d)); g.scale(d, d); g.fillStyle = '#fff'; rounded(g, 0, 0, 18, 18, 5); g.fill(); g.fillStyle = '#5c7186'; rounded(g, 1.500, 1.500, 15, 15, 4); g.fill(); g.fillStyle = '#fff'; g.translate(3.200, 3.200); g.scale(11.600 / 24, 11.600 / 24); g.fill(shape(kind), 'evenodd'); pins.set(k, c); } return c; };
/** The red pin of a mark. */
export const drop = (g, x, y, d, c = '#ea4335', dot = '#a50e0e') => { g.save(); g.translate(x, y); g.scale(d, d); g.fillStyle = 'rgba(30,30,40,.25)'; g.beginPath(); g.ellipse(0, 0, 6, 2.400, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-3, -9, -12, -13, -12, -23); g.arc(0, -23, 12, Math.PI, 0); g.bezierCurveTo(12, -13, 3, -9, 0, 0); g.fillStyle = c; g.fill(); g.lineWidth = 1.200; g.strokeStyle = '#fff'; g.stroke(); g.beginPath(); g.arc(0, -23, 4.300, 0, 7); g.fillStyle = dot; g.fill(); g.restore(); };
/** Where one stands: the blue dot of every map app, with the light of the way one looks. */
export const here = (g, x, y, a, d) => { g.save(); g.translate(x, y); g.scale(d, d); if (a !== null) { g.save(); g.rotate(Math.PI - a); const l = g.createRadialGradient(0, 0, 6, 0, 0, 42); l.addColorStop(0, 'rgba(66,133,244,.55)'); l.addColorStop(1, 'rgba(66,133,244,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 42, -Math.PI / 2 - .5, -Math.PI / 2 + .5); g.fill(); g.restore(); } g.fillStyle = 'rgba(66,133,244,.16)'; g.beginPath(); g.arc(0, 0, 19, 0, 7); g.fill(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 4 * d; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 9.500, 0, 7); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#4285f4'; g.beginPath(); g.arc(0, 0, 6.800, 0, 7); g.fill(); g.restore(); };
/** A car from above, yellow as a taxi of the app: `long` pixels from end to end, its nose the way a. */
let yellow = null; export const cab = (g, x, y, a, long, at) => {
  if (!yellow) { const i = shot('cartop', at); if (!i) return pin(g, x, y, long * .22, '#ffd400', INK); const [c, q] = canvas(i.naturalWidth); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = '#ffd400'; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(i, 0, 0); yellow = c; }
  g.save(); g.translate(x, y); g.rotate(-a); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = long * .1; g.shadowOffsetY = long * .05; const s = long * 1.04; g.drawImage(yellow, -s / 2, -s / 2, s, s); g.restore();
};
/** The line of a way: a dark edge under a bright line, or beads for one who walks. `line`: [[x, z], ...] */
export const trace = (g, line, X, Z, d, c = '#1a73e8', edge = '#0b57d0', beads = false) => { if (line.length < 2) return; g.save(); g.lineJoin = g.lineCap = 'round'; g.beginPath(); line.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Z(z))); if (beads) { g.setLineDash([.01, 9.500 * d]); g.lineWidth = 7.500 * d; g.strokeStyle = '#fff'; g.stroke(); g.lineWidth = 5.500 * d; g.strokeStyle = c; g.stroke(); } else { g.lineWidth = 7 * d; g.strokeStyle = edge; g.stroke(); g.lineWidth = 4.500 * d; g.strokeStyle = c; g.stroke(); } g.restore(); };

/** The stops of the city: those of one name that stand together are one, with all their lines. */
let halts = null; export const STOPS = () => { if (halts) return halts; const by = new Map(); for (const l of B.transit) for (const s of l.stops) { if (s.x === undefined) continue; const list = by.get(s.name[0]) || by.set(s.name[0], []).get(s.name[0]); let h = list.find(h => Math.hypot(h.x - s.x, h.z - s.z) < 110); if (!h) list.push(h = { stop: true, name: s.name, x: s.x, z: s.z, lines: [] }); if (!h.lines.some(o => o.kind === l.kind && o.ref === l.ref)) h.lines.push({ kind: l.kind, ref: l.ref }); } halts = [...by.values()].flat(); const rank = { tram: 0, trolley: 1, bus: 2 }; for (const h of halts) { h.lines.sort((a, b) => rank[a.kind] - rank[b.kind] || parseInt(a.ref) - parseInt(b.ref)); h.kind = h.lines[0].kind === 'tram' ? 'tram' : 'bus'; } return halts.sort((a, b) => b.lines.length - a.lines.length); };
let ranked = null; const RANKED = () => ranked ||= [...B.poi].sort((a, b) => WORTH[b.kind] + rnd(b.i * 3.7) - WORTH[a.kind] - rnd(a.i * 3.7));
let longest = null; /* every street by the length of its pieces, the long ones first: names are written along them */ const STREETS = () => longest ||= B.edges.filter(e => e.name && e.len > 34 && B.names[e.name]?.[0]).sort((a, b) => a.rank - b.rank || b.len - a.len);
/** «вулиця Чорновола» is «вул. Чорновола» on a map. */
const brief = s => s.replace(/вулиця/i, 'вул.').replace(/проспект/i, 'просп.').replace(/провулок/i, 'пров.').replace(/ Street$/i, ' St').replace(/ street$/i, ' St').replace(/ Avenue$/i, ' Ave');

/** One map on one canvas. What stands still is painted once, wider than the screen, and only slides under the finger; what moves is drawn over it each time. */
export class Board {
  constructor(style, full = false) { this.S = STYLE[style]; this.full = full; this.cv = null; this.v = { x: 0, z: 0, k: .5 }; this.pad = [0, 0, 0, 0]; this.pic = null; this.look = null; this.only = null; this.hot = 0; this.shown = []; }
  get rect() { return this.cv.getBoundingClientRect(); }
  fit() { const { v } = this, r = this.rect, [x0, x1, z0, z1] = B.box, least = Math.max(r.width / (x1 - x0), r.height / (z1 - z0)); v.k = clamp(v.k, least, 2.6); const w = r.width / v.k / 2, h = r.height / v.k / 2; v.x = clamp(v.x, x0 + w, x1 - w); v.z = clamp(v.z, z0 + h, z1 - h); return r; }
  at(px, py) { const r = this.rect; return [this.v.x + (px - r.left - r.width / 2) / this.v.k, this.v.z + (py - r.top - r.height / 2) / this.v.k]; }
  zoom(f, px, py) { const [x, z] = px === undefined ? this.eye() : this.at(px, py), k = this.v.k; this.v.k *= f; this.fit(); const q = k / this.v.k; this.v.x = x + (this.v.x - x) * q; this.v.z = z + (this.v.z - z) * q; this.hot = performance.now() + 150; clearTimeout(this.wait); this.wait = setTimeout(() => { this.hot = 0; this.again?.(); }, 170); }
  /** The middle of what is not covered by the panels: `pad` says how many pixels they take at the top, right, bottom and left. */
  eye() { const [t, r, b, l] = this.pad, { v } = this; return [v.x + (l - r) / 2 / v.k, v.z + (t - b) / 2 / v.k]; }
  aim(x, z, k = this.v.k) { const [t, r, b, l] = this.pad, { v } = this; v.k = k; v.x = x - (l - r) / 2 / k; v.z = z - (t - b) / 2 / k; }
  /** So that all these points are seen. */
  show(list, most = 1.5) { const [t, r, b, l] = this.pad, q = this.rect, xs = list.map(p => p.x), zs = list.map(p => p.z), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs); this.aim((x0 + x1) / 2, (z0 + z1) / 2, Math.min(most, Math.max(40, q.width - l - r) / (x1 - x0 + 1), Math.max(40, q.height - t - b) / (z1 - z0 + 1))); }
  /** The still part under everything: { g, X, Z, d, W, H, k }, ready for what moves. */
  ground(game) {
    const { cv, v } = this, r = this.fit(), d = Math.min(2, devicePixelRatio || 1), W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const g = cv.getContext('2d'), k = v.k * d, key = `${this.look}|${this.only}|${W}|${H}|${this.full ? game.clock.h * 12 | 0 : 0}`; let p = this.pic; const M = .34;
    const off = p && (Math.abs(v.x - p.x) > W * M / p.k - 2 || Math.abs(v.z - p.z) > H * M / p.k - 2), scaled = p && Math.abs(k / p.k - 1) > 1e-3; if (!p || p.key !== key || !(performance.now() < this.hot) && (off || scaled)) p = this.paint(game, k, d, Math.ceil(W * (1 + 2 * M)), Math.ceil(H * (1 + 2 * M)), key);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = this.S.land; g.fillRect(0, 0, W, H); const q = k / p.k, w = p.c.width * q, h = p.c.height * q; g.drawImage(p.c, W / 2 + (p.x - v.x) * k - w / 2, H / 2 + (p.z - v.z) * k - h / 2, w, h); return { g, d, W, H, k, X: x => (x - v.x) * k + W / 2, Z: z => (z - v.z) * k + H / 2 };
  }
  paint(game, k, d, W, H, key) {
    const [c, g] = this.pic && this.pic.c.width === W && this.pic.c.height === H ? [this.pic.c, this.pic.g] : canvas(W, H), { v } = this, w = W / k / 2, h = H / k / 2; g.setTransform(k, 0, 0, k, W / 2 - v.x * k, H / 2 - v.z * k); thePlan().city(g, k, v.x - w, v.z - h, v.x + w, v.z + h, this.S, this.look, d); g.setTransform(1, 0, 0, 1, 0, 0); this.pic = { c, g, x: v.x, z: v.z, k, key }; this.words(game, g, k, d, W, H, x => (x - v.x) * k + W / 2, z => (z - v.z) * k + H / 2); return this.pic;
  }
  /** Names, pins, stops: everything that stands still and can be read. */
  words(game, g, k, d, W, H, X, Z) {
    const { S, v } = this, quiet = this.full === 'quiet', room = new Room(W, H), z = v.k, seen = (x, y, m = 90) => x > -m * d && y > -m * d && x < W + m * d && y < H + m * d, late = () => { this.pic = null; this.again?.(); }; this.shown = []; const set = (size, weight = 500, more = '') => { g.font = `${more}${weight} ${size * d}px ${FONT}`; };
    const wide = l => Math.max(...l.map(s => g.measureText(s).width)), word = (l, x, y, size, c, align = 'center') => { const w = wide(l), q = [align === 'center' ? x - w / 2 : align === 'left' ? x : x - w, y - size * d, align === 'center' ? x + w / 2 : align === 'left' ? x + w : x, y + ((l.length - 1) * 1.12 + .3) * size * d]; if (!room.free(q)) return false; room.take(q); inked(g, l, x, y, size * d, c, S.halo, align); return true; };
    if (this.full && !quiet && !this.look) for (const p of SIGHTS()) { // the sights: a star from afar, and from near the thing itself, as a toy on the map
      const x = X(p.x), y = Z(p.z); if (!seen(x, y)) continue; const i = z > .3 && shot(p.key, late), s = i ? clamp(34 + z * 26, 40, 72) * d : 0; if (this.only && this.only !== 'star') continue; if (i) { g.drawImage(i, x - s / 2, y - s * .72, s, s); room.take([x - s * .42, y - s * .66, x + s * .42, y + s * .24]); } else { const c = pinOf('star', d); g.drawImage(c, x - c.width / 2, y - c.height + 3 * d); room.take([x - 13 * d, y - 28 * d, x + 13 * d, y]); } this.shown.push({ sight: p, x: p.x, z: p.z, up: i ? s * .2 / d : 16, r: i ? s * .4 / d : 15 }); set(12.500, 600); word(parts(say(p.name)), x, y + (i ? s * .28 : 0) + 12 * d, 12.500, INKS.star);
    }
    if (z < 1.3) { set(z < .3 ? 14 : 15, 600); for (const p of B.district) { const x = X(p[2]), y = Z(p[3]); if (seen(x, y)) word([p[EN]], x, y, 15, S.part); } }
    if (z > .16) { set(13, 500, 'italic '); for (const [x, y, a] of RIVER) if (seen(X(x), Z(y))) { g.save(); g.translate(X(x), Z(y)); g.rotate(a); g.fillStyle = S.wet; g.textAlign = 'center'; g.fillText(EN ? 'Southern Buh' : 'Південний Буг', 0, 0); g.restore(); room.take([X(x) - 34 * d, Z(y) - 30 * d, X(x) + 34 * d, Z(y) + 30 * d]); } }
    const names = (from, to, size, weight, c) => { set(size, weight); const last = new Map(); for (const e of STREETS()) { if (e.rank < from || e.rank > to || e.len * k < 46 * d) continue; const q = along(e, e.len / 2), x = X(q.x), y = Z(q.z); if (!seen(x, y, 0)) continue; const s = brief(B.names[e.name][EN]), w = g.measureText(s).width; if (e.len * k < w * 1.02) continue; const was = last.get(e.name); if (was?.some(([a, b]) => Math.hypot(a - x, b - y) < 300 * d)) continue; /* a street that bends under its name is no place for it */ const A = along(e, Math.max(0, e.len / 2 - w / k / 2)), Z_ = along(e, Math.min(e.len, e.len / 2 + w / k / 2)); if (Math.hypot(A.x - Z_.x, A.z - Z_.z) * k < w * .96) continue; let a = Math.atan2(Z_.z - A.z, Z_.x - A.x); if (a > Math.PI / 2) a -= Math.PI; if (a < -Math.PI / 2) a += Math.PI; const n = Math.ceil(w / (9 * d)), l = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n - .5) * w, p = x + Math.cos(a) * t, o = y + Math.sin(a) * t, r = size * .55 * d; return [p - r, o - r, p + r, o + r]; }); if (!l.every(q => room.free(q))) continue; l.forEach(q => room.take(q)); (was || last.set(e.name, []).get(e.name)).push([x, y]); g.save(); g.translate((X(A.x) + X(Z_.x)) / 2, (Z(A.z) + Z(Z_.z)) / 2); g.rotate(a); inked(g, [s], 0, size * .34 * d, size * d, c, S.halo, 'center'); g.restore(); } };
    if (z > .2) names(0, 4, 12, 600, S.big);
    if (this.full && !this.look) {
      if (z > .42 && !quiet && (!this.only || this.only === 'stop')) for (const p of STOPS()) { const x = X(p.x), y = Z(p.z), q = [x - 11 * d, y - 11 * d, x + 11 * d, y + 11 * d]; if (!seen(x, y, 0) || !room.free(q)) continue; room.take(q); g.drawImage(stopOf(p.kind, d), x - 9 * d, y - 9 * d); this.shown.push({ stop: p, x: p.x, z: p.z, up: 0, r: 13 }); if (z > .95 || this.only) { set(11, 500); word(parts(say(p.name)), x + 13 * d, y + 4 * d, 11, '#465866', 'left'); } }
      const apart = new Room(W, H), gap = (quiet ? 46 : this.only ? 12 : z < .3 ? 36 : z < .8 ? 34 : 24) * d, rest = [];
      for (const p of RANKED()) { if (this.only && p.kind !== this.only || quiet && !QUIET[p.kind]) continue; const x = X(p.x), y = Z(p.z); if (!seen(x, y, 20)) continue; const q = [x - 13 * d, y - 28 * d, x + 13 * d, y + 2 * d], far = [x - gap, y - 13 * d - gap, x + gap, y - 13 * d + gap]; if (!apart.free(far) || !room.free(q)) { rest.push([p, x, y]); continue; } apart.take(far); room.take(q); const on = isOpen(p, game.clock), i = quiet ? pinOf(p.kind, d, true, 10, QUIET[p.kind]) : pinOf(p.kind, d, on); g.drawImage(i, x - i.width / 2, y - i.height + 3 * d); this.shown.push({ poi: p, x: p.x, z: p.z, up: 16, r: 15 });
        if (z > .3 || this.only) { set(11.500, 500); const l = parts(say(p.name)), c = quiet ? '#8e8e92' : on ? INKS[p.kind] : '#7b838c', m = y - (l.length > 1 ? 16 : 10) * d; word(l, x + 15 * d, m, 11.500, c, 'left') || word(l, x - 15 * d, m, 11.500, c, 'right') || word(l, x, y + 12 * d, 11.500, c); } }
      if (z > .75 && !quiet) for (const [p, x, y] of rest) { if (!room.free([x - 4 * d, y - 4 * d, x + 4 * d, y + 4 * d])) continue; g.beginPath(); g.arc(x, y, 2.800 * d, 0, 7); g.fillStyle = isOpen(p, game.clock) ? HUE[p.kind] : '#a9b1ba'; g.fill(); g.lineWidth = 1.100 * d; g.strokeStyle = '#fff'; g.stroke(); }
      if (z > .6 && !this.only && !quiet) for (const o of B.art) if (o.name[0]) { const x = X(o.x), y = Z(o.z), q = [x - 9 * d, y - 9 * d, x + 9 * d, y + 9 * d]; if (!seen(x, y, 0) || !room.free(q)) continue; room.take(q); const s = 13 * d / 24; g.save(); g.translate(x, y); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 9 * d, 0, 7); g.fill(); g.fillStyle = HUE[o.mural ? 'mural' : 'statue']; g.scale(s, s); g.translate(-12, -12); g.fill(shape(o.mural ? 'mural' : 'statue'), 'evenodd'); g.restore(); this.shown.push({ art: o, x: o.x, z: o.z, up: 0, r: 12 }); if (z > .9) { set(11, 500); word(parts(o.name[EN]), x + 11 * d, y + 3 * d, 11, INKS[o.mural ? 'mural' : 'statue'], 'left'); } }
    }
    if (z > .55) names(5, 7, 11, 500, S.street);
  }
}
/** The hands of a map: one finger or the button pulls it, two fingers or the wheel come closer, a tap says where. drop() lets go of everything: a canvas that is put on another screen never hears of the finger that leaves it. */
export const fingers = (cv, board, { moved, tapped, still }) => {
  const f = new Map(); let gone = 0, span = 0; cv.addEventListener('pointerdown', e => { if (e.isPrimary) f.clear(); /* the first finger: whatever was left here has long gone */ cv.setPointerCapture(e.pointerId); f.set(e.pointerId, [e.clientX, e.clientY]); if (f.size === 1) gone = 0; else gone = 99; span = 0; });
  cv.addEventListener('pointermove', e => { const p = f.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1], v = board.v; f.set(e.pointerId, [e.clientX, e.clientY]); gone += Math.abs(dx) + Math.abs(dy); if (gone < 7) return; v.x -= dx / v.k / f.size; v.z -= dy / v.k / f.size; if (f.size === 2) { const [a, b] = [...f.values()], l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (span) board.zoom(l / span, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); span = l; } moved(true); });
  const up = e => { if (!f.delete(e.pointerId)) return; span = 0; if (f.size) return; if (e.type === 'pointerup' && gone < 7) tapped(e.clientX, e.clientY); else still?.(); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('lostpointercapture', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); board.zoom(Math.exp(-e.deltaY * .0016), e.clientX, e.clientY); moved(false); still?.(); }, { passive: false }); return { drop: () => f.clear() };
};

export class Chart {
  constructor() { this.goal = null; this.sel = null; this.house = null; this.line = []; this.near = null; this.board = new Board('map', true); this.board.again = () => { if (this.game && this.cv?.offsetWidth) this.draw(this.game); }; }
  get v() { return this.board.v; } set v(v) { this.board.v = v; } get cv() { return this.board.cv; } set cv(c) { this.board.cv = c; } get look() { return this.board.look; } set look(l) { this.board.look = l; }
  /** What moves and what is marked, on the small map. */
  things(g, X, Z, r, game) {
    if (this.line.length) { g.beginPath(); this.line.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Z(z))); g.lineWidth = r * .8; g.strokeStyle = RED; g.lineJoin = 'round'; g.stroke(); }
    this.trains(g, X, Z, r * .62, game, INK);
    for (const b of game.loose) if (b.kind === 'boat') pin(g, X(b.x), Z(b.z), r * .72, '#2b6f94', PAPER); else if (b.kind === 'bike' ? !b.mine && b !== game.ride : false) pin(g, X(b.x), Z(b.z), r * .42, '#6c6252', PAPER); else if (b.mine && b !== game.ride) pin(g, X(b.x), Z(b.z), r * .72, INK, PAPER); for (const b of game.trams) if (b !== game.ride) pin(g, X(b.x), Z(b.z), r * (b.kind === 'tram' ? .72 : .6), LINE[b.kind], '#fff'); if (game.taxi.car) pin(g, X(game.taxi.car.x), Z(game.taxi.car.z), r * .85, '#ffc21a', INK); if (this.goal) pin(g, X(this.goal.x), Z(this.goal.z), r * 1.15, RED, PAPER);
  }
  trains(g, X, Z, w, game, c) { for (const t of game.trains) { const l = B.track[t.track], n = Math.ceil(t.len / 30); g.beginPath(); for (let i = 0; i <= n; i++) { const s = t.s - t.len * i / n; if (s < 0 || s > l.len) continue; const p = along(l, s); g.lineTo(X(p.x), Z(p.z)); } g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'round'; g.strokeStyle = c; g.stroke(); } }
  mini(cv, game, heading) {
    const g = cv.getContext('2d'), m = game.me, s = cv.width, z = 1.05 * s / 230, N = 900, S = N / z; // a square of the map around us is kept as a picture
    if (!this.near || Math.hypot(m.x - this.near.x, m.z - this.near.z) > S / 2 - 165) { const [c, q] = this.near ? [this.near.c, this.near.g] : canvas(N); this.near = { c, g: q, x: m.x, z: m.z }; q.setTransform(z, 0, 0, z, N / 2 - m.x * z, N / 2 - m.z * z); thePlan().city(q, z, m.x - S / 2, m.z - S / 2, m.x + S / 2, m.z + S / 2); }
    g.clearRect(0, 0, s, s); g.save(); g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 2, 0, 7); g.clip(); g.fillStyle = '#d9d2c2'; g.fillRect(0, 0, s, s); g.translate(s / 2, s * .62); g.scale(z, z); g.rotate(heading + Math.PI); g.drawImage(this.near.c, this.near.x - S / 2 - m.x, this.near.z - S / 2 - m.z, S, S); this.things(g, x => x - m.x, y => y - m.z, 6.4, game); arrow(g, -m.a - Math.PI, 1); g.restore();
    const n = this.goal; if (n) { const d = Math.atan2(n.x - m.x, n.z - m.z), l = Math.hypot(n.x - m.x, n.z - m.z); if (l > 90) { g.save(); g.translate(s / 2, s / 2); g.rotate(heading - d); g.beginPath(); g.moveTo(0, -s / 2 + 3); g.lineTo(s * .05, -s / 2 + s * .09); g.lineTo(-s * .05, -s / 2 + s * .09); g.closePath(); g.fillStyle = RED; g.fill(); g.restore(); } }
  }
  /** Finds the way to the mark again; says when we are there. */
  way(game) { const n = this.goal, m = game.me; if (!n) { this.line = []; return false; } const d = Math.hypot(n.x - m.x, n.z - m.z); if (d < 16) { this.goal = null; this.line = []; return true; } if (game.ride?.cab) { this.line = game.taxi.path(); return false; } this.line = game.ride?.kind === 'boat' || liner(game.ride) || !game.ride && d < 12 || game.ride && d < 45 ? [] : game.ride ? route(m, n, false) : this.foot(m, n); if (this.line.against) this.line = []; return false; }
  /** On foot: across squares and yards when the mark is near and the streets go round. What was found is kept and grows shorter as one walks; it is looked for again only by one who has left it. */
  foot(m, n) {
    const f = this.found; if (f?.n === n && f.line) { let best = null; f.line.forEach((a, i) => { const b = f.line[i + 1]; if (!b) return; const X = b[0] - a[0], Z = b[1] - a[1], t = clamp(((m.x - a[0]) * X + (m.z - a[1]) * Z) / (X * X + Z * Z || 1), 0, 1), x = a[0] + X * t, z = a[1] + Z * t, d = Math.hypot(x - m.x, z - m.z); if (!best || d <= best.d) best = { d, i, x, z }; }); if (best && best.d < 9) { const l = f.line.slice(best.i + 1), to = (x, z) => inside(m.x, m.z) || straightOn(m.x, m.z, x, z); if (to(...l[0])) return [[m.x, m.z], ...l]; if (to(best.x, best.z)) return [[m.x, m.z], [best.x, best.z], ...l]; } } // straight on, or first back to the line; with a wall in between it is looked for again
    const street = route(m, n, true), long = l => l.length ? l.reduce((s, p, i) => s + Math.hypot(p[0] - (i ? l[i - 1][0] : m.x), p[1] - (i ? l[i - 1][1] : m.z)), 0) + Math.hypot(n.x - l.at(-1)[0], n.z - l.at(-1)[1]) : 1e9; if (f?.n === n && !f.line && Math.hypot(f.x - m.x, f.z - m.z) < 60) return street; const line = stroll(m, n), good = line && long(line) < long(street) * .85; this.found = { n, x: m.x, z: m.z, line: good ? line : null }; return good ? line : street;
  }
  mark(to, game) { this.goal = to; this.way(game); }
  /** The place whose dot lies under a point of the big map: the nearest within 15 pixels, or null. Nothing while the dots are not shown. */
  pick(x, z) { const k = this.v.k; if (k < DOTS) return null; let best = null; for (const p of B.poi) { const l = Math.hypot(p.x - x, p.z - z); if (l * k < 15 && (!best || l < best.l)) best = { l, p }; } return best?.p || null; }
  /** What one touched on the screen: { sight }, { stop }, { art }, { poi } or null. A pin counts where its disc is, not only at its tip. */
  hit(px, py) { const r = this.board.rect, { v } = this; let best = null; for (const s of this.board.shown) { const x = (s.x - v.x) * v.k + r.width / 2 + r.left, y = (s.z - v.z) * v.k + r.height / 2 + r.top, l = Math.min(Math.hypot(px - x, py - y + s.up), Math.hypot(px - x, py - y) + 4) / s.r; if (l < 1 && (!best || l < best.l)) best = { l, s }; } if (best) return best.s; if (v.k < .5 || this.board.only) return null; const p = this.pick(...this.board.at(px, py)); return p ? { poi: p, x: p.x, z: p.z } : null; }

  // --- the big one
  open(cv, game) { this.cv = cv; const r = cv.getBoundingClientRect(), [t, q, b, l] = this.board.pad; this.v.k = Math.max(160, Math.min(r.width - l - q, r.height - t - b)) / 620; this.board.aim(game.me.x, game.me.z); this.draw(game); }
  fit() { return this.board.fit(); } at(px, py) { return this.board.at(px, py); } zoom(f, px, py) { this.board.zoom(f, px, py); }
  draw(game) {
    this.game = game; const { g, X, Z, d, k } = this.board.ground(game), z = this.v.k, late = this.board.again; if (this.look && this.house) { g.setTransform(k, 0, 0, k, X(0), Z(0)); g.beginPath(); flat(g, this.house.b.a); g.closePath(); g.lineWidth = 3 * d / k; g.strokeStyle = INK; g.stroke(); g.setTransform(1, 0, 0, 1, 0, 0); }
    this.trains(g, X, Z, Math.max(4 * d, 3 * k), game, '#3f4a5a'); trace(g, this.line, X, Z, d, '#1a73e8', '#0b57d0', !game.ride);
    const disc = (b, kind, c, r) => { const x = X(b.x), y = Z(b.z), s = r * 1.4 / 24 * d; g.save(); g.translate(x, y); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, (r + 1.500) * d, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r * d, 0, 7); g.fill(); g.fillStyle = '#fff'; g.scale(s, s); g.translate(-12, -12); g.fill(shape(kind), 'evenodd'); g.restore(); };
    for (const b of game.loose) if (b === game.ride) continue; else if (b.kind === 'boat') disc(b, 'boat', '#2b86a8', 8); else if (b.kind === 'bike') { if (b.mine || z > .5) disc(b, 'bike', '#5c7186', 7); } else if (b.mine) disc(b, 'car', '#1a73e8', 9);
    for (const b of game.trams) { if (b === game.ride) continue; const x = X(b.x), y = Z(b.z), c = LINE[b.kind]; if (z < .4) { pin(g, x, y, 3.400 * d, c, '#fff'); continue; } const s = String(B.transit[b.line]?.ref ?? ''); g.font = `700 ${10.500 * d}px ${FONT}`; const w = Math.max(16, g.measureText(s).width / d + 9) * d; g.fillStyle = '#fff'; rounded(g, x - w / 2 - 1.500 * d, y - 9.500 * d, w + 3 * d, 19 * d, 6 * d); g.fill(); g.fillStyle = c; rounded(g, x - w / 2, y - 8 * d, w, 16 * d, 5 * d); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(s, x, y + 3.700 * d); }
    const c = game.taxi.car; if (c && c !== game.ride) cab(g, X(c.x), Z(c.z), c.a, clamp(9 * k, 26 * d, 44 * d), late); const p = this.sel; if (p?.poi) { const i = pinOf(p.poi.kind, d, true, 17); g.drawImage(i, X(p.x) - i.width / 2, Z(p.z) - i.height + 3 * d); } if (this.goal && !p?.poi) drop(g, X(this.goal.x), Z(this.goal.z), d); if (game.ride?.cab) cab(g, X(game.ride.x), Z(game.ride.z), game.ride.a, clamp(9 * k, 30 * d, 48 * d), late); else here(g, X(game.me.x), Z(game.me.z), game.me.a, d);
  }
}
