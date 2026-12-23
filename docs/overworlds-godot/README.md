# Overworlds for Godot 4: Level Select Maps Generated from a Seed - Trails, Runs, Isles and Hubs (48 Styles) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Overworlds for Godot 4: Level Select Maps Generated from a Seed - Trails, Runs, Isles and Hubs (48 Styles)  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/overworlds-godot  
**Docs published:** 2026-12-23


---

# Overworlds for Godot 4 - level select maps generated from a seed

The map your player picks the next stage from: a platformer world map, a roguelike run chart, an island hop or a world
select hub, generated from one number and drawn as a finished map in any of **48 styles**. Beat a stage and the paths out
of it ink themselves in; the token walks the open paths to the next one. Your game keeps the DATA: which stages exist, what
kind each is, which link to which, and which are open.

Made for **Godot 4.7** (run and tested on 4.7.2). Older 4.x versions were not run. Pure GDScript and canvas shaders: no
GDExtension, no image files, nothing to download at runtime.

## Install

1. Copy the folder `addons/overworlds/` into your project's `addons/` folder (keep the name: the styles load from
   `res://addons/overworlds/`). There is no plugin to enable.
2. Open any scene under `addons/overworlds/presets/` to see a style (run one on its own with F6), or run
   `demo/demo.tscn` from this project: LEFT / RIGHT change the style, SPACE beats the stage the token stands on, a click
   walks the token to an open stage, N rolls a new map, TAB changes the layout, E exports a PNG.

## Use it

```gdscript
var map := OverworldsMap.new()
map.size = Vector2(880, 600)
map.route = OverworldsGenerator.generate(1234, OverworldsGenerator.TRAIL)   # seed, layout, stage count
map.style = Overworlds.style("picture_book")                                 # a private copy: edit it freely
add_child(map)
map.stage_unlocked.connect(func(id): print("open: ", map.route.stage(id)["name"]))

map.clear_stage(map.token_at)          # the player beat the stage they stand on: the paths out of it ink in
map.move_token(next_id)                # the token walks the open paths there (token_arrived fires on arrival)
var id := map.stage_at(get_local_mouse_position() - map.position)   # the stage under the mouse, or -1
await map.export_png("user://overworld.png", Vector2i(1416, 936))
```

- `OverworldsGenerator.generate(seed, layout = TRAIL, stage_count = 20)`: layouts `TRAIL` (a winding world map: four lands,
  castles at each land's end, secret branches), `RUN` (a roguelike run chart: lanes across floors that never cross, rooms
  of every kind, one boss), `ISLES` (an island hop: islands joined by sea crossings, a secret islet) and `HUB` (a world
  select: four spokes from a hub, a gate to the goal). The same seed, layout and count give the same map every time.
  A `RUN` map is a chart, not a country: the title names the run, each room shows its kind by its icon, a style with stage
  labels numbers the floors, and the ground carries no place names (some styles draw it as one backdrop shape, others leave
  the page bare).
  The other three layouts name every land. On an `ISLES` map the small secret islet belongs to the island whose colour it
  wears and carries no name of its own (that island's name sits on the island).
- `OverworldsRoute`: `title`, `layout`, `stages` (id, pos 0..1, kind, name, label, land, floor), `links`
  (stage id pairs), `link_points`, `link_water`, `lands` (name, biome), `start`, `goal`, `floors`; `next_of(id)`,
  `prev_of(id)`, `path(a, b)`, `reachable()`, `stage(id)`, `kind_name(id)`, `to_dict()`; `add_stage()` and
  `add_link()` to build a route from your own level list. Kinds: START, LEVEL, CASTLE, SECRET, GOAL, FIGHT, ELITE, REST,
  SHOP, TREASURE, EVENT, BOSS.
- `OverworldsMap` (a Control: size it like any Control): `route`, `style`, `show_title`, `ink_time`, `walk_speed`,
  `cleared`, `token_at`; `is_open(id)`, `clear_stage(id, animate)`, `unlock(id)`, `move_token(id)`,
  `set_progress(beaten, token, inking_link, inked)` (restore a save), `demo_progress(fraction)`, `stage_position(id)`,
  `stage_at(point, reach)`, `refresh()`, `render_image(size)`, `export_png(path, size)`, `scenery_stats`; signals
  `stage_unlocked(id)` and `token_arrived(id)`.
- `Overworlds` (the catalogue): `ids()`, `ids_for_family(family)`, `info(id)`, `style(id)`, `style_path(id)`,
  `preview_path(id)`, `preview_route(id)`.

To save progress, save the seed, layout and count plus `cleared` and `token_at`; generate the route again and call
`set_progress(cleared, token_at)`.

## The 48 styles

Each style is an `OverworldsStyle` resource (`addons/overworlds/styles/<family>/<id>.tres`) plus a preview scene
(`addons/overworlds/presets/<family>/<id>.tscn`) that draws one map in it, part-way through a playthrough. Colours are the
recolour: change them and the whole map follows. A style is not tied to its preview map: any style draws any layout.

**Storybook** (12)

- `picture_book` Picture Book: a bright picture-book world map with a ribbon title and painted lands. Preview map: seed 11, trail, 20 stages asked.
- `papercraft` Papercraft: cut-paper lands with drop shadows, thick white marker paths and badge stages. Preview map: seed 12, run, 30 stages asked.
- `felt_quilt` Felt Quilt: islands of stitched felt on a quilted sea, rope paths and button stages. Preview map: seed 13, isles, 16 stages asked.
- `crayon` Crayon: wobbly crayon strokes on white paper, star stages and a red marker road. Preview map: seed 14, hub, 16 stages asked.
- `chalkboard` Chalkboard: chalk lines on a green board in a wood-brown double frame, hatched lands. Preview map: seed 21, trail, 20 stages asked.
- `stained_glass` Stained Glass: dark glass ground inside gold leading, gem stages on a gold double path. Preview map: seed 22, run, 30 stages asked.
- `embroidery` Embroidery: cross-stitched islands on linen, rope paths and badge stages. Preview map: seed 23, isles, 16 stages asked.
- `confectionery` Confectionery: pink sugar paper, cased candy roads and round sweet stages. Preview map: seed 24, hub, 16 stages asked.
- `toy_box` Toy Box: cut-paper lands on a wooden table, rail-track paths and block stages. Preview map: seed 31, trail, 20 stages asked.
- `pop_up_book` Pop Up Book: a cut-out land with a drop shadow on a sky-blue page, medallion rooms. Preview map: seed 32, run, 30 stages asked.
- `clay` Clay: clay islands on a pixel-foamed sea, thick marker paths and bead stages. Preview map: seed 33, isles, 16 stages asked.
- `watercolour` Watercolour: soft wet-edged washes, italic names and a pencil frame. Preview map: seed 34, hub, 16 stages asked.

**Retro consoles** (12)

- `eight_bit_console` Eight Bit Console: an 8-bit console overworld: pixel blocks, square stages, pixel hero token. Preview map: seed 41, trail, 20 stages asked.
- `sixteen_bit_console` Sixteen Bit Console: a 16-bit run map on a night sky, pixel lettering and sprite icons. Preview map: seed 42, run, 30 stages asked.
- `pocket_green` Pocket Green: four greens of a pocket handheld screen, pixel islands. Preview map: seed 43, isles, 16 stages asked.
- `four_colour_pc` Four Colour PC: black, cyan, magenta and white of an early PC, pixel lettering on black halos. Preview map: seed 44, hub, 16 stages asked.
- `arcade_neon` Arcade Neon: neon outlines on a starfield, glowing paths and ring stages. Preview map: seed 51, trail, 20 stages asked.
- `vector_monitor` Vector Monitor: green vector lines on a CRT: a glowing outlined field and glowing run paths. Preview map: seed 52, run, 30 stages asked.
- `handheld_lcd` Handheld LCD: a grey-green LCD with ruled islands and plain dot stages. Preview map: seed 53, isles, 16 stages asked.
- `pixel_night` Pixel Night: pixel lands under a night sky, gold pixel-step paths. Preview map: seed 54, hub, 16 stages asked.
- `sprite_parade` Sprite Parade: a sky-blue console overworld with pixel hills, trees and castles. Preview map: seed 61, trail, 20 stages asked.
- `cartridge_label` Cartridge Label: a printed cartridge label: a yellow label, bold lands, marker paths, a printed scanline finish. Preview map: seed 62, run, 30 stages asked.
- `glow_grid` Glow Grid: neon islands over a glowing grid, magenta crossings. Preview map: seed 63, isles, 16 stages asked.
- `thirty_two_bit` Thirty Two Bit: a 32-bit era world select over a blue sea, gem stages on a cased road. Preview map: seed 64, hub, 16 stages asked.

**Runs and dungeons** (12)

- `torchlit_descent` Torchlit Descent: a stained parchment run chart lit from the middle, hex rooms on a hatched stone floor. Preview map: seed 71, run, 30 stages asked.
- `bone_ledger` Bone Ledger: ruled ledger paper, shield stages and an engraved title block. Preview map: seed 72, trail, 20 stages asked.
- `ashen_spire` Ashen Spire: grey ash islands on a dark sea, orange dashed paths. Preview map: seed 73, isles, 16 stages asked.
- `crypt_rubbing` Crypt Rubbing: a grave rubbing: pale lines raised on black stone. Preview map: seed 74, hub, 16 stages asked.
- `star_run` Star Run: a constellation: star stops along faint threads over a faint nebula on deep night. Preview map: seed 81, run, 30 stages asked.
- `net_run` Net Run: cyan circuitry lands, hex stages and a scanline screen. Preview map: seed 82, trail, 20 stages asked.
- `frozen_expedition` Frozen Expedition: icy islands on a pale sea, footprint paths and pin stages. Preview map: seed 83, isles, 16 stages asked.
- `abyss` Abyss: glowing outlines in the deep, ring stages on a black sea floor. Preview map: seed 84, hub, 16 stages asked.
- `blood_moon` Blood Moon: a crimson run chart: shield stages on a hatched blood-red field and a pale route. Preview map: seed 91, run, 30 stages asked.
- `merchant_ledger` Merchant Ledger: graph paper, arrowed ink paths and a surveyed title block. Preview map: seed 92, trail, 20 stages asked.
- `war_camp` War Camp: a campaign table: hatched islands, red dashed advances, flag stages. Preview map: seed 93, isles, 16 stages asked.
- `temple_steps` Temple Steps: a golden temple world select, cased stone roads and block stages. Preview map: seed 94, hub, 16 stages asked.

**Journeys** (12)

- `board_game` Board Game: a board game track: cut-out lands, thick marker paths, hex spaces and a game piece. Preview map: seed 101, trail, 20 stages asked.
- `travel_poster` Travel Poster: a flat-colour sunset travel poster with arrowed routes. Preview map: seed 102, run, 30 stages asked.
- `metro_line` Metro Line: a transit diagram: bold coloured lines, white stations, no scenery. Preview map: seed 103, isles, 16 stages asked.
- `theme_park` Theme Park: a park map on green lawn, cased paths and pin stages. Preview map: seed 104, hub, 16 stages asked.
- `treasure_hunt` Treasure Hunt: a stained treasure map with dashed trails and a compass rose. Preview map: seed 111, trail, 20 stages asked.
- `campaign_scroll` Campaign Scroll: an inked scroll: double-line routes, shield stages on a sand wash and pen-sketched scenery. Preview map: seed 112, run, 30 stages asked.
- `trek_trail` Trek Trail: a hiking map: footprint trails, pin stages and a compass. Preview map: seed 113, isles, 16 stages asked.
- `caravan` Caravan: desert kraft paper in sunset sand, footprint trails and button stages. Preview map: seed 114, hub, 16 stages asked.
- `sky_route` Sky Route: cloud lands in a blue sky, arrowed flight paths and gem stages. Preview map: seed 121, trail, 20 stages asked.
- `rail_tour` Rail Tour: a railway survey: rail-track paths, station-board stages on a green wash and a ruled title block. Preview map: seed 122, run, 30 stages asked.
- `festival` Festival: bright festival islands, star stages and hatched bridges. Preview map: seed 123, isles, 16 stages asked.
- `post_road` Post Road: a cool survey sheet: hatched pastel lands, red cased roads, pin stages and a compass. Preview map: seed 124, hub, 16 stages asked.

## Every style parameter (`OverworldsStyle`)

**Ground**

- `paper_mode` (0 to 11): 0 plain, 1 parchment, 2 graph paper, 3 blueprint, 4 felt, 5 wood, 6 night sky, 7 terminal, 8 chalkboard, 9 LCD, 10 kraft card, 11 quilt squares
- `paper_color`
- `paper_color2`: Stains, grid lines, stars, grain or stitching, depending on the ground.
- `grain` (0.0 to 1.0)
- `stains` (0.0 to 1.0)
- `vignette` (0.0 to 1.0)
- `sea_color`: The sea an island hop sits in (and the water around any land drawn as islands).
- `sea_marks` (0 to 3): 0 none, 1 ripple lines around each shore, 2 wave marks, 3 pixel foam

**Lands**

- `land_mode` (0 to 7): 0 none (the ground shows), 1 soft painted, 2 painted with an ink shore, 3 hatched, 4 pixel blocks, 5 stitched felt, 6 cut paper with a drop shadow, 7 glowing outline
- `biome_colors`: One colour per biome: meadow, forest, desert, snow, volcano, marsh, sky, deep.
- `land_ink`
- `land_amount` (0.0 to 1.0)
- `land_labels`: Land names lettered over their lands.

**Scenery**

- `glyph_mode` (0 to 6): 0 none, 1 pen sketch, 2 bold woodcut, 3 painted, 4 pixel, 5 plan symbols, 6 neon
- `glyph_color`
- `glyph_density` (0.0 to 2.0)
- `glyph_size` (0.5 to 2.5)

**Paths**

- `link_mode` (1 to 12): 1 dashed, 2 dotted, 3 solid with arrows, 4 footprints, 5 double line, 6 glowing, 7 pixel steps, 8 star stops, 9 cased road, 10 rail with ties, 11 twisted rope, 12 thick marker
- `link_color`
- `link_width` (0.5 to 6.0)
- `locked_mode` (0 to 3): How a path not yet open is drawn: 0 the same, faint; 1 a thin pencil dash; 2 hidden; 3 grey dots
- `locked_color`
- `crossing_mode` (0 to 3): Island crossings: 0 dashed over the water, 1 a boat wake (dots), 2 a bridge of planks, 3 a glowing arc
- `crossing_color`

**Stages**

- `node_mode` (0 to 11): 0 disc with a ring, 1 pennant on a post, 2 shield, 3 pixel tile, 4 gem, 5 star, 6 numbered token, 7 map pin, 8 hex tile, 9 neon ring, 10 stone slab, 11 bead
- `node_cleared`
- `node_open`
- `node_locked`
- `node_ink`
- `node_accent`: Castles, bosses and the goal.
- `node_size` (0.5 to 2.5)
- `icon_mode` (0 to 4): Stage kind pictures inside or above the stage: 0 none, 1 line icons, 2 filled silhouettes, 3 pixel, 4 star chart (each run room drawn as its own celestial body: star, sparkle, spiked star, moon, ringed planet, gem, comet)
- `stage_labels`: "1-3" style stage labels beside each level.

**Token**

- `token_mode` (0 to 7): 0 cross, 1 ship, 2 figure, 3 flag, 4 pin, 5 radar blip, 6 ball, 7 pixel hero
- `token_color`
- `token_bob` (0.0 to 1.0): Gentle bob while the token waits (0 = still).

**Lettering**

- `label_color`
- `font_mode` (0 to 4): 0 engraved capitals, 1 italic hand, 2 stencil, 3 pixel, 4 brush
- `label_size` (5.0 to 20.0)
- `label_halo`: On: a solid paper-coloured halo behind every name. Off: a soft half-strength one, so a light name stays readable over a light land on a dark sheet.

**Frame and title**

- `frame_mode` (0 to 9): 0 none, 1 single rule, 2 double rule, 3 graduated checker band, 4 rope, 5 corner flourishes, 6 terminal brackets, 7 plan title block, 8 gilded, 9 pixel
- `frame_color`
- `frame_width` (0.0 to 1.0)
- `margin` (0.0 to 0.2)
- `cartouche_mode` (0 to 6): 0 none, 1 framed box, 2 scroll banner, 3 ribbon, 4 terminal header, 5 plan block, 6 plain title
- `cartouche_corner` (0 to 4): 0 top left, 1 top right, 2 bottom left, 3 bottom right, 4 top centre
- `title_color`
- `compass_mode` (0 to 8): 0 none, 1 north arrow, 2 four-point star, 3 sixteen-point rose, 4 rose with fleur-de-lis, 5 sun rose, 6 modern ring, 7 pixel, 8 radar sweep
- `compass_color`

**Finish**

- `finish_mode` (0 to 3): 0 none, 1 pixelate, 2 scanlines, 3 glow
- `finish_amount` (0.0 to 1.0)
- `wobble` (0.0 to 1.0): Hand-drawn wobble on lettering and shores.
- `style_seed`

## Changes in 1.1.1

- The demo answers a click: clicking an open stage walks the token there, as its CLICK hint says. In 1.1.0 the demo
  and its map were Controls that stopped the mouse, so the demo never saw a click. Only `demo/demo.gd` changed; the addon is
  the same as 1.1.0. An `OverworldsMap` in your own scene stops clicks too, as any Control does: set its `mouse_filter` to
  `MOUSE_FILTER_IGNORE` to read clicks in a parent's `_unhandled_input`, or read them from the map's `gui_input` signal.

## Changes in 1.1.0

- A run chart numbers every floor (1.0.0 numbered every other one, so the even columns looked unlabelled).
- A fight room is one sword on the diagonal (1.0.0 drew crossed swords, which read as an X: "locked" or "cancelled").
  The pixel styles' fight sprite is a sword too.
- On a trail map a stage number no longer hangs half off the end of its land: the label finds room inside the land, or
  wholly beside it, before it may cross the coast. Land names keep a letter's height of air from the edge of the map.
- Every route, stage, link and land comes out exactly as in 1.0.0 for the same seed: only the drawing changed.
- Styles redrawn so no two in a family look alike, and so every run chart stands on a ground: `torchlit_descent`,
  `campaign_scroll`, `rail_tour`, `vector_monitor`, `star_run`, `blood_moon`, `board_game`, `embroidery`,
  `thirty_two_bit`, `post_road`, `caravan`, `cartridge_label`, `pop_up_book`, `travel_poster`. Clearer locked
  paths and stages on `handheld_lcd`, `bone_ledger`, `stained_glass`, `pocket_green` and `blood_moon`.

## Speed

Generating a route takes a few milliseconds, never over 20 ms. A map lays itself out again only when its size, style or
route changes: a 1920 x 1080 map takes under a second to do that. Beating a stage redraws only the paths and stages,
never the scenery or the labels (under half a second on a 1920 x 1080 map). While a path inks in and the token
walks, a 1920 x 1080 map averages under 25 ms a frame under Forward+ and under 45 ms under Compatibility (vsync off, on our
test machine; the times rise when other work runs beside the game).

## Renderers

Every style was drawn and photographed under **Forward+** and **Compatibility** (the web renderer) with zero errors. The
test install also ran under Mobile with zero errors. The map is canvas_item shaders and CanvasItem drawing only.

## Licence

See LICENSE.txt: use in any number of games, no resale of the files as a pack, no AI training. The code is
AI-generated, and so are the place names it makes (see LICENSE.txt). Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
