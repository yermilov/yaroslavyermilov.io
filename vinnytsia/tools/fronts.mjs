// A picture of every house front that was described by hand, each from across the street. ONLY=0,5 takes some of them by their place in the list.
// Run: node tools/shot.mjs ../apps/web/public/lab/vinnytsia OUT tools/fronts.mjs 960x640 step
import { LIST, known, plan } from '../src/soborna.js';
import { load } from './load.mjs';
import { DAYS } from './look.mjs';
export default async ({ run, shot, log }) => {
  const only = process.env.ONLY?.split(',').map(Number), go = js => run(`(async()=>{${js}})()`); await run(`document.body.className='play';1`); await go(`SAN.ht=SAN.floorAt;SAN.day(${DAYS.noon})`);
  const W = load(), houses = [...W.squares.values()].flatMap(s => s.b);
  for (const [i, [way, , , , f]] of LIST.entries()) { if (only && !only.includes(i)) continue; const b = houses.find(b => b[7] === way % 9973 && known(b[7], b[0])?.way === way), e = plan(b[0], b[6], known(b[7], b[0]))[0]; if (!e) continue; const h = e.f.h, s = i % 3 === 1 ? 7 : i % 3 === 2 ? -7 : 2, mx = e.x + e.t[0] * e.l / 2, mz = e.z + e.t[1] * e.l / 2;
    let best = null; for (const o of [s, -s, 0]) { const at = d => [mx + e.n[0] * d + e.t[0] * o * d / 20, mz + e.n[1] * d + e.t[1] * o * d / 20]; let d = 2; while (d < (+process.env.D || Math.max(24, h * 1.6)) && !W.inside(...at(d + 1.5))) d += .5; if (!best || d > best.d + 4) best = { d, p: at(d) }; } const [X, Z] = best.p; if (process.env.SAY) console.log(way, 'wall', e.i, 'long', e.l.toFixed(1), 'from', best.d);
    await go(`const X=${X},Z=${Z},Y=SAN.floorAt(X,Z);await SAN.still(g=>{g.ride=null;Object.assign(g.me,{x:X,z:Z,y:Y});g.traffic.length=0;g.people.length=0;g.maxCars=0;g.maxPeople=0});SAN.eye(X,Y+3.4,Z,${mx},${b[2] + h * .5},${mz},66);SAN.hud()`); await shot(`f${String(i).padStart(2, '0')}_${way}`); }
  log(JSON.stringify(await run(`({calls:SAN.rd.info.render.calls,tri:SAN.rd.info.render.triangles})`)));
};
