# Handheld 01: 50 held weapons and tools for the Wildmark party — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Handheld 01: 50 held weapons and tools for the Wildmark party  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-05


---

# Handheld 01: 50 held weapons and tools for the Wildmark party

**50 hand-held items (swords, axes, polearms, bows, guns, staves, farm and workshop tools, lanterns) drawn as pixel art and
placed in the hand of every frame of the four Wildmark 01 characters: elf, warrior, mage and rogue. Four facings, the idle pose and the
six-frame walk, at 128x128 and 64x64. 11,200 overlay frames.**

Each overlay is a separate layer the same size as the character frame. You draw the character, then the item on top (or behind it, when
the character faces north), and play the same frame number on both. Nothing to line up by hand.

The overlays are made for **Wildmark 01: The Party**, which is sold separately and is included in the CSAF Sprite Library and the
Wildmark Library. The `items/` folder works on its own with any character: every item is also shipped alone, in a cell where the
grip always sits on the same pixel.

---

## What is in the download

```
items/
  128x128/frames/          <item>_held_east_0.png, one 128x128 cell per item, the grip always on pixel 64,70
  128x128/sheets/          items_held_sheet.png, all 50 on one atlas
  64x64/...                the same at 64x64, grip on pixel 32,35
  items.json               name, family and carry pose of every item, and the grip pixel
<character>/               elf, warrior, mage, rogue (one folder each)
  128x128/frames/          <item>_<animation>_<direction>_<frame>.png, 1400 overlay frames
  128x128/sheets/<item>/   <character>_idle_<item>_sheet.png and <character>_walk_<item>_sheet.png
  64x64/...                the same at 64x64
  engine_import/godot/     <character>_<item>.tres for Godot 4, with the sheets beside them
  frames.json              every frame's x, y, w, h on its sheet
  pack.json                the manifest: palette, grids, directions, items
godot/HandheldSync.gd      keeps an item sprite on its character's animation, frame and draw order
handheld_manifest.json     the hand point, layer (front or back) and mirror flag of every Wildmark frame
```

**11,200 overlay frames, 800 sheets, 400 Godot SpriteFrames files and 100 item cells.**

### The items

| Family | Count | Items |
| --- | --- | --- |
| Blades | 7 | Dagger, Longsword, Sabre, Rapier, Scimitar, Falchion, Cleaver |
| Axes and blunt | 8 | Hatchet, Battle axe, War hammer, Flanged mace, Morning star, War pick, Studded club, Poleaxe |
| Ranged | 6 | Shortbow, Crossbow, Flintlock pistol, Blunderbuss, Longbow, Musket |
| Polearms and staves | 7 | Spear, Halberd, Glaive, Trident, Quarterstaff, Wizard staff, Shepherd's crook |
| Magic | 3 | Crystal rod, Royal sceptre, Tome |
| Tools | 13 | Pickaxe, Woodcutter's axe, Smith's hammer, Sickle, Handsaw, Frying pan, Scythe, Pitchfork, Garden hoe, Shovel, Garden rake, Broom, Fishing rod |
| Light and carried | 6 | Torch, Lantern, Bucket, Potion flask, Golden key, Coin purse |

---

## How to use it

**Any engine.** An overlay sheet has exactly the layout of the Wildmark sheet with the same name: rows south, west, east, north (the
Wildmark order), columns are frames. Put the item sprite on top of the character sprite at the same position, give it the same frame,
and draw it **behind** the character on the north row. `handheld_manifest.json` says `"layer": "back"` for every north frame.

**Godot 4.**
1. Copy `Wildmark 01/engine_import/godot/128x128/` (the character) and `warrior/engine_import/godot/128x128/` (the items) into your
   project, plus `godot/HandheldSync.gd`.
2. Add an AnimatedSprite2D for the character with Sprite Frames = `warrior.tres`.
3. Add a second AnimatedSprite2D as its CHILD at position (0, 0), Sprite Frames = `warrior_longsword.tres`, and attach
   `HandheldSync.gd` to it.
4. Play animations on the character only (`play("walk_east")`). The item follows the animation and the frame, and draws behind the
   character on every `_north` animation. To swap weapons, change the child's Sprite Frames to another `warrior_<item>.tres`.
   If the item has no character to follow (none set, or the character was freed), it hides; if the character plays an animation the
   item does not have, it hides until a shared one plays again.

The overlay .tres files use the Wildmark animation names (`idle_south` ... `walk_north`), the same regions and the same speeds
as the character's own files (walk 10 fps, idle 1).
Set Filter to Nearest on the imported textures so the pixels stay crisp.

**Your own characters.** Use `items/`. Each item is drawn as it looks in a right hand facing east: blades, hafts and guns point up and
forward at 45 degrees, long items stand upright, and the lantern, bucket, flask, key and purse hang from the hand. Mirror it for
left-facing views. In every item cell the grip is on the same pixel (64,70 at 128, 32,35 at 64): put that pixel on your
character's hand.

---

## How it was made, and what is checked

- **Every item was drawn once** by an AI pixel-art model (PixelLab) in the colours of the Wildmark 01 palette. Every overlay frame is
  that drawing moved by whole pixels (mirrored for the south and west views). Nothing is rotated, scaled or redrawn per frame, so an item
  cannot change shape or colour between frames.
- **The hand point of every Wildmark frame** came from PixelLab's skeleton reader run on that exact shipped frame, and every item was
  then looked at in the hand of all four characters in all four facings before release.
- **Checked by our pack gate on every character folder:** every pixel of every overlay is one of 53 colours, all taken from the
  Wildmark 01 palette; every frame is exactly 128x128 or 64x64; alpha is strictly on or off; every item has every animation in every
  direction at both sizes; no two items share an outline at 64x64; no generator watermark.
- **No item pixel falls outside a frame.** Three items that read as twins at 64x64 (a shortsword next to the longsword, a wand next to
  the dagger, a mallet next to the smith's hammer) were cut rather than shipped.

## What is not perfect, stated plainly

- **Facing north, the item is behind the body**, so short items (the dagger, the flask, the key) are mostly hidden in north frames, and so
  are the upright staves and bows behind the mage's wide robe. That is what a hand on the far side of a body looks like; it is not a
  missing frame.
- **The 64x64 items are a half-size reduction of the 128x128 drawings** (each 2x2 block takes its most common colour), not separate
  drawings. They were looked at at 64x64.
- **South and west show the item mirrored**, so a one-sided detail (a sabre's guard, a crossbow's string side) swaps sides in those views.
- In the warrior's north walk, frames 3 to 5, his hands rise toward the belt in the Wildmark art and the item rises with them.

---

## Licence

Commercial use is permitted, in any number of projects, with no attribution and no royalty. You may modify and recolour the art. You
may not resell or redistribute the art as an asset pack. Full terms in `LICENSE.txt`.

## AI disclosure

**The item art was generated with an AI image model (PixelLab)** under a paid plan whose terms grant commercial rights to the output,
then placed, checked and packaged by our own tooling, whose code was written with AI assistance. The itch.io page carries the Generative
AI tag (Code and Graphics).

*Handheld 01 · Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
