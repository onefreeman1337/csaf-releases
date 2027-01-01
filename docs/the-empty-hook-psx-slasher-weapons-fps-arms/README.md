# The Empty Hook: 40 PSX Slasher Weapons + FPS Arms: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** The Empty Hook: 40 PSX Slasher Weapons + FPS Arms  
**Engine:** Any 3D engine (GLB, FBX and OBJ)  
**Store page:** https://csaf.itch.io/the-empty-hook-psx-slasher-weapons-fps-arms  
**Docs published:** 2027-01-01


---

# The Empty Hook - PSX Slasher Weapons + FPS Arms

Core Systems Asset Factory · version 1.0.0

Low poly PlayStation 1 style survival horror weapons from the farmhouse kitchen, the barn, the garage and the sports shed: 40
pieces (knives and blades, stabbing tools, one-handed tools, long farm tools, two-handed axes and hammers, bats and clubs, power tools, hooks), each in 3 states (clean, bloody, rusted),
every one ready to drop into a character's hand, plus a rigged pair of first-person arms in 3 looks (butcher, flannel, bandaged)
that slash, stab, swing and saw with them. The names are plain descriptions: no real maker, model name, brand or franchise.

## What is inside

- **40 weapons** in 8 classes: 13 knives and blades, 4 stabbing tools, 6 one-handed tools, 3 long farm tools, 4 two-handed axes and hammers, 6 bats and clubs, 2 power tools, 2 hooks.
- **3 states per weapon** (clean, bloody, rusted): the baked texture is the clean one and `textures/<id>_bloody.png` and
  `textures/<id>_rusted.png` sit beside it on the same UVs (80 state textures). Blood gathers at the business end and thins out
  toward the handle; rust takes the bare steel and dulls the rest.
- **52 to 384 triangles** per piece, one texture per state at 128 px. Use nearest filtering (no
  smoothing): the square texels are the PS1 look.
- **Attach points**: `grip` at the origin of every piece and `grip_off` where the second hand goes on the 15 two-handed pieces.
- **First-person arms**: 324 triangles, 9 bones, 3 skins (butcher, flannel, bandaged) at 256 px, and
  **40 clips** in 8 styles at 30 frames per second.
- **Formats**: per piece `.glb`, `.fbx`, `.obj` + `.mtl` and the textures; the arms as one `.glb` per skin (`fps_arms_skin0.glb`
  carries all 40 clips, skins 1 to 2 carry the mesh and rig), `fps_arms.fbx` (with the clips) and `fps_arms.obj`. Blender sources for
  everything in `blender_source/`.
- **Godot 4**: `godot/empty_hook_attach.gd` (puts a piece in a hand in one call, finds its `grip_off`, switches its state) and
  `shaders/godot_psx.gdshader` (vertex snap, affine texture warp, 15-bit colour, dither, fog).

## Folders

```
models/<weapon id>/   <id>.glb  <id>.fbx  <id>.obj  <id>.mtl  textures/<id>.png  textures/<id>_bloody.png  textures/<id>_rusted.png
models/fps_arms/      fps_arms_skin0.glb  fps_arms_skin1.glb  fps_arms_skin2.glb  fps_arms.fbx  fps_arms.obj  textures/fps_arms_skinN.png
blender_source/       one .blend per weapon and fps_arms.blend (kept outside models/ so Godot does not try to import them)
godot/                empty_hook_attach.gd
shaders/              godot_psx.gdshader
```

Copy `models/` (and `godot/`, `shaders/` for Godot) into your project.

## The weapons

| id | name | class | hands | triangles | texture | attach nodes |
| --- | --- | --- | --- | --- | --- | --- |
| `eh_meat_cleaver` | Meat Cleaver | blade1h | 1 | 52 | 128 px | grip |
| `eh_carving_knife` | Carving Knife | blade1h | 1 | 120 | 128 px | grip |
| `eh_boning_knife` | Boning Knife | blade1h | 1 | 120 | 128 px | grip |
| `eh_bread_knife` | Bread Knife | blade1h | 1 | 212 | 128 px | grip |
| `eh_ice_pick` | Ice Pick | stab | 1 | 90 | 128 px | grip |
| `eh_kitchen_shears` | Kitchen Shears | blade1h | 1 | 236 | 128 px | grip |
| `eh_meat_tenderiser` | Meat Tenderiser | tool1h | 1 | 272 | 128 px | grip |
| `eh_straight_razor` | Straight Razor | blade1h | 1 | 64 | 128 px | grip |
| `eh_letter_opener` | Letter Opener | stab | 1 | 142 | 128 px | grip |
| `eh_broken_bottle` | Broken Bottle | blade1h | 1 | 150 | 128 px | grip |
| `eh_sickle` | Sickle | blade1h | 1 | 124 | 128 px | grip |
| `eh_grass_scythe` | Grass Scythe | polearm | 2 | 100 | 128 px | grip, grip_off |
| `eh_pitchfork` | Pitchfork | polearm | 2 | 112 | 128 px | grip, grip_off |
| `eh_hay_hook` | Hay Hook | stab | 1 | 104 | 128 px | grip |
| `eh_billhook` | Billhook | blade1h | 1 | 72 | 128 px | grip |
| `eh_splitting_maul` | Splitting Maul | hafted2h | 2 | 70 | 128 px | grip, grip_off |
| `eh_brush_machete` | Brush Machete | blade1h | 1 | 120 | 128 px | grip |
| `eh_sledgehammer` | Sledgehammer | hafted2h | 2 | 76 | 128 px | grip, grip_off |
| `eh_fire_axe` | Fire Axe | hafted2h | 2 | 98 | 128 px | grip, grip_off |
| `eh_pick_handle` | Pick Handle | bat | 2 | 84 | 128 px | grip, grip_off |
| `eh_pipe_wrench` | Pipe Wrench | tool1h | 1 | 76 | 128 px | grip |
| `eh_tyre_iron` | Tyre Iron | tool1h | 1 | 120 | 128 px | grip |
| `eh_hand_saw` | Hand Saw | blade1h | 1 | 60 | 128 px | grip |
| `eh_bow_saw` | Bow Saw | blade1h | 1 | 132 | 128 px | grip |
| `eh_bolt_cutter` | Bolt Cutter | hafted2h | 2 | 116 | 128 px | grip, grip_off |
| `eh_chainsaw` | Chainsaw | chainsaw | 2 | 384 | 128 px | grip, grip_off |
| `eh_hedge_trimmer` | Hedge Trimmer | chainsaw | 2 | 372 | 128 px | grip, grip_off |
| `eh_fire_poker` | Fire Poker | tool1h | 1 | 104 | 128 px | grip |
| `eh_meat_hook` | Meat Hook | hook | 1 | 102 | 128 px | grip |
| `eh_chain_hook` | Hook on a Chain | hook | 1 | 354 | 128 px | grip |
| `eh_cattle_prod` | Cattle Prod | stab | 1 | 96 | 128 px | grip |
| `eh_trophy_antler` | Trophy Antler | blade1h | 1 | 324 | 128 px | grip |
| `eh_baseball_bat` | Baseball Bat | bat | 2 | 140 | 128 px | grip, grip_off |
| `eh_nail_bat` | Nail Bat | bat | 2 | 260 | 128 px | grip, grip_off |
| `eh_barbed_club` | Barbed Wire Club | bat | 2 | 304 | 128 px | grip, grip_off |
| `eh_golf_club` | Golf Club | bat | 2 | 80 | 128 px | grip, grip_off |
| `eh_hockey_stick` | Hockey Stick | bat | 2 | 68 | 128 px | grip, grip_off |
| `eh_boat_oar` | Boat Oar | polearm | 2 | 84 | 128 px | grip, grip_off |
| `eh_lead_pipe` | Lead Pipe | tool1h | 1 | 112 | 128 px | grip |
| `eh_candlestick` | Candlestick | tool1h | 1 | 196 | 128 px | grip |

## Putting a weapon in a hand

Every piece's **origin is the centre of its main grip**, and a node named `grip` sits there. In the piece's own space (glTF, Godot,
Unity) a blade, a hammer or a tool stands along **+Y** from the fist with the edge or face toward **+X** (in Blender: +Z and +X), so one
mount fits everything. The two hooks hang **down** from the fist (-Y).

**Godot 4:**

```gdscript
var Attach = load("res://godot/empty_hook_attach.gd")
var blade = load("res://models/eh_meat_cleaver/eh_meat_cleaver.glb").instantiate()
Attach.attach(skeleton, "DEF-hand.R", blade, Attach.FPS_GRIP_R)     # the first-person arms below
Attach.set_state(blade, "eh_meat_cleaver", "bloody")                   # "clean", "bloody" or "rusted"
var axe = load("res://models/eh_fire_axe/eh_fire_axe.glb").instantiate()
var second: Node3D = Attach.off_hand(axe)                         # where the left hand goes on a two-handed piece
```

`attach()` adds a `BoneAttachment3D` on the bone and a `WeaponMount` node whose transform turns the piece so its handle follows the
hand's thumb side and its edge the knuckles, with the grip in the closed fist. `set_state()` swaps the texture on every surface of the
piece (the imported material or the PSX shader's `albedo`).

**Our PSX character packs** use the same hand bones (`DEF-hand.R` / `DEF-hand.L`): pass `Attach.CHARACTER_GRIP_R` or `_L`. The
grip offset was measured on one body, so nudge it a few millimetres if a different body's hand closes elsewhere.

**Any other rig (Unity, Unreal, your own):** make the piece a child of the hand bone (a socket in Unreal), move it so its origin sits in
the palm, and rotate it until +Y follows the direction the fingers wrap around and +X points where the knuckles point. For a state, set
the material's base colour texture to `textures/<id>_bloody.png` or `textures/<id>_rusted.png`.

## The first-person arms

`FPS_Rig` has 9 bones: `fps_camera`, and `DEF-shoulder`, `DEF-upper_arm`, `DEF-forearm`, `DEF-hand` for each side (`.L`, `.R`).
The arms were animated for a camera at the rig's origin looking forward (Godot: -Z, Blender: +Y). In Godot, instance
`fps_arms_skin0.glb` as a child of your `Camera3D` at the origin, play a clip on its `AnimationPlayer`, and attach the piece to
`DEF-hand.R`. To change skin, use `fps_arms_skin1.glb` / `fps_arms_skin2.glb` and copy the clips across, or swap the
material's texture to `textures/fps_arms_skin1.png` / `textures/fps_arms_skin2.png` (all 3 share one UV layout).

| style | clips |
| --- | --- |
| `bat` | `bat_block`, `bat_draw`, `bat_idle`, `bat_inspect`, `bat_swing` |
| `blade1h` | `blade1h_block`, `blade1h_draw`, `blade1h_idle`, `blade1h_inspect`, `blade1h_swing` |
| `chainsaw` | `chainsaw_block`, `chainsaw_cut`, `chainsaw_draw`, `chainsaw_idle`, `chainsaw_inspect` |
| `hafted2h` | `hafted2h_block`, `hafted2h_draw`, `hafted2h_idle`, `hafted2h_inspect`, `hafted2h_swing` |
| `hook` | `hook_draw`, `hook_idle`, `hook_inspect`, `hook_lift`, `hook_swing` |
| `polearm` | `polearm_block`, `polearm_draw`, `polearm_idle`, `polearm_inspect`, `polearm_swing` |
| `stab` | `stab_block`, `stab_draw`, `stab_idle`, `stab_inspect`, `stab_stab` |
| `tool1h` | `tool1h_block`, `tool1h_draw`, `tool1h_idle`, `tool1h_inspect`, `tool1h_swing` |

Which weapons use which style:

- `blade1h`: Meat Cleaver, Carving Knife, Boning Knife, Bread Knife, Kitchen Shears, Straight Razor, Broken Bottle, Sickle, Billhook, Brush Machete, Hand Saw, Bow Saw, Trophy Antler
- `stab`: Ice Pick, Letter Opener, Hay Hook, Cattle Prod
- `tool1h`: Meat Tenderiser, Pipe Wrench, Tyre Iron, Fire Poker, Lead Pipe, Candlestick
- `polearm`: Grass Scythe, Pitchfork, Boat Oar
- `hafted2h`: Splitting Maul, Sledgehammer, Fire Axe, Bolt Cutter
- `bat`: Pick Handle, Baseball Bat, Nail Bat, Barbed Wire Club, Golf Club, Hockey Stick
- `chainsaw`: Chainsaw, Hedge Trimmer
- `hook`: Meat Hook, Hook on a Chain

What the clips do: `idle` is a slow breathing sway (loop it), `draw` brings the piece up from below the view and `inspect` turns it to
show each side.
In `blade1h` and `tool1h` `swing` is a slashing blow and `block` holds the piece across the view as a guard.
In `stab` the attack is `stab_stab`: the point is drawn back low, driven into the middle of the view, held and pulled out.
In `hafted2h` and `bat` both hands hold the handle (the second at `grip_off`, above the first) and `swing` comes down from over the shoulder.
In `polearm` the swing is a thrust with the head pointed into the view; `chainsaw` uses the same hold with the second fist on the top handle and names the thrust `cut`.
The hooks hang under the fist from their grip: `hook_lift` raises the hook to the middle of the view and `hook_swing` swings it across.
In the one-handed styles the other hand rests low. Each style was posed on one representative piece of its class, so on a much
longer or shorter one the second hand can sit a few centimetres off its `grip_off`.

**What is not included:** the pieces are single meshes, so shear blades, saw chains, trimmer teeth and the hook's chain do not move on
their own. No sound, spark, smoke, blood spray, decal or particle ships; the states are textures, not effects.

## The PS1 look in Godot

Apply `shaders/godot_psx.gdshader` as a `ShaderMaterial` (material override) and set `albedo` to the piece's texture. Parameters:
`snap_resolution` (vertex snapping grid), `affine_strength` (texture warp), `colour_levels` (32 = 15-bit colour), `dither`, `fog_colour`,
`fog_start`, `fog_end`, `brightness`. In Unity or Unreal, set the textures to Point / Nearest filtering with no mipmaps for the same
crisp texels.

## Licence

Use in any number of commercial and non-commercial games and projects, no attribution, no royalty. Do not resell or redistribute the
files themselves as assets. Full text: `LICENSE.txt`.

## How this was made (AI disclosure)

Everything in this pack is AI-generated. The meshes, the arms, their rig and their clips were built by scripts an AI system wrote, in
Blender. Every clean texture is an AI painting made over the model's own silhouette and projected back onto the mesh: 14 by OpenAI's image model and 32 by FLUX.2 (Black Forest Labs, through Cloudflare Workers AI).
The bloody and rusted states are made from the clean texture by our own script (3D noise placed on the mesh), not painted.
The pieces carry plain descriptive names; no real maker, model name, brand, franchise, real person or real-world marking is used.
No third-party models, textures or animations are included.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
