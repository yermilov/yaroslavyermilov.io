// node tools/shot.mjs OUT tools/cards.mjs 800x500 q=desk     cards that cannot hold the scene: each must end with the photo and a way on, never with a black picture. The last one must work.
// Every trick sets HIT when it has really spoiled something: a case that never fired proves nothing.
const P = 'WebGL2RenderingContext.prototype', spoil = (what, body) => `{ const f = ${what}; ${what} = function (...a) { ${body} return f.apply(this, a); }; }`;
const NO_ROOM = spoil(`${P}.renderbufferStorageMultisample`, 'window.HIT = 1; a[3] = 1e6;');
export default async ({ run, shot, sleep, send, find, log, errors }) => {
  const size = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }), [w, h] = await run('[innerWidth, innerHeight]'), fails = [], only = process.env.ONLY?.split(',');
  const cases = { // name: [before the start, how it must end, once it is live]
    'no room for the ground maps': [spoil(`${P}.texImage2D`, 'if (a[2] === 0x881A && a[3] === 3072 && a[4] === 1536) { window.HIT = 1; a[3] = 1e6; }'), 'bad'],
    'no room for a shadow map': [spoil(`${P}.texStorage2D`, 'if (a[2] === 0x8CAC && a[3] === 4096) { window.HIT = 1; a[3] = 1e6; }'), 'bad'],
    'no room for the picture itself': [NO_ROOM, 'bad'],
    'the light volume is too deep': [spoil(`${P}.getParameter`, 'if (a[0] === 0x8073) { window.HIT = 1; return 256; }'), 'bad'],
    'a shader the driver refuses': [spoil(`${P}.shaderSource`, `if (a[1].includes('uRaw>.5')) { window.HIT = 1; a[1] = a[1].replace('uRaw>.5', 'nonsense'); }`), 'bad'],
    'the bird cannot be drawn': [spoil(`${P}.shaderSource`, `if (a[1].includes('uBirdLift*c')) { window.HIT = 1; a[1] = a[1].replace('uBirdLift*c', 'nonsense*c'); }`), 'bad'],
    'the card is lost while building': ['let fences = 0; ' + spoil(`${P}.fenceSync`, `if (++fences === 6) { window.HIT = 1; this.getExtension('WEBGL_lose_context').loseContext(); }`), 'bad'],
    'no WebGL 2 at all': [spoil('HTMLCanvasElement.prototype.getContext', `if (a[0] === 'webgl2') { window.HIT = 1; return null; }`), 'bad'],
    'the card is lost in the middle of the flight': ['', 'bad', () => run(`window.HIT = 1; SWALLOW.stage.renderer.getContext().getExtension('WEBGL_lose_context').loseContext()`)],
    'no room at a new size': ['', 'bad', async () => { await run(NO_ROOM); await size(700, 480); }],
    'no smoothing in this format': [spoil(`${P}.getInternalformatParameter`, 'window.HIT = 1; return new Int32Array(0);'), 'live'],
  };
  const settle = async () => { let s = ''; for (let i = 0; i < 200 && !/live|bad/.test(s); i++) { await sleep(100); s = await run('document.body.className'); } return /bad/.test(s) ? 'bad' : /live/.test(s) ? 'live' : s; };
  for (const [name, [trick, want, later]] of Object.entries(cases)) { if (only && !only.some(o => name.includes(o))) continue;
    await run(trick); await run(`document.querySelector('#go').click()`); let got = await settle(); if (later) { if (got !== 'live') fails.push(name + ' (did not start)'); await sleep(400); await later(); await sleep(900); got = await settle(); }
    const seen = await run(`(() => { const g = document.querySelector('#go').getBoundingClientRect(), e = document.elementFromPoint(g.x + g.width / 2, g.y + g.height / 2); return { hit: !!window.HIT, go: g.height > 0 && e?.id === 'go', canvas: document.querySelector('canvas').getBoundingClientRect().height > 0, mode: SWALLOW.mode, hud: document.getElementById('hud').getClientRects().length > 0 }; })()`), ok = seen.hit && got === want && (want === 'live' ? seen.mode === 'fly' : seen.go && !seen.canvas && !seen.hud && seen.mode === 'bad');
    log(ok ? 'ok  ' : 'FAIL', name, got, JSON.stringify(seen)); if (!ok) fails.push(name); await shot(name.replace(/\W+/g, '-')); await run('location.reload()').catch(() => 0); await size(w, h); await sleep(300); await find(); }
  errors.length = 0; // the cards complained on purpose
  if (fails.length) throw Error('failed: ' + fails.join('; '));
};
