# Topple — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Topple  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-topple  
**Docs published:** 2026-12-19


---

# Topple: Weakness Knockdowns and the Party Rush

**Hit an enemy where it is weak and it is knocked down, and you act again. Knock the whole troop down and the party
piles in, for RPG Maker MZ.** v1.0.0.

Your database already says what each enemy is weak to. Topple turns that into a battle rhythm: a weakness hit
topples the target, the attacker gets one more action straight away, and a bonus action that finds another weakness
earns another. When the last enemy standing goes down, the party walks in around the troop and the player picks
**Rush** (everyone piles in, one big hit on every enemy, then a finish plate of the actor whose hit knocked the last
enemy down) or **Hold** (take
the bonus action instead). No notetags are needed for any of it.

Every picture is drawn from your own art at run time: each battler falls flat, lands on its side or splats according to
its own visible shape (found from the image's alpha), the dizzy ring is made of small silhouettes cut from that battler's own outline,
the burst and the plate are drawn in the actor's own colour, and the finish plate is the actor's face re-drawn as a
halftone poster.

## What is in the box

| | |
| --- | --- |
| `js/plugins/ToppleCore.js` | The pose maths, the seeded random numbers, the colour reading and the poster. Knows nothing about RPG Maker. |
| `js/plugins/Topple.js` | The only file that touches the engine: the rule, the bonus action, Rush or Hold, and everything drawn on screen. Parameters and plugin commands. |
| `Demo/img/enemies/` | Seven painted enemy battlers to try it on: `CSAF_Armor`, `CSAF_Golem`, `CSAF_Ogre`, `CSAF_Ooze`, `CSAF_Scarab`, `CSAF_Wraith`, `CSAF_Wyvern`. One painted image serves both battle views; see Install for where a side-view project looks for it. |
| `Demo/img/sv_actors/` | Four side-view party sheets: `CSAF_Knight`, `CSAF_Mage`, `CSAF_Cleric`, `CSAF_Ranger`. |
| `Demo/img/faces/CSAF_Faces.png` | A face sheet of eight painted portraits (indices 0-7) for the finish plate. |
| `Demo/img/battlebacks1/CSAF_RuinedHall.png` | A painted battleback to stand them on. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo art is yours to use in your own games, commercial ones included, under `LICENSE.txt`. It is painted art in
one style for the enemies and small side-view sprites for the party, which is how most MZ projects mix them; Topple
reads whatever art you give it, so the gallery's portraits and battlers are examples, not a required look.

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder.
2. Turn both on in the Plugin Manager. Any order works: `Topple.js` finds `ToppleCore.js` the first time it is
   needed. The recommended order is ToppleCore, then Topple, below any plugin that changes the battle scene's windows.
3. Give your enemies weaknesses the way you always would: an **Element Rate** trait above 100% (for example Fire 200%).

If `ToppleCore.js` is missing, the first battle stops as it opens, with the message
**Topple: ToppleCore.js is missing. Put it in js/plugins and turn it on.**

To try the demo art, copy the `Demo/img` folders into your project's `img` folder. **MZ reads enemy battlers from a
different folder in each battle view:** `img/enemies/` in front view, `img/sv_enemies/` in side view (the Database
picker lists that folder). In a side-view project, copy the seven `CSAF_` files from `Demo/img/enemies/` into
`img/sv_enemies/` as well; the gallery's side-view shots use exactly those files there. Then give an enemy one of the
battlers (for example `CSAF_Ogre` with Fire 200%) and an actor a side-view sheet and a face from the demo files. The gallery's
party is four actors, each with the face sheet `CSAF_Faces`: Aldric (`CSAF_Knight`, face index 0), Sera (`CSAF_Mage`,
face index 1), Ilse (`CSAF_Cleric`, face index 3, with `<Topple Color: #f2c84b>`) and Wren (`CSAF_Ranger`, face index
4). No database ships: the actors, skills and troops are yours.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## How it plays

- **The rule.** A damaging hit is a weakness hit when MZ's own element rate for it is above the **Weakness Threshold**
  (default 1.00, so any rate over 100%), or when it is a critical hit (**Critical Hits Topple**, on by default).
- **Toppled.** The target falls and cannot act until it gets up (it counts as unable to move, so the engine's own
  turn order, input and action-making all skip it). It cannot be toppled again until it stands, so one battler gives
  at most one bonus per fall.
- **Getting up.** With **Standing Up Costs A Turn** on (the default) a toppled battler spends its next turn getting
  up; off, it gets up at the end of the current turn. In Time Progress battles its gauge is emptied when it falls.
- **The bonus action.** The attacker acts again at once, and an **AGAIN!** burst in its colour says so. A player actor
  picks the bonus from the normal command window; an enemy chooses from its action list the usual way. A bonus that
  topples someone else earns another: a chain lasts as long as there are weaknesses to find.
- **Enemies play by the same rule** (parameter **Enemies Topple The Party**, on by default): an actor hit on a weakness
  is knocked down and the enemy acts again. In side view the actor's own sprite falls.
- **Rush or Hold.** When an actor's hit knocks down the last standing enemy (and **Party Rush** is on), the party
  walks in around the troop (side view) or a banner of their posters rises over the status window (front view; it
  slides away again after the choice), and two plates appear: **RUSH** and
  **HOLD**. Left/right (or up/down) switch, OK picks, Cancel means Hold. With touch or a mouse, a tap selects a plate
  and a tap on the selected plate picks it.
  - **Rush**: every standing actor adds the **Rush Formula** (default `a.atk * 3 - b.def`, with **Rush Variance %**)
    to every enemy. A brawl cloud covers the troop with the party's own silhouettes popping out of it, then the
    finish plate slides in: the face of the actor whose hit knocked down the last enemy, as a poster in their colour,
    their name and **FINISH**.
  - **Hold**: that same actor (the one who knocked down the last enemy, not the party leader) takes the bonus action
    instead.
- **After a Rush that does not finish them.** The Rush takes the place of the bonus action and the turn goes on. The
  survivors stay down and stand up by the usual rule, and a battler that is down cannot be toppled again, so Rush is
  offered again only after they have stood up and been knocked down again.
- **Area attacks.** One action earns one bonus action, however many targets it topples.
- **Immune enemies.** A living `<Topple Immune>` enemy never goes down, so there is no Rush while it is standing.
- **Troop events.** `$gameTroop.members()[0].isToppled()` (or any battler's `isToppled()`) is true while it is down,
  for a Script condition.
- **Sound.** Topple plays your database's own System sounds: OK for the AGAIN! burst and for Rush, Cursor and Cancel on
  the Rush/Hold plates, and Enemy Damage through the brawl cloud. Change them in the database's System sound effects.
- Works in **Turn Based** and **Time Progress** battles (Active and Wait), front view and side view.

## Notetags

| Notetag | Where | Does |
| --- | --- | --- |
| `<Topple Immune>` | Enemy | Never toppled (bosses). It still takes the weakness damage. |
| `<Topple Immune>` | Actor | Never toppled. |
| `<Topple Color: #3fa9f5>` | Actor | The colour of this actor's burst, Rush plate and finish plate (`<Topple Colour: #3fa9f5>` works too). Without it the colour is read from the actor's side-view sheet, then the face, then the **Fallback Actor Colour** parameter. |

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Weakness Threshold | 1.00 | A hit topples when the element rate is above this. |
| Critical Hits Topple | ON | A critical hit topples too, whatever the element. |
| Enemies Topple The Party | ON | Enemies use the same rule on the party. |
| Standing Up Costs A Turn | ON | Off: a toppled battler gets up at the end of the current turn. |
| Party Rush | ON | Offer Rush or Hold when every enemy is down. Off: the bonus action only. |
| Rush Formula | `a.atk * 3 - b.def` | Damage each actor adds to each enemy. `a` actor, `b` enemy, `v` variables, as in a skill formula. |
| Rush Variance % | 10 | Spread on the Rush total, like a skill's variance. |
| Fall Angle (degrees) | 80 | How far a tall or square battler turns as it falls (tall art falls flat, square art lands on its side). Flat battlers splat instead, and a battler boxed in with no room to lie down crumples. |
| Bonus Word / Down Word / Rush Word / Hold Word / Finish Word | AGAIN! / DOWN / RUSH / HOLD / FINISH | Every word Topple draws. |
| Fallback Actor Colour | #e8452c | For an actor with no tag and no clear colour in their art. |
| Enemy Burst Colour | #d0143c | The burst when an enemy earns a bonus. A crimson, so it never looks like any of the demo actors' own colours. |
| Poster Font | `Impact, Haettenschweiler, "Arial Narrow Bold", "Franklin Gothic Heavy", sans-serif` | A CSS font stack for every word Topple draws. No font ships: Impact is on Windows and macOS; on Android, iOS and Linux the stack falls through to the device's own sans-serif, so the words keep their size and outline but change face. To fix one face everywhere, put a font in your project and name it first here. |

## Plugin commands

| Command | Does |
| --- | --- |
| Topple: Rule Off | Turn the rule off, for a scripted battle or a boss gauntlet. Saved with the game. |
| Topple: Rule On | Turn it back on (it is on by default). Saved with the game. |

## How each battler falls

Topple reads each battler's image once, the first time it is shown, and finds its visible bounds from the alpha. Every
fall is one of these four, never a half tip:

- **Falls flat.** A tall battler (a knight, a wraith) with room to lie down turns over its own foot, up to the **Fall
  Angle** and never less than 55 degrees.
- **Lands on its side.** A square battler (an ogre, a golem, a wyvern, a beetle) turns over by the full **Fall Angle**
  and lies on its side, drawn a little shallower (at most 85% of its standing height deep) so it lies no taller than it
  stood. When the room on its fall side is short it slides back as it goes over, just far enough to land inside the room
  it has.
- **Splats.** A flat battler (an ooze, a slime) has no side to fall onto, so it is pressed to 44% of its height and
  spread wider.
- **Crumples.** Only a battler that cannot lie down even with a slide (boxed in by the screen edge and a battler in
  front of it) collapses where it stands: its feet stay planted while it sinks to about 55-62% of its height and its upper
  body slumps toward the fall side.

Room is measured when it falls: to the screen edge (in side view, to where the party stands) and to the nearest other
living enemy beside it. A battler standing in front of it leaves no room either way. It falls away from the party in
side view and toward the nearer screen edge in front view, and turns the other way when that side has more room. It
bounces once and settles, a few puffs of dust kick up where it lands, and a dizzy ring of small silhouettes cut from its
own outline turns above it with a **DOWN** tag beside it until it stands. While Rush/Hold is on screen the tag and the
ring stay, drawn below the two plates; only the Rush's brawl cloud covers them.

## Performance and saves

- Each battler image is read once per session, at the first battle that shows it, as that battle opens; the finish
  plate posters are made at battle start, one per frame. Nothing reads pixels during the turns after that: the test
  suite counts every pixel read, and 240 frames of ordinary battle read none.
- The per-frame drawing reuses its sprites and objects; nothing is created per frame.
- The knockdown record is never written into a save file. The Rule On/Off switch is.
- Topple's own randomness (the Rush variance, the cloud's shape) comes from a generator seeded by the turn number, the
  actor and the number of enemies, so the same Rush in the same situation comes out the same. MZ's own hit, critical,
  damage variance and enemy AI are not Topple's and are not seeded by it.

## Compatibility

Topple extends MZ's battle flow: every engine method it touches is saved, and the engine's own code still runs
whenever Topple has nothing to add. Six of them skip the engine's code at a named moment and run it unchanged the rest
of the time:

- `BattleManager.updatePhase` and `BattleManager.updateTpbInput`: while Rush or Hold, or the Rush itself, is on screen.
- `BattleManager.selectNextCommand` and `BattleManager.selectPreviousCommand`: during a bonus input (a bonus cannot be
  cancelled back into another actor's input).
- `Sprite_Actor.prototype.updateTargetPosition`: while the party has walked in around the troop.
- `Sprite_Actor.prototype.refreshMotion`: while an actor is toppled (it plays its damage pose until it stands), which
  can last across turns.

The rest always run the engine's code and then add to it: `Game_Battler` `onBattleStart`, `onBattleEnd` and
`onTurnEnd`, `Game_Action.apply`, `BattleManager.initMembers` and `endAction`, `Sprite_Enemy` and `Sprite_Actor`
`update`, `Spriteset_Battle.createLowerLayer`, `Scene_Battle` `createDisplayObjects` and `update`, and
`Game_BattlerBase.restriction` (which reports 4, cannot move, while a battler is toppled). New names it adds:
`Game_Battler.prototype.isToppled` and `toppleRec`, and `BattleManager` methods that all start with `csaf`. It is written for MZ's own turn order. Plugins that replace the turn system itself
(press-turn, CTB, STB) decide who acts next in their own way, so the bonus action may not apply under them; that
combination is untested. Not tested with VisuStella Battle Core or any other battle core.

## Credits and licence

Written by AI (code and drawing logic) and published by Core Systems Asset Factory. The demo battlers, party sheets,
faces and battleback were generated with AI image tools. See `LICENSE.txt`.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
