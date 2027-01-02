// node tools/shot.mjs OUT tools/memory.mjs 1280x720 q=desk     megabytes the scene keeps on the graphics card, counted from what it asks for (the driver adds its own): after the start and after the first move
export default async ({ run, begin, sleep, log }) => {
  await run(`(() => {
    const P = WebGL2RenderingContext.prototype, live = new Map(), bound = {}; let now = 0; const M = window.MEM = { peak: 0, live, get now() { return now; } };
    const size = f => ({ 0x8058: 4, 0x881A: 8, 0x8814: 16, 0x8229: 1, 0x822D: 2, 0x822F: 4, 0x8C43: 4, 0x88F0: 4, 0x8CAC: 4, 0x8CAD: 8, 0x81A6: 4, 0x81A5: 2, 0x1908: 4 })[f] || (M.odd = f, 4);
    const put = (o, k, b, n) => { const e = live.get(o) || live.set(o, { parts: {}, n }).get(o); const old = Object.values(e.parts).reduce((x, y) => x + y, 0); e.parts[k] = b; e.n = n; now += Object.values(e.parts).reduce((x, y) => x + y, 0) - old; M.peak = Math.max(M.peak, now); };
    const wrap = (name, f) => { const old = P[name]; P[name] = function (...a) { const r = old.apply(this, a); f.call(this, ...a); return r; }; }, slot = t => t >= 0x8515 && t <= 0x851A ? 0x8513 : t;
    wrap('bindTexture', (t, o) => { bound[t] = o; }); wrap('bindRenderbuffer', (t, o) => { bound[t] = o; }); wrap('bindBuffer', (t, o) => { bound[t] = o; });
    const chain = (l, w, h, d, f, faces = 1) => { let s = 0; for (let i = 0; i < l; i++) s += Math.max(1, w >> i) * Math.max(1, h >> i) * d * size(f) * faces; return s; };
    wrap('texStorage2D', (t, l, f, w, h) => put(bound[t], 0, chain(l, w, h, 1, f, t === 0x8513 ? 6 : 1), w + 'x' + h + ' f' + f.toString(16))); wrap('texStorage3D', (t, l, f, w, h, d) => put(bound[t], 0, chain(l, w, h, d, f), w + 'x' + h + 'x' + d));
    wrap('texImage2D', (t, l, f, w, h) => { if (typeof h !== 'number') return; const o = bound[slot(t)]; put(o, t + ':' + l, w * h * size(f), w + 'x' + h + ' f' + f.toString(16)); if (!l) live.get(o).base = [w, h, f]; });
    wrap('generateMipmap', t => { const o = bound[t], [w, h, f] = live.get(o)?.base || []; if (w) put(o, 'mips', chain(1 + Math.floor(Math.log2(Math.max(w, h))), w, h, 1, f, t === 0x8513 ? 6 : 1) - w * h * size(f) * (t === 0x8513 ? 6 : 1), live.get(o).n); }); // storage made in one piece already holds them
    wrap('texImage3D', (t, l, f, w, h, d) => put(bound[t], l, w * h * d * size(f), w + 'x' + h + 'x' + d));
    wrap('renderbufferStorage', (t, f, w, h) => put(bound[t], 0, w * h * size(f), 'rb ' + w + 'x' + h)); wrap('renderbufferStorageMultisample', (t, s, f, w, h) => put(bound[t], 0, Math.max(1, s) * w * h * size(f), 'rb x' + s + ' ' + w + 'x' + h));
    wrap('bufferData', (t, d) => put(bound[t], 0, typeof d === 'number' ? d : d?.byteLength || 0, 'buffer'));
    for (const n of ['deleteTexture', 'deleteRenderbuffer', 'deleteBuffer']) wrap(n, o => { const e = live.get(o); if (e) { now -= Object.values(e.parts).reduce((x, y) => x + y, 0); live.delete(o); } });
  })()`);
  const read = () => run(`(() => { const by = {}; for (const e of MEM.live.values()) by[e.n] = (by[e.n] || 0) + Object.values(e.parts).reduce((a, b) => a + b, 0) / 1048576; return { level: new URLSearchParams(location.search).get('q') || 'auto', now: Math.round(MEM.now / 1048576), peak: Math.round(MEM.peak / 1048576), odd: MEM.odd, by: Object.entries(by).filter(e => e[1] > 4).sort((a, b) => b[1] - a[1]).map(e => e[0] + ' ' + e[1].toFixed(0)) }; })()`);
  await begin(); const a = await read(); await sleep(9000); const r = await read();
  log(r.level, 'keeps', a.now, 'MB,', r.now, 'after nine seconds of flight, peak', r.peak, r.odd ? 'unknown format ' + r.odd.toString(16) : ''); log('  ' + r.by.join(' | '));
};
