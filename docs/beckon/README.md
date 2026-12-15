# Beckon: Summon Cinematics in 6 Stagings for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Beckon: Summon Cinematics in 6 Stagings for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-15


---

# Beckon for RPG Maker MZ

Summon cinematics, drawn from the art you already have. Tag a skill and every cast of it plays a short cinematic before the skill lands: the battle darkens and greys, a summoning circle is inscribed stroke by stroke, the summon rises through it at full-screen size from its own battler image with an aura and a lit edge, and the skill's name (or a title you give it) is set on a drawn plate. Then the skill's own animation and damage play while the summon looms behind the field, and when the action ends it departs and the circle closes.

The circle is generated from the skill itself (its element, cost, scope and damage type), so every summon skill in your database gets its own circle without any drawing. Two files: `Beckon.js` (the one you configure) and `BeckonCore.js` (the circle and the staging rules).

## Install

1. Copy `Beckon.js` and `BeckonCore.js` into your project's `js/plugins` folder.
2. Open the Plugin Manager and add both, switched ON. Any order works; the recommended order is BeckonCore, then Beckon.

## Tag a skill

Put a tag in the skill's **Note** box in the Database:

| Note tag | What plays |
| --- | --- |
| `<Beckon>` | the enemy whose name the skill's name contains (a skill named "Summon Red Oni" finds the enemy "Red Oni"), at the default staging |
| `<Beckon: enemy 12>` | enemy 12's battler image |
| `<Beckon: enemy 12 descend>` | enemy 12, descending from a circle in the sky |
| `<Beckon: picture Bahamut burst>` | `img/pictures/Bahamut.png`, bursting out of a circle that faces the camera |
| `<Beckon: enemy 7 tier 5 element fire title "Hellfire">` | a tier-5 circle in fire colours, titled "Hellfire" |
| `<Beckon: enemy 7 title off>` | no title plate |
| `<Beckon: off>` | never, even if another Beckon tag is in the note |

The words can come in any order. A word Beckon does not know is named in the console (F8) and the rest of the tag still works. A tag that names no usable image (an enemy with no battler, or a bare `<Beckon>` whose skill name contains no enemy's name) is named in the console too, and the skill plays without a cinematic. So does a `picture` tag naming a file that is not in `img/pictures`; the missing file is named in the console once.

For `<Beckon>`, the enemy's name must be at least 3 letters and the enemy must have a battler image; when several names fit, the longest wins.

**Beside a summon system plugin:** Beckon keys on the skill, not on who is summoned. Tag the skill that performs the summon and the cinematic plays when it is cast; the summon system does the rest.

## The six stagings

| Staging | How the summon arrives |
| --- | --- |
| `rise` | from a circle on the floor, rising through it from below |
| `descend` | from a circle in the sky, coming down through it |
| `burst` | out of a circle standing upright and facing the camera, growing toward you |
| `dive` | swooping in on an arc from above, through an upright circle |
| `emerge` | up through rippling light on the floor |
| `tear` | out of a rift that tears open in the air |

While it arrives the summon is a dark silhouette first, then lit by its own circle, with a flash as it lands. Leaving, it goes back the way it came: a rising summon sinks into its circle, a descending one rises into the sky, a burst shrinks away, a dive swoops off, an emerging one sinks under, and a torn one fades as the rift closes. The circle shrinks and fades behind it.

## The circle

- **Element** sets the colours: none, physical, fire, ice, thunder, water, earth, wind, light or dark. Untagged, it comes from the skill's element **by name** (so a custom element called "Inferno" or "炎" reads as fire), then from its position in MZ's stock element list.
- **Tier** (1 to 5) sets how much ceremony surrounds the seal: a double ring, then satellite seals, a band of runes, then a crown of arcs. Untagged, it comes from the skill's cost, MP + TP x 2: under 10 is tier 1, 10-24 tier 2, 25-49 tier 3, 50-99 tier 4, 100 and over tier 5.
- The seal at the centre is read from the skill (its damage type, scope, hit type and cost), so two skills with the same cost and element still draw different circles. A skill always draws the same circle.

## Your art

- Front-view battles draw the summon from `img/enemies`, side-view battles from `img/sv_enemies`, as MZ does. `picture` draws from `img/pictures`.
- The enemy's **Battler Hue** is applied.
- **Pixel art** (an image of 160 colours or fewer, read automatically) is enlarged by whole steps, pixel for pixel, so it stays crisp. Painted art is scaled smoothly. The parameter can force either.
- The summon is trimmed to its own pixels and drawn at **Creature size** of the screen height, never wider than most of the screen. Pixel art is drawn at the largest whole step that fits inside that size, so it can come out a little smaller. Pixel art too large to be doubled is scaled straight to that size instead, still without smoothing.
- Every summon image the party's skills and the troop's actions can use is loaded when the battle starts, so the first cast does not wait. An image still loading when its skill is cast is waited on for up to 2 seconds; after that the skill plays without the cinematic.
- **Pictures named only in a tag:** if you deploy with "Exclude unused files", MZ does not know a note names a picture and leaves it out. Keep a copy of those pictures in the deployed `img/pictures` folder, or the skill plays without its cinematic.

## How a cast plays

1. The caster steps forward as usual.
2. The cinematic plays (about 3 seconds at Speed 100). The battle waits, and the battle windows are hidden while it plays.
3. The summon steps back behind the battlers, the windows return, and the skill's own animation and damage play.
4. When the action ends the summon departs (under a second) and the battle carries on.

- **Skip:** OK, cancel or a tap jumps the arrival to its end. The skill itself always plays.
- **Presses during the arrival belong to the cinematic.** In a time-progress battle a command window can open while the summon arrives; a press made then never reaches it, and a tap held through the arrival is not counted as a click when it is released.
- **Casting it again:** the same summon cast a second time in one battle plays at **Speed when cast again** (twice as fast by default).
- **Off switch:** while the chosen switch is ON, no cinematic plays (a player option for fast battles).

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Creature size (% of screen height) | 72 | how tall the summon is drawn at rest (30-95) |
| Default staging | rise | the staging used when a tag names none |
| Speed (%) | 100 | 100 = the full cinematic; 200 = twice as fast |
| Speed when cast again (%) | 200 | the same summon's second and later casts in one battle |
| Darkness (%) | 74 | how far the battle darkens behind the summon |
| Title plate | true | the skill's name (or the tag's title) set on a drawn band |
| Title font | 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif | a CSS font list; the first one installed on the player's machine is used |
| Pixel art | auto | auto, on or off |
| Hide windows during the arrival | true | hides the battle windows while the summon arrives |
| Skip with OK or a tap | true | lets the player skip the arrival |
| Off switch | 0 | while this switch is ON no cinematic plays (0 = none) |
| Motes | true | element-coloured motes rising from the circle |
| Sound: the darkening | Darkness5 | played as the battle darkens (blank = silent) |
| Sound: the arrival | Flash2 | played as the summon lands (blank = silent) |
| Sound: the departure | Absorb2 | played as it leaves (blank = silent) |

The three sounds are files in `audio/se`, marked as required so a deployment with "Exclude unused files" keeps them. A sound name with no file behind it shows MZ's own "Failed to load" message, as any missing file does.

## Compatibility

- Beckon extends the engine's own methods and saves and calls every original it extends: the battle log's `startAction`, `endAction` and `updateWaitMode`, the battle spriteset's `update`, the base spriteset's `updateBaseFilters`, and the battle scene's `create` and `terminate`. It adds three steps of its own to the battle log (`beckonIntro`, `beckonBegin`, `beckonOutro`).
- While the summon arrives, Beckon withdraws each frame's key and touch press after reading it (it clears `Input._latestButton` and the press flags of `TouchInput`'s current state; held keys stay held). A plugin that reads input in the same frame after the battle spriteset sees no press during the arrival.
- The cinematic is placed in MZ's own battle log queue, just before the skill's animation. A plugin that rewrites that queue (an action sequence plugin) may play the cinematic at a different moment or not at all. Not yet tested beside VisuStella's Battle Core or other large battle suites.
- Beckon only reads its own tag. A summon system plugin keeps doing what it does; tag the skill it uses.
- Works in front view and side view, in the stock turn-based and time-progress battles. It changes nothing in saves.

## Performance

The summon's picture, aura and lit edge are prepared once per summon per battle and reused. An image larger than it is drawn is first reduced to the size it is drawn at, so a large file costs about what art made at that size costs: in our test a 1280 px battler was prepared as 442 x 449 pixels, each preparation under a quarter of a second. The circle is repainted only while it is being inscribed; once complete it only turns. In our frame test, with the arrival looped for the whole run, the battle drew about 23 draw calls a frame.

## Credits

Code: Core Systems Asset Factory. Every line was written by an AI (Claude, Anthropic), directed and tested by Core Systems Asset Factory. No images, fonts or audio ship with the plugin; the sound defaults name stock RPG Maker MZ sound effects already in your project, and the title font is one already on the player's machine.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
