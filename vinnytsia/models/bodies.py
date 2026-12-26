"""People: raw avatars (extract.py) -> skins for the game on 24 bones, with winter things sewn here. Runs inside Blender:

  blender -b --factory-startup -P models/bodies.py -- RAW_DIR OUT_DIR

Every body gets a fine skin and a far one. What a corner is part of: 0 face and neck, 1 hair, 2 top, 3 legs, 4 shoes, 5 hands and other bare skin,
6 hat, 7 scarf or collar, 8 the skirts of a coat, 9 rucksack, 10 bag, 11 phone, 12 what a coat covers. Parts 6 to 11 are worn or not, person by person."""
import sys
import bpy, numpy as np

RAW, OUT = sys.argv[sys.argv.index('--') + 1:]
BONES = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'] + [f'{s} {b}' for s in 'LR' for b in ('Clavicle', 'UpperArm', 'Forearm', 'Hand')] + [f'{s} {b}' for s in 'LR' for b in ('Thigh', 'Calf', 'Foot', 'Toe0')] + ['Jaw', 'Lids']
UP = [-1, 0, 1, 2, 3, 4] + [4, 6, 7, 8] + [4, 10, 11, 12] + [0, 14, 15, 16] + [0, 18, 19, 20] + [5, 5]
WHO = {'Male_Adult_02': 'm', 'Male_Adult_03': 'm', 'Male_Adult_05': 'm', 'Male_Adult_07': 'm', 'Male_Adult_16': 'm', 'Female_Adult_01': 'f', 'Female_Adult_07': 'f', 'Female_Adult_13': 'f', 'Female_Adult_14': 'f', 'Business_Female_02': 'f'}
BOOTS = {'Female_Adult_07': .40, 'Female_Adult_14': .36, 'Business_Female_02': .10}
# bare skin and the shirt under a jacket, in shares of the picture (from the left, from the top): in the cold a coat covers them
BARE = {'Male_Adult_03': [(.44, .57, .45, .62)], 'Male_Adult_07': [(.42, .60, .42, .90)], 'Male_Adult_16': [(0, .31, .575, .87), (.69, 1, .575, .87)], 'Female_Adult_01': [(0, .215, .27, .55), (.77, 1, .27, .55), (.45, .56, .38, .54)], 'Female_Adult_07': [(.45, .57, .43, .56)], 'Female_Adult_13': [(0, .31, .29, .56), (.69, 1, .29, .56), (.44, .56, .43, .54)], 'Business_Female_02': [(.44, .57, .44, .66), (.38, .62, .82, 1)]}
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
rot = lambda m: m[..., :3, :3] / np.linalg.norm(m[..., :3, :3], axis=-2, keepdims=True)


def grid(P, close=True, flip=False):                    # rings of points -> triangles, smooth normals
    P = np.asarray(P, float); r, n = P.shape[:2]; F = []
    for i in range(r - 1):
        for k in range(n if close else n - 1):
            a, b, c, d = i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k; F += [(a, b, c), (a, c, d)]
    F = np.array(F); V = P.reshape(-1, 3); F = F[:, ::-1] if flip else F; f = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V)
    for k in range(3): np.add.at(N, F[:, k], f)
    return V[F], unit(N)[F]


def block(c, h, r, seg):                                # a box with soft edges: a squeezed ball
    u = np.linspace(0, 2 * np.pi, seg, endpoint=False); v = np.linspace(-np.pi / 2, np.pi / 2, max(5, seg // 2 + 1)); e = lambda t: np.sign(t) * np.abs(t) ** r
    return grid([[(c[0] + h[0] * e(np.cos(b)) * e(np.sin(a)), c[1] + h[1] * e(np.sin(b)), c[2] + h[2] * e(np.cos(b)) * e(np.cos(a))) for a in u] for b in v])


def things(v, w, eye, neck, rest, fine):
    """Hat, scarf, skirts, rucksack, bag, phone: (corners, normals, part, bones, weights) by the measures of this body."""
    out, B = [], BONES.index; seg = 28 if fine else 10; J = rest[:, :3, 3]
    def put(g, part, bones): p, n = g; k = np.zeros((*p.shape[:2], 4), int); q = np.zeros((*p.shape[:2], 4)); [(k.__setitem__((..., i), b), q.__setitem__((..., i), f(p) if callable(f) else f)) for i, (b, f) in enumerate(bones)]; out.append((p, n, np.full(len(p), part), k, q / np.maximum(q.sum(-1, keepdims=True), 1e-6)))
    top = v[(w[:, B('Head')] > .5) & (v[:, 1] > eye[1] + .03)]; zc = (top[:, 2].max() + top[:, 2].min()) / 2; rx = np.percentile(np.abs(top[:, 0]), 99.5) + .006; rz = (top[:, 2].max() - top[:, 2].min()) / 2 + .005; y0 = eye[1] + .032; hy = top[:, 1].max() - y0 + .012
    a = np.linspace(0, 2 * np.pi, seg, endpoint=False); ring = lambda k, y, s=1: [(np.sin(t) * rx * k, y0 + y + np.cos(t) * rz * k * .24 * s, zc + np.cos(t) * rz * k) for t in a]
    fold = [(1.0, -.004), (1.045, .000), (1.075, .012), (1.07, .040), (1.03, .050)] if fine else [(1.02, -.002), (1.07, .02), (1.03, .05)]; dome = [((1 - t ** 2.6) ** (1 / 2.3), .050 + (hy - .050) * t) for t in (np.linspace(.12, .985, 8) if fine else (.45, .85))]
    put(grid([ring(k, y) for k, y in fold] + [ring(max(k, .05), y, .7 * k) for k, y in dome] + [ring(.01, hy + .001, 0)]), 6, [(B('Head'), 1)])
    c = np.array([0, neck[1] + .030, neck[2] + .012]); nr = np.abs(v[(np.abs(v[:, 1] - c[1] - .02) < .02) & (np.abs(v[:, 0]) < .12)][:, 0]).max() + .012; m = np.linspace(0, 2 * np.pi, 8 if fine else 5, endpoint=False)
    put(grid(np.transpose([[(np.sin(t) * (nr + .012 + np.cos(q) * .021 + .010 * np.sin(q) * -1), c[1] - .012 * np.cos(t) + np.sin(q) * (.036 + .004 * np.sin(3 * t)), c[2] + np.cos(t) * (nr + .010 + np.cos(q) * .021)) for t in a] for q in m] + [[(np.sin(t) * (nr + .033), c[1] - .012 * np.cos(t), c[2] + np.cos(t) * (nr + .031)) for t in a]], (0, 1, 2))), 7, [(B('Neck'), .55), (B('Spine2'), .45)])
    hip = v[(np.abs(v[:, 1] - J[B('L Thigh')][1]) < .06) & (np.abs(v[:, 0]) < .3) & (w[:, 6:14].sum(1) < .2)]; hx = np.abs(hip[:, 0]).max() + .030; hz = (hip[:, 2].max() - hip[:, 2].min()) / 2 + .028; mz = (hip[:, 2].max() + hip[:, 2].min()) / 2; wy = J[B('Spine')][1] + .05; low = .50
    rows = [(k, wy + (low - wy) * k) for k in np.linspace(0, 1, 9 if fine else 4)]; skirt = [[(np.sin(t) * (hx * (.78 + .26 * min(1, k * 2.4) + .07 * k)), y, mz + np.cos(t) * hz * (.76 + .30 * min(1, k * 2.4) + .12 * k)) for t in a] for k, y in rows]
    th = lambda s: (lambda p: .80 * sst(J[B('L Thigh')][1] + .03, low, p[..., 1]) * sst(-.11, .11, p[..., 0] * s)); s = np.sign(J[B('L Thigh')][0]); put(grid(skirt, flip=True), 8, [(0, lambda p: 1 - .80 * sst(J[B('L Thigh')][1] + .03, low, p[..., 1])), (B('L Thigh'), th(s)), (B('R Thigh'), th(-s))])
    back = v[(np.abs(v[:, 1] - J[B('Spine2')][1]) < .12) & (np.abs(v[:, 0]) < .12)][:, 2].min(); q = 16 if fine else 8; y = J[B('Spine2')][1] - .03
    put(block((0, y, back - .085), (.150, .215, .085), .55, q), 9, [(B('Spine2'), .8), (B('Spine1'), .2)]); put(block((0, y - .075, back - .165), (.115, .105, .040), .55, q), 9, [(B('Spine2'), .8), (B('Spine1'), .2)])
    X = -(hx + .055); put(block((X, wy - .16, mz + .01), (.045, .115, .150), .45, q), 10, [(0, 1)])
    sh = J[B('R UpperArm')]; strap = [[(sh[0] * .72 + (X - sh[0] * .72) * t + d, sh[1] + .055 + (wy - .06 - sh[1] - .055) * t, sh[2] + e + (mz + g * .10 - sh[2]) * t) for g, d, e in ((-1, 0, -.07), (-1, .012, -.07))] for t in np.linspace(0, 1, 5)]; put(grid(strap, close=False), 10, [(B('Spine2'), lambda p: sst(wy - .1, sh[1], p[..., 1])), (0, lambda p: 1 - sst(wy - .1, sh[1], p[..., 1]))])
    h = J[B('R Hand')]; d = unit(h - J[B('R Forearm')]); put(block(h + d * .105 + np.array([.012, 0, .035]), (.037, .074, .006), .35, 8), 11, [(B('R Hand'), 1)])
    return [np.concatenate([o[i] for o in out]) for i in range(5)]


def thin(v, f, uv, W, ratio):
    """Fewer triangles; pictures' places and weights go along."""
    bpy.ops.wm.read_factory_settings(use_empty=True); d = bpy.data.meshes.new('m'); d.from_pydata(v.tolist(), [], f.tolist()); u = d.uv_layers.new(name='u'); u.data.foreach_set('uv', uv.reshape(-1)); o = bpy.data.objects.new('m', d); bpy.context.scene.collection.objects.link(o)
    for b in range(W.shape[1]):
        g = o.vertex_groups.new(name=str(b))
        for i in np.nonzero(W[:, b] > .01)[0]: g.add([int(i)], float(W[i, b]), 'REPLACE')
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = ratio; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles(); n = len(e.loop_triangles); lp = np.empty(n * 3, int); e.loop_triangles.foreach_get('loops', lp); vi = np.empty(len(e.loops), int); e.loops.foreach_get('vertex_index', vi); c = np.empty(len(e.vertices) * 3); e.vertices.foreach_get('co', c); q = np.empty(len(e.loops) * 2); e.uv_layers[0].data.foreach_get('uv', q)
    w = np.zeros((len(e.vertices), W.shape[1]))
    for x in e.vertices:
        for g in x.groups: w[x.index, g.group] = g.weight
    return c.reshape(-1, 3), vi[lp].reshape(-1, 3), q.reshape(-1, 2)[lp].reshape(-1, 3, 2), w


def corners(v, f, w):                                   # four strongest bones of every corner
    k = np.argsort(-w, 1)[:, :4]; q = np.take_along_axis(w, k, 1); q /= np.maximum(q.sum(1, keepdims=True), 1e-6); return k[f], q[f]
def smooth(v, f, key):                                  # normals over places, not over cuts in the picture
    u, inv = np.unique(np.round(v, 5), axis=0, return_inverse=True); inv = inv.reshape(-1); g = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); N = np.zeros((len(u), 3))
    for k in range(3): np.add.at(N, inv[f[:, k]], g)
    return unit(N)[inv]


for name, sex in WHO.items():
    z = np.load(f'{RAW}/{name}.npz'); names = [str(n) for n in z['names']]; up = z['up']; rest = z['rest']; v = z['v'].copy(); w0 = z['w']; at = {n: i for i, n in enumerate(names)}
    clip = np.load(f'{RAW}/{sex}_idle_neutral_01.npz'); cn = {str(n): i for i, n in enumerate(clip['names'])}; C = rot(clip['pose'][0]); R = rot(rest); M = np.tile(np.eye(4), (len(names), 1, 1))
    for i, n in enumerate(names):                       # fingers bend a little, as they hang in life
        if 'Finger' not in n or n not in cn: continue
        h = at[n[0] + ' Hand']; r = R[h] @ C[cn[n[0] + ' Hand']].T @ C[cn[n]] @ R[i].T; j = rest[i, :3, 3]; M[i, :3, :3] = r; M[i, :3, 3] = (M[up[i]] @ [*j, 1])[:3] - r @ j
    v = np.einsum('vb,bij,vj->vi', w0 / w0.sum(1, keepdims=True), M, np.c_[v, np.ones(len(v))])[:, :3]
    def home(i):                                        # which of the 24 bones a small bone belongs to
        while i >= 0:
            n = names[i]
            if n in BONES: return BONES.index(n)
            if n in ('MJaw', 'MBottomLip', 'LMouthBottom', 'RMouthBottom', 'MTongue'): return BONES.index('Jaw')
            if n in ('REyeBlinkTop', 'LEyeBlinkTop'): return BONES.index('Lids')
            i = up[i]
        return 0
    w = np.zeros((len(v), 24)); [w.__setitem__((slice(None), home(i)), w[:, home(i)] + w0[:, i]) for i in range(len(names))]; w /= w.sum(1, keepdims=True)
    rest24 = np.array([rest[at[b]] if b in at else rest[at['MJaw']] if b == 'Jaw' else rest[at['REye']] for b in BONES]); eye = rest[at['REye'], :3, 3].copy(); rest24[23, 0, 3] = 0
    mats = [str(m) for m in z['mats']]; f, m, uv = z['f'], z['m'], z['uv']; ok = np.array([('body' in mats[k]) or ('head' in mats[k]) for k in m]); tongue = w0[:, at['MTongue']] > .5; ok &= ~tongue[f].any(1)
    img = {k: (lambda im: np.flipud(np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4))[::8, ::8, :3])(bpy.data.images.load(__import__('glob').glob(f'{RAW}/../rb/src/{name}__*_{k}_color.tga')[0])) for k in ('body', 'head')}
    def parts(v, f, uv, head, w):
        c = uv.mean(1); x, y = c[:, 0] % 1, 1 - c[:, 1] % 1; b = w[f].mean(1); P = np.full(len(f), 2); side = (x < .31) | (x > .685); P[side & ((y < .427) if sex == 'm' else (y > .535))] = 3; P[b[:, [16, 17, 20, 21]].sum(1) > .5] = 4; P[b[:, [9, 13]].sum(1) > .55] = 5
        P[(v[f][..., 1].mean(1) < BOOTS.get(name, 0)) & (P == 3) | (v[f][..., 1].mean(1) < .5) & (P == 2)] = 4; [P.__setitem__((x > a) & (x < b) & (y > c) & (y < d) & (P == 2), 12) for a, b, c, d in BARE.get(name, ())]; P[head] = 0; s = img['head']; n = len(s); t = s[(y * n).astype(int).clip(0, n - 1), (x * n).astype(int).clip(0, n - 1)]; skin = np.median(s[int(.36 * n):int(.40 * n), int(.42 * n):int(.58 * n)].reshape(-1, 3), 0); hair = (np.abs(t / np.maximum(t.sum(1, keepdims=True), .02) - skin / skin.sum()).sum(1) > .07) | (t.sum(1) < skin.sum() * .62); P[head & hair & (v[f][..., 1].mean(1) > eye[1] - .10) & ((v[f][..., 2].mean(1) < eye[2] - .035) | (v[f][..., 1].mean(1) > eye[1] + .045)) & (y < .62 if sex == 'm' else True)] = 1; return P
    got = dict(rest=rest24, up=UP, sex=sex); f, m, uv = f[ok], m[ok], uv[ok]; hd = np.array(['head' in mats[k] for k in m]); neck = rest24[4, :3, 3]
    for lod in ('fine', 'far'):
        if lod == 'fine': V, F, U, H, Wt = v, f, uv, hd, w; N = z['n'][ok] if False else smooth(V, F, None)[F]
        else:
            a = [thin(v, f[k], uv[k], w, r) for k, r in ((~hd, 760 / (~hd).sum()), (hd, 330 / hd.sum()))]; n = len(a[0][0]); V = np.r_[a[0][0], a[1][0]]; F = np.r_[a[0][1], a[1][1] + n]; U = np.r_[a[0][2], a[1][2]]; Wt = np.r_[a[0][3], a[1][3]]; Wt /= np.maximum(Wt.sum(1, keepdims=True), 1e-6); H = np.r_[np.zeros(len(a[0][1]), bool), np.ones(len(a[1][1]), bool)]; N = smooth(V, F, None)[F]
        P = parts(V, F, U, H, Wt); k, q = corners(V, F, Wt); e = things(v, w, eye, neck, rest24, lod == 'fine')
        got.update({f'{lod}_p': np.r_[V[F], e[0]], f'{lod}_n': np.r_[N, e[1]], f'{lod}_uv': np.r_[U, np.zeros((len(e[0]), 3, 2))], f'{lod}_part': np.r_[P, e[2]], f'{lod}_k': np.r_[k, e[3]], f'{lod}_w': np.r_[q, e[4]], f'{lod}_head': np.r_[H, np.zeros(len(e[0]), bool)]})
    got['eye'] = eye; np.savez_compressed(f'{OUT}/{name}.npz', **got); print('DONE', name, len(got['fine_p']), len(got['far_p']), 'parts', np.bincount(got['fine_part'], minlength=12).tolist(), 'eye', np.round(eye, 3).tolist())
