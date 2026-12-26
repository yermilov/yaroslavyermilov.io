"""Raw geometry, bones and movements out of model files, as plain arrays for people.py and cars.py. Runs inside Blender:

  blender -b --factory-startup -P models/extract.py -- OUT_DIR FILE...        .fbx with a body, .max.fbx with a movement, .glb with anything

Everything is turned to the game's axes: metres (as the file says), y up, z forward for a person."""
import os, sys
import bpy, numpy as np
from mathutils import Matrix

out, *files = sys.argv[sys.argv.index('--') + 1:]
AXES = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))   # Blender's z up, -y forward -> ours


def mesh(o):
    d = o.data; d.calc_loop_triangles(); m = np.array(AXES @ o.matrix_world); r = np.linalg.inv(m[:3, :3]).T; n = len(d.loop_triangles)
    v = np.empty(len(d.vertices) * 3); d.vertices.foreach_get('co', v); v = v.reshape(-1, 3) @ m[:3, :3].T + m[:3, 3]
    lp = np.empty(n * 3, int); d.loop_triangles.foreach_get('loops', lp); vi = np.empty(len(d.loops), int); d.loops.foreach_get('vertex_index', vi)
    no = np.empty(len(d.loops) * 3); d.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3)[lp] @ r.T; no /= np.maximum(np.linalg.norm(no, axis=1, keepdims=True), 1e-9)
    uv = np.zeros((len(d.loops), 2)); u = d.uv_layers.active
    if u: b = np.empty(len(d.loops) * 2); u.data.foreach_get('uv', b); uv = b.reshape(-1, 2)
    mi = np.empty(n, int); d.loop_triangles.foreach_get('material_index', mi)
    f = vi[lp].reshape(-1, 3); no = no.reshape(-1, 3, 3); uv = uv[lp].reshape(-1, 3, 2)
    if np.linalg.det(m[:3, :3]) < 0: f, no, uv = f[:, ::-1], no[:, ::-1], uv[:, ::-1]
    return dict(v=v, f=f, n=no, uv=uv, m=mi)


for path in files:
    name = os.path.basename(path).split('.')[0].split('__')[-1]; bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene
    if path.endswith('.glb'):
        bpy.ops.import_scene.gltf(filepath=path); got = {}
        for i, o in enumerate(x for x in s.objects if x.type == 'MESH'):
            k = mesh(o); got.update({f'{i}_{a}': b for a, b in k.items()}); got[f'{i}_name'] = o.name; got[f'{i}_mats'] = [m.name for m in o.data.materials]
        for m in bpy.data.materials:
            b = [n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'] if m.node_tree else []
            if b: got['col_' + m.name] = [*b[0].inputs['Base Color'].default_value[:3], b[0].inputs['Alpha'].default_value]
            for n in m.node_tree.nodes if m.node_tree else []:
                if n.type == 'TEX_IMAGE' and n.image: got.setdefault('img_' + m.name, []); got['img_' + m.name].append(n.image.name)
        for im in bpy.data.images:
            if im.size[0]: im.file_format = 'PNG'; im.filepath_raw = f'{out}/{name[:8]}_{im.name}.png'; im.save()
        np.savez_compressed(f'{out}/{name[:8]}.npz', **got); print('DONE', name[:8], len(got)); continue
    bpy.ops.import_scene.fbx(filepath=path); arm = next(o for o in s.objects if o.type == 'ARMATURE'); names = [b.name.replace('Bip01 ', '') for b in arm.data.bones]
    if '.max.' in path:
        a, b = map(int, arm.animation_data.action.frame_range); M = []
        for f in range(a, b + 1): s.frame_set(f); M.append([np.array(AXES @ arm.matrix_world @ p.matrix) for p in arm.pose.bones])
        M = np.array(M); np.savez_compressed(f'{out}/{name}.npz', names=names, pose=M, fps=s.render.fps); print('DONE', name, M.shape, s.render.fps); continue
    o = next(o for o in s.objects if o.type == 'MESH'); k = mesh(o); w = np.zeros((len(o.data.vertices), len(names))); at = {g.index: names.index(g.name.replace('Bip01 ', '')) for g in o.vertex_groups if g.name.replace('Bip01 ', '') in names}
    for v in o.data.vertices:
        for g in v.groups:
            if g.group in at: w[v.index, at[g.group]] = g.weight
    rest = np.array([np.array(AXES @ arm.matrix_world @ b.matrix_local) for b in arm.data.bones]); up = [names.index(b.parent.name.replace('Bip01 ', '')) if b.parent else -1 for b in arm.data.bones]
    np.savez_compressed(f'{out}/{name}.npz', names=names, up=up, rest=rest, w=w, mats=[m.name for m in o.data.materials], **k); print('DONE', name, len(k['f']), 'height', round(float(k['v'][:, 1].max()), 3))
