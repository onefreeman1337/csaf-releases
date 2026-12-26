# Nightfold: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Nightfold  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-nightfold  
**Docs published:** 2026-12-26


---

# Nightfold v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

Horror versions of your own maps, made from your own tileset, in three parts and 6 plugin files: your town turned to
rust, grown over with living flesh, or burnt down to bone. Every part has two states, a first sign and the full turn,
and each can peel across the screen from where the player stands. No image files to install: every changed tile is made
from the tileset your map already uses, and the veins, eyes, cracks and embers are drawn in code. Only the picture changes:
your map file, your events and where the player can walk stay exactly as you made them.

| Part | What it does to your town | States | Files |
| --- | --- | --- | --- |
| **Rust** | `weeping`: the grass dies, rust runs down the walls, pools of blood lie on the paving. `otherworld`: iron plate, grating over a red drop, holed roofs, windows and lamps glowing red, water turned to blood. | `weeping`, `otherworld` | `RustCore.js` + `Rust.js` |
| **Flesh** | `creeping`: purple veins, raw patches and shut eyes behind half the windows, which open only when the player is close. `overgrown`: lawns of meat, scar roads, flesh walls and an **eye behind every window** that opens as the player comes near and turns to follow. | `creeping`, `overgrown` | `FleshCore.js` + `Flesh.js` |
| **Bone** | `ashen`: ash over the roofs and lawns, windows gone black or holding a dull ember, cracks with embers in them. `ossuary`: walls of skulls, bone roofs and paving, and an **ember in every window** that kindles as the player comes near and shifts toward them. | `ashen`, `ossuary` | `BoneCore.js` + `Bone.js` |

Each part works on its own. Together they give one game three different nightmares.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder.
2. Open the Plugin Manager, add an entry for each file of the part or parts you want, and turn it ON. Any order works;
   this order reads best: RustCore, Rust, FleshCore, Flesh, BoneCore, Bone.
3. Then give a map its nightmare. In Map Properties, Note, write **one** of these:

```
<Rust: otherworld>
<Flesh: overgrown>
<Bone: ossuary>
```

or leave the map clean and turn it from an event with the plugin command **Set State** (transition `peel`, Wait for
completion ON).

Every part's full guide (parameters, note tags, plugin commands, script calls, limits) is in the `Guides/` folder:
`Guides/Rust.md`, `Guides/Flesh.md`, `Guides/Bone.md`. They are the parts' own guides, unchanged; when a guide mentions
its own download, the same files are in this one. This Readme and `LICENSE.txt` cover the whole volume.

## One map, one part at a time

The three parts draw their tiles through the same spare slots in MZ's map drawing, so **one map shows one part at a time**.
Give each map its states from one part. If more than one part has a state on the same map, Rust draws before Flesh and
Flesh before Bone. On a map one part is drawing, the parts after it step aside until the map is entered again, and each
writes one line about it in the console (F8 during a playtest). That line is normal, and a part that has stepped aside
never holds an event waiting.

### Handing a map from one part to the next

To take the same map from rust to flesh in one scene, switch the first part off on this map, set the second, and enter the
map again behind a fade. As one event:

1. Fadeout Screen
2. Plugin command, Rust: **Set State** (target `map`, state `none`, transition `none`)
3. Plugin command, Flesh: **Set State** (target `map`, state `overgrown`, transition `none`)
4. Transfer Player, to this same map, Fade: None. To keep the player where they stand, put the Map ID and the player's
   Map X and Map Y into three variables first (Control Variables, Game Data) and choose "Designation with variables".
5. Fadein Screen

This works whether the map got its rust from a note tag, a switch or a command. Without step 4 the map stays as you drew it
until the player next enters it. **Restore the map** is a different command: it only forgets what Set State did, so a map
with a note tag goes back to its tag.

## Using the three together

Measured in the engine with all 6 files ON and every parameter at its default, on the studio's green town (24 x 16 tiles,
four houses, a paved square and a pond, drawn on a tileset painted in code):

- **One game, three nightmares.** Three maps of the same town, one tag each: one turned to rust, one to flesh and one to
  bone on every tile, with the other two parts drawing nothing. A fourth map with no tag stayed the town as drawn.
- **One map, one part at a time.** With a state from all three parts on one map, Rust drew it and the other two stepped
  aside.
- **Handing a map over.** The same map went from Rust to Flesh to Bone by the steps above, on a map with no tag and on a map
  tagged `<Rust: otherworld>`. With the last part set to `none` the town was back to the pixel (water cells, which animate,
  left out of the comparison).
- **The save file.** Each part saves its own small record (`_rust`, `_flesh`, `_bone`). A save made with all three loads
  with all three, every map in the state it was put in. With every file removed the save still loads, the map runs, and
  the town is as you drew it.
- **Plugin order does not change it.** In the order above, in reverse, in the folder's alphabetical order and in a
  shuffled order, every map drew the same pixels.
- **Each part works alone.** With only one part installed its map is the same pixels as with all six files on.
- Eight engine methods are extended by all three parts (they are listed in each guide). Each file saves the original and
  calls it, so every part's addition runs.
- **Frame cost:** with all 6 files ON, over 600 measured frames of the bone town peeling in with its embers lit, our
  in-engine performance check counted **15** draw calls a frame (its budget is 60), no texture uploads and no growth in
  display objects. No part reads a pixel during play.
- **On MZ's own sample map**, with no demo data and every part driven only by its plugin commands from events, the same
  hand-over took the map from rust to flesh to bone, and `none` gave back the sample map's own frame. A town on MZ's own
  "Outside" tileset took all three full states too, with an eye or an ember in every window.

## Compatibility

- RPG Maker MZ 1.x, map scenes only; battles are not touched. Tested with only these plugins loaded, on MZ's own runtime.
- MZ's own weather (Set Weather Effect) and screen tints (Tint Screen) draw over every state as usual. Weather and
  lighting plugins by other authors have not been tested.
- **Wrack** and **Drift**, our other town-state plugins, use the same slots: on a map where one of them has a
  state, these three stand down and say so in the console. Neither is in this download.
- On a looping map everything a part lays over the tiles is left out (blood, roof holes and red light; veins, growths and
  eyes; cracks, bones and embers). The tiles still change.
- No part ships an image, a font or a sound file.
- The towns, trees, fences and signs and the hooded figure in the store images are the studio's own demo art and are
  **not included**: in your game every tile comes from **your** tileset.

## Versions

Rust 1.0.0, Flesh 1.0.0, Bone 1.0.0.

- **1.0**: first release.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). If you own the Library,
you already have Nightfold's three plugins.

## Licence

See `LICENSE.txt`. AI disclosure: an AI agent (Claude, by Anthropic) wrote all of the code. Everything it draws in your
game is drawn by that code or made from your own tileset. The store images are captures of it, and the cover
illustration was generated by an AI image model.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
