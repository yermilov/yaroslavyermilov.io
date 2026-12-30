// The map: small and round in the corner, or the whole city to move, enlarge and set a mark on.
import { B, along, clamp } from './world.js';
import { liner, route } from './sim.js';
import { SIGHTS } from './talk.js';
import { canvas } from './kit.js';
import { EN, say } from './words.js';
import { crowd, level } from './hours.js';
import { LOOKS, rankOf } from './truth.js';

const flat = (p, a, st = 2) => { for (let i = 0; i < a.length; i += st) p[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); }, INK = '#23211d', PAPER = '#fffaf0', RED = '#d8512f', BLUE = '#1f63ae', OPEN = '#b9722a', SHUT = '#9b9285', DOTS = .25, LINE = { tram: BLUE, trolley: '#2f7d55', bus: '#c08a1e' };
const pin = (g, x, y, r, f, s) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); g.lineWidth = r * .32; g.strokeStyle = s; g.stroke(); };
const arrow = (g, a, k) => { g.save(); g.rotate(a); g.scale(k, k); g.beginPath(); g.moveTo(0, -11); g.lineTo(8, 9); g.lineTo(0, 4.5); g.lineTo(-8, 9); g.closePath(); g.fillStyle = INK; g.fill(); g.lineWidth = 2.2; g.strokeStyle = PAPER; g.stroke(); g.restore(); };

export class Chart {
  constructor() {
    this.goal = null; this.sel = null; this.look = null; this.house = null; this.line = []; this.v = null; this.near = null; const river = this.river = new Path2D(); for (const [o, hs] of B.river) { flat(river, o); river.closePath(); for (const h of hs) { flat(river, h); river.closePath(); } }
    this.land = [0, 1, 2].map(k => { const p = new Path2D(); for (const [kind, a] of B.land) if ((kind === 1 ? 1 : [0, 3, 6, 7].includes(kind) ? 0 : 2) === k) { flat(p, a); p.closePath(); } return p; });
    this.roads = new Map(); for (const e of B.edges) { const w = Math.max(3, Math.round(e.w * (e.rank < 5 ? 1.1 : .9) / 2) * 2), k = `${e.rank < 5 ? 0 : 1} ${w}`; let p = this.roads.get(k); if (!p) this.roads.set(k, p = new Path2D()); flat(p, e.p, 3); } this.roads = [...this.roads].map(([k, p]) => ({ main: k[0] === '0', w: +k.slice(2), p })).sort((a, b) => a.main - b.main);
    this.rail = new Path2D(); for (const l of B.rail) flat(this.rail, l.p, 3); this.train = new Path2D(); for (const l of B.railway || []) flat(this.train, l, 2); this.marks = new Path2D(); for (const m of Object.values(B.marks)) if (m.r) { flat(this.marks, m.r); this.marks.closePath(); } this.homes = new Map(); this.quays = new Path2D(); for (const [out] of B.trains?.quay || []) { flat(this.quays, out); this.quays.closePath(); }
  }
  houses(key) { let p = this.homes.get(key); if (!p) { p = new Path2D(); for (const b of B.far[key].blocks) { flat(p, b.a); p.closePath(); } this.homes.set(key, p); } return p; }
  /** The same houses, one path for each line of the legend. */
  known(key) { const k = this.look + key; let l = this.homes.get(k); if (!l) { l = LOOKS[this.look].map(() => null); B.far[key].blocks.forEach((b, n) => { const p = l[rankOf(this.look, key, n)] ||= new Path2D(); flat(p, b.a); p.closePath(); }); this.homes.set(k, l); } return l; }
  /** The city itself, in metres: the caller has set the scale k (pixels in a metre) and shows x0..x1, z0..z1. */
  city(g, k, x0, z0, x1, z1, look = null) {
    g.fillStyle = '#e9e2d0'; g.fillRect(x0, z0, x1 - x0, z1 - z0); g.lineCap = g.lineJoin = 'round'; for (const [i, c] of [[2, '#e1dac8'], [0, '#c3d2a0'], [1, '#b2c791']]) { g.fillStyle = c; g.fill(this.land[i]); } g.fillStyle = '#8fb7c9'; g.fill(this.river, 'evenodd');
    if (k > .12 || look) { g.fillStyle = '#cfc3ac'; for (const key in B.far) { const [i, j] = key.split('_').map(Number), T = B.tile; if (i * T < x1 && (i + 1) * T > x0 && j * T < z1 && (j + 1) * T > z0) { if (look) this.known(key).forEach((p, r) => { if (p) { g.fillStyle = LOOKS[look][r][0]; g.fill(p); } }); else g.fill(this.houses(key)); } } g.fillStyle = look ? LOOKS[look][0][0] : '#b4573a'; g.fill(this.marks); }
    g.lineWidth = Math.max(1.6, .9 / k); g.strokeStyle = '#9b9285'; g.stroke(this.train); g.fillStyle = '#d8cbb2'; g.fill(this.quays); for (const r of this.roads) { if (!r.main && k < .1 && r.w < 5) continue; g.lineWidth = Math.max(r.w, (r.main ? 1.6 : .7) / k); g.strokeStyle = r.main ? '#fff9ea' : '#f6f0e0'; g.stroke(r.p); } g.lineWidth = Math.max(1.4, 1 / k); g.strokeStyle = BLUE; g.stroke(this.rail);
  }
  /** What moves and what is marked. */
  things(g, X, Z, r, game) {
    if (this.line.length) { g.beginPath(); this.line.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Z(z))); g.lineWidth = r * .8; g.strokeStyle = RED; g.lineJoin = 'round'; g.stroke(); }
    for (const t of game.trains) { const l = B.track[t.track], n = Math.ceil(t.len / 30); g.beginPath(); for (let i = 0; i <= n; i++) { const s = t.s - t.len * i / n; if (s < 0 || s > l.len) continue; const p = along(l, s); g.lineTo(X(p.x), Z(p.z)); } g.lineWidth = r * .62; g.lineCap = 'butt'; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); }
    for (const b of game.loose) if (b.kind === 'boat') pin(g, X(b.x), Z(b.z), r * .72, '#2b6f94', PAPER); else if (b.kind === 'bike' ? !b.mine && b !== game.ride : false) pin(g, X(b.x), Z(b.z), r * .42, '#6c6252', PAPER); else if (b.mine && b !== game.ride) pin(g, X(b.x), Z(b.z), r * .72, INK, PAPER); for (const b of game.trams) if (b !== game.ride) pin(g, X(b.x), Z(b.z), r * (b.kind === 'tram' ? .72 : .6), LINE[b.kind], '#fff'); if (game.taxi.car) pin(g, X(game.taxi.car.x), Z(game.taxi.car.z), r * .85, '#ffc21a', INK); if (this.goal) pin(g, X(this.goal.x), Z(this.goal.z), r * 1.15, RED, PAPER);
  }
  mini(cv, game, heading) {
    const g = cv.getContext('2d'), m = game.me, s = cv.width, z = 1.05 * s / 230, N = 900, S = N / z; // a square of the map around us is kept as a picture
    if (!this.near || Math.hypot(m.x - this.near.x, m.z - this.near.z) > S / 2 - 165) { const [c, q] = this.near ? [this.near.c, this.near.g] : canvas(N); this.near = { c, g: q, x: m.x, z: m.z }; q.setTransform(z, 0, 0, z, N / 2 - m.x * z, N / 2 - m.z * z); this.city(q, z, m.x - S / 2, m.z - S / 2, m.x + S / 2, m.z + S / 2); }
    g.clearRect(0, 0, s, s); g.save(); g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 2, 0, 7); g.clip(); g.fillStyle = '#d9d2c2'; g.fillRect(0, 0, s, s); g.translate(s / 2, s * .62); g.scale(z, z); g.rotate(heading + Math.PI); g.drawImage(this.near.c, this.near.x - S / 2 - m.x, this.near.z - S / 2 - m.z, S, S); this.things(g, x => x - m.x, y => y - m.z, 6.4, game); arrow(g, -m.a - Math.PI, 1); g.restore();
    const n = this.goal; if (n) { const d = Math.atan2(n.x - m.x, n.z - m.z), l = Math.hypot(n.x - m.x, n.z - m.z); if (l > 90) { g.save(); g.translate(s / 2, s / 2); g.rotate(heading - d); g.beginPath(); g.moveTo(0, -s / 2 + 3); g.lineTo(s * .05, -s / 2 + s * .09); g.lineTo(-s * .05, -s / 2 + s * .09); g.closePath(); g.fillStyle = RED; g.fill(); g.restore(); } }
  }
  /** Finds the way to the mark again; says when we are there. */
  way(game) { const n = this.goal, m = game.me; if (!n) { this.line = []; return false; } const d = Math.hypot(n.x - m.x, n.z - m.z); if (d < 16) { this.goal = null; this.line = []; return true; } if (game.ride?.cab) { this.line = game.taxi.path(); return false; } this.line = game.ride?.kind === 'boat' || liner(game.ride) || d < 45 ? [] : route(m, n, !game.ride); if (this.line.against) this.line = []; return false; }
  mark(to, game) { this.goal = to; this.way(game); }
  /** The place whose dot lies under a point of the big map: the nearest within 15 pixels, or null. Nothing while the dots are not shown. */
  pick(x, z) { const k = this.v.k; if (k < DOTS) return null; let best = null; for (const p of B.poi) { const l = Math.hypot(p.x - x, p.z - z); if (l * k < 15 && (!best || l < best.l)) best = { l, p }; } return best?.p || null; }
  /** A dot for every place: brown when it is open, the bigger the fuller it is by our estimate; a pale ring when it is shut. */
  places(g, X, Z, d, W, H, game) {
    const k = this.v.k; if (k < DOTS) return; const r = clamp(k * 4.6, 1.5, 3.1) * d, c = game.clock, w = game.sky;
    for (const p of B.poi) { const x = X(p.x), y = Z(p.z); if (x < -9 || y < -9 || x > W + 9 || y > H + 9) continue; const lv = level(crowd(p, c, w)); g.beginPath(); g.arc(x, y, lv ? r * (.72 + .2 * lv) : r * .78, 0, 7); g.fillStyle = lv ? OPEN : PAPER; g.fill(); g.lineWidth = d * (lv ? .7 : .9); g.strokeStyle = lv ? PAPER : SHUT; g.stroke(); }
    const p = this.sel; if (p) { g.beginPath(); g.arc(X(p.x), Z(p.z), r * 1.35 + 3.5 * d, 0, 7); g.lineWidth = 2.2 * d; g.strokeStyle = INK; g.stroke(); }
  }

  // --- the big one
  open(cv, game) { this.cv = cv; const r = cv.getBoundingClientRect(); this.v = { x: game.me.x, z: game.me.z, k: Math.max(r.width / 2600, r.height / 2600) }; this.draw(game); }
  fit() { const { v, cv } = this, r = cv.getBoundingClientRect(), [x0, x1, z0, z1] = B.box, least = Math.min(r.width / (x1 - x0), r.height / (z1 - z0)); v.k = clamp(v.k, least, 1.6); const w = r.width / v.k / 2, h = r.height / v.k / 2; v.x = w * 2 >= x1 - x0 ? (x0 + x1) / 2 : clamp(v.x, x0 + w, x1 - w); v.z = h * 2 >= z1 - z0 ? (z0 + z1) / 2 : clamp(v.z, z0 + h, z1 - h); return r; }
  at(px, py) { const r = this.cv.getBoundingClientRect(); return [this.v.x + (px - r.left - r.width / 2) / this.v.k, this.v.z + (py - r.top - r.height / 2) / this.v.k]; }
  zoom(f, px, py) { const [x, z] = px === undefined ? [this.v.x, this.v.z] : this.at(px, py), k = this.v.k; this.v.k *= f; this.fit(); const q = k / this.v.k; this.v.x = x + (this.v.x - x) * q; this.v.z = z + (this.v.z - z) * q; }
  draw(game) {
    const { cv, v } = this, r = this.fit(), d = Math.min(2, devicePixelRatio || 1), W = cv.width = Math.round(r.width * d), H = cv.height = Math.round(r.height * d), g = cv.getContext('2d'), k = v.k * d, X = x => (x - v.x) * k + W / 2, Z = z => (z - v.z) * k + H / 2, w = W / k / 2, h = H / k / 2; g.fillStyle = '#ded6c5'; g.fillRect(0, 0, W, H); g.setTransform(k, 0, 0, k, W / 2 - v.x * k, H / 2 - v.z * k); this.city(g, k, v.x - w, v.z - h, v.x + w, v.z + h, this.look); if (this.look && this.house) { g.beginPath(); flat(g, this.house.b.a); g.closePath(); g.lineWidth = 3 * d / k; g.strokeStyle = INK; g.stroke(); } g.setTransform(1, 0, 0, 1, 0, 0); if (!this.look) this.places(g, X, Z, d, W, H, game); this.things(g, X, Z, 7 * d, game);
    const said = [], word = (s, x, y, size, c, weight = 650) => { g.font = `${weight} ${size * d}px ui-sans-serif, system-ui, sans-serif`; const l = g.measureText(s).width / 2 + 6 * d, q = [x - l, y - size * d, x + l, y + size * .5 * d]; if (q[2] < 0 || q[0] > W || q[3] < 0 || q[1] > H || said.some(p => p[0] < q[2] && p[2] > q[0] && p[1] < q[3] && p[3] > q[1])) return; said.push(q); g.textAlign = 'center'; g.lineWidth = 4 * d; g.lineJoin = 'round'; g.strokeStyle = PAPER; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); };
    if (this.sel && !this.look) word(say(this.sel.name), X(this.sel.x), Z(this.sel.z) - 11 * d, 12, INK, 700); if (v.k > .22) for (const p of SIGHTS()) word(say(p.name), X(p.x), Z(p.z), 13, '#8c3218'); for (const p of B.district) word(p[EN], X(p[2]), Z(p[3]), 14, INK, 700); if (v.k > .5) { for (const o of B.art) if (o.name[0]) word(o.name[EN], X(o.x), Z(o.z) - 7 * d, 11, o.mural ? '#2f6b7a' : '#7a5a2c', 600); const seen = new Map(); for (const e of B.edges) if (e.name && e.len > 70 && B.names[e.name]?.[0]) { const q = seen.get(e.name); if (!q || e.len > q.len) seen.set(e.name, e); } for (const e of seen.values()) { const q = along(e, e.len / 2); word(B.names[e.name][EN], X(q.x), Z(q.z), 11, '#5b544a', 550); } }
    if (v.k > 1.05 && !this.look) for (const p of B.poi) { const x = X(p.x), y = Z(p.z); if (p !== this.sel && x > -80 * d && y > 0 && x < W + 80 * d && y < H + 20 * d) word(say(p.name), x, y - 8 * d, 10, '#6e5a44', 550); }
    g.save(); g.translate(X(game.me.x), Z(game.me.z)); arrow(g, Math.PI - game.me.a, d * 1.15); g.restore();
  }
}
