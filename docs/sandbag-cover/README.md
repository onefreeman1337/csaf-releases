# Sandbag Cover: breakable cover for Sandbag Line — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sandbag Cover: breakable cover for Sandbag Line  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-06


---

# SANDBAG COVER

**Breakable cover for Sandbag Line, painted from your own battlebacks.** RPG Maker MZ. v1.0.0.

Sandbag Line turns a battle into a real-time cover shooter. Sandbag Cover makes the cover real. Every pile on the field gets
hit points, and it is repainted from the battleback the fight runs on: each bag, block, plank or stone is filled with a patch
cut from that image, then shaped, lit and outlined as one of eight materials. Shoot an enemy's pile and it chips, cracks,
crumbles and falls. Every state changes the fight: an enemy behind a crumbling pile shows more of itself to your fire, a
peeking enemy whose pile goes down is flushed out into the open, and one of your members whose pile goes down can be shot even
while ducked.

**Sandbag Cover needs Sandbag Line**, the real-time cover shooter battle plugin it adds to. Sandbag Line is sold separately, in
the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). On its own Sandbag Cover does nothing.

## What is in the box

| File | What it is |
| --- | --- |
| `js/plugins/SandbagCoverCore.js` | The rules and the painters: materials, the five states, cover damage, which material a fight uses, the fragments, and the drawing of every pile from your battleback. Plain data and canvas drawing, no engine code. |
| `js/plugins/SandbagCover.js` | The only file that touches the engine: it attaches to Sandbag Line's firefight scene, paints the piles when a fight starts, and holds the parameters. |
| `LICENSE.txt` | The licence. |
| `Readme_for_Users.md` | This file. |

No images, fonts or sounds ship with it. The piles are painted from your battlebacks when each fight starts, the words use the
display face Sandbag Line installs, and the two sounds are picked from your project's `audio/se` folder.

The party, the creatures and the three fields in the store images are demo art made for the pictures; they are not in either
package. Your own battlebacks are what the cover is cut from in your game.

## Install

1. Install Sandbag Line first: `SandbagCore.js`, `SandbagDraw.js`, `SandbagLine.js` and its `fonts` folder.
2. Copy `SandbagCoverCore.js` and `SandbagCover.js` into your project's `js/plugins` folder.
3. Enable both in the Plugin Manager, beside Sandbag Line's three. Any order works: Sandbag Cover attaches to Sandbag Line when
   the game boots. We list them `SandbagCore.js`, `SandbagDraw.js`, `SandbagLine.js`, `SandbagCoverCore.js`, `SandbagCover.js`.

If Sandbag Line or `SandbagCoverCore.js` is missing, `SandbagCover.js` prints one warning in the console naming the files it
needs, and does nothing else. Your battles stay as they were.

## The five states

| State | Hit points left | What it looks like | What it changes |
| --- | --- | --- | --- |
| INTACT | all | the full pile | nothing |
| CHIPPED | over 60% | bites out of the top, bullet pocks where your shots landed | nothing yet |
| CRACKED | over 33% | cracks through it, and its top piece falls off (drums stand side by side and lose none) | the pile counts as 94% of its height, so a little more of an enemy behind it shows |
| CRUMBLING | above 0 | the top third gone, a ragged edge, soot | the pile counts as 66% of its height: an enemy behind it shows more of its figure, so more of your shots land |
| DOWN | 0 | a low heap of its own pieces | the pile counts as 28% of its height. A peeking enemy is **FLUSHED OUT**: it stands in the open for the rest of the fight. Behind one of your members' piles, ordinary enemy shots reach that member even when ducked |

Every hit throws fragments of the pile's own material, and the pile shakes. Your members' piles carry a five pip gauge
(turn it off with **Cover gauge**). Four words appear over the field, and each says whose pile it is:

| Word | Shown over | When |
| --- | --- | --- |
| COVER FAILING | one of YOUR members | that member's pile is crumbling |
| COVER DOWN | one of YOUR members | that member's pile is down: ordinary enemy shots now reach them even when ducked |
| EXPOSED | an ENEMY | its pile went down |
| FLUSHED OUT | a peeking ENEMY | its pile went down and it stands in the open (it says this instead of EXPOSED) |

A pile shows one word at a time; a new word replaces the old one.

## What hits cover

- **Your shots that land in an enemy's pile.** Sandbag Line counts those as misses; Sandbag Cover counts them against the pile.
  How much each shot takes depends on the weapon kind Sandbag Line reads from the weapon type:

  | Weapon kind | Cover damage per shot |
  | --- | --- |
  | rifle, shotgun | 3 |
  | gun, sidearm, crossbow, staff bolt | 2 |
  | machine gun, bow, thrown | 1 |

  The weapon note tag `<Sandbag Cover Damage: 4>` sets it for one weapon.
- **Enemy shots your member's pile blocks.** Each one costs **Enemy shot damage**. Magic still goes over cover, as in Sandbag
  Line, and does not touch the pile.
- **Your special shots.** A special shot that hurts an enemy also hits that enemy's pile for **Special shot damage**, or the
  skill note tag `<Sandbag Cover Damage: 8>`.

Then the material decides how hard it is to break. Each hit is multiplied by the material's give (a higher give breaks faster):

| Material | Give | Enemy pile at 14 hit points, shots of 2 to break it |
| --- | --- | --- |
| crates | 1.4 | 5 |
| timber | 1.2 | 6 |
| drums | 1.1 | 7 |
| sandbags | 1.0 | 7 |
| earthwork | 0.9 | 8 |
| rubble | 0.8 | 9 |
| cobble | 0.7 | 10 |
| masonry | 0.6 | 12 |

## Which material a fight uses

Each side gets a material, chosen when the fight starts, in this order:

1. **The troop's name**, typed into the troop's Name field. `<Cover: masonry>` sets both sides. `<Cover: sandbags / crates,
   drums>` sets your side, then a list for the enemy's: each enemy pile draws one of the list, and the same fight draws the same
   way every time.
2. **The Material parameter**, when it is not `auto`: one material for every fight whose troop has no tag.
3. **The battleback file names**, read word by word from the last word back, the walls image before the floor image. So
   `SandbagField` is a field and `CastleTown` a town. Written as your side, then the enemy's:

   | Names | Your side | Enemy side |
   | --- | --- | --- |
   | Castle, Fort, Ruins, Temple, Brick, Stone, Colosseum | masonry | masonry, rubble |
   | Tent, Camp, Wood, Room, Bridge, Tavern | timber | crates, timber, drums |
   | Port, Ship, Dock | crates | crates, drums, timber |
   | Town, Street, Road, Cobblestones | masonry | crates, drums, timber |
   | Desert, Sand | sandbags | sandbags, rubble |
   | Cave, Rock, Lava | rubble | rubble, cobble |
   | Snow, Ice | cobble | rubble, cobble |
   | Factory, Base, Lab, Space | drums | crates, drums |
   | Grassland, Forest, Field | sandbags | earthwork, timber, cobble |

   49 of MZ's 50 stock wall battlebacks resolve by name; the one left, Clouds, is a sky.
4. **The battleback's own ground colour**: snow-pale gives cobble against rubble and cobble; green gives sandbags against
   earthwork, timber and cobble; sandy gives sandbags against sandbags and rubble; very dark gives rubble against rubble and
   cobble; grey gives masonry against crates, drums and timber.

## Parameters

| Parameter | Default | Notes |
| --- | --- | --- |
| Your cover hit points | 20 | Each of your members' piles. |
| Enemy cover hit points | 14 | Each enemy pile. |
| Enemy shot damage | 2 | Per enemy shot your pile blocks, times the material's give. |
| Special shot damage | 5 | Per special shot, to the pile of each enemy it hurts. |
| Material | auto | One material for every fight whose troop has no `<Cover: ...>` tag. `auto` reads the battleback names, then its colour. |
| Flush peekers | ON | A peeking enemy whose pile goes DOWN stands in the open. |
| Cover gauge | ON | Five pips over each of your members' piles. |
| Cover hit sound, Cover breaks sound | Sand, Collapse3 | MZ's own sound effects, from your `audio/se` folder. |

**Why 20 and 14.** Set by measurement: 150 seeded fights per setting on Sandbag Line's own rules, with a player who shoots at
the peeking enemies' piles. An enemy pile went down, and its peeker was flushed out, in 95 to 99% of fights. Your own cover went
down in 3 to 8% of brisk fights, 45% of long ones, and 89% for a player who mostly stayed ducked. Holding cover forever costs the
cover. With your cover at 12 hit points, three of your four piles broke in one fight, and there was no decision left.

## Script call

`SandbagCover.state()` returns each piece's side, material, state and hit points during a firefight (read only).

## Compatibility

Sandbag Cover changes nothing outside Sandbag Line's firefight scene. It extends four methods of Sandbag Line's
`Scene_Sandbag` (`start`, `syncField`, `enemyShot`, `skill`) and two functions of Sandbag Line's rules (`step`, `isExposed`), and
it extends `Scene_Boot.prototype.start` to attach. Each keeps the original and calls it. No MZ core method is replaced, and
nothing is added to the save: a save file reads the same with or without it.

- **Screen size.** Sandbag Line draws its firefight on an 816 x 624 stage and scales it evenly to your screen, 1280 x 720
  included. The cover is cut and drawn on that stage, so every pile, fragment, word and gauge scales with the fight.
- **Battlebacks.** The cover is cut from the battleback images the fight is drawn on. The floor band feeds sandbags, rubble,
  earthwork and cobble; the wall band feeds masonry, timber, crates and drums. Each patch keeps the light and grain of your art
  and takes the material's own colour, so a lit window or a patch of sky does not turn a wall orange or blue. A plain or very
  dark battleback gives plain or dark cover, by design: it is your art.
- **Words on screen.** COVER FAILING, COVER DOWN, EXPOSED and FLUSHED OUT are English and fixed in the plugin.
- Tested with Sandbag Line 1.0.0 on the MZ 1.10.0 core scripts.

## How it runs

- Measured in the engine with the plugin's frame gate, mid firefight with three enemy piles under fire and four of yours, every
  cover layer live: **25** draw calls per frame, **0** MZ windows drawn, **0.07** texture uploads per frame, display objects
  steady at **461**, inside the gate's budgets of 60 draw calls and 0.5 uploads.
- The piles are painted once, when each fight starts: five states per pile, one row of fragment chunks per pile. Nothing is
  painted during the fight.
- Fragments, pocks and words come from fixed pools made when the fight starts; nothing is created per frame.
- Your shots are read off Sandbag Line's own effects each frame, so nothing about the hit test changes.

## Credits

Made by Core Systems Asset Factory. The code and the drawn look (the piles in eight materials, their broken states, fragments,
pocks, gauges and words) were written by AI. The piles are painted from your own battlebacks.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
