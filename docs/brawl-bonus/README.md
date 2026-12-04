# Brawl Bonus: a smash-it bonus stage from your own picture, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Brawl Bonus: a smash-it bonus stage from your own picture, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-04


---

# Brawl Bonus for RPG Maker MZ

The belt brawler's bonus stage inside your game. Your party has a few seconds to smash one of your own pictures to pieces,
and the picture breaks the way its material would: wood into splinters, stone into chunks, ceramic into sherds. You play
the leader; a partner works the target from its other side. Part 3 of the Brawl volume.

Copyright (c) 2026 Core Systems Asset Factory. Terms of use: LICENSE.txt.

## What you get

- **Your picture is the target.** Any image in `img/pictures` (a wagon, a statue, a crate stack, a car) stands on the
  street over your own battleback pair. Leave it blank and the plugin draws a merchant cart for you. The picture is
  measured once when the stage is built, so the fight reaches exactly its opaque outline.
- **It cracks in stages.** At 25, 50 and 75% the cracks grow across the picture from where it was struck and stay inside
  its own outline, and a chunk of the picture breaks off and falls at each crack. Chips cut from the picture fly off on
  every hit.
- **It breaks by material.** At 100% the whole picture is cut into fragments from its own pixels, and every fragment
  flies, bounces and comes to rest on the street. Wood breaks into long splinters along the grain, stone into angular
  chunks, ceramic into curved sherds, crystal into facets and ice into wide slabs, with plain chunks for anything else.
  Material Auto reads the picture's own colours once (brown is wood, grey is stone, pale is ceramic, cool blue is ice or
  crystal) and says in the console what it chose and why; choose a material in the command to decide it yourself.
- **Your party, Brawl Street's moves.** The party is your battle members (up to four, three on the street at once),
  drawn from their side-view battler sheets (`img/sv_actors`) with MZ's own battle motions. A three-hit chain, a heavy
  strike, a jump kick and specials from your actors' own skills. A chain's third hit, a heavy strike or a jump kick
  cracks the target twice as deep as a plain hit; a special three times as deep. Two members strike the target at once,
  one from each side: the shared core puts at most two members on one foe, so a third member on the street stands by
  behind the leader. Nothing hits back: the clock is the opponent.
- **A clock of 10 to 60 seconds** (20 by default). Break it before the clock runs out and the stage is SMASHED!, with the
  seconds left and the hits landed; the party lines up while the wreck settles. Run out of time and it is TIME!, with
  how much of the target was broken, and the cracked picture stays standing.
- **Three toughness settings, measured.** The target's defence is set to your party's own mean attack and its toughness
  from the clock, so a hit deals about its move's power whatever the party's level. Over 20 stages per setting (MZ's stock party of four at level 1, a
  20 second clock): on Normal a player who only mashes the strike button smashed it every time using 70% of the clock
  (7 seconds left), and a player who chains and spends specials used 65% (7 seconds left). On Easy both used 50% of the
  clock (10 seconds left). On Hard the masher smashed it every time using 85% (3 seconds left), the skilled player in
  95% of the stages using 80% (4 seconds left). A leader who stands still never smashes it: the partners alone broke 43%
  of it on Easy, 32% on Normal and 27% on Hard. Specials gain little over a steady chain, about 5% of the clock.
- **A designed face.** Party life bars and special meters, the target's own bar with three notches at its crack stages,
  a combo counter, hit sparks, a block-lettered clock that turns red in the last five seconds, and the stage's lettering
  (BONUS STAGE, SMASH IT!, SMASHED!, TIME!, set above your picture on a dark band) are drawn by the plugin. No MZ window, no font file and no image file is
  used.

## Install

1. Copy `js/plugins/BrawlCore.js`, `js/plugins/BrawlDraw.js`, `js/plugins/SmithereensCore.js`,
   `js/plugins/SmithereensCut.js` and `js/plugins/BrawlBonus.js` into your project's `js/plugins` folder.
2. In the Plugin Manager, add all five and turn them ON. Any order works.
3. Set the parameters you want (all optional, see Results).

Brawl Street and Brawl Ring (parts 1 and 2 of the volume) ship the same `BrawlCore.js` and `BrawlDraw.js`, byte for byte,
and our Smithereens plugin ships the same `SmithereensCore.js` and `SmithereensCut.js`, byte for byte. With any of them
installed, keep one copy of each shared file.

## Start a bonus stage

From an event: **Plugin Command > BrawlBonus > Start Bonus**, then choose:

| Option | What it does |
| --- | --- |
| Picture to smash | One of your pictures. Blank = the merchant cart the plugin draws |
| Material | Auto (from the picture's colours), Wood, Stone, Ceramic, Crystal, Ice or Plain chunks |
| Name on the HUD | Blank = the picture's file name (CART for the drawn cart) |
| Battleback (floor) | Blank = the current map's battleback |
| Battleback (walls) | Blank = the current map's battleback |
| Toughness | Easy, Normal or Hard |
| Clock (seconds) | 10 to 60, default 20 |
| Demo | The leader plays itself: an attract screen or a showcase |

Or a script call:

```js
BrawlBonus.start({ picture: 'Wagon', material: 'auto', battleback1: 'Grassland', battleback2: 'Grassland', strength: 'normal', seconds: 20 })
```

## Controls

| Input | Action |
| --- | --- |
| Arrows | Walk. Up and Down move along the street's depth |
| OK (Z, Enter / gamepad A) | Strike. Press it in rhythm for the three-hit chain |
| Shift (gamepad X) | Heavy strike |
| Cancel (X, Esc / gamepad B) | Jump. Strike in the air for a jump kick |
| Page Up / Page Down (Q, W / LB, RB) | A special from the leader's own skills, when the green meter has a full segment |
| Tab (gamepad Y) | Pass control to the next party member on the street |

A touch or a mouse click strikes. When the leader stands beside the target, a little in front of it or behind it, and
the player is not walking up or down, the leader is eased onto the target's line so the strikes land. Version 1.0 is one
player, played with a keyboard or a gamepad.

## Results

Written before the event continues:

| Parameter | Receives |
| --- | --- |
| Outcome -> variable | 1 = smashed in time, 2 = time ran out |
| Smashed -> switch | ON when it was smashed |
| Damage % -> variable | How much of the target was broken, 0 to 100 (100 when smashed) |
| Seconds left -> variable | The clock's seconds left when it was smashed (0 when time ran out) |
| Common event afterwards | Reserved when the stage closes |
| Toughness scale | Multiplies the target's toughness (default 1.00). Raise it for a longer stage |

A stage started as a Demo writes no variable, switch or common event. Script call: `BrawlBonus.lastResult()`. The save
keeps how many stages were played and smashed and the most seconds ever left on the clock.

## Compatibility

- RPG Maker MZ. Brawl Bonus adds its own scene and one plugin command; it does not change the battle system, the map or
  any menu.
- Your party needs side-view battler images (`img/sv_actors`), the ones MZ's side-view battles use. A member with none
  fights as a plain drawn figure.
- Any picture works. A picture that cannot be loaded, or one with under 8 pixels of opaque art, is replaced by the drawn
  cart and the console says why; the stage still runs.
- Any battleback pair works.

## Versions

- **1.0.1**: the line under SMASHED! reads `10 SECONDS LEFT. 30 HITS` (its dash read as a minus).
- **1.0.0**: first release.

## Questions

Store page: https://csaf.itch.io


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
