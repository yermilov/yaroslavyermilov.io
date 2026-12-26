"""The last step for models: thinned meshes and their pictures into one classic script for the page. Needs numpy and Pillow.

  python models/pack.py vehicles RAW_DIR MESH_DIR OUT.js      python models/pack.py people RAW_DIR MESH_DIR OUT.js
  python models/pack.py inside RAW_DIR MESH_DIR OUT.js"""
import base64, io, json, sys, zlib
import numpy as np
from PIL import Image, ImageFilter

WHAT, RAW, MESH, OUT = sys.argv[1:]


def bundle(arrays):                                     # typed arrays, bytes of one kind next to each other so that they squeeze well
    head, body, at = {}, [], 0
    for k, a in arrays.items():
        a = np.ascontiguousarray(a); w = a.itemsize; b = np.frombuffer(a.tobytes(), np.uint8).reshape(-1, w).T.reshape(-1)
        head[k] = [{'int16': 'i2', 'uint16': 'u2', 'int8': 'i1', 'uint8': 'u1', 'float32': 'f4', 'uint32': 'u4'}[a.dtype.name], at, a.size]; body.append(b); at += len(b)
    raw = np.concatenate(body).tobytes(); c = zlib.compressobj(9, zlib.DEFLATED, -15); z = c.compress(raw) + c.flush(); print('  arrays', len(raw) // 1024, 'KB, squeezed', len(z) // 1024); return head, base64.b64encode(z).decode()


def jpg(im, q): f = io.BytesIO(); im.save(f, 'JPEG', quality=q, optimize=True, subsampling=0 if q > 86 else 2); print('  picture', im.size, len(f.getvalue()) // 1024, 'KB'); return base64.b64encode(f.getvalue()).decode()
def png(im): f = io.BytesIO(); im.save(f, 'PNG', optimize=True); print('  mask', im.size, len(f.getvalue()) // 1024, 'KB'); return base64.b64encode(f.getvalue()).decode()
def weld(cols):                                         # equal corners become one
    q = np.concatenate([c.astype(np.int64).reshape(len(cols[0]), -1) for c in cols], 1); u, first, inv = np.unique(q, axis=0, return_index=True, return_inverse=True); inv = inv.reshape(-1); order = np.full(len(u), -1); seq = np.empty(len(u), int); n = 0
    for i in inv:                                       # in the order of use: neighbours stay close, which also squeezes better
        if order[i] < 0: order[i] = n; seq[n] = i; n += 1
    return first[seq], order[inv]


def vehicles():
    raw = lambda n: np.load(f'{RAW}/{n}.npz'); P = '20f9af9b'; z = raw(P); pic = lambda pack, m, zz=None: Image.open(f"{RAW}/{pack}_{str((zz or z)['img_' + m][0])}.png").convert('RGB'); mat = lambda i: str(z[f'{i}_mats'][0]); N = 1024; tex, masks = [], []
    lin = lambda v: np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4); srgb = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055)
    def blur(a, r):                                     # twice a box, on a quarter of the size
        a = a.reshape(256, 4, 256, 4).mean((1, 3)); r = r // 4
        for ax in (0, 1, 0, 1): c = np.cumsum(np.pad(a, [(r + 1, r) if k == ax else (0, 0) for k in (0, 1)], mode='edge'), ax); a = (np.take(c, range(2 * r + 1, c.shape[ax]), ax) - np.take(c, range(0, c.shape[ax] - 2 * r - 1), ax)) / (2 * r + 1)
        return np.asarray(Image.fromarray(a.astype(np.float32)).resize((N, N), Image.BILINEAR))
    for body in (4, 14, 22, 42, 67, 58):
        im = pic(P, mat(body)); a = np.asarray(im).astype(float) / 255; mx, mn = a.max(-1), a.min(-1); sat = (mx - mn) / np.maximum(mx, .02)
        if (sat > .34).mean() > .15:
            h = np.asarray(im.convert('HSV'))[..., 0].astype(float) / 256; m0 = np.median(h[(sat > .34) & (mx > .3)]); d = np.abs(h - m0); m = (sat > .3) & (np.minimum(d, 1 - d) < .11) & (mx > .05)
        else:
            k = [str(q) for q in z['img_' + mat(body)]]; g = np.asarray(Image.open(f"{RAW}/{P}_{k[1]}.png").convert('RGB')).astype(int); m = (g[..., 0] > 200) & (g[..., 1] < 60) & (g[..., 2] < 40) & (mx > .016) & (mx < .24); mx = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(1.2))).astype(float) / 255
        m = m.astype(float); near = blur(mx * m, 48) / np.maximum(blur(m, 48), 1e-3); mid = np.median(mx[m > .5]); shade = np.clip((mx / np.maximum(near, .008)) ** 1.6 * (near / mid) ** .2, 0, 1.6); out = np.where(m[..., None] > .5, srgb(np.repeat((shade * .5)[..., None], 3, -1)), np.minimum(a, .75))
        soft = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)).resize((512, 512), Image.BOX); tex.append(Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))); masks.append(soft); print(mat(body), 'paint', round(m.mean(), 2))
    s = Image.new('RGB', (N, N), (12, 12, 12)); put = lambda im, x, y, k: s.paste(im.resize((round(k * N),) * 2, Image.LANCZOS), (round(x * N), round((1 - y - k) * N))); put(pic(P, mat(6)), 0, 0, .5)
    for c, i in enumerate((0, 17, 21, 45, 70, 56)): put(pic(P, mat(i)), .5 + (c % 2) * .25, (c // 2) * .25, .25)
    A, B = raw('7fd6e157'), raw('2866efdf'); put(pic('7fd6e157', 'solar_tier', A), 0, .5, .25); put(pic('2866efdf', 'WX220_tier_1t', B), .25, .5, .25); tex.append(s); s = Image.new('RGB', (N, N)); put(pic('7fd6e157', 'solar_bottom', A), 0, .5, .5); put(pic('7fd6e157', 'solar_headlights', A), .5, .5, .5); put(pic('2866efdf', 'dust_bottom', B), 0, 0, .5); put(pic('2866efdf', 'dust_headlights', B), .5, 0, .5); tex.append(s)
    sheet = Image.new('L', (3 * 512, 2 * 512)); [sheet.paste(m, ((i % 3) * 512, (i // 3) * 512)) for i, m in enumerate(masks)]
    arrays, meta = {}, {}
    for name in ('compact', 'hatch', 'sedan', 'wagon', 'minivan', 'suv', 'kiri', 'urban', 'bus', 'trolley'):
        d = np.load(f'{MESH}/{name}.npz'); meta[name] = {k[2:]: np.round(d[k], 4).tolist() for k in d.files if k.startswith('i_')}
        for w in ('fine', 'far', 'wheel'):
            if f'{w}_p' not in d: continue
            n = len(d[f'{w}_p']) * 3; each = lambda k: np.repeat(d[f'{w}_{k}'], 3, 0); p = np.round(d[f'{w}_p'].reshape(-1, 3) * 4096).astype(np.int16); no = np.round(d[f'{w}_n'].reshape(-1, 3) * 127).astype(np.int8); uv = d[f'{w}_uv'].reshape(-1, 2) % 1.00001; uv = np.round(np.stack([uv[:, 0], 1 - uv[:, 1]], 1).clip(0, 1) * 65535).astype(np.uint16)
            code = each('code') + 10 * each('layer'); uv[~np.isin(each('code'), (0, 3, 4))] = 0; col = np.round(srgb(each('col')).clip(0, 1) * 255).astype(np.uint8); ao = np.round((d[f'{w}_ao'].reshape(-1) if f'{w}_ao' in d else np.ones(n)).clip(0, 1) * 63).astype(np.uint8) * 4; first, ix = weld([p, no, uv, code, col, ao])
            arrays.update({f'{name}.{w}.p': p[first].T.reshape(-1), f'{name}.{w}.n': no[first].T.reshape(-1), f'{name}.{w}.t': uv[first].T.reshape(-1), f'{name}.{w}.c': np.concatenate([col[first].T.reshape(-1), ao[first]]), f'{name}.{w}.k': code[first].astype(np.uint8), f'{name}.{w}.i': np.diff(ix, prepend=0).astype(np.int16)}); assert len(first) < 32768
    head, z = bundle(arrays); return dict(meta=meta, head=head, z=z, tex=[jpg(t, 80) for t in tex], mask=png(sheet)), tex, sheet


def inside():
    """Furniture and goods. Pictures: layers of 512, some of them four small ones together; the colour already holds the shade in the folds."""
    from inside import PARTS, SURFACES
    full = 'modern_arm_chair_01_legs modern_arm_chair_01_pillow metal_stool_02 round_wooden_table_01 Armchair_01 side_table_01 potted_plant_02_pot potted_plant_02_leaves carrot_cake strawberry_chocolate_cake tea_set_01 steel_frame_shelves_01 wooden_display_shelves_01 long_life_food book_encyclopedia_set_01_cover wicker_basket_01 cardboard_box_01'.split()
    four = 'modern_ceiling_lamp_01 hanging_industrial_lamp potted_plant_04 croissant hamburger_buns standing_chalkboard_01_frame multi_cleaner_bottle food_apple_01 lemon bananas food_pears_asian_01 yellow_onion sweet_potato wall_clock book_encyclopedia_set_01_paper book_encyclopedia_set_01_paper'.split()
    import glob; file = lambda q, k: next(iter(glob.glob(f'{RAW}/*/textures/{q}_{k}_1k.jpg') + glob.glob(f'{RAW}/*/{q}_{k}_1k.jpg')), None); rough = {}
    def pic(q, n):
        d = Image.open(file(q, 'diff')).convert('RGB').resize((n, n), Image.LANCZOS); a = file(q, 'arm'); g = file(q, 'rough'); rough[q] = .6
        if a: v = np.asarray(Image.open(a).convert('RGB').resize((n, n), Image.LANCZOS), float) / 255; rough[q] = float(v[..., 1].mean()); d = Image.fromarray((np.asarray(d, float) * v[..., :1] ** .45 + .5).clip(0, 255).astype(np.uint8))
        elif g: rough[q] = float(np.asarray(Image.open(g).convert('L'), float).mean() / 255)
        return d
    tex, at = [], {}
    for q in full: at[q] = (len(tex), 0, 0, 1); tex.append(pic(q, 512))
    for i in range(0, 16, 4):
        s = Image.new('RGB', (512, 512))
        for j, q in enumerate(four[i:i + 4]): s.paste(pic(q, 256), (j % 2 * 256, j // 2 * 256)); at.setdefault(q, (len(tex), j % 2 * .5, j // 2 * .5, .5))
        tex.append(s)
    surf = {}
    for k, q in SURFACES.items(): surf[k] = len(tex); tex.append(Image.open(file(q, 'diff')).convert('RGB').resize((512, 512), Image.LANCZOS))
    arrays, meta = {}, {}
    for name in PARTS:
        d = np.load(f'{MESH}/{name}.npz'); img = json.loads(str(d['img'])); n = len(d['p']); uv, code, keep, rg = np.zeros((n, 2)), np.full(n, 255), np.ones(n, bool), .6
        for i, q in enumerate(d['mats']):
            m = d['m'] == i; b = next((f[:-12] for f in img.get(str(q), []) if f.endswith('_diff_1k.jpg')), None)
            if str(q) in ('wall_clock_glass',): keep &= ~m; continue
            if str(q) in ('hanging_industrial_lamp_glass', 'modern_ceiling_globe'): code[m] = 100; continue
            if str(q) == 'standing_chalkboard_01_board': code[m] = 101; continue
            L, x, y, k = at[b]; t = d['uv'][m].clip(.004, .996); uv[m] = np.stack([x + t[:, 0] * k, y + (1 - t[:, 1]) * k], 1); code[m] = L; rg = rough[b]
        assert not (code[keep] == 255).any(), name
        p = np.round(d['p'][keep] * 4096).astype(np.int16); no = np.round(d['n'][keep] * 127).astype(np.int8); t = np.round(uv[keep] * 65535).astype(np.uint16); c = code[keep].astype(np.uint8); first, ix = weld([p, no, t, c]); assert len(first) < 32768
        arrays.update({f'{name}.p': p[first].T.reshape(-1), f'{name}.n': no[first].T.reshape(-1), f'{name}.t': t[first].T.reshape(-1), f'{name}.k': c[first], f'{name}.i': np.diff(ix, prepend=0).astype(np.int16)}); meta[name] = [*np.round(d['size'], 3).tolist(), round(rg, 2)]
    head, z = bundle(arrays); W = Image.new('RGB', (6 * 256, 4 * 256)); [W.paste(t.resize((256, 256)), ((i % 6) * 256, (i // 6) * 256)) for i, t in enumerate(tex)]; W.save(f'{MESH}/sheet.jpg'); return dict(meta=meta, surf=surf, head=head, z=z, tex=[jpg(t, 76) for t in tex])


if WHAT == 'inside': d = inside()
elif WHAT == 'vehicles':
    d, tex, sheet = vehicles(); W = Image.new('RGB', (4 * 512, 3 * 512)); [W.paste(t.resize((512, 512)), ((i % 4) * 512, (i // 4) * 512)) for i, t in enumerate(tex)]; W.paste(sheet.resize((768, 512)).convert('RGB'), (0, 1024)); W.save(f'{MESH}/sheet.jpg')
else:
    from people import people; d = people(RAW, MESH, bundle, jpg, png, weld)
NOTE = open(__file__.replace('pack.py', 'NOTICE.md')).read().split('\n## ')[dict(vehicles=1, people=2, inside=3)[WHAT]]      # the licences ask that their words travel with every copy
s = f'/* {NOTE.strip()} */\nCITY.{WHAT}({json.dumps(d, separators=(",", ":"))})\n'; open(OUT, 'w').write(s); print(OUT, len(s) // 1024, 'KB')
