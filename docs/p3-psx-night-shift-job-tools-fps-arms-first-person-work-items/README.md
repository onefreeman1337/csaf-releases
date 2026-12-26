# Clock In - PSX Night Shift Job Tools + FPS Arms: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Clock In - PSX Night Shift Job Tools + FPS Arms  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/clock-in-psx-night-shift-job-tools-fps-arms  
**Docs published:** 2026-12-26


---

# Clock In - PSX Night Shift Job Tools + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style work items for a night shift at a shop, a diner, a motel or an old building: the scanner and the price gun,
the radio and the flashlight, a clipboard and a log book, an ID badge and a ring of keys, a takeaway coffee and an energy drink, a box
cutter, a wrench and a mop. Every one has an AI painted texture and is ready to drop into a character's hand, plus a rigged pair of
first-person arms in 3 work sleeves that use them. The names are plain descriptions: no shop, brand, logo, real person or
real-world marking.

## What is inside

- **40 work items** in 8 classes: 9 hand-held devices, 2 flashlights, 2 lanterns and work lights, 3 clipboards, log books and order pads, 4 badges, key cards and keys, 4 coffee, cans and flasks, 11 one-handed tools, 5 mops, brooms and long-handled tools.
- **64 to 316 triangles** per item, one texture each at 64 or 128 px. Use nearest filtering (no smoothing):
  the square texels are the PS1 look. Screens, bulbs and lenses are painted glowing into the texture.
- **Attach points**: `grip` at the origin of every item, and `grip_off` where the second hand goes on the 5 long-handled tools.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (clerk, janitor, guard) at 256 px, and
  **40 clips** in 8 styles at 30 frames per second: tool swings and guards, a two-handed mop or broom
  swing, a flashlight pointed and held on a spot, a lantern raised and swung, a clipboard held up with a sheet flip, a badge shown and swiped,
  a drink taken and tossed, and a device raised to read.
- **Formats**: per item `.glb`, `.fbx`, `.obj` + `.mtl` and the texture; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/clockin_attach.gd` (puts an item in a hand in one call, finds `grip_off`) and `shaders/godot_psx.gdshader` (vertex snap,
  affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<item id>/       <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png
models/fps_arms/        fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/         one .blend per item and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                  clockin_attach.gd
shaders/                godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The items

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `ci_barcode_scanner` | Barcode Scanner | instrument | 1 | 92 | 128 px | grip |
| `ci_price_gun` | Price Gun | instrument | 1 | 84 | 128 px | grip |
| `ci_walkie_talkie` | Walkie-Talkie | instrument | 1 | 96 | 128 px | grip |
| `ci_phone_handset` | Cordless Phone Handset | instrument | 1 | 76 | 128 px | grip |
| `ci_tv_remote` | TV Remote | instrument | 1 | 76 | 128 px | grip |
| `ci_delivery_pda` | Parcel Handheld | instrument | 1 | 76 | 128 px | grip |
| `ci_tape_gun` | Tape Gun | instrument | 1 | 116 | 128 px | grip |
| `ci_card_terminal` | Card Terminal | instrument | 1 | 64 | 128 px | grip |
| `ci_spray_bottle` | Spray Bottle | instrument | 1 | 170 | 128 px | grip |
| `ci_flashlight` | Security Flashlight | torch | 1 | 150 | 128 px | grip |
| `ci_work_torch` | Rubber Work Torch | torch | 1 | 226 | 128 px | grip |
| `ci_battery_lantern` | Battery Lantern | lantern | 1 | 148 | 128 px | grip |
| `ci_work_light` | Trouble Light | lantern | 1 | 308 | 128 px | grip |
| `ci_clipboard` | Shift Clipboard | clipboard | 1 | 84 | 128 px | grip |
| `ci_log_book` | Security Log Book | clipboard | 1 | 80 | 128 px | grip |
| `ci_order_pad` | Diner Order Pad | clipboard | 1 | 72 | 128 px | grip |
| `ci_id_badge` | Staff ID Badge | badge | 1 | 68 | 128 px | grip |
| `ci_key_card` | Key Card on a Reel | badge | 1 | 80 | 128 px | grip |
| `ci_motel_key` | Motel Room Key | badge | 1 | 152 | 128 px | grip |
| `ci_key_ring` | Janitor Key Ring | badge | 1 | 316 | 128 px | grip |
| `ci_coffee_cup` | Takeaway Coffee Cup | cup | 1 | 134 | 64 px | grip |
| `ci_coffee_mug` | Diner Coffee Mug | cup | 1 | 152 | 64 px | grip |
| `ci_energy_can` | Energy Drink Can | cup | 1 | 124 | 64 px | grip |
| `ci_thermos` | Steel Thermos | cup | 1 | 120 | 64 px | grip |
| `ci_box_cutter` | Box Cutter | tool1h | 1 | 68 | 64 px | grip |
| `ci_adjustable_wrench` | Adjustable Wrench | tool1h | 1 | 80 | 128 px | grip |
| `ci_screwdriver` | Screwdriver | tool1h | 1 | 110 | 64 px | grip |
| `ci_claw_hammer` | Claw Hammer | tool1h | 1 | 92 | 128 px | grip |
| `ci_spatula` | Griddle Spatula | tool1h | 1 | 64 | 128 px | grip |
| `ci_fryer_basket` | Fryer Basket | tool1h | 1 | 176 | 128 px | grip |
| `ci_dustpan` | Dustpan | tool1h | 1 | 80 | 128 px | grip |
| `ci_plunger` | Plunger | tool1h | 1 | 102 | 128 px | grip |
| `ci_toilet_brush` | Toilet Brush | tool1h | 1 | 278 | 64 px | grip |
| `ci_crowbar` | Crowbar | tool1h | 1 | 92 | 128 px | grip |
| `ci_kitchen_tongs` | Kitchen Tongs | tool1h | 1 | 106 | 64 px | grip |
| `ci_mop` | Wet Mop | tool2h | 2 | 282 | 128 px | grip, grip_off |
| `ci_push_broom` | Push Broom | tool2h | 2 | 88 | 128 px | grip, grip_off |
| `ci_corn_broom` | Corn Broom | tool2h | 2 | 76 | 128 px | grip, grip_off |
| `ci_snow_shovel` | Snow Shovel | tool2h | 2 | 84 | 128 px | grip, grip_off |
| `ci_pool_net` | Pool Skimmer Net | tool2h | 2 | 184 | 128 px | grip, grip_off |

## Putting an item in a hand

Every item's **origin is the centre of the place the fist closes on**, and a node named `grip` sits there. In the item's own space (glTF,
Godot, Unity) a tool stands along **+Y** from the fist (in Blender: +Z) with its working edge or face toward **+X**, so one mount fits
everything. Devices stand up out of the fist with their face toward the camera; the lantern and the work light hang below the fist from
their handle; the clipboard, the log book and the order pad are held from behind in the LEFT hand.

**Godot 4:**

```gdscript
var Attach = load("res://godot/clockin_attach.gd")
var tool = load("res://models/ci_claw_hammer/ci_claw_hammer.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", tool, Attach.FPS_GRIP_R)   # the first-person arms below
var mop = load("res://models/ci_mop/ci_mop.glb").instantiate()
var second: Node3D = Attach.off_hand(mop)                        # where the left hand goes on a long-handled tool
var board = load("res://models/ci_clipboard/ci_clipboard.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.L", board, Attach.FPS_GRIP_L)  # boards and books are held in the left hand
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the item so it follows the hand's
thumb side and its knuckles, with the grip in the closed fist.

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the item a child of the hand bone (a socket in Unreal), move it so its origin sits in
the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the item to
`DEF-hand.R` (boards and books: `DEF-hand.L`). To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap
the material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `badge` | `badge_draw`, `badge_idle`, `badge_inspect`, `badge_present`, `badge_swipe` |
| `clipboard` | `clipboard_draw`, `clipboard_flip`, `clipboard_idle`, `clipboard_inspect`, `clipboard_raise` |
| `cup` | `cup_draw`, `cup_drink`, `cup_idle`, `cup_inspect`, `cup_throw` |
| `instrument` | `instrument_draw`, `instrument_idle`, `instrument_inspect`, `instrument_look`, `instrument_show` |
| `lantern` | `lantern_draw`, `lantern_idle`, `lantern_inspect`, `lantern_raise`, `lantern_swing` |
| `tool1h` | `tool1h_block`, `tool1h_draw`, `tool1h_idle`, `tool1h_inspect`, `tool1h_swing` |
| `tool2h` | `tool2h_block`, `tool2h_draw`, `tool2h_idle`, `tool2h_inspect`, `tool2h_swing` |
| `torch` | `torch_draw`, `torch_idle`, `torch_inspect`, `torch_point`, `torch_shine` |

Which items use which style:

- hand-held devices: `instrument`
- flashlights: `torch`
- lanterns and work lights: `lantern`
- clipboards, log books and order pads: `clipboard`
- badges, key cards and keys: `badge`
- coffee, cans and flasks: `cup`
- one-handed tools: `tool1h`
- mops, brooms and long-handled tools: `tool2h`

What the clips do: `idle` is a slow breathing sway (loop it), `draw` brings the item up from below the view and `inspect` turns it to
show each side. In `tool1h` and `tool2h` `swing` is the work stroke or a blow and `block` holds the tool across the view as a guard; in
`tool2h` both hands hold the handle (the second hand at `grip_off`). `torch_point` flicks the flashlight forward at frame 10 and holds it;
`torch_shine` holds it out at the centre of the view with a small tremor (loop frames 10 to 42 while the beam is on). `lantern_raise` holds
the lamp up, `lantern_swing` swings it. The boards are held up in the LEFT hand with the face toward the view: `clipboard_raise` brings the
board to the middle of the view and `clipboard_flip` brings the right hand to its right edge and sweeps it to the left (a sheet flip
gesture). `badge_present` holds the badge or key up high at the centre with a small push forward (show it to a camera or a door), and
`badge_swipe` sweeps it right to left across the view and back (a reader swipe). `cup_drink` brings the drink up under the view and tips it
toward the camera, held from frame 18 to 30; `cup_throw` tosses it over the shoulder and lets go at frame 13 (hide the held mesh there).
The `instrument` style is for the hand-held devices: `look` raises the device toward the eye, `show` holds it up at the middle of the view
(read a screen, aim a scanner) and `inspect` turns it. In the one-handed styles the other hand rests low and comes up only when a clip needs
it. Each style was posed on one representative item of its class, so on a much longer or shorter one the hands can sit a few centimetres
off.

**What is not included:** the items are single meshes, so cords, keys, lanyards and triggers do not move on their own, the books do not
open, and the screens and lights are painted, not live. No light, beam, particle or sound ships.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the item's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender. Every texture is an AI painting made over the model's own silhouette and projected back onto the mesh: all 50 by OpenAI's image model.
The items have descriptive names; no shop, brand, logo, real person or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
