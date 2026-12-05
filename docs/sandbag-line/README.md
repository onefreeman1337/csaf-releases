# Sandbag Line: cover shooter battles for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sandbag Line: cover shooter battles for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-05


---

# SANDBAG LINE

**Cover shooter battles for RPG Maker MZ.** v1.0.0.

A battle becomes a real-time firefight. Your battle members crouch behind sandbag piles along the foot of the screen and
the troop stands up the field behind piles of its own. Steer the crosshair, hold fire to pop the active member out and
shoot, let go to duck. Magazines run dry and members reload behind cover. Every enemy shot is telegraphed by a glint and
a line to its target, so you can see it coming and duck in time. The other members lay down covering fire on their own.

Every hit is still MZ's own. A shot is the member's Attack, resolved by `Game_Action`: your damage formulas, elements,
states, evasion and TP all work. Skills fire from a special shot row with time slowed. The win, escape and lose branches
of Battle Processing, EXP, gold and drops work as they always do.

## What is in the box

| File | What it is |
| --- | --- |
| `js/plugins/SandbagCore.js` | The rules: the crosshair, the cover cycle, magazines and reloads, enemy patterns, telegraphed shots, the hit test. Plain data, no engine code. |
| `js/plugins/SandbagDraw.js` | The look: sandbag piles, the crosshair, muzzle flash, tracers, casings, sparks, the military HUD cards and the results plate. Canvas drawing, no engine code. |
| `js/plugins/SandbagLine.js` | The only file that touches the engine: the firefight scene, the hits through `Game_Action`, which battles become firefights, the parameters and the plugin command. |
| `fonts/Sandbag-Display.woff2` | Saira Stencil One, the stencilled display face: member names, ENGAGE, AREA CLEAR, the damage numbers. |
| `fonts/Sandbag-Figures.woff2` | Barlow Condensed SemiBold, the small figures: ammo counts, costs, the help line. |
| `fonts/OFL-SairaStencilOne.txt`, `fonts/OFL-BarlowCondensed.txt` | The SIL Open Font Licence for each face. |
| `LICENSE.txt` | The licence for the plugins (and, in section 10, the fonts). |
| `Readme_for_Users.md` | This file. |

The party, the creatures and the field in the store images are demo art made for the pictures; they are not in the
package. Your own battlers and battlebacks are what a buyer's game shows. The piles, the crosshair, the effects, the HUD,
the results plate and the two typefaces are in the package.

## Install

1. Copy the three `.js` files into your project's `js/plugins` folder.
2. Copy the package's `fonts` folder into your project, so the two `.woff2` files and their two `OFL-*.txt` licence texts
   sit in your project's `fonts` folder (the licence asks that the text travels with the fonts).
3. Enable all three plugins in the Plugin Manager. Any order works: `SandbagLine.js` finds the other two the first time a
   firefight starts. We list them Core, Draw, Line.

Without the fonts the HUD falls back to Impact or a condensed sans serif, and nothing breaks. If `SandbagCore.js` or
`SandbagDraw.js` is not enabled, the first firefight stops with an error saying that both files must be installed and ON.

## Which battles become firefights

- any troop whose **name** contains `<Sandbag>` (random encounters and Battle Processing alike), or
- every battle while the switch in **Firefight switch** is ON, or
- the plugin command **Start Firefight**, or the script call `SandbagLine.start({ troopId: 3 })`.

Every other battle is MZ's own battle, untouched.

**Who fights.** The first four battle members take a pile each. Up to eight enemies of the troop stand up the field: the
ones that are present when the fight starts. An enemy set to **Appear Halfway** in the troop never joins a firefight,
because the troop event pages that would make it appear do not run there (see Turns).

## The fight

**Cover.** Hold fire and the active member rises over the pile, aims and shoots; let go and they duck. A member who is
down behind the pile cannot be hit by an ordinary enemy shot. Up and aiming, they can.

**Magazines.** Each member carries a magazine (see Weapons). When it runs dry they duck and reload; reload early with the
reload button. A reload only counts down while the member is in cover, and fire cannot pop a reloading member back out.

**Covering fire.** While you aim, the members you are not controlling pop out and fire short bursts at enemies that are
exposed, then duck to reload. **Covering fire** turns it off; **Covering fire accuracy %** sets how often it lands.

**Enemies.** Each enemy fights one of three ways:

| Pattern | What it does |
| --- | --- |
| HOLD | Stands with its upper body over its pile. |
| STRAFE | Out in the open with no pile, moving side to side. |
| PEEK | Down behind its pile, rising only to fire. |

The note tag `<Sandbag Pattern: hold>`, `<Sandbag Pattern: strafe>` or `<Sandbag Pattern: peek>` picks it. Without a tag,
an enemy whose AGI is above its ATK strafes, and the rest split between peek and hold by a seeded draw.

**Telegraphs.** Before an enemy fires, a glint appears on it and a line runs to its target:

- **red**: a physical shot, a straight dashed line. A member who is down behind the pile when it lands is safe (BLOCKED).
- **violet**: magic, a dashed arc. It goes over cover.
- **green**: the enemy helping its own side. A glint only, with no line, because nothing is aimed at your party.

Enemies choose what to do with their own Action Patterns from the database, and fire about every 2 to 4 seconds (quicker
for higher AGI; **Enemy fire rate %** scales it). A skill that targets the whole party hits every member, and each one who
is down behind the pile blocks a physical shot separately. An enemy that cannot move (sleep, stun: MZ's own restrictions)
does not fire until it can.

**Weak points.** The top of an enemy's figure is its weak point, and a hit there is a critical (MZ's own critical
multiplier), shown with the word WEAK over the damage number. The plugin reads each battler image once and measures where the figure actually is, so the weak point sits
on the head even when the image has empty space around the figure, and a shot through that empty space misses.

**Turns.** Every **Seconds per turn** the fight runs MZ's own turn end: state turns count down, regeneration and poison
tick, and the troop's turn count rises. Troop battle event pages do not run inside a firefight; use the results below.

## Every hit is MZ's own

- A player shot is the member's **Attack**, made with `Game_Action`. Aim decides whether it lands: the hit roll is skipped
  for an aimed shot that is on the figure, and the target's evasion still applies.
- **Shot power %** scales each shot's damage, because a magazine fires many Attacks where a turn fired one. The default,
  20, was set by measurement (see "How it runs").
- An enemy shot is the enemy's chosen action, made with `Game_Action` against its target. **Enemy shot power %** scales it.

## Special shots

Press Cancel (or tap the active member's card) to open the special shot row. Time slows to a quarter while it is open. It
lists up to six of the active member's skills that do something in a fight (damage or effects; Attack, Guard and menu-only
skills are left out), greyed when the member cannot pay for them. Pick one:

- a skill for one enemy fires at the enemy under the crosshair (or, with none under it, the enemy nearest the crosshair),
- a skill for all enemies hits every enemy,
- a skill for the user goes to the active member, a skill for all allies to every member, and a skill for one ally to the
  member lowest on HP (a revive goes to a fallen member).

Skills aimed at enemies skip the hit roll, like an aimed shot. MP and TP are paid as usual. When the battle allows escape, the row also holds **RETREAT**: it succeeds at MZ's own escape
ratio, and each failed try raises that ratio, as a normal escape does.

## Weapons

A member's magazine, fire rate and reload come from the **name of the weapon type** of the weapon they hold:

| Weapon type name contains | Kind | Magazine | Frames between shots | Reload (frames) |
| --- | --- | --- | --- | --- |
| Shotgun | shotgun | 4 | 30 | 100 |
| Machine, SMG, Auto, Minigun, Gatling | auto | 20 | 5 | 110 |
| Crossbow | crossbow | 1 | 24 | 64 |
| Bow, Longbow, Shortbow | bow | 1 | 20 | 40 |
| Rifle, Sniper, Musket | rifle | 5 | 26 | 96 |
| Gun, Pistol, Revolver, Firearm, Blaster, Handgun | gun | 6 | 14 | 80 |
| Staff, Wand, Rod, Sceptre, Tome, Book, Orb | bolt | 4 | 22 | 90 |
| Dagger, Knife, Throw, Shuriken, Kunai, Dart | thrown | 5 | 16 | 70 |
| anything else | sidearm | 6 | 16 | 84 |

A member holding a weapon that matches none of these (a sword, an axe, a spear, bare hands) fights with a 6 round sidearm.
Only the firearm kinds (shotgun, auto, rifle, gun and sidearm) show a muzzle flash and throw out brass casings; a bow or
crossbow looses an arrow, a staff a violet bolt and a thrown weapon a blade, and the ammo pips on the member's card are
drawn the same way. 60 frames are one second. Note tags on the weapon override any of them:

```
<Sandbag Mag: 8>
<Sandbag Rate: 10>
<Sandbag Reload: 60>
```

## Controls

| | Mouse / touch | Keyboard / gamepad |
| --- | --- | --- |
| Aim | point | arrows |
| Pop out and fire | hold the button on the field | hold OK (Z, Enter / A) |
| Reload | right click | Shift on the keyboard, the X button on a gamepad |
| Switch member | tap a card, or the wheel | Page Up / Page Down (Q, W / LB, RB), or the number keys 1 to 4 |
| Special shots | tap the active member's card | Cancel: X or Esc on the keyboard, B on a gamepad |

The keyboard's X key is Cancel (MZ's own mapping), while a gamepad's X button is Reload. The number keys 1 to 4 are added
to MZ's key map only where your project has not already given those keys a job.

## Results

Before the event continues, the plugin writes:

- the outcome into **Outcome -> variable**: 1 = won, 2 = lost, 3 = retreated,
- **Won -> switch** ON when the party won,
- and runs **Common event afterwards**, if you set one.

Battle Processing's own If Win / If Escape / If Lose branches work too. A loss with "Continue even when lost" off goes to
the game over screen, as a normal battle does. Script call: `SandbagLine.lastResult()` returns the last fight's outcome and
counts.

## Plugin command

| Command | Arguments | Effect |
| --- | --- | --- |
| Start Firefight | Troop, Can retreat, Continue even when lost, Battleback (floor), Battleback (walls) | A battle against that troop as a firefight, whatever its name says. Blank battlebacks use the current map's. |

## Parameters

| Parameter | Default | Notes |
| --- | --- | --- |
| Firefight switch | none | While ON, every battle is a firefight. |
| Outcome -> variable | none | 1 won, 2 lost, 3 retreated. |
| Won -> switch | none | |
| Common event afterwards | none | |
| Shot power % | 20 | Each shot is the member's Attack at this share of its damage. |
| Enemy shot power % | 100 | |
| Covering fire | ON | |
| Covering fire accuracy % | 55 | |
| Enemy fire rate % | 100 | 100 = about every 2 to 4 seconds. |
| Seconds per turn | 6 | How often MZ's own turn end runs. |
| Party scale | 1.50 | Side view battlers are drawn at this scale behind the piles. |
| Shot SE, Enemy shot SE, Reload SE, Blocked by cover SE | Gun1, Gun2, Equip2, Damage4 | MZ's own sound effects, picked from your `audio/se` folder. No sounds ship with the plugin. |

## Compatibility

Sandbag Line extends three `Game_Action` methods (`itemHit`, `itemCri`, `makeDamageValue`, changing them only for its own
shots) and three `SceneManager` methods (`goto`, `isNextScene`, `isPreviousScene`, only to send a firefight troop to its
scene). Each keeps the original and calls it; none is replaced. In a battle that is not a firefight, all six simply call
the original.

It is a battle system for the battles it takes over, so do not point it and another battle system replacement at the same
troop. It was tested with MZ's stock battle system and stock database, on the MZ 1.10.0 core scripts.

- **Screen size.** The firefight is laid out on MZ's default 816 x 624 screen. On any other screen size the whole scene is
  scaled evenly to fit and centred, so nothing is cut off; mouse and touch aim follow the scaling.
- **Battler images.** The party is drawn from each actor's **side view battler** image (`img/sv_actors`), whichever battle
  view your game uses, so every actor who can fight needs one. Enemies use their usual battler images.
- **Words on screen.** The HUD words (ENGAGE, AREA CLEAR, RELOADING, WEAK, BLOCKED, MISS, the results rows and the help
  line) are English and fixed in the plugin. Names of actors, enemies and skills come from your database.

## Save data

One small, versioned record on `$gameSystem` (`_csafSandbag`): fights fought and won, shots, hits, weak point hits and the
last result. A save made before Sandbag Line was installed loads and starts a fresh record. A fight's own random draws come
from a seeded generator, never from `Math.random` (MZ's own damage variance and critical rolls stay MZ's).

## How it runs

- Measured in the engine with the plugin's frame gate, mid firefight with four enemies, every layer live: **28** draw
  calls per frame, **0** MZ windows drawn, **0.05** texture uploads per frame, display objects steady at 336, inside the
  gate's budgets of 60 draw calls and 0.5 uploads.
- The HUD cards redraw only when something on them changes (HP, ammo, the active member). Tracers, casings, sparks and
  numbers come from fixed pools made when the fight starts; nothing is created per frame.
- **Shot power 20 was set by measurement.** With MZ's stock party against stock troops 1 to 5, two seeds each and the
  built in demo aimer: at 35% a fight lasted a median 12.2 seconds, at 20% a median 24.7 seconds (9.3 to 49.5), at 12% a
  median 30.6 seconds. A player who misses and ducks takes longer. Raise it for shorter fights, lower it for longer ones.

## Credits

Made by Core Systems Asset Factory. The code and the drawn look (piles, crosshair, effects, HUD) were written by AI. The
two typefaces are third party, under the SIL Open Font Licence (see `LICENSE.txt`, section 10).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
