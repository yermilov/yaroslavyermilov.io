// The app of the taxi for passengers. Everything is chosen by a picture or on the map; the rules of the taxi live in taxi.js.
import { PACE, PATIENCE } from './taxi.js';
import { SIGHTS } from './talk.js';
import { rnd } from './world.js';
import { Board, cab, drop, fingers, trace } from './chart.js';
import { route } from './sim.js';
import { called, finder, metres, minutes, mins } from './maps.js';
import { glyph, line } from './glyphs.js';
import { $, h, put, slides } from './dom.js';
import { say, t } from './words.js';

const INK = '#272729', SUN = '#ffdd2d', hyp = Math.hypot, calm = globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
/** Where one is picked up: a yellow ring on a stick over the blue dot. */
const pickup = (g, x, y, d, up = 0) => { g.save(); g.translate(x, y); g.scale(d, d); g.fillStyle = 'rgba(66,133,244,.18)'; g.beginPath(); g.arc(0, 0, 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill(); g.fillStyle = '#4285f4'; g.beginPath(); g.arc(0, 0, 5.500, 0, 7); g.fill(); stick(g, up, SUN, INK); g.restore(); };
const stick = (g, up, c, dot) => { g.translate(0, -up); g.strokeStyle = INK; g.lineWidth = 2.600; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -22); g.stroke(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 8; g.shadowOffsetY = 2; g.fillStyle = c; g.beginPath(); g.arc(0, -34, 14, 0, 7); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = dot; g.beginPath(); g.arc(0, -34, 5, 0, 7); g.fill(); };
/** The pin one carries over the map: its foot stands in the place itself, and it is lifted while the map slides. */
const carried = (g, x, y, d, up) => { g.save(); g.translate(x, y); g.scale(d, d); g.fillStyle = `rgba(30,30,40,${up ? .18 : .3})`; g.beginPath(); g.ellipse(0, 0, up ? 7 : 4.500, up ? 3 : 2, 0, 0, 7); g.fill(); stick(g, up, INK, SUN); g.restore(); };

export class Uklon {
  constructor(act, box) {
    this.act = act; this.box = box; this.to = null; this.pick = false; this.told = ''; this.g = null; this.goal = null; this.trips = 0; this.past = []; this.follow = true; this.live = {}; this.held = false;
    const b = this.board = new Board('taxi', 'quiet'), cv = this.cv = b.cv = h('canvas#umap'); b.again = () => this.frame(this.g, true); this.ava = h('canvas.ava', { set: { width: 88, height: 88 } }); this.car = h('img.car', { set: { alt: '', draggable: 'false' } });
    this.hands = fingers(cv, b, { moved: held => { this.follow = false; this.held = held; if (this.view === 'pick') this.spot = b.eye(); this.frame(this.g, true); }, tapped: (x, y) => { const v = this.view; if (v === 'where') { const [X, Z] = b.at(x, y); this.choose({ x: X, z: Z }); } else if (v === 'pick') { const [X, Z] = b.at(x, y); this.pads(); b.aim(X, Z); this.landed(); this.frame(this.g, true); } }, still: () => { this.held = false; if (this.view === 'pick') this.landed(); this.frame(this.g, true); } });
  }
  get view() { const s = this.g.taxi.state; return this.to ? 'offer' : this.pick ? 'pick' : !s || s === 'there' ? 'where' : s; }
  /** One step back inside the app; false when it stands at its first screen. */
  back() { if (this.to) { const v = this.to; this.to = null; if (this.by === 'pick') { this.pick = true; this.start = v; } } else if (this.pick) this.pick = false; else return false; this.anew(); return true; }
  anew() { this.hands.drop(); this.told = ''; this.draw(this.g, this.goal); }
  /** Closed or left for another app: next time it begins anew, only the ride goes on. */
  rest() { this.to = null; this.pick = false; this.told = ''; this.hands.drop(); }
  /** The map with the pin one carries: from here, from the mark or from a point. */
  choose(at = this.goal) { this.to = null; this.pick = true; this.start = at || null; this.anew(); }
  /** The offer for one place: how far, how long, or why not. */
  offer(to, by = '') { this.pick = false; this.by = by; this.to = to; this.reckon(to); this.anew(); }
  /** How far a place is from where one is now, or why there is no ride: `said`, and the line on the map. */
  reckon(to) { const T = this.g.taxi; this.asked = T.here; this.said = T.plan(to); const l = this.said.no || !this.to ? [] : route(this.asked, to, false); this.way = l.against ? [] : l; }
  /** The city goes on while one thinks. */
  stale(to) { return !this.asked || !this.g.taxi.holds(this.said, this.asked, to, 15); }
  /** A car is being looked for, on its way or waiting: there is nothing to order until one sits in it. */
  get busy() { const T = this.g.taxi; return !!T.state && T.state !== 'there' && !(T.aboard && T.state === 'riding'); }
  order() { const to = this.to, name = called(to), no = this.act.order(to); if (no) this.said = { no }; else { if (!this.past.some(p => p.title === name)) this.past.unshift({ x: to.x, z: to.z, name: to.name, title: name }); this.past.length = Math.min(this.past.length, 8); this.trips++; this.to = null; this.pick = false; this.full = 0; this.last = 0; } this.anew(); }
  stop() { const T = this.g.taxi; if (T.aboard && T.state === 'riding') T.stop(); this.anew(); }
  end() { this.act.end(); this.draw(this.g, null); }

  /** What a screen is built of. Only when this is another does it have to be made anew: figures, names and the pin change in their places, so that no finger loses its button or the map it pulls. */
  built(v) { const T = this.g.taxi, look = T.car ? this.act.look(T.car) : ''; return { where: [T.state === 'there' && T.aboard, this.goal?.x, this.goal?.z, this.past.length], pick: [], offer: [this.to?.x, this.to?.z, this.said?.no, T.aboard, look], riding: [T.early, T.to?.x, T.to?.z] }[v] || [look]; }
  /** Every few frames. */
  draw(g, goal) {
    this.g = g; this.goal = goal; const T = g.taxi; if (this.busy) { this.pick = false; this.to = null; } if (this.to && this.stale(this.to)) this.reckon(this.to); const v = this.view, key = [v, ...this.built(v)].join('|');
    if (key !== this.told) { // at once, even with a finger on the map: a button must never say what it no longer does
      const had = this.box.contains(document.activeElement), same = this.seen === v, top = same ? this.box.scrollTop : 0, left = same && $('.spots', this.box)?.scrollLeft || 0; this.told = key; this.live = {}; this.hands.drop(); this.held = false; this.box.dataset.view = v; this.box.replaceChildren(...this['on_' + v]().flat().filter(Boolean)); this.box.scrollTop = top; if (left && v === 'where') $('.spots', this.box).scrollLeft = left; if (!same) { this.follow = true; this.framed = false; this.seen = v; } if (had) $('button', this.box)?.focus({ preventScroll: true }); if (v === 'pick') this.begin(); }
    if (v === 'pick' && !this.wait && this.stale({ x: this.spot[0], z: this.spot[1] })) this.judge(); if (v === 'offer' && this.live.cost && !this.said.no) { put(this.live.cost, minutes(this.said.long)); put(this.live.dist, metres(this.said.long)); } if (v === 'where' && this.live.tag) { const e = $(`[data-k="${this.closest()?.key}"] i`, this.box); if (e && !e.contains(this.live.tag)) e.append(this.live.tag); }
    const l = T.left(), L = this.live; if (l !== null) { this.last = l; this.full = Math.max(this.full || 0, l); }
    if (L.from) put(L.from, called({ x: g.me.x, z: g.me.z }, 150)); if (L.time) { const s = l === null && !this.last ? '' : this.last / PACE < 45 ? t('soon') : mins(this.last / PACE); put(L.time, s); } if (L.far) put(L.far, this.last ? metres(this.last) : ''); if (L.done) L.done.style.setProperty('--p', this.full ? Math.min(1, Math.max(0, 1 - this.last / this.full)).toFixed(3) : 0);
    if (L.wait) { const s = Math.max(0, PATIENCE - (g.t - T.since)); put(L.wait, `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`); L.ring.style.setProperty('--p', (s / PATIENCE).toFixed(3)); }
    this.frame(g, true);
  }
  // --- the parts of a screen
  map(...over) { return h('div.umap', {}, this.cv, ...over); }
  round(k, icon, words, on, cls = '') { return h(`button.round${cls}`, { data: { a: k }, label: t(words), on }, h('i', { html: line(icon, 24) }), h('span', {}, t(words))); }
  backed() { return h('button.float#taxib', { html: line('back', 22), label: t('home'), on: () => this.back() }); }
  aimed() { return h('button.float.aim', { html: line('aim', 22), label: t('aim'), on: () => { if (this.view === 'pick') { const m = this.g.me; this.pads(); this.board.aim(m.x, m.z); this.landed(); } else { this.follow = true; this.framed = false; } this.frame(this.g, true); } }); }
  main(words, on) { return h('button.main', { on }, t(words)); }
  tab(words, icon, cls = '') { return h(`p.tab${cls}`, { html: icon ? line(icon, 18, 2.400) : '', set: { role: 'status' } }, h('span', {}, t(words))); }
  ab(a, b) { this.live.from = h('span', {}, a); return h('div.ab', {}, h('i.a'), this.live.from, h('i.b'), h('b', {}, b)); }
  shape(look = 'sedan') { const src = `pics/car-${look}.webp`; if (this.car.getAttribute('src') !== src) this.car.src = src; return this.car; }

  /** The nearest sight that is worth a ride. */
  closest() { const m = this.g.me; let best = null; for (const s of SIGHTS()) { const d = hyp(s.x - m.x, s.z - m.z); if (d > 130 && (!best || d < best.d)) best = { d, s }; } return best?.s; }
  on_where() {
    const { g } = this, there = g.taxi.state === 'there' && g.taxi.aboard, l = SIGHTS(); this.act.face(this.ava); this.live.tag = h('em', {}, t('close_by'));
    const spot = s => h('button.spot', { data: { k: s.key }, on: () => this.offer({ x: s.x, z: s.z, name: s.name }) }, h('i', {}, h('img', { set: { src: `pics/${s.key}.webp`, alt: '', draggable: 'false' } })), h('span', {}, t('s_' + s.key)));
    this.live.from = h('span'); const to = this.goal, grid = slides(h('div.spots', {}, l.map(spot))); return [
      h('header.utop', {}, this.ava, h('p', {}, h('span', {}, t('rides')), h('b', {}, String(this.trips)), h('i.coin'))), grid, this.map(this.aimed()),
      h('div.ucard', {}, there ? this.tab('getout', 'flag') : this.tab('free', 'gate', '.ad'), h('div.ask', {}, h('i.a'), this.live.from, h('button.whereto', { on: () => this.choose() }, h('i.b'), h('b', {}, t('whereto'))), to && h('button.mk', { html: line('pin', 22), label: `${t('tomark')}: ${called(to)}`, on: () => this.offer(to) }))),
      this.past.length > 0 && slides(h('div.past', {}, this.past.map(p => h('button', { on: () => this.offer(p) }, h('i', { html: line('pin', 18) }), h('span', {}, p.title)))))];
  }
  on_pick() {
    const input = h('input', { label: t('whereto'), set: { placeholder: t('whereto'), autocomplete: 'off', maxlength: 60, type: 'text', enterkeyhint: 'search' } }), list = h('div.uhits'); list.hidden = true; finder({ input, list, me: () => this.g.me, pick: e => this.offer({ x: e.x, z: e.z, name: e.name }, 'pick') });
    this.live.name = h('b'); this.live.more = h('span'); this.live.go = this.main('here_', () => { const [x, z] = this.spot; this.offer({ x, z, name: this.named || null }, 'pick'); }); return [this.map(this.backed(), h('div.type', {}, h('i.b'), input), list, this.aimed()), h('div.ucard', {}, h('div.told', { set: { role: 'status' } }, this.live.name, this.live.more), this.live.go)];
  }
  begin() { const m = this.g.me, s = this.start, b = this.board; this.follow = false; this.framed = true; this.spot = s ? [s.x, s.z] : [m.x, m.z]; if (!this.cv.offsetWidth) return; this.pads(); b.aim(s ? s.x : m.x, s ? s.z : m.z, Math.max(.45, Math.min(b.v.k, .9))); this.landed(); }
  /** The pin has come down: what is there, and how long a taxi would take. `spot` is what one gets; frame() keeps it under the pin when the window turns or the card grows, and asks again when the edge of the city holds the map back. */
  landed() { this.pads(); const [x, z] = this.spot = this.board.eye(), p = SIGHTS().find(s => hyp(s.x - x, s.z - z) < Math.min(45, s.r)); this.named = p?.name || null; put(this.live.name, called({ x, z, name: this.named })); put(this.live.more, '…'); clearTimeout(this.wait); this.wait = setTimeout(() => { this.wait = 0; if (this.view === 'pick') this.judge(); }, 120); }
  judge() { const [x, z] = this.spot; this.reckon({ x, z }); const q = this.said; put(this.live.more, q.no ? t('no_' + q.no) : `${minutes(q.long)} · ${metres(q.long)}`); this.live.go.disabled = !!q.no; }
  on_offer() {
    const q = this.said, T = this.g.taxi; return [this.map(this.backed()), h('div.ucard', {}, q.no && this.tab('no_' + q.no, 'close', '.bad'), this.ab(called({ x: this.g.me.x, z: this.g.me.z }, 150), called(this.to)), !q.no && h('div.class', {}, this.shape(T.car ? this.act.look(T.car) : 'sedan'), this.live.cost = h('b', {}, minutes(q.long)), this.live.dist = h('span', {}, metres(q.long)), h('strong', {}, '0 ₴')), q.no ? h('button.main.soft', { on: () => this.choose() }, t('otherplace')) : this.main(T.aboard ? 'gothere' : 'order', () => this.order()))];
  }
  on_seek() { return [this.map(), h('div.ucard', {}, h('h2', {}, t('seeking')), h('div.runs', {}, h('i')), h('div.acts', {}, this.round('cancel', 'close', 'cancel', () => this.end())))]; }
  head(...l) { return h('div.head', {}, h('div', {}, ...l), this.shape(this.g.taxi.car ? this.act.look(this.g.taxi.car) : 'sedan')); }
  on_coming() { this.live.time = h('b.big'); return [this.map(this.aimed()), h('div.ucard', {}, this.head(this.live.time, h('span', {}, t('coming'))), h('div.acts', {}, this.round('cancel', 'close', 'cancel', () => this.end())))]; }
  on_waiting() { this.live.wait = h('b'); this.live.ring = h('div.ring', {}, this.live.wait); return [this.map(this.aimed()), h('div.ucard', {}, this.tab('tx_here', 'gate'), this.head(h('span.dark', {}, t('waits')), h('small', {}, t('look4'))), h('div.acts', {}, this.live.ring, this.round('cancel', 'close', 'cancel', () => this.end())))]; }
  on_riding() {
    const T = this.g.taxi; if (T.early) return [this.map(this.aimed()), h('div.ucard', {}, this.tab('stopping', 'stop'), h('div.acts', {}, this.round('goon', 'play', 'goon', () => this.stop(), '.sun')))]; this.live.time = h('b.big'); this.live.far = h('span'); this.live.done = h('div.done', {}, h('i'), h('u', { html: glyph('car', 18) }), h('s'));
    return [this.map(this.aimed()), h('div.ucard', {}, h('div.head', {}, h('div', {}, this.live.time, this.live.far), h('strong', {}, called(T.to))), this.live.done, h('div.acts', {}, this.round('doze', 'moon', 'doze', () => this.act.doze(), '.sun'), this.round('stop', 'stop', 'stophere', () => this.stop()), this.round('other', 'flag', 'other', () => this.choose(T.to))))];
  }

  // --- the map
  /** What the card and the buttons hide of the map; the pins reach up, so there is more air above. */
  pads() { const [a, b, c, d] = { pick: [64, 0, 0, 0], offer: [96, 34, 26, 34], coming: [84, 34, 26, 34], waiting: [84, 40, 30, 40], where: [30, 0, 0, 0] }[this.view] || [0, 0, 0, 0], r = this.board.rect, q = $('.ucard', this.box), t = q && ($('.tab', q) || q).getBoundingClientRect(), low = t && t.left < r.right - 9 && t.right > r.left + 9 ? Math.max(0, r.bottom - t.top) : 0, top = r.height > 330 ? a : a * .5; this.board.pad = [top, b, c + low, d]; }
  frame(g, all) {
    const { board: b, cv } = this; if (!g || !cv.isConnected || !cv.offsetWidth) return; const v = this.view, T = g.taxi, m = g.me, c = T.car, late = b.again; if (!all && v !== 'riding' && v !== 'seek' && v !== 'where' && v !== 'coming') return; this.pads(); if (v === 'pick' && !this.held && this.spot) b.aim(...this.spot);
    if (this.follow) {
      if (v === 'where') b.aim(m.x, m.z, .85); else if (v === 'seek') b.aim(m.x, m.z, .7); else if (v === 'riding' && c) b.aim(c.x, c.z, .95); else if (v === 'offer' && (!this.framed || Math.abs((m.x - b.v.x) * b.v.k) > b.rect.width / 2 - 20 || Math.abs((m.z - b.v.z) * b.v.k) > b.rect.height / 2 - 20)) { b.show([m, this.to, ...this.way.map(([x, z]) => ({ x, z }))]); this.framed = true; }
      else if ((v === 'coming' || v === 'waiting') && c) { const X = x => (x - b.v.x) * b.v.k, r = b.rect, out = [c, m].some(p => Math.abs(X(p.x)) > r.width / 2 - 26 || Math.abs((p.z - b.v.z) * b.v.k) > r.height / 2 - 30), wide = Math.max(Math.abs(c.x - m.x) / r.width, Math.abs(c.z - m.z) / r.height) * b.v.k < .22 && b.v.k < 1.4; if (!this.framed || out || wide) { b.show([m, c, ...(v === 'coming' ? T.path().map(([x, z]) => ({ x, z })) : [])], 1.7); this.framed = true; } } // a new look only when one of them leaves the picture, or it would jump all the time
    }
    const { g: q, X, Z, d, k, W, H } = b.ground(g); if (v === 'pick' && !this.held) { const [x, z] = b.eye(); if (hyp(x - this.spot[0], z - this.spot[1]) > .5) this.landed(); } const long = Math.min(42 * d, Math.max((k / d < .5 ? 24 : 32) * d, 6.500 * k)), at = c || m;
    if (v === 'offer') { trace(q, this.way.length ? this.way : this.said?.no ? [] : [[m.x, m.z], [this.to.x, this.to.z]], X, Z, d, INK, '#fff'); } if (v === 'coming' || v === 'riding') trace(q, T.path(), X, Z, d, INK, '#fff');
    if (v === 'where' || v === 'pick' || v === 'seek') for (const o of g.traffic) if (o !== c && rnd((o.tag ?? o.id ?? 0) * 1.7) < .62) { const x = X(o.x), y = Z(o.z); if (x > -40 * d && y > -40 * d && x < W + 40 * d && y < H + 40 * d) cab(q, x, y, o.a, long, late); }
    if (v === 'seek') { const p = calm ? .5 : performance.now() / 2200 % 1; for (const s of [p, (p + .5) % 1]) { q.beginPath(); q.arc(X(m.x), Z(m.z), (20 + s * 110) * d, 0, 7); q.fillStyle = `rgba(255,205,0,${.34 * (1 - s)})`; q.fill(); } }
    if (v !== 'riding' && !(T.aboard && c)) pickup(q, X(m.x), Z(m.z), d, 0); if (v === 'offer' && !this.said?.no || v === 'riding' && !T.early) drop(q, X((this.to || T.to).x), Z((this.to || T.to).z), d, INK, SUN); if (c && v !== 'pick') cab(q, X(at.x), Z(at.z), at.a, Math.min(52 * d, Math.max(36 * d, 6.500 * k)), late);
    if (v === 'pick') { const [t_, r_, b_, l_] = b.pad; carried(q, W / 2 + (l_ - r_) / 2 * d, H / 2 + (t_ - b_) / 2 * d, d, this.held ? 9 : 0); }
  }
}
