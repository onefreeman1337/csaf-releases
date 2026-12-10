# Hereafter — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Hereafter  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-10


---

# Hereafter for RPG Maker MZ

Your own characters come back as ghosts, shades and the possessed. Hereafter re-draws the walking sheet and the face
each character already has into one of twelve forms: the pale ghost whose legs fade into a drifting wisp, the shadow
person with two lit eyes, the drowned, the burned, the possessed, the lantern wraith and six more. It re-draws the
pixels rather than tinting the sprite: the figure is measured, its pupils are found in its head, and the form is drawn
onto it pixel by pixel. On the map each
form floats, flickers, twitches or trails an afterimage in its own way, and any ghost can vanish into motes, gather out
of them again, or lunge at the screen.

Each re-drawn sheet is built once, in memory, the first time it is needed, then reused: opening the menu, fighting a
battle or loading a save on the same map re-draws nothing. Your image files are never changed and Hereafter ships no
image files of its own.

## Install

1. `HereafterCore.js`
2. `Hereafter.js`

Copy both into your project's `js/plugins` folder and turn them ON in the Plugin Manager. They work in either order.
All the settings are on `Hereafter.js`.

## The twelve forms

| Word | Form | What it looks like |
| --- | --- | --- |
| `pale` | Pale ghost | lifted to its own lightest tones, a cool rim, legs gone to a drifting wisp |
| `shadow` | Shadow person | a solid silhouette with two lit eyes |
| `drowned` | The drowned | water dark, wet hair hanging over the face, drops beneath it |
| `burned` | The burned | charred, edges eaten away, cracks still glowing, embers over the head |
| `possessed` | The possessed | drained to a grave grey, veins crawling over the skin, eyes lit red, a crimson aura, a twitch |
| `lantern` | Lantern wraith | hooded, the face lost in the dark, a lantern held at the side |
| `frozen` | The frozen dead | ice blue, rime on every top edge, frost across the body, short icicles wherever an edge hangs free (hair tips, hands) |
| `plague` | Plague pale | sallow and blotched, sunken eyes, a sickly halo, flies at the head |
| `static` | Static ghost | a ghost on a bad signal: scanlines, torn bands, snow, a cold screen glow |
| `photo` | Old photograph | sepia and grain, a paper margin, torn across |
| `mirror` | Mirror twin | every hue turned to its opposite, a glass halo, walking the other way round |
| `bone` | Bone shade | the outline in light over a dark body, a ribcage glowing through; a skull on its face portrait |

## Events

Put a note on the event, or a Comment on the event page (so one page can be a villager and the next their ghost):

```
<Hereafter: pale>
<Hereafter: shadow, through>
<Hereafter: drowned, solid>
```

`through` lets this ghost pass through walls whatever the parameter says; `solid` never lets it. An unknown word is
reported in the console and the event still shows as the pale ghost, so a typo never leaves a plain villager.

## Actors (the party, the menus and the message box)

**Actor note:** `<Hereafter: bone>` gives the actor that form from the start. The actor shows it on the map as the
player or a follower, and their face shows it in the message box, the menus and the battle status window.

**During play:** the **Set form** command with Target `Actor`. Form `(none)` turns them back, and that choice is kept
over the note.

**A face's eyes found in the wrong place?** Give them yourself, in face-cell pixels (an MZ face cell is 144 x 144):
`<Hereafter eyes: 50,62,92,62>` on the actor.

**One message only:** put `\HA[shadow]` anywhere in the message text and that message's face is drawn in that form.
The code itself is never printed.

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set form** | Player, a follower, this event, an event by ID, or an actor: any form, or `(none)` to turn back. With Materialise ON the new form gathers out of motes instead of appearing at once |
| **Vanish** | The character dissolves into motes of its own colour and is gone. It is still there, unseen: it can still be touched and still blocks the way unless it passes through walls |
| **Materialise** | The character gathers out of its motes where it stands |
| **Lunge (jump scare)** | A character in a form swells toward the screen and flares, then settles (about 24 frames) |

Vanish and Materialise take Frames (blank = the parameter, held between 1 and 600) and can wait for completion; they
work on any character, ghost or not. Lunge only moves a character that is in a form. A target that is not there (an
event ID that does not exist, a hidden follower) is skipped without an error. Everything the commands set is saved with
the game.

## Parameters

| Parameter | Default | What it does |
| --- | --- | --- |
| Ghosts pass through walls | OFF | The spectral forms (pale, shadow, lantern, static, photo, bone) walk through walls. A note's `through` or `solid` wins |
| Ghost motion | ON | Float, flicker, twitch and sway on the map, each form its own way. OFF = the re-drawn sheet only |
| Afterimages | ON | A fading copy trails the pale ghost, the shadow person, the mirror twin and the bone shade when they move |
| Re-draw faces | ON | An actor in a form shows that form in the message box, the menus and the battle status window too |
| Vanish / materialise time | 45 | Frames a ghost takes to vanish or gather (60 = one second) |

A spectral ghost standing inside a wall is drawn at about half strength while it passes through.

## What works with what

- Normal 8-character sheets and `$` one-character sheets, any cell size: big-head chibis, standard 48 x 48 characters
  and 48 x 64 tall characters. All four facings and every step are re-drawn.
- Tested on all 96 characters of the stock MZ sheets Actor1-3, People1-4, SF_Actor1-3 and SF_People1-2, and on 19
  CSAF characters in three proportions (townsfolk, big-head chibi and 48 x 64 tall): every one comes back as twelve different pictures with twelve
  different outlines, and no frame is ever erased. Faces were tested on the stock Actor1-3 faces and 16 CSAF faces.
- Map sprites, and faces in the message box, the menus and the battle status window. Battle sprites are not changed.
- A character whose graphic is a tile image keeps its tile; an event with no graphic draws nothing.
- Re-drawing happens the first time a character appears in a form, one character per frame at most, so a map full of
  ghosts settles over a few frames instead of stalling one. Until its sheet is ready a ghost is not drawn, so the plain
  villager never shows in its place. Apart from that one-time re-draw, Hereafter reads no pixels and allocates nothing
  per frame during play. Up to 24 re-drawn faces are kept at a time.

**What it changes in the engine:** it extends `Game_Event.prototype.setupPage`, `Game_CharacterBase.prototype.isThrough`
and `update`, `Spriteset_Map.prototype.createCharacters`, `Sprite_Character.prototype.updatePosition` and `updateOther`,
`Window_Message.prototype.drawMessageFace` and `Window_Base.prototype.convertEscapeCharacters`; each always calls the
original. Two are conditional: `Sprite_Character.prototype.updateBitmap` shows the re-drawn sheet for a character in a
form and calls the original for every other character, and `Window_Base.prototype.drawFace` draws the re-drawn face for
a face in a form (with MZ's own placement) and calls the original for every other face. It gives `Sprite_Character` its
own `destroy`, which removes the motes and then calls the inherited one. It adds `Game_Actor.prototype.hereafterForm`.
Its saved data is one small record on each character a command touched, and the form an actor was given in play.

## Terms

Commercial and non-commercial use in RPG Maker projects. Credit is appreciated, not required. Written with AI
assistance (see LICENSE.txt).


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
