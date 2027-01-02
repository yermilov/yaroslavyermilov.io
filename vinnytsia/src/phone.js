// The phone of the player: its body, the home screen and the three apps on it: the taxi (uklon.js), the map (maps.js) and the weather (weather.js). Put away, it still peeks out of the corner with the hour and the weather on it.
import { Uklon } from './uklon.js';
import { mins } from './maps.js';
import { Weather } from './weather.js';
import { PACE } from './taxi.js';
import { $, h, put } from './dom.js';
import { EN, t } from './words.js';

export { called, metres, minutes } from './maps.js';
const DATE = new Intl.DateTimeFormat(EN ? 'en-GB' : 'uk-UA', { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'Europe/Kyiv' }), two = v => String(v).padStart(2, '0');

export class Phone {
  /** act: { hush, order(to) -> what is wrong or '', doze, end (the taxi is called off), away, face(canvas), look(car), sky(element) -> is it dark, ahead() -> the forecast, high() -> does one look from above, first() says to come down, went() } */
  constructor(act) {
    this.act = act; this.box = $('#phone'); this.screen = null; this.g = null; this.goal = null; this.maps = null; this.side = false; this.taxi = new Uklon({ ...act, order: to => act.order(to) }, $('#ride')); this.n = 0; this.air = new Weather(); $('#glass').inert = true;
    for (const [q, f] of [['#tel', () => this.on ? act.away() : this.show()], ['#away', () => act.away()], ['#pill', () => this.home()], ['#a_taxi', () => this.show('taxi')], ['#a_map', () => this.show('map')], ['#a_air', () => this.show('weather')], ['#wx0', () => this.show('weather')], ['#live', () => this.show('taxi')]]) $(q).addEventListener('click', e => { f(); if (e.detail) $(q).blur(); });
  }
  get on() { return this.screen !== null; }
  /** Without a name: the phone comes out, or goes back into the pocket. While a taxi is on its way it opens there. */
  show(s = this.on ? null : this.g?.taxi.state && !this.act.high() ? 'taxi' : 'home') {
    if ((s === 'taxi' || s === 'map') && this.act.high()) return this.act.first(); // over the city one calls no taxi, and the map is what one looks at
    const was = this.screen; if (s && !was) this.act.hush(); if (s !== 'taxi') this.taxi.rest(); this.screen = s; this.box.classList.toggle('peek', !s); $('#glass').inert = !s; this.box.dataset.screen = s || ''; $('#home').hidden = !!s && s !== 'home'; $('#weather').hidden = s !== 'weather'; $('#taxi').hidden = s !== 'taxi'; $('#map').hidden = s !== 'map'; document.body.classList.toggle('mapped', s === 'map'); this.box.dataset.side = s === 'map' && this.side ? '1' : ''; $('#tel').setAttribute('aria-expanded', String(!!s)); this.taxi.told = this.told = ''; this.act.went(); if (s === 'map' && this.g) this.maps.show(this.g); if (this.g) this.draw(this.g, this.goal);
  }
  /** One step out: from an app to the home screen, from there into the pocket. */
  home() { this.screen === 'home' ? this.act.away() : this.show('home'); }
  /** The map lies on its side, or stands again. */
  turn() { this.maps.turned(() => { this.side = !this.side; this.box.dataset.side = this.side ? '1' : ''; }); }
  /** The window has another size. */
  resized() { if (!this.on || !this.g) return; this.taxi.framed = false; this.draw(this.g, this.goal); }
  offer(to) { this.show('taxi'); if (to) this.taxi.offer(to); }
  draw(g, goal) {
    this.g = g; this.goal = goal; const c = g.clock; put($('#stat b'), `${two(c.h | 0)}:${two(Math.min(59, c.h % 1 * 60 + 1e-6 | 0))}`); $('#stat').style.setProperty('--full', (1 - Math.max(0, (c.h + 17) % 24 - .5) / 26).toFixed(2)); // charged through the night, empty by the next
    if (this.screen === 'taxi') this.taxi.draw(g, goal); else if (this.screen === 'weather') this.air.draw(this.act.ahead()); else if (this.screen === 'map') { this.maps.draw(g); this.maps.chart.draw(g); } else this.start(g);
  }
  /** Between two of those: what moves on a map is drawn more often. */
  tick(g) { if (this.screen === 'taxi' && ++this.n % 2) this.taxi.frame(g); }
  start(g) {
    const c = g.clock, T = g.taxi, l = T.left(), dark = this.act.sky($('#wx0')); put($('#clock'), $('#stat b').textContent); put($('#date'), DATE.format(c.ms)); const src = `pics/wall-${dark ? 'night' : 'day'}.webp`; if ($('#wall').getAttribute('src') !== src) $('#wall').src = src;
    const live = $('#live'), s = T.state; live.hidden = !s || s === 'there' && !T.aboard; if (live.hidden) return; const key = `${s}|${T.early}`; if (key !== this.told) { this.told = key; live.replaceChildren(h('img', { set: { src: `pics/car-${T.car ? this.act.look(T.car) : 'sedan'}.webp`, alt: '' } }), h('b'), h('span', {}, t(s === 'seek' ? 'seeking' : s === 'coming' ? 'coming' : s === 'waiting' ? 'waits' : s === 'there' ? 'getout' : T.early ? 'stopping' : 'onway'))); } put($('b', live), l === null ? t('uklon') : l / PACE < 45 ? t('soon') : mins(l / PACE));
  }
}
