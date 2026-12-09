# Arsenal — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Arsenal  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-09


---

# Arsenal for RPG Maker MZ

**Every weapon in your database swings its own battle sprite.** In stock MZ the picture an actor swings in a side-view
battle comes from the weapon TYPE (the Attack Motions table in the Database's System tabs), so the starting Hand Axe and the legendary axe
from the last dungeon swing the same grey axe. Arsenal draws each weapon its own sprite from what your database already
says about it. No new art and no image files to manage.

## What it reads

| From the weapon's row | What it decides |
| --- | --- |
| Weapon type (its name under Database > Types) | the family: dagger, sword, axe, spear, flail, blunt, whip, staff, claw, glove, bow, crossbow, gun |
| Words in the weapon's name | the form (Rapier, Katana, Scimitar, Claymore, Halberd, Trident, Lance, Bardiche, Labrys, Recurve, Arbalest, Musket, Blunderbuss, Crook, Wand ...) and the material (Wood, Stone, Bone, Bronze, Iron, Steel, Silver, Gold, Mithril, Adamant, Crystal, Obsidian, Dragon) |
| Size words in the name | Short, Small, Little, Mini or Light draws it smaller; Long, Great, Giant, Grand, Huge, Heavy or War draws it bigger |
| Attack Element trait | the element painted onto it (Fire, Ice, Thunder, Water, Earth, Wind, Light, Darkness), with a matching swing trail |
| Attack State trait naming Poison | the poison look |
| An element word in the name (Flame, Frost, Storm, Sea, Holy, Shadow, Venom ...) | the element, when there is no Attack Element trait |
| ATK among weapons of the same type | one of five ranks: plain metal at the bottom, gold fittings and a gem at the top, and a little longer at each rank |

Names in Japanese are read too (剣, 刀, 槍, 斧, 弓, 杖, 炎, 氷, 雷 and more).

Thirteen families and fifty-six forms. A weapon whose name names no form gets one of its family's plain forms, picked
from the weapon's own id and name, so the same weapon always draws the same way.

The sprite is in MZ's own weapon format: three 96 x 64 frames for the motion your Attack Motions table plays for that
type (swing, thrust or missile), so the actor's pose and the weapon stay in step.

## Installing

Copy the two files into `js/plugins` and add them in the Plugin Manager in this order, top to bottom:

1. `ArsenalCore.js`: reads the row and draws the sprite
2. `Arsenal.js`: the parameters and the battle

Turn side-view on (Database > System 1 > Side-view). Weapon sprites only exist in side-view battles; this is how MZ
works, with or without Arsenal. That is all: every weapon is drawn in the next battle.

## Parameters (Arsenal.js)

| Parameter | Default | Meaning |
| --- | --- | --- |
| Mode | Every weapon | "Every weapon" draws all of them. "Tagged only" draws only weapons with an `<arsenal>` note tag. |
| Swing trail | Draw | A short trail behind the swing frame, tinted by the element. |
| Element marks | Draw | Flame, rime, sparks, drips and the like on elemental weapons. |
| Outline colour | #1c161e | The outline around every weapon, as #rrggbb. |

## Weapon note tags (all optional)

- `<arsenal: off>` keep the stock picture for this weapon.
- `<arsenal form: katana>` choose the form instead of reading the name. A form the weapon's family does not have is
  ignored, and the name is read as usual.
- `<arsenal material: mithril>` choose the material.
- `<arsenal element: fire>` choose the element: none, fire, ice, thunder, water, earth, wind, light, dark, poison.
- `<arsenal seed: anything>` pick different details (plain form, guard, pommel, grip) for the same weapon.
- `<arsenal>` draw this weapon when Mode is "Tagged only".

A weapon whose name names no metal and that carries an element is drawn in silver, so the element is its only colour.

## Actor note tags (optional)

MZ hangs every weapon sprite at one place on the actor: where MZ's own battlers hold their hands. Battlers drawn with
their hands somewhere else hold the air. A grip tag in the Actor's note moves the weapon, in pixels, for each of the
three frames of the attack motion, so the grip sits in that battler's hand. It moves any weapon sprite, Arsenal's or
MZ's own.

- `<arsenal grip: x0,y0 x1,y1 x2,y2>` for every attack motion, one x,y pair per frame.
- `<arsenal grip swing: x0,y0 x1,y1 x2,y2>` for one motion only: swing, thrust or missile. It beats the line above.
- `<arsenal grip: x,y>` one offset for every frame.

Negative x moves the weapon left (toward the enemy), negative y moves it up.

## What it leaves alone

- A weapon whose note has a `<Weapon Image: n>` tag from another plugin keeps that plugin's picture.
- A weapon type whose Attack Motion image is "None" stays empty, as in stock MZ.
- Your image files: never touched. Each sprite is drawn in memory the first time it is needed and reused after that.
  The party's weapons are drawn as the battle starts.

## Plugin command

**Refresh weapon sprites** forgets every drawn weapon, so the next attack draws it again from the current data. Use it
after you change weapon data while the game runs.

## Script calls

- `Arsenal.bitmapFor($dataWeapons[5])` the weapon's three frames as one 288 x 64 Bitmap, or null when Arsenal skips the
  weapon.
- `Arsenal.specOf($dataWeapons[5])` what Arsenal read from the row (family, form, material, element, rank).
- `Arsenal.gripOf($gameActors.actor(1))` that actor's grip offsets for its current weapon's motion, or null.

## The demo art

`Demo/img/sv_actors/` holds four side-view battler sheets (CSAF_Knight, CSAF_Mage, CSAF_Ranger, CSAF_Cleric, in MZ's own
9 x 6 layout of 64 x 64 cells), and `Demo/img/battlebacks1/CSAF_Courtyard.png` with
`Demo/img/battlebacks2/CSAF_Curtainwall.png` is a courtyard battleback. The animated battle in the store images was taken
with them. Copy them into the same folders of your project to use them. The weapons in the store images are Arsenal's
own drawings of database rows; you do not need the demo art for Arsenal to work.

The demo battlers hold their hands higher than MZ's own, so the store images give each of their actors these three
lines in the Actor's note (worked out from where the demo art draws each hand):

```
<arsenal grip swing: -4,-2 5,-15 8,-1>
<arsenal grip thrust: -16,4 5,-4 5,-4>
<arsenal grip missile: 4,-2 2,-2 2,-2>
```

## Compatibility

Arsenal replaces nothing. It extends four engine methods, each calling the original: `Sprite_Weapon.prototype.setup`,
`Sprite_Weapon.prototype.loadBitmap`, `Sprite_Weapon.prototype.updateFrame` and `Scene_Battle.prototype.start`.
A grip tag sets the weapon sprite's x and y; a plugin that also moves `Sprite_Weapon` should not be used with a grip tag
on the same actor.
Plugins that draw weapons their own way (their own sprite class instead of `Sprite_Weapon`) will not show Arsenal's
sprites. Put the two files below any core-engine plugin in the Plugin Manager.

Tested in RPG Maker MZ's own runtime (the `rmmz_*.js` scripts) in a side-view battle, with the stock database and with a
larger demo database. It has not been tested with every third-party battle plugin; if one clashes, tell us on the store
page.

## Written with AI assistance

The code, the demo art, the store images and the cover were produced with AI assistance.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
