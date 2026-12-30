# Cartography: 48 Journey Map Styles and Found Treasure Maps for Godot 4: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Cartography: 48 Journey Map Styles and Found Treasure Maps for Godot 4  
**Engine:** Godot 4  
**Docs published:** 2026-12-30


---

# Cartography - Journey Maps Drawn as the Player Travels, and the Maps They Find, for Godot 4

A map that draws itself while your player explores, in 48 styles. A recorder follows the player and remembers every cell
they have seen (and what it was: grass, forest, hills, snow, sand, shallows, deep water, walls, floors), the road they
walked and the places they found. A map Control turns that into a finished sheet: an explorer's parchment with hatched
coasts and a compass rose, a sea chart with soundings and rhumb lines, a dungeon plan on graph paper, a star chart, a
blueprint, a pixel overworld. The unexplored part stays blank paper (or fog, or cloud) with a ragged edge that moves as
they walk. One call exports it as a PNG your players can keep.

And the maps they find (new in 1.3.0): an old sheet of a place they have not walked yet, with an X and the dotted path to it,
torn into pieces that join on the sheet as each one is picked up, burned at the edge, water-stained, folded, sealed in wax,
a corner lost, the ink faded until they hold it to a lamp. It is drawn in the same 48 styles as their journey, and once
they reach a place it names, its path and X are laid over their own map. 48 found-map presets, one per style.

Nothing is a painted map. The paper, coastlines, hatching, washes, contour lines, depth bands, mountains, trees, waves,
compass roses, frames, title cartouches, scale bars and the lettering are all drawn by code from the journey, every frame
the map changes. Every colour and every choice is a parameter of a `CartographyStyle` resource.

- **Godot version:** built and tested on **Godot 4.7.2**, under **both renderers: Forward+ and Compatibility**
  (Compatibility is the one web exports use). Older 4.x versions were NOT run, so they are not claimed.
- **What is in the box:** 48 styles (`styles/<family>/<id>.tres`) with a preview scene each
  (`presets/<family>/<id>.tscn`; run one alone with F6 and it centres itself and fills the window), in four families
  of twelve; 48 found maps (`presets/found/<family>/found_<id>.tscn`, one per style, each a sample region torn and
  aged its own way; F6 fills the window and a faded map's lamp follows the mouse); ten classes (`CartographyJourney`,
  `CartographyRecorder`, `CartographyMap`, `CartographyStyle`, `CartographyLettering`, `CartographyDraw`,
  `CartographySample`, `CartographyFoundMap`, `CartographyFoundSheet`, and the `Cartography` catalogue); four shaders;
  a demo with an island and a dungeon to explore.

## Install

1. Copy `godot/addons/cartography/` into your project's `addons/` folder (you get `res://addons/cartography/`).
2. That is all: no plugin to enable. The classes register themselves. Keep the folder name: the styles and preview
   scenes reference `res://addons/cartography/` by path.

To browse everything first, open the `godot/` folder as a project in Godot 4.7 and press Play (keys below).

## Use it

```gdscript
# 1. Record: a CartographyRecorder as a child of the player. With a TileMapLayer it reads each tile's kind.
var rec := CartographyRecorder.new()
rec.journey = CartographyJourney.new()
rec.journey.title = "The Lantern Coast"
rec.tile_layer = $World/Ground         # optional; its tile size becomes the map's cell size
rec.reveal_radius = 8                  # how far the player sees, in cells
$Player.add_child(rec)

# 2. Draw: a CartographyMap anywhere in your UI (a pause screen, a journal page, a HUD corner).
var map := CartographyMap.new()
map.size = Vector2(800, 520)
map.journey = rec.journey
map.style = Cartography.style("explorers_parchment")
$PauseMenu.add_child(map)

# 3. Name what they find (icons and lettering are drawn for you).
rec.mark_place("Saltmere", CartographyJourney.Place.PORT)
rec.journey.add_area("The Greenwold", $Player.position)

# 4. Let them keep it.
var err: Error = await map.export_png("user://my_journey.png", Vector2i(1600, 1000))
```

**Telling the recorder what your tiles are.** Add a custom data layer named `map_kind` (type String) to your TileSet and
type one of: `ground`, `water`, `deep`, `forest`, `mountain`, `sand`, `snow`, `wall`, `floor`, `void` (an int
`CartographyJourney.Kind` also works). Without it, a tile with a collision polygon counts as `wall` and any other tile as
`ground`; an empty cell is `empty_kind` (water by default). Or skip tiles entirely and set
`rec.terrain_callable = func(cell: Vector2i) -> int: return ...` (the demo does this).

**A minimap.** `map.view = CartographyMap.View.FOLLOW` keeps the newest route point centred, `follow_cells` cells across.
`View.FIT_EXPLORED` (default) frames everything seen so far; `View.FIXED` shows `fixed_rect` (in cells), so the sheet does
not re-zoom as the journey grows.

**Saving.** A journey is a Resource: `ResourceSaver.save(journey, "user://journey.tres")` works, or use
`journey.save_json(path)` / `journey.load_json(path)` (plain JSON: cells, route, places, areas, and since 1.2.0 the
player's stamps, notes and lines, format `cartography/2`; a journey saved by 1.0 or 1.1 still loads, with no marks).

**Changing the look.** `Cartography.style(id)` returns a private copy; change any property and assign it again
(`map.style = s`). Or duplicate a `.tres` in `styles/` and edit it in the inspector. `Cartography.ids()` lists every id,
`Cartography.ids_for_family("sea")` one family.

**CartographyMap properties:** `journey`, `style`, `view`, `fixed_rect`, `follow_cells`, `show_route`, `show_places`,
`show_title`, `refresh_interval`, `scale_units` (the word under the scale bar), `show_marks`, `pan_zoom`, `zoom`,
`max_zoom`, `pan`, `joypad_device`, `tool`, `stamp_kind`, `stamp_note`, `found_maps`, `show_found`. Methods: `refresh()`,
`render_image(size)` and `export_png(path, size)` (both awaited), `cell_to_local()`, `world_to_local()`,
`local_to_cell()`, `local_to_world()`, `zoom_at()`, `pan_by()`, `reset_view()`, `erase_at()`, `found_overlays()`,
`busy_rects()` (the ground the title, compass, scale bar and names take, in the map's pixels).

**CartographyRecorder properties:** `journey`, `target` (defaults to the parent), `tile_layer`, `reveal_radius`,
`route_step`, `kind_data_layer` (default `map_kind`), `empty_kind`, `recording`, `terrain_callable`. Methods:
`record_now()`, `kind_at(cell)`, `mark_place(name, kind)`. Signal `revealed(count)`.

**Place kinds** (`CartographyJourney.Place`): `TOWN`, `CASTLE`, `CAVE`, `RUIN`, `CAMP`, `PORT`, `SHRINE`, `TREASURE`, `PEAK`,
`DANGER`, `DOOR`, `STAIRS`, each with its own drawn icon.

**Region names** (`journey.add_area(name, position)`) are lettered once the cell under them is revealed, and only where the
whole name fits inside its own ground: a land name on explored land, a sea name on explored water, a dungeon wing's name
in its room or on the unexplored paper beside it, never across a coast or a wall. A name too long for one line is broken
onto two; a small island's name with no room on the island goes on the sea beside it; a name with nowhere to sit is left
off rather than printed over something. A name keeps a clear gap from every place name and from the title, compass and
scale bar, so it never runs on into a neighbour, and it stays within a few lines of its position. Region names always
carry a soft halo, even in styles that letter place names bare, so they stay readable across mountains and the route.
Every name (region, place and the player's notes) is lettered on clear ground, as an engraver cuts the ground away: no
mountain, tree, wave or sounding is drawn under it, and the route breaks where it passes under it. A name broken onto
two lines keeps a gap between them that grows with the type. Put the position inside the region it names.

## The player's own marks

Your players can mark the map themselves: 12 stamps, a short note on any stamp, and lines they draw. Every
style inks them in its own hand (`mark_hand`): a wax seal on parchment, a pencilled sign on graph paper, a chalk sign on a
blueprint, a pixel sign on the pixel overworld, a glowing tube on the neon charts, a brush mark, a surveyor's plaque, a
woodcut. 48 styles x 12 stamps = 576 drawn marks, all from code.

**Stamps** (`CartographyJourney.Stamp`): `CAMP`, `DANGER`, `TREASURE`, `QUESTION`, `QUEST`, `SHOP`, `DOOR`, `BOSS`, `REST`, `LANDMARK`, `HEART`, `CROSS`.

```gdscript
# From code (a quest giver marks the map, a trap the player found):
var i := journey.add_mark(CartographyJourney.Stamp.DANGER, $Player.position, "Bridge out")
journey.set_mark_note(i, "Bridge out, take the ford")   # notes are cut to 40 characters
var k := journey.add_line(PackedVector2Array([a, b, c]))  # world px, two points or more (-1 if fewer)
journey.remove_mark(i)                                    # false for an index that does not exist
journey.remove_line(k)
journey.clear_marks()                                   # stamps and lines go; everything explored stays

# Or let the player do it on the map with the mouse:
map.tool = CartographyMap.Tool.STAMP     # NONE (look and pan), STAMP, DRAW, ERASE
map.stamp_kind = CartographyJourney.Stamp.TREASURE
map.stamp_note = "Dig here"              # the note the next stamp carries ("" for none)
map.mark_added.connect(func(i: int) -> void: print("stamp ", i))
```

With `tool` set, a left click places a stamp (`STAMP`), a left drag draws a line that ends in an arrow (`DRAW`), and a
click erases the nearest stamp, or else the line under the cursor (`ERASE`); `erase_at(point)` does the same from code.
Signals: `mark_added(index)`, `line_drawn(index)`, `mark_erased(what, index)` (`what` is `"mark"` or `"line"`).
A note is set beside its stamp, on whichever side (right, left, above, below) covers no place name and no other note;
when no side is free it tries half a step above or below the right and left sides, and else takes the spot beside the stamp
that covers least of what is already lettered. The compass rose keeps off the player's stamps: a corner clear of them
wins, and when every corner holds one a smaller rose is tried in each corner. Place names make room for stamps. Region names keep clear of
stamps where they can; where they cannot, the name is lettered anyway and the stamp sits over it, as ink on a printed map,
in the spot the stamps cover least (a region name still keeps off place names, notes and the sheet's furniture). A stamp, note or line set on
ground of nearly its own ink's value (dark ink on the crypt's black paper, white on pale stone) gets a soft backing in
whichever of the style's paper, land and wall colours contrasts most, so a mark reads wherever the player puts it.
`show_marks = false` hides them all. `export_png()` keeps them. Stamps, notes and lines are saved with the journey,
in the Resource and in the JSON.

**Pan and zoom.** `map.pan_zoom = true` lets the player look closer: the mouse wheel (or a pinch) zooms about the cursor up
to `max_zoom` (6 by default). A drag pans: the left button while `tool` is `NONE`, the middle or right button always. A
gamepad's right stick pans and its triggers zoom (`joypad_device`, -1 for none). From code: `map.zoom`, `map.pan`
(cells from the view's own centre), `zoom_at(point, factor)`, `pan_by(pixels)`, `reset_view()`, and the signal
`view_changed(zoom, pan)`. The frame, the title, the compass and the scale bar stay where they are while the map moves under
them. The scale bar measures again at every zoom. The view is held over what has been explored (or `fixed_rect`).
`export_png()` while zoomed exports that view, with the furniture where the player sees it.

## Found maps (1.3.0)

A `CartographyFoundMap` is a map the player finds: its own small journey (the cells it shows and the places it names), an X,
the dotted path to the X, a note, how many pieces it is torn into and which of them the player holds, and how old it looks.
A `CartographyFoundSheet` draws it in any style: the map is drawn by the same renderer as the player's journey, then torn,
aged and inked on top. A `CartographyMap` lays its path and X over the player's own map once the two share a place.

```gdscript
# 1. Make the map (or take a ready one: Cartography.found("found_pirate_chart") returns a private copy).
var fm := CartographyFoundMap.new()
fm.journey.cell_size = 16.0                       # the same cell size as the player's journey
fm.title = "The Drowned Captain's Hoard"
fm.reveal_region(Vector2i(122, 30), Vector2i(24, 16), rec.kind_at)   # cells, half-sizes, Callable(Vector2i) -> Kind
fm.add_landmark("The Sunken Bell", bell_pos, CartographyJourney.Place.SHRINE)  # world px; name it as in your world
fm.x_position = hoard_pos                         # world px
fm.path = PackedVector2Array([bell_pos, rock_pos, hoard_pos])
fm.note = "Under the bell's shadow"               # cut to 40 characters
fm.pieces = 4                                     # 1 (whole) to 9
fm.found = 0                                      # bit i = piece i held; nothing yet
fm.scorch = 0.6; fm.stain = 0.3; fm.folds = 2; fm.seal = true; fm.torn_corner = 3; fm.faded = 0.8

# 2. Pick up pieces as the player finds them (signals: piece_found(index), completed).
fm.find_piece(2)                 # false if held already or out of range
var i := fm.find_next_piece()    # the lowest missing piece, -1 when all are held

# 3. Show it: a sheet in your UI, or a full-screen reading view.
var sheet := CartographyFoundSheet.new()
sheet.found_map = fm
sheet.style = Cartography.style("pirate_chart")
sheet.size = Vector2(720, 470)
add_child(sheet)
var view := CartographyFoundSheet.open(self, fm, Cartography.style("pirate_chart"))   # ESC, right click or a click off it closes

# 4. Lay its path and X over the player's map.
map.found_maps = [fm]
```

**Pieces.** A sheet is torn into `pieces` (1 to 9) along jagged, slanting tears that neighbours share point for point, so
the pieces join exactly. Pieces the player does not hold are drawn as a faint ghost of the paper with a dashed edge
(`show_missing = false` hides them). A piece picked up while the sheet is on screen slides and turns into place over
`join_time` seconds (`animate_joins`), then the sheet emits `piece_joined(index)`. An open tear shows the paper's lighter
core; once its neighbour is back only a trace of it and a dark seam remain. The path and the X are drawn only on pieces in
hand; the note only where its whole box lies on them.

**The finish** (all `CartographyFoundMap` properties, seeded by `seed`): `scorch` (0..1) chars the sheet's own border,
never a tear (the tears came after the fire); `stain` (0..1) adds water stains with tide rings; `folds` (0..4) folds the
sheet in halves, thirds and quarters, with creases, a soft shadow and worn spots where folds cross; `seal` presses a wax
seal in the style's hand with `seal_sign` (a `CartographyJourney.Stamp`) struck into it, placed clear of the X, its note,
the path, the title, the compass, the scale bar and every name, and never moving as pieces join; `torn_corner` (-1 none,
0 to 3) tears a corner away; `faded` (0..1) fades the X, the path and the note.

**The lamp.** With `lamp = true` the sheet is dim except a warm pool of light where faded ink reads again. It stands over the
X and its note (`lamp_position` (-1, -1)), or over the piece in hand nearest the X while the X's piece is missing, or wherever
you put it; `lamp_radius` (0 = 30% of the shorter side, or more so the X and the whole note are lit, up to half of it);
`lamp_follows_mouse` (while the mouse is over the sheet; off it the lamp goes back home). It lights only the pieces in hand.
The reading view turns it on for a faded map and puts it on the mouse.

**Where the note goes.** Beside the X, clear of its ink: right, left, above or below, whichever covers the least of the
title, compass, scale bar and names, stays on drawn ground and inside the frame, and lies wholly on pieces in hand (until
then it is not drawn). Region and place names on a found map are set clear of the X.

**On the player's map.** `map.found_maps` takes any number of found maps. Each is laid over the journey (its path dotted in
the style's mark ink, the X stamped in the style's hand, both on a paper band so they read over terrain) when the player
holds `overlay_pieces` of its pieces (0 = all) and the two share a place: a landmark named like one of the journey's places
(any case), or the player has revealed the cell of a landmark or of the X. `found_overlays()` lists the ones drawn now;
`show_found = false` hides them; `export_png()` keeps them.

**Saving.** `fm.to_dict()` is JSON-safe (format `cartography-found/1`: the journey, the X, path, note, pieces held and the
finish); `fm.from_dict(d)` reads it back. A found map is also a Resource (`ResourceSaver.save`).

**CartographyFoundMap:** `title`, `journey`, `x_position`, `show_x`, `path`, `note`, `pieces`, `found`, `scorch`,
`stain`, `folds`, `seal`, `seal_sign`, `torn_corner`, `faded`, `seed`, `overlay_pieces`. Methods: `reveal_region()`,
`reveal_rect()`, `add_landmark()`, `add_area()`, `has_piece()`, `find_piece()`, `find_next_piece()`, `find_all()`,
`found_count()`, `is_complete()`, `shares_place_with()`, `overlay_ready()`, `to_dict()`, `from_dict()`.

**CartographyFoundSheet:** `found_map`, `style`, `lamp`, `lamp_position`, `lamp_radius`, `lamp_follows_mouse`,
`show_missing`, `animate_joins`, `join_time`, `scale_units`. Methods: `refresh()`, static `open(parent, found_map, style,
units)` (returns the sheet, or null with a warning when given no parent or no map). Signals: `piece_joined(index)`,
`closed`.

**The catalogue.** `Cartography.found_ids()`, `Cartography.found_info(id)` (the row), `Cartography.found(id)` (a new map
with that row's region, tear and finish), `Cartography.found_for_style(style_id)`, `Cartography.found_preview_path(id)`
(its preset scene).

## The 48 found maps

Each found-map preset is one region of a sample world, drawn in one style, torn and aged by one of twelve recipes. Change
any of it on the copy `Cartography.found(id)` returns.

### Survey (12 found maps)

- `found_explorers_parchment`: *The Bell-Ringer's Hoard* in `explorers_parchment`; 4 pieces, 4 held, scorched, stained, 2 folds
- `found_royal_atlas`: *Cragspire Cache* in `royal_atlas`; 6 pieces, 4 held, stained, 3 folds, a wax seal, a corner torn away
- `found_field_notebook`: *The Wrecker's Purse* in `field_notebook`; 3 pieces, 2 held, scorched, 1 fold, a corner torn away, faded ink under a lamp
- `found_woodcut`: *The Greenwold Gold* in `woodcut`; 9 pieces, 8 held, scorched, stained, 4 folds, a wax seal
- `found_sepia_engraving`: *Greywatch Silver* in `sepia_engraving`; one whole sheet, scorched, stained, 2 folds, a wax seal, a corner torn away
- `found_topographic`: *The Lantern Bride's Dowry* in `topographic`; 5 pieces, 4 held, stained, a corner torn away, faded ink under a lamp
- `found_watercolour_journal`: *Thornfield Tithe* in `watercolour_journal`; 2 pieces, 1 held, scorched, stained, 1 fold, a wax seal
- `found_treasure_map`: *The Barrow-King's Crown* in `treasure_map`; 8 pieces, 8 held, scorched, stained, 4 folds, a corner torn away
- `found_pilgrims_way`: *The Bell-Ringer's Hoard* in `pilgrims_way`; 4 pieces, 3 held, scorched, 2 folds, faded ink under a lamp
- `found_charcoal_rubbing`: *Cragspire Cache* in `charcoal_rubbing`; 7 pieces, 6 held, scorched, stained, 3 folds, a wax seal, a corner torn away
- `found_hasty_copy`: *The Wrecker's Purse* in `hasty_copy`; 6 pieces, 6 held, scorched, stained, a wax seal, a corner torn away
- `found_relief_atlas`: *The Greenwold Gold* in `relief_atlas`; 2 pieces, 2 held, stained, 2 folds, a wax seal, faded ink under a lamp

### Sea charts (12 found maps)

- `found_admiralty_chart`: *Greywatch Silver* in `admiralty_chart`; 9 pieces, 8 held, scorched, stained, 4 folds, a wax seal
- `found_portolan`: *The Lantern Bride's Dowry* in `portolan`; one whole sheet, scorched, stained, 2 folds, a wax seal, a corner torn away
- `found_pirate_chart`: *Thornfield Tithe* in `pirate_chart`; 5 pieces, 4 held, stained, a corner torn away, faded ink under a lamp
- `found_night_navigator`: *The Barrow-King's Crown* in `night_navigator`; 2 pieces, 1 held, scorched, stained, 1 fold, a wax seal
- `found_whalers_log`: *The Bell-Ringer's Hoard* in `whalers_log`; 8 pieces, 8 held, scorched, stained, 4 folds, a corner torn away
- `found_coastal_pilot`: *Cragspire Cache* in `coastal_pilot`; 4 pieces, 3 held, scorched, 2 folds, faded ink under a lamp
- `found_arctic_chart`: *The Wrecker's Purse* in `arctic_chart`; 7 pieces, 6 held, scorched, stained, 3 folds, a wax seal, a corner torn away
- `found_tropic_isles`: *The Greenwold Gold* in `tropic_isles`; 6 pieces, 6 held, scorched, stained, a wax seal, a corner torn away
- `found_storm_chart`: *Greywatch Silver* in `storm_chart`; 2 pieces, 2 held, stained, 2 folds, a wax seal, faded ink under a lamp
- `found_bathymetric`: *The Lantern Bride's Dowry* in `bathymetric`; 4 pieces, 4 held, scorched, stained, 2 folds
- `found_merchant_ledger`: *Thornfield Tithe* in `merchant_ledger`; 6 pieces, 4 held, stained, 3 folds, a wax seal, a corner torn away
- `found_ghost_sea`: *The Barrow-King's Crown* in `ghost_sea`; 3 pieces, 2 held, scorched, 1 fold, a corner torn away, faded ink under a lamp

### Dungeon plans (12 found maps)

- `found_graph_paper`: *The Warden's Tithe* in `graph_paper`; 2 pieces, 1 held, scorched, stained, 1 fold, a wax seal
- `found_blueprint`: *The Drowned Chest* in `blueprint`; 8 pieces, 8 held, scorched, stained, 4 folds, a corner torn away
- `found_cave_survey`: *The Cook's Coin* in `cave_survey`; 4 pieces, 3 held, scorched, 2 folds, faded ink under a lamp
- `found_castle_plan`: *Ash Relic* in `castle_plan`; 7 pieces, 6 held, scorched, stained, 3 folds, a wax seal, a corner torn away
- `found_mine_survey`: *The Gaoler's Key* in `mine_survey`; 6 pieces, 6 held, scorched, stained, a wax seal, a corner torn away
- `found_crypt`: *Below the Stair* in `crypt`; 2 pieces, 2 held, stained, 2 folds, a wax seal, faded ink under a lamp
- `found_sewer_plan`: *The Warden's Tithe* in `sewer_plan`; 4 pieces, 4 held, scorched, stained, 2 folds
- `found_arcane_vault`: *The Drowned Chest* in `arcane_vault`; 6 pieces, 4 held, stained, 3 folds, a wax seal, a corner torn away
- `found_ruin_rubbing`: *The Cook's Coin* in `ruin_rubbing`; 3 pieces, 2 held, scorched, 1 fold, a corner torn away, faded ink under a lamp
- `found_lava_depths`: *Ash Relic* in `lava_depths`; 9 pieces, 8 held, scorched, stained, 4 folds, a wax seal
- `found_ice_cavern`: *The Gaoler's Key* in `ice_cavern`; one whole sheet, scorched, stained, 2 folds, a wax seal, a corner torn away
- `found_pixel_dungeon`: *Below the Stair* in `pixel_dungeon`; 5 pieces, 4 held, stained, a corner torn away, faded ink under a lamp

### Arcane and modern (12 found maps)

- `found_star_chart`: *The Bell-Ringer's Hoard* in `star_chart`; 7 pieces, 6 held, scorched, stained, 3 folds, a wax seal, a corner torn away
- `found_holo_scan`: *Cragspire Cache* in `holo_scan`; 6 pieces, 6 held, scorched, stained, a wax seal, a corner torn away
- `found_terminal_green`: *The Wrecker's Purse* in `terminal_green`; 2 pieces, 2 held, stained, 2 folds, a wax seal, faded ink under a lamp
- `found_neon_grid`: *The Greenwold Gold* in `neon_grid`; 4 pieces, 4 held, scorched, stained, 2 folds
- `found_dreamscape`: *Greywatch Silver* in `dreamscape`; 6 pieces, 4 held, stained, 3 folds, a wax seal, a corner torn away
- `found_infernal`: *The Lantern Bride's Dowry* in `infernal`; 3 pieces, 2 held, scorched, 1 fold, a corner torn away, faded ink under a lamp
- `found_fae_glade`: *Thornfield Tithe* in `fae_glade`; 9 pieces, 8 held, scorched, stained, 4 folds, a wax seal
- `found_pixel_overworld`: *The Barrow-King's Crown* in `pixel_overworld`; one whole sheet, scorched, stained, 2 folds, a wax seal, a corner torn away
- `found_crayon`: *The Bell-Ringer's Hoard* in `crayon`; 5 pieces, 4 held, stained, a corner torn away, faded ink under a lamp
- `found_stained_glass`: *Cragspire Cache* in `stained_glass`; 2 pieces, 1 held, scorched, stained, 1 fold, a wax seal
- `found_recon`: *The Wrecker's Purse* in `recon`; 8 pieces, 8 held, scorched, stained, 4 folds, a corner torn away
- `found_cyber_wire`: *The Greenwold Gold* in `cyber_wire`; 4 pieces, 3 held, scorched, 2 folds, faded ink under a lamp

## Performance

Measured on this pack's test machine (Godot 4.7.2, AMD Radeon integrated graphics, both renderers), with the
island sample (4268 cells) on a 1280x720 sheet: a full redraw (fields, symbols, labels) takes **under 60 ms**;
a redraw while the player walks, which only writes the newly revealed cells, takes **under 25 ms**; with the
finished sheet on screen a frame costs **under 16 ms** (vsync off). Rebuilds happen at most every
`refresh_interval` seconds (0.2 by default), only when the journey changed, and never while the map is hidden (it catches
up the moment it is shown), so a map in a closed pause menu does not redraw.
Redraw in GDScript is the expensive part: for a large world, open the map on demand rather than keeping a full-screen
sheet redrawing during play, or use a small FOLLOW minimap.

## The 48 styles

### Survey (12, drawn over the island sample)

- `explorers_parchment`: pen hatching on stained parchment, ripple coasts, a red dashed route
- `royal_atlas`: watercolour washes, painted mountains, a graduated checker border, a fleur-de-lis rose
- `field_notebook`: pencil on a ruled notebook page, a dotted walk, a north arrow
- `woodcut`: black engraved sea lines, bold carved mountains, a white land
- `sepia_engraving`: stippled land, eight ripple lines, rope border, all in sepia
- `topographic`: contour lines every rise, a graticule, a modern compass ring
- `watercolour_journal`: loose pastel washes with pooled edges, no outlines, a travel-journal page
- `treasure_map`: burnt edges, dark aged paper, a dashed trail to a red cross
- `pilgrims_way`: illuminated vellum, a gilded border, a red road of arrows
- `charcoal_rubbing`: chalk and charcoal on black paper, smudged coasts
- `hasty_copy`: ochre land blocked in fast, folded twice, a wandering ink line
- `relief_atlas`: hill-shaded relief in hypsometric greens and browns, a deep blue sea

### Sea charts (12, drawn over the island sample)

- `admiralty_chart`: soundings, a blue shallows band, buff land, a plan title block
- `portolan`: rhumb lines radiating from five points across bare vellum seas, a wind rose
- `pirate_chart`: a dark teal sea with a serpent in it, singed corners, a ship
- `night_navigator`: pale cyan coasts on a navy sheet, lantern-gold route
- `whalers_log`: a slate grey page, engraved swell lines, a whaler's loose hand, a whale in the strait
- `coastal_pilot`: ten ripple lines hugging every coast, dense hatching, a pilot's soundings
- `arctic_chart`: snow-white land, pale ice-blue sea, dark blue coasts and frost hatching
- `tropic_isles`: turquoise shallows falling to deep navy, green islands, sand rings
- `storm_chart`: slate sheet, dark land, white wave marks, red route of warnings
- `bathymetric`: five depth bands from cyan to midnight, a bare white land
- `merchant_ledger`: cream land ruled onto a dark green ledger, a double-ruled trade road
- `ghost_sea`: drowned-green mist, glowing coasts, a spectral glow over the sheet

### Dungeon plans (12, drawn over the dungeon sample)

- `graph_paper`: old school blue graph paper, hatched rock around every room
- `blueprint`: white on blueprint blue, stone walls, a plan title block
- `cave_survey`: stippled tan floors, crosshatched rock, a caver's footprints
- `castle_plan`: solid black walls (poche) on cream, an architect's plan
- `mine_survey`: brown survey paper, timbered stone, a grid of shafts
- `crypt`: bone-white floors on black, hatched in bone, a skull at the end
- `sewer_plan`: murky green plan, glowing sludge, brick walls
- `arcane_vault`: violet floors on deep purple, glowing walls, a rune-bright glow
- `ruin_rubbing`: a rubbing: charcoal-dark floors on pale paper, crosshatched rock, chalk route
- `lava_depths`: black rock, a lava pool where the water was, ember-red walls
- `ice_cavern`: white floors, solid ice-blue walls, a frozen pool
- `pixel_dungeon`: 8-bit dungeon: grey floors, brick walls, pixel lettering

### Arcane and modern (12, drawn over the island sample)

- `star_chart`: constellation lines from place to place on a starry night sheet
- `holo_scan`: a cyan hologram: filled land, dot grid, scanlines
- `terminal_green`: phosphor-green contour lines on black, a CRT scanline finish
- `neon_grid`: synthwave: a magenta grid, cyan coasts, glowing everything
- `dreamscape`: pastel washes on dusky lilac paper, soft edges, a sun rose
- `infernal`: black-red land cracked with fire, a molten sea
- `fae_glade`: luminous greens and gold under drifting cloud, a gilded walk
- `pixel_overworld`: 8-bit overworld: pixel symbols, pixel lettering, a pixelated sheet
- `crayon`: a child's crayon map: thick wobbly coasts, bright flat colour
- `stained_glass`: jewel-toned panes set in black lead lines
- `recon`: olive-drab military sheet, lettered map squares, contour relief
- `cyber_wire`: magenta wireframe coasts over a cyan dot field, nothing filled

## Every style parameter

Each style is a `CartographyStyle` resource; these are its properties, in inspector order.

**Paper**

- `paper_mode` (default `1`, range 0..7): 0 plain, 1 parchment (stains + fibres), 2 graph paper, 3 blueprint, 4 ruled notebook, 5 night sky, 6 terminal, 7 felt / board
- `paper_color` (default `Color("e9dcbc")`): see the inspector.
- `paper_color2` (default `Color("b89d6a")`): Stains, grid lines, stars or scanlines, depending on the paper.
- `grain` (default `0.35`, range 0.0..1.0): see the inspector.
- `stains` (default `0.4`, range 0.0..1.0): see the inspector.
- `vignette` (default `0.35`, range 0.0..1.0): see the inspector.
- `creases` (default `0`, range 0..4): Fold creases across the sheet (0 = flat).
- `burnt_edge` (default `0.0`, range 0.0..1.0): Charred, torn edge of the sheet (0 = clean cut).

**Land**

- `land_mode` (default `1`, range 0..6): 0 flat fill, 1 hatching, 2 stipple, 3 watercolour wash, 4 outline only, 5 contour lines, 6 hill shade
- `land_color` (default `Color("e2cf9f")`): see the inspector.
- `land_ink` (default `Color("6b4a2b")`): Hatching, stipple and contour ink.
- `hatch_spacing` (default `6.0`, range 2.0..24.0): see the inspector.
- `hatch_angle` (default `45.0`, range -180.0..180.0): see the inspector.
- `terrain_lines` (default `0.0`, range 0.0..4.0): Ink lines (px) where forest, hills, sand and snow meet (0 = none; stained glass leads, crayon outlines).
- `forest_color` (default `Color("7d8a4a")`): see the inspector.
- `mountain_color` (default `Color("9a7a52")`): see the inspector.
- `sand_color` (default `Color("e8d29a")`): see the inspector.
- `snow_color` (default `Color("f6f4ee")`): see the inspector.

**Water**

- `sea_mode` (default `1`, range 0..6): 0 flat, 1 ripple lines along the coast, 2 engraved horizontal lines, 3 wash (deepens offshore), 4 none (paper), 5 depth bands, 6 wave marks
- `water_color` (default `Color("c9cfb0")`): see the inspector.
- `deep_color` (default `Color("a8b49a")`): see the inspector.
- `ripple_count` (default `4`, range 0..12): see the inspector.
- `ripple_spacing` (default `0.08`, range 0.02..0.3): see the inspector.

**Coast and walls**

- `coast_width` (default `1.6`, range 0.0..6.0): see the inspector.
- `coast_color` (default `Color("4a3322")`): see the inspector.
- `coast_halo` (default `0.3`, range 0.0..1.0): A soft shadow (or glow) hugging the coast on the water side.
- `wall_mode` (default `1`, range 0..4): Interior walls: 0 solid fill, 1 hatched, 2 crosshatched rock, 3 outline only, 4 stone blocks
- `wall_color` (default `Color("3a2a1c")`): see the inspector.

**Unexplored**

- `fog_mode` (default `0`, range 0..4): 0 blank paper, 1 hatched, 2 dark fog, 3 drifting cloud, 4 grid only
- `fog_color` (default `Color("d8c9a4")`): see the inspector.
- `edge_mode` (default `1`, range 0..3): 0 soft fade, 1 ragged ink, 2 torn line, 3 glowing rim
- `edge_width` (default `0.5`, range 0.0..1.0): see the inspector.

**Grid**

- `grid_mode` (default `0`, range 0..4): 0 none, 1 cell grid, 2 lat/long graticule, 3 dot grid, 4 lettered map squares
- `grid_color` (default `Color(0.4, 0.3, 0.2, 0.25)`): see the inspector.
- `grid_every` (default `8`, range 1..64): see the inspector.
- `rhumb_lines` (default `0`, range 0..32): Rhumb lines radiating from compass points across the sea (portolan charts).
- `rhumb_color` (default `Color(0.55, 0.2, 0.15, 0.5)`): see the inspector.

**Symbols**

- `glyph_mode` (default `1`, range 0..6): 0 none, 1 pen sketch, 2 bold woodcut, 3 painted, 4 pixel, 5 plan symbols, 6 neon
- `glyph_color` (default `Color("4a3322")`): see the inspector.
- `glyph_density` (default `1.0`, range 0.0..2.0): see the inspector.
- `glyph_size` (default `1.0`, range 0.5..2.5): see the inspector.
- `soundings` (default `false`): Depth soundings (small numbers) scattered over open water.
- `sea_creature` (default `false`): A sea creature drawn in open water.

**Route**

- `route_mode` (default `1`, range 0..8): 0 hidden, 1 dashed, 2 dotted, 3 solid with arrows, 4 footprints, 5 double line, 6 glowing, 7 pixel steps, 8 constellation (straight lines from place to place, a star on each)
- `route_color` (default `Color("a3322a")`): see the inspector.
- `route_width` (default `2.6`, range 0.5..6.0): see the inspector.
- `marker_mode` (default `6`, range 0..6): Where the player is now: 0 cross (reads as "the goal": for a treasure map), 1 ship, 2 figure, 3 flag, 4 pin, 5 radar blip, 6 traveller token (a filled ring)
- `marker_color` (default `Color("a3322a")`): see the inspector.

**Places and lettering**

- `place_mode` (default `0`, range 0..4): 0 pen icons, 1 dots, 2 painted icons, 3 pixel icons, 4 neon icons
- `label_color` (default `Color("3a2618")`): see the inspector.
- `font_mode` (default `0`, range 0..4): 0 engraved capitals, 1 italic hand, 2 stencil, 3 pixel, 4 brush
- `label_size` (default `9.0`, range 6.0..20.0): see the inspector.
- `label_halo` (default `true`): A light halo behind letters so they read over hatching.

**Player marks**

- `mark_hand` (default `0`, range 0..8): How the player's own stamps, notes and drawn lines are inked: 0 pen, 1 wax seal, 2 pencil, 3 chalk, 4 pixel, 5 neon, 6 brush, 7 plan plaque, 8 woodcut
- `mark_color` (default `Color("3a2618")`): Ink of the player's stamps, notes and drawn lines.
- `mark_accent` (default `Color("a3322a")`): Wax, fill or glow of the player's stamps.
- `mark_size` (default `1.0`, range 0.5..2.5): Size of a stamp and its note (1 = 15 px across on a 480 x 320 sheet; it grows with the sheet).
- `line_width` (default `2.0`, range 0.5..6.0): Width (px) of a line the player draws.

**Compass, frame, title**

- `compass_mode` (default `3`, range 0..8): 0 none, 1 north arrow, 2 four-point star, 3 sixteen-point rose, 4 rose with fleur-de-lis, 5 sun rose, 6 modern ring, 7 pixel, 8 radar sweep
- `compass_corner` (default `3`, range 0..3): 0 top left, 1 top right, 2 bottom left, 3 bottom right
- `compass_size` (default `1.0`, range 0.5..2.5): see the inspector.
- `compass_color` (default `Color("4a3322")`): see the inspector.
- `compass_accent` (default `Color("a3322a")`): see the inspector.
- `frame_mode` (default `2`, range 0..9): 0 none, 1 single rule, 2 double rule, 3 graduated checker band, 4 rope, 5 corner flourishes, 6 terminal brackets, 7 plan title block, 8 gilded, 9 pixel
- `frame_color` (default `Color("4a3322")`): see the inspector.
- `frame_width` (default `0.5`, range 0.0..1.0): see the inspector.
- `margin` (default `0.05`, range 0.0..0.2): Space between the sheet edge and the map, as a fraction of the shorter side.
- `cartouche_mode` (default `2`, range 0..6): 0 none, 1 framed box, 2 scroll banner, 3 ribbon, 4 terminal header, 5 plan block, 6 plain title
- `cartouche_corner` (default `0`, range 0..4): 0 top left, 1 top right, 2 bottom left, 3 bottom right, 4 top centre
- `title_color` (default `Color("3a2618")`): see the inspector.
- `scale_bar` (default `true`): see the inspector.

**Finish**

- `finish_mode` (default `0`, range 0..3): 0 none, 1 pixelate, 2 scanlines, 3 bloom-ish glow
- `finish_amount` (default `0.5`, range 0.0..1.0): see the inspector.
- `wobble` (default `0.3`, range 0.0..1.0): Hand-drawn wobble on every ink line.
- `zoom_cells` (default `0.0`, range 0.0..400.0): How many cells of the journey fit across the sheet (0 = fit everything explored).
- `seed` (default `1`): see the inspector.

## The demo

Open `godot/` as a project and press Play. An explorer walks the island and the map fills in. **Left / Right:** style ·
**Tab:** island / dungeon · **W A S D:** walk the explorer yourself · **Space:** pause · **R:** set out again ·
**E:** export the map as a PNG (the path is shown on screen) · **M:** the marking tool (look and pan, stamp, draw a
line, erase; then click or drag on the map) · **Q:** the next stamp · **N:** the note it carries · **C:** clear the marks ·
**mouse wheel / right drag:** zoom and pan · **Z:** the whole map again · **F:** read the found map of the style on screen
(its reading view; F again or Esc puts it away) · **P:** pick up its next piece (watch it join while the sheet is open) ·
**L:** the lamp on or off while it is open. Each sample journey starts with 12 of the player's stamps, two notes
and one drawn line, and each style comes with its found map, one piece in hand; when every piece is held and the walk has
reached a place it names, its path and X appear on the map.

## Version 1.3.0

- Found maps: `CartographyFoundMap` and `CartographyFoundSheet` (above). Sheets torn into 1 to 9 pieces that join as they
  are picked up, scorched, stained, folded, sealed, a corner lost, faded ink under a lamp, drawn in every style; a full-screen
  reading view; the path and X laid over the player's map once the two share a place.
- 48 found-map presets (`presets/found/`), one per style; `Cartography.found_ids()`, `found_info()`, `found()`,
  `found_for_style()`.
- `CartographyMap`: `found_maps`, `show_found`, `found_overlays()`, `busy_rects()`. Nothing else changed in how a
  journey map draws.
- The demo: F, P and L (above).

## Version 1.2.0

- The player's own marks: 12 stamps, a note on any stamp, and lines they draw with an arrow at the end, inked in each
  style's own hand (new style parameters `mark_hand`, `mark_color`, `mark_accent`, `mark_size`, `line_width`).
  Placed from code or by the player with the mouse (`tool`), saved in the journey, kept by `export_png()`.
- Pan and zoom on the map (`pan_zoom`): mouse wheel, pinch, drag, a gamepad's right stick and triggers. The frame, title,
  compass and scale bar stay put; the scale bar measures again at every zoom.
- The journey JSON is format `cartography/2` (adds `marks` and `lines`); 1.x files still load.
- The demo has the marking tools and the zoom (keys above).

## Version 1.1.0

- Region names sit inside the region they name (two lines when one does not fit), never across a coast or a wall, with
  a clear gap from place names and the sheet's furniture.
- The title, the compass and the scale bar move off the route and the traveller when the style's own corner is taken.
- The walker is drawn as a traveller token by default (`marker_mode` 6); the cross (mode 0) now means the goal and is
  kept only on `treasure_map`, whose road ends at the prize.
- The seven close-in styles (`field_notebook`, `watercolour_journal`, `whalers_log`, `coastal_pilot`, `terminal_green`,
  `fae_glade`, `crayon`) now frame the whole journey instead of cropping it (`zoom_cells` still crops if you set it).
- Washed-out and low-contrast styles redrawn: `fae_glade`, `dreamscape` (a dusky lilac page, darker names and
  coasts, a sea of its own value), `treasure_map`, `sepia_engraving`, `charcoal_rubbing`, `portolan`, `ruin_rubbing`, `star_chart`,
  `cyber_wire` (a clearer land and sea step, a heavier route), `whalers_log` (a darker slate page); `ghost_sea`,
  `neon_grid`, `infernal`, `terminal_green` keep a dark halo under their names (`terminal_green` also lights its land),
  and the glow is softer; the scanline finish's colour fringe is narrower so small lettering stays sharp.
- The sample dungeon's walk follows its corridors (`CartographySample.dungeon_route()`), so the plan draws the halls.
- A preview scene run alone (F6) centres its sheet and fills the window; before, it sat on the window's corner.

## Renderers

Every style and every found map was rendered and photographed under Forward+ and Compatibility with zero shader or
script errors. The
optional finishes (`finish_mode` pixelate, scanlines, glow) read the screen texture, which both renderers support.

## Licence and AI

See `LICENSE.txt`: use the maps in any number of games, commercial or free; do not resell or redistribute the files as a
pack. This pack is AI-generated (every shader and script was written by an AI); the store page says so.
Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
