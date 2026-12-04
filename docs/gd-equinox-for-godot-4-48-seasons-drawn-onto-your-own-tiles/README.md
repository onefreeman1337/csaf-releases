# Equinox: 48 Season Looks for Godot 4 — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Equinox: 48 Season Looks for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/godot-collection  
**Docs published:** 2026-12-04


---

# Equinox for Godot 4

**48 season looks drawn onto your own TileMapLayers, for Godot 4.7.** Version 1.0.0 · Core Systems Asset Factory

Equinox turns the 2D map you already painted through the year at runtime. It reads your TileSet once, works out what
every tile is (grass, path, soil, water, roof, wall, foliage, or bare), and then re-draws every pixel of your own tiles
by that surface in one shader: snow settles on roofs and open ground and fills the dark joints of a road, caps the
open tops of trees and props, and lies on the lit tops of leaves; ponds freeze with cracks; leaves turn tree by tree and
fall into drifts; blossom opens; paths go wet and gather puddles; grass dries to straw. Snow, leaf drifts and puddles
are placed by noise in WORLD pixels, so a drift runs across tile borders instead of repeating per tile. No second
tileset, no image files: every mark is computed from your tile's own pixel.

## Install

1. Copy `addons/equinox/` into your project's `addons/` folder. There is no plugin to enable.
2. Add an **Equinox2D** node as a sibling of your TileMapLayers (or point its `layers` at them).
3. Set its `look` to one of the looks in `addons/equinox/looks/`. Run the scene.

Or from code, crossfading over four seconds:

```gdscript
$Equinox2D.set_look(load("res://addons/equinox/looks/deep_snow.tres"), 4.0)
```

While it runs, Equinox swaps a DUPLICATE of each layer's TileSet into that layer, carrying the season shader. Your map
and your TileSet are never edited; `restore()` puts yours back.

Keep the folder at `addons/equinox/`, or move it with Godot's FileSystem dock, which rewrites the paths inside the look
files. Moved by hand outside the editor, the shipped looks fail to load.

The demo project opens on `res://demo/demo.tscn`: Left/Right change the look (crossfading), Up/Down jump a season,
B switches between the village and the pond, Y plays the year (every look in turn), 0 crossfades back to your tiles as
drawn, H hides the help.

## Telling Equinox what your tiles are

Per tile, in this order:

1. A **custom data layer named `equinox_surface`** (type String) on your TileSet, holding one of: `grass`, `path`, `soil`,
   `water`, `roof`, `wall`, `foliage`, `bare`. The demo fixture does this (`demo/fixture/equinox_demo_tiles.tres`).
2. A **keyword in the atlas texture's file name**: roof, thatch, shingle, slate, shake (roof); wall, brick, plaster, daub,
   timber, facade, fence (wall); water, sea, lake, river, pond, ocean (water); tree, bush, hedge, leaf, foliage, forest,
   crop (foliage); grass, meadow, lawn, sand (grass); dirt, soil, farm, tilth, mud, field (soil); cobble, path, road, stone,
   floor, pave, rock (path); interior, indoor, ui (bare).
3. The **tile's own colours**: blue-dominant is water; green-dominant is grass, or foliage when 8% or more of the tile is
   clear; anything else is path, or wall when the tile has clear pixels.

Roofs and walls cannot be told apart by colour, so tag them (1) or name the texture (2) for snow on the roofs. A tile with
8% or more clear pixels is a cut-out (a tree, a sign, a prop drawn over the ground): snow caps its open top edge and
icicles hang under it. `bare` tiles are left exactly as drawn. `describe_surfaces()` returns how many tiles of each it read.

| Surface | What the seasons do to it |
| --- | --- |
| `grass` | grass ramp, flowers, frost, litter, puddles in heavy rain, snow by the drift field |
| `path` | snow fills the dark joints first, then the same drifts as the ground beside it, a little thinner; wet glints, puddles, litter |
| `soil` | as path; green pixels on it (crops) take the grass ramp |
| `water` | tint, floating leaves, ice in floes with cracks, snow on the ice |
| `roof` | holds more snow than the ground; wet glints, litter; icicles under a cut-out roof |
| `wall` | snow only on ledges (pixels lit from above); icicles under a cut-out wall |
| `foliage` | leaf ramps A/B tree by tree, blossom, fruit, leaves falling to twigs, snow on the lit tops of leaves |
| `bare` | nothing: left exactly as drawn |

## The 48 looks

Each look is an `EquinoxLook` resource in `addons/equinox/looks/`. In the demo every look is shown on one of two maps (the
village or the pond); on your map every look works on every surface it names.

**Spring** (12)

| Look | id | Demo map | What it changes |
| --- | --- | --- | --- |
| Thaw | `thaw` | pond | snow 35%, ice with cracks, wet ground, puddles, leaves recoloured tree by tree, grass recoloured |
| Mud Season | `mud_season` | village | wet ground, puddles, leaves recoloured, grass recoloured |
| First Green | `first_green` | pond | blossom, leaves recoloured tree by tree, grass recoloured |
| Cherry Blossom | `cherry_blossom` | village | blossom, litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Apple Blossom | `apple_blossom` | village | blossom, flowers in drifts, litter on the ground, leaves recoloured, grass recoloured |
| Bluebell Wood | `bluebell_wood` | pond | flowers in drifts, leaves recoloured, grass recoloured |
| April Showers | `april_showers` | village | wet ground, puddles, leaves recoloured, grass recoloured |
| Spring Meadow | `spring_meadow` | pond | flowers in drifts, leaves recoloured, grass recoloured |
| Late Frost | `late_frost` | village | frost, blossom, pools of light, leaves recoloured, grass recoloured |
| Dandelion Clocks | `dandelion_clocks` | pond | flowers in drifts, litter on the ground, leaves recoloured, grass recoloured |
| May Morning | `may_morning` | village | blossom, flowers in drifts, pools of light, leaves recoloured tree by tree, grass recoloured |
| Pollen Haze | `pollen_haze` | pond | litter on the ground, leaves on the water, tinted water, pools of light, leaves recoloured, grass recoloured |

**Summer** (12)

| Look | id | Demo map | What it changes |
| --- | --- | --- | --- |
| High Summer | `high_summer` | village | leaves recoloured tree by tree, grass recoloured |
| Golden Hour | `golden_hour` | pond | drought, pools of light, leaves recoloured, grass recoloured |
| Drought | `drought` | village | litter on the ground, drought, leaves recoloured tree by tree |
| Heatwave | `heatwave` | pond | drought, tinted water, leaves recoloured |
| Poppy Field | `poppy_field` | village | flowers in drifts, leaves recoloured, grass recoloured |
| Lavender Rows | `lavender_rows` | pond | flowers in drifts, leaves recoloured tree by tree, grass recoloured |
| Monsoon | `monsoon` | village | wet ground, puddles, leaves recoloured, grass recoloured |
| Algae Bloom | `algae_bloom` | pond | leaves on the water, tinted water, leaves recoloured, grass recoloured |
| Midsummer Night | `midsummer_night` | village | flowers in drifts, leaves recoloured, grass recoloured |
| Hay Harvest | `hay_harvest` | village | litter on the ground, drought, leaves recoloured, grass recoloured |
| Tropical | `tropical` | pond | flowers in drifts, tinted water, leaves recoloured tree by tree, grass recoloured |
| Dog Days | `dog_days` | pond | litter on the ground, drought, tinted water, pools of light, leaves recoloured, grass recoloured |

**Autumn** (12)

| Look | id | Demo map | What it changes |
| --- | --- | --- | --- |
| First Turn | `first_turn` | pond | litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Harvest Gold | `harvest_gold` | village | litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Maple Crimson | `maple_crimson` | pond | litter on the ground, leaves on the water, leaves recoloured tree by tree, grass recoloured |
| Peak Autumn | `peak_autumn` | village | litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Russet | `russet_late` | pond | litter on the ground, leaves on the water, leaves recoloured tree by tree, grass recoloured |
| Leaf Fall | `leaf_fall` | village | trees going bare, litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Autumn Rain | `autumn_rain` | pond | litter on the ground, leaves on the water, wet ground, puddles, leaves recoloured tree by tree, grass recoloured |
| First Frost | `first_frost` | village | frost, litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Hallows' Eve | `hallows_eve` | village | fruit, litter on the ground, leaves recoloured tree by tree, grass recoloured |
| Larch Gold | `larch_gold` | pond | litter on the ground, leaves recoloured, grass recoloured |
| Bare November | `bare_november` | village | trees going bare, litter on the ground, leaves recoloured, grass recoloured |
| Orchard Harvest | `orchard_harvest` | pond | fruit, litter on the ground, leaves recoloured tree by tree, grass recoloured |

**Winter** (12)

| Look | id | Demo map | What it changes |
| --- | --- | --- | --- |
| First Snow | `first_snow` | village | snow 30% with 1 px caps, leaves recoloured, grass recoloured |
| Hoarfrost Morning | `hoarfrost` | pond | ice with cracks, frost, leaves recoloured, grass recoloured |
| Deep Snow | `deep_snow` | village | snow 100% with 3 px caps, icicles, glints, leaves recoloured |
| Whiteout | `whiteout` | pond | snow 95% with 3 px caps, ice |
| Snow Drifts | `snow_drifts` | village | snow 60% with 2 px caps, wind drifts, glints, leaves recoloured, grass recoloured |
| Frozen Pond | `frozen_pond` | pond | snow 45% with 2 px caps, ice with cracks, frost, trees going bare, leaves recoloured, grass recoloured |
| Ice Storm | `ice_storm` | village | frost, icicles, wet ground, puddles, leaves recoloured |
| Slush | `slush` | pond | snow 45%, ice with cracks, wet ground, puddles, grass recoloured |
| Polar Night | `polar_night` | village | snow 85% with 2 px caps, icicles, glints |
| Winter Dawn | `winter_dawn` | pond | snow 75% with 2 px caps, ice with cracks, glints |
| Yuletide | `yuletide` | village | snow 55% with 2 px caps, icicles, glints, fruit, leaves recoloured, grass recoloured |
| Bare Frost | `bare_frost` | pond | ice with cracks, frost, trees going bare, leaves recoloured, grass recoloured |

## Equinox2D

| Property | What it does |
| --- | --- |
| `look` | The EquinoxLook shown. Setting it applies at once; `set_look(look, seconds)` crossfades. |
| `layers` | NodePaths of the TileMapLayers to turn; empty = every TileMapLayer sibling of the node. |
| `strength` | 0 = your tiles untouched, 1 = the full look. |
| `noise_seed` | Same look, different snow drifts, leaf patches and puddles. |
| `animate` | Animate glints in snow and ripples in puddles. |

| Method | What it does |
| --- | --- |
| `set_look(look, seconds = 0.0)` | Crossfade every number of the look over `seconds` (0 = at once); snow settles in noise order, so it lands in patches and fills in. `null` crossfades back to your tiles as drawn. |
| `blend(a, b, t)` | Show the mix of two looks (t 0 = a, 1 = b): drive it from your game's calendar, day by day. |
| `is_transitioning() -> bool` | True while a crossfade runs. |
| `current_param(name) -> Variant` | One look parameter as shown right now, e.g. `current_param("snow")` for footprints. |
| `apply_to_item(item, surface = "foliage")` | Put the season on any CanvasItem that is not a tile (a tree Sprite2D, a house scene), as one surface, as a cut-out. |
| `describe_surfaces() -> Dictionary` | How Equinox read your tiles: {surface name: tiles}. |
| `restore()` | Put every layer's own TileSet back. |

Signals: `look_changed(look)`, `transition_finished(look)`.

## EquinoxLook parameters

Every amount at 0 and the grade at 1 leaves your tiles exactly as you drew them. Equinox2D crossfades every one of these.

| Parameter | What it does |
| --- | --- |
| `tint, saturation, brightness, contrast` | The grade: tint multiplies every pixel; the rest work as in any image editor. |
| `grass_dark, grass_mid, grass_light, grass_amount` | Green pixels off foliage are re-drawn through this ramp, dark to light, by their own brightness. |
| `leaf_a_*, leaf_b_*, leaf_amount, leaf_vary, leaf_patch` | Green pixels on foliage take ramp A or B, chosen by a slow noise of `leaf_patch` px so neighbouring trees differ; `leaf_vary` 0 = every tree A, 1 = every tree B. |
| `bare, twig_color` | Leaves fall: on a cut-out tree the lit leaves clear and the rest goes to twig colour. |
| `snow, snow_cap, snow_drift, snow_scale, snow_light, snow_shadow, sparkle` | How much lies (0-1), the cap depth on cut-out tops (px), streaks along the wind, patch size (px), the two snow colours (shadow to light by your pixel's brightness), glints. |
| `ice, ice_color, ice_cracks` | Water freezes over in floes until 1, with a crack network. |
| `litter, litter_a, litter_b, litter_c, litter_size, float_leaves` | Leaves, petals or hay lying in drifts on ground, paths, soil and roofs (three colours, 1 small to 3 a carpet); leaves floating on water. |
| `blossom, blossom_a, blossom_b, blossom_size` | Blossom opening on foliage (1 single petals, 2 open flowers). |
| `flowers, flower_a, flower_b, flower_c` | Flowers in drifts on grass, three colours. |
| `wet, puddles, puddle_color` | Wet ground darker and deeper in colour with glints on paving and roofs; puddles on paths and soil (above 0.5 they reach the grass). |
| `frost, frost_color` | Rime on the lit side of each blade and stone, thicker in patches. |
| `dry, dry_color` | Green dries to straw, colour fades. |
| `icicles` | Icicles under cut-out roofs and walls (awnings, signs, stalls). |
| `water_tint, water_tint_amount` | Tints water (algae, a brown flood). |
| `berries, berry_color` | Fruit or berries among the leaves. |
| `light_pools, pool_color, pool_scale` | Broad pools of light and shade across the map (low sun through cloud, a hot afternoon), `pool_scale` px across. |

A new look is a copy of one of the shipped `.tres` files with a few values moved.

## Renderers and versions

Built and tested on **Godot 4.7.2** under both **Forward+** and **Compatibility** (every look photographed under each,
zero engine error lines; the two renderers' frames match to 1/255). Earlier 4.x versions were not run. Pure GDScript and
one `.gdshader`; no GDExtension, no plugin to enable. The noise is an integer hash, so a drift lands on the same pixels on
every GPU and driver.

One shader per TileSet, applied as the material of every tile of the duplicate; Equinox2D does no work per frame except
during a crossfade. Equinox turns Godot's texture padding off on its duplicate (the shader reads your atlas pixel by pixel), so
set pixel-art tiles to nearest filtering (Project Settings > Rendering > Textures > Canvas Textures > Default Texture
Filter, or the layer's Texture Filter; a new project defaults to Linear) and keep an integer camera zoom; with linear
filtering a tile edge can pick up a neighbouring atlas tile.

## Licence

See LICENSE.txt: use in any number of games, no resale or redistribution of the files as a pack. The demo tiles come from Verdant 09 Town and Verdant 01 Overworld, CSAF tilesets sold separately (demo/fixture/NOTICE.txt).

AI disclosure: the shader, scripts, looks and demo were written by an AI; every season mark is computed at runtime by that code.

Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
