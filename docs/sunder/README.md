# Sunder — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sunder  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-12


---

# Sunder: Breakable Boss Parts

**Bosses that break apart, part by part, with the parts found in your own battler art, for RPG Maker MZ.** v1.0.0.

Aim at a boss's wing, its tail, its fist. Hit it enough and the part cracks, the cracks spread from where it joins the
body, and then it shears off in shards cut from its own pixels, leaving a ragged, darkened edge where it joined.
Breaking a part can seal the skills it
used, add a state, drop an item or run a common event. You draw nothing and define no hitboxes: when a battle starts,
Sunder reads each tagged enemy's battler image once and finds the parts that stick out of its body.

## What is in the box

| | |
| --- | --- |
| `js/plugins/SunderCore.js` | Finds the parts in an image and draws every crack, break, torn edge, shard and outline as pixel work. Knows nothing about RPG Maker. |
| `js/plugins/Sunder.js` | The only file that touches the engine: the part cursor, part HP, the break and its effects, notetags, parameters and plugin commands. |
| `Demo/img/enemies/` | Seven painted enemy battlers to try it on (Armor, Golem, Ogre, Ooze, Scarab, Wraith, Wyvern). |
| `Demo/img/battlebacks1/CSAF_RuinedHall.png` | A painted battleback to stand them on. |

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder.
2. Enable both in the Plugin Manager. The two can sit in either order relative to each other: `Sunder.js` finds
   `SunderCore.js` the first time it is needed. Keep both below any plugin that replaces the battle target windows.
3. Put `<Sunder>` in the note of every enemy that should break apart (or turn on the **Every enemy** parameter).

If `SunderCore.js` is missing, the first tagged battle stops with the message **Sunder needs SunderCore.js enabled**.

To try the demo art, copy the `Demo/img` folders into your project's `img` folder and give an enemy one of the
battlers, for example `CSAF_Wyvern` with `<Sunder>` in its note.

## How it plays

- The player chooses **Attack** (or any skill aimed at one enemy) and picks the enemy as usual. On a tagged enemy a
  second cursor then steps between its parts **on the art itself**: an outline traced around the part, and a label
  with the part's name, its HP and what breaking it seals, drops or inflicts (at most two of them; a common event
  is not named). Left/right (or up/down) step, OK aims, Cancel goes back to
  the enemy list. A tap or click on a part's own pixels selects it; tap it again to attack.
- The cursor opens on **Body**: an ordinary attack, no part. Body takes its place in the left-to-right order at the
  centre of the creature's body, so stepping left or right from it reaches the parts on that side. Its label reads
  "Body / A blow to the body itself"; both words are parameters.
- A hit on a part damages the enemy as usual **and** the part. A part at two thirds of its HP shows cracks spreading
  from where it joins the body; at one third they reach further; at zero it breaks.
- A break plays over about a second: the cracks race through the part, the body shakes, then the part shears off as
  shards cut from its own pixels that fall, bounce and fade. Where it joined, a ragged edge 3 to 8 pixels deep stays
  on the body, darkened in the creature's own colours: a small mark at battle size, so the creature keeps its
  silhouette. A broken part leaves the cursor.
- A **Head** breaks in place instead: it cracks through and darkens but stays on (a boss that fights on without its
  head reads wrong). `<Sunder Shear n>` tears it off anyway; `<Sunder Keep n>` keeps any other part on. Sunder
  calls a part a Head only when it sits centred above the body. In profile art (common in side view) a head can be
  read as an Arm or a Wing and would tear off: add `<Sunder Keep n>` for it, and `<Sunder Part n: Head>` to name it.
- Area attacks (all enemies, random enemies) hit the body only. An enemy with no tag, or whose art has nothing
  sticking out of its body, targets exactly as it does without Sunder.

## Enemy notetags

Parts are numbered **left to right on screen by the centre of each part**: 1, 2, 3... **Left** and **Right** in the
default names are screen sides too, so on a battler facing the player, its Left Wing is the wing on the left of the
screen. The cursor label shows each part's name, never its number. The sure way to see the numbers: give every part a
test name (`<Sunder Part 1: one>`, `<Sunder Part 2: two>`...) and start a test battle. Counting by eye can mislead
where two parts overlap on one side, because a part's centre is not where it starts.

| Notetag | Does |
| --- | --- |
| `<Sunder>` | This enemy can be broken (not needed when **Every enemy** is ON). |
| `<Sunder: off>` | Never break this enemy, even with **Every enemy** ON. |
| `<Sunder Part 3: Horned Head>` | Rename part 3. Default names come from where a part sits: Head, Left Wing, Right Arm, Tail, Left Leg... |
| `<Sunder HP 3: 30%>` | Part 3's HP as a percentage of the enemy's max HP. A plain number (`<Sunder HP 3: 500>`) sets it exactly. |
| `<Sunder State 3: 4>` | When part 3 breaks, the enemy gains state 4. One state per part (a second State tag for the same part replaces the first). |
| `<Sunder Seal 1: 61, 62>` | When part 1 breaks, the enemy can no longer use skills 61 and 62. List every skill in ONE tag: a second Seal tag for the same part replaces the first. Several parts may seal the same skill. |
| `<Sunder Drop 3: item 30>` | When part 3 breaks, the enemy also drops item 30 (`weapon 3` and `armor 2` work too). The item arrives with the battle's spoils when the enemy is defeated; several Drop tags add up. |
| `<Sunder Event 3: 5>` | When part 3 breaks, common event 5 runs. |
| `<Sunder Hide 2>` | Part 2 is not a target; it stays part of the body. |
| `<Sunder Keep 4>` | Part 4 breaks in place: cracked and darkened, never torn off (the default for a Head). |
| `<Sunder Shear 3>` | Part 3 tears off when it breaks, even if it is a Head. |
| `<Sunder Parts: 3>` | Look for at most 3 parts in this enemy (the biggest are kept). |
| `<Sunder Depth: 70>` | How much of the creature counts as limbs, 30 to 80 (default 60). Higher finds bigger parts; lower keeps more of the creature in the body. |

The demo wyvern, as an example. The skill and item numbers are the ones in our test project (Fire Breath 60, Wing
Gust 61, Tail Lash 62, Dragon Horn item 30, Wyvern Scale item 31). The package ships images, not a database, so in
your project use your own skill and item numbers.

```
<Sunder>
<Sunder Part 3: Horned Head>
<Sunder HP 3: 30%>
<Sunder Seal 1: 61>
<Sunder Seal 5: 61>
<Sunder Seal 3: 60>
<Sunder Drop 3: item 30>
<Sunder Seal 4: 62>
<Sunder Drop 4: item 31>
```

Break either wing and it can no longer use Wing Gust (skill 61). Break its head (it stays on, cracked through) and
Fire Breath (60) is gone and it drops a Dragon Horn. Break its tail and Tail Lash (62) is gone and it drops a Wyvern
Scale. Cracks alone seal nothing: a seal, a state, a drop and an event all happen when the part breaks.

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Every enemy | OFF | ON: every enemy whose art has parts can be broken, no notetag needed. |
| Part HP (percent) | 25 | A part's HP as a percentage of the enemy's max HP, unless a notetag says otherwise. |
| Most parts per enemy | 6 | The most parts Sunder looks for in one battler image. |
| Break message | `%1's %2 breaks!` | Battle log line when a part breaks (%1 enemy, %2 part). Empty = no line. |
| Cursor colour | `#ffd66a` | The colour of the outline traced around the part being aimed at. |
| Label font | Palatino Linotype, Book Antiqua, Palatino, Georgia, serif | The font of the part label, a CSS font list. No font file ships: a player without any of these (many Android, Linux and web players) sees their system's own serif. |
| Body stop name | `Body` | The label's title on the Body stop, where the cursor opens. `%1` = the enemy's name; empty = the enemy's name. |
| Body stop line | `A blow to the body itself` | The small line under it. Empty = no line. |
| Effect line | `Breaking it %1` | The line under a part's HP bar. `%1` = the words below, at most two, joined by a comma. |
| Seal word | `seals %1` | `%1` = the sealed skill's name. |
| Drop word | `drops %1` | `%1` = the dropped item's name. |
| State word | `inflicts %1` | `%1` = the added state's name. |

Every word a player reads on the label is one of these parameters, a part name or a name from your database. The default
part names (Head, Left Wing, Tail...) are English: to translate them, rename each part with `<Sunder Part n: ...>`. An
empty Effect line or word parameter falls back to its default.

## Plugin commands

| Command | Does |
| --- | --- |
| **Break a part** (troop member, part number) | Breaks one part from an event (a scripted blow, a cutscene). Part 0 breaks every part. The break plays in full and its effects apply. |
| **Mend all parts** (troop member, 0 = every enemy) | Restores every part: HP full, broken parts grown back, seals lifted. |

## Good to know

- Sunder reads each battler image **once per image** when it is first shown and never reads pixels again during play.
  Cracks and breaks are re-drawn only for the part that changed, at the moment it changes.
- Front view and side view both work (side view reads `img/sv_enemies`). Parts are found in the image as drawn.
- An enemy that **transforms** is read again as the new creature, with fresh parts.
- Works best on art with clear limbs (wings, arms, tails, heads). A round blob has few or no parts, and then the
  enemy simply targets as it always did.
- **Where one limb is drawn over another, Sunder sees one shape.** It reads the silhouette, so a foot painted over a
  tail, or a tail tip passing behind a hand, joins the two, and breaking one takes a piece of the other with it. The
  fix takes a minute in any image editor: erase a gap of 2 transparent pixels where the two cross. Our demo wyvern
  ships with exactly that (between its right foot and its tail, and between its tail tip and its right hand). If you
  would rather not touch the art, `<Sunder Hide n>` keeps that part out of the cursor.
- Sunder and **Scathe** (our battle-damage plugin) both repaint the enemy's image; give an enemy one or the other.

## Compatibility

RPG Maker MZ. Written against and tested in the engine's own scripts, version 1.10.0. No other plugin is required.

- Sunder extends 14 engine methods by saving the original and calling it: `Game_Enemy` isActionValid, makeDropItems,
  transform; `Game_Action` setTarget, executeHpDamage; `Scene_Battle` isAnyInputWindowActive, onEnemyOk, update,
  hideSubInputWindows; `Sprite_Enemy` initMembers, update, updatePosition; `Spriteset_Battle` createLowerLayer, update.
  Three of them skip the original only in Sunder's own moments: onEnemyOk while the part cursor is open (it runs when
  the part is confirmed), isAnyInputWindowActive (yes while the cursor is open), isActionValid (no for a sealed skill).
  It also gives `Sprite_Enemy` its own destroy; load Sunder after any plugin that redefines that one.
- Plugins that replace the battle target windows outright may hide the part cursor; place Sunder below them.
- Not yet tested with: VisuStella Battle Core, enemies drawn from side-view actor sheets, or plugins that replace the
  enemy image with an animated one. Sunder reads the enemy's battler image, so a plugin that draws the enemy some other
  way gives it nothing to read; such an enemy simply targets as it always did.

## Credits

Core Systems Asset Factory. Every line of this plugin was written by AI; the demo battlers and battleback
were generated with AI image tools. See `LICENSE.txt`.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
