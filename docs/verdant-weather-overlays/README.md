# Verdant Weather: Animated Weather Overlays [16x16] — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Verdant Weather: Animated Weather Overlays [16x16]  
**Engine:** PixelLab API (REST, from Node) — grid-aligned tile sheets + autotiles  
**Store page:** https://csaf.itch.io/verdant-weather-overlays  
**Docs published:** 2026-12-06


---

# Verdant Weather: Animated Weather Overlays [16x16]

**Verdant Weather: Animated Weather Overlays** is **43 animated overlays** for **16x16** maps in Tiled and Godot 4: rain, snow and sleet, fog and mist, cloud shadows, light shafts, leaves and petals, embers and ash, glows, motes and spores, sand, underwater. Each overlay is a block of tiles drawn to wrap in both directions and to loop in time, so you paint it over a whole map on its own layer and the engine plays it. The download holds **5,248 tile files** (the cells of every overlay's first image) and 600 images in all, in **58 declared colours** from the Verdant series palette, so the weather sits on Verdant maps without a colour clash. RPG Maker MZ is not offered (see below). Commercial use is allowed in unlimited projects with no royalty and no attribution required; you may not resell the pack itself. The wider Verdant series has a free sampler: the Verdant 00 Series Sampler (https://csaf.itch.io/verdant-00-sample).

## How an overlay works

Every overlay is a square block of 16x16 tiles: 128 px (8x8 tiles) or 256 px (16x16 tiles). The block's right edge joins its left edge and its bottom edge joins its top, in every image, so blocks laid edge to edge make one continuous layer of any size. Each overlay loops: after its last image it returns to its first without a jump, and any drift inside it (rain falling, clouds crossing) travels a whole number of blocks per loop, so nothing snaps back.

You paint only the first image. Every tile of the first image carries a tile animation that steps through the rest of the images at the overlay's own frame time, so the engine does the animating. Put the overlay on its own layer above the map and set that layer's opacity to the value in the table (or your own taste).

⚠️ A 256 px block is 16 tiles across, so on a wide screen the same cloud or fog bank appears more than once. The motion and the layer opacity hide most of it; the block sizes are listed below so you can judge before you buy. The longest strips are 8,192 px wide (cloud shadows, scattered: 32 images of 256 px). Desktop Tiled and Godot load them; if you target older mobile hardware, check its maximum texture size.

## The overlays

### Rain

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `rain_drizzle` | Drizzle | 128 px | 8 images x 70 ms = 0.56 s | 100% |
| `rain_steady` | Steady rain | 128 px | 8 images x 45 ms = 0.36 s | 100% |
| `rain_downpour` | Downpour | 128 px | 8 images x 40 ms = 0.32 s | 100% |
| `rain_wind_left` | Wind-driven rain, blowing left | 128 px | 8 images x 50 ms = 0.4 s | 100% |
| `rain_wind_right` | Wind-driven rain, blowing right | 128 px | 8 images x 50 ms = 0.4 s | 100% |
| `rain_storm` | Storm rain | 128 px | 8 images x 40 ms = 0.32 s | 100% |
| `rain_dark_steady` | Steady rain, dark streaks for pale maps | 128 px | 8 images x 45 ms = 0.36 s | 100% |
| `rain_dark_wind` | Wind-driven rain, dark streaks for pale maps | 128 px | 8 images x 50 ms = 0.4 s | 100% |
| `splash_light` | Rain ripples, light | 256 px | 8 images x 80 ms = 0.64 s | 100% |
| `splash_heavy` | Rain ripples, heavy | 256 px | 8 images x 70 ms = 0.56 s | 100% |

### Snow and sleet

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `snow_flurries` | Snow flurries | 128 px | 16 images x 110 ms = 1.76 s | 100% |
| `snow_steady` | Steady snowfall | 128 px | 16 images x 100 ms = 1.6 s | 100% |
| `snow_heavy` | Heavy snow | 128 px | 16 images x 90 ms = 1.44 s | 100% |
| `blizzard_left` | Blizzard, blowing left | 128 px | 8 images x 55 ms = 0.44 s | 100% |
| `blizzard_right` | Blizzard, blowing right | 128 px | 8 images x 55 ms = 0.44 s | 100% |
| `sleet` | Sleet | 128 px | 8 images x 55 ms = 0.44 s | 100% |

### Fog and mist

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `fog_thin` | Thin fog | 256 px | 16 images x 160 ms = 2.56 s | 45% |
| `fog_bank` | Fog bank | 256 px | 16 images x 160 ms = 2.56 s | 50% |
| `ground_mist` | Ground mist | 256 px | 16 images x 170 ms = 2.72 s | 45% |
| `swamp_miasma` | Swamp miasma | 256 px | 16 images x 170 ms = 2.72 s | 45% |
| `night_fog` | Night fog | 256 px | 16 images x 170 ms = 2.72 s | 45% |

### Cloud shadows

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `cloud_shadow_scattered` | Cloud shadows, scattered | 256 px | 32 images x 200 ms = 6.4 s | 40% |
| `cloud_shadow_overcast` | Cloud shadows, broken overcast | 256 px | 32 images x 200 ms = 6.4 s | 40% |

### Light shafts

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `sunbeams` | Sunbeams | 128 px | 16 images x 180 ms = 2.88 s | 28% |
| `forest_rays` | Forest light rays | 128 px | 16 images x 180 ms = 2.88 s | 34% |
| `moonbeams` | Moonbeams | 128 px | 16 images x 200 ms = 3.2 s | 26% |

### Leaves and petals

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `leaves_autumn` | Falling autumn leaves | 128 px | 16 images x 110 ms = 1.76 s | 100% |
| `leaves_green` | Windblown green leaves | 128 px | 16 images x 100 ms = 1.6 s | 100% |
| `leaves_withered` | Withered leaves | 128 px | 16 images x 120 ms = 1.92 s | 100% |
| `petals_cherry` | Cherry blossom petals | 128 px | 16 images x 110 ms = 1.76 s | 100% |
| `petals_white` | White blossom petals | 128 px | 16 images x 110 ms = 1.76 s | 100% |

### Embers and ash

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `embers_rising` | Rising embers | 128 px | 16 images x 90 ms = 1.44 s | 100% |
| `ash_falling` | Falling ash | 128 px | 16 images x 120 ms = 1.92 s | 100% |

### Glows, motes and spores

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `fireflies` | Fireflies | 256 px | 16 images x 120 ms = 1.92 s | 100% |
| `spirit_wisps` | Spirit wisps | 256 px | 16 images x 130 ms = 2.08 s | 100% |
| `dust_motes` | Dust motes | 256 px | 16 images x 150 ms = 2.4 s | 100% |
| `sparkles` | Magic sparkles | 256 px | 16 images x 90 ms = 1.44 s | 100% |
| `spores` | Drifting spores | 128 px | 16 images x 140 ms = 2.24 s | 100% |
| `pollen` | Pollen on the breeze | 128 px | 16 images x 130 ms = 2.08 s | 100% |

### Sand

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `sand_drift` | Drifting sand | 128 px | 8 images x 60 ms = 0.48 s | 100% |
| `sandstorm` | Sandstorm | 128 px | 8 images x 50 ms = 0.4 s | 100% |

### Underwater

| overlay | what it shows | block | loop | layer opacity |
| --- | --- | --- | --- | --- |
| `bubbles` | Rising bubbles | 128 px | 16 images x 100 ms = 1.6 s | 100% |
| `marine_snow` | Marine snow | 128 px | 16 images x 150 ms = 2.4 s | 100% |

## Tiled

`importers/Tiled/` holds one `.tsx` tileset per overlay, beside its strip. Each tile of the first image carries its animation, and each tileset carries four custom properties: `images`, `frameMs`, `layerOpacityPercent` and `blockCells` (the block's width in tiles).

1. Copy `importers/Tiled/` into your project, keeping each `.tsx` beside its PNG.
2. Add the overlay's `.tsx` to your map (Map > Add External Tileset).
3. Add a new tile layer above your map and set its Opacity to the overlay's `layerOpacityPercent`.
4. In the tileset, select the first block: the top left square of `blockCells` x `blockCells` tiles. Stamp it across the layer edge to edge, block against block.

What was checked: for every overlay, a map one block square was painted from the shipped `.tsx` and rendered by Tiled 1.12.2's own tmxrasterizer, advanced to the middle of every image and once more a whole loop later. All 643 renders matched the shipped strips pixel for pixel (22,183,936 px), and each render was told apart from the next image, so the check can see a wrong frame.

## Godot 4

`importers/Godot/` holds `verdant-weather.tres`, one TileSet with one atlas per overlay (named by its id), each tile a native tile animation, and the strips beside it. The texture paths are relative, so the folder works anywhere in your project.

1. Copy `importers/Godot/` into your project, for example to `res://assets/weather/`.
2. Add a TileMapLayer above your map, set its Tile Set to `verdant-weather.tres`, and lower the layer's Modulate alpha to the overlay's opacity (0.45 for 45%).
3. Pick the overlay's atlas and paint its block (the atlas shows the first image; the other images are the animation). Lay blocks edge to edge.

What was checked: Godot 4.7.2 loaded the TileSet headless from `res://assets/weather/` in a blank project and built 5,248 animated tiles, all declared. For every tile, Godot reported its frame count, frame time and the texture region of every frame, and all 81,408 frames matched the layout this Readme describes. Godot's own decoded textures matched the shipped strips pixel for pixel (20,840,448 px).

## RPG Maker MZ

⚠️ **Not offered.** RPG Maker MZ animates only its A1 water tiles and draws its own weather (the Set Weather Effect command), so a looping layer over the map needs a plugin, and this pack ships none. The strips in `sheets/16x16/` are ordinary PNGs if you already use such a plugin, but we have not tested any.

## How it was checked

Grid and palette are machine-proven: every one of the 5,377 PNG files is a whole number of 16x16 cells, every one of 14,125,653 opaque pixels is inside the pack's 58 declared colours, and alpha is strictly on or off (63,864,832 pixels checked), so there is no soft edge or halo. Every tile file matches its place in its strip (5,248 compared, 0 differ).

Every overlay's block wrap is measured against its own interior: in every image, on both axes, the line where the block meets its neighbour is compared with every line inside the block. Across all 1,200 wraps the wrap stands out no more often than an ordinary inside line does, and the same test with a hard edge drawn at the wrap fails all 86 overlay and axis groups, so it can see a seam. That check catches hard edges, not every kind of mismatch, so every block was also rendered as a 512 px field and looked at, and every overlay was looked at over a map at 1x at its listed opacity.

## Files

```
  tiles/16x16/        every cell of every overlay's first image, as its own PNG
  sheets/16x16/       every overlay as one strip, image k at x = block x k
  importers/Tiled/    one .tsx per overlay, beside its strip
  importers/Godot/    verdant-weather.tres and the strips
  tiles.json          every tile and every overlay: block, images, frame time, opacity
  pack.json           the palette and the counts
  LICENSE.txt         the licence
```

## Licence and AI disclosure

See `LICENSE.txt`. Made by Core Systems Asset Factory. Every image in this download is drawn by AI written procedural code: no image model and no scraped art went into any of it. The store listing carries itch.io's Generative AI disclosure.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
