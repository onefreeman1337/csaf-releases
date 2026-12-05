# Brawl — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Brawl  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-brawl  
**Docs published:** 2026-12-05


---

# Brawl v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

A side-scrolling beat 'em up inside your game, in three scenes and 7 plugin files. Your own party fights your own troops
on a street drawn from your own battlebacks: walk right through the waves, hold a ring until the bell, then smash one of
your own pictures to pieces in a bonus stage. You play the leader; the rest of the party fights beside you. No new art
and no map to lay out.

| Part | What it does in your game | Files |
| --- | --- | --- |
| **Street** | **The side-scrolling brawl.** Your party walks right along a street of your battlebacks, screen by screen, and each screen holds a wave from one of the troops you name. A three-hit chain, a heavy strike, a jump kick, grabs and throws, and up to three specials per member made from the skills it knows. Ships a side-on street to start with, `CSAF_BrawlSideTown`. | `BrawlStreet.js` |
| **Ring** | **A survival round.** Your party holds a ring drawn over your battlebacks while your troops come in through the ropes from both sides, one after another, until the clock runs out. A crowd fills the stands and rises on every knockdown. | `BrawlRing.js` |
| **Bonus** | **The bonus stage.** 20 seconds on the clock by default (you set 10 to 60) to smash one of your own pictures (a wagon, a statue, a crate stack), and it breaks the way its material would: wood into splinters, stone into chunks, ceramic into curved shards, crystal into facets, ice into wide slabs. Leave the picture blank and the plugin draws a merchant cart. | `BrawlBonus.js` + `SmithereensCore.js` + `SmithereensCut.js` |

All three run on the same two files, `BrawlCore.js` (the rules) and `BrawlDraw.js` (the look), shipped here once. Each
part works on its own: turn on the shared two plus the part's own file or files.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder. For the side-on
   street, also copy `img/battlebacks1/CSAF_BrawlSideTown.png` and `img/battlebacks2/CSAF_BrawlSideTown.png` into the same
   folders of your project.
2. Open the Plugin Manager, add an entry for each file and turn it ON. Any order works; we list them in this order:
   BrawlCore, BrawlDraw, BrawlStreet, BrawlRing, SmithereensCore, SmithereensCut, BrawlBonus.
3. Start a scene from an event: **Plugin Command > BrawlStreet > Start Street**, **BrawlRing > Start Ring** or
   **BrawlBonus > Start Bonus**. Each command's options (troops, battlebacks, strength, clock, demo) are in its guide.

Every part's full guide (parameters, plugin commands, script calls, controls, results, limits) is in the `Guides/`
folder: `Guides/Street.md`, `Guides/Ring.md`, `Guides/Bonus.md`. They are the parts' own guides, unchanged; when a guide
mentions its own download, the same files are in this one. This Readme and `LICENSE.txt` cover the whole volume.

## Using the three together

Measured in the engine with all 7 files ON, every parameter at its default, in a blank MZ project with MZ's own
database (the stock party of four and the stock troops), each scene started from an event by its own plugin command:

- **Three scenes, one install.** A Street demo on troops 1 and 2 ran to STAGE CLEAR!, a 30-second Ring demo on troops 1
  and 2 ran to the bell, and a Bonus demo on the drawn cart ran to its result; pressing OK on each result screen returned to the map.
- **The side-on street that ships here** (`CSAF_BrawlSideTown`, both layers) loaded and a Street demo ran on it to its
  result.
- **One copy of the shared files serves all three.** `BrawlCore.js` and `BrawlDraw.js` are byte for byte the files each
  part ships on its own; the three scenes ran on the one copy.
- **Plugin order does not change it:** in the order above, in reverse order and in a shuffled order, each of the three
  scenes started and fought.
- **Turn a part off and the others still work.** With Street, Ring or Bonus (with its two Smithereens files) turned off,
  the other two scenes started and fought, and nothing of the turned-off part was loaded.
- **The save file:** each part saves one small record (`_csafBrawlStreet`, `_csafBrawlRing`, `_csafBrawlBonus`). A save
  made after all three scenes kept all three records through a save round trip, and with every file removed it loads
  and the map runs.
- **No engine method is replaced or extended.** The seven files add their own scenes and one plugin command per part;
  a scan of the shipped files found no assignment to any of MZ's own classes.
- **Frame cost:** measured in MZ on Street's heaviest case (a party of four against a full wave of four on Hard, the
  toughest strength setting, played by the demo) with all seven files ON: 18.047 draw calls a frame on average over 300
  counted frames, against a budget of 60 (a draw call is one batch of drawing sent to the graphics card); none of MZ's
  own windows drawn, and no growth in display objects across those frames.

## Compatibility

- RPG Maker MZ. Each part adds its own scene and one plugin command; none changes the battle system, the map or any
  menu. Tested with only these plugins loaded, on MZ's own runtime.
- Your party needs side-view battler images (`img/sv_actors`), the ones MZ's side-view battles use. A member with none
  fights as a plain drawn figure.
- `SmithereensCore.js` and `SmithereensCut.js` are the same files our Smithereens plugin ships. If you own Smithereens,
  keep one copy of each.
- One backdrop IS included: the side-on town street in the Street pictures and the GIF, `CSAF_BrawlSideTown` (both
  battleback layers). Those are the only image files included. The fighters, the enemies and every other backdrop in the
  store images (the docks, the castle hall, the bonus street) are the studio's own demo art and are **not included**; in
  your game every fighter is drawn from **your** battler images and every other street from **your** battlebacks.

## Versions

The volume is v1.0. It holds the parts at these versions: Street 1.0.1, Ring 1.0.1, Bonus 1.0.1.

- **Volume 1.0**: first release.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). If you own the Library,
you already have Brawl's three plugins.

## Licence

See `LICENSE.txt`. This product was made with AI tools: the code was produced with AI assistance, everything it draws in
your game is drawn by that AI-written code or from your own battlers, pictures and battlebacks, the scenes' short
on-screen labels (STAGE CLEAR!, SMASHED! and the like) were written with AI tools, and the side-on street, the store
images and the cover were made with AI tools too.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
