# Cloudshadow for Godot 4: 48 Skies of Cloud Shadow — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Cloudshadow for Godot 4: 48 Skies of Cloud Shadow  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/godot-collection  
**Docs published:** 2026-12-05


---

# Cloudshadow for Godot 4

**48 skies of cloud shadow over your own TileMapLayers, for Godot 4.7.** Version 1.0.0 · Core Systems Asset Factory

Cloudshadow draws the shadow of passing weather over the map you already built. It reads your TileMapLayers once,
works out what every cell is (water, roof, wall top, wall face, canopy, open ground, or under cover), and then draws
the sky's shadow across the world every frame in one multiplicative pass: what is under a cloud is darkened and
cooled, never replaced. Water loses the most light and goes coolest, because it mirrors the sky. A roof stands two
cells up, so its shadow falls displaced along the sun. A covered cell takes no cloud shadow at all. The deepest
shadow is capped at 58% of the light, so no sky punches a black hole in your map.

Ported from our RPG Maker MZ plugin Cloudshadow (five skies) and its GameMaker edition (thirteen); this edition anchors
the clouds to the world, not the screen, and ships 48 skies, each built differently, never recoloured.

## Install

1. Copy `addons/cloudshadow/` into your project's `addons/` folder. There is no plugin to enable.
2. Add a **Cloudshadow2D** node as a sibling of your TileMapLayers, AFTER them in the scene tree (or give it a higher
   `z_index`), so it draws over them.
3. Set its `sky` to one of the skies in `addons/cloudshadow/skies/`. Run the scene.

Keep the folder at `addons/cloudshadow/`, or move it with Godot's FileSystem dock, which rewrites the paths inside the
sky files. Moved by hand outside the editor, the node still works but the shipped skies fail to load, loudly.

That is the whole installation. With `layers` left empty, every TileMapLayer sibling is read. The demo project opens on
`res://demo/demo.tscn`: Left/Right change the sky (crossfading), Up/Down jump a family, W turns the wind, S speeds it,
N cycles day, dusk and night, M shows the surface map, C rolls new clouds, Space pauses, H hides the help. The top line
reads `shade_at()` under the mouse.

## How it reads your map

Per tile, in this order:

1. A **custom data layer named `cloudshadow_surface`** (type String) on your TileSet, holding one of: `ground`, `water`,
   `roof`, `wall_top`, `wall_face`, `canopy`, `cover`. This is what the demo harbour uses (`demo/fixture/harbour_tiles.tres`).
2. A **keyword in the layer's node name**: Water, Sea, Lake, River, Pond, Ocean, Harbour (water); Roof, Thatch (roof);
   Cliff, Ledge, WallTop (wall top); Wall, Facade (wall face); Interior, Indoor, Cover, Cave, Inside (cover); Canopy,
   Tree, Forest, Foliage (canopy); Ground, Grass, Floor, Path, Road (ground).
3. The **tile's own colours**: a blue-dominant tile is water, anything else is ground. This also runs on a layer whose
   name says ground (or nothing), so a one-layer map still finds its water.

Later layers in `layers` win where they have a tile. `add_surface_rect(rect, "cover")` marks every cell whose centre is
inside a world rectangle (a covered market, an awning) and wins over everything. Call `rebuild_surface_map()` after you
add or remove tiles. `surface_counts()` returns what it read; `show_surface_map = true` draws it: water blue, roof red,
wall top amber, canopy green, wall face grey, ground light grey, cover left clear.

| Surface | Light it loses (of the sky's shadow) | Height | Coolness |
| --- | --- | --- | --- |
| `ground` | 90% | 0 cells | 0.45 |
| `water` | 100% | 0 cells | 1 |
| `roof` | 98% | 2 cells | 0.55 |
| `wall_top` | 95% | 1.5 cells | 0.5 |
| `wall_face` | 55% | 0.75 cells | 0.4 |
| `canopy` | 92% | 1 cells | 0.6 |
| `cover` | 0% | 0 cells | 0 |

The table is `CloudshadowSurfaces.TABLE` in `cloudshadow_surfaces.gd`; edit it to change how a surface takes shadow.

## The 48 skies

Each sky is a `CloudshadowSky` resource in `addons/cloudshadow/skies/`. The construction decides the layout of the masses;
a seed decides where they fall (`cloud_seed`: same sky, different clouds).

**Fair** (6) - cumulus in its stages, from a few heaps to more cloud than sky.

| Sky | id | Construction |
| --- | --- | --- |
| Clear | `clear` | heaps |
| Fair | `fair` | heaps |
| Popcorn Cumulus | `popcorn` | heaps |
| Scattered | `scattered` | heaps |
| Broken | `broken` | heaps |
| Cloud Streets | `streets` | streets |

**Layered** (6) - sheets and decks: a high veil, overcast, sun breaks, rolls, fog banks, a streaky drizzle deck.

| Sky | id | Construction |
| --- | --- | --- |
| High Veil | `veil` | heaps |
| Overcast | `overcast` | heaps |
| Sun Breaks | `breaks` | heaps |
| Stratocumulus Rolls | `rolls` | rows |
| Fog Banks | `fog_banks` | heaps |
| Drizzle Deck | `stratus` | heaps |

**High** (6) - high cloud: streaks, hooked tails, rows of puffs, ripples, contrails, a jet stream.

| Sky | id | Construction |
| --- | --- | --- |
| Cirrus Streaks | `cirrus` | streaks |
| Mares' Tails | `mares_tails` | streaks |
| Mackerel Sky | `mackerel` | rows |
| Cirrocumulus Ripples | `ripples` | grid |
| Contrails | `contrails` | lines |
| Jet Stream | `jet_stream` | bands |

**Storm** (6) - storm structure: a squall line, towers with anvils, a supercell hook, hail cores, monsoon bands.

| Sky | id | Construction |
| --- | --- | --- |
| Squall Line | `squall` | front |
| Towering Cumulonimbus | `towering` | towers |
| Storm | `storm` | heaps |
| Supercell | `supercell` | spiral |
| Hail Cores | `hail` | heaps |
| Monsoon Bands | `monsoon` | bands |

**Systems** (6) - whole weather systems: a cyclone, an eye, cold and warm fronts, lee waves, an occluded front.

| Sky | id | Construction |
| --- | --- | --- |
| Cyclone | `cyclone` | spiral |
| Eye of the Storm | `eye` | eye |
| Cold Front | `cold_front` | edge |
| Warm Front | `warm_front` | edge |
| Lee Waves | `lee_waves` | bands |
| Occluded Front | `occluded` | arc |

**Smoke** (6) - smoke and dust from fixed sources: volcanic ash, wildfire, a haboob, dust devils, chimneys, ashfall.

| Sky | id | Construction |
| --- | --- | --- |
| Volcanic Ash Plume | `ash_plume` | plume |
| Wildfire Smoke | `wildfire` | plume |
| Haboob | `haboob` | edge |
| Dust Devils | `dust_devils` | devils |
| Chimney Smoke | `chimneys` | plume |
| Ashfall | `ashfall` | speckle |

**Flyover** (6) - shadows of things crossing the sun: geese in formation, an airship, a wyvern, a sky leviathan, balloons, an eclipse.

| Sky | id | Construction |
| --- | --- | --- |
| Geese in Formation | `birds` | flyover |
| Airship | `airship` | flyover |
| Wyvern | `wyvern` | flyover |
| Sky Leviathan | `leviathan` | flyover |
| Balloon Festival | `balloons` | flyover |
| Eclipse | `eclipse` | flyover |

**Fantasy** (6) - sky islands, a curse cloud, a sorcerer's storm, a shattered sky, spore drift, ghosts.

| Sky | id | Construction |
| --- | --- | --- |
| Sky Islands | `sky_islands` | islands |
| Curse Cloud | `curse` | heaps |
| Sorcerer's Storm | `sorcery` | spiral |
| Shattered Sky | `shattered` | shards |
| Spore Drift | `spores` | clusters |
| Ghost Drift | `ghosts` | streaks |

## Cloudshadow2D

| Property | What it does |
| --- | --- |
| `sky` | The CloudshadowSky drawn. `set_sky(sky, seconds)` crossfades to another. |
| `layers` | NodePaths of the TileMapLayers the shadow falls on; empty = every TileMapLayer sibling. |
| `wind_angle` | Where the wind blows TO, degrees (0 right, 90 down). |
| `wind_speed` | Wind multiplier; the three altitudes drift at 0.56, 1.28 and 2.0 cells a second at 1. |
| `veer` | How far the wind slowly veers either side of wind_angle, degrees. |
| `intensity` | Overall strength of the shadow. |
| `coolness` | How much cooler shadow reads than sunlight (0 = a neutral grey shadow). |
| `daylight` | 1 full sun, 0 night: a cloud cannot take light that has set, so the shadow eases off with it. |
| `max_shadow` | The deepest a shadow gets, as a fraction of the light (0.58). |
| `sun_offset` | Pixels a raised surface's shadow moves per cell of height. |
| `cloud_seed` | Same sky, different clouds. |
| `margin_cells` | Extra cells of sky drawn round the map, for a camera that sees past its edge. |
| `playing` | Pause or resume the drift. |
| `show_surface_map` | Draw what the surface map read instead of the shadow. |

| Method | What it does |
| --- | --- |
| `set_sky(sky, seconds = 0)` | Change the sky, crossfading over `seconds`. |
| `shade_at(world_pos) -> float` | How much light the clouds take at a point now: 0 in full sun, up to max_shadow, 0 on a covered cell. |
| `in_shadow(world_pos, threshold = 0.15) -> bool` | shade_at() at or over the threshold. |
| `surface_at(world_pos) -> String` | The surface of the cell under a point ("" outside the map). |
| `surface_counts() -> Dictionary` | How many cells of each surface it read. |
| `add_surface_rect(rect, surface)` | Mark cells by a world rectangle. |
| `rebuild_surface_map()` | Re-read the layers. |
| `save_state() -> String / load_state(text) -> bool` | A short JSON string with the sky's path, seed, wind and time; restores it. |

Signal: `sky_changed(sky)`.

`shade_at()` runs the shader's own arithmetic on the CPU for heaps, cores, wisps, bands, discs and sheets. Plumes, whirls
and flyover shapes are answered by their bounding ellipse, so for those skies treat it as an estimate.

## CloudshadowSky

| Property | What it does |
| --- | --- |
| `construction` | heaps, streets, rows, grid, streaks, lines, front, towers, spiral, eye, edge, bands, plume, devils, speckle, flyover, shards, arc, clusters, islands |
| `title, family` | Names shown by the demo. |
| `count, count2` | How many masses, rows, bands, sources or shapes; a second count (per row, per cluster, cells in a front). |
| `size, size_jitter, stretch` | Mass radius in cells, its spread, and length over width. |
| `hardness, density` | Edge sharpness; how much light a mass takes at its thickest. |
| `curl, inner, shape` | Hook on streaks, twist and eye on spirals; core fraction; spiral arms or the flyover shape (7 bird, 8 airship, 9 wyvern, 12 whale, 6 disc). |
| `altitudes` | Chance weights for low, mid and high (each drifts at its own speed). |
| `angle, spacing` | Mass angle relative to the wind; spacing of rows and bands in cells. |
| `deck_low, deck_mid, deck_high, deck_stretch` | Sheet decks: level, modulation, noise scale in cells, breaks threshold; how streaky they run along the wind. |
| `speed, tint, coolness, intensity` | Drift multiplier, colour cast of the shadow, coolness and strength for this sky. |
| `anchored` | Masses stay put (smoke sources) instead of drifting. |

## Renderers and versions

Built and tested on **Godot 4.7.2** under both **Forward+** and **Compatibility** (every sky photographed under each, zero
engine error lines). Earlier 4.x versions were not run. Pure GDScript and one `.gdshader`; no GDExtension, no plugin to
enable. The shadow is one rectangle drawn with a multiplicative shader over the map, holding up to 64 cloud masses.

Cost, measured on our test machine (AMD Radeon integrated graphics, vsync off, 180 frames): a 120 x 67 cell map
(1920 x 1080 px) under the Storm sky averaged under 20 ms a frame on both renderers, no frame over 40 ms.

## Licence

See LICENSE.txt: use in any number of games, no resale or redistribution of the files as a pack. The demo harbour tiles come from Verdant 10 Harbour, a CSAF tileset sold separately (demo/fixture/NOTICE.txt).

AI disclosure: the code, skies and demo were written by an AI; every shadow is computed at runtime by that code.

Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
