# Tension — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tension  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-09


---

# Tension v1.0 for RPG Maker MZ

By Core Systems Asset Factory (https://csaf.itch.io).

A Deltarune-style party battle for your game, in three parts and 6 plugin files. Your party stands on the left of the
battle in their own side-view battlers, each member in a colour read from their own sprite, choosing from a strip of drawn
plates. One Tension gauge fills when members defend, land hits and press PERFECT (and, with Barrage installed, sold
separately and not in this download, when the player's heart grazes bullets in Barrage's dodge phase), and your skills
spend it. When the party
attacks, every attacker gets a lane in their colour and all the bars slide at once. Every action still runs through MZ's
own battle rules. No new art to add.

| Part | What it does in your game | Files |
| --- | --- | --- |
| **Stage** | **The battle screen.** The party moves to the left facing right, the troop to the right half facing left. Each member gets a colour read from their own battler sheet (or set by a note tag), a panel with a head cut from that sheet, and, while choosing, a strip of five plates in that colour: FIGHT, MAGIC (every skill type in one list), ITEM, FLEE, DEFEND. Cancel steps back to change an earlier member's pick. Every list, target, log line and battle message types into one drawn text box, with a flavour line per turn. No MZ window is drawn. | `TensionStageCore.js` + `TensionStage.js` |
| **Graze** | **The Tension gauge.** One party gauge, a tall drawn meter at the left of the battle. It fills when a member defends (16) and when a member's attack lands (4 a hit), and, with Barrage installed, when the player's heart grazes an enemy's bullets in Barrage's dodge phase. Every skill's TP cost is paid from it, and a skill list shows a band over what the selected skill would spend, or red stripes over what is missing. | `TensionGrazeCore.js` + `TensionGraze.js` |
| **Lanes** | **The FIGHT.** When the party attacks, a box opens with one lane per attacking member, in that member's colour, with their head at its left. White bars slide toward a target box in every lane at once; press OK as each crosses its mark. PERFECT deals 150% damage, an early press less (down to 40%) and a slightly late one a little less; a bar left past its mark misses. Then the turn plays in MZ's own order through MZ's own damage formula. | `TensionLanesCore.js` + `TensionLanes.js` |

Each part works on its own on MZ's own battle screen. Together, Graze's gauge stands beside Stage's party, Lanes' box fills
Stage's text box with each lane in that member's Stage colour, and every PERFECT press adds 3 to the gauge.

## Install

1. Copy every file in this download's `js/plugins/` folder into your project's `js/plugins/` folder.
2. Open the Plugin Manager, add an entry for each file and turn it ON. Any order works; we list them in this order:
   TensionStageCore, TensionStage, TensionGrazeCore, TensionGraze, TensionLanesCore, TensionLanes.
3. Start a battle.

There are no images, fonts or sounds to copy. Everything is drawn in code at run time, and the two press sounds are MZ's own
`Attack1` and `Chime2` from your project's `audio/se` folder.

Every part's full guide (parameters, note tags, plugin commands, the gauge rules, the grades, compatibility) is in the
`Guides/` folder: `Guides/Stage.md`, `Guides/Graze.md`, `Guides/Lanes.md`. They are the parts' own guides, unchanged; when
a guide says Stage, Graze or Lanes is coming next, is sold separately or is not in its download, those files are already in
this download. The one plugin the guides name that is NOT in this download is Barrage, sold separately. This Readme and
`LICENSE.txt` cover the whole volume.

## Using the three together

Measured in the engine with all 6 files ON, every parameter at its default, in a blank MZ project with MZ's own database
(the stock party of four and the stock troop of two goblins):

- **One battle, all three parts.** The battle opened on Stage's screen with no MZ window drawn and Graze's gauge built
  at 0. In a turn where the first member chose DEFEND and the other three chose FIGHT, Lanes' box opened inside Stage's
  text box with three lanes, each in that member's Stage colour. Pressing OK as each bar arrived made every bar PERFECT,
  and the gauge then read exactly 16 for the defend, plus 3 for each PERFECT, plus 4 for each landed hit. The next turn,
  with all four attacking, won the battle.
- **Plugin order does not change it:** in the order above, in reverse order and in a shuffled order, the same battle
  played out the same way.
- **Turn a part off and the others still work.** With Stage off, Graze's gauge and Lanes' box ran on MZ's own battle
  screen. With Graze off, Lanes' box still filled Stage's text box. With Lanes off, every attack was MZ's own and the gauge
  still filled from the defend and the landed hits. With only the three main files and none of the `Core` files, each part
  wrote one warning to the console naming its missing file, and the battle was MZ's own.
- **With Barrage** (another CSAF battle plugin, sold separately and in the MZ Plugin Library, not in this download)
  installed beside all six, an enemy turn opened Barrage's arena, and Graze built its graze ring and sparks into that
  arena for the attack. Graze's guide covers the graze rules, and `TensionGraze.lastPhase()` reports the last attack's grazes.
- **The save file:** Tension keeps one value in the save, Graze's gauge (`$gameParty._csafTension`); Stage and Lanes add
  nothing. A save made with all six kept the gauge through a save round trip, and with every file removed it loads and the
  map runs.
- **Engine methods:** the six files extend 41 MZ methods, each by keeping the original; outside a Stage battle every one
  calls it. Inside a battle Stage runs, 12 of Stage's do the stage's own thing without calling the original (side view on,
  where the battlers stand and move, how enemies load, which animations mirror, the party menu, the damage numbers), so another
  plugin's change to those does not run in that battle. Five of the 41 are extended by more than one part (`BattleManager.setup`, `BattleManager.isBusy`,
  `Scene_Battle.prototype.createAllWindows`, `Scene_Battle.prototype.update` and `Scene_Battle.prototype.terminate`), and
  because each part keeps and calls the original, every part's addition runs, whatever the load order.
- **Frame cost:** measured in MZ with all six files ON and a FIGHT box open with 16 bars sliding and being struck (four
  members, four attacks each) inside Stage's screen beside Graze's gauge: 17 draw calls a frame on average over 200 counted
  frames, against a budget of 60 (a draw call is one batch of drawing sent to the graphics card); none of MZ's own windows
  drawn. The panels, gauge, lanes and bars are drawn once and then only move, scale and fade.

## Compatibility

- RPG Maker MZ, tested with MZ's stock database on the MZ 1.10.0 core scripts, in turn-based battles. Stage's and Lanes'
  guides say how those parts run in Time Progress battles.
- Stage replaces how the battle LOOKS, so do not run it with another battle screen plugin, such as VisuStella Battle Core
  and its battle UIs or action-sequence plugins, in the same battle. Graze pays skill costs from the gauge, so with a plugin
  that replaces skill costs (VisuStella Skills and States Core's cost system) turn Graze's *Skills pay from the gauge* OFF.
  Lanes waits on MZ's own turn flow. Each guide gives the details.
- Each part has an *Off switch* parameter: while that switch is ON, a battle that starts runs without that part.
- The party and the creatures in the store images are the studio's own demo art. None of it is **included**; in your
  game every colour and head is read from **your** side-view battlers. The dark grid field behind them is Stage's own
  `grid` battleback, drawn by the plugin (the default, `dim`, darkens your own battleback instead).

## Versions

The volume is v1.0. It holds the parts at these versions: Stage 1.0.2, Graze 1.0.0, Lanes 1.0.0.

- **Volume 1.0**: first release.

## Already own the MZ Plugin Library?

All three parts are also inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). If you own the Library,
you already have Tension's three parts.

## Licence

See `LICENSE.txt`. This product was made with AI tools: the code was produced with AI assistance, everything it draws in
your game is drawn by that AI-written code, and the store images and the cover were made with AI tools too. No sounds ship
with it: it plays the sound effects already in your project. Deltarune and Undertale are trademarks of their owner; this
product is not affiliated with them.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
