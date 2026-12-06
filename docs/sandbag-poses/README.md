# Sandbag Poses: shooter poses for Sandbag Line — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Sandbag Poses: shooter poses for Sandbag Line  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-06


---

# SANDBAG POSES

**Shooter poses for Sandbag Line, built from your own side-view battlers.** RPG Maker MZ. v1.0.0.

Sandbag Line turns a battle into a real-time cover shooter, and your party plays it with MZ's side-view motions: empty hands,
swinging at the air. Sandbag Poses gives every member a weapon and the poses a firefight needs. When each fight starts it reads
each member's OWN side-view battler image and builds a new pose sheet from it: ducked in cover with the weapon at the shoulder,
leaning out to aim, kicking back on every shot, looking down at an empty weapon, reloading, flinching from a hit, slumped when
hurt. The weapon is drawn into the fist and outlined in the sheet's own line colour, so it looks like part of your art. Sandbag
Line's muzzle flash, tracer and spent casing leave from the drawn weapon's own muzzle.

Nothing to draw and no image files to add. Change a member's battler image and the poses follow it.

**Sandbag Poses needs Sandbag Line**, the real-time cover shooter battle plugin it adds to. Sandbag Line is sold separately, in
the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library). On its own Sandbag Poses does nothing. It works with or without
Sandbag Cover.

## What is in the box

| File | What it is |
| --- | --- |
| `js/plugins/SandbagPosesCore.js` | The pose builder: it measures a side-view sheet (its cell, the figure, its line colour, the aiming hand), draws the nine weapon forms and builds the seven poses. Plain pixel work, no engine code. |
| `js/plugins/SandbagPoses.js` | The only file that touches the engine: it attaches to Sandbag Line's firefight scene, builds each member's sheet when a fight starts, picks the pose every frame, and holds the parameters. |
| `LICENSE.txt` | The licence. |
| `Readme_for_Users.md` | This file. |

No images, fonts or sounds ship with it. The weapons are drawn in code, into a copy of each member's own battler image, when
each fight starts. Your image files are never changed.

The party, the creatures and the fields in the store images are demo art made for the pictures; they are not in this package.
Your own battlers are what the poses are built from in your game.

## Install

1. Install Sandbag Line first: `SandbagCore.js`, `SandbagDraw.js`, `SandbagLine.js` and its `fonts` folder.
2. Copy `SandbagPosesCore.js` and `SandbagPoses.js` into your project's `js/plugins` folder.
3. Enable both in the Plugin Manager, beside Sandbag Line's three. Any order works: Sandbag Poses attaches to Sandbag Line when
   the game boots. We list them `SandbagCore.js`, `SandbagDraw.js`, `SandbagLine.js`, `SandbagPosesCore.js`, `SandbagPoses.js`
   (with Sandbag Cover's two anywhere in the list).

If Sandbag Line or `SandbagPosesCore.js` is missing, `SandbagPoses.js` prints one warning in the console naming the files it
needs, and does nothing else. Your battles stay as they were.

## The seven poses

Each pose has three frames. The pose is picked every frame from what Sandbag Line says the member is doing.

| Pose | When | What it looks like |
| --- | --- | --- |
| COVER | ducked behind the pile | your member's own breathing wait frames, the weapon held upright at the shoulder |
| AIM | rising out of cover and holding | your member's own forward motion, leaning out from the waist, the weapon swinging up to level as they rise |
| FIRE | each shot | the recoil: the upper body kicked back from the waist, the muzzle rising and settling |
| EMPTY | the magazine just ran dry | the weapon drops and the head bows to look at it |
| RELOAD | reloading in cover | upright at the shoulder, fresh ammunition rising from the off hand to the weapon, then seated with a spark |
| HURT | hit | your member's own flinch, the weapon knocked aside, the silhouette struck red on the first frame |
| LOW | in cover under the **Low HP share** | slumped from the waist, colours drained, the weapon drooping |

Casting, victory and down keep your member's own frames, untouched.

## The nine weapon forms

Each member's form comes from Sandbag Line's weapon kind, which it reads from the weapon TYPE's name in your database (the Types
tab). The note tag `<Sandbag Form: rifle>` on a weapon draws that form whatever its type is called.

| Form | Drawn as | Weapon types Sandbag Line reads as this kind |
| --- | --- | --- |
| gun | a pistol | Gun, Pistol, Revolver, Handgun, Blaster, Firearm |
| sidearm | a revolver | any type no other row names (Sword, Axe, Spear in MZ's stock list) |
| rifle | a scoped rifle, held out by the foregrip | Rifle, Sniper, Musket |
| shotgun | a pump shotgun, held out by the foregrip | Shotgun |
| auto | a submachine gun, held out by the foregrip | Machine Gun, SMG, Auto, Minigun, Gatling |
| crossbow | a crossbow | Crossbow |
| bow | a bow, held upright by the stave in cover | Bow, Longbow, Shortbow |
| bolt | a staff with a glowing orb | Staff, Wand, Rod, Sceptre, Tome, Book, Orb |
| thrown | throwing knives | Dagger, Knife, Throw, Shuriken, Kunai, Dart |

The reload shows each form's own ammunition: a magazine, a speed loader, a clip of rounds, shells, a crossbow bolt, an arrow, a
glowing charge, a knife.

## Finishes

Four finishes colour the drawn weapons: **steel**, **blued**, **brass** and **matte**. A finish changes colours, never shape.
The **Weapon finish** parameter sets every weapon; the note tag `<Sandbag Finish: brass>` on a weapon sets that one.

## Note tags

| Where | Tag | What it does |
| --- | --- | --- |
| Weapon | `<Sandbag Form: rifle>` | draw this form (gun, sidearm, rifle, shotgun, auto, crossbow, bow, bolt, thrown) |
| Weapon | `<Sandbag Finish: brass>` | this weapon's finish (steel, blued, brass, matte) |
| Actor | `<Sandbag Poses: off>` | keep this actor's own frames (for hand-drawn custom art) |
| Actor | `<Sandbag Poses>` | with **Use for** set to `tagged`, only actors with this tag get poses |

## Parameters

| Parameter | Default | Notes |
| --- | --- | --- |
| Use for | every | `every`: all members except those tagged `<Sandbag Poses: off>`. `tagged`: only actors tagged `<Sandbag Poses>`. |
| Weapon finish | steel | The finish of every weapon without a `<Sandbag Finish: x>` tag: steel, blued, brass or matte. |
| Low HP share | 25 | Below this percent of max HP a member in cover shows LOW. 0 turns LOW off. |
| Hit flash | ON | Strike the member's silhouette red on the first frame of HURT. |
| Low HP colour drain | ON | Drain the member's colours in LOW. |

## Script call

`SandbagPoses.state()` returns each member's name, whether they are posed, their form, finish, current pose and frame during a
firefight (read only), or `null` outside one.

## Your battlers

Sandbag Poses reads any standard MZ side-view battler sheet: 9 columns by 6 rows of motions, any cell size. It finds the figure,
its darkest line colour, and the aiming hand (the row where your member's own forward motion reaches furthest past their standing
frame), then draws the weapon there.

- **MZ's own actors.** Tested on the 40 side-view battlers a new MZ project ships with and 8 tall custom ones, with every one of the nine forms:
  every aiming frame keeps the muzzle inside the cell, and every shoulder pose keeps the whole weapon inside it.
- **Big heads and wide hats.** When a figure reaches the cell's edge, the aiming frames slide it right just far enough for the
  weapon to fit, the same amount on every aiming frame so it never jitters. A figure as wide as its cell holds the weapon further
  back along the forearm instead.
- **Hand-drawn custom art.** If you already drew your own weapon poses, tag that actor `<Sandbag Poses: off>`.
- **A sheet it cannot read** (not 9 x 6, or an empty standing frame) is skipped with one console warning naming the actor; that
  member keeps Sandbag Line's own frames.

## Compatibility

Sandbag Poses changes nothing outside Sandbag Line's firefight scene. It extends two methods of Sandbag Line's `Scene_Sandbag`
(`start`, `syncField`) and one function of Sandbag Line's rules (`step`), and it extends `Scene_Boot.prototype.start` to attach.
Each keeps the original and calls it. No MZ core method is replaced, and nothing is added to the save: a save file reads the same
with or without it.

- **Sandbag Line's duck.** Sandbag Line hides a ducked member behind the pile by cropping the figure. Sandbag Poses keeps that
  crop on every frame, so the poses duck exactly as Sandbag Line's own frames do.
- **Sandbag Cover.** Works beside it. Cover's piles, gauges and words draw as before.
- **Screen size.** Sandbag Line draws its firefight on an 816 x 624 stage and scales it evenly to your screen; the poses scale
  with it.
- **Battler images.** Each member's image is read once, when the fight starts, never during play.
- Tested with Sandbag Line 1.0.0 and Sandbag Cover 1.0.0 on the MZ 1.10.0 core scripts.

## How it runs

- Measured in the engine with the plugin's frame gate, mid firefight with all four members posed and Sandbag Cover's piles live:
  **28** draw calls per frame, **0** MZ windows drawn, **0.057** texture uploads per frame, display objects steady at **465**,
  inside the gate's budgets of 60 draw calls and 0.5 uploads.
- The pose sheets are built once, when each fight starts: one sheet of 7 poses x 3 frames per member, plus the three motions it
  keeps. Nothing is drawn during the fight.
- Every frame it only picks a cell on the member's sheet: no new objects, no drawing, no image reads.
- The muzzle flash, tracer and casing are moved, not re-made: Sandbag Line's own effects are re-anchored to the drawn muzzle the
  frame they appear.

## Credits

Made by Core Systems Asset Factory. The code and the drawn look (the nine weapon forms, four finishes, ammunition and the seven
poses) were written by AI. The poses are built from your own battler images.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
