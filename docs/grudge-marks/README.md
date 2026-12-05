# Grudge Marks: healed scars on the enemies that come back, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Grudge Marks: healed scars on the enemies that come back, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-05


---

# GRUDGE MARKS

**Healed scars on the enemies that come back, for RPG Maker MZ.** v1.0.0. Part 2 of the Grudge volume.

Grudge Memory (part 1) remembers the enemy that beat the party, outlasted its escape or got away, and keeps the
strongest hits that enemy lived through. Grudge Marks draws them. When that nemesis returns, the blows it survived are
on it: drawn into its own battler image, where they landed, as healed scars. A blade leaves a seam, fire leaves smooth
glossy burn tissue, lightning leaves a pale fern. A scar from the last fight is pink and raised. Over the battles that
follow it fades pale and flat. As the nemesis climbs the ranks, its colours deepen and its outline darkens.

## What you need

**Grudge Memory 1.0.0** (`Grudge.js` and `GrudgeCore.js`), enabled. Marks reads Memory's record of each nemesis and
draws from it. Without Memory, Marks writes one warning to the console and draws nothing.

## What is in the box

| File | What it is |
| --- | --- |
| `js/plugins/GrudgeMarksCore.js` | The drawing: every scar, material and the rank grade as plain pixel operations. No engine code. |
| `js/plugins/GrudgeMarks.js` | The only file that touches the engine: bakes a returning nemesis's picture, the notetags, parameters and plugin commands. |
| `LICENSE.txt` | The licence. |
| `Readme_for_Users.md` | This file. |

The battlers in the store images (CSAF's own painted ogre, golem, armour, scarab, ooze and wraith, and the Deepwarren
kobolds) and the moonlit hall are demo art made for the pictures. They are not in the package. Marks draws on the
battler images your project already has.

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder.
2. Enable both in the Plugin Manager, with Grudge Memory, below your other battle plugins. The four Grudge files can go
   in any order: each one finds the others the first time it needs them.

That is all. Every nemesis Memory brings back now shows its scars.

## The scars

Memory records each hit by the name of its element in your database. Marks draws each family like this:

| The hit | Element names that count | The healed scar |
| --- | --- | --- |
| a blade | Physical, and any element not named below | a seam scar along a bowed line; on skin and shell, the suture marks it was closed with |
| a blow | earth, stone, rock, blunt, crush, impact | a mended fracture: a starburst of fine seams round a dimpled dent |
| fire | fire, flame, burn, heat, lava, inferno | a burn scar: smooth, glossy and mottled, with a raised rim |
| frost | ice, frost, cold, water, snow, freeze | frostbite at the edge of the body: pale and cool, the worst tips healed dark |
| lightning | thunder, lightning, electric, spark, storm, bolt | a pale fern of fine raised lines from a small puckered entry |
| poison | poison, venom, dark, shadow, blight, toxic, curse, death | a stained ring round a puckered pit, and the veins it spread through |

**What it is made of.** Each enemy heals as one of six materials. The scar takes its colour from the pixels it lands
on, so a green ogre's scars are a paler green and a red kobold's a paler red, never a colour painted on top.

| Material | How it heals |
| --- | --- |
| flesh (the default) | raised pale scar tissue, a fine seam, sutures |
| shell | pale healed chitin; poison leaves a chalky bloom and hairline crazing |
| stone | mortar: a recessed crack filled with pale, grained plaster |
| metal | repairs: a cut is a riveted weld, a burn a riveted patch plate, frost pits it, poison rusts it |
| slime | a milky cloud inside the jelly, soft edged |
| spirit | seams of cold light |

**Fresh and old.** A scar made in the last battle is pink and raised in the next one. It fades over the battles after
that, and after **Battles until a scar is old** (8 by default) it is pale and flat for good. Memory keeps six scars per
nemesis by default and lets the oldest heal away first.

**Where a scar goes.** On the creature's main surface (its skin, its plate, its stone) first, never on its painted
ground shadow and never outside its outline. A scar stays on the surface it landed on, so a burn on the skin does not
spread over the belt across it. The place is kept in the save, so the same creature carries the same marks every time
it returns, and healing its oldest scar does not move the others.

**Pixel art.** Marks measures the art's own pixel size (pixel art scaled up 2x to 4x) and draws the scars on that
grid, so each scar is made of whole art pixels in a few tones, never a soft smear.

**Rank.** With **Darker with rank** on, a nemesis at rank 2 or higher is drawn with deeper colour, darker shadows and an
outline darkened inward, a little more at each rank. Rank 1 is the battler as you drew it.

## Notetags (enemy note)

| Notetag | Effect |
| --- | --- |
| `<grudge material: metal>` | flesh, shell, stone, metal, slime or spirit. |
| `<Scathe Material: metal>` | The Scathe plugin's material tag is read too, so you set it once. |
| `<grudge marks: off>` | This enemy's nemeses show no marks (a boss with its own art, a ghost you want clean). |

## Plugin commands

| Command | Arguments | Effect |
| --- | --- | --- |
| Give a nemesis a scar | Nemesis id, Kind of scar, Size (0.2 to 1) | A story beat leaves its mark: the hero's blade across its face, a trap's burn. It is fresh from now on. In battle it shows at once. |
| Heal a nemesis's scars | Nemesis id, How many (0 = all) | Removes scars, oldest first: a healer, a ritual, a new body. In battle it shows at once. |

For both, Nemesis id 0 means the nemesis in this battle if one is here, otherwise the most renowned one alive. Memory's
own commands (Raise, Slay, Forget) work as before: a raised nemesis is drawn at its new rank the next time it appears.

## Parameters

| Parameter | Default | Notes |
| --- | --- | --- |
| Default material | flesh | For enemies without a material notetag. |
| Darker with rank | Darker | Untouched: every rank is drawn as rank 1. |
| Battles until a scar is old | 8 | 1 to 99. |

## Compatibility

Grudge Marks extends three methods of `Sprite_Enemy` (`initMembers`, `loadBitmap`, `update`) by keeping the original
and calling it, and replaces none of them. It gives `Sprite_Enemy` its own `destroy` (the class otherwise inherits
Sprite's), which calls the inherited one. It adds two methods of its own. It shows its baked picture only while the
sprite still shows the image the engine loaded, so a plugin that puts a different picture on the sprite keeps it. It
was tested with MZ's stock battle system only.

## Save data

Nothing of its own. The place of each scar is written into Memory's record (`$gameSystem._grudge`) the first time the
scar is drawn and saved with it. A save made before Marks was installed loads, and each scar gets its place the next
time its nemesis appears.

## How it runs

- A nemesis's picture is baked once, when its battle opens and its image has loaded, and again only when a plugin
  command changes its scars. Ordinary enemies are never touched.
- The battler image is read once, from a copy Marks makes. Your image files and RPG Maker's image cache are never
  changed. The baked picture is its own image, freed when the battle ends.
- Per frame, Marks does two number comparisons and allocates nothing. Measured in the engine: 120 frames after a
  bake, 0 more bakes and 0 more image reads.

## Credits

Made by Core Systems Asset Factory. The code was written by AI, and so is everything it draws: the scars are drawn by
that code. No text, image or sound file ships with it.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
