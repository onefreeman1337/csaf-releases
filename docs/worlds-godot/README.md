# Worlds for Godot 4: World Maps Generated from a Seed - Rivers, Kingdoms, Cities and Roads (48 Styles) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Worlds for Godot 4: World Maps Generated from a Seed - Rivers, Kingdoms, Cities and Roads (48 Styles)  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/worlds-godot  
**Docs published:** 2026-12-23


---

# Worlds for Godot 4 - world maps generated from a seed

A whole fantasy world generated from one number - land, mountains, rivers that run downhill to the sea, forests, deserts,
ice, kingdoms, cities, ports, roads and every name - drawn as a finished map in any of **48 styles**, and handed to your game
as DATA: which kingdom a cell belongs to, how far two cities are by road, the road between them.

Made for **Godot 4.7** (run and tested on 4.7.2). Older 4.x versions were not run. Pure GDScript and canvas shaders: no
GDExtension, no image files, nothing to download at runtime.

## Install

1. Copy the folder `addons/worlds/` into your project's `addons/` folder (keep the name: the styles load from
   `res://addons/worlds/`). There is no plugin to enable.
2. Open any scene under `addons/worlds/presets/` to see a style (run one on its own with F6 and it fills the window), or
   run `demo/demo.tscn` from this project.

## Use it

```gdscript
var world := WorldsGenerator.generate(1234)                     # seed, shape, size (cells) are all optional
var map := WorldsMap.new()
map.size = Vector2(880, 600)
map.world = world
map.style = Worlds.style("political_pastel")                    # a private copy: edit it freely
add_child(map)

var a := world.city_named(world.cities[0]["name"])              # city ids
var cells := world.travel_distance(a, 3)                         # cells along the roads, -1 if no road joins them
map.highlight_route = world.route(a, 3)                          # the road between them, drawn over the map
var realm: int = world.region_at(Vector2i(40, 30))               # kingdom id of a cell, -1 for the sea
await map.export_png("user://my_world.png", Vector2i(1600, 1000))
```

- `WorldsGenerator.generate(seed, shape = CONTINENT, size = Vector2i(128, 84), options = {})`: shapes `CONTINENT`,
  `TWIN`, `ARCHIPELAGO`, `INLAND_SEA`, `ISLES`, `PANGAEA`. Options: `kingdoms`, `cities`, `land` (fraction),
  `rivers`, `mountains`, `forests`. The same seed, shape, size and options give the same world every time.
- `WorldsWorld`: `title`, `cities` (id, name, kind capital/city/town/port, cell, region), `regions` (id, name, capital,
  cells), `rivers`, `roads`, `features` (named seas, ranges, forests, deserts, islands), `kind_at(cell)`,
  `is_land(cell)`, `region_at(cell)`, `city_named(name)`, `cities_of(region)`, `travel_distance(a, b)`, `route(a, b)`,
  `to_dict()` (the names, cities, regions, roads and features as plain types for a save file; the cells are not in it).
- `WorldsMap` (a Control: size it like any Control): `world`, `style`, `show_cities`, `show_roads`, `show_title`,
  `scale_units`, `highlight_route`, `cell_to_local(cell)`, `refresh()`, `render_image(size)`, `export_png(path, size)`,
  `label_stats` (names placed / dropped / overlapping after a refresh).
- `Worlds` (the catalogue): `ids()`, `ids_for_family(family)`, `info(id)`, `style(id)`, `style_path(id)`,
  `preview_path(id)`, `preview_world(id)`.

Rivers are traced on a drainage map, so every river runs downhill and ends at the sea or in another river. At the default size a
world takes under a second to generate on a desktop CPU (on the test machine: about 0.5 s on average, never over 1.0 s,
across 36 worlds of all six shapes); generate it on a loading screen or in a thread. To get the same world back later, save its seed, shape and size
and generate it again. The demo prints the time for every world it rolls.

## The 48 styles

Each style is a `WorldsStyle` resource (`addons/worlds/styles/<family>/<id>.tres`) plus a preview scene
(`addons/worlds/presets/<family>/<id>.tscn`) that draws one world in it. Colours are the recolour: change them and the
whole map follows. A style is not tied to its preview world: any style draws any world.

**Atlas** (12)

- `political_pastel` Political Pastel: pastel kingdom washes on white, dashed borders, a pale sea and a graticule. Preview world: seed 11, continent.
- `physical_relief` Physical Relief: hill-shaded greens and browns, a deep banded ocean, no borders drawn. Preview world: seed 11, continent.
- `school_wall_map` School Wall Map: saturated board colours, heavy black borders, big lettering for the back row. Preview world: seed 23, twin continents.
- `victorian_atlas` Victorian Atlas: hand-coloured bands inside dash-dot borders, ripple coasts, a checkered frame and a fleur-de-lis rose. Preview world: seed 23, twin continents.
- `road_atlas` Road Atlas: cased red highways between cities on a squared grid, a clean motoring page. Preview world: seed 37, inland sea.
- `climate_atlas` Climate Atlas: flat biome colours on a navy ocean: forests, deserts and ice caps read at a glance. Preview world: seed 37, inland sea.
- `railway_era` Railway Era: black-and-white rail lines between towns, engraved seas, hatched kingdoms. Preview world: seed 11, continent.
- `tourist_pictorial` Tourist Pictorial: painted mountains and towns on bright watercolour, a sea serpent, a dotted holiday road. Preview world: seed 23, twin continents.
- `layer_tints` Layer Tints: height bands from green lowlands to white peaks, banded depths, a plan title block. Preview world: seed 37, inland sea.
- `newspaper_woodblock` Newspaper Woodblock: one ink on grey newsprint: stippled land, engraved seas, bold woodcut peaks. Preview world: seed 29, pangaea.
- `encyclopaedia_plate` Encyclopaedia Plate: contour-lined land, a soft wash of kingdoms, double borders, an italic plate caption. Preview world: seed 23, twin continents.
- `pocket_gazetteer` Pocket Gazetteer: green ink on white, ten ripple lines round every coast, pen pictograms. Preview world: seed 37, inland sea.

**Antique** (12)

- `mappa_mundi` Mappa Mundi: the whole world on a round vellum disc, towers for cities, a dark painted ocean. Preview world: seed 5, continent, square.
- `illuminated_manuscript` Illuminated Manuscript: ultramarine seas, ochre and green land, red ribbon borders and a gilded frame. Preview world: seed 41, isles.
- `woodcut_broadsheet` Woodcut Broadsheet: black engraved sea lines round a white land, bold carved mountains. Preview world: seed 59, continent.
- `copperplate` Copperplate: fine engraved hatching, ten ripple lines, hatched kingdoms and a sixteen-point rose. Preview world: seed 5, pangaea.
- `ink_and_wash_scroll` Ink And Wash Scroll: grey ink washes on rice paper, wave marks in an empty sea, a title in seal red. Preview world: seed 41, isles.
- `silk_painting` Silk Painting: mineral greens and azurite mountains on gold silk, a gilded edge. Preview world: seed 59, continent.
- `runestone` Runestone: the world cut into grey stone: carved coasts and borders, grey-green lands in shadow. Preview world: seed 179, continent.
- `monastery_fresco` Monastery Fresco: terracotta lands and a faded blue sea on cracked plaster, towers and ribbons. Preview world: seed 47, continent.
- `sailing_age_chart` Sailing Age Chart: sixteen rhumb lines over open parchment, a big rose, banded kingdoms and a sea serpent. Preview world: seed 59, continent.
- `wax_sealed_letter` Wax Sealed Letter: a folded, stained letter: hatched land, red dashed borders, a large italic hand. Preview world: seed 197, twin continents.
- `tapestry` Tapestry: a stitched hanging: mustard lands on a deep blue sea, board-coloured kingdoms, a rope border. Preview world: seed 53, archipelago.
- `gilt_globe` Gilt Globe: the world wrapped on a lit sphere with a graticule, gilt-ringed. Preview world: seed 193, archipelago, square.

**Strategy** (12)

- `territory_board` Territory Board: flat board colours under thick white borders on a slate table, stencil names, tokens. Preview world: seed 71, pangaea.
- `war_room_pins` War Room Pins: red string from pin to pin across a washed map on a squared grid. Preview world: seed 83, twin continents.
- `hex_campaign` Hex Campaign: a hex grid over flat biome colours, banded kingdoms, board tokens for cities. Preview world: seed 97, inland sea.
- `grand_strategy` Grand Strategy: heavy board fills over muted terrain, a dark banded ocean, big realm names. Preview world: seed 79, twin continents.
- `tabletop_felt` Tabletop Felt: lands cut from card on a green felt table, banded kingdoms, coloured tokens. Preview world: seed 211, isles.
- `conquest_primaries` Conquest Primaries: bright primary kingdoms, thick black borders, a vivid blue sea, nothing else. Preview world: seed 97, inland sea.
- `chess_wood_inlay` Chess Wood Inlay: maple lands inlaid in a walnut sea, wood-toned kingdoms, a rope frame. Preview world: seed 71, pangaea.
- `blueprint_ops` Blueprint Ops: white linework on blueprint blue, hatched sectors, a plan title block. Preview world: seed 83, twin continents.
- `trench_map` Trench Map: contours on squared buff paper, red dash-dot fronts, a survey sheet title. Preview world: seed 97, inland sea.
- `siege_planner` Siege Planner: dark aged parchment, hatched sectors, red ribbon borders, towers and cased roads. Preview world: seed 71, pangaea.
- `conquest_card` Conquest Card: vivid kingdoms on black, white borders, coloured tokens and a gilded card frame. Preview world: seed 83, twin continents.
- `diplomacy_board` Diplomacy Board: soft treaty colours, double borders, atlas cities, a quiet four-point star. Preview world: seed 199, continent.

**Far worlds** (12)

- `planetary_globe` Planetary Globe: a rust-red planet on a lit sphere, layer-tinted highlands, a survey graticule. Preview world: seed 191, isles, square.
- `orbital_scan` Orbital Scan: green phosphor outlines on a terminal, a radar sweep, scanlines. Preview world: seed 101, archipelago.
- `holographic_table` Holographic Table: cyan glowing coasts and routes over a dark star field, a hex lattice, bloom. Preview world: seed 131, isles.
- `infernal_realm` Infernal Realm: scorched black lands, glowing lava rivers and ember borders on a blood sea. Preview world: seed 157, twin continents.
- `frost_world` Frost World: white ice lands over banded glacier-blue water, pale dotted borders, a cold rose. Preview world: seed 113, continent.
- `jungle_moon` Jungle Moon: vivid jungle islands on a violet sea, painted rivers and towns, a gold title. Preview world: seed 131, isles.
- `desert_planet` Desert Planet: hill-shaded dune seas round dark oasis water, stencil survey marks. Preview world: seed 101, archipelago.
- `pixel_sixteen` Pixel Sixteen: a sixteen-colour pixel world: blocky coasts, pixel towns, pixel lettering. Preview world: seed 113, continent.
- `neon_cyber` Neon Cyber: magenta coastlines, cyan glowing roads and neon nodes on black. Preview world: seed 137, inland sea.
- `dream_atlas` Dream Atlas: pastel watercolour islands on a violet night sky, gold sun rose and flourishes. Preview world: seed 101, archipelago.
- `underworld` Underworld: ash lands carved in dark stone, a glowing green river of the dead, pale capitals. Preview world: seed 113, continent.
- `sky_islands` Sky Islands: green islands in a pale sky blue, dotted air routes, painted towns, a sun for a compass. Preview world: seed 163, archipelago.

## Every style parameter (`WorldsStyle`)

**Paper**

- `paper_mode` (0 to 9): 0 plain, 1 parchment, 2 graph paper, 3 blueprint, 4 ruled, 5 night sky, 6 terminal, 7 felt, 8 wood, 9 stone
- `paper_color`
- `paper_color2`: Stains, grid lines, stars, grain or veins, depending on the paper.
- `grain` (0.0 to 1.0)
- `stains` (0.0 to 1.0)
- `vignette` (0.0 to 1.0)
- `creases` (0 to 4)
- `burnt_edge` (0.0 to 1.0)
- `sheet_shape` (0 to 2): 0 a rectangular sheet, 1 a round world (disc), 2 a globe (the world wrapped on a sphere)

**Land**

- `land_mode` (0 to 8): 0 flat fill, 1 hatching, 2 stipple, 3 watercolour wash, 4 outline only, 5 contour lines, 6 hill shade, 7 layer tints (height bands), 8 poster (flat biome colours)
- `land_color`
- `land_ink`
- `hatch_spacing` (2.0 to 24.0)
- `hatch_angle` (-180.0 to 180.0)
- `terrain_lines` (0.0 to 4.0): Ink lines (px) where forest, mountains, desert and snow meet (0 = none).
- `forest_color`
- `mountain_color`
- `sand_color`
- `snow_color`

**Water**

- `sea_mode` (0 to 6): 0 flat, 1 ripple lines along the coast, 2 engraved lines, 3 wash, 4 none (paper), 5 depth bands, 6 wave marks
- `water_color`
- `deep_color`
- `ripple_count` (0 to 12)
- `ripple_spacing` (0.02 to 0.3)
- `coast_width` (0.0 to 6.0)
- `coast_color`
- `coast_halo` (0.0 to 1.0)

**Kingdoms**

- `political_mode` (0 to 4): 0 none, 1 colour wash, 2 flat board colours, 3 hand-coloured band inside each border, 4 hatched tint
- `political_amount` (0.0 to 1.0)
- `region_colors`: One colour per kingdom (up to 8, repeated if there are more kingdoms than colours).
- `border_mode` (0 to 8): 0 none, 1 dashed, 2 dotted, 3 dash-dot, 4 solid, 5 double, 6 glowing, 7 pixel, 8 ribbon
- `border_color`
- `border_width` (0.5 to 6.0)
- `realm_labels`: Kingdom names across their own lands: spaced capitals where they fit, else plainer, smaller or on two lines; never over the sea.

**Rivers and roads**

- `river_mode` (0 to 5): 0 none, 1 tapered ink, 2 painted (wide, soft), 3 glowing, 4 pixel, 5 double line
- `river_color`
- `river_width` (0.3 to 4.0)
- `road_mode` (0 to 8): 0 none, 1 dashed, 2 dotted, 3 solid, 4 cased (a line inside a line), 5 strings from pin to pin, 6 glowing, 7 pixel, 8 rail
- `road_color`
- `road_width` (0.4 to 4.0)

**Cities**

- `city_mode` (0 to 7): 0 atlas symbols, 1 pen pictograms, 2 painted pictograms, 3 map pins, 4 board tokens, 5 pixel, 6 neon nodes, 7 tiny towers
- `city_color`
- `city_accent`
- `city_size` (0.5 to 2.0)
- `city_labels` (0 to 3): Which city names are lettered: 0 all, 1 capitals and cities (ports too), 2 capitals only, 3 none

**Symbols**

- `glyph_mode` (0 to 6): 0 none, 1 pen sketch, 2 bold woodcut, 3 painted, 4 pixel, 5 plan symbols, 6 neon
- `glyph_color`
- `glyph_density` (0.0 to 2.0)
- `glyph_size` (0.5 to 2.5)
- `sea_creature`

**Lettering**

- `label_color`
- `font_mode` (0 to 4): 0 engraved capitals, 1 italic hand, 2 stencil, 3 pixel, 4 brush
- `label_size` (5.0 to 20.0)
- `label_halo`
- `feature_labels`: Seas, ranges, forests, deserts and islands named on the map.

**Grid**

- `grid_mode` (0 to 5): 0 none, 1 square grid, 2 graticule, 3 dot grid, 4 heavy square grid, 5 hex grid
- `grid_color`
- `grid_every` (2 to 64)
- `rhumb_lines` (0 to 32)
- `rhumb_color`

**Compass, frame, title**

- `compass_mode` (0 to 8): 0 none, 1 north arrow, 2 four-point star, 3 sixteen-point rose, 4 rose with fleur-de-lis, 5 sun rose, 6 modern ring, 7 pixel, 8 radar sweep
- `compass_corner` (0 to 3)
- `compass_size` (0.5 to 2.5)
- `compass_color`
- `compass_accent`
- `frame_mode` (0 to 9): 0 none, 1 single rule, 2 double rule, 3 graduated checker band, 4 rope, 5 corner flourishes, 6 terminal brackets, 7 plan title block, 8 gilded, 9 pixel
- `frame_color`
- `frame_width` (0.0 to 1.0)
- `margin` (0.0 to 0.2)
- `cartouche_mode` (0 to 6): 0 none, 1 framed box, 2 scroll banner, 3 ribbon, 4 terminal header, 5 plan block, 6 plain title
- `cartouche_corner` (0 to 4): 0 top left, 1 top right, 2 bottom left, 3 bottom right, 4 top centre
- `title_color`
- `scale_bar`

**Finish**

- `finish_mode` (0 to 3): 0 none, 1 pixelate, 2 scanlines, 3 glow
- `finish_amount` (0.0 to 1.0)
- `wobble` (0.0 to 1.0): Hand-drawn wobble on lettering.
- `seed`

## Changes in 1.1.1

- The demo answers a click: click two cities and it plans the route between them along the roads, as its hint says.
  In 1.1.0 the demo and its map were Controls that stopped the mouse, so the demo never saw a click. Only `demo/demo.gd`
  changed; the addon is the same as 1.1.0. A `WorldsMap` in your own scene stops clicks too, as any Control does: set its
  `mouse_filter` to `MOUSE_FILTER_IGNORE` to read clicks in a parent's `_unhandled_input`, or read them from the map's
  `gui_input` signal.

## Changes in 1.1.0

- The inland sea is an off-centre lake with a wobbled rim, a strait out to the open sea and, on some seeds, an island in it
  (it was a round lake inside a ring of land). An `INLAND_SEA` world from a 1.0.0 seed comes out with a different shape.
  Worlds of the other five shapes keep the same land, rivers, kingdoms and cities.
- A generated name word is refused when it spells one of about 800 plain English words ("Full", "Heart", "Skin"), and so is
  a town or port name built on one ("Trashbury"): `WorldsNames.PLAIN_WORDS`, beside the existing blocked list (add your
  own). Most 1.0.0 seeds now name some places differently (43 of the 60 test worlds of the other five shapes); their
  land, rivers, kingdoms and cities stay the same.
- Names keep more room: a kingdom name keeps clear of the capitals' names above and below it, names keep a gap at their
  corners too, and no name sits within a letter and a half of the title, the rose or the scale bar. A kingdom name set on
  two lines breaks evenly ("THE OFLOCK / REACH", never a lone "THE").
- Snow is drawn with a crisp edge, and the sea's contour lines stop at the edge of the world instead of running to the frame.
- Preview worlds or colours changed for seven styles: `runestone`, `pocket_gazetteer`, `planetary_globe`,
  `gilt_globe`, `wax_sealed_letter`, `diplomacy_board`, `tabletop_felt`.

## Renderers

Every style was drawn and photographed under **Forward+** and **Compatibility** (the web renderer) with zero errors. The
map is canvas_item shaders and CanvasItem drawing only; the test install also ran under Mobile with zero errors.

## Licence

See LICENSE.txt: use in any number of games, no resale of the files as a pack, no AI training. The code is
AI-generated (see LICENSE.txt). Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
