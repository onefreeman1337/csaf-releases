# WW2 Small Arms HD - 25 Game-Ready 1940s Guns, 2K PBR, 130+ Working Parts and an Action Clip Set per Gun: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** WW2 Small Arms HD - 25 Game-Ready 1940s Guns, 2K PBR, 130+ Working Parts and an Action Clip Set per Gun  
**Engine:** Any 3D engine (GLB, FBX and OBJ)  
**Docs published:** 2027-01-01


---

# WW2 Small Arms HD

25 game-ready small arms of the 1940s era, generic designs with no names, brands, proof marks or emblems, at the higher-resolution class: one baked 2K PBR texture set per gun (base colour, normal, packed occlusion-roughness-metal) with 1K copies, 2468 to 6344 triangles each. Every moving part (91 on the 25 guns: triggers, bolts, magazines, hammers, bipods, slides, barrels, bayonets, covers, cranks, cylinders, feed covers and more) is its own node on its true pivot, and every gun carries its own animation clips (132 in all) and socket nodes for hands, muzzle flash and ejection. A Godot 4 demo browses every gun and plays its clips.

## What is inside

- 25 guns, each in its own folder `models/<gun>/`: `<gun>.gltf` + `.bin` (glTF 2.0, all clips inside), `<gun>.fbx` (the same rig and clips), and `textures/` with `<gun>_albedo_2k.png`, `<gun>_normal_2k.png`, `<gun>_orm_2k.png` and their `_1k` copies (150 PNG files).
- 21 LOD1 meshes, one for every gun over 3000 triangles: `models/<gun>/<gun>_lod1.gltf` (about half the triangles, the same parts, sockets, clips and textures).
- 91 moving parts, 132 clips and 121 sockets in all; the tables below list them per gun.
- `blender_source/<gun>.blend` for every gun: the game mesh, its armature and every clip as an action, textures linked by relative path.
- `godot/demo_guns.tscn`: the gun browser (Godot 4).

## How a gun is built

Axes are glTF and Godot axes: Y up, the muzzle points along +X and the gun's RIGHT side faces +Z. The origin sits at the trigger face. Sizes are real world scale in metres.

- The root node is the gun's armature: one bone per moving part (a part that rides on another part is that part's child bone). Each part's mesh is parented to its bone, so a clip moves the bones and the meshes follow. The body is one mesh on the root.
- Every clip keys every part bone on its first frame, so any clip can be played from any pose. Clips run at 30 frames a second; `idle` holds the rest pose.
- Clip names used across the pack: `break`, `close`, `cock`, `cover_close`, `cover_open`, `cycle`, `deploy`, `empty`, `fire`, `fold`, `idle`, `mag_swap`, `pump`, `reload`, `unfold`. Not every gun has every clip; each gun's own list is in its table row.
  - `break`: a hinged action opened.
  - `close`: a hinged action shut.
  - `cock`: the hammer drawn back to full cock.
  - `cover_close`: the feed cover shut.
  - `cover_open`: the feed cover lifted.
  - `cycle`: working the action by hand (a bolt lifted, drawn back and closed, or a cocking handle drawn back).
  - `deploy`: a bayonet or bipod swung out.
  - `empty`: the action locks open after the last shot and holds there (play it after `fire`).
  - `fire`: one shot: the trigger, and on a self-loading gun the action running back and forward.
  - `fold`: folding away: the stock, or a bayonet or bipod back to its stowed place.
  - `idle`: the rest pose.
  - `mag_swap`: the magazine out and a fresh one in.
  - `pump`: the slide racked back and forward.
  - `reload`: loading: the magazine, clip or rounds go in and the action closes.
  - `unfold`: a folded stock swung back out.
- Sockets are empty nodes named `socket_<name>`: `socket_belt_in`, `socket_bipod`, `socket_carry`, `socket_eject`, `socket_grip`, `socket_muzzle`, `socket_shoulder`, `socket_support`. `grip` is where the firing hand holds the gun, `support` the other hand, `muzzle` the end of the bore (spawn the flash here, facing +X), `eject` the ejection port, `shoulder` the butt (every gun with a stock). Each gun has only the sockets it needs.

## Textures

- `_albedo` is sRGB base colour. `_normal` is a tangent-space normal map in the OpenGL convention (green up, as Godot and Blender expect; flip green for DirectX tools). `_orm` packs R occlusion, G roughness, B metal (the glTF and Unreal packing).
- Finishes are our own: blued steel, parkerised steel, black enamel, brushed steel, olive drab paint, oiled walnut and beech, bakelite, black checkered grips, brass, leather, webbing and lens glass, with edge wear and cavity grime baked in. For 1K, point the materials at the `_1k` files (same names otherwise).
- FBX has no slot for a packed occlusion, roughness and metal map, so each FBX links its base colour and normal maps only: plug the matching `_orm` map in yourself (the glTF files carry all three).

## Godot 4

1. Copy `models/` and `godot/` into your project root (they must be `res://models` and `res://godot`).
2. Let Godot import, then open `godot/demo_guns.tscn` and run it (F6). Left and Right change the gun, keys 1 to 9 play its clips (the label lists them), Space stops or turns the stand, L switches LOD0 and LOD1.
3. Drag any `models/<gun>/<gun>.gltf` into a scene. Its AnimationPlayer holds the clips: `$Gun/AnimationPlayer.play("fire")`. Attach a muzzle flash or a hand to a `socket_*` node.

## Unity 6

Import a gun's folder (keep `textures/` beside the FBX, as shipped) and use the FBX with rig type Generic, or import the glTF with a glTF importer. The clips import as animation clips on the gun's hierarchy. Unity does not read the `_orm` packing directly: URP's Lit takes metal in R and smoothness in A of its metallic map with occlusion in its own slot, and HDRP's mask map is R metal, G occlusion, B detail mask, A smoothness. Repack `_orm` for the pipeline you use (smoothness = 1 - roughness).

## Unreal Engine 5

Import the glTF (Interchange) or the FBX. The `_orm` maps already use Unreal's packing (R occlusion, G roughness, B metal); set them to linear (sRGB off). Unreal's normal maps are green down (DirectX): on a `_normal` texture you import yourself, tick Flip Green Channel.

We test every gun in Godot 4.7 (a blank project, as a buyer installs it) and in Blender 5.2. The Unity and Unreal notes describe those engines' standard importers.

## Every gun

### Rifles and carbines

| gun | what it is | triangles | moving parts | clips |
| --- | --- | --- | --- | --- |
| `bolt_rifle` | Bolt-action rifle, long | 4256 (LOD1 2128) | bolt, trigger | idle, fire, cycle, reload |
| `bolt_carbine` | Bolt-action carbine, folding bayonet | 3892 (LOD1 1946) | bolt, trigger, bayonet | idle, fire, cycle, reload, deploy, fold |
| `semi_rifle` | Semi-automatic service rifle | 4504 (LOD1 2252) | oprod, trigger, bolt | idle, fire, empty, reload |
| `sniper` | Bolt-action sniper rifle, telescopic sight | 6344 (LOD1 3172) | bolt, trigger | idle, fire, cycle, reload |
| `assault_rifle` | Assault rifle, curved magazine | 3844 (LOD1 1922) | bolt, trigger, magazine | idle, fire, cycle, reload, empty |
| `auto_rifle` | Automatic rifle, folding bipod | 4132 (LOD1 2066) | bolt, trigger, magazine, bipod_r, bipod_l | idle, fire, cycle, reload, empty, deploy, fold |
| `boxmag_rifle` | Bolt-action rifle, box magazine, nose cap | 3996 (LOD1 1998) | bolt, trigger, magazine | idle, fire, cycle, reload, mag_swap |
| `light_carbine` | Light semi-automatic carbine | 3280 (LOD1 1640) | slide, trigger, bolt, magazine | idle, fire, reload, empty |
| `brake_rifle` | Semi-automatic rifle, muzzle brake | 5436 (LOD1 2718) | bolt, trigger, magazine | idle, fire, reload, empty |
| `at_rifle` | Anti-tank rifle, single shot | 5128 (LOD1 2564) | bolt, trigger, bipod_r, bipod_l | idle, fire, cycle, reload, deploy, fold |

### Submachine guns

| gun | what it is | triangles | moving parts | clips |
| --- | --- | --- | --- | --- |
| `smg_stamped` | Stamped submachine gun, folding stock | 4148 (LOD1 2074) | bolt, trigger, magazine, stock | idle, fire, cycle, reload, fold, unfold |
| `drum_smg` | Submachine gun, drum magazine | 4288 (LOD1 2144) | bolt, trigger, magazine | idle, fire, cycle, reload, empty |
| `finned_smg` | Submachine gun, finned barrel, vertical foregrip | 4392 (LOD1 2196) | bolt, trigger, magazine | idle, fire, cycle, reload, empty |
| `side_smg` | Submachine gun, side magazine, skeleton stock | 4276 (LOD1 2138) | bolt, trigger, magazine | idle, fire, cycle, reload, empty |
| `wire_stock_smg` | Submachine gun, wide tube, wire stock | 3196 (LOD1 1598) | crank, trigger, magazine, cover, bolt | idle, fire, cycle, reload, empty, cock, cover_open, cover_close |

### Pistols and revolvers

| gun | what it is | triangles | moving parts | clips |
| --- | --- | --- | --- | --- |
| `service_pistol` | Service pistol, single action | 2928 | slide, hammer, trigger, magazine | idle, fire, reload, empty |
| `toggle_pistol` | Toggle-lock pistol | 3012 (LOD1 1506) | receiver, trigger, toggle_front, toggle_rear, magazine | idle, fire, reload, empty |
| `revolver` | Top-break revolver | 3372 (LOD1 1686) | barrel, trigger, cylinder, hammer | idle, fire, break, close, reload |
| `da_pistol` | Double-action pistol, open slide | 2664 | slide, hammer, trigger, magazine | idle, fire, reload, empty |
| `boxmag_pistol` | Box-magazine pistol, round handle | 2468 | bolt, trigger, hammer | idle, fire, reload, empty |
| `flare_pistol` | Signal flare pistol, break-open | 2648 | barrel, trigger, hammer | idle, fire, cock, break, close, reload |

### Machine guns

| gun | what it is | triangles | moving parts | clips |
| --- | --- | --- | --- | --- |
| `lmg_top` | Light machine gun, top magazine, bipod | 4980 (LOD1 2490) | bolt, trigger, magazine, bipod_r, bipod_l | idle, fire, cycle, reload, empty, deploy, fold |
| `pan_lmg` | Light machine gun, pan magazine, bipod | 5220 (LOD1 2610) | bolt, trigger, magazine, bipod_r, bipod_l | idle, fire, cycle, reload, empty, deploy, fold |
| `belt_mg` | Belt-fed machine gun, bipod | 5372 (LOD1 2686) | bolt, trigger, bipod_r, bipod_l, feed_cover | idle, fire, cycle, reload, cover_open, cover_close, deploy, fold |

### Shotguns

| gun | what it is | triangles | moving parts | clips |
| --- | --- | --- | --- | --- |
| `trench_shotgun` | Pump-action trench shotgun, heat shield | 3836 (LOD1 1918) | pump, trigger, hammer | idle, fire, pump, reload, empty |

`sniper` is the long bolt-action rifle (`bolt_rifle`) with a telescopic sight and its own textures, counted as its own gun.

## Licence

Use the models and textures in any number of commercial and non-commercial projects, no attribution required; do not resell or redistribute the files themselves. The full terms are in LICENSE.txt. Every model and every texture was made by code an AI system wrote (NOTICE.txt says how); no AI image model and no third-party texture was used.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
