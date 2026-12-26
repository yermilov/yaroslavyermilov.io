"""People for the page: skins from bodies.py, their pictures, and the movements as turns of 24 bones. Called by pack.py."""
import glob
import numpy as np
from PIL import Image

BONES = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'] + [f'{s} {b}' for s in 'LR' for b in ('Clavicle', 'UpperArm', 'Forearm', 'Hand')] + [f'{s} {b}' for s in 'LR' for b in ('Thigh', 'Calf', 'Foot', 'Toe0')]
MEN = ['Male_Adult_02', 'Male_Adult_03', 'Male_Adult_05', 'Male_Adult_07', 'Male_Adult_16']; WOMEN = ['Female_Adult_01', 'Female_Adult_07', 'Female_Adult_13', 'Female_Adult_14', 'Business_Female_02']
# movement: file for a man, for a woman, first second, seconds (0: one whole step cycle), pictures a second
CLIPS = {'walk': ('m_walk_neutral_02', 'f_walk_neutral_02', 0, 0, 30), 'run': ('m_run_neutral', 'f_run_neutral', 0, 0, 30), 'idle': ('m_idle_neutral_01', 'f_idle_neutral_01', 0, 10, 6), 'talk': ('m_gestic_talk_neutral_01', 'f_gestic_talk_neutral_01', 1, 16, 10), 'listen': ('m_gestic_listen_neutral_02', 'f_gestic_listen_neutral_03', 4, 12, 6), 'phone': ('m_cell_phone_textmessage', 'f_cell_phone_textmessage', 8, 8, 6), 'sit': ('m_sit_chair_breathe_01', 'f_sit_chair_breathe_01', 0, 6, 4), 'umb': ('m_umbrella_idle_01', 'f_umbrella_idle_01', 0, 6, 4)}


def quats(R):                                           # turns -> x y z w
    m = R.reshape(-1, 3, 3); t = np.stack([1 + m[:, 0, 0] - m[:, 1, 1] - m[:, 2, 2], 1 - m[:, 0, 0] + m[:, 1, 1] - m[:, 2, 2], 1 - m[:, 0, 0] - m[:, 1, 1] + m[:, 2, 2], 1 + m[:, 0, 0] + m[:, 1, 1] + m[:, 2, 2]], 1); i = t.argmax(1); r = np.arange(len(m))
    q = np.stack([np.where(i == 0, t[:, 0], np.where(i == 1, m[:, 1, 0] + m[:, 0, 1], np.where(i == 2, m[:, 0, 2] + m[:, 2, 0], m[:, 2, 1] - m[:, 1, 2]))), np.where(i == 0, m[:, 1, 0] + m[:, 0, 1], np.where(i == 1, t[:, 1], np.where(i == 2, m[:, 2, 1] + m[:, 1, 2], m[:, 0, 2] - m[:, 2, 0]))), np.where(i == 0, m[:, 0, 2] + m[:, 2, 0], np.where(i == 1, m[:, 2, 1] + m[:, 1, 2], np.where(i == 2, t[:, 2], m[:, 1, 0] - m[:, 0, 1]))), np.where(i == 0, m[:, 2, 1] - m[:, 1, 2], np.where(i == 1, m[:, 0, 2] - m[:, 2, 0], np.where(i == 2, m[:, 1, 0] - m[:, 0, 1], t[:, 3])))], 1)
    del r; return (q / np.linalg.norm(q, axis=1, keepdims=True)).reshape(*R.shape[:-2], 4)


def movement(raw, rest, name, start, long, fps):
    z = np.load(f'{raw}/{name}.npz'); n = [str(x) for x in z['names']]; P = z['pose'][:, [n.index(b) for b in BONES]]; rot = lambda m: m[..., :3, :3] / np.linalg.norm(m[..., :3, :3], axis=-2, keepdims=True)
    q = quats(rot(P) @ np.swapaxes(rot(rest[:22]), -1, -2)); p = P[:, 0, :3, 3].copy(); way = 0.; k = z['fps'] / fps
    if long: a = int(start * z['fps']); f = np.round(a + np.arange(int(long * fps)) * k).astype(int); e = max(2, len(f) // 8); tail = np.minimum(f[-1] + np.round((np.arange(e) + 1) * k).astype(int), len(q) - 1)
    else: way = float(p[-1, 2] - p[0, 2]); p[:, 2] -= p[0, 2] + way * np.arange(len(p)) / (len(p) - 1); f = np.arange(len(p) - 1)
    for i in range(1, len(q)): q[i] *= np.where((q[i] * q[i - 1]).sum(-1, keepdims=True) < 0, -1, 1)
    Q, T = q[f].copy(), p[f].copy(); T[:, [0, 2]] -= T[:, [0, 2]].mean(0) * bool(long)
    if long:                                            # the end flows into the beginning
        for i in range(e): t = 1 - (i + .5) / e; b = q[tail[i]]; b = b * np.where((b * Q[i]).sum(-1, keepdims=True) < 0, -1, 1); Q[i] = Q[i] * (1 - t) + b * t; Q[i] /= np.linalg.norm(Q[i], axis=-1, keepdims=True); T[i] = T[i] * (1 - t) + (p[tail[i]] - [0, 0, 0]) * t if start else T[i]
    return Q, T, way


def people(RAW, MESH, bundle, jpg, png, weld):
    lin = lambda v: np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4); arrays, meta, body, head = {}, {'bodies': [], 'clips': {}, 'rest': {}}, [], []
    for sex, who in (('m', MEN), ('f', WOMEN)):
        rest = np.load(f'{MESH}/{who[0]}.npz')['rest']; meta['rest'][sex] = np.round(rest[:, :3, 3], 4).tolist(); meta['up'] = np.load(f'{MESH}/{who[0]}.npz')['up'].tolist()
        for c, (m, f, start, long, fps) in CLIPS.items():
            Q, T, way = movement(RAW, rest, m if sex == 'm' else f, start, long, fps); arrays[f'{c}.{sex}.q'] = np.round(Q * 32767).astype(np.int16).transpose(1, 2, 0).reshape(-1); arrays[f'{c}.{sex}.p'] = np.round(T * 8192).astype(np.int16).T.reshape(-1); meta['clips'][f'{c}.{sex}'] = [len(Q), fps, round(way, 4)]
    for name in MEN + WOMEN:
        d = np.load(f'{MESH}/{name}.npz'); src = {k: Image.open(glob.glob(f'{RAW}/../rb/src/{name}__*_{k}_color.tga')[0]).convert('RGB') for k in ('body', 'head')}; body.append(src['body'].resize((512, 512), Image.LANCZOS)); head.append(src['head'].resize((1024, 1024), Image.LANCZOS)); a = lin(np.asarray(src['body'].resize((256, 256), Image.BOX)).astype(float) / 255).mean(-1); mean = {}
        for part in (2, 3, 4): u = d['fine_uv'][np.isin(d['fine_part'], (part,))].mean(1) % 1; mean[part] = round(float(np.mean(a[((1 - u[:, 1]) * 255).astype(int), (u[:, 0] * 255).astype(int)])), 4)
        meta['bodies'].append(dict(name=name, sex=str(d['sex']), mean=[mean[2], mean[3], mean[4]], eye=np.round(d['eye'], 4).tolist(), top=round(float(d['fine_p'][d['fine_part'] < 2][..., 1].max()), 3)))
        for w in ('fine', 'far'):
            n = len(d[f'{w}_p']) * 3; p = np.round(d[f'{w}_p'].reshape(-1, 3) * 16384).clip(-32767, 32767).astype(np.int16); y = d[f'{w}_p'].reshape(-1, 3)[:, 1]; p[:, 1] = np.round((y - 1) * 16384); no = np.round(d[f'{w}_n'].reshape(-1, 3) * 127).astype(np.int8); uv = d[f'{w}_uv'].reshape(-1, 2) % 1.00001; uv = np.round(np.stack([uv[:, 0], 1 - uv[:, 1]], 1).clip(0, 1) * 65535).astype(np.uint16)
            part = np.repeat(d[f'{w}_part'], 3).astype(np.uint8); k = d[f'{w}_k'].reshape(-1, 4).astype(np.uint8); q = np.round(d[f'{w}_w'].reshape(-1, 4) * 63).astype(int); q[:, 0] += 63 - q.sum(1); k[q == 0] = 0; first, ix = weld([p, no, uv, part, k, q]); assert len(first) < 32768
            key = f'{len(meta["bodies"]) - 1}.{w}.'; arrays.update({key + 'p': p[first].T.reshape(-1), key + 'n': no[first].T.reshape(-1), key + 't': uv[first].T.reshape(-1), key + 'c': part[first], key + 'k': k[first].T.reshape(-1), key + 'w': q[first].astype(np.uint8).T.reshape(-1), key + 'i': np.diff(ix, prepend=0).astype(np.int16)})
        print(name, len(first), 'far corners', meta['bodies'][-1]['mean'])
    h, z = bundle(arrays); return dict(meta=meta, head=h, z=z, body=[jpg(t, 78) for t in body], face=[jpg(t, 78) for t in head])
