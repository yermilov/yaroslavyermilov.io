"""Furniture and goods for the rooms one can walk into: CC0 models of Poly Haven -> thinned meshes, then `pack.py inside` makes rooms.js of the page.

  python models/inside.py RAW_DIR                                       fetches the models and the surfaces (about 60 MB)
  blender -b --factory-startup -P models/inside.py -- RAW_DIR MESH_DIR  thins them, y up, the front to +z, the foot at 0"""
import json, os, sys

# part: [model, objects by the start of their names ('' = all), triangles to keep, turn about y in degrees, scale]
PARTS = dict(
    chair=['modern_arm_chair_01', '', 1500, 0, [.74, .92, .74]], stool=['metal_stool_02', '', 900, 0, [.8, 1.62, .8]], table=['round_wooden_table_01', '', 1100, 0, [.53, .75, .53]], armchair=['ArmChair_01', '', 2000, 0, 1], side=['side_table_01', '', 300, 0, 1],
    globe=['modern_ceiling_lamp_01', '', 900, 0, .8], shade=['hanging_industrial_lamp', '', 1000, 0, .8], fern=['potted_plant_02', 'potted_plant_02_pot potted_plant_02_leaves', 3000, 0, 1], aloe=['potted_plant_04', 'potted_plant_04_plant potted_plant_04_pot potted_plant_04_ground', 1100, 0, 1],
    croissant=['croissant', '', 340, 0, .8], cake=['carrot_cake', '', 700, 0, 1.1], torte=['strawberry_chocolate_cake', '', 1500, 0, 1.1], bun=['hamburger_buns', 'hamburger_buns_01', 260, 0, 1.15], cup=['tea_set_01', 'tea_set_01_cup_small_01', 600, 0, .9], saucer=['tea_set_01', 'tea_set_01_saucer_circular_03', 240, 0, 1],
    plate=['tea_set_01', 'tea_set_01_plate_large_circular_03', 260, 0, 1.2], teapot=['tea_set_01', 'tea_set_01_teapot_01', 1100, 0, 1], board=['standing_chalkboard_01', '', 500, 0, .72], rack=['steel_frame_shelves_01', '', 900, 0, .1], cubes=['wooden_display_shelves_01', '', 900, 90, 1],
    milk=['long_life_food', 'long_life_food_milk', 116, 0, 1], tomatoes=['long_life_food', 'long_life_food_tomatoes', 300, 0, 1], beans=['long_life_food', 'long_life_food_beans', 300, 0, 1], tin=['long_life_food', 'long_life_food_sardines', 260, 0, 1], cleaner=['multi_cleaner_bottle', '', 420, 0, 1],
    apple=['food_apple_01', '', 260, 0, .85], lemon=['lemon', '', 200, 0, .85], banana=['bananas', 'bananas_bunch', 1300, 0, 1], pear=['food_pears_asian_01', 'food_pears_asian_01_a', 240, 0, 1.3], onion=['yellow_onion', '', 260, 0, 1], potato=['sweet_potato', '', 180, 0, 1.1],
    basket=['wicker_basket_01', '', 2200, 0, 1], book=['book_encyclopedia_set_01', 'book_encyclopedia_set_01_book01', 150, 0, 1], carton=['cardboard_box_01', '', 420, 0, 1], clock=['wall_clock', '', 560, 0, 1])
SURFACES = dict(parquet='herringbone_parquet', oak='wood_table_001', tiles='floor_tiles_06')
if __name__ == '__main__' and '--' not in sys.argv:
    import urllib.request, concurrent.futures as cf
    RAW = sys.argv[1]; get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'city-bake/1.0'}), timeout=90).read(); put = lambda p, u: os.path.exists(p) or (os.makedirs(os.path.dirname(p), exist_ok=True), open(p, 'wb').write(get(u)))
    def one(n):
        g = json.loads(get('https://api.polyhaven.com/files/' + n))['gltf']['1k']['gltf']; put(f'{RAW}/{n}/{n}.gltf', g['url'])
        for k, v in g['include'].items(): assert '..' not in k and k[0] != '/'; put(f'{RAW}/{n}/{k}', v['url'])
        return n
    with cf.ThreadPoolExecutor(6) as ex: print(*ex.map(one, sorted({p[0] for p in PARTS.values()} | set(SURFACES.values()))))
    sys.exit()

if __name__ == '__main__':
    import bpy, numpy as np
    RAW, OUT = sys.argv[sys.argv.index('--') + 1:]; os.makedirs(OUT, exist_ok=True)
    for part, (model, names, keep, turn, k) in PARTS.items():
        bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{RAW}/{model}/{model}.gltf'); obs = [o for o in bpy.context.scene.objects if o.type == 'MESH' and any(o.name.startswith(n) for n in (names.split() or ['']))]; total = 0
        for o in obs: o.data.calc_loop_triangles(); total += len(o.data.loop_triangles)
        P, N, UV, M, mats = [], [], [], [], []
        for o in obs:
            n = len(o.data.loop_triangles); bpy.context.view_layer.objects.active = o
            if total > keep * 1.05:
                w = o.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-5; m = o.modifiers.new('thin', 'DECIMATE'); m.ratio = keep / total
            d = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); d.calc_loop_triangles(); W = np.array(o.matrix_world); R = np.linalg.inv(W[:3, :3]).T; t = len(d.loop_triangles)
            v = np.empty(len(d.vertices) * 3); d.vertices.foreach_get('co', v); v = v.reshape(-1, 3) @ W[:3, :3].T + W[:3, 3]; lp = np.empty(t * 3, int); d.loop_triangles.foreach_get('loops', lp); vi = np.empty(len(d.loops), int); d.loops.foreach_get('vertex_index', vi)
            no = np.empty(len(d.loops) * 3); d.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3)[lp] @ R.T; uv = np.empty(len(d.loops) * 2); d.uv_layers.active.data.foreach_get('uv', uv); mi = np.empty(t, int); d.loop_triangles.foreach_get('material_index', mi)
            for q in o.data.materials: mats.append(q.name) if q.name not in mats else None
            P.append(v[vi[lp]]); N.append(no); UV.append(uv.reshape(-1, 2)[lp]); M.append(np.repeat([mats.index(o.data.materials[i].name) for i in mi], 3))
        p, no = np.concatenate(P), np.concatenate(N); ax = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1); p, no = ax(p), ax(no); c, s = np.cos(np.radians(turn)), np.sin(np.radians(turn)); r = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]); p, no = p @ r.T, no @ r.T
        k = np.array(k if isinstance(k, list) else [k] * 3); p = p * k; no = no / k; no /= np.maximum(np.linalg.norm(no, axis=1, keepdims=True), 1e-9); lo, hi = p.min(0), p.max(0); p -= [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]
        img = {}
        for q in mats:
            for nd in bpy.data.materials[q].node_tree.nodes:
                if nd.type == 'TEX_IMAGE' and nd.image: img.setdefault(q, []).append(os.path.basename(nd.image.filepath))
        np.savez_compressed(f'{OUT}/{part}.npz', p=p, n=no, uv=np.concatenate(UV), m=np.concatenate(M), mats=mats, img=json.dumps(img), size=hi - lo); print('DONE', part, len(p) // 3, np.round(hi - lo, 2).tolist(), np.round([np.concatenate(UV).min(), np.concatenate(UV).max()], 2).tolist(), json.dumps(img)[:260])
