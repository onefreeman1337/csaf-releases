# Hearthhands Portraits II: 236 Dialogue Faces for RPG Maker — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Hearthhands Portraits II: 236 Dialogue Faces for RPG Maker  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-05


---

# Hearthhands Portraits II: Dialogue Faces in Four Expressions

236 dialogue portraits: 40 more Hearthhands villagers in four expressions each, drawn from each villager's own sprite, plus worried and angry for the 19 villagers of Hearthhands Portraits.

Every Hearthhands villager now has a dialogue face. This pack draws the **40** villagers of
Hearthhands 03, 04, 05 and Hallowtide in four expressions, **neutral, smile, worried and angry**, and
adds **worried and angry** to the **19** villagers of Hearthhands Portraits, so all 59
have the same four. Each portrait was drawn from that villager's own shipped sprite, on the palette of
the pack the villager comes from, so the face in the dialogue box is the one walking around your village.

---

## WHAT IS IN THE DOWNLOAD

| | |
| --- | --- |
| Villagers | **59** (10 from Hearthhands 03: Watch and Ward, 10 from Hearthhands 04: Hearth and Kin, 10 from Hearthhands 05: Harbour Hands, 10 from Hearthhands Hallowtide, 19 from Hearthhands Portraits (01 + 02 villagers)) |
| Expressions per villager | **4** (neutral, smile, worried, angry) |
| Portraits | **236** |
| New images in this pack | **198** (the 19 Portraits I villagers' neutral and smile are the same images as in Hearthhands Portraits, included so every face set is complete) |
| Grid sizes | **128x128** (native) and **64x64** (a reduction of the 128, not a separate drawing) |
| RPG Maker MZ face sets | **30** sheets, 236 faces, 144px face cells, two villagers per sheet |
| PNG files | **512** |
| Palette | **255 colours** in all; each villager uses only its own pack's palette (see below) |

```
128x128/frames/   236 PNGs, <villager>_<expression>_still_0.png
128x128/sheets/   portraits_hh03.png, _hh04, _hh05, _hallowtide, _portraits_i
                  8 per row: two villagers, each as neutral | smile | worried | angry
64x64/frames/     the same 236 at 64x64
64x64/sheets/     the same five sheets at 64x64
rpgmaker_mz/img/faces/   Hearthhands2_Faces_01.png to _30.png, RPG Maker MZ face sets
frames.json       every portrait's name, villager, expression, sheet, x, y, w, h at the 128 cell
pack.json         palette, roster, source pack of every villager, the MZ face index table
```

---

## USING THE PORTRAITS

**RPG Maker MZ.** Copy the files in `rpgmaker_mz/img/faces/` into your project's `img/faces/`
folder. Each sheet holds two villagers: the top row is the first villager's neutral, smile, worried and
angry (face index 0, 1, 2, 3), the bottom row is the second villager's (4, 5, 6, 7). In a Show Text
command, pick the sheet and the index from the table below. Each face is the 128 portrait placed
unscaled in MZ's standard 144px face cell, standing on the bottom edge. If your project sets a
different face size in the Database, use the 128x128 frames instead.

**Any other engine** (Godot, Unity, GameMaker, your own). Use the single PNGs in `128x128/frames/`,
or cut the sheets with the rectangles in `frames.json`.

| villager | source pack | MZ face sheet | neutral / smile / worried / angry index |
| --- | --- | --- | --- |
| beggar | Hearthhands 03 | `Hearthhands2_Faces_01` | 0 / 1 / 2 / 3 |
| bouncer | Hearthhands 03 | `Hearthhands2_Faces_01` | 4 / 5 / 6 / 7 |
| butcher | Hearthhands 03 | `Hearthhands2_Faces_02` | 0 / 1 / 2 / 3 |
| gravedigger | Hearthhands 03 | `Hearthhands2_Faces_02` | 4 / 5 / 6 / 7 |
| guard | Hearthhands 03 | `Hearthhands2_Faces_03` | 0 / 1 / 2 / 3 |
| mayor | Hearthhands 03 | `Hearthhands2_Faces_03` | 4 / 5 / 6 / 7 |
| militiawoman | Hearthhands 03 | `Hearthhands2_Faces_04` | 0 / 1 / 2 / 3 |
| ratcatcher | Hearthhands 03 | `Hearthhands2_Faces_04` | 4 / 5 / 6 / 7 |
| townCrier | Hearthhands 03 | `Hearthhands2_Faces_05` | 0 / 1 / 2 / 3 |
| watchCaptain | Hearthhands 03 | `Hearthhands2_Faces_05` | 4 / 5 / 6 / 7 |
| babyMother | Hearthhands 04 | `Hearthhands2_Faces_06` | 0 / 1 / 2 / 3 |
| capBoy | Hearthhands 04 | `Hearthhands2_Faces_06` | 4 / 5 / 6 / 7 |
| father | Hearthhands 04 | `Hearthhands2_Faces_07` | 0 / 1 / 2 / 3 |
| gangleYouth | Hearthhands 04 | `Hearthhands2_Faces_07` | 4 / 5 / 6 / 7 |
| grandfather | Hearthhands 04 | `Hearthhands2_Faces_08` | 0 / 1 / 2 / 3 |
| grandmother | Hearthhands 04 | `Hearthhands2_Faces_08` | 4 / 5 / 6 / 7 |
| laundryWife | Hearthhands 04 | `Hearthhands2_Faces_09` | 0 / 1 / 2 / 3 |
| pinaforeGirl | Hearthhands 04 | `Hearthhands2_Faces_09` | 4 / 5 / 6 / 7 |
| satchelBoy | Hearthhands 04 | `Hearthhands2_Faces_10` | 0 / 1 / 2 / 3 |
| sunHatGirl | Hearthhands 04 | `Hearthhands2_Faces_10` | 4 / 5 / 6 / 7 |
| bosun | Hearthhands 05 | `Hearthhands2_Faces_11` | 0 / 1 / 2 / 3 |
| crabber | Hearthhands 05 | `Hearthhands2_Faces_11` | 4 / 5 / 6 / 7 |
| deckhand | Hearthhands 05 | `Hearthhands2_Faces_12` | 0 / 1 / 2 / 3 |
| dockhand | Hearthhands 05 | `Hearthhands2_Faces_12` | 4 / 5 / 6 / 7 |
| ferryman | Hearthhands 05 | `Hearthhands2_Faces_13` | 0 / 1 / 2 / 3 |
| harbourmaster | Hearthhands 05 | `Hearthhands2_Faces_13` | 4 / 5 / 6 / 7 |
| lighthouseKeeper | Hearthhands 05 | `Hearthhands2_Faces_14` | 0 / 1 / 2 / 3 |
| netMender | Hearthhands 05 | `Hearthhands2_Faces_14` | 4 / 5 / 6 / 7 |
| saltRaker | Hearthhands 05 | `Hearthhands2_Faces_15` | 0 / 1 / 2 / 3 |
| shipwright | Hearthhands 05 | `Hearthhands2_Faces_15` | 4 / 5 / 6 / 7 |
| batCloak | Hallowtide | `Hearthhands2_Faces_16` | 0 / 1 / 2 / 3 |
| blackCat | Hallowtide | `Hearthhands2_Faces_16` | 4 / 5 / 6 / 7 |
| harvestQueen | Hallowtide | `Hearthhands2_Faces_17` | 0 / 1 / 2 / 3 |
| hedgeWitch | Hallowtide | `Hearthhands2_Faces_17` | 4 / 5 / 6 / 7 |
| lanternBearer | Hallowtide | `Hearthhands2_Faces_18` | 0 / 1 / 2 / 3 |
| paintedSkeleton | Hallowtide | `Hearthhands2_Faces_18` | 4 / 5 / 6 / 7 |
| pumpkinHead | Hallowtide | `Hearthhands2_Faces_19` | 0 / 1 / 2 / 3 |
| redDevil | Hallowtide | `Hearthhands2_Faces_19` | 4 / 5 / 6 / 7 |
| scarecrow | Hallowtide | `Hearthhands2_Faces_20` | 0 / 1 / 2 / 3 |
| sheetGhost | Hallowtide | `Hearthhands2_Faces_20` | 4 / 5 / 6 / 7 |
| baker | Hearthhands 01 | `Hearthhands2_Faces_21` | 0 / 1 / 2 / 3 |
| farmer | Hearthhands 01 | `Hearthhands2_Faces_21` | 4 / 5 / 6 / 7 |
| fisher | Hearthhands 01 | `Hearthhands2_Faces_22` | 0 / 1 / 2 / 3 |
| herbalist | Hearthhands 01 | `Hearthhands2_Faces_22` | 4 / 5 / 6 / 7 |
| herder | Hearthhands 01 | `Hearthhands2_Faces_23` | 0 / 1 / 2 / 3 |
| miner | Hearthhands 01 | `Hearthhands2_Faces_23` | 4 / 5 / 6 / 7 |
| shopkeeper | Hearthhands 01 | `Hearthhands2_Faces_24` | 0 / 1 / 2 / 3 |
| smith | Hearthhands 01 | `Hearthhands2_Faces_24` | 4 / 5 / 6 / 7 |
| woodcutter | Hearthhands 01 | `Hearthhands2_Faces_25` | 0 / 1 / 2 / 3 |
| carter | Hearthhands 02 | `Hearthhands2_Faces_25` | 4 / 5 / 6 / 7 |
| chandler | Hearthhands 02 | `Hearthhands2_Faces_26` | 0 / 1 / 2 / 3 |
| cooper | Hearthhands 02 | `Hearthhands2_Faces_26` | 4 / 5 / 6 / 7 |
| fishmonger | Hearthhands 02 | `Hearthhands2_Faces_27` | 0 / 1 / 2 / 3 |
| innkeeper | Hearthhands 02 | `Hearthhands2_Faces_27` | 4 / 5 / 6 / 7 |
| potter | Hearthhands 02 | `Hearthhands2_Faces_28` | 0 / 1 / 2 / 3 |
| scribe | Hearthhands 02 | `Hearthhands2_Faces_28` | 4 / 5 / 6 / 7 |
| tanner | Hearthhands 02 | `Hearthhands2_Faces_29` | 0 / 1 / 2 / 3 |
| washerwoman | Hearthhands 02 | `Hearthhands2_Faces_29` | 4 / 5 / 6 / 7 |
| weaver | Hearthhands 02 | `Hearthhands2_Faces_30` | 0 / 1 / 2 / 3 |

---

## THE CONSISTENCY PROOF

Every claim below was re-derived from the shipped files by `pack_proof` at the moment this file was
written. You can check all of it against the PNGs you just downloaded.

- **PASS** — Every .png really is a PNG (not a renamed JPEG) *(512 files checked)*
- **PASS** — Every image decodes to real pixels *(512 files checked)*
- **PASS** — Every sprite is exactly one cell, every sheet a whole multiple of it *(512 files checked)*
- **PASS** — Every opaque pixel falls inside the declared palette *(6,874,990 opaque pixels checked)*
- **PASS** — Alpha is strictly binary — no anti-aliasing, no soft upscale *(14,725,120 pixels checked)*
- **PASS** — Frame map covers every declared character x direction x animation, every frame lands inside its sheet, and every declared frame has a real file at every grid *(944 frames checked)*
- **PASS** — Every asset present at one grid size is present at all of them *(482 asset slots checked)*

**About the palette.** The 255 colours are the Hearthhands series palette (43 colours) plus
the extra colours of Hearthhands 03, 04, 05 and Hallowtide (53 each). A villager from Hearthhands 04 uses
only the Hearthhands 04 palette (96 colours), the same one its walking sprite uses; the 19 villagers
from Hearthhands 01 and 02 use only the series 43. We tried one shared 43-colour palette first and it
turned the pumpkin head brown and the devil's hood maroon, so each villager keeps its own.

---

## HOW THEY WERE MADE, AND WHAT WE WANT YOU TO KNOW

- **Drawn from the sprite.** Every new neutral portrait began from a head-and-shoulders crop of the
  villager's own shipped south-facing sprite, with the sprite's colours forced.
- **The expressions are edits of the neutral.** Smile, worried and angry were made by asking an image
  editing model to change only the face of the accepted neutral portrait. This pack made 158
  expression images (the other 19 are the Portraits I smiles, unchanged). For 98 of the 158
  expression images the model changed almost nothing outside the face, and the image ships as made.
  For the other 60, the model also redrew things outside the face (a hat, a hood, a fringe), so we
  kept only a box around the face from the edit and took everything else from the neutral, pixel for
  pixel.
- **Every portrait was looked at before shipping**, and the ones that lost a beard or a moustache, grew a
  headband, or showed a seam were re-made until they did not.
- **The sheet ghost's smile is assembled.** Five times the model answered "make him smile" by drawing a
  human face, so his smile is the model's happy eyes and open mouth from one of those tries, laid onto his
  own striped sheet, with his old eye holes filled from the sheet above them.
- **Some expressions are quieter than others.** A few villagers show worry or anger mainly in the eyes and
  brows rather than the whole face, and on the bearded villagers the mouth sits inside the beard and is
  smaller at 64x64. The painted skeleton's face paint is heavier in his smile, worried and angry than in
  his neutral. Look at the rows in the gallery before you buy.
- **The 64x64 set is a reduction.** Each 64 portrait is a 2x2 vote of the 128, snapped to the same
  palette. It was not drawn separately.

---

## LICENCE

Commercial use permitted, including in paid games. See LICENSE.txt.

## AI DISCLOSURE

The portraits in this pack were generated with AI image models (PixelLab) and then palette-locked,
assembled and proofed by our own tooling. **Graphics: yes. Code: yes. Sounds: no. Text and dialog: no.**
The itch.io listing carries the same disclosure.

---

*Hearthhands Portraits II: Dialogue Faces in Four Expressions · Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
