// VAR=a node tools/shot.mjs OUT tools/poster.mjs 1600x900 "step&q=full"     the picture behind the menu, taken from the game itself
const V = {
  wide: { t: 8, p: [3.06, 1.96, 4.40], yaw: 1.2, pitch: .22, bank: -.45, cam: { p: [4.05, 1.62, 5.2], t: [1.15, 1.70, 0], fov: 50 } },
  tall: { t: 8, p: [2.30, 2.16, 4.32], yaw: 1.2, pitch: .22, bank: -.45, cam: { p: [3.1, 1.6, 5.4], t: [.55, 1.36, -.4], fov: 66 } },
  cover: { t: 8, p: [2.30, 2.16, 4.32], yaw: 1.2, pitch: .22, bank: -.45, cam: { p: [3.1, 1.6, 5.4], t: [.62, 1.62, -.4], fov: 67 } }, // 520x650 DPR=2: the card in the lab
};
export default async ({ run, shot, sleep, log }) => { for (let k = 0; k < 900 && await run('SWALLOW.mode') !== 'step'; k++) await sleep(100); await sleep(500); await run(`document.getElementById('hud').style.display='none'`);
  for (const n of (process.env.VAR || 'wide').split(' ')) { const v = V[n]; log(n, JSON.stringify(await run(`(() => { const v = ${JSON.stringify(v)}; return SWALLOW.at(v.t + ${process.env.PH || 0}, { seed: 2, smear: 0, hands: () => ({}), poke: g => { g.p = [...v.p]; g.yaw = v.yaw; g.pitch = v.pitch; g.bank = v.bank; g.push = [0, 0, 0]; g.fold = 0; g.mode = 'fly'; g.cars = []; g.v = 3; g.rest = [g.t, [...g.p]]; }, cam: v.cam }); })()`))); await sleep(200); await shot('p-' + n); } };
