#!/usr/bin/env python3
"""Open map data -> tiles/base.js, tiles/far.js and one tiles/X_Z.js for every finished square.

  python3 -m venv py && py/bin/pip install numpy scipy shapely rasterio
  py/bin/python bake.py --cache CACHE_DIR

What is baked is set by zone.json. To make the city bigger, widen `columns` or `rows` there and run this again.
Metres; x east, z south, y up from the level of the river; the origin is zone.json's. Sources and licences: README.md."""
import argparse, base64, collections, json, math, os, re, sys, time, urllib.parse, urllib.request
import numpy as np
import rasterio, shapely
from rasterio.warp import transform_bounds
from rasterio.windows import from_bounds
from scipy import ndimage as nd, sparse
from scipy.sparse.linalg import spsolve
from scipy.spatial import cKDTree
from shapely import contains_xy
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box as Box
from shapely.ops import polygonize, unary_union

os.environ.update(AWS_NO_SIGN_REQUEST='YES', GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR')
HERE = os.path.dirname(os.path.abspath(__file__))
A = argparse.ArgumentParser(); A.add_argument('--cache', default=os.path.join(HERE, 'cache')); a = A.parse_args()
Z = json.load(open(os.path.join(HERE, 'zone.json')))
LAT, LON = Z['origin']; KX, KY = 111320 * math.cos(math.radians(LAT)), 111320
TILE = Z['tile']; COLS, ROWS = Z['columns'], Z['rows']; PAD = Z['margin']
X0, X1, Z0, Z1 = COLS[0] * TILE, (COLS[1] + 1) * TILE, ROWS[0] * TILE, (ROWS[1] + 1) * TILE   # finished squares
FX0, FX1, FZ0, FZ1 = X0 - PAD, X1 + PAD, Z0 - PAD, Z1 + PAD                                    # with the unfinished rim
UA = {'User-Agent': 'city-bake/1.0'}
os.makedirs(a.cache, exist_ok=True); OUT = os.path.join(HERE, '../apps/web/public/lab/vinnytsia/tiles'); os.makedirs(OUT, exist_ok=True)
CACHE_KEY = f'{LAT}_{LON}_{FX0}_{FX1}_{FZ0}_{FZ1}'


def cached(name, make):
    f = os.path.join(a.cache, f'{CACHE_KEY}_{name}.json')
    if not os.path.exists(f):
        t = time.time(); v = make(); json.dump(v, open(f, 'w')); print(f'{name}: {time.time() - t:.0f} s')
    return json.load(open(f))


# --- sources -------------------------------------------------------------------------------------------------------

def overpass():
    d = 100; b = f'{LAT - (FZ1 + d) / KY},{LON + (FX0 - d) / KX},{LAT - (FZ0 - d) / KY},{LON + (FX1 + d) / KX}'
    q = f'''[out:json][timeout:175];(way["building"]({b});relation["building"]({b});way["highway"]({b});way["railway"]({b});
way["natural"]({b});relation["natural"]({b});way["leisure"]({b});relation["leisure"]({b});way["landuse"]({b});relation["landuse"]({b});
way["man_made"]({b});way["amenity"~"parking|fountain"]({b});way["place"="square"]({b});relation["place"="square"]({b});way["barrier"]({b});
node["highway"~"crossing|traffic_signals|bus_stop"]({b});node["railway"]({b});node["natural"="tree"]({b});node["amenity"~"bench|fountain"]({b}););out body geom;'''
    for host in ('overpass-api.de', 'overpass.private.coffee', 'overpass-api.de'):    # 429, 502 and 504 are normal here
        try:
            r = urllib.request.Request(f'https://{host}/api/interpreter', urllib.parse.urlencode({'data': q}).encode(), UA)
            v = json.load(urllib.request.urlopen(r, timeout=200))
            if v.get('elements') and 'error' not in v.get('remark', ''): return v['elements']
            print(host, v.get('remark', 'empty answer'))
        except (OSError, ValueError) as e: print(host, e)
        time.sleep(15)
    sys.exit('OpenStreetMap did not answer; run again later')


def atlas():
    """GlobalBuildingAtlas LoD1, a file of up to 1 GB read as a stream: {"osm335023927UKR": {"height": 4.6, ...}, ...}"""
    want = {str(e['id']) for e in E if e['type'] == 'way' and 'building' in T(e)}; got = {}; rest = b''
    pat = re.compile(rb'"osm(\d+)[A-Z]*": \{"height": ([\d.eE+-]+)[,}]')
    u = f'https://huggingface.co/datasets/zhu-xlab/GBA.LoD1/resolve/main/LoD1/{Z["atlas"]}.json'
    r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60)
    while chunk := r.read(1 << 23):
        buf = rest + chunk
        for m in pat.finditer(buf):
            if (i := m[1].decode()) in want: got[i] = float(m[2])
        rest = buf[-120:]
    if not re.search(rb'(\}|\{)\s*\}\s*$', rest): sys.exit(f'{u} stopped half way; run again')
    return got


def raster(url, x0, x1, z0, z1):
    b = (LON + x0 / KX, LAT - z1 / KY, LON + x1 / KX, LAT - z0 / KY)
    with rasterio.open('/vsicurl/' + url) as r:
        w = from_bounds(*transform_bounds('EPSG:4326', r.crs, *b), r.transform)
        if w.col_off < 0 or w.row_off < 0 or w.col_off + w.width > r.width or w.row_off + w.height > r.height:
            sys.exit(f'the zone crosses the edge of {url.rsplit("/", 1)[-1]}')
        return r.read(1, window=w).astype(float)


def quadkey(lat, lon, z=9):
    x = (lon + 180) / 360; y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2
    x, y = int(x * 2 ** z), int(y * 2 ** z)
    return ''.join(str((x >> i & 1) + 2 * (y >> i & 1)) for i in range(z - 1, -1, -1))


# --- helpers -------------------------------------------------------------------------------------------------------

T = lambda e: e.get('tags', {})
m = lambda lat, lon: ((lon - LON) * KX, -(lat - LAT) * KY)
geom = lambda e: [m(p['lat'], p['lon']) for p in e['geometry'] if p]
parts = lambda g: list(getattr(g, 'geoms', [g]))
flat = lambda ring, d=1: [round(float(v), d) for c in ring for v in c[:2]]
b64 = lambda v: base64.b64encode(np.asarray(v).astype('<i2').tobytes()).decode()
finished = Box(X0, Z0, X1, Z1); whole = Box(FX0, FZ0, FX1, FZ1)


def num(s):
    k = re.match(r'[\d.]+', s or ''); return float(k[0]) if k and k[0].strip('.') else None


def poly(e):
    if e['type'] == 'way':
        g = geom(e); return Polygon(g).buffer(0) if len(g) > 3 else None
    if e['type'] != 'relation': return None
    side = lambda inner: [LineString(geom(x)) for x in e['members']
                          if (x.get('role') == 'inner') == inner and len(x.get('geometry') or ()) > 1]
    o = unary_union(list(polygonize(unary_union(side(False))))); i = side(True)
    return o.difference(unary_union(list(polygonize(unary_union(i))))) if i else o


LATIN = dict(zip('абвгґдежзиіклмнопрстуфхцчшщью', 'a b v h g d e zh z y i k l m n o p r s t u f kh ts ch sh shch . u'.split()))
def latin(s):
    """The Ukrainian national transliteration, for streets with no English name in OSM."""
    out = ''
    for w in re.split(r'(\s+)', s):
        for i, c in enumerate(w):
            l = c.lower()
            v = {'є': ('ye', 'ie'), 'ї': ('yi', 'i'), 'й': ('y', 'i'), 'ю': ('yu', 'iu'), 'я': ('ya', 'ia')}.get(l)
            v = v[0 if i == 0 else 1] if v else LATIN.get(l, '' if l in "'’ʼ" else l).replace('.', '')
            if l == 'г' and i and w[i - 1].lower() == 'з': v = 'gh'
            out += v.capitalize() if c != l else v
    for uk, en in (('vulytsia', 'Street'), ('provulok', 'Lane'), ('proizd', 'Drive'), ('ploshcha', 'Square'), ('prospekt', 'Avenue'), ('uzviz', 'Descent')):
        out = re.sub(rf'^{uk} (.*)$', rf'\1 {en}', re.sub(rf' {uk}$', f' {en}', out))
    return out


E = cached('osm', overpass); H = cached('heights', atlas)
square_of = lambda x, z: (math.floor(x / TILE), math.floor(z / TILE))
SQ = [(i, j) for i in range(COLS[0], COLS[1] + 1) for j in range(ROWS[0], ROWS[1] + 1)]
tile = {k: dict(b=[], t=[], path=[], area=[], kerb=[], fence=[], prop=[]) for k in SQ}

# --- ground. GLO-30 is a SURFACE model: roofs and tree tops are in it. Opening (min, then max) goes under them.
G = 4; gx, gz = np.arange(FX0, FX1 + 1, G), np.arange(FZ0, FZ1 + 1, G)
def base_ground():
    P = 300; d = raster(f'https://copernicus-dem-30m.s3.amazonaws.com/{Z["ground"]}/{Z["ground"]}.tif', FX0 - P, FX1 + P, FZ0 - P, FZ1 + P)
    n = round((FZ1 - FZ0 + 2 * P) / 15), round((FX1 - FX0 + 2 * P) / 15); d = nd.zoom(d, (n[0] / d.shape[0], n[1] / d.shape[1]), order=1)
    d = nd.gaussian_filter(nd.grey_opening(d, size=(9, 9)), 3.5)
    r = (gz - FZ0 + P) / (FZ1 - FZ0 + 2 * P) * (d.shape[0] - 1); c = (gx - FX0 + P) / (FX1 - FX0 + 2 * P) * (d.shape[1] - 1)
    return nd.map_coordinates(d, np.meshgrid(r, c, indexing='ij'), order=1).round(2).tolist()
Y = np.array(cached('ground', base_ground)); MX, MZ = np.meshgrid(gx, gz)
at = lambda x, z: nd.map_coordinates(Y, [(np.atleast_1d(z) - FZ0) / G, (np.atleast_1d(x) - FX0) / G], order=1, mode='nearest')

pieces = [p.intersection(whole) for e in E if T(e).get('natural') == 'water' for p in [poly(e)] if p]
water = unary_union([w for w in pieces if w.area > 200]); WATERS = parts(water); river = max(WATERS, key=lambda g: g.area)
wet = contains_xy(river, MX, MZ); LEVEL = float(np.percentile(Y[wet], 25)); Y -= LEVEL
bank = nd.distance_transform_edt(~wet) * G; deep = nd.distance_transform_edt(wet) * G
Y = np.where(wet, -np.minimum(.4 + deep * .16, 3.2), np.maximum(Y, np.minimum(.35 + bank * .11, 3.4)))
for p in WATERS:                                                                     # ponds lie where the ground lies
    if p is not river and (q := contains_xy(p, MX, MZ)).any(): Y[q] = Y[q].min() - .5

# --- streets as one graph ------------------------------------------------------------------------------------------
WIDE = dict(motorway=13, trunk=13, primary=13, secondary=8.5, tertiary=7.4, unclassified=6, residential=5.6, living_street=4.8, service=3.6)
CLS = list(WIDE); names = [['', '']]; nidx = {'': 0}
def name(t):
    n = t.get('name', '')
    if n not in nidx: nidx[n] = len(names); names.append([n, t.get('name:en') or latin(n)])
    return nidx[n]
def width(t, c):
    l = num(t.get('lanes')); one = t.get('oneway') == 'yes'
    if w := num(t.get('width')): return max(w, 3)
    if l and c != 'service': return max(l, 1) * 3.3 + (1.2 if l < 2 or not one else .4)
    return (4.6 if c in ('residential', 'living_street', 'unclassified') else 7) if one and c != 'service' else WIDE[c]
ways = []; seen = collections.Counter()
for e in E:
    t = T(e); c = t.get('highway', '').replace('_link', '')
    if e['type'] == 'way' and c in WIDE and t.get('area') != 'yes' and not t.get('tunnel') and len(e['nodes']) > 1:
        ways.append((e, c)); seen.update(e['nodes']); seen.update([e['nodes'][0], e['nodes'][-1]])
pos = {}                                                                             # OSM node -> metres
for e, _ in ways:
    for n, g in zip(e['nodes'], e['geometry']): pos[n] = m(g['lat'], g['lon'])
trams = [e for e in E if e['type'] == 'way' and T(e).get('railway') == 'tram']
for e in trams:
    for n, g in zip(e['nodes'], e['geometry']): pos[n] = m(g['lat'], g['lon'])

# Heights along the streets: every street is smoothed as a line, and streets that meet share the point where they meet.
pt = []; px = []; rows, cols, vals, rhs = [], [], [], []; nid = {}; chains = []; row = 0
def point(x, z): px.append((x, z)); return len(px) - 1
for e, c in [*ways, *((e, 'tram') for e in trams)]:
    ids = []; g = e['nodes']
    for n, k in zip(g, g[1:]):
        if n not in nid: nid[n] = point(*pos[n])
        if not ids: ids.append(nid[n])
        p, q = np.array(pos[n]), np.array(pos[k]); s = max(1, round(float(np.hypot(*(q - p))) / 8))
        ids += [point(*(p + (q - p) * i / s)) for i in range(1, s)]
        if k not in nid: nid[k] = point(*pos[k])
        ids.append(nid[k])
    chains.append((e, c, ids))
px = np.array(px); want = at(px[:, 0], px[:, 1]); weight = np.ones(len(px)); on_bridge = np.zeros(len(px), bool)
for e, c, ids in chains:
    if T(e).get('bridge') and river.buffer(12).intersects(LineString(px[ids]) if len(ids) > 1 else Point(px[ids[0]])):
        low = Z['bridges'].get(str(e['id']), {}).get('min', 6.2 if c == 'tram' else 4)
        on_bridge[ids[1:-1]] = True; weight[ids[1:-1]] = 1e-6
        for i in (ids[0], ids[-1]): want[i] = max(want[i], low); weight[i] = 400
def eq(terms, r, w):
    global row
    for i, v in terms: rows.append(row); cols.append(i); vals.append(v * w)
    rhs.append(r * w); row += 1
for i in range(len(px)): eq([(i, 1)], want[i], math.sqrt(weight[i]))
for e, c, ids in chains:
    for i, j, k in zip(ids, ids[1:], ids[2:]):
        d1, d2 = np.hypot(*(px[j] - px[i])) + .5, np.hypot(*(px[k] - px[j])) + .5
        eq([(i, 8 / d1), (j, -8 / d1 - 8 / d2), (k, 8 / d2)], 0, 14)
M = sparse.csr_matrix((vals, (rows, cols)), (row, len(px))); py = spsolve((M.T @ M).tocsc(), M.T @ np.array(rhs))

# The ground goes to meet the street, so a street is level from kerb to kerb.
dense = []; half = []
for e, c, ids in chains:
    w = 1.3 if c == 'tram' else width(T(e), c) / 2
    for i, j in zip(ids, ids[1:]):
        if on_bridge[i] or on_bridge[j] or (T(e).get('bridge') and weight[i] > 9 and weight[j] > 9): continue
        s = max(1, int(np.hypot(*(px[j] - px[i])) / 2))
        for k in range(s + 1): dense.append((*(px[i] + (px[j] - px[i]) * k / s), py[i] + (py[j] - py[i]) * k / s)); half.append(w)
dense = np.array(dense); half = np.array(half); tree = cKDTree(dense[:, :2])
D, I = tree.query(np.stack([MX.ravel(), MZ.ravel()], 1), k=6, distance_upper_bound=26)
I = np.minimum(I, len(half) - 1); gap = np.where(np.isfinite(D), D - half[I], 99); best = gap.argmin(1)[:, None]
gap = np.take_along_axis(gap, best, 1)[:, 0].reshape(Y.shape); road_y = dense[np.take_along_axis(I, best, 1)[:, 0], 2].reshape(Y.shape)
t = np.clip((gap - 3.4) / 11, 0, 1); t = t * t * (3 - 2 * t); keep = wet & (gap > 0)
Y = np.where(keep, Y, road_y * (1 - t) + Y * t)
Y = np.where(gap < 3, Y, nd.gaussian_filter(Y, .7))

edges = []; node_no = {}
def node(n):
    if n not in node_no: node_no[n] = len(node_no)
    return node_no[n]
bridges = []
for e, c, ids in chains:
    t = T(e)
    if c == 'tram': continue
    back = t.get('oneway') == '-1'; one = 1 if t.get('oneway') in ('yes', '-1') or t.get('junction') == 'roundabout' else 0
    br = bool(on_bridge[ids].any() or (t.get('bridge') and len(ids) == 2)); w = width(t, c)
    if br:
        line = LineString(px[ids])
        if whole.intersects(line): bridges.append(dict(half=Z['bridges'].get(str(e['id']), {}).get('half', w / 2 + 1.2), w=round(w, 1), p=[round(float(v), 2) for i in ids for v in (*px[i], py[i])], big=int(str(e['id']) in Z['bridges'])))
    start = 0; nodes_at = [nid[n] for n in e['nodes']]; stop = {nid[n]: n for n in e['nodes'] if seen[n] > 1}
    for k in range(1, len(ids)):
        if ids[k] in stop:
            q = ids[start:k + 1]
            if len(q) > 1 and any(FX0 < px[i][0] < FX1 and FZ0 < px[i][1] < FZ1 for i in q):
                A1, B1 = stop[q[0]], stop[q[-1]]
                if back: q = q[::-1]; A1, B1 = B1, A1
                edges.append([node(A1), node(B1), round(w, 1), CLS.index(c), one, name(t), int(br), int(num(t.get('lanes')) or 0),
                              [round(float(v), 2) for i in q for v in (*px[i], py[i])]])
            start = k
# tram: chains joined where they meet, only what lies inside the finished squares and a little beyond
tracks = [[nid[e['nodes'][0]], nid[e['nodes'][-1]], [round(float(v), 2) for i in ids for v in (*px[i], py[i])]] for e, c, ids in chains if c == 'tram'
          and LineString(px[ids]).intersects(finished.buffer(60))]
main = [k for k in bridges if k['big']]
def deck(x, z):
    for b in main:
        p = np.array(b['p']).reshape(-1, 3); l = LineString(p[:, :2]); s = l.project(Point(x, z))
        if l.distance(Point(x, z)) < b['half'] + 1 and 0 < s < l.length:
            run = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(p[:, :2], axis=0).T))]); return float(np.interp(s, run, p[:, 2]))
for k in tracks:
    q = k[2]
    for i in range(0, len(q), 3):
        d = deck(q[i], q[i + 1]); q[i + 2] = round(d if d is not None else float(at(q[i], q[i + 1])[0]), 2)
stops = [[round(v, 1) for v in m(e['lat'], e['lon'])] + [T(e).get('name', ''), latin(T(e).get('name', ''))] for e in E
         if T(e).get('railway') == 'tram_stop' and finished.contains(Point(m(e['lat'], e['lon'])))]

rail_lines = unary_union([LineString(np.array(k[2]).reshape(-1, 3)[:, :2]) for k in tracks])
for k in edges:
    p = np.array(k[8]).reshape(-1, 3)[:, :2]; mid = Point(p[len(p) // 2])
    if CLS[k[3]] in ('secondary', 'tertiary') and not k[4] and rail_lines.distance(mid) < 3: k[2] = max(k[2], 11.5)
lines = {i: LineString(np.array(k[8]).reshape(-1, 3)[:, :2]) for i, k in enumerate(edges)}
tarmac = unary_union([lines[i].buffer(k[2] / 2) for i, k in enumerate(edges) if not k[6]])
kerbed = unary_union([lines[i].buffer(k[2] / 2) for i, k in enumerate(edges) if not k[6] and CLS[k[3]] != 'service'])
busy = unary_union([lines[i] for i, k in enumerate(edges) if CLS[k[3]] in ('primary', 'secondary', 'tertiary')])
walkers = unary_union([LineString(geom(e)) for e in E if e['type'] == 'way' and T(e).get('highway') == 'pedestrian' and len(e['geometry']) > 1 and T(e).get('area') != 'yes'] +
                      [p.boundary for e in E if T(e).get('place') == 'square' for p in [poly(e)] if p])

# --- buildings. Height: tag, else storeys, else the atlas, which flattens tall ones, so it is stretched above LOW metres
# by what the buildings of this zone with known storeys show.
LOW = 11; SMALL = ('garage', 'garages', 'shed', 'kiosk')
B = [(e, p) for e in E if 'building' in T(e) and T(e)['building'] not in ('roof', 'ruins', 'construction')
     for p in [poly(e)] if p and p.area > 9 and whole.contains(p.centroid)]
known = np.array([(H[str(e['id'])], num(T(e)['building:levels']) * 3 + 1.5) for e, _ in B if str(e['id']) in H and num(T(e).get('building:levels'))])
tall = known[known[:, 0] > LOW]; k = float(np.clip(np.median((tall[:, 1] - LOW) / (tall[:, 0] - LOW)), 1, 2.2)) if len(tall) > 15 else 1.
stretch = lambda v: np.where(v > LOW, LOW + (v - LOW) * k, v)
print(f'atlas on {len(known)} buildings with known storeys: x{k:.2f} above {LOW} m, median error {np.median(np.abs(stretch(known[:, 0]) - known[:, 1])):.1f} m')
source = collections.Counter(); far = []; marks = {}; solid = []; by_id = {v: k for k, v in Z['landmarks'].items() if v}
for e, p in B:
    t = T(e); i = str(e['id']); kind = t['building']; small = p.area < 55 or kind in SMALL
    if h := num(t.get('height')): s = 'tag'
    elif n := num(t.get('building:levels')): h, s = n * 3 + 1.5, 'storeys'
    elif i in H and e['type'] == 'way':
        h = float(stretch(H[i])); s = 'atlas'; h = min(h, 3.2) if small else max(4.2, round((h - 1.5) / 3) * 3 + 1.5)
    else: h, s = 2.8 if small else 6, 'guess'
    source[s] += 1
    if isinstance(p, MultiPolygon): p = max(p.geoms, key=lambda g: g.area)
    c = p.centroid; sq = square_of(c.x, c.y)
    if sq not in tile:
        if p.area > 45:
            q = p.simplify(1.2); r = np.array(q.exterior.coords)[:-1]; r = r[::-1] if q.exterior.is_ccw else r
            if 3 <= len(r) <= 40: far += [len(r), round(h * 10), round(float(at(r[:, 0], r[:, 1]).min()) * 10), *(int(v) for v in np.round(r * 8).ravel())]
        continue
    p = p.simplify(.25); r = p.minimum_rotated_rectangle; fill = p.area / max(r.area, 1); ring = np.array(p.exterior.coords)[:-1]
    if p.exterior.is_ccw: ring = ring[::-1]                                           # the page expects this turn
    rr = flat(r.exterior.coords[:4], 2) if r.geom_type == 'Polygon' else 0; g0 = round(float(at(ring[:, 0], ring[:, 1]).min()), 2)
    solid.append(p.buffer(1))
    if e['type'] == 'way' and e['id'] in by_id: marks[by_id[e['id']]] = dict(r=flat(ring, 2), rr=rr, g=g0, h=round(h, 1)); continue
    roof = 0                                                                          # 0 flat, 1 ridge, 2 pyramid, 3 see below
    if h < 14 and kind not in SMALL:
        if p.area < 460 and fill > .8: roof = 1
        elif p.area < 1500 and fill > .6 and kind in ('yes', 'house', 'detached'): roof = 2 if len(ring) > 4 else 1
    if kind in (*SMALL, 'service', 'industrial') or p.area < 40: wall = 2             # shed
    elif kind in ('house', 'detached', 'semidetached_house') or (p.area < 190 and h < 7.7): wall = 4
    elif h > 13 and kind in ('apartments', 'residential', 'dormitory', 'hospital') or h > 17: wall = 1
    elif kind in ('retail', 'commercial', 'office') and h > 6: wall = 3
    else: wall = 0
    inner = []
    if not roof and wall in (0, 4) and h < 17 and p.area > 60:                        # 3: slopes all round, a flat top
        for d in (3.4, 2.4, 1.5):
            if (q := p.buffer(-d, join_style=2, mitre_limit=2).simplify(.2)).geom_type == 'Polygon' and q.area > 6: inner = flat(q.exterior.coords[:-1]); roof = 3; break
    front = []
    if wall in (0, 1, 3) and h > 4:
        for q in range(len(ring)):
            u, v = ring[q], ring[(q + 1) % len(ring)]; mid = Point((u + v) / 2); d = v - u; l = np.hypot(*d)
            if l < 4: continue
            out = Point((u + v) / 2 + np.array([-d[1], d[0]]) / l * 5)
            if any(g.distance(mid) < s and g.distance(out) < g.distance(mid) - 2.5 for g, s in ((busy, 24), (walkers, 14))): front.append(q)
    tile[sq]['b'].append([flat(ring), round(h, 1), g0, roof, wall, rr if roof == 1 else inner if roof == 3 else 0, front, e['id'] % 9973])

# --- everything flat: paths, lawns, squares, car parks -------------------------------------------------------------
def share(geometry, put):
    """Give every square its own cut of a line or a polygon."""
    for k in SQ:
        cell = Box(k[0] * TILE - 3, k[1] * TILE - 3, (k[0] + 1) * TILE + 3, (k[1] + 1) * TILE + 3)
        if geometry.intersects(cell):
            for g in parts(geometry.intersection(cell)): put(tile[k], g)
PW = dict(footway=2, path=1.5, steps=2.6, cycleway=2.2, track=2.8, pedestrian=6)
for e in E:
    t = T(e); c = t.get('highway')
    if e['type'] == 'way' and c in PW and t.get('area') != 'yes' and not t.get('tunnel') and len(e['geometry']) > 1:
        w = num(t.get('width')) or PW[c]; dirt = int(t.get('surface') in ('ground', 'dirt', 'unpaved', 'grass', 'earth') or c in ('path', 'track'))
        kind = 2 if c == 'steps' else 3 if t.get('bridge') else dirt; L = LineString(geom(e)).simplify(.3)
        share(L, lambda q, g: g.length > 1 and q['path'].append([kind, round(min(w, 9), 1), flat(g.coords)]))
AREA = dict(lawn=0, wood=1, plaza=2, pitch=3, parking=4, sand=5, bed=6, play=7, works=8)
def area_kind(t):
    if t.get('place') == 'square' or t.get('highway') == 'pedestrian': return 'plaza'
    if t.get('amenity') == 'parking' and t.get('parking', 'surface') == 'surface': return 'parking'
    if t.get('landuse') == 'flowerbed': return 'bed'
    if t.get('leisure') in ('pitch', 'track'): return 'pitch'
    if t.get('leisure') in ('playground', 'fitness_station'): return 'play'
    if t.get('natural') in ('beach', 'sand'): return 'sand'
    if t.get('landuse') == 'forest' or t.get('natural') in ('wood', 'scrub'): return 'wood'
    if t.get('leisure') in ('park', 'garden') or t.get('landuse') in ('grass', 'cemetery', 'meadow', 'recreation_ground') or t.get('natural') in ('grassland', 'wetland'): return 'lawn'
    if t.get('landuse') in ('construction', 'brownfield', 'garages', 'industrial', 'commercial', 'retail'): return 'works'
green = []
for e in E:
    t = T(e); kind = area_kind(t)
    if not kind or e['type'] == 'way' and (len(e['geometry']) < 4 or e['nodes'][0] != e['nodes'][-1]): continue
    p = poly(e)
    if not p or p.is_empty or p.area < 12: continue
    if kind in ('lawn', 'wood'): green.append(p)
    share(p.simplify(.4), lambda q, g: g.geom_type == 'Polygon' and g.area > 8 and q['area'].append([AREA[kind], flat(g.exterior.coords[:-1]), [flat(h.coords[:-1]) for h in g.interiors if Polygon(h).area > 20]]))
for k in SQ: tile[k]['area'].sort(key=lambda v: {8: 0, 1: 1, 0: 2, 2: 3, 4: 4, 3: 5, 7: 5, 5: 5, 6: 6}[v[0]])

# --- kerbs, crossings, fences, small things ------------------------------------------------------------------------
cross = [(e, Point(m(e['lat'], e['lon']))) for e in E if e['type'] == 'node' and T(e).get('highway') == 'crossing']
drives = unary_union([lines[i].buffer(k[2] / 2 + .5) for i, k in enumerate(edges) if CLS[k[3]] == 'service'] + [p.buffer(2.6) for _, p in cross])
edge_line = kerbed.simplify(.12).boundary.difference(drives).difference(unary_union([LineString(np.array(b['p']).reshape(-1, 3)[:, :2]).buffer(b['half'] + 2) for b in bridges]))
share(edge_line, lambda q, g: g.length > 2 and q['kerb'].append(flat(g.coords, 2)))
def nearest_edge(p, among=lambda k: True):
    best = min(((lines[i].distance(p), i) for i, k in enumerate(edges) if among(k)), default=(99, 0)); i = best[1]
    l = lines[i]; s = l.project(p); u, v = l.interpolate(max(0, s - 1)), l.interpolate(min(l.length, s + 1))
    return best[0], i, l.interpolate(s), math.atan2(v.x - u.x, v.y - u.y)
def prop(kind, p, *more):
    sq = square_of(p.x, p.y)
    if sq in tile: tile[sq]['prop'].append([kind, round(p.x, 1), round(p.y, 1), *more])
for e, p in cross:
    if finished.contains(p):
        d, i, q, ang = nearest_edge(p, lambda k: CLS[k[3]] != 'service')
        if d < 1 and edges[i][3] < CLS.index('residential'): prop('zebra', q, round(ang, 2), edges[i][2])
for e in E:
    t = T(e)
    if e['type'] != 'node': continue
    p = Point(m(e['lat'], e['lon']))
    if not finished.contains(p): continue
    if t.get('highway') == 'traffic_signals' or t.get('crossing') == 'traffic_signals':
        d, i, q, ang = nearest_edge(p, lambda k: CLS[k[3]] != 'service'); prop('light', q, round(ang, 2), edges[i][2])
    elif t.get('highway') == 'bus_stop':
        d, i, q, ang = nearest_edge(p, lambda k: CLS[k[3]] != 'service'); prop('bus', p, round(math.atan2(q.x - p.x, q.y - p.y), 2))
    elif t.get('amenity') == 'bench': prop('bench', p, round(num(t.get('direction')) or 0))
    elif t.get('amenity') == 'fountain': prop('fountain', p)
FENCE = dict(fence=0, wall=1, retaining_wall=1, hedge=2, city_wall=1)
free = unary_union([tarmac.buffer(1.2), water])
for e in E:
    t = T(e)
    if e['type'] == 'way' and t.get('barrier') in FENCE and len(e['geometry']) > 1:
        L = LineString(geom(e)).simplify(.3).difference(free)
        share(L, lambda q, g: g.geom_type == 'LineString' and g.length > 1.5 and q['fence'].append([FENCE[t['barrier']], num(t.get('height')) or (1.1 if t['barrier'] == 'hedge' else 1.6), flat(g.coords)]))

# --- trees: tops of the canopy height map, but not on a roof, a street, a track or water; and the single ones of OSM
C = raster(f'https://dataforgood-fb-data.s3.amazonaws.com/forests/v1/alsgedi_global_v6_float/chm/{quadkey(LAT, LON)}.tif', X0, X1, Z0, Z1)
S = nd.gaussian_filter(C, 1.2); ty, tx = np.nonzero((S == nd.maximum_filter(S, size=7)) & (S > 3.2))
TX = (tx + .5) * (X1 - X0) / C.shape[1] + X0; TZ = (ty + .5) * (Z1 - Z0) / C.shape[0] + Z0
rails = unary_union([LineString(np.array(k[2]).reshape(-1, 3)[:, :2]).buffer(2.4) for k in tracks])
paved = unary_union([LineString(geom(e)).buffer(1.3) for e in E if e['type'] == 'way' and T(e).get('highway') in PW and len(e['geometry']) > 1])
no = unary_union([*solid, tarmac.buffer(.8), rails, water, paved]); shapely.prepare(no); free = ~contains_xy(no, TX, TZ)
trees = [(x, z, h, 0) for x, z, h in np.stack([TX, TZ, S[ty, tx]], 1)[free]]; have = cKDTree([v[:2] for v in trees])
for e in E:
    if T(e).get('natural') == 'tree':
        x, z = m(e['lat'], e['lon'])
        if finished.contains(Point(x, z)) and not contains_xy(no, x, z) and have.query((x, z))[0] > 3: trees.append((x, z, num(T(e).get('height')) or 7, 1))
        shapely.prepare(no)
for x, z, h, _ in trees:
    if (sq := square_of(x, z)) in tile: tile[sq]['t'] += [round(float(x), 1), round(float(z), 1), round(float(h), 1)]

# --- out -----------------------------------------------------------------------------------------------------------
def write(name, call, v):
    f = os.path.join(OUT, name + '.js'); s = f'CITY.{call}(' + json.dumps(v, separators=(',', ':'), ensure_ascii=False) + ')\n'
    open(f, 'w').write(s); return len(s.encode())
for f in os.listdir(OUT): os.remove(os.path.join(OUT, f))
q = np.array(Polygon(geom(next(e for e in E if e['type'] == 'way' and e['id'] == Z['raft']))).minimum_rotated_rectangle.exterior.coords)[:4]   # the floating fountain
s = [q[1] - q[0], q[2] - q[1]]; s.sort(key=lambda v: -np.hypot(*v)); raft = [round(float(v), 2) for v in (*q.mean(0), math.atan2(-s[0][1], s[0][0]), np.hypot(*s[0]), np.hypot(*s[1]))]
K = 5; coarse = Y[::K, ::K]; size = 0; n = TILE // G + 1
clip = lambda g: [[flat(p.exterior.coords[:-1]), [flat(h.coords[:-1]) for h in p.interiors if Polygon(h).area > 30]] for p in parts(g) if p.geom_type == 'Polygon']
size += write('base', 'base', dict(
    origin=[LAT, LON], tile=TILE, squares=[f'{i}_{j}' for i, j in SQ], box=[X0, X1, Z0, Z1], rim=[FX0, FX1, FZ0, FZ1],
    ground=dict(step=G * K, w=coarse.shape[1], h=coarse.shape[0], y=b64(np.round(coarse * 50))),
    river=clip(river.simplify(.6)), ponds=[[*clip(p.simplify(.5))[0], round(float(Y[contains_xy(p, MX, MZ)].min()) + .5, 2) if contains_xy(p, MX, MZ).any() else round(float(at(p.centroid.x, p.centroid.y)[0]), 2)] for p in WATERS if p is not river],
    names=names, cls=CLS, nodes=len(node_no), edges=edges, bridges=bridges, tracks=tracks, stops=stops, marks=marks, raft=raft))
size += write('far', 'far', b64(np.clip(far, -32768, 32767)))
for (i, j), v in tile.items():
    c, r = (i * TILE - FX0) // G, (j * TILE - FZ0) // G
    v['y'] = b64(np.round(Y[r:r + n, c:c + n] * 50)); size += write(f'{i}_{j}', 'square', [f'{i}_{j}', v])
print(f'{sum(len(v["b"]) for v in tile.values())} buildings here and {len(B)} with the rim, heights from {dict(source)}; {len(edges)} street pieces, '
      f'{len(tracks)} tracks, {len(stops)} stops, {len(trees)} trees; river at {LEVEL:.0f} m, ground {Y.min():.0f} to {Y.max():.0f} m; landmarks {list(marks)}; {size / 1e6:.1f} MB')
