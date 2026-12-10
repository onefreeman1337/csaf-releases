# Saddle — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Saddle  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-10


---

# Saddle for RPG Maker MZ

Your party rides. Each character's riding sheet is drawn from the walking sheet it already has: the character sits
on a horse, pony, draft horse, warhorse or donkey drawn in code, in the coat and tack you choose, with a walk and a
gallop in all four facings. No new art, no riding sheets to draw.

The rider is the character's own standing frame of each facing. Its body above the hip sits on the saddle; its legs
hang down the mount's side in profile and part round the barrel seen from the front or behind. Whole pixels are moved,
never resampled or blended, so every rider keeps its own outline and colours. Each riding sheet is built once, in
memory, the first time it is needed, then reused. Your image files are never changed.

## Install

1. `PostureCore.js`
2. `SaddleCore.js`
3. `Saddle.js`

Copy all three into your project's `js/plugins` folder and turn them ON in the Plugin Manager in this order.
`PostureCore.js` is the same file Posture ships; if you own Posture, keep one copy. All the settings are on
`Saddle.js`; the other two files have none.

## Mounting

**Plugin commands:** **Mount up** and **Dismount** (the whole party), and **Set an actor's mount** (Actor, Body, Coat,
Tack).

**Script:** `Saddle.mount()`, `Saddle.dismount()`, `Saddle.isRiding()`.

Followers ride too, each on its own actor's mount. The party makes a small hop in place as it mounts and dismounts.
While mounted the party moves at the Riding speed (5 by default; walking is 4) and dashing adds 1, which with the
defaults makes the mounts gallop. Riding is saved with the game.

## Which mount

**Actor note:** `<saddle: pony, palomino, traveller>`

| | Choices |
| --- | --- |
| Body | `horse` `pony` `draft` `warhorse` `donkey` |
| Coat | `bay` `chestnut` `black` `grey` `white` `palomino` `dun` `pinto` |
| Tack | `leather` · `traveller` (saddlebags and a bedroll) · `parade` (a caparison and a plume) |

The words can come in any order and a missing word takes the Default mount. A donkey is drawn in grey, dun, black
or white only; any other coat gives it grey. The warhorse always wears its caparison and face plate. That makes 108
different mounts.

An actor with no note rides the Default mount (`horse, bay, leather`). With Vary coats by actor ON (the default), each
actor without a note gets a different coat, picked from its actor id, so a party is not four bays.

**During play:** the **Set an actor's mount** command, or `Saddle.setMount(4, 'draft pinto parade')`. It replaces
the actor's note and is saved with the game; `Saddle.setMount(4, null)` gives the note back.
`Saddle.mountOf(4)` returns the mount actor 4 rides, as `'body,coat,tack'`.

## No riding here

**Map note:** `<saddle: no riding>`. On such a map (indoors, a dungeon) the party walks; it is back in the saddle on
the next map that allows riding. Boats, ships and the airship take over as usual: in a vehicle nobody rides, and the
party is mounted again when it steps off.

## Riders that are not the party

**Event note:** `<saddle: warhorse, black, parade>`. The event's own character graphic rides that mount. Give the
event a move speed of 6 or more (or your Gallop at speed) and it gallops.

**Script:** `Saddle.setEvent(5, 'pony grey traveller')` gives event 5 a mount and `Saddle.setEvent(5, null)` takes it
away. This lasts while the player stays on that map and is saved with the game.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Default mount | `horse, bay, leather` | Body, coat and tack for an actor with no `<saddle>` note, in any order |
| Vary coats by actor | ON | Actors without a note ride the default body in a coat picked from their actor id |
| Riding speed | 5 | Move speed while mounted (4 = normal walking). Dashing adds 1 |
| Gallop at speed | 6 | A mounted character moving at this speed or faster gallops instead of walking |
| Hop on mount | ON | The party hops in place as it mounts and dismounts |
| Followers while riding | `ride` | `ride`: each follower rides its own mount. `hide`: only the leader is seen while mounted |
| Start mounted | OFF | A new game starts with the party already in the saddle |

A mount is longer than a tile, so riders following one another in a column overlap. If you would rather not see
that, set Followers while riding to `hide`.

## What works with what

- Normal 8-character sheets and `$` one-character sheets, any cell size: big-head chibis, standard 48 x 48 characters
  and 48 x 64 tall characters all ride. A taller rider gets a taller cell.
- Tested on all 96 stock MZ characters (Actor1-3, People1-4 and the SF sheets) and on CSAF's own sheets in three other
  drawing styles: every one of them seats on a mount and stays inside its cell, in every facing, walking and galloping.
- Characters that are a tile image, or whose standing frame is empty, keep walking.
- Building one riding sheet takes well under a tenth of a second, once per character and mount. During play Saddle
  reads no pixels and allocates nothing per frame.

**What it changes in the engine:** it extends `Sprite_Character.prototype.updateBitmap`, `characterBlockX`,
`characterBlockY`, `characterPatternX`, `patternWidth` and `patternHeight`; `Game_Player.prototype.refresh`,
`realMoveSpeed`, `getOnVehicle` and `getOffVehicle`; `Game_CharacterBase.prototype.animationWait`;
`Game_Follower.prototype.isVisible`; `Game_Event.prototype.setupPageSettings`; `Game_Map.prototype.setup`; and
`Game_Party.prototype.setupStartingMembers`. Each calls the original first, or falls through to it for a character that
is not riding. It adds `Game_Party.prototype.csafSaddle` and `csafRides` on characters. Its saved data is one small
record on the party.

## Terms

Commercial and non-commercial use in RPG Maker projects. Credit is appreciated, not required. Written with AI
assistance (see LICENSE.txt).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
