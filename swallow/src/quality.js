// How heavy the scene is. Read once, before any other module: they size their textures from it.
// `full` is the build that was judged in the experiment, `desk` and `phone` are what visitors get; ?q= forces one.
const LEVELS = {
  full: { sky: 8192, skySteps: 96, sheet: 4096, wood: 2048, mosaic: 4096, map: 5120, tile: 2048, sh0: 6144, sh1: 6144, sh1h: 2048, cube: 256, probes: 160, near: 1, grass: 72, leaves: 1, pebbles: 1, mesh: 1, still: 2.4e6, move: 1.2e6, mirror: .65, samples: 4 },
  desk: { sky: 4096, skySteps: 72, sheet: 3072, wood: 2048, mosaic: 3072, map: 3072, tile: 1024, sh0: 4096, sh1: 4096, sh1h: 1366, cube: 256, probes: 128, near: .5, grass: 28, leaves: .4, pebbles: .8, mesh: 1.4, still: 2.4e6, move: 1.0e6, mirror: .6, samples: 4 },
  phone: { sky: 4096, skySteps: 40, sheet: 2048, wood: 1024, mosaic: 2048, map: 2048, tile: 1024, sh0: 3072, sh1: 2048, sh1h: 683, cube: 128, probes: 64, near: .42, grass: 18, leaves: .2, pebbles: .3, mesh: 2, still: 1.1e6, move: .45e6, mirror: .5, samples: 4 },
};
const asked = new URLSearchParams(location.search).get('q');
const small = matchMedia('(pointer: coarse)').matches || (navigator.deviceMemory || 8) <= 4;
for (const [k, v] of Object.entries({ full: 2.0e6, desk: 1.15e6, phone: .42e6 })) Object.assign(LEVELS[k], { game: v, samples: k === 'full' ? 4 : 2 }); // how many points of the picture are computed while one flies
export const LEVEL = LEVELS[asked] ? asked : small ? 'phone' : 'desk';
export const Q = LEVELS[LEVEL];
for (const p of (new URLSearchParams(location.search).get('set') || '').split(',')) { const [k, v] = p.split(':'); if (Object.hasOwn(Q, k) && +v > 0) Q[k] = +v; } // ?set=samples:2,near:.6 for measuring
