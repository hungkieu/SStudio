"""Chuyển FBX Mixamo sang rig civilian_girl đã có trong file Blender."""
import argparse
import math
from pathlib import Path
import sys

import bpy
from mathutils import Matrix


def palm_frame(wrist, index, middle, pinky):
    forward = (middle - wrist).normalized()
    across = (index - pinky).normalized()
    normal = forward.cross(across).normalized()
    return Matrix((forward, normal.cross(forward), normal)).transposed().to_quaternion()


def retarget(source, target, scene):
    source_names = {bone.name.split(":")[-1]: bone.name for bone in source.data.bones}
    mapping = {
        "pelvis": "Hips",
        "spine_01": "Spine",
        "spine_02": "Spine1",
        "spine_03": "Spine2",
        "neck_01": "Neck",
        "head": "Head",
    }
    alignments = {}
    for s, side in (("l", "Left"), ("r", "Right")):
        for target_part, source_part in (
            ("clavicle", "Shoulder"), ("upperarm", "Arm"),
            ("lowerarm", "ForeArm"), ("hand", "Hand"),
            ("thigh", "UpLeg"), ("calf", "Leg"),
            ("foot", "Foot"), ("ball", "ToeBase"),
        ):
            mapping[f"{target_part}_{s}"] = side + source_part
        for parent, child in (
            ("upperarm", "lowerarm"), ("lowerarm", "hand"),
            ("thigh", "calf"), ("calf", "foot"), ("foot", "ball"),
        ):
            alignments[f"{parent}_{s}"] = f"{child}_{s}"
        for finger in ("thumb", "index", "middle", "ring", "pinky"):
            for joint in range(1, 4):
                name = f"{finger}_{joint:02d}_{s}"
                mapping[name] = f"{side}Hand{finger.title()}{joint}"
                if joint < 3:
                    alignments[name] = f"{finger}_{joint + 1:02d}_{s}"

    missing = [name for name, key in mapping.items() if name not in target.pose.bones or key not in source_names]
    if missing:
        raise ValueError(f"Thiếu xương tương ứng: {', '.join(missing)}")
    driver = {name: source.pose.bones[source_names[key]] for name, key in mapping.items()}
    bones = target.pose.bones
    source_world = source.matrix_world.copy()
    target_world = target.matrix_world.copy()
    inv_target = target_world.inverted()
    inv_world_rotation = target_world.to_quaternion().inverted()
    source_rest_rotation = {
        name: (source_world @ bone.bone.matrix_local).to_quaternion() for name, bone in driver.items()
    }
    target_rest_rotation = {name: bones[name].bone.matrix_local.to_quaternion() for name in mapping}
    source_joint = {name: source_world @ bone.bone.head_local for name, bone in driver.items()}
    target_joint = {name: target_world @ bones[name].bone.head_local for name in mapping}
    target_reference = {name: (target_world @ bones[name].bone.matrix_local).to_quaternion() for name in mapping}
    # Căn tư thế A của nhân vật với tư thế T của Mixamo trước khi chuyển góc xoay.
    for parent, child in alignments.items():
        target_dir = (target_joint[child] - target_joint[parent]).normalized()
        source_dir = (source_joint[child] - source_joint[parent]).normalized()
        target_reference[parent] = target_dir.rotation_difference(source_dir) @ target_reference[parent]
    for s in ("l", "r"):
        keys = (f"hand_{s}", f"index_01_{s}", f"middle_01_{s}", f"pinky_01_{s}")
        source_palm = palm_frame(*(source_joint[name] for name in keys))
        target_palm = palm_frame(*(target_joint[name] for name in keys))
        target_reference[keys[0]] = source_palm @ target_palm.inverted() @ target_reference[keys[0]]
        for finger in ("thumb", "index", "middle", "ring", "pinky"):
            name = f"{finger}_03_{s}"
            previous = f"{finger}_02_{s}"
            original = (target_world @ bones[previous].bone.matrix_local).to_quaternion()
            target_reference[name] = target_reference[previous] @ original.inverted() @ target_reference[name]

    target_anim = target.animation_data_create()
    if target_anim.action:
        target_anim.action.use_fake_user = True
        target_anim.action = None
    for bone in bones:
        bone.matrix_basis = Matrix.Identity(4)
    for name in mapping:
        bones[name].rotation_mode = "QUATERNION"

    source_action = source.animation_data.action
    scene.frame_start = math.floor(source_action.frame_range[0])
    scene.frame_end = math.ceil(source_action.frame_range[1])
    pelvis = bones["pelvis"]
    hip_scale = target_joint["pelvis"].z / source_joint["pelvis"].z
    prev_rotations = {}
    for frame in range(scene.frame_start, scene.frame_end + 1):
        scene.frame_set(frame)
        desired = {}
        for name, source_bone in driver.items():
            source_rotation = (source_world @ source_bone.matrix).to_quaternion()
            source_delta = source_rotation @ source_rest_rotation[name].inverted()
            desired[name] = inv_world_rotation @ source_delta @ target_reference[name]
            bone = bones[name]
            parent = bone.parent
            rest = target_rest_rotation[name]
            parent_pose = desired.get(parent.name) if parent else None
            if parent_pose is not None:
                rest = parent_pose @ target_rest_rotation[parent.name].inverted() @ rest
            elif parent:
                raise ValueError(f"Xương cha cần được chuyển trước: {parent.name}")
            rotation = (rest.inverted() @ desired[name]).normalized()
            if name in prev_rotations:
                rotation.make_compatible(prev_rotations[name])
            prev_rotations[name] = rotation.copy()
            bone.rotation_quaternion = rotation
            bone.keyframe_insert(data_path="rotation_quaternion", frame=frame, group=name)
        source_offset = source_world @ driver["pelvis"].head - source_joint["pelvis"]
        hip_position = inv_target @ (target_joint["pelvis"] + source_offset * hip_scale)
        pelvis.location = pelvis.bone.matrix_local.inverted() @ hip_position
        pelvis.keyframe_insert(data_path="location", frame=frame, group="pelvis")

    action = target_anim.action
    action.use_fake_user = True
    slot = target_anim.action_slot
    channels = action.layers[0].strips[0].channelbag(slot)
    wrist_path = bones["hand_l"].path_from_id("rotation_quaternion")
    wrist_curves = [curve for curve in channels.fcurves if curve.data_path == wrist_path]
    assert len(wrist_curves) == 4
    assert action.frame_range[:] == (scene.frame_start, scene.frame_end)
    return len(mapping), source_action


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("fbx", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    file = args.fbx.resolve(strict=True)
    output = args.output.resolve()
    if file.suffix.lower() != ".fbx" or output.suffix.lower() != ".blend" or output.exists():
        parser.error("Cần FBX đầu vào và đường dẫn .blend đầu ra chưa tồn tại.")
    target = bpy.data.objects.get("root")
    mesh = bpy.data.objects.get("civilian_girl")
    if target is None or target.type != "ARMATURE" or mesh is None or mesh.parent != target:
        parser.error("Mở girl.blend hoặc bản sao còn rig root/civilian_girl trước.")

    scene = bpy.context.scene
    old_objects = set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=str(file))
    imported = set(bpy.data.objects) - old_objects
    sources = [o for o in imported if o.type == "ARMATURE" and o.animation_data and o.animation_data.action]
    if len(sources) != 1 or any(o.type == "MESH" for o in imported):
        parser.error("Dùng FBX Mixamo tải theo chế độ Without Skin.")
    source = sources[0]
    count, original_action = retarget(source, target, scene)
    target.animation_data.action.name = "Mixamo - " + file.stem
    for obj in imported:
        bpy.data.objects.remove(obj, do_unlink=True)
    if original_action.users == 0:
        bpy.data.actions.remove(original_action)
    scene.frame_set(scene.frame_start + (scene.frame_end - scene.frame_start) // 3)
    for obj in bpy.context.selected_objects:
        obj.select_set(False)
    target.select_set(True)
    bpy.context.view_layer.objects.active = target
    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(output), compress=True, relative_remap=True)
    print(f"RETARGET_OK {count} xương, khung {scene.frame_start}–{scene.frame_end}, {scene.render.fps / scene.render.fps_base:g} fps")


if __name__ == "__main__":
    main()
