# Grudge — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Grudge  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-grudge  
**Docs published:** 2026-12-05


---

# Grudge v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

A nemesis system for your game, in three parts and 6 plugin files. The enemy that beats your party, is still standing
when the party runs away, or gets away itself is remembered: it gets a name, an epithet earned from what happened, a rank and a history. It comes back
in a later battle behind a drawn plate, stronger by its rank, with the scars of the hits it lived through painted into
its own battler image. A rival board in the main menu pins every one of them by rank. No new art: every nemesis is
your own enemy, drawn from your own battler images.

| Part | What it does in your game | Files |
| --- | --- | --- |
| **Memory** | **The system.** Decides who is remembered after each battle (the enemy that hurt the party most when it lost or ran, the enemy that escaped), names it, gives it an epithet ("the Unburned" after surviving fire, "Bane of Aldren" after putting Aldren down) and a rank, and brings it back in a later troop behind an entrance plate with its name, rank and a line about the last time. Stronger and worth more by its rank; cheats death 20% of the time by default. Notetags, parameters and six plugin commands. Ships the two typefaces of the plate. | `Grudge.js` + `GrudgeCore.js` + `fonts/` |
| **Marks** | **The scars.** When a nemesis returns, the strongest hits it lived through are drawn into its own battler image where they landed, as healed scars: a blade leaves a seam, fire leaves glossy burn tissue, lightning a pale fern. A fresh scar is pink and raised and fades over the battles that follow; the colours deepen as it climbs the ranks. | `GrudgeMarks.js` + `GrudgeMarksCore.js` |
| **Board** | **The rival board.** A **Nemeses** command in the main menu opens a war board: one row per rank with the highest at the top, every nemesis on a pinned card cut from its own battler art, red strings to the nemesis it answers to, the slain struck through. Pick a card and the panel tells its story. | `GrudgeBoard.js` + `GrudgeBoardCore.js` |

Memory is the system; Marks and Board read Memory's record and keep almost nothing of their own. Marks and Board each
need Memory. Marks and Board do not need each other: with Marks on, every portrait on the board wears its scars.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder, and the two
   `.woff2` files in `fonts/` into your project's `fonts/` folder.
2. Open the Plugin Manager, add an entry for each file and turn it ON, below your other battle plugins. Any order works;
   we list them in this order: Grudge, GrudgeCore, GrudgeMarks, GrudgeMarksCore, GrudgeBoard, GrudgeBoardCore.
3. That is all. With the default parameters every enemy can become a nemesis, and the main menu has a Nemeses command.

Every part's full guide (parameters, notetags, plugin commands, how an enemy becomes a nemesis, the scars, the board,
save data, limits) is in the `Guides/` folder: `Guides/Memory.md`, `Guides/Marks.md`, `Guides/Board.md`. They are the
parts' own guides, unchanged; when a guide mentions its own download or "part 1", the same files are in this one. This
Readme and `LICENSE.txt` cover the whole volume.

## Using the three together

Measured in the engine with all 6 files ON, every parameter at its default, in a blank MZ project with MZ's own
database (the stock party of four and the stock troops and enemies), the battles played through MZ's own methods:

- **One nemesis, all three parts.** The party hit a Goblin with Fire I and an Attack and then lost to it: Memory
  remembered it with a burn and a seam. When it returned, its battler showed the scars Marks drew into its own image,
  and the main menu's Nemeses command opened the board with its card and its portrait cut from the stock battler.
- **Plugin order does not change it:** in the order above, in reverse order and in a shuffled order, the nemesis was
  remembered, returned scarred and appeared on the board.
- **Turn a part off and the others still work.** With Marks off, the nemesis returned unmarked and the board still
  opened. With Board off, the nemesis returned scarred and the menu had no Nemeses command. With Memory off, Marks and
  Board each wrote one warning to the console and stayed off, and battles ran.
- **The save file:** Grudge keeps one record in the save (`$gameSystem._grudge`, Memory's; Marks adds each scar's place
  to it and Board keeps nothing). A save made with all three kept the record through a save round trip, and with every
  file removed it loads and the map runs.
- **Engine methods:** the six files extend MZ methods by keeping the original and calling it; a scan of the shipped
  files found no engine method patched by more than one of them.
- **Frame cost:** measured in MZ on the board with all six files ON (a 12-nemesis campaign, 9 living and 3 slain, with
  Marks' scars on the portraits): 2 draw calls a frame on average over 300 counted frames, against a budget of 60 (a
  draw call is one batch of drawing sent to the graphics card); none of MZ's own windows drawn, and no growth in display
  objects across those frames. The board draws itself once and then moves only numbers.

## Compatibility

- RPG Maker MZ, tested with MZ's stock battle system and stock menu only. Put the Grudge files below your other battle
  plugins.
- Memory extends nine core methods and three `BattleManager` methods, Marks three methods of `Sprite_Enemy`, Board two
  menu methods, each by keeping the original and calling it; none replaces one. The full list is in each guide.
- The kobolds, ogre, golem and other battlers and the moonlit hall in the store images are the studio's own demo art.
  The party names some plates mention (Reid, Priscilla, Gale) come from MZ's own sample database, which the demo uses.
  None of it is **included**; in your game every nemesis, scar and portrait is drawn from **your** battler images, and
  the names are your party's.

## Versions

The volume is v1.0. It holds the parts at these versions: Memory 1.0.0, Marks 1.0.0, Board 1.0.0.

- **Volume 1.0**: first release.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). If you own the Library,
you already have Grudge's three parts.

## Licence

See `LICENSE.txt`. The two typefaces are third-party fonts under the SIL Open Font License 1.1 (their licences are in
`fonts/`). This product was made with AI tools: the code was produced with AI assistance, everything it draws in your
game is drawn by that AI-written code from your own battler images, the nemesis names, epithets, rank titles and lines
were written with AI tools, and the store images and the cover were made with AI tools too.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
