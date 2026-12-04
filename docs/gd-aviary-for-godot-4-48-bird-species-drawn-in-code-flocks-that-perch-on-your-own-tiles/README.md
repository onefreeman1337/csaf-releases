# Aviary: 48 Birds Drawn in Code for Godot 4 — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Aviary: 48 Birds Drawn in Code for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/godot-collection  
**Docs published:** 2026-12-04


---

# Aviary for Godot 4: 48 Bird Species Drawn in Code

Birds for a Godot 4 2D game, every one drawn by code at runtime: 48 species that perch along your roof ridges, wires
and branches, peck and hop on the ground, swim on the water, and lift off when the player comes close, then come back
and land. No image files: each bird is painted once into a shared atlas from its species record, then drawn as one
textured quad a frame.

Made for **Godot 4.7** (run on 4.7.2). Earlier 4.x versions were not run. 2D only. Works under **Forward+** and
**Compatibility** (the web renderer); every species was photographed under both.

## Install

1. Copy the folder `addons/aviary/` into your project (keep the path `res://addons/aviary/`).
2. Nothing to enable: the classes register themselves (`Aviary2D`, `AviaryFlock2D`, `AviaryCatalog`, `AviaryPaint`,
   `AviaryAtlas`, `AviarySim`).
3. Open `demo/demo.tscn` in this project first: Left / Right pages through the 48 species, Space switches between the
   photograph and the live flock, M opens the town map, and the mouse walks near the birds and scatters them.

## Birds on your own map: Aviary2D

`Aviary2D` reads your TileMapLayers once and lands birds where your tiles say they can be:

- **perch**: the open top edge of every cell in `perch_layers` (a cell with no cell above it in that layer): roof
  ridges, wall tops, fences. Two spots per edge cell.
- **ground**: every cell of `ground_layers` (birds peck and hop there).
- **water**: every cell of `water_layers` (ducks, swans and puffins swim there).

A tile's custom data string named `aviary` (`perch`, `ground`, `water` or `none`) overrides its layer, so one layer can
hold all three. Then it releases every species in `species_ids`, each as a flock of its own size on its own kind of
spot, keeps neighbours about a body length apart, and scatters them from the player.

```gdscript
var birds := Aviary2D.new()
birds.perch_layers = [$Roofs]
birds.ground_layers = [$Grass]
birds.water_layers = [$Pond]
birds.species_ids = PackedStringArray(["house-sparrow", "rock-pigeon", "mallard", "barn-swallow"])
add_child(birds)   # above your ground and building layers, below your characters (or y-sort it)
```

| export | what it does |
| --- | --- |
| `perch_layers` / `ground_layers` / `water_layers` | the TileMapLayers read for each kind of spot |
| `data_layer` | the custom data layer name that overrides a tile's kind (default `aviary`) |
| `species_ids` | the species to release, ids from the table below |
| `extra_species` | your own records from `AviaryCatalog.make_species()` |
| `max_birds` | a ceiling on the birds released (default 40) |
| `bird_scale` · `watch` · `watch_group` · `flee_distance` · `return_after` · `restless` · `life_seed` · `detail` | as on AviaryFlock2D below |
| `auto_rebuild` | re-read the layers when their number of used cells changes (checked once a second) |

Methods: `rebuild()` (call it after you change the map by script) · `spot_counts()` · `scatter(from)` ·
`count_resting()` · `count_birds()` · signal `bird_fled(species_id, at)`. Orthogonal TileMapLayers only.

## Place one flock by hand: AviaryFlock2D

Drag a preset from `addons/aviary/presets/<plan>/<species>.tscn` into your level, or make one in code:

```gdscript
var gulls := AviaryCatalog.instantiate("herring-gull") as AviaryFlock2D
gulls.count = 5
gulls.position = harbour_wall_top   # perching and ground birds line up / peck around this point
add_child(gulls)
```

Put the player in the group `aviary_watch` (or add it to the flock's `watch` array) and the birds take off when it
comes within `flee_distance`, then land again a few seconds later.

| export | what it does |
| --- | --- |
| `species` | a species id from the table below |
| `count` | birds in the flock (0 = the species' own flock size) |
| `radius` | perching birds line up `radius` either side of the node; ground and water birds live in an ellipse this wide (it widens until the whole flock has room) |
| `perch_points` | your own perch points (local, where the feet go); empty = the line through the node |
| `bird_scale` | 1 suits a 32 px tile game, 0.5 a 16 px one |
| `watch` / `watch_group` | nodes the birds flee from (default group `aviary_watch`) |
| `flee_distance` | how close the player gets before the birds lift off |
| `return_after` | seconds before a scattered bird comes back (random between x and y) |
| `restless` | how often birds turn, peck and flit (1 = natural) |
| `life_seed` | the same seed gives the same flock |
| `custom_species` | your own record from `AviaryCatalog.make_species()`; used instead of `species` |
| `detail` | atlas pixels per screen pixel (2 keeps birds crisp under a 2x camera zoom) |

Methods: `scatter(from)` lifts every bird at once · `count_resting()` · `count_away()` · signal
`bird_fled(species_id, at)`.

## Recolour or add a species

```gdscript
var sp := AviaryCatalog.make_species("ash-finch", "songbird", 24,
	{"body": "#7a7f8a", "belly": "#e8e2d8", "head": "#5a5f6a", "wing": "#3a3e48"},
	[["cap", "#1a1a1a"], ["bar", "#f4f4f4"]])
var f := AviaryFlock2D.new()
f.custom_species = sp
add_child(f)
```

Plans: songbird, corvid, pigeon, swallow, woodpecker, kingfisher, hummingbird, parrot, toucan, gull, tern, puffin,
duck, swan, wader, raptor, owl, fowl, phoenix. Marks: cap, face, cheek, throat, mask, brow, nape, disc, chin, collar
(head); belly, breast, back, vent, rump, shoulder, flank (body); coverts, primaries, bar, bar2, tips, speculum (wing);
tailband, tailtip (tail).

## Frames and flight

Every bird has eight frames, painted side on: perch, alert (head up, tail cocked, crest raised), peck, three wingbeat
frames, glide, and swim (water birds) or hop. Eight flight styles: flap, bound (beats then a closed-wing dip), glide,
soar (wide circles), hover, dart, formation (a V behind a leader) and murmur (a starling cloud). Swifts never land.

## The 48 species

| id | name | plan | rests | flies | flock | length px |
| --- | --- | --- | --- | --- | --- | --- |
| `house-sparrow` | House Sparrow | songbird | perch | bound | 6 | 26 |
| `european-robin` | European Robin | songbird | perch | bound | 1 | 24 |
| `blue-tit` | Blue Tit | songbird | perch | bound | 4 | 21 |
| `goldfinch` | Goldfinch | songbird | perch | bound | 7 | 22 |
| `chaffinch` | Chaffinch | songbird | perch | bound | 5 | 25 |
| `northern-cardinal` | Northern Cardinal | songbird | perch | bound | 2 | 27 |
| `blue-jay` | Blue Jay | songbird | perch | bound | 3 | 34 |
| `american-robin` | American Robin | songbird | ground | bound | 2 | 33 |
| `wren` | Wren | songbird | perch | bound | 1 | 17 |
| `starling` | Starling | songbird | ground | murmur | 18 | 28 |
| `canary` | Canary | songbird | perch | bound | 3 | 21 |
| `bullfinch` | Bullfinch | songbird | perch | bound | 2 | 24 |
| `carrion-crow` | Carrion Crow | corvid | ground | flap | 3 | 44 |
| `raven` | Raven | corvid | ground | soar | 2 | 58 |
| `magpie` | Magpie | corvid | ground | glide | 2 | 46 |
| `rock-pigeon` | Rock Pigeon | pigeon | ground | flap | 8 | 34 |
| `collared-dove` | Collared Dove | pigeon | ground | flap | 2 | 31 |
| `barn-swallow` | Barn Swallow | swallow | perch | dart | 5 | 24 |
| `common-swift` | Common Swift | swallow | air | dart | 6 | 26 |
| `great-spotted-woodpecker` | Great Spotted Woodpecker | woodpecker | perch | bound | 1 | 32 |
| `kingfisher` | Kingfisher | kingfisher | perch | dart | 1 | 24 |
| `bee-eater` | Bee-eater | kingfisher | perch | dart | 5 | 29 |
| `hoopoe` | Hoopoe | kingfisher | ground | dart | 1 | 30 |
| `ruby-throated-hummingbird` | Ruby-throated Hummingbird | hummingbird | perch | hover | 1 | 15 |
| `violet-sabrewing` | Violet Sabrewing | hummingbird | perch | hover | 1 | 19 |
| `scarlet-macaw` | Scarlet Macaw | parrot | perch | flap | 2 | 62 |
| `budgerigar` | Budgerigar | parrot | perch | flap | 6 | 22 |
| `sulphur-crested-cockatoo` | Sulphur-crested Cockatoo | parrot | perch | flap | 3 | 46 |
| `rosy-faced-lovebird` | Rosy-faced Lovebird | parrot | perch | flap | 4 | 21 |
| `keel-billed-toucan` | Keel-billed Toucan | toucan | perch | bound | 1 | 46 |
| `herring-gull` | Herring Gull | gull | ground | glide | 4 | 52 |
| `arctic-tern` | Arctic Tern | tern | ground | hover | 4 | 34 |
| `atlantic-puffin` | Atlantic Puffin | puffin | water | flap | 4 | 30 |
| `mallard` | Mallard | duck | water | flap | 4 | 50 |
| `mandarin-duck` | Mandarin Duck | duck | water | flap | 2 | 44 |
| `mute-swan` | Mute Swan | swan | water | formation | 2 | 92 |
| `canada-goose` | Canada Goose | swan | water | formation | 5 | 72 |
| `grey-heron` | Grey Heron | wader | ground | flap | 1 | 84 |
| `flamingo` | Flamingo | wader | ground | flap | 6 | 82 |
| `white-stork` | White Stork | wader | ground | soar | 2 | 80 |
| `golden-eagle` | Golden Eagle | raptor | perch | soar | 1 | 66 |
| `red-kite` | Red Kite | raptor | perch | glide | 1 | 58 |
| `kestrel` | Kestrel | raptor | perch | hover | 1 | 34 |
| `barn-owl` | Barn Owl | owl | perch | glide | 1 | 38 |
| `snowy-owl` | Snowy Owl | owl | ground | glide | 1 | 50 |
| `rooster` | Rooster | fowl | ground | flap | 1 | 52 |
| `peacock` | Peacock | fowl | ground | flap | 1 | 70 |
| `phoenix` | Phoenix | phoenix | perch | glide | 1 | 64 |

## Licence

See LICENSE.txt. AI-generated: every script and every bird it draws was written by an AI.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
