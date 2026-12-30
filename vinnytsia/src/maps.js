// The map app of the phone: the city under one's finger, a search, kinds of places to look for, and a sheet from below that tells about what was touched. The picture of the city is drawn by chart.js.
import { B, along, finished } from './world.js';
import { SIGHTS } from './talk.js';
import { districtOf, streetOf } from './life.js';
import { KIND, crowd, hoursAt, tell } from './hours.js';
import { STOPS, fingers } from './chart.js';
import { PACE } from './taxi.js';
import { BOXES } from './boxes.js';
import { HUE, glyph, line } from './glyphs.js';
import { $, h, pressed, put, slides } from './dom.js';
import { EN, say, t } from './words.js';

const hyp = Math.hypot, WALK = 1.35, DRIVE = 8;
/** 850 m, 3,2 km; and how long that takes a taxi. */
export const metres = m => m < 950 ? `${Math.max(0, Math.round(m / 50) * 50)} ${EN ? 'm' : 'м'}` : `${(m / 1000).toFixed(1).replace('.', EN ? '.' : ',')} ${EN ? 'km' : 'км'}`;
export const mins = s => `${Math.max(1, Math.round(s / 60))} ${EN ? 'min' : 'хв'}`;
export const minutes = m => m / PACE < 45 ? t('soon') : `≈ ${mins(m / PACE)}`;
/** What a point of the map is called: its place, or its street, or its part of the city. */
export const called = (p, near = 60) => { const s = p.name || streetOf(p.x, p.z, near) || districtOf(p.x, p.z); return s ? say(s) : t('point'); };

// --- the search
const plain = s => s.toLowerCase().replace(/[’'ʼ`"«»“”.,№-]/g, ' ').replace(/\s+/g, ' ').trim();
let book = null; const BOOK = () => {
  if (book) return book; const add = (l, kind, name, x, z, more, up) => l.push({ kind, name, x, z, more, up, uk: ` ${plain(name[0])}`, en: ` ${plain(name[1])}` }), l = []; for (const s of SIGHTS()) add(l, 'star', s.name, s.x, s.z, { sight: s }, 3); for (const d of B.district) add(l, 'pin', [d[0], d[1]], d[2], d[3], {}, 1.6);
  const streets = new Map(); for (const e of B.edges) if (e.name && B.names[e.name]?.[0]) { const q = streets.get(e.name); if (!q || e.len > q.len) streets.set(e.name, e); } for (const e of streets.values()) { const q = along(e, e.len / 2); add(l, 'way', B.names[e.name], q.x, q.z, {}, 1.2); }
  for (const s of STOPS()) add(l, 'bus', s.name, s.x, s.z, { stop: s }, .5); for (const o of B.art) if (o.name[0]) add(l, o.mural ? 'mural' : 'statue', o.name, o.x, o.z, { art: o }, .9); for (const p of B.poi) add(l, p.kind, p.name, p.x, p.z, { poi: p }, .8); for (const o of BOXES) if (!o.of) add(l, 'pin', o.name.map((n, i) => `${n}, ${o.at[i]}`), o.x, o.z, {}, .8); return book = l;
};
/** The best answers to what was typed: names that begin with it, then words of names, the near ones first. */
export function find(text, me, n = 14) {
  const q = plain(text); if (!q) return []; const out = []; for (const e of BOOK()) { let s = 0; for (const w of [e.uk, e.en]) s = Math.max(s, w.startsWith(' ' + q) ? 3 : w.includes(' ' + q) ? 2 : q.length > 2 && w.includes(q) ? 1 : 0); if (s) { const d = hyp(e.x - me.x, e.z - me.z); out.push({ ...e, d, s: s * 2 + e.up - d / 2500 }); } }
  out.sort((a, b) => b.s - a.s); const seen = [], l = []; for (const e of out) { const k = e.name[0]; if (seen.some(s => s.k === k && hyp(s.x - e.x, s.z - e.z) < 120)) continue; seen.push({ k, x: e.x, z: e.z }); l.push(e); if (l.length >= n) break; } return l;
}
/** A field to type in with its answers under it. `pick(e)` gets one of find(). */
export const finder = ({ input, list, me, pick, clear }) => {
  const show = () => { const l = find(input.value, me()); list.hidden = !input.value.trim(); if (clear) clear.hidden = !input.value; list.replaceChildren(...l.map(e => h('button.hit', { on: () => { input.value = ''; show(); input.blur(); pick(e); } }, h('i', { html: e.kind === 'pin' || e.kind === 'way' ? line(e.kind === 'pin' ? 'pin' : 'way', 20) : glyph(e.kind, 18), set: { style: `--c:${HUE[e.kind] || '#6b7f90'}` } }), h('b', {}, say(e.name)), h('span', {}, metres(e.d))))); if (!l.length && !list.hidden) list.append(h('p', {}, t('nothing'))); list.scrollTop = 0; };
  input.addEventListener('input', show); input.addEventListener('keydown', e => { if (e.key === 'Enter') { list.querySelector('button')?.click(); e.preventDefault(); } }); clear?.addEventListener('click', () => { input.value = ''; show(); input.focus(); }); return { clear: () => { if (input.value) { input.value = ''; show(); } } };
};

/** What one may look for with one touch. */
const CHIPS = [['star', 'c_star'], ['cafe', 'c_cafe'], ['food', 'c_food'], ['stop', 'c_stop'], ['pharmacy', 'c_pharmacy'], ['shop', 'c_shop'], ['bank', 'c_bank'], ['fuel', 'c_fuel'], ['hotel', 'c_hotel'], ['culture', 'c_culture'], ['church', 'c_church'], ['post', 'c_post'], ['care', 'c_care'], ['sport', 'c_sport'], ['park', 'c_park']];

export class Maps {
  /** act: { house(x, z) while the colours are on, looked(on), layers(), taxi(to), pocket(), turn(), face(canvas), sky(element) } */
  constructor(chart, act) {
    this.chart = chart; this.act = act; this.g = null; this.told = ''; this.tab = 'near'; this.low = null; const box = this.box = $('#map'), cv = this.cv = $('canvas', box);
    this.ava = h('canvas.ava', { set: { width: 72, height: 72 } }); const input = h('input#mseek', { label: t('seek'), set: { placeholder: t('seek'), autocomplete: 'off', maxlength: 60, enterkeyhint: 'search', type: 'text' } }), x = h('button#mx', { html: line('close', 20), label: t('erase') }), found = h('div#found'); found.hidden = x.hidden = true;
    const round = (id, icon, label, on) => h(`button.r#${id}`, { html: line(icon, 22), label, on });
    this.chips = slides(h('div#chips', {}, CHIPS.map(([k, w]) => h('button', { data: { k }, set: { 'aria-pressed': 'false' }, html: `<i style="color:${HUE[k] || '#5c7186'}">${glyph(k === 'stop' ? 'bus' : k, 18)}</i>`, on: () => this.only(k) }, h('span', {}, t(w))))));
    this.cards = slides(h('div#cards')); this.touched = pressed(this.cards); this.wx = h('span#wx'); this.bars = h('div.bars'); this.photo = h('img.photo', { set: { alt: '', draggable: 'false' } }); this.lines = h('div.lines'); this.walk = h('button#walk', { on: () => act.pocket() }); this.hail = h('button#hail', { on: () => act.taxi(chart.goal) });
    const near = h('div#near', {}, h('header', {}, h('b', {}, t('nearby')), this.wx), this.cards), place = this.place = h('div#place', { set: { role: 'status' } }, this.photo, h('div.what', {}, h('i'), h('b'), h('span')), h('div.go', {}, this.walk, this.hail, h('button#clear', { html: line('close', 20), label: t('clear'), on: () => this.clear() })), this.lines, h('em'), this.bars, h('small')), hint = h('div#hint', {}, h('i', { html: line('pin', 34, 1.8) }), h('p', {}, t('tap')));
    this.nav = h('nav#mnav', {}, [['near', 'near', 'nearby'], ['mark', 'pin', 'mark'], ['taxi', 'gate', 'taxi']].map(([k, icon, w]) => h('button', { data: { k }, on: () => this.go(k) }, h('i', { html: line(icon, 22) }), h('span', {}, t(w)))));
    this.grab = h('button#grab', { label: t('sheet'), on: () => { if (!this.pulled) this.fold(!this.folded); } }); this.sheet = h('section#sheet', {}, this.grab, near, place, hint);
    box.append(h('div#mtop', {}, h('div#mfind', {}, h('i', { html: PIN }), input, x, this.ava)), found, this.chips, h('div#mside', {}, h('button.r.tru', { data: { a: 'tru' }, html: line('layers', 22), label: t('tru'), on: () => act.layers() }), round('turn', 'turn', t('lay'), () => act.turn()), h('div.zz', {}, round('more', 'plus', t('more'), () => this.zoom(1.6)), round('less', 'minus', t('less'), () => this.zoom(1 / 1.6)))), h('div#mlow', {}, h('span#osm', {}, '© OpenStreetMap'), round('maim', 'aim', t('aim'), () => { const m = this.g.me; this.aim(m.x, m.z, Math.max(.7, chart.v.k)); }), h('button#mway', { html: line('way', 24), label: t('theway'), on: () => this.theway() })), h('div#mbot', {}, this.sheet, this.nav));
    { const low = $('#mbot'), see = () => { const h = low.offsetHeight, H = box.clientHeight, up = this.chips.offsetHeight ? this.chips : $('#mtop'), room = H - h - (up.offsetTop + up.offsetHeight); box.style.setProperty('--bot', h + 'px'); box.dataset.room = box.clientWidth > H * 1.2 ? H > 450 ? 'all' : 'few' : room > 335 ? 'all' : room > 222 ? 'few' : room > 172 ? 'little' : room > 122 ? 'none' : 'zero'; }, o = new ResizeObserver(see); o.observe(low); o.observe(box); } // the round buttons stand on the sheet, whatever its height, and some of them give way when it is tall
    this.find = finder({ input, list: found, clear: x, me: () => this.g.me, pick: e => { this.only(null); this.tell({ ...e.more, x: e.x, z: e.z, name: e.name }); this.aim(e.x, e.z, Math.max(e.kind === 'pin' ? .45 : 1, chart.v.k)); } }); input.addEventListener('focus', () => this.fold(true));
    chart.cv = cv; fingers(cv, chart.board, { moved: () => { this.loose = true; chart.draw(this.g); }, tapped: (a, b) => this.tap(a, b), still: () => {} });
    { let y = null; this.grab.addEventListener('pointerdown', e => { y = e.clientY; this.pulled = false; this.grab.setPointerCapture(e.pointerId); }); this.grab.addEventListener('pointerup', e => { const d = y === null ? 0 : e.clientY - y; y = null; if (Math.abs(d) > 14) { this.pulled = true; this.fold(d > 0); setTimeout(() => { this.pulled = false; }, 50); } }); } // the sheet is pulled up and down by its handle, or pressed
  }
  get open() { return !this.box.hidden; }
  /** How much of the map lies under the panels. */
  pads() { const r = this.box.getBoundingClientRect(), s = this.sheet.getBoundingClientRect(), c = (this.chips.offsetHeight ? this.chips : $('#mfind')).getBoundingClientRect(), side = r.width > r.height * 1.2; this.chart.board.pad = this.chart.look ? [c.bottom - r.top, 0, 0, 0] : side ? [0, 60, 0, s.height ? s.right - r.left : 0] : [c.bottom - r.top, 0, s.height ? r.bottom - s.top : 40, 0]; }
  aim(x, z, k) { this.pads(); this.chart.board.aim(x, z, k); this.chart.draw(this.g); }
  zoom(f, x, y) { this.pads(); this.chart.zoom(f, x, y); this.chart.draw(this.g); }
  /** The app comes to the front. */
  show(g) { const c = this.chart; this.g = g; this.act.face(this.ava); this.find.clear(); this.only(null, true); if (c.goal) this.tell(c.goal, false); else { c.sel = null; this.turnTo('near'); } this.fold(this.small); this.pads(); c.open(this.cv, g); this.draw(g); }
  get small() { return this.box.clientHeight < 520 && this.box.clientWidth < this.box.clientHeight * 1.2; }
  /** The phone is turned by `how`: one goes on looking at the same place, as near as before. */
  turned(how) { const b = this.chart.board; this.pads(); const [x, z] = b.eye(), { k } = b.v; how(); this.fold(this.small); this.told = ''; this.aim(x, z, k); this.draw(this.g); }
  fold(v) { this.folded = v; this.sheet.classList.toggle('folded', v); this.grab.setAttribute('aria-expanded', String(!v)); }
  turnTo(tab) { this.tab = tab; this.beside = false; $('#near').hidden = tab !== 'near'; this.place.hidden = tab !== 'place'; $('#hint').hidden = tab !== 'hint'; for (const b of this.nav.children) b.setAttribute('aria-pressed', String(b.dataset.k === (tab === 'near' ? 'near' : 'mark'))); this.told = ''; }
  go(k) { if (k === 'taxi') return this.act.taxi(null); this.act.looked(false); this.fold(false); if (k === 'near') { this.chart.sel = null; this.turnTo('near'); } else if (this.chart.goal) { const m = this.chart.goal; this.tell(m, false); this.aim(m.x, m.z, Math.max(.8, this.chart.v.k)); } else this.turnTo('hint'); this.chart.draw(this.g); this.draw(this.g); }
  only(k, quiet) { const b = this.chart.board; b.only = b.only === k ? null : k; for (const e of this.chips.children) e.setAttribute('aria-pressed', String(e.dataset.k === b.only)); if (k && b.only) { if (this.folded === false && this.tab === 'near') this.fold(true); if (this.chart.v.k < .45 && k !== 'star') this.zoom(.45 / this.chart.v.k); } if (!quiet) this.chart.draw(this.g); }
  tap(px, py) {
    const c = this.chart, [x, z] = c.at(px, py); if (c.look) return this.act.house(x, z); if (document.activeElement?.tagName === 'INPUT') document.activeElement.blur(); const s = c.hit(px, py); if (!s && !finished(x, z, 5)) return; const it = s && (s.sight || s.stop || s.art || s.poi); this.tell(it ? { sight: s.sight, stop: s.stop, art: s.art, poi: s.poi, x: it.x, z: it.z, name: it.name } : { x, z });
  }
  mark({ x, z, name, sight, stop, art, poi }) { this.chart.mark({ x, z, name, sight, stop, art, poi }, this.g); }
  /** How long a taxi would take from here; asked again as one moves on. */
  ask(p) { clearTimeout(this.asked); this.asked = setTimeout(() => { this.asked = 0; if (this.chart.sel === p && this.open) { this.from = this.g.taxi.here; this.taxi = this.g.taxi.plan(p); this.told = ''; this.draw(this.g); } }, 60); }
  /** The sheet about one thing; it also becomes the mark, and the way to it is drawn. */
  tell(p, mark = true) {
    const c = this.chart; if (mark) this.mark(p); c.sel = p; this.turnTo('place'); this.beside = mark && !c.goal; /* it is where one stands: something to read, and no way to go */ this.fold(false); const s = p.sight, $$ = q => $(q, this.place), kind = s ? 'star' : p.stop ? p.stop.kind : p.art ? p.art.mural ? 'mural' : 'statue' : p.poi?.kind;
    this.photo.hidden = !s; if (s) this.photo.src = `pics/${s.key}-view.webp`; this.place.classList.toggle('seen', !!s); const i = $$('.what i'); i.innerHTML = kind ? glyph(kind, 20) : line('pin', 20); i.style.setProperty('--c', kind ? HUE[kind] || '#5c7186' : '#ea4335'); put($$('.what b'), called(p)); const d = districtOf(p.x, p.z), street = streetOf(p.x, p.z, 60); put($$('.what span'), [p.poi ? say(KIND[p.poi.kind] || KIND.shop) : p.stop ? t('stop') : p.art ? t(p.art.mural ? 'mural' : 'monument') : s ? t('sight') : '', p.name && street ? say(street) : d && say(d) !== called(p) ? say(d) : ''].filter(Boolean).join(' · ') || t('point'));
    this.lines.replaceChildren(...(p.stop ? p.stop.lines.map(l => h('b', { data: { kind: l.kind } }, l.ref)) : [])); this.told = ''; this.taxi = null; this.ask(p); this.draw(this.g); c.draw(this.g);
    this.place.scrollTop = 0; if (mark) { this.pads(); const [ex, ez] = c.board.eye(), [t_, r_, b_, l_] = c.board.pad, r = c.board.rect, k = c.v.k; if (Math.abs(p.x - ex) * k > (r.width - l_ - r_) / 2 - 20 || Math.abs(p.z - ez) * k > (r.height - t_ - b_) / 2 - 30) { c.board.aim(p.x, p.z); c.draw(this.g); } } // what the sheet would hide comes into sight
  }
  clear() { const c = this.chart; c.sel = null; c.mark(null, this.g); this.turnTo('near'); this.draw(this.g); c.draw(this.g); }
  /** The whole way to the mark at once; without a mark, the search. */
  theway() { const c = this.chart, m = this.g.me; if (!c.goal) { $('#mseek').focus(); return; } this.pads(); const [a, b, d, e] = c.board.pad; c.board.pad = [a + 50, b + 40, d + 30, e + 40]; c.board.show([m, c.goal, ...c.line.map(([x, z]) => ({ x, z }))]); this.pads(); c.draw(this.g); }
  /** Every few frames. */
  draw(g) {
    this.g = g; if (!this.open) return; const c = this.chart, m = g.me; this.nav.children[1].classList.toggle('dot', !!c.goal); if (!c.goal && this.tab === 'place' && !this.beside) { c.sel = null; this.turnTo('near'); } /* one has come there */ if (this.beside && c.sel && hyp(c.sel.x - m.x, c.sel.z - m.z) > 30) { this.beside = false; this.mark(c.sel); this.ask(c.sel); this.told = ''; } /* and gone away again, still reading */ if (this.tab === 'place' && c.sel && this.taxi && !this.asked && !g.taxi.holds(this.taxi, this.from, c.sel, 60)) this.ask(c.sel);
    const key = `${this.tab}|${g.clock.h * 12 | 0}|${Math.round(m.x / 40)}|${Math.round(m.z / 40)}|${g.sky.temp | 0}|${g.ride?.kind}|${g.taxi.state}`; if (key === this.told) return; this.told = key; this.act.sky(this.wx);
    if (this.tab === 'near') { // the cards are made once; they change places as one walks, but never under a finger
      if (!this.deck) { this.deck = new Map(SIGHTS().map(s => [s, h('button', { data: { k: s.key }, on: () => { this.only(null, true); this.tell({ sight: s, x: s.x, z: s.z, name: s.name }); this.aim(s.x, s.z, Math.max(.9, c.v.k)); } }, h('img', { set: { src: `pics/${s.key}-view.webp`, alt: '', loading: 'lazy', draggable: 'false' } }), h('b', {}, say(s.name)), h('span'))])); }
      const l = SIGHTS().map(s => ({ s, d: hyp(s.x - m.x, s.z - m.z) })).sort((a, b) => a.d - b.d), k = l.map(e => e.s.key).join(); if (k !== this.order && this.touched()) this.told = ''; /* later */ else if (k !== this.order) { this.order = k; const { scrollLeft } = this.cards; this.cards.append(...l.map(e => this.deck.get(e.s))); this.cards.scrollLeft = scrollLeft; } for (const { s, d } of l) put(this.deck.get(s).lastChild, metres(d)); return;
    }
    if (this.tab !== 'place' || !c.sel) return; const p = c.sel, $$ = q => $(q, this.place), far = c.line.reduce((s, q, i, l) => i ? s + hyp(q[0] - l[i - 1][0], q[1] - l[i - 1][1]) : 0, 0) || hyp(p.x - m.x, p.z - m.z) * 1.25, own = g.ride && !g.ride.cab, on = g.taxi.aboard, busy = g.taxi.state && g.taxi.state !== 'there' && !on; /* one taxi at a time */
    this.walk.innerHTML = `${glyph(g.ride?.kind === 'bike' ? 'bike' : g.ride?.kind === 'boat' ? 'boat' : g.ride ? 'car' : 'walk', 20)}<span></span>`; this.walk.lastChild.textContent = mins(far / (g.ride?.kind === 'bike' ? 4 : g.ride ? DRIVE : WALK)); this.walk.hidden = on || this.beside; this.walk.setAttribute('aria-label', `${t('route')}: ${this.walk.lastChild.textContent}, ${metres(far)}`); this.walk.title = `${t('route')} · ${metres(far)}`;
    this.hail.hidden = !!(own || busy || this.beside); const q = this.taxi; this.hail.innerHTML = `${line('gate', 22)}<span></span>`; this.hail.lastChild.textContent = q?.long ? mins(q.long / PACE) : t('taxi'); this.hail.setAttribute('aria-label', `${t('hail')}${q?.long ? ': ' + mins(q.long / PACE) : ''}`); this.hail.title = t('hail');
    const v = p.poi && tell(p.poi, g.clock, g.sky), em = $$('em'), small = $$('small'); this.place.dataset.is = !v ? '' : !v.known ? 'guess' : v.open ? 'open' : 'shut'; put(em, v?.hours ? say(v.hours) : ''); put(small, v ? v.full ? say(v.full) : '' : p.sight ? say(p.sight.fact) : ''); this.busy(p.poi);
  }
  /** How full the place is through the day, by our estimate: a bar for every hour, this one darker. */
  busy(p) { this.bars.hidden = !p; if (!p) return; const c = this.g.clock, now = c.h | 0, l = Array.from({ length: 18 }, (_, i) => i + 6).map(k => [k, crowd(p, { ...c, h: k + .5 }, this.g.sky)]); hoursAt(p, c); this.bars.replaceChildren(...l.map(([k, v]) => h('i', { data: { h: k % 3 ? '' : k, on: k === now ? 1 : '' }, set: { style: `--v:${v.toFixed(2)}` } }))); }
}
/** The pin of the search field: half park, half river, with the sun in it. */
export const PIN = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="#1ea362" d="M12 22.500C9 18 4.500 14 4.500 9.300A7.500 7.500 0 0 1 12 1.800z"/><path fill="#2f7de1" d="M12 22.500c3-4.500 7.500-8.500 7.500-13.200A7.500 7.500 0 0 0 12 1.800z"/><circle cx="12" cy="9.200" r="3.300" fill="#ffd21f"/></svg>';
