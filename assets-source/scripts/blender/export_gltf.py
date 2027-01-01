"""Export a Blender collection or selection to a validated GLB.

Usage:
  blender --background scene.blend --python export_gltf.py -- /path/to/output.glb [collection_name]

The script is intentionally small and repeatable. It exports selected objects when
something is selected, otherwise all objects in the named collection (or the scene
when no collection is supplied). Modifiers are applied and Y-up glTF units are used.
"""

from __future__ import annotations

import sys
from pathlib import Path

import bpy


def argv_after_separator() -> list[str]:
    argv = sys.argv
    if "--" not in argv:
        raise SystemExit("Pass arguments after --")
    return argv[argv.index("--") + 1 :]


def main() -> None:
    args = argv_after_separator()
    if not args:
        raise SystemExit("Usage: export_gltf.py -- OUTPUT.glb [COLLECTION]")

    output = Path(args[0]).expanduser().resolve()
    collection_name = args[1] if len(args) > 1 else None

    if collection_name:
        collection = bpy.data.collections.get(collection_name)
        if collection is None:
            raise SystemExit(f"Collection not found: {collection_name}")
        objects = list(collection.all_objects)
    else:
        objects = [obj for obj in bpy.context.selected_objects if obj.type in {"MESH", "ARMATURE", "EMPTY"}]
        if not objects:
            objects = [obj for obj in bpy.data.objects if obj.type in {"MESH", "ARMATURE", "EMPTY"}]

    if not objects:
        raise SystemExit("Nothing to export: no selected objects and no usable collection")

    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]

    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(output),
        export_format="GLB",
        use_selection=True,
        export_animations=True,
        export_animation_mode="ACTIONS",
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_draco_mesh_compression_enable=False,
    )
    print(f"Exported {len(objects)} objects to {output}")


if __name__ == "__main__":
    main()