"""Cars and buses out of the raw arrays of extract.py: turned nose forward, one mesh each, thinned, shaded by their own shape. Runs inside Blender:

  blender -b --factory-startup -P models/vehicles.py -- RAW_DIR OUT_DIR

Every vehicle: x to its left, y up, z to the nose, metres, the ground at 0, wheels apart. What a corner is made of goes with it as `code`:
0 paint in the picture, 1 plain paint, 2 glass, 3 lamp, 4 matte as in the picture, 5 matte of its own colour, 6 metal, 7 second paint, 8 black gap, 9 light strip"""
import math, sys
import bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

RAW, OUT = sys.argv[sys.argv.index('--') + 1:]
packs = {}
raw = lambda n: packs.setdefault(n, np.load(f'{RAW}/{n}.npz'))


def part(pack, i, code, layer=0, col=(1, 1, 1), box=None, keep=1.0, flip=None):
    z = raw(pack); v, f, n, uv = (z[f'{i}_{k}'] for k in ('v', 'f', 'n', 'uv'))
    uv = uv.copy()
    if box: uv = np.clip(uv, .004, .996) * box[2] + np.array(box[:2])
    return dict(v=v, f=f, n=n, uv=uv, code=np.full(len(f), code), layer=np.full(len(f), layer), col=np.tile(np.array(col, float), (len(f), 1)), keep=keep)


def turned(p, M, at):
    q = dict(p); r = np.linalg.inv(M).T; q['v'] = p['v'] @ M.T + at; n = p['n'] @ r.T; q['n'] = n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9)
    if np.linalg.det(M) < 0: q['f'], q['n'], q['uv'] = q['f'][:, ::-1], q['n'][:, ::-1], q['uv'][:, ::-1]
    return q


def split(p):                                           # corners as triangle soup
    return dict(p=p['v'][p['f']], n=p['n'], uv=p['uv'], code=p['code'], layer=p['layer'], col=p['col'])


def thin(p, ratio, merge=1e-4):
    if ratio >= .999: return split(p)
    bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('m'); me.from_pydata(p['v'].tolist(), [], p['f'].tolist()); u = me.uv_layers.new(); u.data.foreach_set('uv', p['uv'].reshape(-1)); mi = np.unique(p['code'] * 100 + p['layer'], return_inverse=True)
    for k in range(len(mi[0])): me.materials.append(bpy.data.materials.new(str(k)))
    me.polygons.foreach_set('material_index', mi[1].reshape(-1).astype(np.int32)); ca = me.color_attributes.new('c', 'FLOAT_COLOR', 'CORNER'); ca.data.foreach_set('color', np.concatenate([np.repeat(p['col'], 3, 0), np.ones((len(p['f']) * 3, 1))], 1).reshape(-1))
    o = bpy.data.objects.new('o', me); bpy.context.scene.collection.objects.link(o)
    w = o.modifiers.new('w', 'WELD'); w.merge_threshold = merge; d = o.modifiers.new('d', 'DECIMATE'); d.ratio = ratio; d.use_collapse_triangulate = True; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); g = e.to_mesh(); g.calc_loop_triangles(); T = len(g.loop_triangles)
    lp = np.empty(T * 3, int); g.loop_triangles.foreach_get('loops', lp); vi = np.empty(T * 3, int); g.loop_triangles.foreach_get('vertices', vi); co = np.empty(len(g.vertices) * 3); g.vertices.foreach_get('co', co); co = co.reshape(-1, 3)[vi].reshape(-1, 3, 3)
    uv = np.empty(len(g.loops) * 2); g.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)[lp].reshape(-1, 3, 2); c = np.empty(len(g.loops) * 4); g.color_attributes['c'].data.foreach_get('color', c); c = c.reshape(-1, 4)[lp].reshape(-1, 3, 4)[:, 0, :3]; m = np.empty(T, int); g.loop_triangles.foreach_get('material_index', m)
    # normals: smooth where faces meet at less than 50 degrees
    fn = np.cross(co[:, 1] - co[:, 0], co[:, 2] - co[:, 0]); area = np.linalg.norm(fn, axis=1, keepdims=True); un = fn / np.maximum(area, 1e-12); vi = vi.reshape(-1, 3); at = {}
    for t in range(T):
        for k in vi[t]: at.setdefault(int(k), []).append(t)
    n = np.empty((T, 3, 3))
    for t in range(T):
        for j, k in enumerate(vi[t]): l = np.array(at[int(k)]); l = l[un[l] @ un[t] > .64]; s = (fn[l]).sum(0) if len(l) else fn[t]; n[t, j] = s / max(np.linalg.norm(s), 1e-12)
    key = mi[0][m]; return dict(p=co, n=n, uv=uv, code=key // 100, layer=key % 100, col=c)


def join(l): return {k: np.concatenate([s[k] for s in l]) for k in l[0]}


def shade(s, ground=True, reach=1.1, rays=28):          # how open each corner is to the sky and around
    P = s['p'].reshape(-1, 3); N = s['n'].reshape(-1, 3); tri = np.arange(len(P)).reshape(-1, 3); v = P.tolist(); f = tri.tolist()
    if ground: b = len(v); v += [[-9, 0, -9], [9, 0, -9], [9, 0, 9], [-9, 0, 9]]; f += [[b, b + 2, b + 1], [b, b + 3, b + 2]]
    tree = BVHTree.FromPolygons(v, f); q = np.round(np.concatenate([P, N], 1), 3); u, inv = np.unique(q, axis=0, return_inverse=True); g = np.random.default_rng(1); out = np.empty(len(u))
    d = g.normal(size=(rays, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True)
    for i, r in enumerate(u):
        n = r[3:]; o = Vector(r[:3] + n * .012); free = 0
        for k in d:
            w = k + n; w /= max(np.linalg.norm(w), 1e-6); h = tree.ray_cast(o, Vector(w), reach); free += 1 if h[0] is None else (h[3] / reach) ** .7
        out[i] = free / rays
    s['ao'] = out[inv.reshape(-1)].reshape(-1, 3); return s


def save(name, fine, far, wheel, info):
    d = {}
    for k, s in (('fine', fine), ('far', far), ('wheel', wheel)):
        if s is not None: d.update({f'{k}_{a}': b.astype(np.float32) for a, b in s.items()})
    np.savez_compressed(f'{OUT}/{name}.npz', **d, **{'i_' + k: v for k, v in info.items()}); print('DONE', name, 'fine', len(fine['p']), 'far', len(far['p']) if far else 0, 'wheel', len(wheel['p']) if wheel else 0, {k: np.round(v, 3).tolist() for k, v in info.items()}, 'size', np.round(fine['p'].reshape(-1, 3).min(0), 2), np.round(fine['p'].reshape(-1, 3).max(0), 2))


def rest(parts): v = np.concatenate([p['v'][np.unique(p['f'])] for p in parts]); return v.min(0), v.max(0)


SIZE = [[2.1, .88], [2.25, .9], [2.35, .97], [2.6, 1.02]]
PACK = '20f9af9b'; LAMPS = (0, 0, .5)                    # the lamps' picture lies in the first quarter of layer 6
# name, type in the rules, layer, body glass lamps, wheels, cell of the wheel's picture, red lamps at the other end?
for name, kind, layer, ids, wh, cell in [('compact', 0, 0, (4, 5, 6), (0, 1, 2, 3), 0), ('hatch', 0, 1, (14, 15, 16), (17, 18, 19, 20), 1), ('minivan', 3, 2, (22, 23, 24), (21, 25, 26, 27), 2), ('sedan', 1, 3, (42, 43, 44), (45, 46, 47, 48), 3), ('wagon', 1, 4, (67, 68, 69), (70, 71, 72, 73), 4), ('suv', 2, 5, (58, 59, 60), (56, 61, 63, 65), 5)]:
    parts = [part(PACK, ids[0], 0, layer), part(PACK, ids[1], 2), part(PACK, ids[2], 3, 6, box=LAMPS)]; W = [part(PACK, i, 4, 6, box=(.5 + (cell % 2) * .25, (cell // 2) * .25, .25)) for i in wh]; C = np.array([(w['v'].min(0) + w['v'].max(0)) / 2 for w in W])
    best = max(((i, j) for i in range(4) for j in range(4) if i != j), key=lambda q: 0); D = sorted(((np.linalg.norm(C[i] - C[j]), i, j) for i in range(4) for j in range(i + 1, 4))); long = [d for d in D if abs(d[0] - D[2][0]) < .35][:2]; a, b = C[long[0][1]], C[long[0][2]]; h = math.atan2(b[0] - a[0], b[2] - a[2])
    # the red lamps say where the tail is: right part of their picture, middle row
    o = parts[2]; mid = C.mean(0); q = o['v'][o['f']].mean(1); u = raw(PACK)[f'{ids[2]}_uv'].mean(1); red = ((u[:, 0] > .62) & (u[:, 1] < .36) & (u[:, 1] > .14)) | ((u[:, 0] < .56) & (u[:, 0] > .34) & (u[:, 1] > .78)) | ((u[:, 0] > .8) & (u[:, 1] < .16)); s = (q[:, 0] - mid[0]) * math.sin(h) + (q[:, 2] - mid[2]) * math.cos(h)
    if red.any() and s[red].mean() > 0: h += math.pi
    c, k = math.cos(h), math.sin(h); R = np.array([[c, 0, -k], [0, 1, 0], [k, 0, c]]); at = -R @ np.array([mid[0], 0, mid[2]]); parts = [turned(p, R, at) for p in parts]; W = [turned(w, R, at) for w in W]; lo, hi = rest(parts); mz = (lo[2] + hi[2]) / 2; L, Wd = (hi[2] - lo[2]) / 2, SIZE[kind][1]
    # mirrors stick out, so the width is taken at the height of the sills
    v = parts[0]['v']; low = v[(v[:, 1] < .62)]; hw = np.abs(low[:, 0]).max(); g = SIZE[kind][0] / L; sx = min(1.12 * g, max(.9 * g, Wd / hw)); S = np.diag([sx, g, g]); M = np.array([0, 0, -mz]) @ S
    parts = [turned(p, S, M) for p in parts]; W = [turned(w, S, M) for w in W]; C = np.array([(w['v'].min(0) + w['v'].max(0)) / 2 for w in W]); r = np.array([(w['v'].max(0) - w['v'].min(0))[1] / 2 for w in W]).mean()
    pick = max(range(4), key=lambda i: C[i][0] + C[i][2] * .01); w = turned(W[pick], np.diag([1, 1, 1.]), -C[pick]); l = [split(p) for p in parts]; fine = shade(join(l)); far = shade(join([thin(parts[0], .13), thin(parts[1], .5), thin(parts[2], .25)]), rays=14)
    save(name, fine, far, shade(join([thin(w, .8)]), False, .2, 16), dict(kind=kind, layer=layer, ax=[C[C[:, 2] < 0][:, 2].mean(), C[C[:, 2] > 0][:, 2].mean()], tr=np.abs(C[:, 0]).mean(), R=r, turn=math.degrees(h)))

# two sedans and an off-roader with more in them: parts by what they are made of; two pictures for each on layer 7
def zhab(name, kind, pack, rows, wheels, tyre, bottom, lights, tcell):
    z = raw(pack); a = SIZE[kind]; parts = []; W = []
    for i, code, box, keep in rows: parts.append(part(pack, i, code, 7 if box else 0, box=box, keep=keep, col=(.012, .012, .013) if code in (5, 8) else (1, 1, 1)))
    M = np.array([[0, 0, -1.], [0, 1, 0], [-1, 0, 0]])    # its nose looks to -x
    parts = [turned(p, M, np.zeros(3)) for p in parts]; ws = [turned(part(pack, wheels, 6, 0, col=(.36, .37, .38)), M, np.zeros(3)), turned(part(pack, tyre, 4, 6, box=(.0 + tcell * .25, .5, .25)), M, np.zeros(3))]
    b = parts[0]; lo, hi = rest([b]); t = ws[1]['v']; y0 = t[:, 1].min(); v = b['v']; low = v[v[:, 1] < lo[1] + (hi[1] - lo[1]) * .45]; cx = (low[:, 0].min() + low[:, 0].max()) / 2; hw = (low[:, 0].max() - low[:, 0].min()) / 2; L = (hi[2] - lo[2]) / 2; g = a[0] / L; sx = min(1.08 * g, max(.92 * g, a[1] / hw)); S = np.diag([sx, g, g]); at = -np.array([cx, y0, (lo[2] + hi[2]) / 2]) @ S; parts = [turned(p, S, at) for p in parts]; ws = [turned(p, S, at) for p in ws]
    t = ws[1]['v']; r = (np.unique(np.round(t[t[:, 2] > 0][:, 1], 4)).max()) / 2; ax = [(t[t[:, 2] * s > 0][:, 2].min() + t[t[:, 2] * s > 0][:, 2].max()) / 2 for s in (-1, 1)]; X = t[t[:, 0] > 0][:, 0]; tr = (X.min() + X.max()) / 2; w = []
    for p in ws:
        q = p['v'][p['f']].mean(1); m = (q[:, 0] > 0) & (q[:, 2] > 0); w.append(turned({k: (b[m] if k not in ('v', 'keep') else b) for k, b in p.items()}, np.eye(3), -np.array([tr, r, ax[1]])))
    fine = shade(join([thin(p, p['keep']) for p in parts])); far = shade(join([thin(p, .17 if len(p['f']) > 900 else .3) for p in parts if len(p['f']) > 40]), rays=14); save(name, fine, far, shade(join([thin(w[0], .45), thin(w[1], .7)]), False, .2, 16), dict(kind=kind, layer=7, ax=ax, tr=tr, R=r, turn=0))
B1, L1, B2, L2 = (0, .5, .5), (.5, .5, .5), (0, 0, .5), (.5, 0, .5)
zhab('kiri', 1, '7fd6e157', [(0, 1, None, 1), (1, 4, B1, .6), (2, 3, L1, 1), (4, 3, L1, 1), (7, 4, B1, 1), (8, 3, L1, 1), (9, 3, L1, 1), (10, 8, None, .35), (11, 4, B1, .75), (12, 3, L1, 1), (13, 2, None, 1), (14, 8, None, 1)], 5, 6, 0, 1, 0)
zhab('urban', 2, '2866efdf', [(9, 1, None, .9), (0, 4, B2, .7), (1, 4, B2, .6), (2, 3, L2, .8), (5, 8, None, .3), (6, 8, None, 1), (7, 4, B2, 1), (8, 2, None, .8), (10, 4, B2, .6)], 3, 4, 0, 1, 1)

# the yellow bus: its front looks to -z; everything inside stays home, the game draws a saloon behind the glass
def pickt(p, m): return {k: (b[m] if k not in ('v', 'keep') else b) for k, b in p.items()}
YEL, RUB, MET, RED, WHI = (1, 1, 1), (.022, .022, .023), (.30, .31, .32), (.45, .02, .015), (.75, .75, .72)
E = 'a1a4bc64'; rows = [(97, 1, YEL, .5), (175, 1, YEL, .7), (105, 1, YEL, .6), (12, 1, YEL, .6), (136, 1, YEL, 1), (31, 1, YEL, .5), (78, 1, YEL, .3), *[(i, 5, RUB, .22) for i in (79, 80, 81, 82, 83, 84, 85, 86)], (116, 5, RUB, .9), (176, 5, RUB, .4), (173, 5, RUB, .6), (174, 5, RUB, .6), (166, 5, RUB, 1), (167, 5, RUB, 1), (168, 5, RUB, 1), (169, 5, RUB, 1), (170, 5, RUB, 1), (51, 5, RUB, 1), (1, 5, RUB, 1), (52, 5, RUB, .3), (4, 5, RUB, .3), (10, 5, RUB, .25), (142, 6, MET, .6), (144, 9, WHI, .8), *[(i, 5, RED, .5) for i in range(54, 62)], (62, 9, RED, 1), (63, 9, RED, 1), (64, 5, RED, .5), (107, 5, WHI, .5), (106, 5, WHI, .5), (121, 4 + 1, RUB, .3)]
S = np.diag([-.385, .348, -.4223]); at = np.array([0, 0, -.05]); body = [turned(part(E, i, c, col=k, keep=q), S, at) for i, c, k, q in rows]; g = part(E, 242, 2); q = g['v'][g['f']].mean(1); D = [(-4.18, -2.17), (4.92, 7.0)]
leaf = lambda k: (q[:, 0] > 2.6) & (q[:, 2] > D[k][0]) & (q[:, 2] < D[k][1]); body.append(turned(pickt(g, ~(leaf(0) | leaf(1))), S, at)); fine = shade(join([thin(p, p['keep']) for p in body])); print([(i, len(raw(E)[f'{i}_f'])) for i in (97,)])
far = shade(join([thin(p, r) for p, r in ((body[0], .07), (body[-1], .25), (body[1], .3), (body[2], .2))]), rays=14); doors = []
for k, ids in enumerate([(178, 180, 181, 90), (184, 185, 186, 89)]): doors += [dict(split(turned(part(E, i, 1 if i in (178, 184) else 5, col=YEL if i in (178, 184) else RUB), S, at)), door=0) for i in ids[:3]] + [thin(turned(part(E, ids[3], 5, col=RUB), S, at), .3), split(turned(pickt(g, leaf(k)), S, at))]
door = shade(join([{a: b for a, b in d.items() if a != 'door'} for d in doors]), rays=14)
save('bus', fine, far, door, dict(kind=0, layer=0, ax=[-1.56, 2.29], tr=.95, R=.40, turn=0, door=[(-(a + b) / 2) * .4223 for a, b in D]))

# the long bus that becomes a trolleybus: white with a blue skirt; its front looks to +x
C = 'dd99ebfc'; BLU, DRK = (1, 1, 1), (.03, .032, .035); got = []; SX, SY, SZ = .00896, .0103, 11.9 / 940
for i, c, k in [(0, 7, BLU), (1, 1, YEL), (2, 6, MET), (3, 9, (.6, .25, .03)), (4, 9, RED), (5, 9, WHI), (6, 2, YEL), (7, 5, RUB), (8, 6, MET), (9, 5, DRK), (10, 6, MET), (11, 9, WHI), (12, 9, (.6, .25, .03)), (13, 5, WHI)]:
    p = part(C, i, c, col=k); q = p['v'][p['f']].mean(1); wheel = np.zeros(len(q), bool)
    if i in (7, 8):
        for x in (2385, 2875): wheel |= (np.abs(q[:, 0] - x) < 52) & (q[:, 1] < 116)
    got.append(turned(pickt(p, ~wheel), np.array([[0, 0, -SX], [0, SY, 0], [SZ, 0, 0]]), np.array([290.28 * SX, -7.35 * SY, -2640.7 * SZ])))
fine = shade(join([split(p) for p in got if len(p['f'])])); far = shade(join([thin(p, .3) for p in got if len(p['f']) > 60]), rays=14); save('trolley', fine, far, None, dict(kind=1, layer=0, ax=[(2385 - 2640.7) * SZ, (2875 - 2640.7) * SZ], tr=1.02, R=.49, turn=0))
