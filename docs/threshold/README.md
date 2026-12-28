# Threshold — every door, gate, hatch and cave mouth in your own tileset opens the way it was drawn: animated from your tiles, no door sprite sheets: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Threshold — every door, gate, hatch and cave mouth in your own tileset opens the way it was drawn: animated from your tiles, no door sprite sheets  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/threshold  
**Docs published:** 2026-12-28


---

# Threshold for RPG Maker MZ

**Every door, gate, hatch and cave mouth in your own tileset opens the way it was drawn. No door sprite sheets.**

In stock MZ, an opening door needs a character sheet (the `!Door` style) for every door style you use, and a tileset
that ships without those sheets leaves you drawing them yourself. With Threshold you give an event your door tile as
its graphic and add a note tag. Threshold reads that tile when the map scene starts and draws its opening from the
tile's own pixels: a hinged door foreshortens as it swings and shows its edge, double doors part, a portcullis rises
in steps, a hatch lifts and casts a shadow, a shoji slides into the wall, a curtain parts, a vault door rolls aside,
and a cave mouth gets depth and a breath of cold air. Tiles painted straight onto the map are not read; a door is
always an event.

Made by Core Systems Asset Factory.

---

## Install

1. Copy `ThresholdCore.js` and `Threshold.js` into your project's `js/plugins/` folder.
2. In the Plugin Manager, turn on **ThresholdCore** first, then **Threshold** below it.

That is all the setup. There are no images to install.

## Mark a door

1. Make an event and give it a **tile** as its graphic: the door tile from your own tileset (the B to E tabs of the
   image picker).
2. In the event's **Note** box, write `<threshold: door>`.

When the map scene starts, Threshold reads that tile and builds every frame of its opening. Closed, it shows your tile
exactly, pixel for pixel.

Write the tag in half-width characters with `threshold` in lower case: `<Threshold: door>` is not read. Separate words
with spaces or commas; the words themselves can be in any case.

A solid door opens onto darkness. A see-through one (bars or a grille drawn over nothing, like the cell fronts in
MZ's own tilesets) opens onto whatever you placed behind it, so a raised cell gate leaves the floor, never a shadow
of its bars.

The doors on MZ's own Outside_B sheet (the plank door, the arched double door, the arched window) sit across two
tiles, half a tile down. Mark both tiles, the top one above the bottom one, with the same kind, and
they open as one door.

## The eight kinds

The word after the colon picks how the tile opens.

| Note | What it does | Also accepted |
|---|---|---|
| `<threshold: door>` | a hinged door swinging inward, foreshortening, its edge in the door's own darkest colour | |
| `<threshold: double>` | double doors parting from the middle: one event for a one-tile door, both halves for a two-tile-wide one | `doubledoor` |
| `<threshold: portcullis>` | a portcullis or bar gate rising in steps, its chains running | `gate`, `bars` |
| `<threshold: hatch>` | a floor hatch or trapdoor lifting on its hinge, casting its own shadow | `trapdoor` |
| `<threshold: sliding>` | a shoji or sliding door sliding into the wall | `shoji`, `slide` |
| `<threshold: curtain>` | a curtain or hide flap parting and bunching at the sides | `flap`, `hide` |
| `<threshold: vault>` | a round vault door rolling aside inside its frame | `vaultdoor` |
| `<threshold: cave>` | a cave mouth or mountain entrance: it does not open, it gets depth and breathes cold air | `entrance`, `mouth` |

Options, written after the kind:

| Option | Effect |
|---|---|
| `right` | hinge on the right (for `door`), or slide the other way (for `sliding`): `<threshold: door right>` |
| `dust` | an old door that sheds dust into the doorway while it moves: `<threshold: door dust>` |
| `nogroup` | keep this door from opening together with a door of the same kind next to it |

Only the first word is the kind. An unknown kind (a typo such as `<threshold: dor>`) is ignored and the tile stays an
ordinary tile. An unknown option is dropped and the door is still built without it: `<threshold: door rihgt>` opens
hinged on the left. A tag with no kind, `<threshold>`, is a `door`.

## Doors bigger than one tile

Put a door event on each tile of the door, all with the **same kind**. Side by side or stacked, they are treated as
one door: double doors two tiles wide part from their middle, and a gate two tiles tall rises as one gate. Opening
either part opens the whole door. Only full rectangles are grouped; an L shape opens as separate doors. Cave mouths
are never grouped: each tile is its own cave. A grouped door takes its options (`right`, `dust`) from the member with
the lowest event ID, so write the same tag on every tile.

## Opening a door: your existing door events' commands keep working

The stock MZ door event opens a door by **turning** the event: Turn Left, Turn Right, Turn Up, with a short wait
between (this is exactly what the Quick Event "Door" builds). Threshold reads those four directions as the stages of
its own opening:

| Event direction | Door |
|---|---|
| down | closed |
| left | one third open |
| right | two thirds open |
| up | open |

So a stock door event opens your tile once you make two edits: swap its `!Door` graphic for your door tile, and add
the note tag. Its commands (the turns and the waits) need no edits. An event page whose direction is up shows the door
already open. A door opened by a command goes back to its page's stage when the map is entered again, like any event.

## Plugin commands

For doors that open on a switch, a lever, a puzzle or a cutscene.

| Command | Arguments | What it does |
|---|---|---|
| Open Door | Event ID (0 = this event), Wait for completion | opens the door and every door grouped with it |
| Close Door | Event ID, Wait for completion | closes it, the opening played backwards |
| Toggle Door | Event ID, Wait for completion | opens a closed door, closes an open one |

A command on a cave mouth, or on an event that is not marked, does nothing. A command plays the sound you set for
that kind of door in the parameters below (it plays a little lower when closing). The stock door event plays its own
sound, as it always has.

## Parameters

| Parameter | Default | What it does |
|---|---|---|
| Command open time | 18 | frames an Open or Close Door command takes (60 = one second) |
| Stage glide | 3 | frames to glide between stages when a door event turns (the stock door waits 3) |
| Light spill at night | on | warm light in open doorways when the screen is tinted dark |
| Spill colour | #ffbe78 | the colour of that light |
| Spill strength | 70 | 0 to 100, the light at full night |
| Cave breath | on | cold air drifting out of cave mouths |
| Cave breath length | 120 | frames for one breath |
| Sound: door | none | a sound effect from your own `audio/se` folder, played by the commands for a door |
| Sound: double | none | the same, for a double door |
| Sound: portcullis | none | the same, for a portcullis |
| Sound: hatch | none | the same, for a hatch |
| Sound: sliding | none | the same, for a sliding door |
| Sound: curtain | none | the same, for a curtain |
| Sound: vault | none | the same, for a vault door |

## Night

When the screen tone is dark (the Tint Screen command, or a day and night plugin that sets the same screen tone), every
open doorway of a solid door fills with warm light, stronger the darker the tone: full strength once the average of the
tone's red, green and blue is minus 85 or darker. A lighting plugin that darkens the screen with its own overlay,
picture or filter does not change the tone, so it gives no light. See-through doors (bars, grilles) get no light. The
light is drawn in its own layer, added on top of the map, so the tint does not recolour it; a character standing in a
lit doorway at night gets the light on top too. A closed door shows no light. The room behind a door is never guessed:
it is darkness by day and light by night. The light stays in the doorway; it is not thrown onto the ground outside.

## Saving

A door's open state is saved with the event, so a save made with a door half open loads with it half open. Nothing
else is written into the save: the frames are rebuilt from your tiles when the map loads.

## What it does not do

- It does not find doors on its own. A door is the event you mark. An event's graphic can only be a B to E tile, so a
  door drawn inside a wall autotile (A3 or A4) cannot be used as it is: make the door a B to E tile and give an event
  that tile.
- It does not change passability. Through, priority and triggers are yours, exactly as with any door event.
- Chests are not doors.
- The light at night stays inside the doorway; it does not light the ground outside.

## Compatibility

Threshold replaces no engine method outright. It **extends** these seven, saving each original:
`Game_Event.prototype.setupPageSettings`, `Game_Event.prototype.update`, `Sprite_Character.prototype.updateBitmap`,
`Sprite_Character.prototype.updateFrame`, `Spriteset_Map.prototype.createLowerLayer`,
`Spriteset_Map.prototype.createCharacters`, `Spriteset_Map.prototype.update`.
The original always runs, with two exceptions: for the sprite of a marked door whose frames are built,
`Sprite_Character.prototype.updateBitmap` and `Sprite_Character.prototype.updateFrame` return without calling it,
because Threshold draws that sprite's frames itself. A plugin loaded above Threshold that patches either of those two
does not run for a marked door; for every other event, character and tile it does.
It **adds** `Game_Event.prototype.thresholdSpec`, `Game_Event.prototype.thresholdProgress`,
`Sprite_Character.prototype.thrUpdateSpill` and `Sprite_Character.prototype.thrHideSpill`.

Sprite_Character only changes for events you marked; every other event, character and tile is drawn by MZ as
before. A plugin that replaces how tile events are drawn may conflict; load Threshold below it.

Performance: each door is read from your tileset when the map scene starts (after a transfer, and again on return from
the menu, a battle or a shop), one door per frame while the map settles, and every frame of its opening is computed
then. A door waiting for its turn shows its stock tile for those few frames. While doors open and close during play,
nothing is read from the GPU and nothing is rebuilt.

## Licence, the short version

Use it in any number of commercial and non commercial RPG Maker projects, royalty free. Credit is appreciated but not
required. You may not resell or redistribute the plugin itself. Full terms in `LICENSE.txt`.

AI disclosure: an AI agent (Claude, by Anthropic) wrote all of the code in this product and this guide.

*Core Systems Asset Factory · Threshold v1.0.0*


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
