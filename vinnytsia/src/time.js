// What time it is in Vinnytsia, where the sun and the moon stand there, and what the weather does. No picture here.
import { clamp, rnd } from './world.js';
const RAD = Math.PI / 180, DAY = 864e5, HOUR = 36e5;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

/** The clock on the town hall for an instant: { h: 0..24, day: 0 Sunday .. 6, date: number of the day, month: 0..11 }. */
const F = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
export function clock(ms) {
  const p = {}; for (const { type, value } of F.formatToParts(ms)) p[type] = +value; const u = Date.UTC(p.year, p.month - 1, p.day);
  return { ms, h: p.hour + p.minute / 60 + p.second / 3600, day: new Date(u).getUTCDay(), date: Math.round(u / DAY), month: p.month - 1, of: p.day };
}
/** Days with a name of their own; on some of them nobody works. */
export const HOLIDAYS = [[11, 24, ['Святий вечір', 'Christmas Eve']], [11, 25, ['Різдво', 'Christmas Day']], [11, 31, ['Новий рік', 'New Year’s Eve']], [0, 1, ['Новий рік', 'New Year’s Day']], [7, 24, ['День Незалежності', 'Independence Day']], [2, 8, ['8 Березня', 'Women’s Day']]];
export const holiday = c => HOLIDAYS.find(h => h[0] === c.month && h[1] === c.of)?.[2] || null;
const FREE = [[11, 25], [0, 1], [7, 24]];
/** Is it a public holiday? What the map calls PH. */
export const feast = c => FREE.some(f => f[0] === c.month && f[1] === c.of);
/** Is it a day off? */
export const off = c => c.day % 6 === 0 || feast(c);
/** Does the didukh stand before the water tower? From 22 December to 6 January, then it is threshed: so it was announced for 2026, and here it is so every winter. */
export const didukhStands = c => c.month === 11 && c.of >= 22 || c.month === 0 && c.of <= 6;
/** The instant of the same local day at hour h. When the clocks change, an hour that comes twice means the first one, and one that never comes means an hour later. */
const ahead = ms => { const c = clock(ms); return Math.round((c.date * DAY + c.h * HOUR - ms) / 6e4) * 6e4; };
export const atHour = (ms, h) => { const local = clock(ms).date * DAY + h * HOUR, before = ahead(local - DAY), after = ahead(local + DAY), fits = [before, after].filter(o => ahead(local - o) === o); return local - (fits.length ? Math.max(...fits) : before); };

/** Where a body stands: a vector with x east, y up, z south. */
const seen = (ra, dec, ms, lat, lon) => { const d = ms / DAY + 2440587.5 - 2451545, g = (280.46061837 + 360.98564736629 * d + lon) * RAD, H = g - ra, s = Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(H), e = -Math.cos(dec) * Math.sin(H), n = Math.cos(lat * RAD) * Math.sin(dec) - Math.sin(lat * RAD) * Math.cos(dec) * Math.cos(H); return [e, s, -n]; };
export function sunAt(ms, lat = 49.232, lon = 28.4745) {
  const d = ms / DAY + 2440587.5 - 2451545, g = (357.529 + .98560028 * d) * RAD, l = (280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD;
  return seen(Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), Math.asin(Math.sin(e) * Math.sin(l)), ms, lat, lon);
}
/** The moon, to about a degree, and how much of it is lit. */
export function moonAt(ms, lat = 49.232, lon = 28.4745) {
  const d = ms / DAY + 2440587.5 - 2451545, L = (218.316 + 13.176396 * d) * RAD, M = (134.963 + 13.064993 * d) * RAD, K = (93.272 + 13.22935 * d) * RAD, l = L + 6.289 * RAD * Math.sin(M), b = 5.128 * RAD * Math.sin(K), e = 23.439 * RAD, S = (280.459 + .98564736 * d) * RAD;
  return { at: seen(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)), Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)), ms, lat, lon), lit: (1 - Math.cos(l - S)) / 2 };
}
/** How green the trees are: 0 bare, 1 full; and how yellow. */
export function season(c) { const m = c.month + (c.of - 1) / 31; return { leaf: smooth(3.3, 4.5, m) * (1 - smooth(9.4, 10.5, m)), gold: smooth(8.7, 9.8, m), grass: .25 + .75 * smooth(2.8, 4.2, m) * (1 - .8 * smooth(9.5, 11.3, m)) }; }

// --- weather: { cloud, rain, snow, cover, fog, wet, wind, temp, code, known }
const W = (o = {}) => ({ cloud: .3, rain: 0, snow: 0, cover: 0, fog: 0, wet: 0, wind: 3, temp: 8, code: 2, known: false, ...o });
/** What this month is usually like: for a page with no network. */
export function usual(c) { const t = [-3, -2, 3, 10, 16, 19, 21, 20, 15, 9, 3, -1][c.month], r = rnd(c.date), cold = t < 1; return W({ temp: t + (rnd(c.date + .3) - .5) * 5, cloud: clamp((c.month > 9 || c.month < 3 ? .75 : .4) + (r - .5) * .6, 0, 1), cover: cold ? rnd(c.date + .6) * .6 : 0, wet: cold ? .2 : 0, code: r > .6 ? 3 : 2 }); }
export const SKIES = { clear: W({ cloud: .08, code: 0 }), cloudy: W({ cloud: .95, code: 3 }), rain: W({ cloud: 1, rain: .6, wet: 1, wind: 5, code: 63 }), snow: W({ cloud: 1, snow: .7, cover: .85, temp: -4, code: 73 }), fog: W({ cloud: .8, fog: .8, wet: .4, wind: 1, code: 45 }) };
/** What falls from the sky or hangs over the ground, by the code of the weather service: { rain, snow, fog }. */
export function kind(k) {
  const snowing = k >= 71 && k <= 77 || k === 85 || k === 86, raining = !snowing && (k >= 51 && k <= 67 || k >= 80 && k <= 82 || k >= 95), hard = { 51: .15, 53: .25, 55: .35, 56: .2, 57: .3, 61: .35, 63: .6, 65: 1, 66: .35, 67: .6, 80: .4, 81: .7, 82: 1, 95: .8, 96: .9, 99: 1, 71: .3, 73: .6, 75: 1, 77: .3, 85: .5, 86: 1 }[k] || 0;
  return { rain: raining ? hard : 0, snow: snowing ? hard : 0, fog: k === 45 || k === 48 ? .85 : 0 };
}
/** Open-Meteo's answer in the game's terms. `raw`: the answer itself, for the days ahead (forecast.js). */
export function read(j) {
  const c = j?.current; if (!c || !Number.isFinite(c.temperature_2m) || !Number.isFinite(c.weather_code)) return null; const k = c.weather_code, n = v => Number.isFinite(v) ? v : 0, rainy = j.hourly?.precipitation || [], till = (j.hourly?.time || []).filter(v => v <= c.time).length || rainy.length, past = rainy.slice(Math.max(0, till - 7), till).reduce((s, v, i, a) => s + n(v) * (i + 1) / a.length, 0), { rain, snow, fog } = kind(k); // how wet the streets are comes from the hours that are over
  return W({ known: true, code: k, temp: c.temperature_2m, cloud: clamp(n(c.cloud_cover) / 100, 0, 1), rain, snow, cover: clamp(n(c.snow_depth) * 14, 0, 1), fog: fog || clamp(1 - n(c.visibility || 2e4) / 9e3, 0, .7), wet: clamp((rain ? .55 + rain : 0) + past * .5, 0, 1) * (c.temperature_2m < -3 ? .3 : 1), wind: n(c.wind_speed_10m) / 3.6, raw: j });
}
export const ASK = 'https://api.open-meteo.com/v1/forecast?latitude=49.23&longitude=28.47&current=temperature_2m,apparent_temperature,relative_humidity_2m,pressure_msl,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m,wind_direction_10m,visibility&hourly=precipitation,temperature_2m,weather_code,cloud_cover,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&past_hours=6&forecast_hours=72&forecast_days=10&timeformat=unixtime&timezone=Europe%2FKyiv';
export async function ask(get = globalThis.fetch) { try { const r = await get(ASK, { signal: AbortSignal.timeout(7000), referrerPolicy: 'no-referrer', credentials: 'omit' }); return r.ok ? read(await r.json()) : null; } catch { return null; } }
/** The key of the words for this weather. */
export const named = w => w.fog > .5 && !w.snow && !w.rain ? 'fog' : w.snow ? 'snow' : w.rain ? (w.rain < .3 ? 'drizzle' : 'rain') : w.cloud > .8 ? 'cloudy' : w.cloud > .35 ? 'partly' : 'clear';

/** How busy the streets are, 0 to 1, by hour and day and weather. */
const WORK = [.02, .01, .01, .01, .02, .08, .3, .75, 1, .75, .6, .65, .75, .75, .65, .7, .85, 1, .95, .7, .45, .3, .16, .07], REST = [.05, .03, .02, .01, .01, .03, .08, .15, .3, .5, .7, .85, .9, .9, .85, .85, .85, .8, .75, .65, .45, .3, .2, .1];
export function busy(c, w) { const t = off(c) ? REST : WORK, i = c.h | 0, k = c.h - i, b = t[i] * (1 - k) + t[(i + 1) % 24] * k; return { cars: b * (1 - .15 * (w?.snow || 0)), people: b * (1 - .55 * (w?.rain || 0)) * (1 - .3 * (w?.snow || 0)) * (w && w.temp < -8 ? .6 : 1) }; }
