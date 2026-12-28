// node tools/shot.mjs OUT tools/look.mjs 1536x1024 q=desk     the four pictures without the buttons, and what they cost
export default async ({ run, shot, begin, sleep, log }) => {
  log('started in', await begin(), 's', JSON.stringify(await run('BUS.scene.took'))); await run(`document.querySelector('nav').style.display = 'none'`);
  for (const v of 'ABCD') { await run(`BUS.scene.view('${v}')`); await sleep(400); const p = await run('BUS.scene.probe()'); await sleep(150); await shot(v); log(v, JSON.stringify(p)); log('  thousands of triangles', JSON.stringify(await run('BUS.scene.kinds()'))); }
};
