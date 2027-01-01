# Quickfire - A Gauntlet of Five-Second Microgames Struck From Your Own Art for RPG Maker MZ: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Quickfire - A Gauntlet of Five-Second Microgames Struck From Your Own Art for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-quickfire  
**Docs published:** 2027-01-01


---

# Quickfire: a Microgame Gauntlet for RPG Maker MZ

Version 1.0.0 · Core Systems Asset Factory

One plugin command starts a gauntlet of five-second microgames. A one-word order is stamped on the screen
(CATCH! DODGE! SWAT! FEED!), a fuse burns across the top of the stage, and the player has a few seconds to do
it. Then the next one, at once. Every fifth stage the clock speeds up, every tenth stage is a boss. Miss and
you lose a life; the lives are round cut-outs of your hero's own face graphic.

There are **40 microgames** (36 regular, 4 bosses), and **every one is staged from your own database at run
time**:

- the hero is your party leader's walking sprite (or the actor you choose)
- villagers and crowds are the walking sprites of your actors and of the events on the current map
- foes are your enemies' battler images
- prizes, food and missiles are your item, weapon and armor icons
- portraits are your actors' face graphics, and the name games use your actors' names

Each piece of art is cut out as a sticker with an outline and staged on a bold, flat backdrop the plugin
draws, inside a host frame in one of four looks: **arcade cabinet**, **TV game show**, **notebook page** or
**neon sign**. The stage backdrops, the accents and the stamped words take their colours from your own windowskin
and text colours, so the gauntlet carries your game's colours; each frame keeps its own look's palette. No image,
font or sound file ships with the plugin.

## Install

1. Copy `js/plugins/CSAF_Quickfire.js` into your project's `js/plugins/` folder.
2. In the Plugin Manager, add **CSAF_Quickfire** and turn it ON. It can go anywhere in the list.
3. Make an event with the plugin command **Start Gauntlet** (plugin CSAF_Quickfire). Playtest and talk to it.

That is all. With MZ's stock database every one of the 40 microgames is available on day one.

## Controls

Keys, mouse and touch all work in every microgame.

- **Arrows** move the hero, the claw or the cursor. **OK** (Z, Enter or Space) acts or picks. Holding OK pours
  (POUR!).
- **Mouse or finger**: press and drag to move the hero, tap to act or pick, and tap a side of the screen where a
  game asks for a direction (SORT, GUARD, REPEAT, BLOCK, MORE?, BLOCK FIVE!). In BALANCE!, hold the left or right
  side of the stage to tip the plank that way.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Start Gauntlet** | The full run. Its arguments (Host look, Lives, Run length, Only these microgames, Seed, Attract mode) override the plugin parameters for this run only; blank arguments use the parameters. The event waits until the gauntlet ends. |
| **Play One** | One named microgame (Microgame id, Host look, Speed), for a festival booth or a dream scene. The **Result switch** is ON when the player won. |

Script calls do the same, with the same options (all optional):

```js
Quickfire.start({ look: "neon", lives: 3, length: 20, only: "catch,dodge" });
Quickfire.playOne("catch", { look: "notebook", speed: 1.5 });
Quickfire.ids();   // the 40 microgame ids, in the order of the table below
```

**Attract mode**: Start Gauntlet with Attract mode ON plays itself, like an arcade cabinet standing in a tavern.
Any button, click or tap ends it, at any moment. An attract run never writes a score and does not count as a run
played.

**Seed**: a number makes the run repeatable (0 included); blank gives a fresh run each time.

## Plugin parameters

| Parameter | Default | Meaning |
| --- | --- | --- |
| Host look | Arcade cabinet | Arcade cabinet, TV game show, Notebook page or Neon sign. |
| Title on the frame | QUICKFIRE | The title stamped on the frame between microgames (up to 18 characters; a long title is scaled to fit the look's marquee). |
| Lives | 4 | Misses allowed before the run ends (1 to 9). |
| Run length | 0 | Microgames to clear for a win. 0 = endless, until the lives run out. |
| Speed up every | 5 | Stages between speed-ups. |
| Speed step | 0.15 | How much faster each speed-up is (0.15 = 15 percent). |
| Top speed | 2.2 | The clock never runs faster than this. |
| Boss stage every | 10 | Every Nth stage is a boss microgame. 0 = no bosses. |
| Hero actor | 0 | The actor whose sprite and face the gauntlet uses. 0 = the party leader. |
| Leave out | (blank) | Microgame ids to leave out, separated by commas. |
| Score variable | 0 | Receives the run's score. 0 = none. |
| Stage variable | 0 | Receives the last stage reached. 0 = none. |
| Clear switch | 0 | ON when a run with a fixed length was cleared. 0 = none. |
| Result switch (Play One) | 0 | ON when the player won the single microgame. 0 = none. |
| Display font | (blank) | A CSS font list for the stamped words. Blank = each look's own stack (a heavy one; a handwritten one on the notebook page). |
| System sounds | ON | Plays your database's system sounds (cursor, OK, buzzer, damage) on hits, wins and misses. |

The best score, the best stage, the number of runs played and the runs cleared are kept in the save file. The
saved block carries a version number and keeps any field it does not know, so later versions read old saves.

## Scoring and speed

- A cleared microgame scores 100 points times the current speed, to the nearest point (115 at speed 1.15; a boss
  scores 500 times the speed). A miss scores nothing and costs a life.
- Stages 1 to 5 run at speed 1, stages 6 to 10 at 1.15, and so on up to the top speed. At a faster speed
  everything in a microgame moves faster and the fuse is shorter, but no microgame ever lasts less than 150
  frames (300 for a boss).
- Microgames are drawn from a shuffled deck: every available one appears once before any repeats, and the same
  one never comes twice in a row.

## The 40 microgames

A microgame whose art your database does not have is skipped, never shown broken. For example WHO? needs at
least three actor names and one face, and FIND THEM ALL! needs at least three character looks that are not in the
party (actors outside it, or events on the map) to fill its crowd. The last column says what each one is built from
(the hero, your party leader, appears wherever a game has a hero).

| # | id | order | goal | built from your |
| --- | --- | --- | --- | --- |
| 1 | `catch` | CATCH! | do it before the fuse burns out | item icons |
| 2 | `dodge` | DODGE! | last until the fuse burns out | enemy battlers |
| 3 | `swat` | SWAT! | do it before the fuse burns out | enemy battlers |
| 4 | `feed` | FEED! | do it before the fuse burns out | item icons, character sheets |
| 5 | `find` | FIND! | do it before the fuse burns out | character sheets |
| 6 | `sort` | SORT! | do it before the fuse burns out | weapon icons, item icons |
| 7 | `wake` | WAKE UP! | do it before the fuse burns out | character sheets |
| 8 | `stop` | STOP! | do it before the fuse burns out | item icons |
| 9 | `who` | WHO? | do it before the fuse burns out | actor names, faces |
| 10 | `jump` | JUMP! | last until the fuse burns out | enemy battlers |
| 11 | `hide` | HIDE! | be in the right place at the right moment | enemy battlers |
| 12 | `count` | COUNT! | do it before the fuse burns out | item icons |
| 13 | `aim` | AIM! | do it before the fuse burns out | enemy battlers |
| 14 | `smash` | SMASH! | do it before the fuse burns out | item icons |
| 15 | `pop` | POP! | do it before the fuse burns out | item icons |
| 16 | `guard` | GUARD! | do it before the fuse burns out | enemy battlers |
| 17 | `cross` | CROSS! | do it before the fuse burns out | enemy battlers |
| 18 | `balance` | BALANCE! | last until the fuse burns out | item icons |
| 19 | `shoot` | SHOOT! | do it before the fuse burns out | enemy battlers |
| 20 | `repeat` | REPEAT! | do it before the fuse burns out | (nothing: always available) |
| 21 | `pour` | POUR! | do it before the fuse burns out | (nothing: always available) |
| 22 | `toss` | TOSS! | do it before the fuse burns out | item icons |
| 23 | `odd` | ODD ONE! | do it before the fuse burns out | item icons |
| 24 | `chase` | CHASE! | do it before the fuse burns out | character sheets |
| 25 | `collect` | COLLECT! | do it before the fuse burns out | item icons |
| 26 | `block` | BLOCK! | last until the fuse burns out | weapon icons (the shield is drawn by the plugin) |
| 27 | `whack` | WHACK! | do it before the fuse burns out | enemy battlers |
| 28 | `turn` | TURN! | do it before the fuse burns out | faces |
| 29 | `piece` | PIECE! | do it before the fuse burns out | faces |
| 30 | `light` | LIGHT! | do it before the fuse burns out | (nothing: always available) |
| 31 | `stack` | STACK! | do it before the fuse burns out | (nothing: always available) |
| 32 | `freeze` | FREEZE! | last until the fuse burns out (standing still is the order) | enemy battlers |
| 33 | `grab` | GRAB! | do it before the fuse burns out | item icons |
| 34 | `fish` | FISH! | do it before the fuse burns out | item icons |
| 35 | `more` | MORE? | do it before the fuse burns out | enemy battlers |
| 36 | `keepup` | KEEP UP! | last until the fuse burns out | item icons |
| 37 | `boss-weakspot` | HIT THE MARK! | BOSS: do it before the fuse burns out | enemy battlers |
| 38 | `boss-duel` | BLOCK FIVE! | BOSS: do it before the fuse burns out | enemy battlers |
| 39 | `boss-stampede` | SURVIVE! | BOSS: last until the fuse burns out | enemy battlers |
| 40 | `boss-rollcall` | FIND THEM ALL! | BOSS: do it before the fuse burns out | party, character sheets (a crowd of other looks) |

Use the ids in **Leave out**, in **Only these microgames** and in **Play One**.

## Compatibility

Quickfire adds one scene (`Scene_Quickfire`) and two plugin commands. It replaces no engine method and patches
none, so it does not matter where it sits in the plugin list. It reads your database and your images; it never
writes to them. It is written for RPG Maker MZ.

## Tested

Every one of the 40 microgames was played to the end inside the real MZ engine at speed 1 and at the top speed
2.2, on three different seeds, by the plugin's own autopilot (the same one attract mode uses), and every one was
won. Every microgame was also run on the same three seeds with no input at all, and all of them but FREEZE! were
lost every time, so no order can be passed by doing nothing (FREEZE! is the one microgame where standing still is
the order).

## Licence and credit

See `LICENSE.txt`. Use it in unlimited commercial and free games; do not resell or redistribute the plugin file
itself. Credit is appreciated, never required: "Core Systems Asset Factory".

An AI agent (Claude, by Anthropic) wrote all of the code, including the short order words the player reads.

Plugin and microgame design: Core Systems Asset Factory.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
