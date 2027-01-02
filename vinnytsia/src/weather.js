// The weather app on the phone. What it says is made in forecast.js; it chooses nothing.
import { icon, degrees } from './panel.js';
import { $, h, put, slides } from './dom.js';
import { EN, t } from './words.js';
const LANG = EN ? 'en-GB' : 'uk-UA', fmt = o => { const f = new Intl.DateTimeFormat(LANG, { timeZone: 'Europe/Kyiv', ...o }); return ms => f.format(ms); }, HM = fmt({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }), WEEK = fmt({ weekday: 'short' }), LONG = fmt({ weekday: 'long' }), one = new Intl.NumberFormat(LANG, { maximumFractionDigits: 1 });
const svg = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, SUN = { rise: svg('<path d="M3 18.500h18M6.500 18.500a5.500 5.500 0 0 1 11 0M12 9V3.500M9.500 6L12 3.500 14.500 6M4.500 11.500l1.500 1M19.500 11.500l-1.500 1"/>'), set: svg('<path d="M3 18.500h18M6.500 18.500a5.500 5.500 0 0 1 11 0M12 3.500V9M9.500 6.500L12 9l2.500-2.500M4.500 11.500l1.500 1M19.500 11.500l-1.500 1"/>') };
const look = (k, dark) => h('i', { html: icon(k, dark), data: { k: dark && k === 'clear' ? 'moon' : k } }), vane = a => { const e = h('i', { html: svg('<path d="M12 20V4M6.500 9.500L12 4l5.500 5.500"/>') }); e.style.rotate = `${a + 180}deg`; return e; }, percent = v => v >= 10 ? `${Math.round(v / 5) * 5} %` : '', big = s => s[0].toUpperCase() + s.slice(1);

export class Weather {
  constructor() { this.told = ''; slides($('#weather .hours')).setAttribute('aria-label', t('hours24')); $('#weather .days').setAttribute('aria-label', t('days10')); }
  /** f: from forecast.js. Made anew only when something in it has changed by what one can read. */
  draw(f) {
    const s = JSON.stringify(f, (k, v) => typeof v === 'number' && k !== 'ms' ? Math.round(v * 2) : k === 'ms' ? Math.round(v / 6e4) : v); if (s === this.told) return; this.told = s; const box = $('#weather'); box.dataset.sky = f.key; box.dataset.dark = f.dark ? '1' : '';
    put($('#wt'), degrees(f.temp)); put($('#wd'), t('w_' + f.key)); put($('#wr'), `${t('wmax')} ${degrees(f.hi)}, ${t('wmin')} ${degrees(f.lo)}`); const note = f.from === 'live' ? '' : t(f.from === 'own' ? 'f_own' : 'f_guess'); put($('#wn'), note); $('#wn').hidden = !note;
    $('#weather .hours').replaceChildren(...f.hours.map((v, i) => v.sun ? h('li.sun', {}, h('b', {}, HM(v.ms)), h('i', { html: SUN[v.sun] }), h('em'), h('span', {}, t('sun' + v.sun))) : h('li', { set: { title: t('w_' + v.key) } }, h('b', {}, i ? HM(v.ms) : t('w_now')), look(v.key, v.dark), h('em', {}, percent(v.pop ?? 0)), h('span', {}, degrees(v.temp)))));
    const lo = Math.min(...f.days.map(d => d.lo)), all = Math.max(1, Math.max(...f.days.map(d => d.hi)) - lo), at = v => `${((v - lo) / all * 100).toFixed(1)}%`;
    $('#weather .days').replaceChildren(...f.days.map((d, i) => { const bar = h('u', {}, h('s')); bar.style.setProperty('--a', at(d.lo)); bar.style.setProperty('--b', at(d.hi)); if (!i) { const dot = h('q'); dot.style.left = at(f.temp); bar.append(dot); } const name = i ? big(WEEK(d.ms + 432e5)) : t('today'); return h('li', { set: { title: `${i ? big(LONG(d.ms + 432e5)) : name}: ${t('w_' + d.key)}` } }, h('b', {}, name), look(d.key, false), h('em', {}, percent(d.pop)), h('span', {}, degrees(d.lo)), bar, h('span', {}, degrees(d.hi))); }));
    const tile = (k, v, more) => h('div', {}, h('dt', {}, t(k)), h('dd', {}, v), more || ''), turn = f.dir === null ? '' : h('small', {}, vane(f.dir), t('winds')[Math.round(f.dir / 45) % 8]);
    $('#weather .tiles').replaceChildren(tile('feels', degrees(f.feels)), tile('wind', `${one.format(Math.round(f.wind))} ${t('ms')}`, turn), tile('humid', `${Math.round(f.hum)} %`), tile('press', `${Math.round(f.press)} ${t('hpa')}`), tile('seen', `${one.format(f.vis < 10 ? Math.round(f.vis * 10) / 10 : Math.round(f.vis))} ${t('km')}`), tile('suns', f.rise ? `${HM(f.rise)} – ${HM(f.set)}` : '—'));
  }
}
