// node tools/lanes.mjs     asks OpenStreetMap for the lanes of the streets that the described crossings name, and tells where they differ
//
// A record in src/junctions.js says where each lane leads (`lanes`) and where that was read (`map`: the number of the way before the stop
// line and its turn:lanes). world.js holds the two against each other, with no network (check.mjs "every described crossing"). This asks
// the map itself, so that `map` is never a copy by hand that nobody has looked at since: run it after touching a record, and when a
// crossing is rebuilt in town. It needs the network and is not one of the checks. Exit 1 when the map says something else.
import { JUNCTIONS } from '../src/junctions.js';
const want = JUNCTIONS.flatMap(J => Object.entries(J.map || {}).map(([arm, [id, turn]]) => ({ key: J.key, arm, id, turn }))), ids = [...new Set(want.map(w => w.id))];
if (!ids.length) { console.log('no record names a way of the map'); process.exit(0); }
const ask = async q => { let why = ''; for (const host of ['overpass-api.de', 'overpass.private.coffee', 'overpass-api.de']) { // 429, 502 and 504 are normal here; without a User-Agent the answer is 406
  try { const r = await fetch(`https://${host}/api/interpreter`, { method: 'POST', headers: { 'User-Agent': 'city-bake/1.0', 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q), signal: AbortSignal.timeout(90000) }); if (!r.ok) { why = `${host} ${r.status}`; continue; } const v = await r.json(); if (v.elements?.length) return v.elements; why = `${host} ${v.remark || 'empty answer'}`; } catch (e) { why = `${host} ${e.message}`; } }
  console.error(`the map did not answer: ${why}`); process.exit(2); };
const got = new Map((await ask(`[out:json][timeout:60];way(id:${ids.join(',')});out tags;`)).map(e => [e.id, e.tags || {}])); let bad = 0;
for (const w of want) { const t = got.get(w.id), now = t?.['turn:lanes'] ?? t?.['turn:lanes:forward'], ok = now === w.turn; if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${w.key} ${w.arm}: way ${w.id}${t ? ` (${t.name || t.highway}, lanes=${t.lanes ?? 'none'})` : ' is not in the map any more'}: turn:lanes=${now ?? 'none'}${ok ? '' : `, and the record has ${w.turn}`}`); }
console.log(bad ? `${bad} of ${want.length} differ: read the map, then change \`lanes\` and \`map\` of the record together` : `${want.length} arms as the map has them`); process.exit(bad ? 1 : 0);
