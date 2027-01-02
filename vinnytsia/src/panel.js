// The panels: a talk with a passer-by, the hour and the weather, words that people shout in the street.
import * as T from 'three';
import { Talk, cry } from './talk.js';
import { named } from './time.js';
import { READ } from './goods.js';
import { picture } from './icons.js';
import { say, t } from './words.js';

const $ = q => document.querySelector(q), svg = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, CLOUD = '<path d="M7 17.5a4 4 0 0 1-.4-8 5.5 5.5 0 0 1 10.6 1.1 3.5 3.5 0 0 1-.2 6.9z"/>', HIGH = '<path d="M7 13.5a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.200 6.600a3.500 3.500 0 0 1-.2 6.900z"/>';
const ICON = { sun: '<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M18.700 5.300l-1.500 1.500M6.800 17.200l-1.500 1.500"/>', moon: '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>', cloudy: CLOUD, partly: '<path d="M15.500 4.200v-1.700M20 6l1.100-1.100M21.500 10.500h1.300M11.300 6.200A4.200 4.200 0 0 1 19.500 9.500"/><path d="M6 19a3.600 3.600 0 0 1-.3-7.200 5 5 0 0 1 9.600 1 3.200 3.200 0 0 1-.2 6.200z"/>', rain: HIGH + '<path d="M8 17l-1.200 3.500M12.500 17l-1.200 3.500M17 17l-1.200 3.500"/>', drizzle: HIGH + '<path d="M9 17.500l-.6 1.700M14.500 17.500l-.6 1.700"/>', snow: HIGH + '<path d="M8 17.500v.1M12 20v.1M16 17.500v.1M8 21.500v.1M16 21.500v.1" stroke-width="2.800"/>', fog: '<path d="M4 8h12M7 12h13M4 16h11M18.500 16h1.500M19 8h1"/>' };
export const icon = (k, dark) => svg(ICON[k === 'clear' ? dark ? 'moon' : 'sun' : k === 'partly' && dark ? 'cloudy' : k]);
/** +7°, −3°, 0° */
export const degrees = v => { const n = Math.round(v); return `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}°`; };
const two = n => String(n).padStart(2, '0'), hhmm = h => `${two(h | 0)}:${two(Math.min(59, (h % 1) * 60 + 1e-6 | 0))}`, put = (e, s) => { if (e.textContent !== s) e.textContent = s; };

/** The talk: the other one's words, up to five things to ask, and a line for one's own question. */
export class Chat {
  constructor({ mark, voice, hush }) {
    Object.assign(this, { mark, voice, hush, talk: null, over: 0 }); this.box = $('#talk'); const send = () => { const i = $('#ask'), s = i.value.trim(); if (s) { i.value = ''; this.ask(s, s); } }; $('#send').addEventListener('click', send); $('#ask').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } }); // not a form: the frame of the site is a sandbox, and forms do nothing there
    $('#ask').placeholder = t('query'); $('#ask').setAttribute('aria-label', t('query')); $('#send').setAttribute('aria-label', t('send')); $('#bye').addEventListener('click', () => this.game?.endTalk('bye')); $('#bye').setAttribute('aria-label', t('close'));
  }
  open(game, p, again) { this.game = game; this.over = 0; this.last = false; this.talk = new Talk(game, p, again); this.box.hidden = false; document.body.classList.add('talking'); $('#ask').value = ''; this.put('', this.talk.hello()); }
  put(q, line) { const k = this.talk; put($('#talk b'), say(k.who())); put($('#you'), q); put($('#line'), say(line)); this.keys = this.over ? [] : k.options(); $('#opts').replaceChildren(...this.keys.map((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<kbd>${i + 1}</kbd><span></span>`; b.lastChild.textContent = say(k.label(o)); b.addEventListener('click', () => this.ask(o, say(k.label(o)))); return b; })); $('#own').hidden = !!this.over; this.voice(k.p, say(line)); }
  ask(what, shown) { if (!this.talk || this.over) return; const r = this.talk.ask(what); if (r.to) this.mark({ x: r.to.x, z: r.to.z, name: r.to.name }); this.last = !!r.end; if (r.end) this.over = 1.2 + say(r.text).length * .045; this.put(shown, r.text); if (r.end) $('#ask').blur(); }
  pick(i) { if (this.keys?.[i]) this.ask(this.keys[i], say(this.talk.label(this.keys[i]))); }
  tick(dt) { if (this.over && (this.over -= dt) <= 0) { this.over = 0; this.game.endTalk('bye'); } }
  /** The last words are said to the end, anything else breaks off with the talk. */
  close() { if (this.talk && !this.last) this.hush(this.talk.p); this.talk = null; this.over = 0; this.box.hidden = true; document.body.classList.remove('talking'); if (this.box.contains(document.activeElement)) document.activeElement.blur(); }
}

/** The hour and the weather: as in the real Vinnytsia now, or as one likes. `set({ hour, sky })`: null means «as now». */
export class Air {
  constructor(set) {
    this.set = set; this.hour = null; this.sky = null; this.box = $('#air'); const w = $('#skies'); for (const k of ['now', 'clear', 'cloudy', 'rain', 'snow', 'fog']) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.innerHTML = (k === 'now' ? '' : icon(k)) + '<span></span>'; b.lastChild.textContent = t('w_' + k); b.addEventListener('click', () => { if (k === 'now') this.hour = this.sky = null; else this.sky = k; this.send(); }); w.append(b); }
    const r = $('#hour'); r.setAttribute('aria-label', t('hour')); r.addEventListener('input', () => { this.hour = +r.value % 24; this.send(); }); $('#now').addEventListener('click', e => { this.show(); if (e.detail) $('#now').blur(); }); $('#airx').addEventListener('click', () => this.show(false)); $('#airx').setAttribute('aria-label', t('close'));
  }
  send() { this.set({ hour: this.hour, sky: this.sky }); this.told = ''; }
  show(v = this.box.hidden) { this.box.hidden = !v; $('#now').setAttribute('aria-expanded', String(v)); }
  /** Every few frames: the chip and, if open, the panel. */
  draw(clock, w, dark, live, later = 0) {
    const k = named(w), T0 = Math.round(w.temp), s = `${hhmm(clock.h)}|${k}|${T0}|${dark}|${this.hour === null}|${this.sky}|${live}|${!!later}`; if (s === this.told) return; this.told = s; put($('#now b'), hhmm(clock.h)); const i = `${k}${dark}`; if (this.i !== i) { this.i = i; $('#now i').innerHTML = icon(k, dark); } put($('#now span'), degrees(T0)); $('#now').setAttribute('aria-label', `${t('air')}: ${hhmm(clock.h)}, ${t('w_' + k)}, ${T0}°`); $('#now').title = t('air');
    if (document.activeElement !== $('#hour')) $('#hour').value = clock.h; put($('#hm'), hhmm(clock.h)); const own = this.hour !== null || this.sky || later; put($('#src'), own ? t('own') : live ? t('live') : t('guess')); for (const b of $('#skies').children) b.setAttribute('aria-pressed', String(own ? this.sky === b.dataset.k : b.dataset.k === 'now'));
  }
}

/** What the player carries: a square with a picture for every thing, a tap takes it in the hand. Above the squares, what is in the hand: its name and the button that uses it. And the round button of the same thing over the map. */
const DOES = {
  open: '<path d="M12 3.500v-1M3 12.500a9 9 0 0 1 18 0c-1.500-1.400-3-1.400-4.500 0-1.500-1.400-3-1.400-4.500 0-1.500-1.400-3-1.400-4.500 0-1.500-1.400-3-1.400-4.500 0zM12 12.500v6.500a2 2 0 0 1-4 0"/>', fold: '<path d="M12 3.500V2M12 3.500l4.500 11.500c-1.400 1.600-3 1.600-4.500.4-1.500 1.200-3.100 1.200-4.500-.4zM12 3.500v16a1.900 1.900 0 0 1-3.800 0"/>', eat: '<path d="M7.500 3v18M4.500 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2.500 0-3-2-3-4.500C14 6 15.500 3 17 3z"/>', drink: '<path d="M6 9h12l-1.300 12H7.300zM5 9h14M12 9l1.500-6.500H17M7 14h10"/>',
  read: '<path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5c-3.500-.5-6.500 0-8.500 1.500zM12 6.500V20"/>', smell: '<path d="M13.500 3c0 4-5.500 8.500-5.500 12.500 0 2.500 2.500 3 4 2 .8 2.500 4.500 2.500 5.500 0M4 8c-1.500-1.500 1-2.500-.3-4.500M4 20c-1.500-1.500 1-2.500-.3-4.500"/>', shake: '<path d="M8.500 6h7v12h-7zM8.500 9h7M5.500 8.500c-1.300 2-1.300 5 0 7M2.800 7c-1.800 3-1.800 7 0 10M18.500 8.500c1.300 2 1.300 5 0 7M21.200 7c1.800 3 1.800 7 0 10"/>',
};
export class Sack {
  constructor(hush) {
    this.hush = hush; this.cells = new Map(); this.box = $('#sack'); put($('#sack b'), t('bag')); $('#sackx').setAttribute('aria-label', t('close')); $('#sackx').addEventListener('click', () => this.show(false)); $('#act').addEventListener('click', () => { this.bag.use(); this.draw(this.bag); }); for (const [q, f] of [['#bagb', () => this.show()], ['#hold', () => this.use()]]) $(q).addEventListener('click', e => { f(); if (e.detail) $(q).blur(); });
  }
  show(v = this.box.hidden) { if (v) this.hush(); this.box.hidden = !v; $('#bagb').setAttribute('aria-expanded', String(v)); this.told = ''; if (this.bag) this.draw(this.bag); }
  does(it) { return it.verb === 'open' && this.bag.open ? 'fold' : it.verb; }
  use() { if (!this.bag.hand) return this.show(true); this.bag.use(); }
  left(it) { return it.all ? t(it.verb === 'drink' ? 'leftDrink' : 'leftEat') + it.left : ''; }
  /** A square lives as long as its thing: were it made anew at every bite, a finger already on it would press nothing. */
  cell(it) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i></i><u></u><s></s>'; b.title = say(it.name); b.addEventListener('click', () => { if (it.verb === 'open') this.bag.use(it); else this.bag.take(it === this.bag.hand ? null : it); this.draw(this.bag); }); return b; }
  /** Every few frames: the round button and, if open, the squares, when something has changed. */
  draw(bag) {
    this.bag = bag; const h = bag.hand, s = `${h?.key}|${h?.page}|${bag.open}|${bag.list.map(i => i.key + i.left)}|${this.box.hidden}`; if (s === this.told) return; this.told = s; const b = $('#hold'), look = (e, it) => { const k = it.key + (it.verb === 'open' && bag.open); if (e.dataset.k !== k) { e.dataset.k = k; e.innerHTML = picture(it, bag.open); } }; b.hidden = !h; if (h) { look($('#hold i'), h); b.title = `${t(this.does(h))}: ${say(h.name)}`; b.setAttribute('aria-label', b.title); } if (this.box.hidden) return;
    const l = $('#things'), act = $('#act'), was = document.activeElement, at = [...l.children].indexOf(was); for (const [it, c] of this.cells) if (!bag.list.includes(it)) { c.remove(); this.cells.delete(it); }
    for (const it of bag.list) { let c = this.cells.get(it); if (!c) { this.cells.set(it, c = this.cell(it)); l.insertBefore(c, l.querySelector('div')); } look(c.firstChild, it); const n = Math.ceil(it.left / it.all) || 1, part = it.all ? it.left / it.all - n + 1 : 1; /* two loaves are one square with «×2», a bitten one has a line that gets shorter */ put(c.children[1], n > 1 ? `×${n}` : ''); c.lastChild.hidden = part === 1; c.lastChild.style.setProperty('--part', part); c.setAttribute('aria-label', [say(it.name), c.children[1].textContent, this.left(it)].filter(Boolean).join(', ')); c.setAttribute('aria-pressed', String(it === h)); }
    const free = (4 - bag.list.length % 4) % 4 /* to the end of the row only: on a phone one row more hides the button of the bag */, no = l.querySelectorAll('div'); for (let i = no.length; i < free; i++) l.append(document.createElement('div')); for (let i = free; i < no.length; i++) no[i].remove();
    act.hidden = !h; put($('#inhand span'), h ? say(h.name) : t(bag.list.length > 1 ? 'bagtip' : 'shops')); put($('#inhand small'), h ? this.left(h) : ''); $('#inhand').classList.toggle('tip', !h); if (h) { const v = this.does(h); if (act.dataset.v !== v) { act.dataset.v = v; act.innerHTML = svg(DOES[v]) + '<span></span>'; act.lastChild.textContent = t(v); } act.setAttribute('aria-label', b.title); }
    if (was === act && !h || at >= 0 && !was.isConnected) l.querySelectorAll('button')[Math.min(Math.max(was === act ? this.at : at, 0), bag.list.length - 1)].focus(); if (bag.list.includes(h)) this.at = bag.list.indexOf(h); /* a thing leaves the bag at its last bite, a moment before it leaves the hand */ const p = $('#leaf'), page = h?.verb === 'read' && h.page >= 0 ? say(READ[h.id][h.page]) : ''; p.hidden = !page; put(p, page.replaceAll(' / ', '\n'));
  }
}

/** Words above the heads of people who shout. */
export class Cries {
  constructor() { this.l = []; this.v = new T.Vector3(); this.pool = Array.from({ length: 4 }, () => { const d = document.createElement('div'); d.className = 'cry'; d.hidden = true; $('#cries').append(d); return d; }); }
  add(p, key) { const old = this.l.find(c => c.p === p); if (old) this.l.splice(this.l.indexOf(old), 1); if (this.l.length > 3) this.l.shift(); const s = say(cry(p, key)); this.l.push({ p, s, t: 1.6 + s.length * .05 }); return s; }
  draw(dt, cam) { this.l = this.l.filter(c => (c.t -= dt) > 0 && !c.p.dead && !c.p.talk); this.pool.forEach((d, i) => { const c = this.l[i]; if (!c) { d.hidden = true; return; } this.v.set(c.p.x, (c.p.y || 0) + (c.p.fall ? 1 : 2.1), c.p.z); const far = this.v.distanceTo(cam.position); this.v.project(cam); const on = this.v.z < 1 && Math.abs(this.v.x) < .95 && Math.abs(this.v.y) < .95 && far < 34; d.hidden = !on; if (on) { put(d, c.s); d.style.transform = `translate(-50%,-100%) translate(${((this.v.x * .5 + .5) * innerWidth).toFixed(1)}px,${((.5 - this.v.y * .5) * innerHeight).toFixed(1)}px)`; d.style.opacity = Math.min(1, c.t * 3); } }); }
}

