# Tileset Viewer

A free tool that runs in your browser. Open a tileset image, cut it into tiles, see every tile's number, paint a small test map with them, and check whether a tile repeats without a visible seam. Then copy the settings for Godot 4 or Tiled, or export the test map as a PNG.

Made by Core Systems Asset Factory. Files you open stay in your browser: nothing is uploaded and the page makes no network calls.

## How to use it

1. **Open a tileset** (or drop one anywhere on the page). The demo tileset loads first, with a small map already painted, so the page works before you open anything.
2. Set **Tile width** and **Tile height**, then:
   - **Margin**: the gap before the first tile, from the top left corner of the image.
   - **Spacing**: the gap between tiles.
   The line under the fields says how many tiles fit and whether any pixels are left over.
3. **Pick a tile** by clicking it in the tileset view, or with the arrow keys once the tileset view has focus. Tiles are numbered from 0, left to right, then top to bottom.
4. **Paint the test map**: click or drag. A right click, or the **Erase** tool, clears a cell. With the keyboard, focus the map, move the cursor with the arrow keys, press **Enter** or **Space** to paint and **Delete** to clear. **Fill with tile** fills the whole map; **Clear map** empties it. The map can be 1 to 64 cells each way.
5. **Export map as PNG** saves the map at 1x. Each cell is a copy of its tile's pixels; empty cells are transparent.

**Zoom** (Fit, or 1x to 6x), **Grid lines** and **Tile numbers** change the view only.

## The seam check

The selected tile is drawn 5 x 5 so you can see how it repeats. **Mark where the tiles meet** draws a dashed line at every join.

For each direction the page gives two figures, both from 0 to 255:

- **join**: the average colour step across the join, where the tile's last column (or row) meets its own first one;
- **inside**: the strongest step between neighbouring columns (or rows) inside the tile.

A join no harsher than the tile's own inside edges **blends**: it reads as part of the pattern. Somewhat harsher **shows a little**; much harsher **shows clearly**. The demo's tile 24, a left to right gradient, shows clearly on purpose. The figures are a guide; look at the 5 x 5 repeat too.

## The settings it prints

| Card | What it says |
| --- | --- |
| Godot 4: TileSet | A TileSet with one TileSetAtlasSource: `tile_size`, `texture_region_size`, `margins` and `separation` as `Vector2i`, a loop that creates every tile, `add_source`, and the layer's `tile_set` |
| Tiled: tileset (.tsx) | A tileset with `tilewidth`, `tileheight`, `spacing`, `margin`, `tilecount`, `columns` and the image size |
| Selected tile | The tile's column and row, its pixel position, its Godot 4 atlas coordinates with a `set_cell` line, and its Tiled tile ID and GID when it is the map's first tileset |

The tile counts match the formulas in Godot's and Tiled's own source code (read 2026-12-12), and the tile numbering matches the order Tiled gives tile IDs.

## Limits

- Images up to 8192 pixels on each side.
- One margin value for both directions, as in Tiled. Godot also takes one margin for X and one for Y; the card writes the same value in both.
- PNG is best. GIF, WebP, BMP and JPEG also open; an animated GIF shows its first frame only.
- The export copies each pixel exactly as the browser decoded it. A browser may round the colour of a half transparent pixel by one step when it opens the file, because canvases store colour multiplied by alpha.

## Licence, in plain words

The maps and settings you make are yours to use in any project, free or commercial. The full text is in LICENSE.txt.

## Want tiles to test?

- The CSAF Verdant Library is every paid Verdant tileset in one download, with files for RPG Maker MZ, Tiled and Godot 4, and every new pack joins it: https://csaf.itch.io/verdant-library
- The free Verdant 00 sampler is a 16 x 16 top down tileset to try first: https://csaf.itch.io/verdant-00-sample
