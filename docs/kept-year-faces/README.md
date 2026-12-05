# Kept Year Faces: 60 RPG Dialogue Portraits, 96x96, 12 Characters x 5 Expressions — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Kept Year Faces: 60 RPG Dialogue Portraits, 96x96, 12 Characters x 5 Expressions  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-05


---

# Kept Year Faces: 60 RPG Dialogue Portraits

60 pixel art dialogue portraits: 12 villagers and travellers of one fantasy village, each in 5 expressions, native 96x96.

12 people of one fantasy village and the travellers who pass through it, head and shoulders, turned
three-quarters toward the text, each in **5 expressions: neutral, happy, sad, angry, surprised**. One frame rule across the whole set: the
head sits at the same size and place in every portrait, the shoulders stand on the bottom edge, and the background is clear.

---

## WHAT IS IN THE DOWNLOAD

| | |
| --- | --- |
| Characters | **12** |
| Expressions per character | **5** (neutral, happy, sad, angry, surprised) |
| Portraits | **60** |
| Grid size | **96x96** (native, never scaled) |
| RPG Maker MZ face sets | **12** sheets, 60 faces, 144px face cells |
| PNG files | **73** |
| Palette | **96 colours** across the set, at most 32 in any one portrait |

```
96x96/frames/    60 PNGs, <character>_<expression>_still_0.png
96x96/sheets/    portraits_sheet.png, all 60, 5 per row: one character a row, expressions in the order above
rpgmaker_mz/img/faces/   one face sheet per character, KeptYear_<Character>.png
frames.json        every portrait's name, sheet, x, y, w, h on the 96 sheet
pack.json          palette, roster, expressions, the MZ face index table
```

---

## USING THE PORTRAITS

**RPG Maker MZ.** Copy the files in `rpgmaker_mz/img/faces/` into your project's `img/faces/` folder. Each character has
its own sheet. In a Show Text command pick that sheet, then the face index: **0 neutral, 1 happy, 2 sad, 3 angry,
4 surprised** (cells 5 to 7 are empty). Each face is the 96 portrait placed unscaled in MZ's standard 144px face cell,
centred and standing on the bottom edge, so it sits smaller than a full 144 face. These sheets use MZ's default face size
of 144. If your project sets a different face size in the Database, use the 96x96 frames instead.

**Any other engine** (Godot, Unity, GameMaker, Ren'Py, your own). Use the single PNGs in `96x96/frames/`, or cut
`portraits_sheet.png` with the rectangles in `frames.json`. Draw them at whole-number scales (2x, 3x) with nearest
filtering to keep the pixels sharp.

| character | look | MZ face sheet | indexes |
| --- | --- | --- | --- |
| village_girl | young woman, long copper braids, teal eyes, freckles, rust-red dress | `KeptYear_VillageGirl` | 0, 1, 2, 3, 4 |
| old_pilgrim | bald-crowned old man, long white beard, brown hood-mantle, grey robe, satchel strap | `KeptYear_OldPilgrim` | 0, 1, 2, 3, 4 |
| young_boy | small boy, messy brown hair, freckles, flushed cheeks, grey tunic | `KeptYear_YoungBoy` | 0, 1, 2, 3, 4 |
| carpenter | auburn hair and full beard, blue eyes, moss-green shirt, apron straps | `KeptYear_Carpenter` | 0, 1, 2, 3, 4 |
| grandmother | white hair in a bun, rosy cheeks, brown hooded capelet, blue dress | `KeptYear_Grandmother` | 0, 1, 2, 3, 4 |
| millers_daughter | golden-blonde plaits, flour on the cheek, mustard dress, cream apron | `KeptYear_MillersDaughter` | 0, 1, 2, 3, 4 |
| old_hedger | battered brown felt hat, grey stubble, leather jerkin | `KeptYear_OldHedger` | 0, 1, 2, 3, 4 |
| smith_boy | spiky black hair, soot smudge, leather smock over an orange shirt | `KeptYear_SmithBoy` | 0, 1, 2, 3, 4 |
| young_officer | short black hair, grey-blue eyes, high-collared indigo coat | `KeptYear_YoungOfficer` | 0, 1, 2, 3, 4 |
| captain | grey swept-back hair, thick grey moustache, indigo coat with brass epaulettes | `KeptYear_Captain` | 0, 1, 2, 3, 4 |
| midwife | iron-grey coiled braid, lined calm face, knotted brown shawl, green dress | `KeptYear_Midwife` | 0, 1, 2, 3, 4 |
| carter | cropped dark hair, short brown beard, weathered face, maroon coat | `KeptYear_Carter` | 0, 1, 2, 3, 4 |

---

## THE CONSISTENCY PROOF

Every claim below was re-derived from the shipped files by `pack_proof` at the moment this file was written. You can
check all of it against the PNGs you just downloaded.

- **PASS** — Every .png really is a PNG (not a renamed JPEG) *(73 files checked)*
- **PASS** — Every image decodes to real pixels *(73 files checked)*
- **PASS** — Every sprite is exactly one cell, every sheet a whole multiple of it *(73 files checked)*
- **PASS** — Every opaque pixel falls inside the declared palette *(694,881 opaque pixels checked)*
- **PASS** — Alpha is strictly binary — no anti-aliasing, no soft upscale *(3,096,576 pixels checked)*
- **PASS** — Frame map covers every declared character x direction x animation, every frame lands inside its sheet, and every declared frame has a real file at every grid *(180 frames checked)*
- **SKIP** — Every asset present at one grid size is present at all of them *(0 s checked)*

The palette is in `pack.json`, the frame map is in `frames.json`, and the pixels are the pixels.

---

## HOW THEY WERE MADE, AND WHAT WE WANT YOU TO KNOW

- **One frame rule.** Every neutral portrait was generated at a native 96x96 against the same head-and-shoulders
  template image, which is why the heads line up from one character to the next.
- **Only the face changes.** The happy, sad, angry and surprised faces were made by repainting **only a face box** (x 41
  to 70, y 34 to 63) of the finished neutral portrait, so hair, headgear, clothes and outline are pixel for pixel the
  same in all of a character's faces. Two exceptions: the happy faces of old_pilgrim and millers_daughter are separate
  laughing portraits drawn in the same round as the neutrals, so a few hair and clothing pixels differ from their neutral.
- **The surprised faces of the three older men** (old_pilgrim, old_hedger, carter) have wide white eyes with small pupils.
  That is a stronger, more comic read than the other surprised faces. Look at them in the gallery before you buy.
- **The midwife's neutral face already wears a gentle smile**, so her happy face is close to it.
- **Hand fixes after generation:** one stray light pixel removed from the old hedger's angry face, and the carter's skin
  moved from a deep red to a weathered tan in all five of his faces. Every colour used is on the set's palette.

---

## LICENCE

Commercial use permitted, including in paid games. See LICENSE.txt.

## AI DISCLOSURE

The portraits in this pack were generated with an AI image model (PixelLab) and then finished on the pixel grid,
palette-locked, assembled and proofed by our own tooling. **Graphics: yes. Code: yes. Sounds: no. Text and dialog: no.**
The itch.io listing carries the same disclosure.

---

*Kept Year Faces: 60 RPG Dialogue Portraits · Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
