# Tandem — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tandem  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-19


---

# Tandem: 24 Team Attack Poses for RPG Maker MZ

**Put `<tandem: 2>` in a skill's note and actor 2 fights it alongside the user: both leave their places, meet in front of
the enemy, strike a joint pose, hit together and run home.** v1.0.0.

There is nothing to draw. Tandem reads the side-view battler sheets and the weapon pictures you already have, turns and
places them pixel by pixel until backs touch, feet stand on shoulders and hands meet, and draws the cut-in from your face
graphics. Each actor is outlined in their partner's colour, and the rays, slashes, circles and beams carry both colours.

## What is in the box

| | |
| --- | --- |
| `js/plugins/TandemCore.js` | The drawing half: the 24 poses, the contact solving, the effects, the 8 cut-in layouts. Knows nothing about RPG Maker. |
| `js/plugins/Tandem.js` | The only file that touches the engine. Parameters, notetags and plugin commands. |
| `Demo/img/sv_actors/` | Four side-view party sheets: `CSAF_Knight`, `CSAF_Mage`, `CSAF_Cleric`, `CSAF_Ranger`. |
| `Demo/img/faces/CSAF_Faces.png` | A face sheet of eight painted portraits. |
| `Demo/img/enemies/` | Seven painted enemy battlers. |
| `Demo/img/battlebacks1/CSAF_RuinedHall.png` | A painted battleback. |
| `Demo/img/system/CSAF_Weapons1.png` | Twelve side-view weapons in MZ's `Weapons1` layout. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo art is yours to use in your own games, commercial ones included, under `LICENSE.txt`.

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder and turn both on in the Plugin Manager. Any order
   works; the recommended order is TandemCore, then Tandem.
2. Open a skill and write `<tandem: 2>` in its Note box, where 2 is the partner's actor id.
3. Teach the skill to another actor, keep both in the party, and use it in a side-view battle.

If `TandemCore.js` is missing, the first battle stops as it opens with the message
**Tandem: TandemCore.js is missing. Put it in js/plugins and turn it on.**

To try the demo art, copy the `Demo/img` folders into your project's `img` folder. A side-view project reads enemies
from `img/sv_enemies/`, so copy the seven enemy files there as well. To use the demo weapons, rename
`CSAF_Weapons1.png` to `Weapons1.png` in `img/system/` (keep a copy of yours first). No database ships: the actors,
skills and troops are yours.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## Notetags

In a skill's note (an item's note works too):

| Tag | Does |
| --- | --- |
| `<tandem: 2>` | The partner is actor 2. |
| `<tandem: 2, 3>` | Two partners: three actors attack together. |
| `<tandem: 1, 2>` | Lists everyone. Whoever knows the skill can start it; the other one is the partner. |
| `<tandem: any>` | The partner is the next ally in the party who can fight. One skill works for every pair. |
| `<tandem pose: totem>` | Picks the pose. Without it the skill's hit type, scope and id pick one. |
| `<tandem cutin: cards>` | Picks the cut-in layout. `<tandem cutin: off>` leaves this skill's cut-in out. |
| `<tandem: off>` | No staging for this skill, whatever other tags it carries. |

In an actor's note:

| Tag | Does |
| --- | --- |
| `<tandem color: #3fa9f5>` | This actor's colour (`colour` works too). Without it the colour is read from their side-view sheet, then the **Fallback Colour** parameter is used. |

When two partners' colours are nearly the same, the second one is shifted in hue so you can tell them apart. The user's
own colour never changes.

**Already have team skills tagged?** A skill with HeroicJay's Dualtechs tag, `<Dual:1,Slash,2,Ice>`, is staged as it
is: the actor ids are read from the tag. For any other tag that lists actor ids, put the tag's name in the **Extra
Partner Tag** parameter: with `combo` there, `<combo: 2, 3>` works. Tandem only reads the ids. It does not know the rules
of the plugin the tag came from, and it has not been run together with it.

If actor 2 uses a skill tagged `<tandem: 2>`, there is no partner left, so it plays as an ordinary skill. Write
`<tandem: 1, 2>` when both of them know it.

At most three actors are staged. With more ids in a tag, the first three are staged, and all of them must be able to
fight.

## The 24 poses

The first column is what you write in `<tandem pose: ...>`. "User" is the actor who uses the skill.

| Id | Name | What the players see |
| --- | --- | --- |
| `backtoback` | Back to Back | Guard up, backs touching, then both turn and strike. |
| `turnabout` | Turnabout | Back to back with weapons out, they swap sides and cut. |
| `highlow` | Kneel and Stand | The user kneels, the partner stands behind. Made for bows and guns. |
| `shieldspear` | Shield and Spear | The user guards, the partner dives over their head. |
| `crossblades` | Crossed Blades | Face to face, weapon tips crossed, then a cut from each side of the enemy. |
| `scissor` | Scissor | Feet together, leaning apart like open shears, then the blades close. |
| `lunge` | Twin Lunge | Shoulder to shoulder, one long thrust. |
| `oath` | Raised Oath | Face to face, fists raised together in a pillar of light. |
| `fastball` | Fastball | The user lifts the partner overhead and throws them at the enemy. |
| `springboard` | Springboard | The partner jumps off the user's back and comes down with a cut. |
| `slingshot` | Slingshot | The user swings the partner round by the hands and lets go. |
| `alleyoop` | Alley-Oop | The user tosses an energy ball up, the partner smashes it down. |
| `leapfrog` | Leapfrog | The partner vaults over the bent user, feet first. |
| `totem` | On the Shoulders | The partner stands on the user's shoulders and both attack. Good for two archers. |
| `wallkick` | Wall Kick | The partner kicks off the user's guard and flies at the enemy. |
| `wheel` | Rolling Wheel | Both roll forward as one wheel and come out swinging. |
| `duet` | Duet | Side by side on a floor circle, one shared beam. |
| `mirror` | Hands Joined | Face to face on a floor circle, hands together, one shared beam. |
| `halo` | Halo | One above the other in front of a tall circle. |
| `seal` | Ground Seal | Both kneel with hands to the floor, light rises under the enemy. |
| `tagin` | Tag In | The user strikes, slaps hands with the partner, and the partner strikes. |
| `hammer` | Hammer and Anvil | The user hits low while the partner drops from above. |
| `pincer` | Pincer | One on each side of the enemy. |
| `walkaway` | Walk Away | Both strike, turn their backs, and the enemy goes up behind them. |

Every pose works with every weapon. The blow uses the attack motion of the weapon each actor holds; in the four circle
poses, the throws and the vaults, hands are empty until then. Poses are measured on your sheets, so actors of different
heights still touch.

**A third actor** leaps over the pair and comes down on the enemy. When one of the pair is already in the air the third
braces behind them and joins the blow from the ground, and in the circle poses the third casts beside them. The third is
outlined in the user's colour; rays and effects keep the colours of the first two.

The 8 cut-in layouts are `slant`, `eyes`, `clash`, `cards`, `columns`, `shards`, `ribbon` and `lens`, each for two or
three actors.

## How it plays

- **When it can be used.** While every partner is in the battle, alive and able to move. Otherwise the skill is greyed
  out in the list, the way a skill is when its MP cost cannot be paid. If a partner falls before the user's turn comes,
  the skill is not carried out, as MZ does with any skill that can no longer be used.
- **What it costs.** The user pays the skill's own MP and TP. With **Partners Pay Too** on, every partner pays the same
  cost and must be able to. With **Partners Give Up Their Turn** on, a partner who has not acted yet loses the action
  they were waiting to take; in Time Progress battles their gauge empties.
- **Damage, targets, animation.** All MZ's own, from the database. The skill's animation and the damage wait for the
  joint blow, and the pair runs home once the damage has been shown.
- **Formulas.** `a.tandemPartner(0)` is the first partner and `a.tandemPartner(1)` the second, so a team skill can use
  both actors' strength: `a.atk * 3 + a.tandemPartner(0).mat * 3 - b.def * 2`. When there is no such partner it is the
  user, so a formula never fails.
- **Several enemies.** The blow lands on each target, at double size on tall enemies.
- **Healing and support skills.** The pair poses in the middle of the field, runs home, and then the effect lands on the
  party. From the menu a tagged healing skill works as usual, with or without the partner.
- **No face, sheet or weapon?** Without a face graphic the cut-in shows the upper half of the side-view battler. An actor
  with no weapon strikes with bare hands. An actor with no side-view sheet is left out of the picture; the attack still
  lands.
- **Holding OK, Shift or a touch** plays everything three times as fast, like MZ's own battle log.
- **Front-view battles** have no party sprites on screen, so they play the cut-in and the name plate, not the joint pose.
- **Enemies** can use a tagged skill. It plays as an ordinary one.
- **Sound.** Tandem plays no sounds of its own. Give the skill an animation with sound as usual.

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Cut-in | ON | Faces and the attack's name before the attack. |
| Cut-in Layout | auto | The layout for skills with no cut-in tag. `auto` spreads the eight across your skills. |
| Name Plate | ON | While the actors are staged, a plate with the attack's name covers the status window. It steps aside when the player is choosing a command. |
| Speed % | 100 | 50 to 200. |
| Background Dim % | 55 | How dark the battleback goes. Battlers are never darkened. |
| Camera Zoom % | 200 | How far the battlefield moves in for the joint pose. 100 keeps the camera still. |
| Hide Battle Log | ON | Hides MZ's log lines while the actors are staged. |
| Coloured Outline | ON | Outlines each staged actor in their partner's colour. |
| Rays Behind The Pose | ON | The fan of rays in both colours. |
| Flash On Impact | ON | A short pale flash when the blow lands. Turn it off for players sensitive to flashing. |
| Partners Give Up Their Turn | OFF | See above. |
| Partners Pay Too | OFF | See above. |
| Extra Partner Tag | (empty) | The name of one more notetag that lists actor ids. |
| Fallback Colour | #e8a12c | For an actor with no colour tag and no clear colour in their art. |
| Title Font | `"Segoe UI Black", "Arial Black", Impact, "Franklin Gothic Heavy", sans-serif` | A CSS font stack. No font ships: on a device with none of these the words keep their size and outline but change face. To fix one face everywhere, load a font in your project and name it first here. |

## Plugin commands

| Command | Does |
| --- | --- |
| Play A Team Pose | In battle: stages a pose from an event page with no skill and no damage, for a scripted moment or to look at a pose. The event waits until it is over. Its arguments: **Actor Ids** (`1, 2`), **Pose**, **Cut-in**, **Attack Name** (empty: no title) and **Enemy Number** (1 is the first in the troop, 0 is all of them). |
| Cut-ins On/Off | For an options menu. Saved with the game. |

`Tandem.isPlaying()` is true while a team attack is on screen, and `Tandem.partners(actor, skill)` gives a skill's
partners, for a Script condition.

## Performance and saves

- The party's team attacks are drawn piece by piece while the battle opens, and kept until it ends. The largest single
  piece (a magic circle) took about 40 ms on our test machine, once. One the party did not know at that moment is finished
  behind its own cut-in.
- Each pose is one texture, whatever its number of frames. No pixel is read while a pose is on stage; the test suite
  counts.
- Nothing of Tandem is written into a save file except the Cut-ins On/Off switch, once you use it.

## Compatibility

Every engine method Tandem touches is saved and called through; none is replaced: `Game_BattlerBase`
`meetsUsableItemConditions`, `Game_Battler` `useItem`, `Game_Action` `evalDamageFormula`, `Scene_Battle`
`createDisplayObjects`, `start`, `update` and `terminate`, `Spriteset_Battle` `updatePosition`, `Window_BattleLog`
`startAction`, `endAction` and `updateWaitMode`, `Sprite_Actor` `damageOffsetX` and `damageOffsetY`, and
`Game_Interpreter` `updateWaitMode`. It adds `Game_Battler.prototype.tandemPartner`.

It is written for MZ's own battle log and for side-view sheets in MZ's layout (9 columns, 6 rows, any cell size).
Plugins that run battles from action sequences stage their own movement: that combination is untested, VisuStella Battle
Core included. Works in Turn Based and Time Progress battles (Active and Wait). Positions come from the enemy, the party
and the screen size your project sets; the test suite runs at 816 x 624.

When our Arsenal plugin is installed, Tandem draws the weapons Arsenal drew, at the grips you set there.

## Credits and licence

Written by AI (code and drawing logic) and published by Core Systems Asset Factory. The demo battlers, party sheets,
faces and battleback were generated with AI image tools; the demo weapons were drawn by our own Arsenal plugin. See
`LICENSE.txt`.

Credit is appreciated, never required: "Tandem: 24 Team Attack Poses, for RPG Maker MZ"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
