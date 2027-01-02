// The city comes and goes in squares of 400 m: near us in detail, further off as plain blocks with lit windows and pictures of trees.
import * as T from 'three';
import { B, addSquare, dropSquare, setBase, setFar, squares, unpack } from './world.js';
import { blocksOf, housesOf } from './build.js';
import { groundOf, water, wide } from './ground.js';
import { fall, overhead, railsOf, sparks, thingsOf } from './things.js';
import { marks } from './marks.js';
import { didukh } from './didukh.js';
import { railwayOf, wires } from './railway.js';
import { dispose } from './kit.js';
import { sightsOf } from './monuments.js';
import { hasTruth, setTruth } from './truth.js';
import { setLaw } from './law.js';

const root = 'tiles/', wait = new Map(); globalThis.CITY = new Proxy({}, { get: (_, what) => (...a) => { const k = what === 'square' ? a[0] : what; wait.get(k)?.(a.at(-1)); wait.delete(k); } });
/** The frame of the page may load scripts but not read files, so every piece of data is a script that calls CITY. */
const grab = (file, key, limit = 60) => new Promise((ok, no) => {
  const s = document.createElement('script'), end = () => { clearTimeout(late); s.onload = s.onerror = null; s.remove(); }, lost = () => { if (wait.get(key) !== got) return; wait.delete(key); end(); no(Error(file)); }, got = v => { end(); ok(v); }, late = setTimeout(lost, limit * 1e3);
  wait.set(key, got); s.src = file; s.onload = s.onerror = lost; document.head.append(s); // the data arrives before «load» does; a script that loads and says nothing is broken
});
export const base = async () => { const [a, b, c] = await Promise.all([grab(root + 'base.js', 'base', 180).then(unpack), grab(root + 'far.js', 'far', 180).then(unpack), grab(root + 'traffic.js', 'traffic', 180).then(unpack)]); setBase(a); setFar(b); setLaw(c); };
/** Where the heights come from is asked for only when somebody wants to see it. */
let truths = null; export const truth = async () => { if (!hasTruth()) await (truths ||= grab(root + 'truth.js', 'truth').then(unpack).then(setTruth).finally(() => { truths = null; })); };
export const pictures = () => grab('tex.js', 'tex', 240);
/** Models of cars and people, and the furniture of the rooms. */
export const models = what => grab({ vehicles: 'cars.js', inside: 'rooms.js' }[what] || 'people.js', what, 240);

export class City {
  /** `fresh` makes the shader programs of a new thing, a step at a time. */
  constructor(sc, trees, phone, aniso, fresh) {
    Object.assign(this, { sc, trees, phone, aniso, fresh, IN: phone ? 250 : 400, FAR: phone ? 1500 : 2600, P: phone ? 768 : 1024 }); this.jobs = []; this.shown = new Map(); this.asked = new Set(); this.blocks = new Map(); this.falling = []; this.version = 0; this.lost = 0;
    this.wide = wide(phone); sc.add(this.wide.m); this.river = water(); sc.add(this.river.m); this.town = marks(); sc.add(this.town, overhead(), wires()); this.sparks = sparks(); sc.add(this.sparks.o); this.jets = this.town.getObjectByName('jets');
  }
  away(key, x, z) { const [i, j] = key.split('_').map(Number), h = B.tile / 2; return Math.hypot(Math.max(0, Math.abs(i * B.tile + h - x) - h), Math.max(0, Math.abs(j * B.tile + h - z) - h)); }
  /** Asks for the squares around a point and lets go of those left behind. */
  follow(x, z) {
    const near = B.squares.map(k => [this.away(k, x, z), k]).sort((a, b) => a[0] - b[0]); for (const [d, k] of near) { if (d < this.IN && !this.asked.has(k) && !(this.again > performance.now())) this.fetch(k); else if (d > this.IN + 130 && this.shown.has(k)) this.drop(k); }
    for (const k in B.far) { const d = this.away(k, x, z), m = this.blocks.get(k); if (d < this.FAR && m === undefined) { this.blocks.set(k, null); this.jobs.push(Object.assign(this.farther(k), { d: 500 + d })); } else if (m) m.visible = d < this.FAR + 150 && !this.shown.has(k); } this.sort(x, z);
  }
  sort(x, z) { for (const j of this.jobs) if (j.key) j.d = this.away(j.key, x, z); this.jobs.sort((a, b) => (b.on ? 1 : 0) - (a.on ? 1 : 0) || a.d - b.d); }
  async fetch(k) { this.asked.add(k); try { const v = await unpack(await grab(`${root}${k}.js`, k)); addSquare(k, v); this.jobs.push(Object.assign(this.build(k), { key: k, d: 0 })); this.jobs.sort((a, b) => (b.on ? 1 : 0) - (a.on ? 1 : 0) || a.d - b.d); } catch (e) { this.asked.delete(k); this.lost++; this.again = performance.now() + 4000; console.info('later: ' + e.message); } }
  * build(k) {
    const s = squares.get(k); if (!s) return; const g = new T.Group(); g.name = k; g.add(yield* groundOf(s, this.P, this.aniso)); yield; const h = yield* housesOf(s, this.phone ? 80 : 112); g.add(h); yield; const t = this.trees.far(s.t, k, true); if (t) g.add(t); yield; const w = yield* thingsOf(s); g.add(w); yield; g.add(yield* sightsOf(s, this.phone ? 512 : 1024)); yield; for (const r of [railwayOf(k), railsOf(k)]) if (r) g.add(r); yield* this.fresh(g); if (squares.get(k) !== s) { dispose(g); return; }
    this.sc.add(g); this.shown.set(k, { s, g, h, w }); this.trees.add(k, s.t); this.wide.done(k, true); const m = this.blocks.get(k); if (m) m.visible = false; this.version++; const st = this.town.getObjectByName('station'); if (st?.userData.squares.has(k)) { yield; st.userData.settle(); }
  }
  * farther(k) { const f = B.far[k], g = new T.Group(), b = blocksOf(f.blocks); if (b) g.add(b); g.userData.b = b; yield; const t = f.trees.length ? this.trees.far(f.trees, k, false) : null; if (t) g.add(t); yield* this.fresh(g); g.visible = !this.shown.has(k); this.blocks.set(k, g); this.sc.add(g); }
  drop(k) { const r = this.shown.get(k); this.shown.delete(k); this.asked.delete(k); this.sc.remove(r.g); dispose(r.g); dropSquare(k); this.trees.drop(k); this.wide.done(k, false); const m = this.blocks.get(k); if (m) m.visible = true; this.version++; }
  /** Takes away the houses of these squares, while painted ones stand in their place. */
  cover(keys) { for (const [k, r] of this.shown) r.h.visible = !keys.has(k); for (const [k, m] of this.blocks) if (m?.userData.b) m.userData.b.visible = !keys.has(k); }
  /** Builds for at most `ms` in this frame; a thing that only waits (it yields true) waits till the next. */
  work(ms) { const t0 = performance.now(); while (this.jobs.length && performance.now() - t0 < ms) { const j = this.jobs[0]; j.on = true; const r = j.next(); if (r.done) this.jobs.splice(this.jobs.indexOf(j), 1); else if (r.value === true) break; } return this.jobs.length; }
  /** Is everything within `r` metres built? */
  ready(x, z, r) { return B.squares.every(k => this.away(k, x, z) > r || this.shown.has(k)); }
  get parked() { return [...this.shown.values()].flatMap(r => r.s.parked); }
  get bins() { return [...this.shown.values()].flatMap(r => r.s.bins); }
  /** The didukh is built on the first day it stands and hidden on the others; from afar its berries, birds and twigs are thinner than a pixel. */
  feast(on, eye) { if (on && !this.straw) this.town.add(this.straw = didukh()); const d = this.straw; if (!d) return; const far = Math.hypot(d.position.x - eye.x, d.position.z - eye.z); d.visible = on && far < 1200; d.userData.fine.visible = far < 130; }
  topple(post) { this.falling.push(post); }
  tick(t) { if (this.falling.length) this.falling = this.falling.filter(p => { const r = this.shown.get(p.key); return r && fall(r.s, r.w, p, t); }); }
}
