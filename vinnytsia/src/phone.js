// The phone of the player: a home screen, the app of the taxi for passengers, and the map. The rules of the taxi live in taxi.js, the map itself in chart.js.
import { PACE } from './taxi.js';
import { SIGHTS } from './talk.js';
import { districtOf, streetOf } from './life.js';
import { EN, say, t } from './words.js';

const $ = q => document.querySelector(q), put = (e, s) => { if (e.textContent !== s) e.textContent = s; };
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (tag === 'button') e.type = 'button'; return e; };
/** 850 m, 3,2 km; and how long that takes a taxi. */
export const metres = m => m < 950 ? `${Math.max(0, Math.round(m / 50) * 50)} ${EN ? 'm' : 'м'}` : `${(m / 1000).toFixed(1).replace('.', EN ? '.' : ',')} ${EN ? 'km' : 'км'}`;
export const minutes = m => m / PACE < 45 ? t('soon') : `≈ ${Math.max(1, Math.round(m / PACE / 60))} ${EN ? 'min' : 'хв'}`;
/** What a point of the map is called: its place, or its street, or its part of the city. */
export const called = p => { const s = p.name || streetOf(p.x, p.z, 60) || districtOf(p.x, p.z); return s ? say(s) : t('point'); };

export class Phone {
  /** do: { hush, map (opens the map), order (to) -> what is wrong or '', doze, end (the taxi is called off) } */
  constructor(act) {
    this.act = act; this.box = $('#phone'); this.screen = null; this.to = null; this.told = ''; this.g = null; this.goal = null; this.line = {};
    for (const [q, f] of [['#tel', () => this.on ? act.away() : this.show()], ['#telx', () => act.away()], ['#taxix', () => act.away()], ['#a_taxi', () => this.show('taxi')], ['#a_map', () => act.map()], ['#taxib', () => this.back()]]) $(q).addEventListener('click', e => { f(); if (e.detail) $(q).blur(); });
  }
  get on() { return this.screen !== null; }
  /** Without a name: the phone comes out, or goes back into the pocket. While a taxi is on its way it opens there. */
  show(s = this.on ? null : this.g?.taxi.state ? 'taxi' : 'home') {
    if (s && !this.on) this.act.hush(); if (s !== 'taxi') this.to = null; this.screen = s; this.box.hidden = !s; $('#home').hidden = s !== 'home'; $('#taxi').hidden = s !== 'taxi'; $('#tel').setAttribute('aria-expanded', String(!!s)); this.told = ''; if (this.g) this.draw(this.g, this.goal);
  }
  back() { if (this.to || this.pick) { this.to = null; this.pick = false; this.told = ''; this.draw(this.g, this.goal); } else this.show('home'); }
  /** The offer for one place: how far, how long, or why not. */
  offer(to) { this.show('taxi'); this.pick = false; this.to = to; this.said = this.g.taxi.plan(to); this.told = ''; this.draw(this.g, this.goal); }
  get view() { const s = this.g.taxi.state; return this.to ? 'offer' : this.pick || !s || s === 'there' ? 'where' : s; }
  /** Every few frames: made anew only when there is something else to see; the figures change in their places, so that a finger never loses its button. */
  draw(g, goal) {
    this.g = g; this.goal = goal; if (this.screen === 'home') put($('#home b'), $('#now b').textContent); if (this.screen !== 'taxi') return; const T = g.taxi; if (!T.aboard && this.pick) this.pick = false; const v = this.view, key = `${v}|${T.state}|${T.early}|${goal && !T.state ? goal.x + ' ' + goal.z : ''}|${this.to?.x}|${this.said?.no}`;
    if (key !== this.told) { const had = $('#ride').contains(document.activeElement); this.told = key; this.line = {}; $('#ride').replaceChildren(...this['on_' + v]().filter(Boolean)); $('#ride').scrollTop = 0; $('#taxib').hidden = false; if (had) $('#ride button')?.focus({ preventScroll: true }); }
    const l = T.left(); if (l !== null) this.last = l; if (this.line.far) put(this.line.far, l === null && !this.last ? '' : v === 'riding' ? `${metres(this.last)} · ${minutes(this.last)}` : minutes(this.last));
  }
  head(s, more) { const h = make('h2', '', s), p = make('p', '', more || ''); this.line.more = p; return [h, p]; }
  button(cls, s, f) { const b = make('button', cls, s); b.addEventListener('click', f); return b; }
  on_where() {
    const g = this.g, there = g.taxi.state === 'there' && g.taxi.aboard, [h, p] = this.head(there ? t('arrived') : t('whereto'), there ? t('getout') : ''), row = (name, to) => this.button('row', name, () => this.offer(to));
    const l = [h, there && p, this.button('main', t('onmap'), () => this.act.map())]; if (this.goal) l.push(row(`${t('tomark')}: ${called(this.goal)}`, this.goal)); return [...l, ...SIGHTS().map(s => row(say(s.name), { x: s.x, z: s.z, name: s.name }))];
  }
  on_offer() {
    const q = this.said, [h, p] = this.head(called(this.to), q.no ? t('no_' + q.no) : `${metres(q.long)} · ${minutes(q.long)}`); p.className = q.no ? '' : 'big';
    return [h, p, !q.no && this.button('main', t(this.g.taxi.aboard ? 'gothere' : 'order'), () => this.order()), this.button('soft', t('otherplace'), () => { this.to = null; this.pick = this.g.taxi.state === 'riding'; this.draw(this.g, this.goal); })];
  }
  order() { const no = this.act.order(this.to); if (no) { this.said = { no }; this.told = ''; } else { this.to = null; this.pick = false; this.last = 0; } this.draw(this.g, this.goal); }
  on_seek() { return [...this.head(t('seeking'), t('seekmore')), this.button('soft', t('cancel'), () => this.end())]; }
  on_coming() { const [h, p] = this.head(t('coming')); this.line.far = p; p.className = 'big'; return [h, p, make('p', '', t('look4')), this.button('soft', t('cancel'), () => this.end())]; }
  on_waiting() { return [...this.head(t('waits'), t('look4')), this.button('soft', t('cancel'), () => this.end())]; }
  on_riding() {
    const T = this.g.taxi, [h, p] = this.head(T.early ? t('stopping') : called(T.to)); this.line.far = p; p.className = 'big'; if (T.early) return [h, this.button('main', t('goon'), () => this.stop())];
    return [h, p, this.button('main', t('doze'), () => this.act.doze()), this.button('soft', t('stophere'), () => this.stop()), this.button('soft', t('other'), () => { this.pick = true; this.draw(this.g, this.goal); })];
  }
  stop() { this.g.taxi.stop(); this.draw(this.g, this.goal); }
  end() { this.act.end(); this.draw(this.g, null); }
}
