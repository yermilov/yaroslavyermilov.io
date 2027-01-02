// What the weather app on the phone shows: the hours and the days ahead. No picture here. It begins with the weather of the game, so the two never differ.
import { clamp, rnd } from './world.js';
import { atHour, clock, kind, named, sunAt, usual } from './time.js';
const HOUR = 36e5, DAY = 864e5, EDGE = Math.sin(-.833 * Math.PI / 180), num = v => Number.isFinite(v) ? v : null;
const up = ms => sunAt(ms)[1] - EDGE, noon = (ms, i) => atHour(atHour(ms, 12) + i * DAY, 12);
/** When the sun comes up and goes down on the day of `ms`: { rise, set }, instants or null. */
export function sun(ms) {
  const from = atHour(ms, 0), out = { rise: null, set: null }; for (let t = from, a = up(t); t < from + DAY; t += HOUR / 2) { const b = up(t + HOUR / 2); if (a < 0 !== b < 0) { let l = t, r = t + HOUR / 2; for (let i = 0; i < 12; i++) { const m = (l + r) / 2; if (up(m) < 0 === a < 0) l = m; else r = m; } out[a < 0 ? 'rise' : 'set'] = Math.round(r / 6e4) * 6e4; } a = b; } return out;
}
const sky = (code, cloud) => named({ fog: 0, cloud, ...kind(code) }), ofDay = code => sky(code, code < 2 ? .1 : code === 2 ? .5 : 1);
const heard = new WeakMap();
/** Open-Meteo's answer as { hours: [{ ms, temp, key, pop }], days: [{ ms, key, lo, hi, pop }], feels, hum, press, vis, dir }, or null where a part is missing. */
export function ahead(j) {
  if (!j || typeof j !== 'object') return null; if (heard.has(j)) return heard.get(j); const h = j.hourly, d = j.daily, c = j.current, whole = (o, l) => l.every(k => Array.isArray(o?.[k]) && o[k].length === o.time?.length); let r = null;
  if (whole(h, ['time', 'temperature_2m', 'weather_code']) && whole(d, ['time', 'weather_code', 'temperature_2m_max', 'temperature_2m_min'])) r = {
    hours: h.time.map((t, i) => ({ ms: t * 1e3, temp: num(h.temperature_2m[i]), key: sky(h.weather_code[i], (num(h.cloud_cover?.[i]) ?? 50) / 100), pop: num(h.precipitation_probability?.[i]) ?? 0 })).filter(v => v.temp !== null),
    days: d.time.map((t, i) => ({ ms: t * 1e3, key: ofDay(d.weather_code[i]), lo: num(d.temperature_2m_min[i]), hi: num(d.temperature_2m_max[i]), pop: num(d.precipitation_probability_max?.[i]) ?? 0 })).filter(v => v.lo !== null && v.hi !== null),
    feels: num(c?.apparent_temperature), hum: num(c?.relative_humidity_2m), press: num(c?.pressure_msl), vis: num(c?.visibility), dir: num(c?.wind_direction_10m) };
  heard.set(j, r); return r;
}
const POP = { clear: 0, partly: 5, cloudy: 20, fog: 10, drizzle: 60, rain: 85, snow: 80 }, HUM = { clear: 48, partly: 57, cloudy: 74, fog: 97, drizzle: 90, rain: 93, snow: 88 }, PRESS = { clear: 1024, partly: 1018, cloudy: 1011, fog: 1021, drizzle: 1006, rain: 1001, snow: 1004 }, SEE = { clear: 30, partly: 25, cloudy: 18, fog: .3, drizzle: 8, rain: 6, snow: 3 };
/** An hour or a sky that was chosen by hand, or no network: the day goes on as it is, and then come days as this month usually brings them. The same hour gives the same forecast. */
function made(ms, w) {
  const now = named(w), today = clock(ms).date, day = new Map(), of = i => { if (!day.has(i)) { const c = clock(noon(ms, i)), u = usual(c), wet = u.cloud > .55 && rnd(c.date + .77) > .4; day.set(i, { ...u, month: c.month, key: i ? wet ? u.temp < 1 ? 'snow' : 'rain' : named(u) : now }); } return day.get(i); };
  const at = t => { const c = clock(t), i = c.date - today, k = (c.h - 12) / 24, a = of(i), b = of(i + Math.sign(k || 1)), cloud = i ? a.cloud : w.cloud; return (a.temp * (1 - Math.abs(k)) + b.temp * Math.abs(k)) + [2, 2.5, 4, 5, 6, 6, 6, 6, 5, 4, 2.5, 2][a.month] * (1 - .6 * cloud) * Math.cos((c.h - 15) / 12 * Math.PI); }, off = w.temp - at(ms);
  const temp = t => at(t) + off * Math.exp(-Math.abs(t - ms) / HOUR / 36), key = t => { const i = clock(t).date - today, k = i < 1 || t - ms < 10 * HOUR ? now : of(i).key; return k === 'snow' && k !== now && temp(t) > 2 ? 'rain' : k === 'rain' && k !== now && temp(t) < -1 ? 'snow' : k; }, pop = (k, t) => clamp(POP[k] + Math.round((rnd(Math.floor(t / HOUR) + .4) - .5) * 4) * 5, 0, 100);
  const first = Math.ceil((ms + 1) / HOUR) * HOUR, hours = Array.from({ length: 26 }, (_, i) => { const t = first + i * HOUR, k = key(t); return { ms: t, temp: temp(t), key: k, pop: pop(k, t) }; });
  const days = Array.from({ length: 10 }, (_, i) => { const o = atHour(noon(ms, i), 0), l = []; for (let t = o, end = atHour(noon(ms, i + 1), 0); t < end; t += HOUR) l.push(temp(t)); /* 23 or 25 of them when the clocks change */ const k = i ? key(noon(ms, i)) : now; return { ms: o, key: k, lo: Math.min(...l), hi: Math.max(...l), pop: pop(k, o) }; }); return { hours, days };
}
/** What one feels, by temperature, damp and wind (Steadman). */
const feel = (t, hum, wind) => t + .33 * hum / 100 * 6.105 * Math.exp(17.27 * t / (237.7 + t)) - .7 * wind - 4;
/** Everything the app shows. ms: the clock of the game, w: its weather, raw: the last answer of the weather service, live: does the game go by it, own: was the hour or the sky chosen by hand, dark: is it night in the picture. */
export function forecast({ ms, w, raw, live, own, dark }) {
  const real = live && !own ? ahead(raw) : null, hours = real?.hours.filter(h => h.ms > ms) || [], days = real?.days.filter(d => clock(d.ms + DAY / 2).date >= clock(ms).date) || [], good = hours.length > 22 && days.length > 2 && hours[0].ms - ms <= HOUR && clock(days[0].ms + DAY / 2).date === clock(ms).date, f = good ? { hours, days } : made(ms, w), key = named(w), temp = w.temp, hum = good ? real.hum ?? HUM[key] : HUM[key];
  const list = [{ ms, temp, key, dark, pop: null }, ...f.hours.slice(0, 23).map(h => ({ ...h, dark: up(h.ms) < 0 }))]; for (const i of [0, 1]) { const s = sun(noon(ms, i)); for (const k of ['rise', 'set']) if (s[k] > ms && s[k] < list.at(-1).ms) { const n = list.findIndex(v => v.ms > s[k]); list.splice(n, 0, { ms: s[k], sun: k }); } }
  const all = f.days.slice(0, 10).map((d, i) => i ? d : { ...d, key: good ? d.key : key, lo: Math.min(d.lo, temp), hi: Math.max(d.hi, temp) });
  return { from: good ? 'live' : own ? 'own' : 'guess', temp, key, dark, hours: list, days: all, lo: all[0].lo, hi: all[0].hi, hum, wind: w.wind, dir: good ? real.dir : null, press: good ? real.press ?? PRESS[key] : PRESS[key], vis: good && real.vis !== null ? real.vis / 1e3 : SEE[key], feels: good ? real.feels ?? feel(temp, hum, w.wind) : feel(temp, hum, w.wind), ...sun(ms) };
}
