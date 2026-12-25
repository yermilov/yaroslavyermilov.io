#!/usr/bin/env python3
"""Photographed surfaces from Poly Haven (CC0) -> tiles/tex.js: two pictures for every surface, small enough for a page.

  py/bin/pip install numpy pillow && py/bin/python textures.py --cache CACHE_DIR

First picture: the colour, evened out so that its middle is grey and the page gives every wall its own paint.
Second picture: the slope of the surface in red and green, its height in blue."""
import argparse, base64, concurrent.futures, io, json, os, urllib.request
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); A = argparse.ArgumentParser(); A.add_argument('--cache', default=os.path.join(HERE, 'cache')); a = A.parse_args()
DIR = os.path.join(a.cache, 'textures'); os.makedirs(DIR, exist_ok=True); SIZE = 512
# the order is the number of the layer in src/kit.js; k: how much of the picture's own unevenness in light to keep, c: how much of its own colour
LAYERS = [('asphalt_02', .8, .3), ('asphalt_04', .7, .3), ('concrete_pavers_02', .7, .5), ('floor_pavement', .8, .4), ('patterned_cobblestone', .8, .6), ('leafy_grass', .7, 1), ('forrest_ground_01', .6, 1), ('grass_path_2', .7, 1),
          ('tarred_gravel', .8, .3), ('painted_plaster_wall', .7, .2), ('worn_plaster_wall', .55, .4), ('brick_wall_006', .7, .7), ('concrete_wall_008', .7, .3), ('clay_roof_tiles_02', .7, .5), ('corrugated_iron_03', .8, .2), ('grey_roof_01', .8, .3), ('snow_02', .5, .2), ('bark_brown_02', .7, .5)]


def fetch(name):
    get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'city-bake/1.0'}), timeout=60).read()
    todo = [k for k in 'dnh' if not os.path.exists(f'{DIR}/{name}_{k}.jpg')]
    if todo:
        f = json.loads(get(f'https://api.polyhaven.com/files/{name}'))
        for k in todo: open(f'{DIR}/{name}_{k}.jpg', 'wb').write(get(f[dict(d='Diffuse', n='nor_gl', h='Displacement')[k]]['1k']['jpg']['url']))
    return name


def read(name, k): return np.asarray(Image.open(f'{DIR}/{name}_{k}.jpg').convert('L' if k == 'h' else 'RGB').resize((SIZE, SIZE), Image.LANCZOS), float) / 255
def pack(v, q):
    b = io.BytesIO(); Image.fromarray((np.clip(v, 0, 1) * 255 + .5).astype('uint8')).save(b, 'JPEG', quality=q, subsampling=0, optimize=True); return base64.b64encode(b.getvalue()).decode()
def blur(v, r):
    """A wide blur that goes round the edges, because the pictures repeat."""
    f = np.fft.fftfreq(SIZE); g = np.exp(-2 * (np.pi * r) ** 2 * (f[:, None] ** 2 + f[None] ** 2)); return np.stack([np.fft.ifft2(np.fft.fft2(v[..., i]) * g).real for i in range(v.shape[-1])], -1)


with concurrent.futures.ThreadPoolExecutor(6) as ex: list(ex.map(fetch, [l[0] for l in LAYERS]))
out = []
for name, k, c in LAYERS:
    d = read(name, 'd'); lin = np.where(d <= .04045, d / 12.92, ((d + .055) / 1.055) ** 2.4)
    lin /= np.maximum(blur(lin, 60), .01) ** (1 - k) * lin.mean((0, 1)) ** k                          # patches of light and shade would show when the picture repeats
    grey = lin.mean(-1, keepdims=True); lin = np.clip((grey + (lin - grey) * c) / grey.mean() * .4, 0, 1)
    n = read(name, 'n'); h = read(name, 'h'); lo, hi = np.percentile(h, [1, 99]); h = np.clip((h - lo) / max(hi - lo, .02), 0, 1)
    out.append([pack(np.where(lin <= .0031308, lin * 12.92, 1.055 * lin ** (1 / 2.4) - .055), 78), pack(np.dstack([n[..., 0], n[..., 1], h]), 74)])
    print(f'{name}: {len(out[-1][0]) // 1024} + {len(out[-1][1]) // 1024} KB')
f = os.path.join(HERE, '../apps/web/public/lab/vinnytsia/tex.js'); s = 'CITY.tex(' + json.dumps(out, separators=(',', ':')) + ')\n'; open(f, 'w').write(s); print(f'{len(s) / 1e6:.1f} MB')
