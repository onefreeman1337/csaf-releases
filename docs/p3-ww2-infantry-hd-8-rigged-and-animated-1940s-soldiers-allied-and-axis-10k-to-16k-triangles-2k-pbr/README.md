# WW2 Infantry HD - 8 Rigged and Animated 1940s Soldiers, Allied and Axis, 10k to 16k Triangles, 2K PBR: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** WW2 Infantry HD - 8 Rigged and Animated 1940s Soldiers, Allied and Axis, 10k to 16k Triangles, 2K PBR  
**Engine:** Any 3D engine (GLB, FBX and OBJ)  
**Docs published:** 2027-01-01


---

# WW2 Infantry HD

8 rigged and animated infantry soldiers of the 1940s, in generic Allied and Axis field uniform with no insignia, badges, flags or emblems, at the higher-resolution class: 13708 to 15740 triangles each, one baked 2K PBR texture set per soldier (base colour, normal, packed occlusion-roughness-metal) with 1K copies, and an LOD1 at about half the triangles. Every soldier shares one 53 joint humanoid skeleton and carries the same 46 animation clips. A Godot 4 demo browses every soldier and plays every clip.

## What is inside

- 8 soldiers, each in its own folder `models/<id>/`: `<id>.gltf` + `.bin` (glTF 2.0, the skeleton and all 46 clips inside), `<id>_lod1.gltf` + `.bin` (the same skeleton, clips and textures), `<id>.fbx` (the same rig and clips), and `textures/` with `<id>_albedo_2k.png`, `<id>_normal_2k.png`, `<id>_orm_2k.png` and their `_1k` copies (48 PNG files in all).
- `blender_source/<id>.blend` for every soldier: the mesh, the armature and every clip as an action, textures linked by relative path.
- `godot/demo_soldiers.tscn`: the soldier browser (Godot 4).

## Every soldier

| soldier | file id | helmet | triangles | LOD1 |
| --- | --- | --- | --- | --- |
| US Rifleman | `us_rifleman` | rounded pot helmet | 15740 | 7870 |
| US Squad Leader | `us_nco` | rounded pot helmet | 14116 | 7058 |
| British Rifleman | `uk_rifleman` | wide brimmed flat helmet | 15424 | 7712 |
| British Section Leader | `uk_nco` | wide brimmed flat helmet | 15248 | 7624 |
| Soviet Rifleman | `su_rifleman` | rounded deep helmet | 13882 | 6940 |
| Soviet Submachine Gunner | `su_smg` | rounded deep helmet | 13708 | 6854 |
| German Rifleman | `de_rifleman` | flared skirt helmet | 15522 | 7760 |
| German Machine Gunner | `de_mg` | flared skirt helmet | 15334 | 7666 |

Each uniform is a generic period design painted for this pack. Kit tells the roles apart (a map case, a binoculars case, a holster, a drum magazine pouch), never rank badges or national markings. No weapons are included: the hands are empty fists, and the pistol clips aim an empty hand; the matching guns are sold separately as WW2 Small Arms HD (https://csaf.itch.io/ww2-small-arms-hd).

## The skeleton and the clips

- One humanoid skeleton of 53 joints (`DEF-` names: hips, spine, neck, head, arms, hands, fingers, legs, feet) on every soldier, so a clip plays on any of them and retargets to Godot, Unity Humanoid and Unreal humanoid rigs.
- The 46 animation clips: `A_TPose`, `Crouch_Fwd_Loop`, `Crouch_Idle_Loop`, `Dance_Loop`, `Death01`, `Driving_Loop`, `Fixing_Kneeling`, `Hit_Chest`, `Hit_Head`, `Idle_Loop`, `Idle_Talking_Loop`, `Idle_Torch_Loop`, `Interact`, `Jog_Fwd_Loop`, `Jump_Land`, `Jump_Loop`, `Jump_Start`, `PickUp_Table`, `Pistol_Aim_Down`, `Pistol_Aim_Neutral`, `Pistol_Aim_Up`, `Pistol_Idle_Loop`, `Pistol_Reload`, `Pistol_Shoot`, `Punch_Cross`, `Punch_Enter`, `Punch_Jab`, `Push_Loop`, `Roll`, `Roll_RM`, `Sitting_Enter`, `Sitting_Exit`, `Sitting_Idle_Loop`, `Sitting_Talking_Loop`, `Spell_Simple_Enter`, `Spell_Simple_Exit`, `Spell_Simple_Idle_Loop`, `Spell_Simple_Shoot`, `Sprint_Loop`, `Swim_Fwd_Loop`, `Swim_Idle_Loop`, `Sword_Attack`, `Sword_Attack_RM`, `Sword_Idle`, `Walk_Formal_Loop`, `Walk_Loop`.
- Clips whose names end in `_Loop` are cycles meant to loop (Godot sets them to loop on import; in Unity tick Loop Time on those clips, in Unreal set them to loop in the player); `_RM` clips carry root motion (the hips travel), their twins without `_RM` stay in place. The helmet is skinned to the head and the belt kit to the hips and spine, so they follow every clip.

## Textures

- `_albedo` is sRGB base colour. `_normal` is a tangent-space normal map in the OpenGL convention (green up, as Godot and Blender expect; flip green for DirectX tools). `_orm` packs R occlusion, G roughness, B metal (the glTF and Unreal packing).
- For 1K, point the materials at the `_1k` files (same names otherwise).
- FBX has no slot for a packed occlusion, roughness and metal map, so each FBX links its base colour and normal maps only: plug the matching `_orm` map in yourself (the glTF files carry all three).

## Godot 4

1. Copy `models/` and `godot/` into your project root (they must be `res://models` and `res://godot`).
2. Let Godot import, then open `godot/demo_soldiers.tscn` and run it (F6). Left and Right change the soldier, Up and Down change the clip, Space stops or turns the stand, L switches LOD0 and LOD1.
3. Drag any `models/<id>/<id>.gltf` into a scene. Its AnimationPlayer holds every clip. Godot's glTF importer drops the `_Loop` ending from a clip's name and sets that clip to loop, so `Walk_Loop` plays as `$Soldier/AnimationPlayer.play("Walk")` and `Idle_Loop` as `"Idle"`; every other clip keeps its name (`"Death01"`, `"Pistol_Shoot"`). Blender, Unity and Unreal keep the full names.

## Unity 6

Import a soldier's folder (keep `textures/` beside the FBX, as shipped) and use the FBX with rig type Humanoid (or Generic), or import the glTF with a glTF importer. Unity does not read the `_orm` packing directly: URP's Lit takes metal in R and smoothness in A of its metallic map with occlusion in its own slot, and HDRP's mask map is R metal, G occlusion, B detail mask, A smoothness. Repack `_orm` for the pipeline you use (smoothness = 1 - roughness).

## Unreal Engine 5

Import the glTF (Interchange) or the FBX as a skeletal mesh with its animations. The `_orm` maps already use Unreal's packing (R occlusion, G roughness, B metal); set them to linear (sRGB off). Unreal's normal maps are green down (DirectX): on a `_normal` texture you import yourself, tick Flip Green Channel.

We test every soldier in Godot 4.7 (a blank project, as a buyer installs it) and in Blender 5.2. The Unity and Unreal notes describe those engines' standard importers.

## Licence

Use the models, textures and animations in any number of commercial and non-commercial projects, no attribution required; do not resell or redistribute the files themselves. The full terms are in LICENSE.txt. The bodies were generated by code and the uniforms painted by AI image models (NOTICE.txt names them per soldier); the skeleton and clips are CC0.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
