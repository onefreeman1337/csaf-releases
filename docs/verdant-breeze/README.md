# Verdant Breeze: Animated Grass and Trees Tileset [16x16] — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Verdant Breeze: Animated Grass and Trees Tileset [16x16]  
**Engine:** PixelLab API (REST, from Node) — grid-aligned tile sheets + autotiles  
**Store page:** https://csaf.itch.io/verdant-library  
**Docs published:** 2026-12-06


---

# Verdant Breeze: Animated Grass and Trees Tileset [16x16]

**Verdant Breeze: Animated Grass and Trees Tileset** is a 16x16 animated meadow tileset for Tiled, Godot 4, RPG Maker MZ and Unity. It holds **3,780 tile files**: 7 complete 47-shape wind sets (grass, wheat, flowers and a pond), a dirt path set, 26 swaying objects including trees and a turning windmill, and 9 drifting leaf, petal and seed tiles. All of it rides one wave, so a painted field rolls instead of flickering. In RPG Maker MZ the art is static (see below). Commercial use is allowed in unlimited projects with no royalty and no attribution required; you may not resell the pack itself. The wider Verdant series has a free sampler: the Verdant 00 Series Sampler (https://csaf.itch.io/verdant-00-sample).

## What is in it

| what | how many |
| --- | --- |
| **Fills** | 4 short grass tiles |
| Static transition tiles | 47 (1 dirt path set x 47) |
| Animated terrain tiles | 2,632 (7 sets x 47 x 8 images) |
| Extra open-field images | 280 (7 sets x 5 extra interiors x 8 images) |
| Animated object images | 816 (102 object cells x 8 images) |
| Static object cells | 1 |
| **Total** | **3,780** |

**2679 of 3,780 tiles** fill the sets' 2679 mask slots (every image of every shape), so **71%** are transitions.

### The terrain sets

All 8 sets carry all 47 masks, the 47 shapes an autotile needs. `X_on_Y` means X is drawn inside, with the ground Y around it. Each wind set has 6 different open-field interiors, so a large field does not repeat one picture.

| set | what it draws | moves |
| --- | --- | --- |
| `tall_on_grass` | Tall grass | yes, 8 images |
| `wheat_on_grass` | Golden wheat | yes, 8 images |
| `poppy_on_grass` | Poppy meadow | yes, 8 images |
| `bluebell_on_grass` | Bluebell meadow | yes, 8 images |
| `daisy_on_grass` | Daisy meadow | yes, 8 images |
| `lavender_on_grass` | Lavender field | yes, 8 images |
| `pond_on_grass` | Windblown pond | yes, 8 images |
| `path_on_grass` | Dirt path | no |

### The objects

**Standing (26):** oak (2x3), apple (2x3), cherry (2x3), maple (2x3), birch (2x3), poplar (2x3), pine (2x3), willow (2x3), shrub, hedge low (2x1), gorse (2x1), rosebush, sunflower (1x2), foxglove (1x2), hollyhock (1x2), thistle, cattail, reeds, pampas (1x2), flag red (1x2), flag blue (1x2), windsock (1x2), scarecrow (1x2), washing line (2x2), weathervane (1x2), windmill (4x4).

**Drifting (9):** drift leaves 0, drift leaves 1, drift leaves 2, drift petals 0, drift petals 1, drift petals 2, drift seeds 0, drift seeds 1, drift seeds 2. These are see-through tiles to lay over a field, on a layer of their own.

## How the wave works

Every loop in the pack is 8 images at 180 ms each. A wave moves across the map by one cell per image, from the south-west corner toward the north-east. So a cell's position decides which image it shows: moving one cell to the east is one image behind, and moving one cell to the south is one image ahead. That is the only rule, and it is the same for grass, flowers, water and trees, so the crest crosses from one to the other on one clock.

To let an engine play this, each image also has its own animation that starts at that image and runs the same loop. A tile painted at image 3 plays 3, 4, 5, and so on. These 3,262 rotated animations are declared in `tiles.json` under `animations` (`rotationOf` and `phase`) and in the Tiled tilesets. In every wind sheet a loop is one row, and the column is the image number.

## Tiled

`importers/Tiled/` holds one `.tsx` tileset per sheet, with every image's rotated animation declared, and each tile carries its id and role as custom properties. `sample_maps/` holds 3 `.tmx` maps (Windswept Valley, The Mill and the Wheat, Bluebell Grove and the Pond), each opened and rendered by Tiled 1.12.2's own tmxrasterizer and compared pixel for pixel against its PNG. Tiled's renderer was then advanced through them and every frame compared, so the waves in those maps play.

**To get the wave in your own map:**

1. Stamp tiles by hand from the wind sheets, using the first column of a row. There is no terrain brush in these tilesets, so choose the shape you want from `tiles.json` or the sheet. (The 47 shapes follow the common blob layout, and `tiles.json` gives each one its `mask`.)
2. Save the map as CSV or Base64 (uncompressed, gzip or zlib). Zstandard and the old XML layer format are refused.
3. Run the shipped tool, which needs only Node.js: `node tools/apply_wave_phase.js yourmap.tmx`. It keeps a `.bak` beside your map and moves every wind cell to the image its position calls for, leaving every other tile alone. Run it again after you paint more, and it gives the same answer. `--out other.tmx` writes a new file instead.

The tool needs the wind tilesets as external `.tsx` files, which is how Tiled references them by default. It refuses an embedded tileset rather than guess.

## Godot 4

`importers/Godot/` holds a `.tres` TileSet with one atlas per sheet. It was loaded in Godot 4.7.2, which was made to count the tiles it built against the ones declared. There is no terrain brush in it: place tiles by hand from the atlas, using the first column of a row. ⚠️ The `.tres` alone does not animate.

**The wave comes from a shader the pack ships:** `importers/Godot/wind/verdant_wind.gdshader`, plus `wind_layer.gd`, a small script to attach it.

1. Copy the whole `importers/Godot/` folder into your project, keeping `wind/` beside the `.tres`.
2. Add a TileMapLayer using the TileSet, and attach `wind/wind_layer.gd` to it. Paint from the wind sheets on this layer. The script reads the tile size and the layer scale for you.
3. Put the sheets that are not loops (`meadow_grounds`, `autotile_path_on_grass` and `grove_props`) on a separate layer without the script: the shader would read their columns as images.
4. For a layer of animated objects, turn off `roll`, so each object keeps the column you painted it from and stays in one piece.

We ran this in Godot 4.7.2, on both the Compatibility and the Forward+ renderers, and compared the screen pixel for pixel against the shipped tiles composed by the wave rule.

## RPG Maker MZ

⚠️ **The wave does not roll in RPG Maker MZ.** MZ only animates its own A1 water, and this pack has no A1 page. In MZ, this art is a good-looking still meadow: every wind set arrives as its first image, ready to paint. If you need the moving field, use Tiled or Godot.

`importers/RPGMakerMZ/` holds the pages at 48px (each 16px tile scaled x3, nearest neighbour): **A2** the 8 terrain sets as autotile brushes, **A5** the fills and open-field variants and **B** the objects.

**To use the pages:** copy the PNG files from `importers/RPGMakerMZ` into your project's `img/tilesets`, then in Database > Tilesets set Mode to World or Area and pick each page in its slot.

**To open the sample maps:** use a NEW project, because these steps assume the ids a new project leaves free. Copy `maps/Map002.json` to `maps/Map004.json` into `data/`. In `data/Tilesets.json` replace the last `]` with the contents of `maps/Tilesets_append.txt`. In `data/MapInfos.json` replace the last `]` with the contents of `maps/MapInfos_append.txt` (this adds maps 2 to 4). In an existing project those ids may be taken: change them first, because copying over a map of yours replaces it.

**What is flagged:** the shipped tileset row marks the pond as open only to the boat, tree trunks and solid objects as blocked, and the tops of tall objects as star tiles, so a walker passes behind them.

**What was checked:** RPG Maker MZ itself is not installed where this pack is built, so nothing here was painted in the MZ editor. What was done instead: the runtime's own JavaScript (v1.10.0) was run headless. Its autotile drawing code composed all 3 sample maps from the shipped pages, and the result matched the same maps composed from the loose tiles, pixel for pixel. Its `Game_Map` was then asked about cells of every map, and the answers matched the role map. The A2 sheet composes correctly against MZ's own autotile table.

## Unity

Copy `importers/Unity/` anywhere under `Assets/`, then run **Tools > CSAF Verdant > Verdant Breeze Animated Grass and Trees Tileset [16x16] > Build Unity Assets** to build sprites, Tiles, RuleTile brushes and AnimatedTiles in your project. **The first build is slow:** it writes 7,190 assets one at a time, which took about 16 minutes on a blank project here.

⚠️ **The wave does not roll in Unity.** The brushes animate at 5.6 images a second, but Unity starts every cell of a brush at the same moment, so a painted field pulses together instead of moving across the map. Inside a mass, the brush repeats one fill.

If you want to build the wave yourself, each animated tile also comes as a separate AnimatedTile for each step of the loop: `tall_on_grass_single`, `tall_on_grass_single@1` up to `@7`, each one image further on. Nothing places them for you, and we did not test a hand-placed wave in Unity. The sample scene shows the first image of the map.

## How it was checked

Every tile's wrap boundary is measured against its own interior, and every 4x4 repetition is rendered and reviewed (`proof/repetition/`). Grid, palette and autotile completeness are machine-proven: every tile is exactly 16x16, every pixel is inside the pack's 60 declared colours (`pack.json`), every terrain set carries all 47 shapes, and every tile in `tiles.json` has a role.

## Files

```
  tiles/16x16/            every tile as its own PNG
  sheets/16x16/           the tiles packed into sheets, one row per loop
  importers/RPGMakerMZ/   MZ pages at 48px and maps/
  importers/Tiled/        .tsx tilesets
  importers/Godot/        a .tres TileSet and wind/, the shader
  importers/Unity/        the Unity importer
  tools/                  apply_wave_phase.js, for your Tiled maps
  sample_maps/            the sample maps as PNG (2x), JSON and .tmx
  proof/                  4x4 repetition renders
  preview/                the sample maps at 1x
  tiles.json              every tile: role, set, mask, passability, animations
  pack.json               palette, the wave's numbers and counts
```

## Licence and AI disclosure

See `LICENSE.txt`. Made by Core Systems Asset Factory. Every tile in this download is drawn by AI written procedural code: no image model and no scraped art went into a tile. The cover illustration on the store page comes from an image model, and it is not in this download. The store listing carries itch.io's Generative AI disclosure.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
