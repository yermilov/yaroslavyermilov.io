// node tools/walk.mjs [part of a kind or of what stands in the way]     a robot walks the city on foot and lists every place that holds one up.
// All footpaths of the map, the pavements of the three bridges and the doors of the shops, about 600 km, with the player's own movement (robot.mjs).
// N=4: that many processes, else a third of the cores. RUN=1: at a run. AT=x,z: only what is found within R=150 metres of there. JSON=1: the list for a program.
// What is known stands in walk.json. It ends with 1 when it finds a place that is not there, more things to step round than there were, or a door that does
// not work. SAVE=1 writes walk.json anew: after a repair, or when a new place was looked at and may stay.
import { spawn } from 'node:child_process'; import { availableParallelism } from 'node:os'; import { fileURLToPath } from 'node:url'; import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { FAULTS, doors, empty, follow, merge, news, ways } from './robot.mjs';
const [, , only = '', col] = process.argv, run = !!process.env.RUN, NOON = Date.UTC(2026, 9, 14, 9), NIGHT = Date.UTC(2026, 9, 14, 23, 30);
if (col !== undefined) { // one column of squares, with its neighbours around it
  const { load } = await import('./load.mjs'), I = +col, W = load(k => Math.abs(parseInt(k) - I) < 2), { Game } = await import('../src/sim.js'), { ROOMS, spot } = await import('../src/rooms.js'), g = empty(Game, NOON), out = { col: I, ways: 0, len: 0, jumped: 0, faults: [], doors: [] };
  for (const w of ways(W, k => parseInt(k) === I)) { const r = follow(W, g, w, { run }); out.ways++; out.len += r.len; out.jumped += r.jumped; out.faults.push(...r.faults.map(f => ({ what: w.what, ...f }))); }
  for (const w of doors({ ROOMS: ROOMS.filter(R => parseInt(R.key) === I), spot })) for (const night of w.what.endsWith('in') ? [false, true] : [false]) { const r = follow(W, empty(Game, night ? NIGHT : NOON), w), held = r.faults.some(f => f.kind === 'blocked'); out.doors.push({ what: w.what + (night ? ', at night' : ''), ok: night ? held : !r.faults.length, faults: r.faults }); }
  process.stdout.write(JSON.stringify(out));
} else {
const { columns: [c0, c1] } = JSON.parse(readFileSync(new URL('../zone.json', import.meta.url))), todo = Array.from({ length: c1 - c0 + 1 }, (_, i) => c0 + i).sort((a, b) => Math.abs(a) - Math.abs(b)), got = [], t0 = Date.now(); // the full ones in the middle first
const one = c => new Promise((ok, no) => { const p = spawn(process.execPath, [fileURLToPath(new URL(import.meta.url)), only, String(c)], { stdio: ['ignore', 'pipe', 'inherit'] }); let s = ''; p.stdout.on('data', b => s += b); p.on('close', code => code ? no(Error(`column ${c} ended with ${code}`)) : ok(JSON.parse(s))); });
await Promise.all(Array.from({ length: +process.env.N || Math.max(1, Math.round(availableParallelism() / 3)) }, async () => { while (todo.length) got.push(await one(todo.shift())); }));
const at = process.env.AT?.split(',').map(Number), far = +process.env.R || 150, sum = k => got.reduce((s, o) => s + o[k], 0), whole = merge(got.sort((a, b) => a.col - b.col).flatMap(o => o.faults)), all = whole.filter(f => (!only || `${f.kind} ${f.by} ${f.what}`.includes(only)) && (!at || Math.hypot(f.x - at[0], f.z - at[1]) < far)), gate = got.flatMap(o => o.doors), wrong = gate.filter(d => !d.ok);
const file = new URL('walk.json', import.meta.url), round = whole.filter(f => f.kind === 'around').length; if (process.env.SAVE) writeFileSync(file, `{"around": ${round}, "places": [\n${whole.filter(f => f.kind !== 'around').map(f => '  ' + JSON.stringify([f.kind, +f.x.toFixed(1), +f.z.toFixed(1), f.by])).join(',\n')}\n]}\n`);
const known = existsSync(file) ? JSON.parse(readFileSync(file)) : { around: 0, places: [] }, { fresh, gone } = news(whole, known);
if (process.env.JSON) console.log(JSON.stringify(all)); else {
  for (const [kind, means] of Object.entries(FAULTS)) { const l = all.filter(f => f.kind === kind).sort((a, b) => b.m - a.m), by = {}; for (const f of l) by[f.by] = (by[f.by] || 0) + 1; console.log(`\n${kind}: ${l.length}, ${means}${l.length ? `  (${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ')})` : ''}`); for (const f of l) console.log(`  ${`${f.x.toFixed(1)},${f.z.toFixed(1)}`.padEnd(17)}${f.by.padEnd(10)}${f.m.toFixed(1).padStart(6)} m  ${f.what}`); }
  console.log(`\ndoors: ${gate.length - wrong.length} of ${gate.length} as they should be${wrong.map(d => `\n  ${d.what}: ${d.faults.map(f => `${f.kind} ${f.by} ${f.x.toFixed(1)},${f.z.toFixed(1)}`).join('; ') || 'one gets in'}`).join('')}`);
  console.log(`${sum('ways')} ways, ${(sum('len') / 1000).toFixed(1)} km, ${sum('jumped') | 0} m of them could not be walked; new: ${fresh.length ? fresh.map(f => `${f.kind} ${f.by} ${f.x.toFixed(1)},${f.z.toFixed(1)}`).join('; ') : 'nothing'}; no longer there: ${gone.length}; to step round: ${round}, known ${known.around}; ${(Date.now() - t0) / 1000 | 0} s`);
}
process.exitCode = wrong.length || fresh.length || round > known.around ? 1 : 0; // no process.exit(): a long list still has to get through the pipe
}
