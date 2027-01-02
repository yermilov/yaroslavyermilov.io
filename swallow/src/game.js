// The rules, at a fixed step. No picture, no clock and no chance in here except the seed: the same keys give the same evening.
import { clamp, mix, rng, solid, away, clear, open, ground, plants, wet, EDGE, NEST, DOOR, OUT, PERCH, MOTES, GATES } from './world.js';
export const DT = 1 / 120, TIME = 100, CAP = 16, CHICKS = 4, NEED = 22;
/** What a full beak is worth on top: the reason to stay out a little longer. */
export const extra = n => n >= CAP ? 8 : n >= 12 ? 4 : n >= 8 ? 2 : 0;
export const TUNE = {
  glide: 3.4, fast: 8.2, flick: .34, // m/s with the wings open and folded; the share of it a hard turn takes
  turn: 3.0, turnFast: 1.05,        // rad/s, the same two
  heavy: .30,                       // how much of the turning a full beak takes away
  tire: 1 / 3.4, rest: 1 / 11,      // folding costs strength, gliding gives it back, the puddle gives it all
  shy: 5.5, reach: .40, body: .12, hurt: 1.15, // instinct: how hard open wings turn from a wall ahead; m, m, and m/s into a wall that still counts as brushing it
};
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

// ---------- cars: they come by, they do not look out for birds. The near lane drives towards the sun, the far one away from it.
export const KIND = { car: { l: 4.05, w: 1.62, h: 1.42, v: 13.5 }, bus: { l: 7.3, w: 2.44, h: 2.86, v: 11 } };
export const LANE = { near: { z: 3.55, d: -1 }, far: { z: 6.45, d: 1 } }, STOP = 1.6, BRAKE = 2.4, busStops = TIME - 3;
export function carAt(c, t) {
  const k = KIND[c.kind], L = LANE[c.lane]; let x;
  if (c.kind === 'car') x = L.d * (k.v * (t - c.t));              // passes the shelter at c.t
  else { const tb = k.v / BRAKE, left = Math.max(0, c.t - t); x = STOP - L.d * (left > tb ? k.v * tb / 2 + k.v * (left - tb) : BRAKE * left * left / 2); }
  return { x, z: L.z, l: k.l / 2, w: k.w / 2, h: k.h, d: L.d, kind: c.kind, v: c.kind === 'car' ? k.v : Math.min(k.v, BRAKE * Math.max(0, c.t - t)) };
}
export const carGap = (c, x, y, z) => { const a = Math.abs(x - c.x) - c.l + .12, b = Math.max(.22 - y, y - c.h + .12), e = Math.abs(z - c.z) - c.w + .12; return Math.min(Math.max(a, b, e), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(e, 0)) - .12; };

export class Game {
  constructor(seed = 1) { this.reset(seed); }
  reset(seed = 1) {
    this.seed = seed; this.R = rng(seed * 7919 + 13); this.t = 0; this.done = false; this.events = [];
    Object.assign(this, { p: [...PERCH.p], yaw: PERCH.yaw, pitch: -.25, bank: 0, v: 3.4, fold: 0, power: 1, tired: false, n: 0, caught: 0, fed: 0, trips: 0, best: 0, bumps: 0, mode: 'fly', wait: 0, push: [0, 0, 0], lastGate: 0, brush: 0, sip: 0, rest: [0, [...PERCH.p]] });
    this.chicks = new Array(CHICKS).fill(0); this.roads = []; this.last = []; this.open('hello'); this.open(); this.open();
    this.cars = []; let near = this.R() < .5; for (let t = 13 + this.R() * 4; t < TIME - 19; t += 12 + this.R() * 6) { this.cars.push({ kind: 'car', lane: near ? 'near' : 'far', t, tone: Math.floor(this.R() * 4) }); near = !near; } this.cars.push({ kind: 'bus', lane: 'near', t: busStops, tone: 0 });
  }
  say(type, more = {}) { this.events.push({ type, ...more }); }
  /** A new road of midges, not where one was a moment ago. */
  open(name) { const free = Object.keys(MOTES).filter(k => k !== 'hello' && !this.last.includes(k) && !this.roads.some(r => r.name === k)); name ||= free[Math.floor(this.R() * free.length)]; this.last = [name, ...this.last].slice(0, 4); this.roads.push({ name, born: this.t, motes: MOTES[name].map(p => ({ p, on: true })), left: MOTES[name].length, taken: 0 }); }
  get dir() { const c = Math.cos(this.pitch); return [Math.sin(this.yaw) * c, Math.sin(this.pitch), -Math.cos(this.yaw) * c]; }
  carsNow() { const out = []; for (const c of this.cars) { const q = carAt(c, this.t); if (Math.abs(q.x) < 80) out.push(q); } return out; }

  step(k = {}) {
    if (this.done) return; const T = TUNE; this.t += DT; const p = this.p, load = this.n / CAP;
    for (const r of this.roads) if (!r.left || this.t - r.born > 30) r.over = true;
    if (this.roads.some(r => r.over)) { this.roads = this.roads.filter(r => !r.over); while (this.roads.length < 3) this.open(); }
    if (this.mode === 'feed') this.feeding(); else this.flying(k, T, load);
    if (this.t >= TIME && this.mode !== 'feed') { this.done = true; this.say('end'); }
  }

  flying(k, T, load) {
    const p = this.p; let x = clamp(k.x || 0, -1, 1), y = clamp(k.y || 0, -1, 1);
    if (this.mode === 'tumble') { this.wait -= DT; x = 0; y = 0; if (this.wait <= 0) this.mode = 'fly'; } else if (this.mode === 'leave') { this.wait -= DT; const w = clamp(this.wait / .45); x = mix(x, 0, w); y = mix(y, -.25, w); if (this.wait <= 0) this.mode = 'fly'; }
    if (this.power <= 0) this.tired = true; else if (this.power > .3 || !k.fold) this.tired = false;
    const fold = k.fold && !this.tired && this.mode === 'fly' ? 1 : 0; this.power = clamp(this.power + DT * (fold ? -T.tire : T.rest)); this.fold += (fold - this.fold) * DT * 9;
    // the nest pulls a little when one comes with food and looks at it
    if (this.n && this.mode === 'fly') { const q = [DOOR[0] - p[0], DOOR[1] - p[1], DOOR[2] - p[2]], l = Math.hypot(...q), f = this.dir; if (l < 2.4 && p[2] > -2 && (q[0] * f[0] + q[1] * f[1] + q[2] * f[2]) / l > .55) { const s = .75 * clamp((2.4 - l) / 1.2); x = mix(x, clamp(wrap(Math.atan2(q[0], -q[2]) - this.yaw) * 2.4, -1, 1), s); y = mix(y, clamp(Math.atan2(q[1], Math.hypot(q[0], q[2])) / .8, -1, 1), s); } }
    this.bank += (x - this.bank) * DT * 9; const turn = mix(T.turn, T.turnFast, this.fold) * (1 - T.heavy * load);
    this.pitch += (y * .92 - this.pitch) * DT * mix(6.5, 3.4, this.fold); let yaw = this.bank * turn;
    // open wings: a swallow turns away from what stands before it by itself; folded ones leave no time for that
    if (this.mode !== 'tumble' && this.fold < .8) { const f = this.dir, a = .3 + this.v * .17, q = [p[0] + f[0] * a, p[1] + f[1] * a, p[2] + f[2] * a], d = solid(...q); if (d < .3) { const n = away(solid, ...q), k = clamp((.3 - d) / .3) * (1 - this.fold), side = Math.sin(Math.atan2(n[0], -n[2]) - this.yaw), flat = Math.hypot(n[0], n[2]); yaw += (Math.abs(side) < .15 ? Math.sign(this.bank || side || 1) : Math.sign(side)) * flat * k * T.shy; this.pitch += n[1] * k * DT * 5; } }
    // the edge of the world: not a wall, one is only turned round
    const out = Math.max(EDGE.x0 - p[0], p[0] - EDGE.x1, EDGE.z0 - p[2], p[2] - EDGE.z1); if (out > 0) { const a = wrap(Math.atan2(-p[0], -(-p[2])) - this.yaw), w = clamp(out / 2.2); yaw = mix(yaw, clamp(a * 3, -1, 1) * T.turn, w); if (this.t - this.lastGate > 6) { this.lastGate = this.t; this.say('edge'); } }
    this.yaw = wrap(this.yaw + yaw * DT);
    const top = mix(T.glide, T.fast, this.fold) * (1 - .08 * load) * (1 - T.flick * this.bank * this.bank * (1 - this.fold)) - 1.5 * this.pitch, want = this.mode === 'tumble' ? 1.2 : this.mode === 'leave' ? 3 : top; this.v += (want - this.v) * DT * (this.v < want ? 3 : 1.8);
    // plants, water, ground, sky: soft
    const g = ground(p[0], p[2]), h = Math.max(g, plants(p[0], p[2])), low = p[1] - h; if (h > g + .1 && low < .06) { this.brush = Math.min(1, this.brush + DT * 6); this.v *= 1 - DT * 1.6; if (this.pitch < .2) this.pitch += DT * 5 * clamp((.06 - low) / .2 + .2); } else this.brush = Math.max(0, this.brush - DT * 3);
    if (p[1] < g + .5 && this.pitch < 0) this.pitch *= 1 - DT * 14 * clamp((g + .5 - p[1]) / .4); if (p[1] > EDGE.top && this.pitch > 0) this.pitch *= 1 - DT * 10;
    const w = wet(p[0], p[2]); this.sip = Math.max(0, this.sip - DT); if (w > 0 && p[1] < .17 && !this.sip) { this.sip = .22; this.say('sip', { p: [...p], new: this.power < .97 }); this.power = 1; }
    const f = this.dir, q = this.push, e = Math.exp(-DT * 3.6); for (let i = 0; i < 3; i++) { p[i] += (f[i] * this.v + q[i]) * DT; q[i] *= e; }
    p[1] = Math.max(p[1], g + .1, h - .32); if (p[1] > EDGE.top + .6) p[1] = EDGE.top + .6;
    this.hit(solid, null); for (const c of this.carsNow()) { this.hit((a, b, d) => carGap(c, a, b, d), c); const near = Math.abs(p[0] - c.x) < c.l + .5 && Math.abs(p[2] - c.z) < c.w + 1.5 && p[1] < c.h + 1; if (near) { q[0] += c.d * c.v * DT * 1.1; if (!c.said && this.t - (this.blew || -9) > 2 && c.v > 5) { this.blew = this.t; this.say('gust', { side: Math.sign(p[2] - c.z) }); } } }
    // food
    const beak = [p[0] + f[0] * .1, p[1] + f[1] * .1, p[2] + f[2] * .1]; for (const r of this.roads) for (const m of r.motes) if (m.on && dist(m.p, beak) < T.reach) { if (this.n >= CAP) { if (this.t - (this.fullAt || -9) > 2.5) { this.fullAt = this.t; this.say('full'); } continue; } m.on = false; r.left--; r.taken++; this.n++; this.caught++; this.say('catch', { n: this.caught, p: m.p, have: this.n }); if (this.n === CAP) { this.fullAt = this.t; this.say('full'); } if (!r.left && r.taken === r.motes.length) this.say('whole'); }
    if (this.n && this.mode === 'fly' && dist(p, DOOR) < .52) { this.mode = 'feed'; this.wait = .28; this.trips++; this.best = Math.max(this.best, this.n); this.give = this.n + extra(this.n); this.bonus = extra(this.n); this.had = this.n; this.gave = 0; this.say('home', { n: this.n, bonus: this.bonus }); }
    // one general way out of every corner: carried back to the wire
    if (dist(p, this.rest[1]) > .7) this.rest = [this.t, [...p]]; else if (this.t - this.rest[0] > 3.5) { this.say('back'); this.p = [...PERCH.p]; this.yaw = PERCH.yaw; this.pitch = 0; this.rest = [this.t, [...this.p]]; }
  }

  /** Something hard: brushing it slides along, flying into it costs half of the food. */
  hit(f, car) {
    const p = this.p, d = f(...p); if (d > TUNE.body) return; const n = away(f, ...p), dir = this.dir, vx = dir[0] * this.v + this.push[0] - (car ? car.d * car.v : 0), vy = dir[1] * this.v + this.push[1], vz = dir[2] * this.v + this.push[2], into = -(vx * n[0] + vy * n[1] + vz * n[2]);
    for (let i = 0; i < 3; i++) p[i] += n[i] * (TUNE.body - d);
    if (into > TUNE.hurt && this.mode !== 'tumble') { const lost = Math.ceil(this.n / 2); this.n -= lost; this.bumps++; this.mode = 'tumble'; this.wait = .5; const s = car ? Math.min(6, 1.5 + car.v * .35) : 2.2; for (let i = 0; i < 3; i++) this.push[i] = n[i] * s; if (car) this.push[1] += 1.6; this.v *= .25; this.say('bump', { lost, car: !!car, p: [...p], n }); this.turnTo(n); }
    else { this.v *= 1 - DT * 2.5; const a = Math.atan2(n[0], -n[2]), k = Math.hypot(n[0], n[2]); if (k > .3) this.yaw = wrap(this.yaw + clamp(wrap(a - this.yaw), -1, 1) * DT * 5 * k); this.pitch += n[1] * DT * 5; }
  }
  /** After a blow one looks along the wall or away from it, never back into it. */
  turnTo(n) { const k = Math.hypot(n[0], n[2]); if (k > .3) { const a = Math.atan2(n[0], -n[2]), s = wrap(this.yaw - a); if (Math.abs(s) > 1.2) this.yaw = wrap(a + Math.sign(s || 1) * 1.0); } this.pitch = clamp(n[1] * .5, -.5, .5); this.bank = 0; }

  feeding() {
    const p = this.p, e = 1 - Math.exp(-DT * 11); for (let i = 0; i < 3; i++) p[i] += (DOOR[i] - p[i]) * e; this.yaw = wrap(this.yaw + wrap(0 - this.yaw) * e); this.pitch += (.45 - this.pitch) * e; this.bank *= 1 - e; this.v += (.4 - this.v) * e; this.fold *= 1 - e; this.wait -= DT; this.power = clamp(this.power + DT * .3);
    if (this.wait > 0) return; if (this.gave < this.give) { this.gave++; this.fed++; if (this.n) this.n--; let i = this.chicks.findIndex(c => c < NEED); if (i < 0) i = this.gave % CHICKS; this.chicks[i]++; const sated = this.chicks[i] === NEED; this.say('give', { chick: i, sated }); if (sated && this.chicks.every(c => c >= NEED)) this.say('all'); this.wait = .055; return; }
    this.n = 0; this.mode = 'leave'; this.wait = .5; this.yaw = Math.PI; this.pitch = -.2; this.v = 2.2; this.say('off'); this.rest = [this.t, [...p]];
  }
  get happy() { return this.chicks.filter(c => c >= NEED).length; }
}

// ---------- a player made of code: only the keys a person has. skill 0..1; opt.fold 'never' or 'always'; opt.at = how many to carry home
export class Bot {
  constructor(skill = 1, opt = {}) { this.skill = skill; this.opt = opt; this.R = rng(99 + Math.round(skill * 100)); this.k = { x: 0, y: 0, fold: false }; this.think = 0; this.goal = null; this.err = [0, 0]; }
  hands(g) {
    this.think -= DT; if (this.think <= 0) { this.think = mix(.16, .03, this.skill); this.choose(g); } return this.k;
  }
  choose(g) {
    const s = this.skill, p = g.p, f = g.dir, at = this.opt.at ?? Math.round(mix(9, CAP, s)), left = TIME - g.t; let to;
    const home = g.n >= at || (g.n >= 1 && left < 4 + dist(p, DOOR) / 3), old = this.goal;
    if (home) to = DOOR; else { let best = 1e9; for (const r of g.roads) for (let i = 0; i < r.motes.length; i++) { const m = r.motes[i]; if (!m.on) continue; const q = [m.p[0] - p[0], m.p[1] - p[1], m.p[2] - p[2]], l = Math.hypot(...q) || .01, ahead = (q[0] * f[0] + q[1] * f[1] + q[2] * f[2]) / l; const end = (i === 0 || !r.motes[i - 1].on ? 0 : 1) * (i === r.motes.length - 1 || !r.motes[i + 1].on ? 0 : 1); let c = l + (1 - ahead) * 1.5 + end * 1.2; if (m === old) c -= .5; if (l < .9 && ahead < .35) c += 3; if (c < best) { best = c; to = m.p; this.goal = m; } } to ||= OUT; }
    // round the shelter when it stands in the way
    let way = to; if (!clear(p, to, .17)) { let b = 1e9; for (const w of GATES) { const d = dist(p, w); if (d < .5) continue; let c = 1e9; if (open(w, to)) c = d + dist(w, to); else for (const u of GATES) if (u !== w && open(w, u) && open(u, to)) c = Math.min(c, d + dist(w, u) + dist(u, to) + .5); if (c < b && clear(p, w, .17)) { b = c; way = w; } } }
    // a car is coming: up, or wait
    let lift = 0; for (const c of g.carsNow()) { const eta = (c.x - p[0]) * -c.d; if (eta > -c.l - 1 && eta < 4 + c.v * mix(.4, 1.1, s) && Math.abs(way[2] - c.z) < c.w + .7 && Math.abs(p[2] - c.z) < c.w + 2.5 && p[1] < c.h + .5) lift = 1; }
    const q = [way[0] - p[0], way[1] - p[1], way[2] - p[2]], flat = Math.hypot(q[0], q[2]), l = Math.hypot(flat, q[1]), n = mix(.34, 0, s); this.err[0] += ((this.R() - .5) * n * 3 - this.err[0]) * .3; this.err[1] += ((this.R() - .5) * n * 2 - this.err[1]) * .3;
    const a = wrap(Math.atan2(q[0], -q[2]) - g.yaw), e = Math.atan2(q[1], flat); let x = clamp(a * 2.6, -1, 1), y = clamp(e / .92, -1, 1);
    // what lies inside the circle one can turn is reached by flying on and coming again
    const R = g.v / (mix(TUNE.turn, TUNE.turnFast, g.fold) * (1 - TUNE.heavy * g.n / CAP)), sg = Math.sign(a) || 1, cx = p[0] + Math.cos(g.yaw) * R * sg, cz = p[2] + Math.sin(g.yaw) * R * sg; if (Math.abs(a) > .5 && Math.hypot(way[0] - cx, way[2] - cz) < R * .85) x = 0;
    if (solid(...p) < 1.5) { let b = 1e9; const turn = mix(TUNE.turn, TUNE.turnFast, g.fold) * (1 - TUNE.heavy * g.n / CAP), X = x, Y = y; for (const u of [X, -1, -.5, 0, .5, 1]) for (const w of [Y, -.8, 0, .8]) { let r = [...p], yaw = g.yaw, bank = g.bank, pit = g.pitch, bad = 0; for (let i = 1; i <= 8; i++) { const h = .075; bank += (u - bank) * .5; yaw += bank * turn * h; pit += (w * .92 - pit) * .4; const c = Math.cos(pit); r = [r[0] + Math.sin(yaw) * c * g.v * h, r[1] + Math.sin(pit) * g.v * h, r[2] - Math.cos(yaw) * c * g.v * h]; const d = solid(...r); if (d < .2) bad += (.2 - d) * 40 / i; } const c = bad + (x === 0 && X === 0 ? 0 : dist(r, way)) + (Math.abs(u - X) + Math.abs(w - Y)) * .05; if (c < b) { b = c; x = u; y = w; } } }
    this.k.x = clamp(x + this.err[0], -1, 1); this.k.y = clamp(y + this.err[1], -1, 1); if (lift) this.k.y = 1;
    const far = l > mix(6, 2.6, s) && Math.abs(a) < .4 && solid(p[0] + f[0] * 1.4, p[1] + f[1] * 1.4, p[2] + f[2] * 1.4) > .4; this.k.fold = this.opt.fold === 'always' || (this.opt.fold !== 'never' && far && !lift && g.power > .15);
  }
}
