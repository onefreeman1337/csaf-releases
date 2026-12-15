# Grimewall: 132 PSX Horror Textures and 12 Skyboxes — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Grimewall: 132 PSX Horror Textures and 12 Skyboxes  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Store page:** https://csaf.itch.io/grimewall-psx-horror-textures  
**Docs published:** 2026-12-15


---

# Grimewall: PSX Horror Textures + Skyboxes

132 seamless tileable PS1-style horror textures, 24 door and wall panels, 24 cut-out decals and
12 cube-map skyboxes, with Godot 4 materials, a PSX surface shader, a PSX sky shader and a demo scene.
Version 1.0.1. By Core Systems Asset Factory.

## What is inside

| set | kind | count | for example |
| --- | --- | --- | --- |
| Plaster and wallpaper | seamless, tiles both ways | 12 | peeling hospital green, yellowed and damask wallpaper, padded cell, star nursery paper |
| Brick and block | seamless, tiles both ways | 12 | red, soot-black, painted, cinder block, sewer, glazed tunnel, herringbone |
| Concrete | seamless, tiles both ways | 12 | bare poured, rust-stained, oil-stained, sprayed tunnel, precast panels, scorched |
| Ceramic tile | seamless, tiles both ways | 12 | bathroom, hospital green, checkerboard, pool mosaic, hexagon, morgue, subway |
| Floors and carpet | seamless, tiles both ways | 12 | linoleum, motel and hotel carpet, rubber studs, terrazzo, parquet, checker lino |
| Wood | seamless, tiles both ways | 12 | floorboards, rotten planks, panelling, shiplap, charred, log wall, crate slats, barn |
| Metal | seamless, tiles both ways | 12 | riveted plate, diamond plate, corrugated, grating, galvanized, perforated, copper |
| Ceilings | seamless, tiles both ways | 12 | drop ceiling, pressed tin, popcorn, beams, conduit concrete, insulation |
| Grime and organic | seamless, tiles both ways | 12 | black mould, flesh, dried blood, slime, roots, moss, cobwebs, ossuary, ooze |
| Outdoor ground | seamless, tiles both ways | 12 | dead leaves, mud, gravel, asphalt, dead grass, snow, cobbles, ash, swamp, pine needles |
| Stone | seamless, tiles both ways | 12 | crypt blocks, flagstones, cave rock, marble, dry stone, gothic tracery, catacomb niches |
| Doors | single panel (not tiling) | 12 | peeling white, security, church, apartment, cell, barn, morgue, fire exit, boarded up |
| Signs and wall panels | single panel (not tiling) | 12 | fuse box, vent, night window, barred window, biohazard, exit pictogram, control panel, stained glass |
| Decals | cut-out, 1-bit alpha | 24 | blood, handprints, mould, bullet holes, footprints ... |
| Skyboxes | cube map, six faces | 12 | blood sunset, foggy town, pine night, toxic haze ... |

- `textures/128x128/<set>/<id>.png` - every texture at 128 x 128 (up to 32 colours from the 15-bit RGB555 range, indexed PNG).
- `textures/64x64/<set>/<id>.png` - the same texture at 64 x 64 (up to 16 colours) for distant or low-budget surfaces.
- Doors and panels are square 128 px pictures painted to fill the frame. Map a door on a door-shaped quad (about
  1 m x 2 m, UV 0..1) and it stretches to door proportions, the way PS1 games used square texture pages.
- `decals/128x128/<id>.png` and `decals/64x64/<id>.png` - RGBA with alpha that is fully on or fully off.
- `skyboxes/<id>/px.png nx.png py.png ny.png pz.png nz.png` - six 256 x 256 faces per sky (+X, -X, +Y, -Y, +Z, -Z,
  the OpenGL / Godot cube-map order). Nothing in the pack is larger than 256 px. Each sky's painting covers 180 degrees
  and is shown twice around the horizon: the face ahead matches the face behind, and the left face matches the right, so
  a landmark on the horizon appears in both directions.
- `shaders/godot_psx_surface.gdshader` - vertex snapping, affine texture mapping, nearest filtering, 15-bit colour with
  ordered dither, distance fog, `uv_scale` (repeat a texture across a face) and `alpha_cutout` (decals).
- `shaders/godot_psx_sky.gdshader` - the sky shader (nearest-filtered cube map, 15-bit colour).
- `shaders/godot_psx.gdshader` - the shader our PSX character packs use, so characters and rooms match.
- `godot/materials/<set>/<id>.tres` - one ready ShaderMaterial per texture and decal (180 in all).
- `godot/grimewall_sky.gd` + `godot/grimewall_sky_node.gd` - build a Godot Sky from a skybox id.
- `project.godot` + `godot/demo.tscn` - open this folder in Godot 4 and press Play: every texture on geometry, every
  decal, every sky, and three rooms built from the pack. Left / Right steps through the views.

## Godot 4 (tested in Godot 4.7.2)

1. Copy `textures/`, `decals/`, `skyboxes/`, `shaders/` and `godot/` into your project (keep the folder names, the
   materials point at `res://textures/...`), or open this folder as a project to see the demo first.
2. Drag a material from `godot/materials/` onto a MeshInstance3D. Set `uv_scale` to repeat it (a 4 m wall with
   `uv_scale` (2, 1.5) shows the texture every 2 m). Decal materials have `alpha_cutout` on: put them on a quad a
   centimetre in front of a wall or floor.
   Split each floor or wall quad into cells of about 1 metre: on a QuadMesh or PlaneMesh set Subdivide Width and
   Subdivide Depth to the size in metres minus one (a 4 m x 3 m wall: 3 and 2). The PSX surface shader maps a texture
   affinely across each triangle, so one big quad seen close up or at an angle smears it.
3. Sky: add a WorldEnvironment, attach `godot/grimewall_sky_node.gd`, type a sky id (for example `gw_sky_01`).
   From code: `$WorldEnvironment.environment = GrimewallSky.make_environment("gw_sky_01")`.
4. Import settings: `project.godot` here sets Lossless compression and no mipmaps for every texture. In your own
   project select the textures and set Compress > Mode = Lossless; the shaders already sample with nearest filtering.

## Unity 6 and Unreal 5 (import notes)

- **Unity:** import the PNGs, set Filter Mode = Point (no filter), Compression = None, Generate Mip Maps off, Wrap
  Mode = Repeat. Decals: Alpha Is Transparency on and an alpha-clip (cutout) material. Skies: Assets > Create >
  Legacy > Cubemap, then put `px nx py ny pz nz` into the Right (+X), Left (-X), Top (+Y), Bottom (-Y), Front (+Z)
  and Back (-Z) slots, and use the cubemap in a Skybox/Cubemap material.
- **Unreal 5:** import the PNGs, set Filter = Nearest, Compression = UserInterface2D (RGBA) or VectorDisplacementmap
  for exact colours, Mip Gen = NoMipmaps, and use Masked blend mode with an opacity mask for decals. A TextureCube in
  Unreal comes from one image, so either assemble the six faces into a cube cross in an image editor or map each face
  on the inside of a large cube mesh with an unlit material.

Only the Godot route is run by our tests; the Unity and Unreal lines are import notes.

## How the textures were made

Every texture, decal and sky is an AI painting (OpenAI gpt-image-2 (168), OpenAI gpt-image-1.5 (24)), turned into a game texture by scripts an AI wrote:
each tileable texture's repeat is found in the painting, its edges are cross-faded so it tiles both ways, it is
resized wrap-aware, reduced to a 15-bit palette and ordered-dithered. Every tileable texture is measured tiling at
both sizes, every sky face is measured against its neighbours, and every image was looked at in a 3 x 3 tile sheet
and on geometry in Godot before release.

## Skyboxes

- `gw_sky_01` - blood red sunset over a dead forest
- `gw_sky_02` - overcast grey sky over town rooftops and a water tower
- `gw_sky_03` - dark blue night clouds over a pine forest
- `gw_sky_04` - green-tinted storm over fields, a farmhouse and a windmill
- `gw_sky_05` - yellow toxic haze over chimneys and cooling towers
- `gw_sky_06` - purple twilight over a graveyard
- `gw_sky_07` - pale grey overcast dawn over lake reeds
- `gw_sky_08` - orange city glow over a skyline
- `gw_sky_09` - moonlit storm clouds over hills and a ruined church
- `gw_sky_10` - green aurora over jagged mountains
- `gw_sky_11` - rust brown dust storm over desert telephone poles
- `gw_sky_12` - swirling crimson clouds over mountains

## Decals

- `gw_decal_01` - blood splatter
- `gw_decal_02` - blood smear
- `gw_decal_03` - blood pool
- `gw_decal_04` - bloody handprints
- `gw_decal_05` - black mould patch
- `gw_decal_06` - water damage stain
- `gw_decal_07` - plaster crack
- `gw_decal_08` - bullet holes
- `gw_decal_09` - scorch mark
- `gw_decal_10` - red occult circle
- `gw_decal_11` - claw scratches
- `gw_decal_12` - rust drip
- `gw_decal_13` - corner cobweb
- `gw_decal_14` - muddy boot prints
- `gw_decal_15` - dark water puddle
- `gw_decal_16` - torn paper pages
- `gw_decal_17` - dead leaves
- `gw_decal_18` - broken glass
- `gw_decal_19` - chalk ritual circle
- `gw_decal_20` - round drain grate
- `gw_decal_21` - manhole cover
- `gw_decal_22` - tally marks
- `gw_decal_23` - slime drip
- `gw_decal_24` - spent bullet casings

## Changes

- 1.0.1: the Readme now says to subdivide large quads and that each sky repeats after half a turn. `shaders/godot_psx.gdshader` is the current version our character packs ship: dark colours no longer drop to black under Forward+ and Mobile. No texture, decal, sky or material changed.

## Licence

See LICENSE.txt (use in any number of commercial or free projects; do not resell the textures themselves) and
NOTICE.txt.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
