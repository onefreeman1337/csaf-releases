# Kept Year Cast: 12 Top-Down RPG Characters — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Kept Year Cast: 12 Top-Down RPG Characters  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-05


---

# Kept Year Cast: 12 Top-Down RPG Characters

12 villagers of one fantasy village: idle and a 4-frame walk in four facings, 48x64 figures.

A top-down pixel art RPG character pack for any engine: **12 characters**, each in **four facings** (south, west, east,
north) with an **idle and a 4-frame walk** per facing, **240 frames** in all. Every figure is drawn at a native
**48x64** and sits unscaled in a **64x64** cell. Ready-made **RPG Maker MZ** character sheets and **Godot 4**
SpriteFrames are included. Commercial use is allowed, including in paid games.

---

## WHAT IS IN THE DOWNLOAD

| | |
| --- | --- |
| Characters | **12** |
| Facings | **4** (south, west, east, north) |
| Animations per facing | idle (1 frame) and walk (4 frames) |
| Frames | **240** |
| Cell | **64x64**, the figure drawn at a native 48x64 and never scaled; the feet on the same row in every frame, 1 px above the bottom edge |
| RPG Maker MZ character sheets | **12** (`$` sheets, 3 columns x 4 rows of 64px) |
| Godot 4 SpriteFrames | **12** `.tres` files, 8 named animations each |
| PNG files | **300** |
| Palette | **69 colours** across the set, at most 20 in any one frame |

```
64x64/frames/     240 PNGs, <character>_<idle|walk>_<south|west|east|north>_<i>.png
64x64/sheets/     <character>_idle_sheet.png and <character>_walk_sheet.png (rows south, west, east, north)
rpgmaker_mz/64x64/  one $ character sheet per character
engine_import/godot/64x64/   <character>.tres + its sheets + README_Godot.txt
frames.json        every frame's name, sheet, x, y, w, h
pack.json          palette, roster, facings, animations
```

---

## USING THE CHARACTERS

**RPG Maker MZ.** Copy the files in `rpgmaker_mz/64x64/` into your project's `img/characters/` folder and pick one as an
event's or actor's image. The `$` at the start of each name tells MZ the sheet holds one character, 3 frames across and 4
facings down (down, left, right, up), so each frame is 64x64. MZ plays the columns 0, 1, 2, 1: column 1 is the passing pose
and columns 0 and 2 are the two strides, taken from the 4-frame walk. The figures are taller than MZ's 48px
tile, as tall townsfolk usually are; MZ stands them on the tile by their feet.

**Godot 4.** Copy everything in `engine_import/godot/64x64/` into your project, add an AnimatedSprite2D and set its Sprite
Frames to `<character>.tres`. The animations are named `idle_south` ... `walk_north`. Set the default texture filter to
Nearest so the pixels stay sharp.

**Any other engine** (Unity, GameMaker, Phaser, your own). Use the single PNGs in `64x64/frames/`, or cut the sheets in
`64x64/sheets/` with the rectangles in `frames.json` (rows south, west, east, north). Draw at whole-number scales with
nearest filtering.

| character | look | figure height | MZ sheet | Godot |
| --- | --- | --- | --- | --- |
| village_girl | Copper braids, rust-red dress, brown boots | 61 px | `$Village_girl.png` | `village_girl.tres` |
| old_pilgrim | White beard, grey robe, satchel on a strap | 61 px | `$Old_pilgrim.png` | `old_pilgrim.tres` |
| young_boy | Messy brown hair, blue tunic, brown belt | 48 px | `$Young_boy.png` | `young_boy.tres` |
| carpenter | Auburn beard, green shirt, long work apron | 60 px | `$Carpenter.png` | `carpenter.tres` |
| grandmother | White bun, brown capelet, white apron | 61 px | `$Grandmother.png` | `grandmother.tres` |
| millers_daughter | Blonde plaits, mustard dress, cream apron | 61 px | `$Millers_daughter.png` | `millers_daughter.tres` |
| old_hedger | Felt hat, grey beard, jerkin, work gloves | 61 px | `$Old_hedger.png` | `old_hedger.tres` |
| smith_boy | Spiky black hair, yellow shirt, leather smock | 52 px | `$Smith_boy.png` | `smith_boy.tres` |
| young_officer | Long indigo coat, black belt, blade at the hip | 61 px | `$Young_officer.png` | `young_officer.tres` |
| captain | Grey hair, indigo greatcoat, brass buttons | 61 px | `$Captain.png` | `captain.tres` |
| midwife | Grey hair, green dress, long cream apron | 61 px | `$Midwife.png` | `midwife.tres` |
| carter | Dark beard, cream shirt, rust-brown waistcoat | 61 px | `$Carter.png` | `carter.tres` |

The two children stand at their own heights (48 and 52 px against the adults' 60 to 61).

**Matching portraits.** These are the same twelve people, under the same role names, as the five-expression dialogue
portraits in **Kept Year Faces**. The portraits were drawn separately, so a few clothes differ: the young boy's shirt is grey
in his portrait and blue on the map, and the carter's coat is longer on the map.

---

## THE CONSISTENCY PROOF

Every claim below was re-derived from the shipped files by `pack_proof` at the moment this file was written. You can
check all of it against the PNGs you just downloaded.

- **PASS** — Every .png really is a PNG (not a renamed JPEG) *(300 files checked)*
- **PASS** — Every image decodes to real pixels *(300 files checked)*
- **PASS** — Every sprite is exactly one cell, every sheet a whole multiple of it *(300 files checked)*
- **PASS** — Every opaque pixel falls inside the declared palette *(731,976 opaque pixels checked)*
- **PASS** — Alpha is strictly binary — no anti-aliasing, no soft upscale *(3,538,944 pixels checked)*
- **PASS** — Frame map covers every declared character x direction x animation, every frame lands inside its sheet, and every declared frame has a real file at every grid *(720 frames checked)*
- **SKIP** — Every asset present at one grid size is present at all of them *(0 s checked)*

The palette is in `pack.json`, the frame map is in `frames.json`, and the pixels are the pixels.

---

## HOW THEY WERE MADE, AND WHAT WE WANT YOU TO KNOW

- **Four drawn facings.** Each character was generated as one character with four separate facings, so the west is its own
  drawing, never a flipped east. **One exception:** the old pilgrim's side views are flipped. His generated east carried his
  satchel on the wrong side, so his shipped west is his generated east flipped, and his shipped east is his generated west
  flipped. The satchel now hangs on his left hip in every facing.
- **A 4-frame walk.** Short and readable at game size. The body rises 2 to 3 px on the passing pose and drops on the
  strides; the feet stay on the ground row in every frame.
- **The young officer's blade** hangs at his left hip, so it shows from the front, the back and his left side (west) and is
  hidden when he faces east.
- **The smith boy's smock** is one shade darker in his walk frames than in his idle.
- **Made for a game.** These characters were made for our own top-down JRPG and are shipped here as a pack.

---

## LICENCE

Commercial use permitted, including in paid games. See LICENSE.txt.

## AI DISCLOSURE

The characters in this pack were generated with an AI image model (PixelLab) and then reduced to the pixel grid,
palette-locked, finished, assembled and proofed by our own tooling. **Graphics: yes. Code: yes. Sounds: no. Text and
dialog: no.** The itch.io listing carries the same disclosure.

---

*Kept Year Cast: 12 Top-Down RPG Characters · Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
