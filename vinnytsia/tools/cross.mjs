// node tools/cross.mjs [hours] [part of a crossing's key]     a day of the game at every described crossing, watched from outside
// FROM=15 starts at three in the afternoon instead of midnight; HOURLY=1 prints a line every hour, with the cars of that hour: when they fall to a handful by day, look where the cars of the game stand (on 31.12.2026: nose to nose on a service road beside Kalichanska Square).
//
// The watcher takes no word from the rules: it sees where every car, tram and walker IS, and asks the record of the crossing
// (src/junctions.js) whether that was allowed. With no argument: 24 hours at each crossing, each in its own process.
// check.mjs runs the same watcher for a few minutes.
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot;

/** Do two boxes overlap by more than `slack` metres? Each: x, z, a, L and W (halves). */
export function overlap(p, q, slack = .15) {
  for (const b of [p, q]) for (const [ax, az] of [[sin(b.a), cos(b.a)], [cos(b.a), -sin(b.a)]]) { const d = Math.abs((q.x - p.x) * ax + (q.z - p.z) * az), r = o => Math.abs(sin(o.a) * ax + cos(o.a) * az) * o.L + Math.abs(cos(o.a) * ax - sin(o.a) * az) * o.W; if (d > r(p) + r(q) - slack) return false; }
  return true;
}
/** A place to stand and look: off the road and the rails, outside the houses, as near the middle of the crossing as that allows. */
export function stand(W, J) {
  let best = null; for (let r = 12; r < 60 && !best; r += 3) for (let a = 0; a < 6.28; a += .3) { const x = J.x + sin(a) * r, z = J.z + cos(a) * r; if (!W.inside(x, z) && W.tramAt(x, z) > 6 && !W.touch(x, z, 1, W.ht(x, z)).length && !W.B.edges.some(e => Math.abs(e.p[0] - x) < e.len + 20 && Math.abs(e.p[1] - z) < e.len + 20 && W.project(e, x, z).d < e.w / 2 + 5)) { best = { x, z, y: W.floor(x, z, 1e3) }; break; } }
  return best;
}
/** Watches crossing J in game g. Call step() after every step of the game; read the lists when done. */
export function watch(W, g, J) {
  const { B, along, project, state, walk, roadAt, way, keep } = W, out = new Map(J.out.map(x => [way(x.e, x.d), x.arm])), inner = new Set(J.inner), cars = new Map(), feet = new Map(), liners = new Map(), touching = new Set(), fallen = new Set(), bumped = new Set();
  const o = { J, passed: 0, by: {}, lanes: {}, red: [], amber: 0, lane: [], way: [], blink: [], hit: [], gone: [], foot: [], walked: 0, trams: 0, tramRed: [], after: [], rail: [], early: [], stood: 0, where: '', stoodLiner: 0, whereLiner: '', steps: 0, most: 0 };
  const at = (x, z) => `${Math.round(x)},${Math.round(z)}`, time = () => g.now / 1000 + g.t, clock = () => { const s = Math.round(g.t); return `${s / 3600 | 0}:${String(s / 60 % 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, near = (c, r) => hyp(c.x - J.x, c.z - J.z) < J.r + r;
  o.step = () => {
    const t = time(), k = o.steps++, live = new Set(); o.most = Math.max(o.most, g.traffic.length);
    for (const c of g.traffic) {
      live.add(c.id); let r = cars.get(c.id); if (!r) cars.set(c.id, r = { c, stand: 0 }); r.x = c.x; r.z = c.z; r.far = hyp(c.x - g.at.x, c.z - g.at.z); r.here = c.mv?.ap.J === J || inner.has(c.e); // on its way to this crossing or in it: a line of cars on a street that leads away belongs to the next one
      // how long it stands
      if (c.hit === undefined && Math.abs(c.v) < .3 && r.here && near(c, 60)) { r.stand += 1 / 60; if (r.stand > o.stood) { o.stood = r.stand; o.where = `${at(c.x, c.z)} at ${clock()}${c.mv ? ' for ' + c.mv.key : ''}`; } } else r.stand = 0;
      // over a stop line: when, in which lane, with which blinker
      const p = J.in.get(way(c.e, c.dir)); if (p || c.mv && c.pk <= 0) r.left = false; // on its way to a described crossing again
      if (p) { const e = p.e, s = project(e, c.x + sin(c.a) * c.L, c.z + cos(c.a) * c.L).s, u = e.len - p.stop - (p.d > 0 ? s : e.len - s);
        if (r.p === p && r.u > 0 && u <= 0) { const m = project(e, c.x, c.z).s, q = along(e, m), a = q.a + (p.d < 0 ? Math.PI : 0), off = -(c.x - q.x) * cos(a) + (c.z - q.z) * sin(a); const offs = p.offs.map((v, i) => keep(e, m, v, i)), wide = Math.min((e.one ? e.w : e.w / 2) / offs.length, ...offs.slice(1).map((v, i) => v - offs[i])); /* where the carriageway beside it squeezes the lanes, they are where the cars are told to keep and as narrow as that leaves them */ let lane = 0; offs.forEach((v, i) => { if (Math.abs(v - off) < Math.abs(offs[lane] - off)) lane = i; }); r.cross = { p, t, lane, off, out: Math.abs(offs[lane] - off) > wide / 2 - c.W + .35, /* a wheel over the edge of its lane */ blink: c.blink || 0, v: c.v, x: c.x, z: c.z, when: clock() }; }
        r.p = p; r.u = u; }
      else { r.p = null; const x = r.cross; if (x) { const arm = out.get(way(c.e, c.dir));
        if (arm !== undefined) { const key = x.p.arm + '>' + arm, m = J.mv.get(key), note = `${key} ${at(x.x, x.z)} at ${x.when}`; r.cross = null; r.left = true; o.passed++; o.by[key] = (o.by[key] || 0) + 1; o.lanes[x.p.arm + x.lane] = (o.lanes[x.p.arm + x.lane] || 0) + 1;
          if (!m) { o.way.push(note); o.tell?.('way ' + note, c); } else { const l = m.minor ? 'green' : state(J, key, x.t); if (l === 'red') o.red.push(note); if (l === 'amber') o.amber++; if (!m.lanes.includes(x.lane) || x.out) { o.lane.push(`${note} lane ${x.lane}${x.out ? ' and not in it' : ''}`); o.tell?.('lane ' + note + ' off ' + x.off.toFixed(1), c); } if (x.blink !== (m.turn === 'left' ? -1 : m.turn === 'right' ? 1 : 0)) o.blink.push(`${note} ${m.turn}, blinker ${x.blink}`); } }
        else if (!inner.has(c.e)) { o.way.push(`${x.p.arm} to a street that is no way out ${at(c.x, c.z)} at ${x.when}`); r.cross = null; } } }
    }
    for (const [id, r] of cars) if (!live.has(id)) { cars.delete(id); if (r.far < 340 && r.here && near(r, 60) && !g.loose.some(c => c.owner === id)) { o.gone.push(`${at(r.x, r.z)} at ${clock()}${r.c.lost ? ' lost' : r.c.jam > 14 ? ' before a tram' : r.c.wait > 25 ? ' waited' : ''}`); o.tell?.('gone', r.c); } }
    // trams, trolleybuses and buses over their stop lines
    for (const v of g.rolling) { const was = liners.get(v.id), l = B.transit[v.line]; let lit = was && was.line === v.line && v.v > .1 ? was.lit : undefined; if (was && was.line === v.line) for (const p of g.passes(l)) if (p.J === J && was.s < p.stop && v.s >= p.stop) lit = state(J, p.key, t); /* the light counts that its nose met at the line; it is known only a metre on whether it drives or has stopped a little over, and who stood there is judged when he goes on */ if (was && was.line === v.line) for (const p of g.passes(l)) if (p.J === J && was.s < p.stop + 1 && v.s >= p.stop + 1 && v.s - was.s < 3) { o.trams++; o.by[v.kind + ' ' + p.key] = (o.by[v.kind + ' ' + p.key] || 0) + 1; if ((lit || state(J, p.key, t)) === 'red') o.tramRed.push(`${v.kind} ${p.key} at ${clock()}`); } const here = v.v < .1 && !(v.hold > 0) && near(v, 60) && g.passes(l).some(p => p.J === J && v.s > p.stop - 80 && v.s < p.s1 + 10), stand = here && was ? was.stand + 1 / 60 : 0; if (stand > o.stoodLiner) { o.stoodLiner = stand; o.whereLiner = `${v.kind} ${v.id} ${at(v.x, v.z)} at ${clock()}`; } /* not at its halt: before this crossing or in it */ liners.set(v.id, { s: v.s, line: v.line, stand, lit }); }
    if (k % 3 === 0) {
      // whatever drives into something
      const l = g.traffic.filter(c => near(c, 40)), now = new Set(), meet = (a, b, what, list = o.hit, when = '') => { const key = a.id + ' ' + what + when; now.add(key); if (!touching.has(key)) { list.push(`${what} ${at(a.x, a.z)} at ${clock()}`); o.tell?.('hit', a, b); } }, gone = c => cars.get(c.id)?.left, round = b => hyp(b.L || 4, b.W || 1.2);
      for (let i = 0; i < l.length; i++) { const a = l[i]; for (let j = i + 1; j < l.length; j++) { const b = l[j]; if (hyp(a.x - b.x, a.z - b.z) < round(a) + round(b) && !(a.e.cls === 'service' && b.e.cls === 'service') && overlap(a, b)) meet(a, b, 'car ' + b.id, gone(a) && gone(b) ? o.after : o.hit); } // two cars in a yard are not at this crossing; two that have both been seen through it and out (where its two ways out run together again) are told apart: that corner belongs to the next one. `round`: the circle around a body, not its half length, or two that touch with their corners are never looked at
        for (const v of g.rolling) if (v.body && hyp(a.x - v.x, a.z - v.z) < 40) v.body.forEach((q, n) => { if (hyp(a.x - q.x, a.z - q.z) < round(a) + round(q) && overlap(a, { x: q.x, z: q.z, a: q.a, L: q.L, W: q.W })) meet(a, q, `${v.kind} ${v.id}.${n}`); });
      }
      // two trams or buses in one place: nothing in the game pushes them apart, so only their outlines tell. Wrong like any blow, except in the first minute (`early`): a game begins with every tram and bus put where the timetable says, at speed, whatever the lights show
      const R = g.rolling.filter(v => v.body && near(v, 60)); for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const v = R[i], w = R[j]; if (hyp(v.x - w.x, v.z - w.z) < 60) for (const q of v.body) for (const u of w.body) if (hyp(q.x - u.x, q.z - u.z) < round(q) + round(u) && overlap(q, u)) meet({ id: v.kind + v.id, x: q.x, z: q.z, a: q.a, v: v.v, liner: v }, { id: w.kind + w.id, x: u.x, z: u.z, a: u.a, v: w.v, liner: w }, `${v.kind} ${v.id} and ${w.kind} ${w.id}`, g.t < 60 ? o.early : o.rail, g.t < 60 ? ' early' : ''); } /* two that are still in each other when the minute is over are told again, as a collision */
      // a car that the game itself counts as crashed (`hit`: it stands there dented), whatever it ran into: the outlines above miss a blow from the side at speed
      for (const c of l) { const was = bumped.has(c.id); if (c.hit !== undefined && !was) { bumped.add(c.id); if (c.by !== 'me' && !(c.e.cls === 'service') && ![...touching].some(k => k.startsWith(c.id + ' ') || k.endsWith('car ' + c.id))) { let by = 'something', best = 6; for (const v of g.rolling) for (const q of v.body || []) { const d = hyp(q.x - c.x, q.z - c.z) - (q.L || 4); if (d < best) { best = d; by = v.kind + ' ' + v.id; } } for (const b of g.traffic) if (b !== c) { const d = hyp(b.x - c.x, b.z - c.z) - b.L; if (d < best) { best = d; by = 'car ' + b.id; } } o.hit.push(`car ${c.id} and ${by} ${at(c.x, c.z)} at ${clock()}`); o.tell?.('hit', c, null); } } else if (c.hit === undefined && was) bumped.delete(c.id); }
      // somebody on foot or on a bicycle is knocked down: the game's own measure of a collision with a person (slower than 2.4 m/s it is a push aside, sim.js `run`)
      for (const p of g.people) { const was = fallen.has(p.uid); if (p.fall && !was) { fallen.add(p.uid); if (near(p, 40)) { let by = null, best = 9; for (const c of g.traffic) { const d = hyp(c.x - p.x, c.z - p.z) - c.L; if (d < best) { best = d; by = c; } } for (const v of g.rolling) for (const q of v.body || []) { const d = hyp(q.x - p.x, q.z - p.z) - (q.L || 4); if (d < best) { best = d; by = { id: v.kind + ' ' + v.id, x: q.x, z: q.z, v: v.v, a: v.a, liner: v }; } } if (by) { o.hit.push(`${p.bike ? 'cyclist' : 'walker'} ${p.uid} by ${by.liner ? by.id : 'car ' + by.id} ${at(p.x, p.z)} at ${clock()}`); o.tell?.('hit', by, p); } } } else if (!p.fall && was) fallen.delete(p.uid); }
      touching.clear(); for (const key of now) touching.add(key);
    }
    if (k % 6 === 0) for (const p of g.people) {
      // who steps on the road by a light: was it theirs?
      // `feet`: since when he has been off the roadway, or -1 once he is counted. Counted is who has stood beside it for a second and is then well inside it, walking across: not who steps into the gutter out of a tram's way, nor who comes over from the next street of the same crossing
      if (p.in || p.bike || p.fall || p.gate || p.board || hyp(p.x - g.at.x, p.z - g.at.z) > 85 || !near(p, 40)) { feet.delete(p.uid); continue; } const q = roadAt(p.x, p.z, e => e.cls !== 'service'), was = feet.get(p.uid);
      if (q.gap > -.25) { if (!(was >= 0)) feet.set(p.uid, g.t); continue; } if (!(was >= 0)) continue; if (g.t - was < 1) { feet.set(p.uid, -1); continue; } if (q.gap > -1.2) continue; feet.set(p.uid, -1); if (p.flee && g.t - p.flee[2] < 4) continue; // out of a tram's way and across its other track, where a path was drawn between two tracks: that is no walk on red, and if a car touches him there, that is counted as a blow
      if (Math.min(q.s, q.e.len - q.s) < 30) { const G = B.signal.get(q.s < q.e.len / 2 ? q.e.a : q.e.b); if (G === J && Math.abs(Math.cos(p.a - along(q.e, q.s).a)) < .75) { o.walked++; if (!walk(G, q.e, t, 0)) o.foot.push(`${at(p.x, p.z)} at ${clock()}`); } }
    }
  };
  /** What went wrong, in words; empty when nothing did. `limit`: the longest anybody may stand, in seconds. */
  o.wrong = (limit = 3 * J.cycle) => [['ran a red light', o.red], ['turned from a wrong lane', o.lane], ['took a forbidden way', o.way], ['turned without a blinker', o.blink], ['hit', o.hit], ['taken away', o.gone], ['walked on red', o.foot], ['tram or bus on red', o.tramRed], ['a tram or bus in the place of another', o.rail]].filter(x => x[1].length).map(([n, l]) => `${n} ${l.length}: ${l.slice(0, 3).join('; ')}`).concat(o.stood > limit ? [`stood ${Math.round(o.stood)} s ${o.where}`] : [], o.stoodLiner > limit ? [`stood ${Math.round(o.stoodLiner)} s ${o.whereLiner}`] : []);
  o.sum = () => `${o.passed} cars over the stop lines (${Object.entries(o.by).filter(([k]) => !k.includes(' ')).map(([k, n]) => `${k} ${n}`).join(', ')}), ${o.amber} on amber, ${o.trams} trams and buses, ${o.walked} walkers; longest wait ${Math.round(o.stood)} s, of a tram or bus ${Math.round(o.stoodLiner)} s; at most ${o.most} cars at once${o.after.length ? `; ${o.after.length} cars touched after both had left it (${o.after.slice(0, 2).join('; ')})` : ''}${o.early.length ? `; ${o.early.length} times a tram or bus in the place of another in the first minute, as the game put them` : ''}`;
  return o;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const hours = +process.argv[2] || 24, only = process.argv[3], one = process.env.ONE;
  if (one === undefined) { // one process for each crossing
    const { JUNCTIONS } = await import('../src/junctions.js'), list = JUNCTIONS.map((j, i) => [j, i]).filter(([j]) => !only || j.key.includes(only));
    const codes = await Promise.all(list.map(([j, i]) => new Promise(done => { const p = spawn(process.execPath, [process.argv[1], String(hours)], { env: { ...process.env, ONE: String(i) }, stdio: 'inherit' }); p.on('exit', done); })));
    process.exit(codes.some(c => c) ? 1 : 0);
  }
  const { load } = await import('./load.mjs'), W = load(), { Game, DT } = await import('../src/sim.js');
  const J = W.B.cross[+one], at = stand(W, J), g = new Game({ cars: 44, people: 60, timed: !!process.env.REAL, now: Date.UTC(2026, 9, 13, 21 + (+process.env.FROM || 0)) }); Object.assign(g.me, at); const o = watch(W, g, J), none = { go: 0, turn: 0, look: 0 }, t0 = Date.now();
  for (let h = 0, was = 0; h < hours; was = o.passed, h++) { for (let n = 0; n < 3600 / DT; n++) { g.step(none); o.step(); g.events.length = 0; } if (process.env.HOURLY) console.log(`${J.key} ${h + 1} h: ${o.passed} cars, ${o.passed - was} of them in this hour, ${(Date.now() - t0) / 1000 | 0} s of the run; apart: ${o.after.length} cars touched after both had left${o.wrong().map(x => '\n     ' + x).join('')}`); }
  const bad = o.wrong(); if (process.env.ALL) for (const k of ['red', 'lane', 'way', 'blink', 'hit', 'gone', 'foot', 'tramRed']) if (o[k].length) console.log(`${J.key} ${k}: ${o[k].join(' | ')}`); console.log(`${bad.length ? 'FAIL' : 'ok  '} ${J.name[1]}, ${hours} h from ${+process.env.FROM || 0}:00, watched from ${Math.round(at.x)},${Math.round(at.z)}: ${o.sum()}${bad.length ? '\n     ' + bad.join('\n     ') : ''}`); process.exit(bad.length ? 1 : 0);
}
