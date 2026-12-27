# The Kept Battle - Data-Driven ATB Battle Kit with Battle UI for Godot 4: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** The Kept Battle - Data-Driven ATB Battle Kit with Battle UI for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-12-27


---

# The Kept Battle - an active-time battle kit for Godot 4

A whole active-time battle in one node, with its look already designed: bell metal plates over frosted glass, dark ink
letters, a portrait turn rack, life bars and ticked breath pips, a command list that opens beside the hero, a foe banner,
key plates. The fight stands on a 12 by 6 cell field. **48 techs** for the party (and 6 for
the foes) each draw their own effect in code
(16 kinds in 9 element colours) over the cells they reach (13 shapes), and the cells are marked with a body, an edge and a
light. A tech that **hums** leaves its element ringing in the cells it struck; when a friend strikes those cells with
another element, the two ring a **chord** (8 of them) for more power, a status and a banner of its own.
12 statuses with icons, foes that pick from weighted tables, items. Everything a fight holds is JSON.

Made and tested with **Godot 4.7.2** under **Forward+** and **Compatibility**. Older 4.x versions were not run. Everything
is plain GDScript drawn with `_draw()`: there is no shader, no GDExtension and no frame sheet, and both renderers draw the
same picture.

## Install

1. Copy the folder `addons/kept_battle/` into your project's `addons/` folder. Keep the name: the data paths point at it.
2. There is no plugin to enable.

The fight is drawn for a **480 by 320** view at one pixel per pixel. Set your project's stretch mode to `viewport` (the
demo project does) or give the node your own `size` and `field_origin`.

To look around first, open the `godot/` folder of this download as a project and press Play. The demo is
`demo/demo.tscn`: the sample encounter, played.

| Key | What it does |
| --- | --- |
| Arrows | move in the command list, the tech list and the aim |
| Z or Enter | choose, strike; during an act, hurry it |
| X or Escape | back |
| Z or Enter on the defeat panel | the same fight again (`retry_on_defeat`; `battle_ended` has already been sent) |
| G (demo only) | the next painted ground: meadow, snow, flagstone, ash |

Z and X are read by their PLACE on the keyboard (physical keys), so on an AZERTY keyboard they are the keys marked W and X;
Enter and Escape work everywhere. A held arrow repeats in the lists and the aim. The battle takes a key only while it reads
one (a menu, a list, the aim, an act, the defeat panel): an idle, running or won fight leaves every key to your game.

## Use it

```gdscript
var battle := KeptBattle.new()
battle.encounter_path = "res://fights/bridge.json"   # your encounter, same shape as data/encounter_demo.json
add_child(battle)
var end: Array = await battle.battle_ended
print(end[0])          # "victory" or "defeat"
print(end[1])          # the spoils: {"xp": .., "gold": .., "drops": [..]}, empty after a defeat
```

With `autostart` off, call `battle.begin(encounter)` yourself with a Dictionary in the encounter file's shape (an empty
one reads `encounter_path`). A fight begun from a script before the node enters the tree is kept: autostart never replaces
it. Mouse and touch are not read; the keys go through the `ui_*` actions plus Z and X.

The fight is drawn one pixel per pixel inside `size`. Giving the node a bigger `size` and `field_origin` moves the plates
and the field apart but keeps every cell, letter and plate the same size; for a bigger picture in a 1080p project, use the
viewport stretch mode (as the demo does) or put the battle in a SubViewport. Scaling the node itself draws the effects'
lines and circles at screen resolution, so they no longer look like pixel art.

Signals:

- `battle_started`
- `turn_ready(unit: KeptUnit)`: a party member's gauge is full; its command list opens when no act is playing and no one
  before it in line is still choosing.
- `act_started(user: KeptUnit, tech_id: String)`: tech_id is "item" for every item used.
- `hit(target: KeptUnit, amount: int, kind: String)`: kind is "hit", "weak", "resist" or "crit" (a critical on a weak or
  resisting target says "crit"). It fires only for a blow that landed: heals, misses, wards and status ticks emit nothing.
- `chord_rung(chord_name: String)`
- `battle_ended(result: String, spoils: Dictionary)`

## KeptBattle fields

- `skin` (KeptSkin): every colour of the plates, bars, letters and cursor. Empty makes the bell metal default. Create a
  `KeptSkin` resource in the FileSystem dock to make your own; its groups are Metal, Glass, Ink, Meters and Select. A few
  colours stay fixed: in `kept_battle.gd` the red rim and glass of a foe's rack portrait, the damage numbers (cream, gold on
  a weakness, grey-blue on a resisted hit), their tags and shadows; in `kept_icons.gd` the twelve status icon colours. The
  effects take their colours from their element.
- `encounter_path`, `techs_path`, `statuses_path`, `chords_path`, `ai_path`: the five JSON files.
- `autostart`: begin the encounter as soon as the scene starts.
- `atb_mode`: `wait` (every gauge stops while a menu is open) or `active` (the foes keep coming).
- `battle_speed` (0.25 to 3.0): how fast the gauges fill and the acts play. A value set from a script is held inside that range.
- `draw_ground`: paint a ground under the field. Turn it off to fight over your own map or picture.
- `ground_look`: meadow, snow, flagstone or ash. Each is painted once per size and kept for every later fight: the first
  fight on a look starts up to a second and a half later on our test machine while it is painted (call
  `KeptGround.texture(look, Vector2i(size))` during a loading screen to paint it ahead). A ground bigger than 480 by 320 is
  painted in bigger pixels, so it costs the same. An encounter's `ground` wins over this field (the encounter names its own
  place); a look that is not one of the four paints the meadow with a warning.
- The node draws with the nearest texture filter unless you set its `texture_filter` yourself, so pixel art stays sharp.
- `size`: the area the battle draws in (480 by 320 by default).
- `field_origin`, `cell_size`: where the 12 by 6 cell field sits and how big a cell is (48, 104 and 32 by 22 by default).
- `hums_last` (seconds): how long a hum keeps ringing in its cells. A hum keeps time with the gauges: it runs down only while
  they fill (never during an act, and in `wait` mode never while a menu is open), and `battle_speed` speeds it like the rest.
- `luck_seed`: 0 rolls fresh luck each fight; any other number makes every roll of the dice repeat (hits, misses,
  statuses, the foes' choices, a gauge an encounter leaves out). The order of turns still follows the frames' real time
  and the player's keys, so a whole fight replays exactly only at a fixed frame rate with the same keys.
- `retry_on_defeat`: after a loss, Z (or accept) on the defeat panel starts the SAME fight again (the one `begin()` last
  started, from the file or your Dictionary), after `battle_ended("defeat")` has been sent; `battle_started` is sent again.
  Turn it off when your game handles a loss itself: the panel then shows no "Press Z" line and the battle takes no key.

`pose(opts)` holds one moment still (an act at a chosen instant, the menu, the tech list, the aim, the victory); the
preset scenes use it, and so can a title screen or a store picture. The options (`moment`, `user`, `tech`, `aim`, `t`,
`hums`, `focus`, `clock`, `seed`, `index`) are written above the function in `kept_battle.gd`; the moments are act, aim,
techs, menu, victory and rest (the fight standing still). A posed blow never defeats anyone: a foe it would defeat is
left on its last point of life, so the picture still shows whom it struck. In play the same blow defeats it. A posed heal first lowers the allies it reaches to under
half their life, so the picture shows life restored. The hums start as the ones the options name, and the posed act adds or
spends its own (a hum tech at its impact rings its cells; a chord spends the hums it strikes); life and statuses carry over
from the fight, so call `begin()` first for a fresh one. pose() on a lost fight (nobody of the party standing) warns and
draws nothing new.

The numbers: a blow's number carries a tag when its element or a critical moved it (`Weak!`, `Resisted`, `Critical`,
`Weak! Critical` or `Resisted Critical`); guard, marked, sunder and a chord change the number without a tag. A heal's number
is the life it restored, so a heal on a full ally reads 0; an item that only cures shows "Cured" (or its name, when there was
nothing to cure). A second word for the same figure in the same instant (a heal and the Regen it gave) rises one row higher.

The battle draws inside `size`, but an effect's wind-up or fall can start past its edge (a comet falls from above it). To cut
it off, put the battle under a Control with Clip Contents on.

## The encounter file

`title`, `ground` (a look name), and three lists:

- `party` and `foes`: `id`, `name`, `cell` [x, y] (x 0 to 11, y 0 to 5; the party stands on the left and faces right),
  `hp`, `bp` (breath, what techs cost), `atk`, `mag`, `def`, `spd`, `atb` (the gauge it starts with, 0 to 1; left out, a
  random start under 0.4), `techs` (ids; an id techs.json does not hold is left off with a warning), `art` (a picture
  path; its lowest opaque row stands on the cell, and its head
  becomes the portrait), `weak` and `resist` (element lists). Foes also take `ai` (a table name in ai.json), `xp`, `gold`
  and `drops` (names). A missing picture prints an error naming the path. A cell off the field is moved onto its nearest
  edge with a warning, and two figures on one cell print a warning (only the first can be struck while it stands). A row with
  no `art` fights but is not drawn, with a warning; a row that is not an object is skipped with a warning. A foe acts only
  from its ai.json table: a `techs` list on a foe row is kept on the unit but the AI does not read it.
- To carry a fight's results into the next one, give a row `hp_now` and `bp_now` (its life and breath at the start; left out,
  full). `level` is read onto the unit for your own scripts and changes nothing in the fight; the victory panel counts up
  each member's share of the experience ("+N exp"), and the kit keeps no running total (that is your game's).
- An encounter with no party or no foes prints an error and the node waits for the next `begin()`.
- `items`: `id`, `name`, `count`, `desc`, and any of `heal` (life), `breath` and `cure` (status ids).

## techs.json

Every tech: `id`, `name`, `element`, `fx` (the effect kind), `shape` {`type`, `size`}, `power`, `cost` (breath), `stat`
(atk or mag), `target` (foe, or ally, self or party for a tech that reaches the user's own side), `kind` (harm, heal or buff),
`desc`, and if you like `hum` (true) and `status` {`id`, `chance` 0 to 1, `turns`}. A tech with an unknown shape is skipped
with a warning; a shape written as a bare word (`"shape": "burst"`) is read as size 1 with a warning; an unknown fx draws as a
burst with a warning. `attack` always exists (a plain blow), even if your file leaves it out.

Shapes: `one` · `line` N cells straight on · `row` the whole row on the far side · `column` · `cross` N · `burst` N (a
diamond) · `square` N by N · `ring` N (the diamond's edge only) · `cone` N · `diag` N (the aimed cell and the four
diagonals out to N) · `all` foes · `self` · `party`.

Effect kinds: slash, lash, burst, bolt, shards, pillar, rain, vortex, quake, beam, petals, orbs, nova, chains, comet, sigil.
Each has a wind-up at the caster, a travel or a fall (pillar, sigil, quake and nova have none: they rise straight out of the
struck cells), an impact on every reached cell and an afterglow, and a figure a blow strikes lights in the effect's colour.

Elements and their colours: ember, rime, storm, stone, gale, tide, dawn, dusk, and steel for plain blows.

### The party's techs in the demo (48)

| id | name | element | shape | fx | breath | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| `ember_lash` | Ember Lash | ember | line 3 | lash | 4 | A whip of coals down a line of three. Hums: the ground keeps the fire for a while. |
| `cinder_burst` | Cinder Burst | ember | burst 1 | burst | 6 | Coals burst out of one cell into the four around it. |
| `kiln_pillar` | Kiln Pillar | ember | one | pillar | 7 | A column of kiln heat on one foe. |
| `flare_comet` | Flare Comet | ember | square 2 | comet | 9 | A burning stone falls on a square of four cells. |
| `hearth_sigil` | Hearth Sigil | ember | ring 1 | sigil | 5 | A ring of hearth runes round an empty cell: what stands beside it burns. |
| `wildfire` | Wildfire | ember | cone 3 | vortex | 8 | Fire that widens as it runs: a cone three cells deep. |
| `rime_shards` | Rime Shards | rime | line 4 | shards | 5 | Ice spikes break out of the ground down a line of four. Hums. |
| `frost_nova` | Frost Nova | rime | burst 2 | nova | 9 | A ring of cold rolls out two cells from where it lands. |
| `hailfall` | Hailfall | rime | square 3 | rain | 8 | Hail over a square of nine cells. |
| `ice_fetters` | Ice Fetters | rime | one | chains | 4 | Chains of ice on one foe: it always slows. |
| `snow_orbit` | Snow Orbit | rime | cross 1 | orbs | 6 | Five snowballs circle in, on a cross of five cells. |
| `frost_beam` | Frost Beam | rime | row | beam | 7 | A beam of cold across the whole row on the far side. |
| `thunderclap` | Thunderclap | storm | one | bolt | 6 | One bolt, straight down. |
| `fork_lightning` | Fork Lightning | storm | diag 1 | bolt | 8 | Lightning strikes a cell and forks to its four corners. |
| `static_field` | Static Field | storm | square 3 | sigil | 7 | A charged square of nine cells. Hums. |
| `spark_burst` | Spark Burst | storm | line 2 | burst | 5 | Sparks burst along two cells. |
| `storm_lance` | Storm Lance | storm | line 4 | beam | 8 | A lance of lightning straight through four cells. |
| `tempest` | Tempest | storm | all foes | vortex | 12 | A storm over every foe on the field. |
| `rockfall` | Rockfall | stone | one | comet | 7 | One great stone dropped on one foe. |
| `quake` | Quake | stone | row | quake | 9 | The ground breaks across a whole row. Hums. |
| `stone_spikes` | Stone Spikes | stone | cone 2 | shards | 6 | Spikes of stone in a short cone. |
| `boulder_toss` | Boulder Toss | stone | one | burst | 4 | A thrown boulder that bursts on one foe. |
| `earthen_ward` | Earthen Ward | stone | party | sigil | 6 | Every ally takes a ward: the next hit on them does nothing. |
| `fault_line` | Fault Line | stone | column | quake | 8 | The ground splits down one whole column. |
| `cyclone` | Cyclone | gale | burst 1 | vortex | 6 | A small whirlwind on a cell and the four around it. |
| `leaf_storm` | Leaf Storm | gale | square 2 | petals | 5 | A storm of cutting leaves over four cells. Hums. |
| `razor_wind` | Razor Wind | gale | line 3 | slash | 5 | Three cuts of wind down a line of three. |
| `updraft` | Updraft | gale | cross 1 | pillar | 6 | Columns of rising air on a cross of five. |
| `tailwind` | Tailwind | gale | party | petals | 6 | Every ally is hasted: their gauges fill half again as fast. |
| `gust_ring` | Gust Ring | gale | ring 2 | nova | 7 | A ring of wind two cells out, leaving the middle still. |
| `undertow` | Undertow | tide | line 2 | vortex | 5 | A pull of water along two cells: the drowned take more harm. |
| `tide_rain` | Tide Rain | tide | row | rain | 6 | Heavy rain on the whole far row. Hums. |
| `wave_lash` | Wave Lash | tide | cone 3 | lash | 7 | A wave that spreads into a cone three cells deep. |
| `bubble_orbs` | Bubble Orbs | tide | one | orbs | 4 | Five orbs of water close on one foe. |
| `maelstrom` | Maelstrom | tide | square 3 | nova | 9 | Rings of water over nine cells. |
| `spring_well` | Spring Well | tide | one | pillar | 5 | A column of clean water heals one ally. |
| `mending_light` | Mending Light | dawn | one | sigil | 5 | Heals one ally and leaves a slow mend. |
| `radiance` | Radiance | dawn | all foes | nova | 11 | Light breaks over every foe. |
| `sun_lance` | Sun Lance | dawn | line 3 | beam | 7 | A lance of sunlight through three cells. Hums. |
| `halo` | Halo | dawn | ring 1 | orbs | 6 | Orbs of light close on the four cells round one cell. |
| `dawn_chorus` | Dawn Chorus | dawn | party | pillar | 9 | Heals every ally a little and leaves a slow mend. |
| `judgement` | Judgement | dawn | column | pillar | 9 | Light falls down one whole column. |
| `hex_chains` | Hex Chains | dusk | cross 1 | chains | 6 | Black chains on a cross of five: the bound cannot use techs. |
| `soul_rend` | Soul Rend | dusk | one | slash | 6 | One cut that leaves a poison. |
| `night_veil` | Night Veil | dusk | line 3 | rain | 5 | Falling dark down a line of three: the veiled miss half their blows. Hums. |
| `grave_sigil` | Grave Sigil | dusk | burst 2 | sigil | 9 | A grave mark two cells wide. |
| `eclipse` | Eclipse | dusk | all foes | orbs | 11 | Dark orbs over every foe. |
| `shade_burst` | Shade Burst | dusk | diag 1 | burst | 6 | Shadow bursts on a cell and its four corners. |

### The foes' techs (6)

| id | name | element | shape | fx | breath | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| `club_swing` | Club Swing | stone | one | slash | 0 | A heavy swing at one. |
| `volley` | Volley | gale | line 2 | rain | 2 | Arrows down two cells. |
| `war_cry` | War Cry | ember | party | nova | 6 | Hastes every foe. |
| `cleaver` | Cleaver | stone | cone 2 | slash | 4 | A wide cut over a short cone. |
| `bog_hex` | Bog Hex | dusk | one | chains | 4 | A hex that poisons one. |
| `mend_kin` | Mend Kin | gale | one | petals | 5 | Heals one ally. |

## Hums and chords

A tech with `"hum": true` used by a party member leaves its element in every cell it reached for `hums_last` seconds (the
cell keeps a slow ring of its colour). When ANOTHER party member strikes a humming cell with a different element, and
chords.json names that pair, the chord rings: the strike's power is multiplied, the chord's status lands, the hums in those
cells are spent, and the chord's own impact is drawn in the hum's colours over the strike.

chords.json rows: `a`, `b` (the two elements, either order), `name`, `power` (the multiplier), `status` (an id) and `fx`
(the chord's impact kind).

| chord | elements | power | status | impact |
| --- | --- | --- | --- | --- |
| Firestorm | ember + gale | x1.6 | burn | vortex |
| Deep Freeze | rime + tide | x1.6 | chill | nova |
| Conduction | storm + tide | x1.7 | stun | bolt |
| Magma | stone + ember | x1.6 | sunder | quake |
| Twilight | dawn + dusk | x1.8 | marked | sigil |
| Thunderhead | gale + storm | x1.6 | stun | petals |
| Permafrost | rime + stone | x1.6 | chill | pillar |
| Black Water | tide + dusk | x1.6 | blind | rain |

## statuses.json

`id`, `name`, `kind`, `power`, `desc`. A status of kind `dot` loses `power` (a fraction of its holder's most life: 0.06 is
6 percent) at the start of each of its holder's turns and `hot` mends the same way; those two work for any id you add. The
others act by their id:

| id | name | what it does |
| --- | --- | --- |
| `burn` | Burn | Loses a little life at the start of each turn. |
| `chill` | Chill | Its gauge fills at half speed. |
| `stun` | Stun | Loses its next turn. |
| `poison` | Poison | Loses a little life at the start of each turn. |
| `regen` | Regen | Mends a little life at the start of each turn. |
| `haste` | Haste | Its gauge fills half again as fast. |
| `guard` | Guard | Takes half harm. |
| `sunder` | Sunder | Its defence counts for half. |
| `blind` | Blind | Misses half its blows. |
| `silence` | Silence | Cannot use techs. |
| `marked` | Marked | Takes a quarter more harm. |
| `ward` | Ward | The next hit does nothing. |

## ai.json

`tables`: a name to a list of rows `{tech, weight, target, when}`. A foe rolls among the rows it can afford by weight.
`target` is `random`, `nearest`, `lowest_hp` or `highest_hp`; `when` may hold `self_hp_below` (0 to 1), `target_hp_below`
(0 to 1: the row is chosen only when someone it could reach is below that share of life, so a healer never mends the
unhurt) and `chance` (0 to 1). A foe chooses its target when its gauge fills and chooses again when its act starts if that
target has fallen; its gauge empties when the act starts, so a foe waiting behind an open menu never takes two turns.
A foe whose `ai` names no table only attacks; a foe row with no `ai` uses `brute`; a row that is not an object is skipped;
a row naming a tech techs.json does not hold strikes as Attack, with a warning.

## The presets

The pack's 56 preset scenes are the same fight held at one moment each (`addons/kept_battle/presets/`). Open
one to see its moment held in the editor; press F6 and its tech PLAYS on the sample fight, then plays again every
`replay_every` seconds (3 by default). Each is a `kept_preview.gd` node with `tech_id`, `user_id`, `aim`, `moment`, `t`
(0 to 1 through the act), `hums` and `replay_every`. Run alone, a preset fills the window; instanced, it draws its 480 by
320 fight centred on its own position and replays the same way until you call its `csaf_preview()`, which holds the
moment. `presets/_stage.tscn` is the empty stage (the fight standing still, no tech) the pack's pictures are measured
against; it is not one of the 56.

- 48 techs, one scene each in `presets/techs/`: `ember_lash`, `cinder_burst`, `kiln_pillar`, `flare_comet`, `hearth_sigil`, `wildfire`, `rime_shards`, `frost_nova`, `hailfall`, `ice_fetters`, `snow_orbit`, `frost_beam`, `thunderclap`, `fork_lightning`, `static_field`, `spark_burst`, `storm_lance`, `tempest`, `rockfall`, `quake`, `stone_spikes`, `boulder_toss`, `earthen_ward`, `fault_line`, `cyclone`, `leaf_storm`, `razor_wind`, `updraft`, `tailwind`, `gust_ring`, `undertow`, `tide_rain`, `wave_lash`, `bubble_orbs`, `maelstrom`, `spring_well`, `mending_light`, `radiance`, `sun_lance`, `halo`, `dawn_chorus`, `judgement`, `hex_chains`, `soul_rend`, `night_veil`, `grave_sigil`, `eclipse`, `shade_burst`.
- 8 chords, rung, in `presets/chords/`: `chord_firestorm`, `chord_deep_freeze`, `chord_conduction`, `chord_magma`, `chord_twilight`, `chord_thunderhead`, `chord_permafrost`, `chord_black_water`.

## This pack and the free lite

The free lite (MIT) carries the same scripts with 10 party techs, 2 chords and 12 presets. This pack adds the other 38
party techs, 6 chords and 44 preset scenes, with their data rows. LICENSE.txt says which licence covers which files.

## The sample figures

The eight figures in `addons/kept_battle/samples/` come from our own sprite packs, made with AI image tools. They are there
so the sample encounter has people in it, and they live inside the addon so it works the moment the folder is copied; your
own pictures go in each unit's `art`, and the samples folder can be deleted once nothing points at it.

More packs, guides and free tools: https://csassetfactory.com/

The Kept Battle by Core Systems Asset Factory.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
