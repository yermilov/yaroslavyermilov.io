#!/usr/bin/env python3
"""Open map data -> tiles/base.js, tiles/far.js and one tiles/X_Z.js for every finished square, each a deflated JSON.

  python3 -m venv py && py/bin/pip install numpy scipy shapely rasterio
  py/bin/python bake.py --cache CACHE_DIR

What is baked is set by zone.json. To make the city bigger, widen `columns` or `rows` there and run this again.
Metres; x east, z south, y up from the level of the river; the origin is zone.json's. Sources and licences: README.md."""
import argparse, base64, collections, heapq, itertools, json, math, os, re, sys, time, urllib.parse, urllib.request, zlib
import numpy as np
import rasterio, shapely
from rasterio.warp import transform_bounds
from rasterio.windows import from_bounds
from scipy import ndimage as nd, sparse
from scipy.sparse.linalg import spsolve
from scipy.spatial import cKDTree
from shapely import contains_xy
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box as Box
from shapely.ops import nearest_points, polygonize, unary_union

os.environ.update(AWS_NO_SIGN_REQUEST='YES', GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR')
HERE = os.path.dirname(os.path.abspath(__file__))
A = argparse.ArgumentParser(); A.add_argument('--cache', default=os.path.join(HERE, 'cache')); CACHE = A.parse_args().cache
Z = json.load(open(os.path.join(HERE, 'zone.json')))
LAT, LON = Z['origin']; KX, KY = 111320 * math.cos(math.radians(LAT)), 111320
TILE = Z['tile']; COLS, ROWS = Z['columns'], Z['rows']; PAD = Z['margin']
X0, X1, Z0, Z1 = COLS[0] * TILE, (COLS[1] + 1) * TILE, ROWS[0] * TILE, (ROWS[1] + 1) * TILE   # finished squares
FX0, FX1, FZ0, FZ1 = X0 - PAD, X1 + PAD, Z0 - PAD, Z1 + PAD                                    # with the unfinished rim
UA = {'User-Agent': 'city-bake/1.0'}
os.makedirs(CACHE, exist_ok=True); OUT = os.path.join(HERE, '../apps/web/public/lab/vinnytsia/tiles'); os.makedirs(OUT, exist_ok=True)
CACHE_KEY = f'{LAT}_{LON}_{FX0}_{FX1}_{FZ0}_{FZ1}'


def cached(name, make):
    f = os.path.join(CACHE, f'{CACHE_KEY}_{name}.json')
    if not os.path.exists(f):
        t = time.time(); v = make(); json.dump(v, open(f, 'w')); print(f'{name}: {time.time() - t:.0f} s')
    return json.load(open(f))


# --- sources -------------------------------------------------------------------------------------------------------

def ask(q):
    for host in ('overpass-api.de', 'overpass.private.coffee', 'overpass-api.de'):    # 429, 502 and 504 are normal here
        try:
            r = urllib.request.Request(f'https://{host}/api/interpreter', urllib.parse.urlencode({'data': q}).encode(), UA)
            v = json.load(urllib.request.urlopen(r, timeout=200))
            if v.get('elements') and 'error' not in v.get('remark', ''): return v['elements']
            print(host, v.get('remark', 'empty answer'))
        except (OSError, ValueError) as e: print(host, e)
        time.sleep(15)
    sys.exit('OpenStreetMap did not answer; run again later')


# What a passer-by may be going to. Nothing military, medical or of the state is asked for, on purpose.
AMENITY = dict(cafe='cafe', restaurant='cafe', fast_food='cafe', bar='cafe', pub='cafe', ice_cream='cafe', pharmacy='pharmacy', bank='bank', post_office='post', school='study',
               university='study', college='study', library='culture', theatre='culture', cinema='culture', arts_centre='culture', marketplace='market', place_of_worship='church', fuel='fuel')
SHOP = dict(supermarket='food', convenience='food', bakery='food', butcher='food', greengrocer='food', confectionery='food', deli='food', alcohol='food', kiosk='food', mall='market', department_store='market',
            hairdresser='care', beauty='care', car_repair='car', car='car', car_parts='car', tyres='car')
PRIVATE = re.compile(r'(?i)\b(фоп|пп|тов|військ|штаб|тцк|поліц|суд|прокурат|сбу|дснс|лікарн|шпитал)\b|військов|поліці|лікарня')
# A stop often carries the name of what stands behind it. Where that is a hospital, a plant, a grid or an office of the state, the game says the street instead.
GUARDED = re.compile(r'(?i)військ|оборон|лікарн|шпитал|госпітал|клінічн|податков|поліц|прокурат|штаб|електромереж|\b(мем|впз|тец|сбу|тцк|дснс|мвс|рвк|тп)\b|підстанц|водоканал|завод|казарм|обленерго|адміністрац')
def overpass():
    d = 100; b = f'{LAT - (FZ1 + d) / KY},{LON + (FX0 - d) / KX},{LAT - (FZ0 - d) / KY},{LON + (FX1 + d) / KX}'
    q = f'''[out:json][timeout:175];(way["building"]({b});relation["building"]({b});way["highway"]({b});way["railway"]({b});
way["natural"]({b});relation["natural"]({b});way["leisure"]({b});relation["leisure"]({b});way["landuse"]({b});relation["landuse"]({b});
way["man_made"]({b});way["amenity"~"parking|fountain"]({b});way["place"="square"]({b});relation["place"="square"]({b});way["barrier"]({b});
node["highway"~"crossing|traffic_signals|bus_stop"]({b});node["railway"]({b});node["natural"="tree"]({b});node["amenity"~"bench|fountain|waste_basket"]({b});
nwr["shop"]["name"]({b});nwr["amenity"~"^({'|'.join(AMENITY)})$"]["name"]({b});nwr["leisure"~"^(fitness_centre|sports_centre|stadium|park)$"]["name"]({b});nwr["tourism"~"^(museum|hotel)$"]["name"]({b});
node["advertising"]({b});node["place"~"^(suburb|neighbourhood|quarter|square)$"]["name"]({b}););out body geom;'''
    return ask(q)


def routes():
    return ask(f'[out:json][timeout:90];relation["route"="tram"]({LAT - FZ1 / KY},{LON + FX0 / KX},{LAT - FZ0 / KY},{LON + FX1 / KX});out body;')


def city_lines():
    """Buses and trolleybuses, one relation for each way, and the stops they name."""
    return ask(f'[out:json][timeout:90];relation["route"~"^(bus|trolleybus)$"]["ref"]({LAT - FZ1 / KY},{LON + FX0 / KX},{LAT - FZ0 / KY},{LON + FX1 / KX})->.r;.r out body;node(r.r);out body;')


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
    f = os.path.join(CACHE, f'{CACHE_KEY}_{url.rsplit("/", 1)[-1]}.npy')
    if os.path.exists(f): return np.load(f)
    b = (LON + x0 / KX, LAT - z1 / KY, LON + x1 / KX, LAT - z0 / KY)
    with rasterio.open('/vsicurl/' + url) as r:
        w = from_bounds(*transform_bounds('EPSG:4326', r.crs, *b), r.transform)
        if w.col_off < 0 or w.row_off < 0 or w.col_off + w.width > r.width or w.row_off + w.height > r.height:
            sys.exit(f'the zone crosses the edge of {url.rsplit("/", 1)[-1]}')
        d = r.read(1, window=w).astype('f4'); np.save(f, d); return d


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


T0 = time.time(); step = lambda what: print(f'{time.time() - T0:4.0f} s  {what}', flush=True)
def art():
    ids = ','.join([*Z['monuments'], *Z['murals']])
    return ask(f"[out:json][timeout:90];(node(id:{ids});way(id:{ids}););out body geom;")
E = cached('osm', overpass); H = cached('heights', atlas); ART = cached('art', art)
square_of = lambda x, z: (math.floor(x / TILE), math.floor(z / TILE))
SQ = [(i, j) for i in range(COLS[0], COLS[1] + 1) for j in range(ROWS[0], ROWS[1] + 1)]
tile = {k: dict(b=[], t=[], path=[], area=[], kerb=[], fence=[], prop=[]) for k in SQ}

step('sources')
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
def pool(p):
    """The part of the grid around a piece of water, and which of its points are wet. Only that part: a hundred ponds against millions of points each took minutes."""
    x0, z0, x1, z1 = p.bounds; w = np.s_[max(0, int((z0 - FZ0) // G)):max(0, int((z1 - FZ0) // G) + 2), max(0, int((x0 - FX0) // G)):max(0, int((x1 - FX0) // G) + 2)]; shapely.prepare(p); return w, contains_xy(p, MX[w], MZ[w])
wet = np.zeros(Y.shape, bool); w, q = pool(river); wet[w] = q; LEVEL = float(np.percentile(Y[wet], 25)); Y -= LEVEL
bank = nd.distance_transform_edt(~wet) * G; deep = nd.distance_transform_edt(wet) * G
Y = np.where(wet, -np.minimum(.4 + deep * .16, 3.2), np.maximum(Y, np.minimum(.35 + bank * .11, 3.4)))
for p in WATERS:                                                                     # ponds lie where the ground lies
    w, q = pool(p)
    if p is not river and q.any(): Y[w][q] = Y[w][q].min() - .5

step('ground')
# --- streets as one graph ------------------------------------------------------------------------------------------
WIDE = dict(motorway=13, trunk=13, primary=13, secondary=8.5, tertiary=7.4, unclassified=6, residential=5.6, living_street=4.8, service=3.6)
CLS = list(WIDE); names = [['', '']]; nidx = {'': 0}
def name(t):
    n = t.get('name', '')
    if n not in nidx: nidx[n] = len(names); names.append([n, t.get('name:en') or latin(n)])
    return nidx[n]
def width(t, c):
    l = num(t.get('lanes')); one = t.get('oneway') == 'yes'
    if through(t): return min(max(num(t.get('width')) or 3.6, 3.2), 4.4)
    if w := num(t.get('width')): return max(w, 3)
    if l and c != 'service': return max(l, 1) * 3.3 + (1.2 if l < 2 or not one else .4)
    return (4.6 if c in ('residential', 'living_street', 'unclassified') else 7) if one and c != 'service' else WIDE[c]
PW = dict(footway=2, path=1.5, steps=2.6, cycleway=2.2, track=2.8, pedestrian=6)
through = lambda t: t.get('tunnel') == 'building_passage' and t.get('access') not in ('private', 'no')      # an archway under a house, not a tunnel in the ground
ways = []; seen = collections.Counter()
for e in sorted(E, key=lambda e: through(T(e))):                                     # archways last: the other streets keep their numbers
    t = T(e); c = t.get('highway', '').replace('_link', '')
    if e['type'] == 'way' and c in WIDE and t.get('area') != 'yes' and (not t.get('tunnel') or through(t)) and len(e['nodes']) > 1:
        ways.append((e, c)); seen.update(e['nodes']); seen.update([e['nodes'][0], e['nodes'][-1]])
pos = {}                                                                             # OSM node -> metres
for e, _ in ways:
    for n, g in zip(e['nodes'], e['geometry']): pos[n] = m(g['lat'], g['lon'])
trams = [e for e in E if e['type'] == 'way' and T(e).get('railway') == 'tram']
# the railway: main lines and the tracks of the station, no branches into plants
RAIL = Z['trains']; HELD = {i for l in RAIL['lines'].values() for i in l}
rail = [e for e in E if e['type'] == 'way' and T(e).get('railway') == 'rail' and len(e['geometry']) > 1 and (e['id'] in HELD or T(e).get('service') in (None, 'siding', 'yard', 'crossover') and T(e).get('usage') not in ('industrial', 'military'))
        and LineString(geom(e)).intersects(whole)]
for e in [*trams, *rail]:
    for n, g in zip(e['nodes'], e['geometry']): pos[n] = m(g['lat'], g['lon'])

# Heights along the streets: every street is smoothed as a line, and streets that meet share the point where they meet.
pt = []; px = []; rows, cols, vals, rhs = [], [], [], []; nid = {}; chains = []; row = 0
def point(x, z): px.append((x, z)); return len(px) - 1
for e, c in [*ways, *((e, 'tram') for e in trams), *((e, 'rail') for e in rail)]:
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
chain_of = {e['id']: ids for e, _, ids in chains}
for e, c, ids in chains:
    if c == 'rail': weight[ids] = np.minimum(weight[ids], .04)                       # a train climbs far more gently than a street: the line crosses a valley on a bank and a hill in a cutting
def meets(a, b):
    """The two points, one of each way, where one passes over the other."""
    a, b = [i for w in a for i in chain_of[w]], [i for w in b for i in chain_of[w]]; d, k = cKDTree(px[b]).query(px[a]); return a[int(d.argmin())], b[int(k[d.argmin()])]
apart, still = [], []                                                                           # (upper point, lower point, metres between them)
for i, q in RAIL['over'].items():                                                    # a street over the tracks
    ids = chain_of[int(i)]; on_bridge[ids[1:-1]] = True; weight[ids] = 1e-6
    for w in q['tracks']: a, b = meets([int(i)], [w]); apart += [(a, b, q['clear']), (ids[0], b, q['clear'] - .4), (ids[-1], b, q['clear'] - .4)]; still.append(a)
for q in RAIL['under']:                                                              # a street under them
    for w in q['ways']: ids = chain_of[w]; on_bridge[ids[1:-1]] = True; a, b = meets([w], q['streets']); apart.append((a, b, q['clear'])); still.append(b)
def eq(terms, r, w):
    global row
    for i, v in terms: rows.append(row); cols.append(i); vals.append(v * w)
    rhs.append(r * w); row += 1
for i in range(len(px)): eq([(i, 1)], want[i], math.sqrt(weight[i]))
for e, c, ids in chains:
    for i, j, k in zip(ids, ids[1:], ids[2:]):
        d1, d2 = np.hypot(*(px[j] - px[i])) + .5, np.hypot(*(px[k] - px[j])) + .5
        eq([(i, 8 / d1), (j, -8 / d1 - 8 / d2), (k, 8 / d2)], 0, 1200 if c == 'rail' else 14)
ends = collections.defaultdict(list)                                                 # a line goes on without a kink from one way of the map into the next
for n, (e, c, ids) in enumerate(chains):
    if c == 'rail':
        for k, i in enumerate(ids): ends[i] += [(n, j) for j in ids[max(0, k - 1):k + 2] if j != i]
for i, l in ends.items():
    for (n, j), (m_, k) in itertools.combinations(l, 2):
        d1, d2 = np.hypot(*(px[j] - px[i])) + .5, np.hypot(*(px[k] - px[i])) + .5
        if n != m_ and (px[j] - px[i]) @ (px[k] - px[i]) < -.9 * (d1 - .5) * (d2 - .5): eq([(i, -8 / d1 - 8 / d2), (j, 8 / d1), (k, 8 / d2)], 0, 1200)
on_rails = np.unique([i for e, c, ids in chains if c == 'rail' for i in ids]); of_rail = collections.defaultdict(set)
for n, (e, c, ids) in enumerate(chains):
    if c == 'rail':
        for i in ids: of_rail[i].add(n)
for a, b in cKDTree(px[on_rails]).query_pairs(7):                                    # tracks side by side lie level
    a, b = on_rails[a], on_rails[b]
    if not of_rail[a] & of_rail[b]: eq([(a, 1), (b, -1)], 0, 12)
for a, b, clear in apart: eq([(a, 1), (b, -1)], clear, 60)
for i in still: eq([(i, 1)], want[i], 30)                                            # where they cross it is the street that lies as the map says, and the line that gives way
M = sparse.csr_matrix((vals, (rows, cols)), (row, len(px))); py = spsolve((M.T @ M).tocsc(), M.T @ np.array(rhs))

step('street heights')
# The ground goes to meet the street, so a street is level from kerb to kerb.
dense = []; half = []; slope = []; small = [LineString(geom(e)).buffer(9) for e in rail if T(e).get('bridge') and not any(e['id'] in q['ways'] for q in RAIL['under'])]; lost = contains_xy(unary_union(small), *px.T)   # a cart track under a small bridge of the railway: the bank goes on
for e, c, ids in chains:
    w = 1.3 if c == 'tram' else 1.9 if c == 'rail' else width(T(e), c) / 2
    for i, j in zip(ids, ids[1:]):
        if on_bridge[i] or on_bridge[j] or (c != 'rail' and (lost[i] or lost[j])) or (T(e).get('bridge') and weight[i] > 9 and weight[j] > 9): continue
        s = max(1, int(np.hypot(*(px[j] - px[i])) / 2))
        for k in range(s + 1): dense.append((*(px[i] + (px[j] - px[i]) * k / s), py[i] + (py[j] - py[i]) * k / s)); half.append(w); slope.append(c == 'rail')
dense = np.array(dense); half = np.array(half); slope = np.array(slope); tree = cKDTree(dense[:, :2])
D, I = tree.query(np.stack([MX.ravel(), MZ.ravel()], 1), k=6, distance_upper_bound=26)
I = np.minimum(I, len(half) - 1); gap = np.where(np.isfinite(D), D - half[I], 99); best = gap.argmin(1)[:, None]
gap = np.take_along_axis(gap, best, 1)[:, 0].reshape(Y.shape); I = np.take_along_axis(I, best, 1)[:, 0]; road_y = dense[I, 2].reshape(Y.shape); foot = np.where(slope[I].reshape(Y.shape), np.clip(np.abs(road_y - Y) * 1.7, 11, 21), 11)   # the higher the bank, the wider its foot
t = np.clip((gap - 3.4) / foot, 0, 1); t = t * t * (3 - 2 * t); keep = wet & (gap > 0)
Y = np.where(keep, Y, road_y * (1 - t) + Y * t)
Y = np.where(gap < 3, Y, nd.gaussian_filter(Y, .7))
# A deck is wider than the street that leads onto it: at both its ends the ground is level over the whole width, so that nobody steps up onto its pavement or falls off its corner.
for e, c, ids in chains:
    if not (q := {**Z['bridges'], **RAIL['over']}.get(str(e['id']))): continue
    for i, j in ((ids[0], ids[1]), (ids[-1], ids[-2])):
        u = (px[i] - px[j]) / np.hypot(*(px[i] - px[j])); s = (MX - px[i][0]) * u[0] + (MZ - px[i][1]) * u[1]; o = np.abs((MX - px[i][0]) * u[1] - (MZ - px[i][1]) * u[0]); near = (s > -4) & (s < 14) & (o < q['half'] + 12)
        y = np.where(s[near] <= 0, py[i], dense[tree.query(px[i] + u * np.maximum(s[near], 0)[:, None])[1], 2]); fade = lambda v: (lambda k: k * k * (3 - 2 * k))(np.clip(v, 0, 1))
        k = fade((q['half'] + 12 - o[near]) / 8) * fade((14 - s[near]) / 9) * np.clip((gap[near] - 2) / 2, 0, 1) * ~wet[near]; Y[near] = Y[near] * (1 - k) + y * k      # another street beside it stays as it is

step('ground meets streets')
edges = []; node_no = {}; of_way = collections.defaultdict(list)
def node(n):
    if n not in node_no: node_no[n] = len(node_no)
    return node_no[n]
bridges = []
def thin(q, tol=.05):
    """Leave out points that a straight line in space already passes within `tol` metres."""
    p = np.array([(*px[i], py[i]) for i in q]); keep = {0, len(q) - 1}; todo = [(0, len(q) - 1)]
    while todo:
        u, v = todo.pop()
        if v - u < 2: continue
        d = p[v] - p[u]; k = np.clip((p[u + 1:v] - p[u]) @ d / max(d @ d, 1e-9), 0, 1)[:, None]; off = np.linalg.norm(p[u + 1:v] - p[u] - k * d, axis=1); w = int(off.argmax())
        if off[w] > tol: w += u + 1; keep.add(w); todo += [(u, w), (w, v)]
    return [q[i] for i in sorted(keep)]
def line_of(q):
    """Centimetres: the first point, then steps."""
    p = np.round(np.array([(*px[i], py[i]) for i in thin(q)]) * 100).astype(int); return np.concatenate([p[:1], np.diff(p, axis=0)]).ravel().tolist()
for e, c, ids in chains:
    t = T(e)
    if c in ('tram', 'rail'): continue
    back = t.get('oneway') == '-1'; one = 1 if t.get('oneway') in ('yes', '-1') or t.get('junction') == 'roundabout' else 0
    br = bool(on_bridge[ids].any() or (t.get('bridge') and len(ids) == 2)); w = width(t, c)
    if br:
        line = LineString(px[ids])
        if whole.intersects(line): bridges.append(dict(half={**Z['bridges'], **RAIL['over']}.get(str(e['id']), {}).get('half', w / 2 + 1.2), w=round(w, 1), p=[round(float(v), 2) for i in ids for v in (*px[i], py[i])], big=int(str(e['id']) in Z['bridges'] or str(e['id']) in RAIL['over'])))
    start = 0; nodes_at = [nid[n] for n in e['nodes']]; stop = {nid[n]: n for n in e['nodes'] if seen[n] > 1}
    for k in range(1, len(ids)):
        if ids[k] in stop:
            q = ids[start:k + 1]
            if len(q) > 1 and any(FX0 < px[i][0] < FX1 and FZ0 < px[i][1] < FZ1 for i in q):
                A1, B1 = stop[q[0]], stop[q[-1]]
                if back: q = q[::-1]; A1, B1 = B1, A1
                of_way[e['id']].append(len(edges)); edges.append([node(A1), node(B1), round(w, 1), CLS.index(c), one, name(t), int(br) + 2 * int(t.get('trolley_wire') == 'yes') + 4 * int(t.get('surface') in ('ground', 'dirt', 'unpaved', 'gravel', 'earth', 'grass', 'compacted')), int(num(t.get('lanes')) or 0), line_of(q)])
            start = k
# tram: chains joined where they meet, only what lies inside the finished squares and a little beyond
tracks = [[nid[e['nodes'][0]], nid[e['nodes'][-1]], [round(float(v), 2) for i in ids for v in (*px[i], py[i])]] for e, c, ids in chains if c == 'tram'
          and LineString(px[ids]).intersects(finished.buffer(60))]
for q in RAIL['under']:                                                              # the tracks on their own bridge: one deck for all of them, its middle between the outer two
    a, b = (np.array([(*px[i], py[i]) for i in chain_of[w]]) for w in (q['ways'][0], q['ways'][-1])); b = b if np.hypot(*(a[0] - b[0])[:2]) < np.hypot(*(a[0] - b[-1])[:2]) else b[::-1]
    a, b = (np.concatenate([[v[0] + (v[0] - v[1]) / np.hypot(*(v[0] - v[1])[:2]) * 9], v[1:-1], [v[-1] + (v[-1] - v[-2]) / np.hypot(*(v[-1] - v[-2])[:2]) * 9]]) for v in (a, b))   # and a little on to the bank
    k = np.linspace(0, 1, 9); at_ = lambda v: np.stack([np.interp(k, np.linspace(0, 1, len(v)), v[:, d]) for d in range(3)], 1); bridges.append(dict(half=q['half'], w=q['half'] * 2, p=np.round((at_(a) + at_(b)) / 2, 2).ravel().tolist(), big=1, rail=1))
railway = [g for e in rail for g in parts(LineString(geom(e)).intersection(finished)) if g.geom_type == 'LineString' and g.length > 12]
# the map draws the edges of platforms up to a metre off: here every edge along a track lies 1.8 m from its middle, so that a carriage passes and one can step in
beds = unary_union([LineString(geom(e)) for e in rail]); platforms = [p for i in RAIL['platforms'] for o in [poly(next(e for e in E if e['type'] == 'way' and e['id'] == i))] for p in parts(o.union(o.buffer(1.4, join_style=2).intersection(beds.buffer(3.3))).difference(beds.buffer(1.8))) if p.area > 60]
# the lines that trains run on, each as one path in the order of its ways, with the heights of the rails
held_up = unary_union([LineString(np.array(b['p']).reshape(-1, 3)[:, :2]).buffer(9) for b in bridges if b.get('rail')])
def path_of(ids):
    q = [next(e for e in rail if e['id'] == i) for i in ids]; out = []; n = None
    for a, b in zip(q, [*q[1:], None]):
        g = a['nodes']; to = next(k for k in g if k in b['nodes']) if b else g[-1] if n is None or n == g[0] else g[0]
        n = n if n is not None else g[0] if g.index(to) else g[-1]; ids_ = chain_of[a['id']]; u, v = (ids_.index(nid[k]) for k in (n, to)); part = ids_[u:v + 1] if u <= v else ids_[v:u + 1][::-1]; out += part[1:] if out else part; n = to
    keep = [i for i in out if FX0 < px[i][0] < FX1 and FZ0 < px[i][1] < FZ1]; v = [px[j] - px[i] for i, j in zip(keep, keep[1:])]; turn = max(abs(math.remainder(math.atan2(*q[::-1]) - math.atan2(*p[::-1]), math.tau)) for p, q in zip(v, v[1:]) if np.hypot(*p) > .5 and np.hypot(*q) > .5)
    up = contains_xy(held_up, *px[keep].T); low = np.where(up, py[keep], at(*px[keep].T)); py[keep] = np.where(up, low, nd.gaussian_filter1d(low, 2))   # as the ground came out
    worst = max(range(len(keep) - 5), key=lambda i: abs(py[keep[i + 5]] - py[keep[i]]) / np.hypot(*(px[keep[i + 5]] - px[keep[i]]))); print('line', f'{sum(np.hypot(*k) for k in v):.0f} m, sharpest bend {math.degrees(turn):.0f}°, steepest {max(abs(py[j] - py[i]) / np.hypot(*(px[j] - px[i])) for i, j in zip(keep, keep[5:])) * 1000:.0f} ‰ at', px[keep[worst]].round()); return [round(float(v), 2) for i in thin(keep, .02) for v in (*px[i], py[i])]
train_lines = {k: path_of(v) for k, v in RAIL['lines'].items()}
for a, b, clear in apart: print('apart', f'{py[a] - py[b]:.1f} m of {clear}, rails or street above at {py[a]:.1f}')
main = [k for k in bridges if k['big'] and not k.get('rail')]
def deck(x, z):
    for b in main:
        p = np.array(b['p']).reshape(-1, 3); l = LineString(p[:, :2]); s = l.project(Point(x, z))
        if l.distance(Point(x, z)) < b['half'] + 1 and 0 < s < l.length:
            run = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(p[:, :2], axis=0).T))]); return float(np.interp(s, run, p[:, 2]))
def lay(q):
    for i in range(0, len(q), 3):
        d = deck(q[i], q[i + 1]); q[i + 2] = round(d if d is not None else float(at(q[i], q[i + 1])[0]), 2)
    return q
for k in tracks: lay(k[2])
# the city's own tram routes, each one way: the pieces of track in their order, cut where the finished squares end
ways_of = {e['id']: (e['nodes'][0], e['nodes'][-1], ids) for e, c, ids in chains if c == 'tram'}; routes_ = []
for r in cached('trams', routes):
    w = [ways_of.get(k['ref']) for k in r['members'] if k['type'] == 'way' and not k.get('role')]; runs = [[]]; end = None
    for i, k in enumerate(w):
        if not k: runs.append([]); end = None; continue
        a1, b1, ids = k
        if end is None and i + 1 < len(w) and w[i + 1]: flip = a1 in w[i + 1][:2] and b1 not in w[i + 1][:2]
        else: flip = end is not None and b1 == end
        if end is not None and end not in (a1, b1): runs.append([])
        ids = ids[::-1] if flip else ids; end = a1 if flip else b1; runs[-1] += ids[1:] if runs[-1] else ids
    best = []
    for q in runs:
        cur = []
        for i in q + [None]:
            if i is not None and X0 - 60 < px[i][0] < X1 + 60 and Z0 - 60 < px[i][1] < Z1 + 60: cur.append(i)
            else: best = max(best, cur, key=len); cur = []
    if len(best) > 40: routes_.append([T(r).get('ref', ''), '', '', lay([round(float(v), 2) for i in best for v in (*px[i], py[i])])])
for r in routes_: print('tram', r[0], f'{LineString(np.array(r[3]).reshape(-1, 3)[:, :2]).length:.0f} m', [round(v) for v in (*r[3][:2], *r[3][-3:-1])])
SHORT = (('вулиця ', 'Вул. '), ('проспект ', 'Просп. '), ('площа ', 'Пл. ')); street_no = [i for i, k in enumerate(edges) if k[5] and 'пров' not in names[k[5]][0].lower() and not GUARDED.search(names[k[5]][0])]; street_ln = [LineString(np.cumsum(np.array(edges[i][8]).reshape(-1, 3), axis=0)[:, :2] / 100) for i in street_no]; street_at = shapely.STRtree(street_ln); called = []
def stop_name(n, p):
    """The name on the sign: as people wrote it, or the nearest street that no other stop close by is called after."""
    if n and not GUARDED.search(n): return n
    same = next((c for q, was, c in called if was == n and q.distance(p) < 260), None)          # the other side of the street, or another line
    if same is not None: return same
    near = {}
    for i in street_at.query(p.buffer(700)):
        u = names[edges[street_no[i]][5]][0]; near[u] = min(near.get(u, 1e9), street_ln[i].distance(p))
    near = [next((b + u[len(a_):] for a_, b in SHORT if u.startswith(a_)), 'Вул. ' + u[:-7] if u.endswith(' вулиця') else u) for u in sorted(near, key=near.get)]; taken = {c for q, _, c in called if q.distance(p) < 900} | signs
    called.append((p, n, next((u for u in near if u not in taken), near[0] if near else ''))); return called[-1][2]
signs = {T(e).get('name') for e in E if T(e).get('railway') == 'tram_stop' or T(e).get('highway') == 'bus_stop'}
stops = [[round(v, 1) for v in m(e['lat'], e['lon'])] + [n, latin(n)] for e in E if T(e).get('railway') == 'tram_stop' and finished.contains(Point(m(e['lat'], e['lon'])))
         for n in [stop_name(T(e).get('name', ''), Point(m(e['lat'], e['lon'])))]]

rail_lines = unary_union([LineString(np.array(k[2]).reshape(-1, 3)[:, :2]) for k in tracks])
for k in edges:
    p = np.cumsum(np.array(k[8]).reshape(-1, 3), axis=0)[:, :2] / 100; mid = LineString(p).interpolate(.5, normalized=True)
    if CLS[k[3]] in ('secondary', 'tertiary') and not k[4] and rail_lines.distance(mid) < 3: k[2] = max(k[2], 11.5)
lines = {i: LineString(np.cumsum(np.array(k[8]).reshape(-1, 3), axis=0)[:, :2] / 100) for i, k in enumerate(edges)}
tarmac = unary_union([lines[i].buffer(k[2] / 2) for i, k in enumerate(edges) if not k[6] & 1])
kerbed = unary_union([lines[i].buffer(k[2] / 2) for i, k in enumerate(edges) if not k[6] & 1 and CLS[k[3]] != 'service'])
busy = unary_union([lines[i] for i, k in enumerate(edges) if CLS[k[3]] in ('primary', 'secondary', 'tertiary')])
walkers = unary_union([LineString(geom(e)) for e in E if e['type'] == 'way' and T(e).get('highway') == 'pedestrian' and len(e['geometry']) > 1 and T(e).get('area') != 'yes'] +
                      [p.boundary for e in E if T(e).get('place') == 'square' for p in [poly(e)] if p])

step('tracks and lines')
# --- buses and trolleybuses: from stop to stop along the streets of the relation; other streets only where it has a gap --------------------------------
halts = {}; bus_lines = []
# Lines the carrier has moved while OpenStreetMap still has them on the old streets (NEWS.md). Bus 6 goes on from Peremohy Square to the central bus station since 1 December 2026: along the ways and to the stops
# of bus 31А, and back over the service road south of Kyivska, as on the scheme of depo.vn.ua. `turn`: the ways it drives beyond its last stop, from that stop outwards;
# a line is led only from stop to stop, so `turn` stays here also when the map has followed and the rest of the entry can go.
KOTSIUBYNSKOHO = [616559247, 338791563, 272080548, 350877516, 155985484, 821390318, 44682120, 1531882132, 1571951550, 67109440, 152462837, 152462838, 30174961, 840888821]
MOVED = {
    11546859: dict(end='to', name='Центральний автовокзал', off=(2269249355, 2269249350), stops=[(1631141924, 1631141681), (1631141908, 1631141702), (1636285113, 1636285021)], ways=KOTSIUBYNSKOHO,
                   turn=[1530795028, 852157916, 852157915, 1530795029, 37807250]),
    11546860: dict(end='from', name='Центральний автовокзал', off=(), stops=[(1636285147, 1636285009), (1631141904, 1631141694)], ways=KOTSIUBYNSKOHO, turn=[1530795028, 37807250])}
def moved(r):
    """The relation as the carrier drives it now."""
    v = MOVED.get(r['id'])
    if not v: return r
    if T(r).get(v['end']) == v['name'] and v['stops']: print('the map has moved line', T(r)['ref'], 'too: look whether the stops and ways of', r['id'], 'can go out of MOVED; its turn stays')
    if lost := {i for k in v['stops'] for i in k} - set(spots) or {i for i in v['ways'] + v['turn'] if i not in of_way}: sys.exit(f"line {T(r)['ref']} is moved over {lost}, which the map no longer has")
    new = [dict(type='node', ref=i, role=role) for k in v['stops'] for i, role in zip(k, ('stop', 'platform'))]; gone = {*v['off'], *(k['ref'] for k in new)}; old = [k for k in r['members'] if k['ref'] not in gone]
    return {**r, 'tags': {**T(r), v['end']: v['name']}, 'members': (old + new if v['end'] == 'to' else new + old) + [dict(type='way', ref=i, role='') for i in v['ways']], 'turn': v}
def beyond(at, ways_, back=False):
    """The streets of these ways one after another, away from the junction `at`, one street of each, driven outwards or `back` to it, never against a one-way street: [(street, direction), ...]"""
    out = []
    for w in ways_:
        k = next(((i, d) for i in of_way[w] for d in (1, -1) if edges[i][0 if d > 0 else 1] == at and not (edges[i][4] and (d < 0) != back)), None)
        if not k: sys.exit(f"a line of MOVED cannot turn over way {w}: it does not begin where the last one ends, or is one-way against it")
        out.append(k); at = edges[k[0]][1 if k[1] > 0 else 0]
    return out[::-1] if back else out
def city_route(r, spots):
    """[[edge, direction], ...] and the stops on it: [[step, metres along that street, name], ...]"""
    own = {i for k in r['members'] if k['type'] == 'way' for i in of_way.get(k['ref'], [])}; ids = sorted(own); tree = shapely.STRtree([lines[i] for i in ids]) if own else None
    way = {role: [spots[k['ref']] for k in r['members'] if k['type'] == 'node' and k['ref'] in spots and k.get('role', '').startswith(role)] for role in ('platform', 'stop')}; names_of = [(Point(m(e['lat'], e['lon'])), T(e).get('name')) for v in way.values() for e in v if T(e).get('name')]
    best = []
    for role, v in way.items():
        runs = [[]]
        for e in v:
            p = Point(m(e['lat'], e['lon'])); near = sorted((lines[ids[i]].distance(p), ids[i]) for i in tree.query(p.buffer(32))) if tree else []; near = [(d, i) for d, i in near if d < near[0][0] + 4][:3]
            if not near: runs.append([]); continue
            c = []
            for d, i in near:
                l = lines[i]; s = l.project(p); a, b = l.interpolate(max(0, s - 2)), l.interpolate(min(l.length, s + 2)); off = ((p.x - a.x) * -(b.y - a.y) + (p.y - a.y) * (b.x - a.x)) / max(a.distance(b), .1)   # more than nought: on the right
                for dr in (1, -1):
                    if dr < 0 and edges[i][4]: continue
                    c.append((i, dr, s if dr > 0 else l.length - s, d * 3 + (60 if role == 'platform' and off * dr < -1.5 else 0)))
            nm = T(e).get('name') or next((n for q, n in sorted(names_of, key=lambda k: k[0].distance(p)) if q.distance(p) < 45), ''); runs[-1].append((c, stop_name(nm, p)))
        for run in runs:
            if len(run) > len(best): best = run
    if len(best) < 5: return None
    def reach(i, dr, s, goals, far=2600):
        """Shortest ways from a place on a street to the next stops: {goal: (metres, steps)}"""
        out = {}; done = set(); heap = [(lines[i].length - s, 0, i, dr, None)]; n = 0
        for g, (gi, gd, gs, _) in goals.items():
            if (gi, gd) == (i, dr) and gs >= s: out[g] = (gs - s, [])
        while heap and len(out) < len(goals):
            d, _, e, q, back = heapq.heappop(heap)
            if (e, q) in done or d > far: continue
            done.add((e, q)); me = (e, q, back); end = edges[e][1 if q > 0 else 0]
            for f, z in leave[end]:
                turn = 900 if f == e else 0; k = 1 if f in own else 7
                for g, (gi, gd, gs, _) in goals.items():
                    if (gi, gd) == (f, z) and g not in out:
                        p = [(f, z)]; b = me
                        while b[2] is not None: p.append(b[:2]); b = b[2]
                        out[g] = (d + turn + gs * k, p[::-1])
                n += 1; heapq.heappush(heap, (d + turn + lines[f].length * k, n, f, z, me))
        return out
    cost = {k: c[3] for k, c in enumerate(best[0][0])}; trail = {k: [([(c[0], c[1])], 0)] for k, c in enumerate(best[0][0])}
    for a, b in zip(best, best[1:]):
        new, nt = {}, {}
        for k, v in cost.items():
            c = a[0][k]
            for g, (d, p) in reach(c[0], c[1], c[2], dict(enumerate(b[0]))).items():
                t = v + d + b[0][g][3]
                if t < new.get(g, 1e18): new[g] = t; nt[g] = trail[k] + [(p, g)]
        if not new: return None
        cost, trail = new, nt
    end = min(cost, key=cost.get); way = []; at_stop = []
    for (p, g), (c, nm) in zip(trail[end], best): way += p; at_stop.append([len(way) - 1, round(c[g][2], 1), nm])
    if v := r.get('turn'):
        if v['end'] == 'to': way += beyond(edges[way[-1][0]][1 if way[-1][1] > 0 else 0], v['turn'])
        else: far_ = [(i, -d) for i, d in beyond(edges[way[0][0]][0 if way[0][1] > 0 else 1], v['turn'], True)]; way = far_ + way; at_stop = [[k + len(far_), s, nm] for k, s, nm in at_stop]
    ok = [all(X0 + 14 < x < X1 - 14 and Z0 + 14 < z < Z1 - 14 for x, z in lines[i].coords) for i, _ in way]; cuts = [-1] + [k for k, v in enumerate(ok) if not v] + [len(ok)]
    a, b = max(((u + 1, v) for u, v in zip(cuts, cuts[1:])), key=lambda k: k[1] - k[0]); return way[a:b], [[k - a, s, nm] for k, s, nm in at_stop if a <= k < b]
got = cached('buses', city_lines); spots = {e['id']: e for e in got if e['type'] == 'node'}; got = [moved(r) if r['type'] == 'relation' else r for r in got]
leave = collections.defaultdict(list)
for i, k in enumerate(edges):
    leave[k[0]].append((i, 1))
    if not k[4]: leave[k[1]].append((i, -1))
pairs = collections.defaultdict(list)
for r in got:
    if r['type'] == 'relation' and re.fullmatch(r'\d{1,2}[А-Яа-яA-Za-z]?', T(r)['ref']): pairs[T(r)['route'], T(r)['ref']].append(r)
for (kind, ref), v in sorted(pairs.items(), key=lambda k: (k[0][0], int(re.match(r'\d+', k[0][1])[0]), k[0][1])):
    ways2 = [(r, q) for r in v if (q := city_route(r, spots)) and len(q[1]) > 7 and sum(lines[i].length for i, _ in q[0]) > 2200]; ways2.sort(key=lambda k: -len(k[1][1]))
    a = ways2[0] if ways2 else None; b = next((k for k in ways2[1:] if T(k[0]).get('to') == T(a[0]).get('from') or T(k[0]).get('from') == T(a[0]).get('to')), ways2[1] if len(ways2) > 1 else None)
    if not b: continue
    for r, (w, st) in (a, b): bus_lines.append([ref, int(kind == 'trolleybus'), *(q for k, z in (('from', 0), ('to', -1)) for n in [T(r).get(k, '')] for n in [st[z][2] if not n or GUARDED.search(n) else n] for q in (n, latin(n))), [(i + 1) * d for i, d in w], [[k, s, halts.setdefault(nm, len(halts))] for k, s, nm in st]])
halts = [[n, latin(n)] for n in halts]
print(len(bus_lines) // 2, 'bus and trolleybus lines:', ', '.join(f'{"T" if k[1] else "A"}{k[0]} {sum(lines[abs(i) - 1].length for i in k[6]) / 1000:.1f} km {len(k[7])} stops' for k in bus_lines[::2]))
step('bus lines')
# --- buildings. Height: tag, else storeys, else the atlas, which flattens tall ones, so it is stretched above LOW metres
# by what the buildings of this zone with known storeys show.
LOW = 11; SMALL = ('garage', 'garages', 'shed', 'kiosk')
B = [(e, p) for e in E if 'building' in T(e) and T(e)['building'] not in ('roof', 'ruins', 'construction')
     for p in [poly(e)] if p and p.area > 9 and whole.contains(p.centroid)]
known = np.array([(H[str(e['id'])], num(T(e)['building:levels']) * 3 + 1.5) for e, _ in B if str(e['id']) in H and num(T(e).get('building:levels'))])
tall = known[known[:, 0] > LOW]; k = float(np.clip(np.median((tall[:, 1] - LOW) / (tall[:, 0] - LOW)), 1, 2.2)) if len(tall) > 15 else 1.
stretch = lambda v: np.where(v > LOW, LOW + (v - LOW) * k, v)
print(f'atlas on {len(known)} buildings with known storeys: x{k:.2f} above {LOW} m, median error {np.median(np.abs(stretch(known[:, 0]) - known[:, 1])):.1f} m')
source = collections.Counter(); far = collections.defaultdict(lambda: dict(b=[], t=[])); marks = {}; solid = []; housed = []; by_id = {v: k for k, v in Z['landmarks'].items() if v}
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
    if kind in (*SMALL, 'service', 'industrial') or p.area < 40: wall = 2             # shed
    elif kind in ('house', 'detached', 'semidetached_house') or (p.area < 190 and h < 7.7): wall = 4
    elif h > 13 and kind in ('apartments', 'residential', 'dormitory', 'hospital') or h > 17: wall = 1
    elif kind in ('retail', 'commercial', 'office') and h > 6: wall = 3
    else: wall = 0
    if p.area > 45:                                                                   # the same house as a block, for the distance
        q = p.simplify(1.2); r = np.array(q.exterior.coords)[:-1]; r = r[::-1] if q.exterior.is_ccw else r
        if 3 <= len(r) <= 40:
            o = np.array(sq) * TILE; v = np.round((r - o) * 4).astype(int); v = np.concatenate([v[:1], np.diff(v, axis=0)])
            far[sq]['b'] += [len(r), round(h * 5), round(float(at(r[:, 0], r[:, 1]).min()) * 5), wall, e['id'] % 9973, *v.ravel().tolist()]
    if sq not in tile: continue
    p = p.simplify(.25); r = p.minimum_rotated_rectangle; fill = p.area / max(r.area, 1); ring = np.array(p.exterior.coords)[:-1]
    if p.exterior.is_ccw: ring = ring[::-1]                                           # the page expects this turn
    rr = flat(r.exterior.coords[:4], 2) if r.geom_type == 'Polygon' else 0; g0 = round(float(at(ring[:, 0], ring[:, 1]).min()), 2)
    solid.append(p.buffer(1))
    if e['type'] == 'way' and e['id'] in by_id: marks[by_id[e['id']]] = dict(r=flat(ring, 2), rr=rr, g=g0, h=round(h, 1)); continue
    roof = 0                                                                          # 0 flat, 1 ridge, 2 pyramid, 3 see below
    if h < 14 and kind not in SMALL:
        if p.area < 460 and fill > .8: roof = 1
        elif p.area < 1500 and fill > .6 and kind in ('yes', 'house', 'detached'): roof = 2 if len(ring) > 4 else 1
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
    housed.append((p, sq, len(tile[sq]['b']), ring))
    tile[sq]['b'].append([flat(ring), round(h, 1), g0, roof, wall, rr if roof == 1 else inner if roof == 3 else 0, front, e['id'] % 9973])

# archways: the hole a street or a path makes in a house, as wide as people and cars need. [house, height of the ceiling, outline, for each side of it the wall it opens or -1, for cars?]
blocks = shapely.STRtree([h[0] for h in housed]); bore = collections.defaultdict(list); gates = 0
for e in E:
    t = T(e); c = t.get('highway', '').replace('_link', '')
    if e['type'] != 'way' or not through(t) or c not in WIDE and c not in PW or len(e['geometry']) < 2: continue
    p = np.array(geom(e)); before, after = p[0] - p[1], p[-1] - p[-2]; car = c in WIDE; w = width(t, c) + .6 if car else 2.6
    L = LineString([p[0] + before / max(np.hypot(*before), .1) * 2, *p, p[-1] + after / max(np.hypot(*after), .1) * 2]); way = L.buffer(w / 2, cap_style='flat', join_style='mitre')     # OSM often ends it right at the wall
    for i in blocks.query(way, 'intersects'):
        if housed[i][0].intersection(way).area > 1: bore[i].append((way, car, (num(t.get('maxheight')) or 3.9) + .3 if car else 2.8, e['id']))
for i, ways_ in bore.items():
    _, sq, bi, _ = housed[i]; b = tile[sq]['b'][bi]; r = np.array(b[0]).reshape(-1, 2); house = Polygon(r)
    for g in parts(unary_union([k[0] for k in ways_]).intersection(house.buffer(0))):
        if g.geom_type != 'Polygon' or g.area < 1 or g.buffer(-.2).is_empty: continue  # the last: the way only brushes this house
        g = g.simplify(.02); q = np.array(g.exterior.coords)[:-1]; q = q[::-1] if g.exterior.is_ccw else q; mine = [k for k in ways_ if k[0].intersects(g)]; side_ = []; mouth = []
        for u, v in zip(q, np.roll(q, -1, 0)):                                        # a mouth may lie on two walls that go almost straight on: a corner of the house stays a corner
            e_ = v - u; l = float(np.hypot(*e_)) or 1; at_ = sorted((float((c - u) @ e_) / l, tuple(c)) for c in r if abs(float(e_[0] * (c - u)[1] - e_[1] * (c - u)[0])) / l < .03); mouth += [tuple(u)] + [c for s, c in at_ if .05 < s < l - .05]
        q = np.array(mouth)
        for u, v in zip(q, np.roll(q, -1, 0)):
            on = [k for k in range(len(r)) if LineString([r[k], r[(k + 1) % len(r)]]).buffer(.03).contains(LineString([u, v]))]; l = float(np.hypot(*(v - u))) or 1
            if on and l > 1 and not g.contains(Point((u + v) / 2 + np.array([-(v - u)[1], (v - u)[0]]) / l * -.25)): on = []      # a wall the way only brushes stays whole
            side_.append(on[0] if on else -1)
        top = min(float(at(q[:, 0], q[:, 1]).max()) + max(k[2] for k in mine), b[2] + b[1] - .5)
        tile[sq].setdefault('gate', []).append([bi, round(top, 2), flat(q, 2), side_, int(any(k[1] for k in mine))]); gates += 1
        if len([k for k in side_ if k >= 0]) < 2: print('  archway that opens on one side only:', [k[3] for k in mine], [round(v) for v in g.centroid.coords[0]])
print(gates, 'archways')

step('buildings')
# --- monuments and murals: zone.json says which and what they are, the map says where. Left out on purpose: whatever is military
sights = {}; stands = []; spots = {str(e['id']): e for e in ART if finished.contains(Point(*geom(e)[0]) if e['type'] == 'way' else Point(*m(e['lat'], e['lon'])))}   # a node and a way may share an id: ours is the one in town
def nearest_wall(p, far=45):
    """The wall a mural is most likely painted on: near, wide, with open ground before it, better at the side of a house than along the street."""
    best = None
    for i in blocks.query(p.buffer(far)):
        _, sq, bi, r = housed[i]; b = tile[sq]['b'][bi]; bored = {k for g in tile[sq].get('gate', []) if g[0] == bi for k in g[3]}
        for k in range(len(r)):
            u, v = r[k], r[(k + 1) % len(r)]; l = float(np.hypot(*(v - u))); L = LineString([u, v]); d = L.distance(p)
            if l < 6 or b[1] < 5 or d > far or k in bored: continue
            n = np.array([-(v - u)[1], (v - u)[0]]) / l; wide = min(l - .5, 15, b[1] * 1.6); s0 = float(np.clip(L.project(p), wide / 2 + .2, max(l - wide / 2 - .2, wide / 2 + .2)))
            for off in sorted(range(-20, 21), key=abs):                                   # the nearest stretch of the wall with nothing built close before it
                s = s0 + off
                if s != s0 and not wide / 2 + .2 <= s <= l - wide / 2 - .2: continue
                spots_ = [Point(u + (v - u) / l * (s + wide * a) + n * t) for a in (-.4, 0, .4) for t in (1, 3, 5)]
                near = {int(j) for q in spots_ for j in blocks.query(q) if housed[j][0].contains(q)}; low = max((tile[housed[j][1]]['b'][housed[j][2]][1] for j in near), default=0)
                if low > min(3.5, b[1] - 6): continue                                         # a shed before the wall is no harm: the picture starts above it
                score = d + abs(off) * .7 + (5 if k in b[6] else 0) + max(0, 10 - l) + (0 if (np.array([p.x, p.y]) - (u + v) / 2) @ n > -1 else 6)
                if best is None or score < best[0]: best = score, d, sq, bi, k, l, u, v, n, s, wide, low
                break
    return best
for i, (kind, uk, en, *at_) in [*Z['monuments'].items(), *Z['murals'].items()]:
    if i not in spots: print('  no longer on the map:', i, uk or kind); continue
    e = spots[i]; g = np.array(geom(e)) if e['type'] == 'way' else np.array([m(e['lat'], e['lon'])]); box = Polygon(g).minimum_rotated_rectangle if len(g) > 3 else None; p = box.centroid if box else Point(g[0])
    if not finished.contains(p): continue
    if i in Z['murals']:
        w = nearest_wall(Point(at_[0]) if at_ else p)                                         # a fourth value says near which point its wall is, where the map leaves it open
        if not w: print('  no wall for', i, uk or kind); continue
        _, d, sq, bi, k, l, u, v, n, s, wide, shed = w; b = tile[sq]['b'][bi]; q = u + (v - u) / l * s; low = float(at(np.array([q[0]]), np.array([q[1]]))[0])
        tile[sq].setdefault('mural', []).append([bi, k, round(s - wide / 2, 2), round(s + wide / 2, 2), round(low + (shed + .9 if shed else 4.4 if k in b[6] and b[1] > 8.5 else 1.2 if b[1] > 8 else .7), 2), round(b[2] + b[1] - .9, 2), kind, int(i) % 997])
        sights[i] = [kind, uk, en, round(float(q[0]), 1), round(float(q[1]), 1), round(math.atan2(n[0], n[1]), 2), -1]; print(f'  mural {uk or kind}: {d:.0f} m to a wall of {l:.0f} m, {b[1]:.0f} m high at {q[0]:.0f},{q[1]:.0f}, {"street side" if k in b[6] else "side"}')
    else:
        hit = [j for j in blocks.query(p) if housed[j][0].distance(p) < .5]
        if hit: r = housed[hit[0]][0]; q = shapely.ops.nearest_points(r.exterior, p)[0]; o = np.array([q.x - p.x, q.y - p.y]); o = o / max(np.hypot(*o), .1); print(f'  {uk} stood in a house, moved out'); p = Point(q.x + o[0] * 1.6, q.y + o[1] * 1.6)
        if box: c = np.array(box.exterior.coords); s = [c[1] - c[0], c[2] - c[1]]; s = max(s, key=lambda v: np.hypot(*v)); face, size = math.atan2(-s[1], s[0]), round(float(np.hypot(*s)), 1)
        else: size = 0; near_ = min((lines[j] for j in lines if CLS[edges[j][3]] != 'service'), key=lambda l: l.distance(p)); q = near_.interpolate(near_.project(p)); face = math.atan2(q.x - p.x, q.y - p.y)
        sights[i] = [kind, uk, en, round(p.x, 1), round(p.y, 1), round(face, 2), size]; stands.append(box.buffer(2) if box else p.buffer(3))
print(len(sights), 'monuments and murals')

# --- names: shops, cafes, parks. Each gets a place on the wall for its sign and a point in front of its door --------
walls = shapely.STRtree([h[0] for h in housed]); solids = unary_union(solid); shapely.prepare(solids); taken = collections.defaultdict(list); poi = []; hours = {}   # hours: every different opening_hours of the map once, a place holds its number
strolls = shapely.STRtree([lines[i] for i in lines] + [LineString(geom(e)) for e in E if e['type'] == 'way' and T(e).get('highway') in ('footway', 'pedestrian', 'path', 'steps') and len(e['geometry']) > 1]); seen_poi = set()
for e in sorted(E, key=lambda e: e['type'] != 'node'):
    t = T(e); n = t.get('name:uk') or t.get('name', ''); a_, s_ = t.get('amenity'), t.get('shop')
    cat = AMENITY.get(a_) or (SHOP.get(s_, 'shop') if s_ else None) or {'park': 'park', 'fitness_centre': 'sport', 'sports_centre': 'sport', 'stadium': 'sport'}.get(t.get('leisure')) or {'museum': 'culture', 'hotel': 'hotel'}.get(t.get('tourism'))
    if not cat or s_ in ('vacant', 'no') or not 1 < len(n) < 34 or PRIVATE.search(n) or 'military' in t or t.get('landuse') == 'military': continue
    g = Point(m(e['lat'], e['lon'])) if e['type'] == 'node' else poly(e)
    if not g or g.is_empty: continue
    P = g if e['type'] == 'node' else g.representative_point()
    if not finished.contains(P) or (n, round(P.x / 25), round(P.y / 25)) in seen_poi: continue
    seen_poi.add((n, round(P.x / 25), round(P.y / 25))); en = t.get('name:en') or latin(n); hit = []
    if cat != 'park':
        for i in walls.query(P.buffer(5)):
            if housed[i][0].distance(P) < 4.5: hit.append(i)
    row_ = [cat, n, en, round(P.x, 1), round(P.y, 1)]; best = None
    for i in hit:
        _, sq, bi, ring = housed[i]
        for q in range(len(ring)):
            u, v = ring[q], ring[(q + 1) % len(ring)]; d = v - u; l = float(np.hypot(*d))
            if l < 2.6: continue
            d /= l; out = np.array([-d[1], d[0]]); need = min(l - .4, .9 + len(n) * .34); w = float(np.clip((np.array([P.x, P.y]) - u) @ d, need / 2 + .2, l - need / 2 - .2)); q0 = u + d * w
            if shapely.contains_xy(solids, *(q0 + out * 2.4)): continue
            free_ = all(abs(w - k) > (need + r) / 2 + .2 for k, r in taken[sq, bi, q])
            score = math.dist(q0, (P.x, P.y)) + .6 * float(strolls.query_nearest(Point(q0 + out * 2), return_distance=True, all_matches=False)[1][0]) + (0 if free_ else 30)
            if best is None or score < best[0]: best = (score, sq, bi, q, w, need, q0 + out * 1.3, free_)
    if best:
        _, sq, bi, q, w, need, door, free_ = best; row_[3:5] = [round(float(v), 1) for v in door]
        if free_: taken[sq, bi, q].append((w, need)); tile[sq].setdefault('sign', []).append([len(poi), bi, q, round(w, 1), round(need, 1)])
    if t.get('opening_hours', '').strip(): row_.append(hours.setdefault(t['opening_hours'].strip(), len(hours)))   # as the map has it; src/hours.js reads it, and where there is none says what such a place usually keeps
    poi.append(row_)
# two names that nobody in the city uses for a place to walk
district = [[T(e).get('name:uk') or T(e)['name'], T(e).get('name:en') or latin(T(e)['name']), *(round(v) for v in m(e['lat'], e['lon']))] for e in E
            if e['type'] == 'node' and T(e).get('place') in ('suburb', 'neighbourhood', 'quarter') and T(e).get('name') and T(e)['name'] not in ('Електромережа', 'Медгородок') and not GUARDED.search(T(e)['name']) and finished.contains(Point(m(e['lat'], e['lon'])))]

step('names')
# --- everything flat: paths, lawns, squares, car parks -------------------------------------------------------------
def share(geometry, put):
    """Give every square its own cut of a line or a polygon."""
    for whole_ in parts(geometry):
        if whole_.is_empty: continue
        x0, z0, x1, z1 = whole_.bounds; (a0, b0), (a1, b1) = square_of(x0 - 3, z0 - 3), square_of(x1 + 3, z1 + 3)
        for i in range(max(a0, COLS[0]), min(a1, COLS[1]) + 1):
            for j in range(max(b0, ROWS[0]), min(b1, ROWS[1]) + 1):
                for g in parts(shapely.clip_by_rect(whole_, i * TILE - 3, j * TILE - 3, (i + 1) * TILE + 3, (j + 1) * TILE + 3)):
                    if not g.is_empty: put(tile[i, j], g)
for e in E:
    t = T(e); c = t.get('highway')
    if e['type'] == 'way' and c in PW and t.get('area') != 'yes' and (not t.get('tunnel') or through(t)) and len(e['geometry']) > 1:
        w = num(t.get('width')) or PW[c]; dirt = int(t.get('surface') in ('ground', 'dirt', 'unpaved', 'grass', 'earth') or c in ('path', 'track'))
        kind = 2 if c == 'steps' else 3 if t.get('bridge') else dirt; L = LineString(geom(e)).simplify(.3)
        share(L, lambda q, g: g.length > 1 and q['path'].append([kind, round(min(w, 9), 1), flat(g.coords)]))
# A footbridge over a hollow gets a deck of its own, straight from bank to bank; one beside or on a street that has a deck lies on that one.
for e in E:
    t = T(e)
    if e['type'] != 'way' or t.get('highway') not in PW or not t.get('bridge') or t.get('area') == 'yes' or t.get('tunnel') or len(e['geometry']) < 2: continue
    L = LineString(geom(e)); n = max(2, math.ceil(L.length / 2) + 1); q = np.array([L.interpolate(k, normalized=True).coords[0] for k in np.linspace(0, 1, n)]); land_ = at(q[:, 0], q[:, 1]); y = np.linspace(land_[0], land_[-1], n)
    if not finished.contains(L) or sum(deck(*v) is not None for v in q) > n / 2 or (y - land_).max() < .8: continue
    w = min(num(t.get('width')) or PW[t['highway']], 9); bridges.append(dict(half=round(w / 2 + .4, 2), w=w, p=np.round(np.column_stack([q, np.maximum(y, land_)]), 2).ravel().tolist(), big=1, foot=1)); print(f'footbridge {e["id"]}: {L.length:.0f} m, {(y - land_).max():.1f} m over the ground at', q[n // 2].round())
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
green = []; land = []
for e in E:
    t = T(e); kind = area_kind(t)
    if not kind or e['type'] == 'way' and (len(e['geometry']) < 4 or e['nodes'][0] != e['nodes'][-1]): continue
    p = poly(e)
    if not p or p.is_empty or p.area < 12: continue
    if kind in ('lawn', 'wood'): green.append(p)
    if p.area > 900:                                                                  # the same, coarser, for the distance
        for g in parts(p.simplify(3).intersection(whole)):
            if g.geom_type == 'Polygon' and g.area > 600: land.append([AREA[kind], [int(v) for v in flat(g.exterior.coords[:-1], 0)]])
    share(p.simplify(.4), lambda q, g: g.geom_type == 'Polygon' and g.area > 8 and q['area'].append([AREA[kind], flat(g.exterior.coords[:-1]), [flat(h.coords[:-1]) for h in g.interiors if Polygon(h).area > 20]]))
for k in SQ: tile[k]['area'].sort(key=lambda v: {8: 0, 1: 1, 0: 2, 2: 3, 4: 4, 3: 5, 7: 5, 5: 5, 6: 6}[v[0]])

step('areas')
# --- kerbs, crossings, fences, small things ------------------------------------------------------------------------
cross = [(e, Point(m(e['lat'], e['lon']))) for e in E if e['type'] == 'node' and T(e).get('highway') == 'crossing']
line_tree = shapely.STRtree([lines[i] for i in range(len(edges))]); drives = unary_union([lines[i].buffer(k[2] / 2 + .5) for i, k in enumerate(edges) if CLS[k[3]] == 'service'] + [p.buffer(2.6) for _, p in cross])
edge_line = kerbed.simplify(.12).boundary.difference(drives).difference(unary_union([LineString(np.array(b['p']).reshape(-1, 3)[:, :2]).buffer(b['half'] + 2) for b in bridges if not b.get('rail') and not b.get('foot')]))
share(edge_line, lambda q, g: g.length > 2 and q['kerb'].append(flat(g.coords, 2)))
def nearest_edge(p, among=lambda k: True):
    best = min(((lines[i].distance(p), int(i)) for i in line_tree.query(p.buffer(60)) if among(edges[i])), default=(99, 0)); i = best[1]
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
    elif t.get('amenity') == 'waste_basket': prop('bin', p)
    elif t.get('advertising') in ('billboard', 'column', 'poster_box'): d, i, q, ang = nearest_edge(p); prop('board', p, round(ang, 2), int(t['advertising'] == 'billboard'))
def aside(l): # a fence along a track stands at least two metres from its middle (between two tracks: in the middle), and leaves a gap where it would cross one
    if l.distance(beds) > 2: return [l]
    out = []; near = beds.intersection(l.buffer(12))
    for p in (l.interpolate(s) for s in np.linspace(0, l.length, max(2, int(l.length / 4) + 1))):
        for _ in range(2):
            q = nearest_points(near, p)[0]; d = p.distance(q)
            if .3 < d < 2: p = Point(q.x + (p.x - q.x) * 2 / d, q.y + (p.y - q.y) * 2 / d)
        out.append(p)
    return [g for g in parts(LineString(out).simplify(.05).difference(beds.buffer(1.9))) if g.length > 1]
trodden = [(LineString(geom(e)).simplify(.3), min(num(T(e).get('width')) or PW[T(e)['highway']], 9) / 2 + .3) for e in E if e['type'] == 'way' and T(e).get('highway') in PW and T(e).get('area') != 'yes' and not T(e).get('bridge') and (not T(e).get('tunnel') or through(T(e))) and len(e['geometry']) > 1]; trodden_tree = shapely.STRtree([l for l, _ in trodden]); passages = 0
def gateways(L):
    """The map draws a path through a fence and seldom the gate: there is an opening as wide as the path. A fence that runs beside a path stays whole."""
    global passages
    holes = []; tips = lambda l: [(Point(q), np.subtract(q, p)) for g in parts(l) if not g.is_empty for q, p in ((g.coords[0], g.coords[1]), (g.coords[-1], g.coords[-2]))]
    def meets(q, u, l):      # does the end q, which points along u, come to the line l from the side, and not run along it?
        s = l.project(q); a, b = l.interpolate(max(0, s - .5)), l.interpolate(s + .5); v = np.array([b.x - a.x, b.y - a.y]); return q.distance(l) < .8 and abs(u[0] * v[1] - u[1] * v[0]) > .4 * np.hypot(*u) * np.hypot(*v)
    for i in trodden_tree.query(L, 'dwithin', .8):
        l, w = trodden[i]; holes += [l.buffer(w, cap_style='flat').union(g.buffer(w)).intersection(g.buffer(max(w, 4))) for g in parts(L.intersection(l)) if not g.is_empty]
        holes += [q.buffer(w) for q, u in tips(L) if meets(q, u, l)] + [q.buffer(w) for q, u in tips(l) for f in parts(L) if meets(q, u, f)]      # two fences may meet right on the path, and a path may end right at one
    passages += len(holes)
    return L.difference(unary_union(holes)) if holes else L
FENCE = dict(fence=0, wall=1, retaining_wall=1, hedge=2, city_wall=1)
asphalt = [lines[i].buffer(k[2] / 2 + 1.2) for i, k in enumerate(edges) if not k[6] & 1] + WATERS; asphalt_tree = shapely.STRtree(asphalt)
for e in E:
    t = T(e)
    if e['type'] == 'way' and t.get('barrier') in FENCE and len(e['geometry']) > 1:
        L = unary_union(aside(LineString(geom(e)).simplify(.3))); x0, z0, x1, z1 = L.bounds; L = L.difference(unary_union([shapely.clip_by_rect(asphalt[i], x0 - 1, z0 - 1, x1 + 1, z1 + 1) for i in asphalt_tree.query(L, 'intersects')]))
        L = gateways(L)
        share(L, lambda q, g: g.geom_type == 'LineString' and g.length > 1.5 and q['fence'].append([FENCE[t['barrier']], num(t.get('height')) or (1.1 if t['barrier'] == 'hedge' else 1.6), flat(g.coords)]))
print(passages, 'openings in fences where a path goes through')

step('kerbs and things')
# --- trees: tops of the canopy height map, but not on a roof, a street, a track or water; and the single ones of OSM
C = raster(f'https://dataforgood-fb-data.s3.amazonaws.com/forests/v1/alsgedi_global_v6_float/chm/{quadkey(LAT, LON)}.tif', FX0, FX1, FZ0, FZ1).astype('f4')
S = nd.gaussian_filter(C, 1.2); ty, tx = np.nonzero((S == nd.maximum_filter(S, size=7)) & (S > 3.2))
TX = (tx + .5) * (FX1 - FX0) / C.shape[1] + FX0; TZ = (ty + .5) * (FZ1 - FZ0) / C.shape[0] + FZ0
rails = unary_union([LineString(np.array(k[2]).reshape(-1, 3)[:, :2]).buffer(2.4) for k in tracks] + [g.buffer(3.2) for g in railway] + [p.buffer(.6) for p in platforms])
paved = unary_union([LineString(geom(e)).buffer(1.3) for e in E if e['type'] == 'way' and T(e).get('highway') in PW and len(e['geometry']) > 1])
decks = unary_union([LineString(np.array(b['p']).reshape(-1, 3)[:, :2]).buffer(b['half'] + .6) for b in bridges if b['big']])      # no crown through a bridge
wide_ = [tarmac.buffer(.8), rails, water, paved, decks]; small = shapely.STRtree([*solid, *stands]); [shapely.prepare(g) for g in wide_]
def taken(x, z):
    """Which of these points lie on something else. Asked piece by piece: joining it all into one shape first takes far longer."""
    out = np.zeros(len(x), bool); out[small.query(shapely.points(x, z), 'intersects')[0]] = True
    for g in wide_: out |= contains_xy(g, x, z)
    return out
free = ~taken(TX, TZ)
tops = np.stack([TX, TZ, S[ty, tx]], 1)[free]; tops = tops[np.argsort(-tops[:, 2])]; near = cKDTree(tops[:, :2]); gone = np.zeros(len(tops), bool)
for i, (x, z, h) in enumerate(tops):                                                 # in a wood the crowns touch: keep the taller of two
    if not gone[i]:
        q = np.array(near.query_ball_point((x, z), .36 * h)); gone[q[q > i]] = True
trees = [(x, z, h, 0) for x, z, h in tops[~gone]]; have = cKDTree([v[:2] for v in trees])
for e in E:
    if T(e).get('natural') == 'tree':
        x, z = m(e['lat'], e['lon'])
        if finished.contains(Point(x, z)) and not taken(np.array([x]), np.array([z]))[0] and have.query((x, z))[0] > 3: trees.append((x, z, num(T(e).get('height')) or 7, 1))
big = set()
for x, z, h, _ in sorted(trees, key=lambda v: -v[2]):
    if (sq := square_of(x, z)) in tile: tile[sq]['t'] += [round(float(x), 1), round(float(z), 1), round(float(h), 1)]
    if h > 6 and FX0 < x < FX1 and FZ0 < z < FZ1 and not any((round(x / 9) + i, round(z / 9) + j) in big for i in (0, 1) for j in (0, 1)):
        big.add((round(x / 9), round(z / 9))); far[sq]['t'] += [round(float(x)) - sq[0] * TILE, round(float(z)) - sq[1] * TILE, round(float(h))]

step('trees')
# --- the station: platforms cut into small pieces so that they follow the rails, lamps down their middle; masts that hold the wire
def across(l, s, r=40):
    p, q = l.interpolate(s - 1), l.interpolate(s + 1); a = math.atan2(q.x - p.x, q.y - p.y); o = l.interpolate(s); n = np.array([-math.cos(a), math.sin(a)]); o = np.array([o.x, o.y]); return a, o, n, LineString([o - n * r, o + n * r])
quay = []; C12 = 12
for p in platforms:
    x0, z0, x1, z1 = p.bounds; cut = [g for i in range(int(x0 // C12), int(x1 // C12) + 1) for j in range(int(z0 // C12), int(z1 // C12) + 1) for g in parts(p.intersection(Box(i * C12, j * C12, i * C12 + C12, j * C12 + C12))) if g.geom_type == 'Polygon' and g.area > .3]
    lamps = []; rr = p.minimum_rotated_rectangle; q = np.array(rr.exterior.coords); a, b = (q[0] + q[1]) / 2, (q[2] + q[3]) / 2; a, b = (a, b) if np.hypot(*(b - a)) > np.hypot(*(q[1] - q[0])) else ((q[1] + q[2]) / 2, (q[3] + q[0]) / 2); u = (b - a) / np.hypot(*(b - a)); n = np.array([-u[1], u[0]])
    for s in np.arange(14, np.hypot(*(b - a)) - 10, 26):
        c = a + u * s; f = [g for g in parts(LineString([c - n * 40, c + n * 40]).intersection(p)) if g.length > 2.6]
        if f: k = max(f, key=lambda g: g.length).centroid; lamps.append([round(k.x, 1), round(k.y, 1), round(math.atan2(*u), 2)])
    quay.append([flat(p.simplify(.1).exterior.coords[:-1]), [flat(g.exterior.coords[:-1]) for g in cut], lamps])
wired = {k: LineString(np.array(v).reshape(-1, 3)[:, :2]) for k, v in train_lines.items()}; all_rails = [LineString(geom(e)) for e in rail]; rail_at = shapely.STRtree(all_rails); shut = shapely.STRtree([*solid, *parts(tarmac), river])
over = unary_union([LineString(np.array(b['p']).reshape(-1, 3)[:, :2]).buffer(b['half'] + 5) for b in bridges if b['big']]); masts = []
def mast(l, s, held, need=False):
    """need: the wire has gone too far without one, so it may stand further off."""
    a, o, n, cut = across(l, s); off = sorted({round(float((np.array(g.coords[0]) - o) @ n), 1) for i in rail_at.query(cut, 'intersects') for g in parts(all_rails[i].intersection(cut)) if g.geom_type == 'Point'}); lo = hi = 0.
    while (k := [v for v in off if hi < v < hi + 8.5]) and k[0] - lo < 34: hi = k[0]
    while (k := [v for v in off if lo - 8.5 < v < lo]) and hi - k[-1] < 34: lo = k[-1]
    foot = lambda side, e: next((v for d in np.arange(3, 9 if need else 5.2, .3) for v in [e + side * d] if min(abs(v - k) for k in off + [e]) > 2.7 and not len(shut.query(Point(o + n * v).buffer(.4), 'intersects'))), None)
    f, g = foot(-1, lo), foot(1, hi); wires = [[list(wired).index(k), round(v, 1)] for k, w in wired.items() for g_ in parts(w.intersection(cut)) if g_.geom_type == 'Point' for v in [float((np.array(g_.coords[0]) - o) @ n)] if lo - .5 <= v <= hi + .5 and not held(k, o + n * v)]
    if f is None or g is None or not wires or not finished.contains(Point(o)) or over.contains(Point(o)): return None
    return [round(float(o[0]), 2), round(float(o[1]), 2), round(a, 3), round(float(f), 1), round(float(g), 1), sum(lo <= v <= hi for v in off), wires]
hung = collections.defaultdict(list)
for k, l in wired.items():
    near_ = lambda q, p: any(np.hypot(*(p - h)) < 26 for h in hung[q]); s = 30.
    while s < l.length - 30:
        o = l.interpolate(s); p = np.array([o.x, o.y])
        if near_(k, p): s += 6; continue
        if v := mast(l, s, near_, min((np.hypot(*(p - h)) for h in hung[k]), default=0) > 58):
            masts.append(v); n = np.array([-math.cos(v[2]), math.sin(v[2])])
            for q, d in v[6]: hung[list(wired)[q]].append(np.array(v[:2]) + n * d)
            s += 48
        else: s += 4
print('station', len(quay), 'platforms', sum(len(q[1]) for q in quay), 'pieces', sum(len(q[2]) for q in quay), 'lamps;', len(masts), 'masts of the wire')
step('railway')
# --- out -----------------------------------------------------------------------------------------------------------
def write(name, call, v):
    """The page's frame may load scripts but not read files, so a tile is a call with a deflated JSON inside."""
    c = zlib.compressobj(9, zlib.DEFLATED, -15); d = c.compress(json.dumps(v, separators=(',', ':'), ensure_ascii=False).encode()) + c.flush()
    f = os.path.join(OUT, name + '.js'); s = f'CITY.{call}("{name}","{base64.b64encode(d).decode()}")\n'
    open(f, 'w').write(s); return len(s)
def steps(g):
    """A height grid as differences, row by row: small numbers pack well."""
    g = np.round(g * 50).astype(int); d = np.diff(g, axis=1); f = np.diff(g[:, 0], prepend=0); return np.concatenate([f[:, None], d], axis=1).ravel().tolist()
for f in os.listdir(OUT): os.remove(os.path.join(OUT, f))
q = np.array(Polygon(geom(next(e for e in E if e['type'] == 'way' and e['id'] == Z['raft']))).minimum_rotated_rectangle.exterior.coords)[:4]   # the floating fountain
s = [q[1] - q[0], q[2] - q[1]]; s.sort(key=lambda v: -np.hypot(*v)); raft = [round(float(v), 2) for v in (*q.mean(0), math.atan2(-s[0][1], s[0][0]), np.hypot(*s[0]), np.hypot(*s[1]))]
K = 5; coarse = Y[::K, ::K]; size = 0; n = TILE // G + 1
clip = lambda g: [[flat(p.exterior.coords[:-1]), [flat(h.coords[:-1]) for h in p.interiors if Polygon(h).area > 30]] for p in parts(g) if p.geom_type == 'Polygon']
size += write('base', 'base', dict(
    origin=[LAT, LON], tile=TILE, squares=[f'{i}_{j}' for i, j in SQ], box=[X0, X1, Z0, Z1], rim=[FX0, FX1, FZ0, FZ1],
    ground=dict(step=G * K, w=coarse.shape[1], h=coarse.shape[0], y=steps(coarse)), land=land, art=[*sights.values()], poi=poi, hours=list(hours), district=district,
    lights=[[round(v, 1) for v in m(e['lat'], e['lon'])] for e in E if e['type'] == 'node' and (T(e).get('highway') == 'traffic_signals' or T(e).get('crossing') == 'traffic_signals')],
    river=clip(river.simplify(.6)), ponds=[[*clip(p.simplify(.5))[0], round(float(Y[w][q].min()) + .5, 2) if q.any() else round(float(at(p.centroid.x, p.centroid.y)[0]), 2)] for p in WATERS if p is not river for w, q in [pool(p)]],
    names=names, cls=CLS, nodes=len(node_no), edges=edges, bridges=bridges, tracks=[k[2] for k in tracks], railway=[flat(g.simplify(.15).coords) for g in railway], routes=routes_, trains=dict(lines=train_lines, quay=quay, masts=masts, stop=RAIL['stop'], roofs=[flat(geom(next(e for e in E if e['type'] == 'way' and e['id'] == i))[:-1]) for i in RAIL['roofs']]), stops=stops, city=bus_lines, halts=halts, marks=marks, raft=raft))
size += write('far', 'far', {f'{i}_{j}': [v['b'], v['t']] for (i, j), v in far.items()})
for (i, j), v in tile.items():
    c, r = (i * TILE - FX0) // G, (j * TILE - FZ0) // G
    v['y'] = steps(Y[r:r + n, c:c + n]); size += write(f'{i}_{j}', 'square', v)
print(f'{sum(len(v["b"]) for v in tile.values())} buildings here and {len(B)} with the rim, heights from {dict(source)}; {len(edges)} street pieces, '
      f'{len(poi)} names, {sum(len(r) > 5 for r in poi)} of them with hours in {len(hours)} ways, {len(district)} districts, {len(tracks)} tracks, {len(stops)} stops, {len(trees)} trees; river at {LEVEL:.0f} m, ground {Y.min():.0f} to {Y.max():.0f} m; landmarks {list(marks)}; {size / 1e6:.1f} MB')
