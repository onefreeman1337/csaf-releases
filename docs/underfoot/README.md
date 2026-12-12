# Underfoot — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Underfoot  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-12


---

# Underfoot: Battle Terrains

**Skills change the ground the fight stands on: the floor of your own battleback is re-painted as scorched, flooded,
frozen, overgrown, charged and 43 more, for RPG Maker MZ.** v1.0.0.

Cast a fire skill tagged `<Underfoot: scorched>` and the stone under the troop chars black, its joints glowing, embers drifting up. Cast a flood on
bare stone and the floor goes dark under shallow water, your own walls faintly mirrored in it. Frost crusts the same stone white; grass pushes up
through its cracks; a curse rots it violet. Underfoot does not lay a picture over your battleback: when a battle
starts it finds the FLOOR of the battleback you already use, reads its pixels once, and every ground is painted
from that floor's own colours, cracks and perspective. While a ground holds it changes the fight: element rates
rise and fall, many grounds hurt or heal everyone standing on them each turn, and two grounds that meet can clash (fire on
frost melts to a flood, water on fire boils to steam, light on dark cleanses both).

## What is in the box

| | |
| --- | --- |
| `js/plugins/UnderfootCore.js` | The table of 48 grounds in 8 families, their battle rules, the clashes, and the painter that re-colours a floor from its own pixels. No scene code. |
| `js/plugins/Underfoot.js` | The only file that touches the engine: notetags, parameters, plugin commands, the spreading floor layer, its moving effects and the ground emblem. |
| `Demo/img/battlebacks1/CSAF_RuinedHall.png` | A painted battleback to try it on. |
| `Demo/img/enemies/` and `Demo/img/sv_enemies/` | Three painted enemy battlers to stand on it (Golem, Wraith, Ooze), in both folders: MZ reads `enemies` in front view and `sv_enemies` in side view. |

## Install

1. Copy the two `.js` files into your project's `js/plugins` folder.
2. Enable both in the Plugin Manager, in either order: `Underfoot.js` finds `UnderfootCore.js` the first time it is
   needed.
3. Put a notetag in a skill's note, for example `<Underfoot: frost 4>`, and cast it in a test battle.

If `UnderfootCore.js` is missing, the first battle stops with the message **Underfoot needs UnderfootCore.js enabled**.

To try the demo art, copy the `Demo/img` folders into your project's `img` folder, give a troop's enemies the demo
battlers, and pick `CSAF_RuinedHall` as battleback 1 (battleback 2 empty) where MZ takes its battleback from: the
map's Battleback setting (Map Properties, Specify Battleback) for an encounter, or the Battle Test setting in the
Troops tab for a test battle. Troops themselves carry no battleback in MZ.

## How it plays

- **A skill or item lays a ground** when it is used in battle (`<Underfoot: scorched 3>`). The new ground spreads
  across the floor from the caster's side over about three quarters of a second, with a soft, ragged edge, while the
  old ground stays underneath until it is covered.
- **The ground emblem** in a corner shows the ground's name, a disc in its family's colour with the turns left
  written in it and marked as pips around it (∞ for a ground that lasts the whole battle), and a
  short line of its rules: the strongest element boost, the strongest cut and the HP change, for Scorched
  "Fire x1.5   Ice x0.5   -5% HP a turn", with element names from your database. A cast with its own
  `<Underfoot Rates>` or `<Underfoot HP>` shows those. The emblem can be moved or turned off.
- **Element rates:** while a ground holds, damage of each element it names is multiplied (Scorched: Fire x1.5,
  Ice x0.5). The rate multiplies whatever the target's own rate already is. A normal attack uses the attacker's
  attack elements; when it has several, the strongest ground rate among them applies.
- **HP each turn:** at the end of every turn each battler standing on the ground loses (or, on a healing ground,
  gains) a percentage of its max HP, both sides alike. Like MZ's own poison, it cannot knock anyone out unless
  **Knockout by Slip Damage** is ON in your System settings.
- **Turns:** a ground lasts its own default number of turns (the table below) unless the tag gives one, then the
  floor returns to normal with a battle log line ("The Scorched fades from the ground.").
- **Clashes:** a ground cast on another family's ground can turn into a third ground or cleanse both (table below).
- **Hazards** (caltrops, spikes, glyph mines) lie on one side of the floor only and hurt only that side.
- **Float:** a battler whose actor, class, equipment, enemy entry or state carries `<Underfoot Float>` is never
  touched by the ground or a hazard (it still gets the element rates: those belong to the skill, not the feet).
- Mist grounds also draw a low band of fog, haze, dust or smoke IN FRONT of the battlers' feet; Steam rises in
  plumes in front of the battlers instead. A Thunderhead drops a storm shadow across the floor. These bands and the
  shadow are drawn in front of the battlers, so they veil the battlers' lower half too (the ground itself is always
  drawn beneath them).

## Skill and item notetags

| Notetag | Does |
| --- | --- |
| `<Underfoot: frost 4>` | Lay Frost Crust for 4 turns. Without a number (`<Underfoot: frost>`) the ground's own default. Any key from the table below. |
| `<Underfoot: clear>` | Return the ground to normal (with the "fades" line). |
| `<Underfoot Hazard: spikes 3>` | Lay spikes on the targets' side for 3 turns (without a number: 3). Keys: `caltrops`, `spikes`, `glyphs`. |
| `<Underfoot Rates: fire x2, ice x0.5>` | With a lay tag: THIS cast's element rates instead of the ground's own. Element names from your database, or ids (`2 x1.5`). |
| `<Underfoot HP: -8%>` | With a lay tag: THIS cast's HP change per turn instead of the ground's own (`+4%` heals). |

The overrides last as long as that cast's ground. A clash ignores them: the ground it turns into uses its own rules.

## Other notetags

| Where | Notetag | Does |
| --- | --- | --- |
| Map note | `<Underfoot: bog>` | Every battle on this map starts on Bog for the whole fight. |
| Troop NAME | `Frozen Crypt <Underfoot: frost>` | That troop's fights start on Frost Crust for the whole fight (troops have no note box, so the tag goes in the name). A troop tag wins over a map tag. |
| Actor, class, weapon, armor, enemy or state note | `<Underfoot Float>` | The ground and hazards never touch this battler. |

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Show the ground emblem | ON | The ground's name, seal, turns left and rules line in a corner while it lasts. |
| Emblem corner | top right | top right or top left. |
| Emblem font | Palatino Linotype, Book Antiqua, Palatino, Georgia, serif | A CSS font list. No font file ships: a player without any of these sees their system's own serif. |
| Battle log lines | ON | A line in the battle log when the ground changes, clashes, a hazard is laid, or the ground ends. |
| Ground ends line | `The %1 fades from the ground.` | %1 = the ground's name. Empty = no line. |
| Side words | `the party,the enemy` | How hazard lines name the two sides. |
| Spread time (frames) | 45 | How long a new ground takes to spread across the floor (60 = one second, 1 to 240). |
| Floor line overrides | empty | For a single-image battleback whose floor line Underfoot finds in the wrong place: `Name:row` pairs, row in the image's own pixels, for example `Cave3:300, MyHall:330`. |

## Plugin commands

| Command | Does |
| --- | --- |
| **Lay a ground** (ground key, turns, spreads from) | Change the ground of the current battle from a troop event. Turns 0 = the ground's default, -1 = the rest of the battle. Spreads from: "the party's side" or "the troop's side" (where the new ground starts). |
| **Clear the ground** | Return the current battle's ground to normal. |
| **Lay a hazard** (hazard, side, turns) | Caltrops, spikes or glyph mines on the party's or the troop's side. |
| **Next battle starts on** (ground key, turns) | The next battle begins on this ground. Saved with the game and used once; 0 or -1 turns = the whole battle; an empty key cancels it. Wins over troop and map tags. |

## The 48 grounds

Element rates multiply damage of that element while the ground holds (the names resolve against the element names
in your own database, see Good to know). HP a turn is a percentage of each battler's max HP at the end of every
turn, for everyone standing on it, both sides. Turns is the default length when a tag gives no number.

**Fire**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `scorched` | Scorched | Fire x1.5, Ice x0.5 | -5% | 4 |
| `embers` | Embers | Fire x1.5, Ice x0.6 | -6% | 3 |
| `molten` | Molten Cracks | Fire x1.6, Ice x0.4, Water x0.7 | -8% | 3 |
| `ash` | Ashfall | Fire x1.2, Wind x1.3 | none | 4 |
| `wildfire` | Wildfire | Fire x1.7, Ice x0.3, Earth x0.8 | -10% | 3 |
| `brimstone` | Brimstone | Fire x1.4, Darkness x1.2 | -5% | 4 |

**Water**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `flood` | Shallow Flood | Water x1.5, Thunder x1.3, Fire x0.5 | none | 4 |
| `rainslick` | Rain-Slick | Water x1.3, Thunder x1.2, Fire x0.7 | none | 5 |
| `bog` | Bog | Water x1.3, Earth x1.3, Wind x0.7 | -3% | 4 |
| `deluge` | Deluge | Water x1.8, Thunder x1.4, Fire x0.3 | -4% | 3 |
| `spring` | Healing Spring | Water x1.3, Darkness x0.7 | +5% (heals) | 4 |
| `tide` | Tidewrack | Water x1.4, Earth x0.8 | none | 4 |

**Ice**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `frost` | Frost Crust | Ice x1.5, Fire x0.8 | none | 4 |
| `sheetice` | Sheet Ice | Ice x1.5, Thunder x1.2, Fire x0.6 | none | 4 |
| `snowdrift` | Snow Drift | Ice x1.4, Fire x0.7 | -3% | 4 |
| `rime` | Rime Spikes | Ice x1.4, Earth x1.2 | -6% | 3 |
| `permafrost` | Permafrost | Ice x1.7, Fire x0.5 | none | 5 |
| `hail` | Hail-Strewn | Ice x1.3, Wind x1.2 | -4% | 3 |

**Plant**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `grass` | Grass Rising | Earth x1.3, Fire x1.2 | +3% (heals) | 5 |
| `bramble` | Thorn Bramble | Earth x1.3, Fire x1.3 | -5% | 4 |
| `blossom` | Flower Carpet | Earth x1.2, Light x1.2 | +4% (heals) | 4 |
| `moss` | Moss | Earth x1.3, Water x1.2 | +2% (heals) | 6 |
| `roots` | Grasping Roots | Earth x1.5, Wind x0.8 | none | 4 |
| `fungal` | Fungal Ring | Earth x1.3, Darkness x1.2 | -3% | 4 |

**Storm**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `charged` | Charged | Thunder x1.5, Water x1.2 | -3% | 4 |
| `static` | Static Field | Thunder x1.3 | none | 5 |
| `fulgurite` | Fused Glass | Thunder x1.4, Earth x0.7 | none | 5 |
| `lichtenberg` | Lightning Scar | Thunder x1.5, Fire x1.1 | -5% | 3 |
| `magnetic` | Lodestone | Thunder x1.3, Earth x1.2 | none | 5 |
| `thunderhead` | Thunderhead | Thunder x1.6, Light x0.8 | -4% | 3 |

**Mist**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `lowfog` | Low Fog | Light x0.7, Darkness x1.2 | none | 4 |
| `sporehaze` | Spore Haze | Earth x1.2, Wind x1.2 | -4% | 4 |
| `miasma` | Miasma | Darkness x1.3, Light x0.8 | -6% | 3 |
| `steam` | Steam | Fire x1.2, Water x1.2 | -3% | 3 |
| `dust` | Dust Storm | Earth x1.3, Wind x1.3 | none | 4 |
| `smoke` | Smoke Pall | Fire x1.2, Light x0.7 | none | 4 |

**Light**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `hallowed` | Hallowed Ground | Light x1.5, Darkness x0.5 | +4% (heals) | 4 |
| `sunbeam` | Sunbeam | Light x1.5, Ice x0.8 | none | 4 |
| `prism` | Prism Floor | Light x1.3, Darkness x0.8 | none | 4 |
| `sanctum` | Gilded Seams | Light x1.3, Darkness x0.5 | +3% (heals) | 5 |
| `starfield` | Starfield | Light x1.4, Darkness x1.2 | none | 4 |
| `gilded` | Gold Leaf | Light x1.3, Earth x1.1 | +2% (heals) | 4 |

**Dark**

| Key | Ground | Element rates | HP a turn | Turns |
| --- | --- | --- | --- | --- |
| `cursed` | Cursed Rot | Darkness x1.5, Light x0.5 | -5% | 4 |
| `shadowpool` | Shadow Pool | Darkness x1.6, Light x0.6 | none | 4 |
| `voidcrack` | Void Cracks | Darkness x1.5, Light x0.7 | -4% | 3 |
| `bonefield` | Bone Field | Darkness x1.3, Light x0.8 | none | 4 |
| `blight` | Blight | Darkness x1.3, Earth x0.7 | -4% | 4 |
| `inktide` | Ink Tide | Darkness x1.6, Light x0.4 | none | 3 |
## When two grounds meet

A ground laid on a ground of the SAME family simply replaces it. A ground laid on another family's ground may clash;
these are all 16 clashes: 13 turn the floor into a third ground and 3 cleanse both. A clash keeps the new cast's
turns and writes its own battle log line.

| Cast this | on this | becomes | Battle log line |
| --- | --- | --- | --- |
| Fire | Ice | Shallow Flood (`flood`) | The frost melts into a flood! |
| Fire | Water | Steam (`steam`) | The water boils off as steam! |
| Fire | Plant | Wildfire (`wildfire`) | The growth catches fire! |
| Fire | Mist | normal ground (both cleansed) | The heat burns the mist away. |
| Water | Fire | Steam (`steam`) | The flames hiss into steam! |
| Water | Ice | Sheet Ice (`sheetice`) | The water freezes on the frost! |
| Ice | Water | Sheet Ice (`sheetice`) | The flood freezes solid! |
| Ice | Fire | Ashfall (`ash`) | The fire is smothered to ash. |
| Storm | Water | Charged (`charged`) | The water carries the charge! |
| Storm | Mist | Thunderhead (`thunderhead`) | The mist gathers into a thunderhead! |
| Plant | Water | Bog (`bog`) | The flood turns to bog. |
| Plant | Fire | Ashfall (`ash`) | The growth smothers the fire to ash. |
| Light | Dark | normal ground (both cleansed) | Light cleanses the ground. |
| Dark | Light | normal ground (both cleansed) | Darkness swallows the light. |
| Dark | Plant | Blight (`blight`) | The growth withers to blight. |
| Light | Plant | Flower Carpet (`blossom`) | The growth bursts into flower. |

Any other pair of families: the new ground replaces the old one.
## Hazards

A hazard lies on ONE side of the floor (the targets' side of the skill that laid it) and is drawn on that half only.
It adds to whatever the ground does, one hazard per side at a time.

| Key | Hazard | HP a turn | Battle log line |
| --- | --- | --- | --- |
| `caltrops` | Caltrops | -6% | Caltrops are scattered at the feet of %1! |
| `spikes` | Spikes | -8% | Spikes rise beneath %1! |
| `glyphs` | Glyph Mines | -10% | Glyph mines glow beneath %1! |

In the line, %1 is a **Side words** parameter: "the party" or "the enemy" by default.
## An example

A small fire-and-ice set, using your own skill numbers:

```
Fire skill "Scorch":       <Underfoot: scorched 3>
Water skill "Tidal Rush":  <Underfoot: flood 4>
Ice skill "Hoarfrost":     <Underfoot: frost 4>
Holy skill "Consecrate":   <Underfoot: hallowed>
Item "Caltrops":           <Underfoot Hazard: caltrops 3>
Armor "Featherboots":      <Underfoot Float>
```

Cast Scorch and the floor chars black: fire hits half again as hard, ice half as hard, and everyone on it loses 5%
of their max HP a turn. Cast Tidal Rush on that and the log reads "The flames hiss into steam!": the floor becomes
Steam, rising in plumes in front of the battlers. On bare stone Tidal Rush lays a Shallow Flood instead, and
Hoarfrost cast on that flood freezes it into Sheet Ice ("The flood freezes solid!"). Whoever wears the Featherboots
walks over all of it untouched.

## Good to know

- **Where the floor is.** With two battleback layers, the floor starts where battleback 2 turns see-through (the
  usual MZ layout puts the floor in battleback 1 and the walls in battleback 2). With one image, Underfoot finds the
  row where wall gives way to floor. If it picks the wrong row on one of your images, put that image in **Floor line
  overrides**. The painted floor covers the image from that row to the bottom edge.
- **It reads pixels once.** Each battleback is read once when the battle starts; nothing is read back from the
  screen during play (our in-engine test counts zero pixel reads over 300 frames of play). A new ground is baked
  one slice per frame (16 slices of the floor, then its marks) and then spreads, rather than in one big paint.
- **Element names.** The table speaks in element words (fire, ice, thunder, water, earth, wind, light, darkness).
  Underfoot matches each word to the element names in YOUR database (`Fire`, `Flame`, `Holy`, `Shadow` and the like
  all match), so a renamed element list still works. A word that matches nothing in a project that has renamed its
  elements is simply ignored, never pointed at the wrong element. In a per-cast `<Underfoot Rates>` tag you can also
  use your own element names or ids.
- **What a player sees.** In front view MZ's battle windows cover the bottom of the screen, so a player sees the far
  part of the floor, around the enemies' feet; the grounds are drawn to read there. Side view is the same: the
  status window covers the lower part of the screen there too. The store's side view picture hides the battle
  windows and the party to show the whole floor, which a player does not see.
- **Saving.** Only the **Next battle starts on** command writes to the save file (a small versioned record). A
  battle's ground ends with the battle.
- Front view and side view both work. Battle log lines and the default ground names are English: every log line is
  either a parameter or a line in the table at the top of `UnderfootCore.js`, where the names live too, and both can
  be translated there.

## Compatibility

RPG Maker MZ. Written against and tested in the engine's own scripts, version 1.10.0. No other plugin is required.

- Underfoot extends 9 engine methods by saving the original and calling it first: `Game_Troop` setup;
  `BattleManager` setup, startAction, updateTurnEnd; `Game_Action` applyGlobal, calcElementRate; `Game_Battler`
  regenerateAll; `Spriteset_Battle` createBattleback, createLowerLayer. It replaces none, and adds two methods of its
  own (`Game_Troop.underfoot`, `Game_Battler.underfootFloats`).
- The floor layer sits directly above battleback 2 and below the battlers, so plugins that draw battlers, damage
  pop-ups or battle windows draw over it as usual. The mist bands and the Thunderhead's shadow are the exception:
  they are drawn just in front of the battlers (below the windows), so they also darken or veil the battlers' feet.
- Plugins that replace the battleback with something other than MZ's two battleback images (animated or video
  backgrounds) give Underfoot no floor to read; the rules still apply and the floor stays as it was.
- Not yet tested with: VisuStella Battle Core, or other plugins that change element rates or end-of-turn regeneration.
  Underfoot multiplies the rate those plugins return and adds its own HP change after theirs.

## Credits

Core Systems Asset Factory. Every line of this plugin was written by AI, and so were its battle log lines; the demo
battleback and battlers were generated with AI image tools. See `LICENSE.txt`.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
