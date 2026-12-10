# Outfitter — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Outfitter  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-10


---

# Outfitter for RPG Maker MZ

What your actors wear, drawn on their own sprites. Equip the Iron Helm and the hero on the map wears an iron helm. Equip
the Feathered Hat, a Round Buckler or a Silk Cloak and the walking sprite, the followers and the side view battler
change with it. You draw nothing and you add no image files.

Outfitter reads each armour's database row (its equipment slot, the words in its name, its rank among the armours of
the same slot, the element it resists) and draws the piece to fit the character who wears it: every facing, every walk
frame, in that character's own outline colour and from the side their sheet is lit from. It measures the character's
head, neck, shoulders and body once, from the sheet the character already uses, so it works on the stock sheets and on
your own.

## Install

1. `OutfitterCore.js`
2. `Outfitter.js`

Copy both into your project's `js/plugins` folder and turn both ON in the Plugin Manager, OutfitterCore above Outfitter.
That is all: the stock database already dresses (22 head pieces, 10 shields and 2 cloaks in a new MZ project).

`Demo/img/characters/` holds two optional character sheets made for the store images (`CSAF_Townsfolk.png`, eight
townsfolk, and `$CSAF_Tall_Warden.png`). Copy them into your own `img/characters` folder if you want to try Outfitter on
them; they are yours to use in your game under the licence below.

## Where it draws

| Where | Who |
| --- | --- |
| The map | the party leader (the player) and every visible follower |
| The map | any event tagged `<outfitter actor: N>` that shows actor N's character image (cutscene stand-ins, a party at camp) |
| Side view battles | every actor's SV battler |
| The Equip screen | a framed mirror beside the face: the hero turns in it, and wears the highlighted item before you equip it |

A layer is drawn only while the sprite shows the actor's own image (the Character Image set in the database or by an
event). Change the image and Outfitter follows it.

The store images show the map and the mirror pane the Equip screen adds (cut out of the screen). Side view battlers were
checked in the engine on MZ's own battler
sheets: every actor wearing a drawn item is dressed, on a sheet the same size as the stock one, and the three lying-down
cells wear nothing.

## What it draws

**Head slot:** helm, horned helm, winged helm, cap, mail coif, hood, hat, feathered hat, pointed hat, turban, bandana,
circlet, crown.
**Shield slot:** buckler, round shield, heater, kite shield, tower shield. Bangles, bracelets and rings in the shield
slot draw nothing.
**Any slot:** a Cloak, Cape or Mantle (by name) hangs from the shoulders, over the figure's back when it faces away.
**Body armour, accessories and weapons are not drawn.** A Silk Cloak in the Body slot is still a cloak.

The form comes from the words in the name: "Iron Helm" is a helm, "Feathered Hat" a feathered hat, "Wizard's Hat" a
pointed hat, "Gold Crown" a crown, "Oak Kite Shield" a kite shield, "Royal Pavise" a tower shield, "Wooden Shield" a
round shield. A head piece whose
name names no form draws a helm (Heavy Armor type), a circlet (Magic Armor) or a cap; a shield whose name names no
form draws a heater, or a buckler when its armour type is a small shield.

**Material** comes from the name too: iron, steel, silver, gold, bronze, mithril, adamant, crystal, bone, obsidian,
dragon, wood, leather and chain, and the cloths: silk, wool, fur, velvet, linen and cloth. An unnamed metal climbs from
iron to steel, silver and mithril with the item's rank.

**Colour** of cloth comes from a colour word in the name (Crimson, Azure, Emerald, Violet, Black, White, Amber, Brown,
Orange, Grey and their synonyms; Ermine is white), else from the element, else from a muted dye chosen by the item.

**Rank** is the item's place among the armours of its slot by Defense, then price. Better items get rivets, trims,
crests, plumes, gems and gold or silver fittings.

**Element:** the element the item resists most (an Element Rate trait under 100%) colours its trims, gems and plumes.
An item that resists more than two elements is a ward against everything and shows none. With no trait, an element
word in the name counts (Frost Helm, Ember Hood, Storm Cap). A bare "Light" in a name is weight, not holiness:
"Holy" or "Sacred" makes it the light element.

## Note tags

**On an armour** (all optional):

| Tag | What it does |
| --- | --- |
| `<outfitter: off>` | draw nothing for this armour |
| `<outfitter form: kite>` | the form: helm horned winged cap coif hood hat feathered pointed turban bandana circlet crown buckler round heater kite tower cloak cape mantle |
| `<outfitter material: gold>` | iron steel silver gold bronze mithril adamant crystal bone obsidian dragon wood leather chain cloth silk wool fur velvet linen |
| `<outfitter dye: #883344>` | the cloth colour, as six hex digits |
| `<outfitter element: fire>` | fire ice thunder water earth wind light dark poison none |
| `<outfitter seed: anything>` | re-rolls the choices Outfitter made for this row: a helm's face guard, a pointed hat's tip, a shield's device, an unnamed metal or an undyed cloth |

An unknown form, material, element or colour is ignored, never guessed.

**On an actor:** `<outfitter dress: off>` never dress this actor. Use it for a character whose sheet already wears a big
hat or helmet: a second one drawn over it looks wrong.

**On an event:** `<outfitter actor: 3>` an event showing actor 3's character image wears actor 3's equipment.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Map Sprites | Dress them | draw what the party leader wears on the player's map sprite |
| Followers | Dress them | draw what each follower wears on their map sprite |
| Side-View Battlers | Dress them | draw what each actor wears on their side view battler |
| Equip Screen Mirror | Show it | the framed mirror beside the face on the Equip screen |
| Mirror Turn Frames | 48 | frames the hero faces each way in the mirror before turning (12 to 600) |

The mirror is drawn only when the Equip screen's status window is wide enough to hold it (80 by 100 pixels beside the
face; the stock layout has room).

## Plugin command

**Refresh Outfits:** redraw every dressed sprite. Use it after changing an armour's note in a running test, or after
swapping a character's image by script. Equipment changes made by events (Change Equipment) or the Equip menu (including Optimize and Clear) redraw by
themselves.

## Performance

Each outfit is drawn once, the first time a character appears wearing it: the character's sheet is read, the layers are
drawn onto a copy, and the copy is kept (up to 32 outfits). Every frame after that, Outfitter compares three numbers per
sprite and returns. On a map with sixteen dressed sprites in view (four in the party, twelve events), the engine gate
measured 12 draw calls a frame, no texture uploads and no window refreshes in steady play, and 300 frames of walking read
no pixels.

## Saves

Nothing is saved. Outfitter can be added to a game in progress or removed from one; saves made with it load without it.

## Compatibility

Outfitter extends `Sprite_Character.updateBitmap`, `Sprite_Actor.updateBitmap`, `Game_Actor.refresh` and three
`Window_EquipStatus` methods (`initialize`, `refresh`, `update`); each original is saved and called first. It never
changes an image file. A plugin that replaces the character sprite or the SV battler sprite with its own drawing will
hide the layers; a plugin that redraws the Equip screen's status window may cover or move the mirror (turn the mirror
off with the Equip Screen Mirror parameter).

Character sheets use MZ's standard layouts: eight characters to a sheet (12 by 8 cells) or a single character on a
`$` sheet (3 by 4 cells), and side view battlers of 9 by 6 cells.

## Known limits

- A character whose sheet already wears a large hat gets a second piece drawn over it: tag that actor
  `<outfitter dress: off>`.
- Long hair that sticks out sideways (a bun, a ponytail) can show beside a helm in the side facings.
- One piece per slot is drawn: the head slot, the shield slot, and one cloak.

## Also from Core Systems Asset Factory

**Arsenal** (https://csaf.itch.io/mz-arsenal) draws the weapon half: each weapon's own side view swing sprite, read
from its row in your weapons database.

## AI disclosure

Code: written with AI assistance. Graphics: the demo character sheets and the store images were produced with AI
assistance. No audio. No in-game text.

Copyright (c) 2026 Core Systems Asset Factory. See LICENSE.txt.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
