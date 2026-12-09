# Sandbag — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sandbag  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-09


---

# Sandbag v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

Cover shooter battles for your game, in three parts and 7 plugin files. A battle becomes a real-time firefight: your
party crouches behind cover along the foot of the screen, you steer a crosshair, hold fire to pop the active member out
and shoot, let go to duck, and reload behind cover while every enemy shot is telegraphed so you can duck in time. The
cover is painted from your own battleback and breaks under fire. Your party fights in shooter poses built from your own
side-view battlers, weapons drawn into their hands. Every hit is still MZ's own `Game_Action`. No new art to add.

| Part | What it does in your game | Files |
| --- | --- | --- |
| **Line** | **The battle.** The real-time cover shooter itself: the crosshair, the cover cycle, magazines and reloads, covering fire from the other members, enemies that hold, strafe or peek, telegraphed enemy shots (red physical, violet magic over cover), weak points on each enemy's own figure, special shots from your skills with time slowed, a military HUD and a results plate. Any troop with `<Sandbag>` in its name, a switch, or a plugin command makes a battle a firefight; the win, escape and lose branches of Battle Processing work as always. Ships the two typefaces of the HUD. | `SandbagCore.js` + `SandbagDraw.js` + `SandbagLine.js` + `fonts/` |
| **Cover** | **The cover.** Every pile gets hit points and is repainted from the battleback the fight runs on, as one of eight materials, and it chips, cracks, crumbles and falls under fire. Your side gets one material and the enemy side a mix, chosen by a `<Cover: ...>` tag in the troop's name, else the Material parameter, else the battleback's file name (49 of MZ's 50 stock wall battlebacks resolve by name: a Grassland fight is your sandbags against earthwork, timber and cobble). An enemy behind a crumbling pile shows more of itself, a peeking enemy whose pile goes down is flushed into the open, and your member whose pile goes down can be shot even while ducked. | `SandbagCoverCore.js` + `SandbagCover.js` |
| **Poses** | **The poses.** When each fight starts it builds a pose sheet from each member's own side-view battler: ducked in cover, leaning out to aim, recoil on every shot, an empty weapon, reloading, flinching from a hit, slumped when low. The weapon (one of nine forms) is drawn into the fist, its form read from the weapon type's name in your database, in one of four finishes (steel, blued, brass, matte); Line's muzzle flash and tracer start at the drawn weapon. It draws over your battler, so a weapon already painted into the battler (a sword on the back, an axe over the shoulder) stays in the picture. | `SandbagPosesCore.js` + `SandbagPoses.js` |

Line is the battle; Cover and Poses each plug into it and need it. Cover and Poses do not need each other.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder, and the `fonts/`
   folder's four files (the two `.woff2` faces and their two `OFL-*.txt` licences) into your project's `fonts/` folder.
2. Open the Plugin Manager, add an entry for each file and turn it ON. Any order works; we list them in this order:
   SandbagCore, SandbagDraw, SandbagLine, SandbagCoverCore, SandbagCover, SandbagPosesCore, SandbagPoses.
3. Name a troop with `<Sandbag>` in it (for example `Bandits <Sandbag>`) and start a battle against it.

Every part's full guide (parameters, notetags, the plugin command, weapons, materials, poses, controls, save data,
limits) is in the `Guides/` folder: `Guides/Line.md`, `Guides/Cover.md`, `Guides/Poses.md`. They are the parts' own
guides, unchanged; when a guide says a part is sold separately or asks you to install Sandbag Line first, those files are
already in this download. This Readme and `LICENSE.txt` cover the whole volume.

## Using the three together

Measured in the engine with all 7 files ON, every parameter at its default, in a blank MZ project with MZ's own
database (the stock party of four, the stock troops and the stock battlebacks), troop 1 renamed with `<Sandbag>`:

- **One firefight, all three parts.** Battle Processing on that troop opened the firefight with Cover's piles painted
  from the stock battleback for both sides and every stock member drawn from its Poses sheet. With Line's demo aimer on
  (the script call `SandbagLine.start({ troopId: 1, demo: true })`, which plays the fight by itself), the active member
  showed the aim and fire poses as it popped out and shot. When the aim was turned on an enemy pile instead, the party's
  fire chipped that pile.
- **Plugin order does not change it:** in the order above, in reverse order and in a shuffled order, both add-ons
  attached and the same fight played out.
- **Turn a part off and the others still work.** With Cover off, every member was still posed and Line drew its own
  piles. With Poses off, Cover's piles were painted and the party used Line's own frames. With Line off, Cover and Poses
  each wrote one warning to the console and the troop fought MZ's own battle.
- **The save file:** Sandbag keeps one record in the save (`$gameSystem._csafSandbag`, Line's: fights, shots, hits and the
  last result); Cover and Poses add nothing. A save made with all seven kept the record through a save round trip, and
  with every file removed it loads and the map runs.
- **Engine methods:** the seven files extend MZ methods by keeping the original and calling it. Two of them share one:
  Cover and Poses each extend `Scene_Boot.prototype.start` to attach to Line, and each keeps the original and calls it,
  so both attach whichever loads first.
- **Frame cost:** measured in MZ mid firefight with all seven files ON (four members posed, four enemies, seven cover
  piles live): 28.04 draw calls a frame on average over 300 counted frames, against a budget of 60 (a draw call is one
  batch of drawing sent to the graphics card); none of MZ's own windows drawn, and no growth in display objects across
  those frames. The piles and pose sheets are drawn once when a fight starts; nothing is created per frame.

## Compatibility

- RPG Maker MZ, tested with MZ's stock battle system and stock database on the MZ 1.10.0 core scripts. Every battle that
  is not a firefight is MZ's own battle, untouched.
- Line extends three `Game_Action` methods and three `SceneManager` methods, Cover and Poses each one `Scene_Boot` method;
  each keeps the original and calls it, and none replaces one. Cover and Poses otherwise change only Line's own firefight
  scene and rules. The full list is in each guide.
- It is a battle system for the battles it takes over, so do not point it and another battle system replacement at the
  same troop.
- The party, the creatures and the field in the store images are the studio's own demo art. None of it is **included**;
  in your game every pile is cut from **your** battleback and every pose from **your** side-view battlers.

## Versions

The volume is v1.0. It holds the parts at these versions: Line 1.0.0, Cover 1.0.0, Poses 1.0.0.

- **Volume 1.0**: first release.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). If you own the Library,
you already have Sandbag's three parts.

## Licence

See `LICENSE.txt`. The two typefaces are third-party fonts under the SIL Open Font License 1.1 (their licences are in
`fonts/`). This product was made with AI tools: the code was produced with AI assistance, everything it draws in your
game is drawn by that AI-written code from your own battlebacks and battlers, and the store images and the cover were
made with AI tools too. No sounds ship with it: it plays the sound effects already in your project.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
