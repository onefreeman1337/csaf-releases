# Metamorph — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Metamorph  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-20


---

# Metamorph: 40 Drawn Transformations for RPG Maker MZ

**A change of form is drawn for you. Metamorph takes the picture that is on the screen and the picture that comes next,
and computes the sequence between them.** You add no animation and no extra image. v1.0.0.

It works in four places, each with one line in a note box:

| What | Where | Example |
| --- | --- | --- |
| An actor or an enemy takes a form while it has a state | state | `<metamorph: enemy 12 style flame>` |
| An enemy becomes another one at a share of its HP | enemy | `<metamorph: enemy 12 at 50% style engulf>` |
| An actor evolves for good, with its own scene | actor | `<evolve: actor 12 at level 16>` |
| An event changes its image on the map | plugin command | **Change event image** |

MZ's own event command *Enemy Transform* is drawn as well.

## What is in the box

| | |
| --- | --- |
| `js/plugins/MetamorphCore.js` | The drawing half: the 40 styles. Knows nothing about RPG Maker. |
| `js/plugins/Metamorph.js` | The half that touches the engine: notetags, parameters, plugin commands, the evolution scene. |
| `Demo/img/enemies/` | Seven painted enemy battlers. |
| `Demo/img/sv_actors/` | Four side-view party sheets. |
| `Demo/img/faces/CSAF_Faces.png`, `Demo/img/battlebacks1/CSAF_RuinedHall.png` | Eight portraits and a battleback. |
| `Readme_for_Users.md`, `LICENSE.txt` | This file and the licence. |

The demo art is yours to use in your own games, commercial ones included, under `LICENSE.txt`. The walking animals and the
foxes of the evolution scene in the store pictures are not in this download.

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder and turn both on in the Plugin Manager. Any order works.
2. Open a state and write `<metamorph: enemy 2 style flame>` in its Note box.
3. Give the state to somebody in battle.

To see all 40 styles on your own art, put the plugin command **Style viewer** in an event: the party leader changes into
any enemy of your database.

Tested on RPG Maker MZ 1.10.0, the runtime the test suite runs. Earlier versions are untested.

## 1. Forms by state

In the note of a **state**. While a battler has the state, it looks like this:

| Words | Do |
| --- | --- |
| `enemy 12` | Looks like enemy 12. An actor in side view shows the enemy's image, mirrored. |
| `actor 7` | An actor takes the battler, the walking image and the face of actor 7. |
| `battler "Wolf"` | A side-view sheet for an actor (`img/sv_actors`), an enemy image for an enemy. |
| `walk "Beasts" 3` | A walking image on the map. The number is the place in the sheet, 1 to 8. |
| `face "Beasts" 3` | A face. Same numbering. |
| `style flame` | How it changes: one of the 40 ids below. |
| `back frost` | How it changes back. Without it: the same style. |
| `color #aa3311` | The colour of the effects (`colour` works too). |
| `size 60%` | How large an enemy's image stands in an actor's place. Without it, images taller than the **Tallest form of an actor** parameter are brought down to it. |
| `skills 10 11` | While it lasts, the actor has only these skills. Their skill types appear as battle commands. |
| `learn 10 11` | While it lasts, these skills as well. |

Any order, as many as you need: `<metamorph: enemy 12 style flame back frost skills 10 11>`.

- **Changing back is automatic.** When the state ends, the change back is drawn: by turns, by damage, by an item, at the
  end of the battle, or because the actor fell.
- **Strength, speed and resistances** of the form are ordinary traits on the state.
- **Several such states at once:** the one with the highest priority in the database decides.
- **Another form for one actor.** In the note of the **actor**: `<metamorph 20: enemy 5 style egg>`, where 20 is the
  state. One "Beast" state can so be a wolf for one hero and a bear for another.
- **Enemies** can have the state too: a polymorph spell is a skill that adds it.
- **On the map**, a form with a walking image (`actor` or `walk`) is drawn on the leader or the follower.
- **In front view** the party has no battlers, so the change is drawn on the actor's face in the status window. Name a form
  that has a face there: `actor 7`, or `enemy 12 face "Beasts" 3`. With `enemy 12` alone the style is played on the face the
  actor has, and that face stays.

## 2. Enemies that change by HP

In the note of an **enemy**: `<metamorph: enemy 12 at 50% style engulf>`. When its HP is at 50% or less and nobody is
acting, it becomes enemy 12, as with MZ's Enemy Transform: name, image, stats, actions and drops are those of enemy 12.

| Words | Do |
| --- | --- |
| `at 50%` | The share of HP, 1 to 99. Without it: 50%. |
| `hp points` | It keeps the HP points it has. This is what MZ does, and the default. |
| `hp share` | It keeps its share of the bar. |
| `hp full` | The new form starts with a full bar. |
| `art` | Only the image changes: it stays the same enemy. |

Write several tags for several steps, or give the new form its own tag. The tags of the enemy it started as go on counting,
and each step is taken once in a battle. MZ's own Enemy Transform starts the list anew. An enemy that is brought
from above the mark to 0 HP by one blow falls; it does not change.

## 3. Evolution

In the note of an **actor**:

| Tag | Does |
| --- | --- |
| `<evolve: actor 12 at level 16>` | Becomes actor 12 at level 16. |
| `<evolve: actor 12 if switch 4>` | Becomes actor 12 when switch 4 is on. Both conditions can stand in one tag. |
| `<evolve: actor 12>` | Only by the plugin command **Evolve actor**, for example from an item's common event. |
| `style egg`, `color #f2c84b` | Inside the tag: how the scene looks. |
| `keep name` | Inside the tag: the name stays. A name the player typed always stays. |
| `<evolve art: picture Name>` | The picture the scene shows for this actor, from `img/pictures`. |
| `<evolve art: enemy 5>` | Or the image of an enemy. Without either: the side-view battler, else the walking image, else the face. |

The evolution scene opens on the map as soon as no event is running. The player can hold Cancel to stop it; the game asks
again at the next level. The new form may have its own `<evolve>` tag, so lines of three or more are one tag each.

**It stays the same party member.** Its ID, level, share of the way to the next level, learned skills, HP share and
equipment stay. Battler, walking image, face, class, nickname, profile and traits become those of the new actor, and it
learns the skills of the new class up to its level. Equipment the new class cannot wear goes back to the party's items.
Events that ask for "actor 3" still mean this actor after it evolved.

## 4. The 40 styles

| Id | Family | What the players see |
| --- | --- | --- |
| `pulse` | Light | The two outlines pulse into one another, faster and faster, in light. |
| `pillar` | Light | A column of light climbs over the figure and thins away. |
| `starburst` | Light | The figure folds into one bright star, and the new one opens out of it. |
| `echo` | Light | Outlines leave the old figure like rings on water, and close in on the new one. |
| `prism` | Light | The image parts into red, green and blue copies that cross and rejoin. |
| `cocoon` | Shell | Silk winds up the body into a cocoon, which splits and falls open. |
| `egg` | Shell | An egg closes around the figure, rocks, cracks across and hatches. |
| `crystal` | Shell | Facets of crystal grow over the body, then pop off one by one. |
| `stone` | Shell | The body sets to stone, is re-cut in five blows, and the stone falls away. |
| `ribbon` | Shell | A satin ribbon winds around the body from the head down, then unwinds. |
| `flame` | Element | Fire takes the body from the feet, and the new form steps out of it. |
| `frost` | Element | A block of ice closes over the figure; the shape changes inside, and it shatters. |
| `bolt` | Element | Four bolts strike, the figure flashes like a photograph negative, and the last one brings the new form. |
| `tide` | Element | Water climbs to the crown, the shape changes under it, and the water falls away. |
| `leaves` | Element | A whirl of leaves thickens until nothing shows, then blows clear. |
| `sand` | Element | The figure blows away in grains and the wind piles up the new one. |
| `engulf` | Shadow | The shadow at its feet climbs over the figure, opens its eyes, and sinks back. |
| `inkbloom` | Shadow | Ink is dropped into the picture, blooms to a black figure, and is washed out. |
| `mirror` | Shadow | A tall mirror slides across the figure, and what it leaves behind is the other one. |
| `tendrils` | Shadow | Dark vines climb the body, close into a knot, and let go. |
| `eclipse` | Shadow | A black moon crosses the figure with its crown of light, and the shadow keeps the old form. |
| `panels` | Machine | The picture is cut into plates that flip over, corner to corner. |
| `scanline` | Machine | A scanner reads the old form down to a wire figure, and prints the new one back up. |
| `pixels` | Machine | The picture breaks into blocks that fly apart and lock together as the new one. |
| `beam` | Machine | The figure is drawn up into threads of light, and the new one rains down into place. |
| `blueprint` | Machine | The figure is reduced to a technical drawing, re-drawn, and built from the ground up. |
| `ruffle` | Beast | Fur stands up along the whole outline and runs over the body in waves. |
| `swell` | Beast | The body swells in four heaves, veins alight, each one closer to the new shape. |
| `shed` | Beast | The old skin splits down the middle and is pulled off to both sides. |
| `claws` | Beast | Three strokes of a claw tear the picture open, and the new form stands behind it. |
| `bristle` | Beast | Spikes burst out of the body on every side, then draw back into the new one. |
| `wings` | Sacred | Two great wings fold around the figure and open again. |
| `halo` | Sacred | A ring of light passes down the body; above it stands the new form. |
| `petals` | Sacred | A great flower closes to a bud around the figure and blooms. |
| `runes` | Sacred | Two seals open above and below, and columns of signs run between them. |
| `glass` | Sacred | The figure turns to stained glass, its panes are changed one at a time. |
| `puff` | Comic | A cartoon cloud bursts out, and little puffs float off it. |
| `spin` | Comic | Round and round, too fast to see, and somebody else comes to a stop. |
| `squash` | Comic | Squashed flat as a coin, held, and up it springs as someone else. |
| `taffy` | Comic | Pulled like taffy until it is one long soft strand, and it springs back as somebody else. |

Without `style`, the **Default style** parameter decides. Its `auto` reads the new form's name (a "Fire Wolf" takes
`flame`) and otherwise picks a neutral one.

Every style works between images of any two sizes. Each uses two of MZ's own sound effects; set **Sound volume** to 0 if
your project no longer has them.

## Parameters

| Parameter | Default | Does |
| --- | --- | --- |
| Default style | auto | See above. |
| Speed (%) | 100 | 25 to 400. At 100 a change takes 80 to 140 frames, between 1.3 and 2.3 seconds. |
| Sound volume | 80 | 0 to 100. |
| Draw Enemy Transform | ON | Draws MZ's own Enemy Transform and any other change of an enemy's image in battle. |
| Tallest form of an actor | 180 | In pixels, for enemy images on actors. 0: no limit. |
| Mirror enemy art on actors | ON | An enemy image faces the other way on the party's side. |
| Evolve on the map | ON | OFF: only by the plugin command. |
| Player may stop it | ON | Holding Cancel stops an evolution. |
| Text: start, done, stopped, how to stop | English | The four lines of the evolution scene. `%1` is the actor's name, `%2` the new form's. |
| Font | a list of system fonts | The font of the evolution scene. `game` uses your project's font. No font ships. |
| Background colour | #1a2040 | Of the evolution scene. |
| Music effect | Fanfare1 | Played when the new form stands there. |

## Plugin commands

| Command | Does |
| --- | --- |
| Change enemy form | In battle: an enemy of the troop becomes another one, drawn. **What changes** (everything, or the image only), **HP after the change**, style and colour. |
| Change event image | On the map: an event gets a new walking image, drawn. The event can wait until it is over. |
| Evolve actor | On the map: opens the evolution scene. **New form** empty uses the actor's tag. |
| Style viewer | All 40 styles on your own art. |

For scripts: `Metamorph.isPlaying()`, `Metamorph.evolve(actor, actorId)` (evolves without the scene) and
`Metamorph.refresh()` (after a script changed a note box).

## Good to know

- The battle waits while a change plays. Commands, damage and the next action come after it.
- If a tag has a word it does not know, names nobody, or names an enemy or actor that does not exist, a playtest says so in
  the console (F12).
- Each change is one mesh with one shader: it adds at most two draw calls. No pixel is read while it plays. The test suite
  counts both.
- In a save file there are only plain numbers: which actor an actor became, and the level at which an evolution was
  stopped.
- The effects are drawn in pixels of 1 to 3 screen pixels, depending on the size of the figure.
- Not included: battlers for the new forms (the art is yours), capturing or storing monsters, and changes of shown
  pictures.

## Compatibility

Every engine method Metamorph touches is saved and called through; none is replaced. While a change is on the screen, the
sprite that changes does not swap its own image, and while an actor shows an enemy's image, its frame is the whole image
instead of a battler cell. It extends `Game_Actor` `battlerName`, `characterName`, `characterIndex`, `faceName`, `faceIndex`, `skills`, `skillTypes`, `refresh`, `clearStates`, `actor`, `setup`; `Game_Party` `addActor`; `Sprite_Actor` `updateBitmap`, `updateFrame`, `updateMotionCount`; `Sprite_Battler` `updateVisibility`; `Game_Enemy` `transform`, `battlerName`, `battlerHue`; `BattleManager` `updatePhase`; `Sprite_Enemy` `updateBitmap`; `Spriteset_Battle` `isBusy`, `createLowerLayer`; `Spriteset_Base` `update`, `destroy`; `Window_BattleStatus` `update`; `Sprite_Character` `updateBitmap`, `updateFrame`, `updateVisibility`; `Spriteset_Map` `createLowerLayer`; `Game_Interpreter` `updateWaitMode`; `Scene_Map` `update`; `Game_Switches` `onChange`; `Scene_Boot` `start`.

Plugins that replace the battler sprites (animated battlers, VisuStella Battle Core) are untested with it. It works in Turn
Based and Time Progress battles (Active and Wait), in side view and front view.

## Credits and licence

Written by AI (code and drawing logic) and published by Core Systems Asset Factory. The demo battlers, party sheets, faces
and battleback were generated with AI image tools. See `LICENSE.txt`.

Credit is appreciated, never required: "Metamorph: 40 Drawn Transformations, for RPG Maker MZ"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
