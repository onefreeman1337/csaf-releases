# Clemency for Godot 4: Mercy Battles in 48 Styles — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Clemency for Godot 4: Mercy Battles in 48 Styles  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/godot-collection  
**Docs published:** 2026-12-16


---

# Clemency - a mercy battle system for Godot 4

A whole turn-based fight in one node, with mercy in it. FIGHT, TALK, ITEM and SPARE, a strike meter you stop by hand, moods that rise
as you talk, and foes you can let go. Your own enemy pictures are redrawn in one bit when the fight starts. **48 styles** set the place,
the box, the plates, the soul, the mood gauge, the meter and the letters.

Made and tested with **Godot 4.7.2** under **Forward+** and **Compatibility**. The test install also ran under Mobile with zero errors. Older 4.x versions were
not run. Everything is plain GDScript: there is no GDExtension and no shader, and both renderers draw the same picture.

## Install

1. Copy the folder `addons/clemency/` into your project's `addons/` folder. Keep the name: the styles and foes point at it.
2. There is no plugin to enable.

To look around first, open the `godot/` folder of this download as a project and press Play. The demo is `demo/demo.tscn`.

| Key in the demo | What it does |
| --- | --- |
| Q / E | the style before, the next style |
| F | the next sample foe |
| H | one to four heroes |
| M | the foes' turn: brace, or a small dodge game |
| R | begin again |
| a picture dropped on the window | that picture steps into the fight |

## Use it

Put a `ClemencyBattle` in your scene (it is a Control: size it like any other), then:

```gdscript
$Battle.style = Clemency.style("pinewood")
$Battle.begin([Clemency.foe("kitsune")], [ClemencyHero.make("Wren", 24, 9, 3)], [ClemencyItem.make("Warm bread", 10)])
var end: Array = await $Battle.battle_ended
print(end[0], ", ", end[1], " gold")   # "won", "spared", "fled" or "lost"
```

You can also fill `style`, `foes`, `heroes` and `items` in the inspector and leave `autostart` on. Arrows, Enter, Space and Escape
work through the `ui_*` actions; Z and X, the mouse and touch work too.

## Your own foes, without code

1. In the FileSystem dock: right click, Create New, Resource, `ClemencyFoe`.
2. Give it a name and drop any picture in `picture`. The file is never changed. It is redrawn in one bit at `height` dots tall.
3. Fill in its health, attack and defence, and the acts in its TALK list. Each `ClemencyAct` has a name, a change of mood (`mood`,
   -100 to 100) and the lines typed when it is tried. A foe with no acts gets three ordinary ones, and Check is always there.

At a mood of 100 a foe can be spared. So can a foe with a fifth of its health or less. `never_spare` turns both off.

Every `ClemencyFoe` field:

- `foe_name`
- `picture`: Any picture of yours. It is redrawn in one bit when the fight starts; the file is never changed.
- `height` (12 to 140): How tall it stands, in dots of the battle's grid (the whole screen is about 160 to 180 dots tall).
- `shows` (0.3 to 1.0): How much of the picture shows, from the top. Under 1 the foe is cut at the waist and rises from the foot of the scene, so a tall thin figure is drawn larger.
- `floats`: Hangs in the air instead of standing on the ground line.
- `max_hp` (1 to 9999)
- `attack` (0 to 999)
- `defence` (0 to 999)
- `gold` (0 to 9999): What the party is told it won if the foe is beaten or spared.
- `mood` (0 to 100): The mood it starts the fight in. At 100 it can be spared.
- `never_spare`: A foe that can never be spared.
- `acts`: The acts in its TALK list. Empty deals it three ordinary ones: one it likes, one it puts up with, one it hates.
- `check`: What Check says after its numbers.
- `spared_line`: Typed when it is spared. Empty types the battle's own line.
- `idle_lines`: One of these opens each turn. Empty uses ordinary lines.
- `weak_lines`: These take over when it is below a third of its health.
- `attack_lines`: One of these is typed when it attacks.

Every `ClemencyAct` field: `act_name`, `mood`, `lines`. In any line, `{name}` is the foe and `{hero}` is the hero.
Two foes of one name are listed as A and B when the player picks one.

## Heroes and items

One to four heroes. `ClemencyHero.make(name, health, attack, defence, strike = "cut")` builds one in a line. `strike` is the rhythm of
that hero's meter: `cut`, `flurry`, `heavy`, `aim`, `volley`, `combo`, `thrust`, `lash` or `tap` (one to four marks, from the left,
the right or both). When the fight ends, the health left is written back to `hero.hp`; set it to -1 to begin the next fight at full
health.

`ClemencyItem.make(name, heal, mood = 0, line = "")` builds an item. `mood` calms (or annoys) every foe at once. Items are used up in the
fight, your own list is not touched, and `items_left()` gives you what is still in the bag.

## The foes' turn

- `foe_turn = BRACE` (the default): a ring closes on the soul. Press as they meet: a perfect brace stops the blow, a near one halves it.
- `foe_turn = SIGNAL`: your own dodge game. The battle stops, sends `dodge_phase_started(foes, arena)` with the box's rectangle, and waits
  until you call `finish_dodge_phase(damage)`. `demo/mini_dodge.gd` is a small one to start from.

With our Barrage pack (bullet patterns for this very turn) the whole bridge is:

```gdscript
$Battle.foe_turn = ClemencyBattle.FoeTurn.SIGNAL
$Battle.dodge_phase_started.connect(func(_foes, arena):
	var attack: BarrageAttack = load("res://addons/barrage/attacks/ember_spiral.tres")
	var fit: Vector2 = arena.size / (attack.arena_size + Vector2(40, 40))
	var dodge := BarrageArena.new()
	dodge.position = arena.get_center()
	dodge.arena_scale = minf(fit.x, fit.y)
	dodge.show_label = false
	$Battle.add_child(dodge)
	dodge.open(attack)
	var result: Dictionary = await dodge.finished
	dodge.queue_free()
	$Battle.finish_dodge_phase(roundi(6 * result.multiplier)))
```

## ClemencyBattle

Fields:

- `style`: How it all looks. Clemency.style("id") gives you one of the 48.
- `heroes`
- `foes`
- `items`
- `autostart`: Begin with the foes and heroes above as soon as the scene starts.
- `foe_turn`
- `can_flee`: The player may run from this fight.
- `letters_per_second` (0 to 240): Letters typed a second; 0 shows a whole line at once.
- `dot_size` (0 to 12): Screen pixels to a dot. 0 picks a whole number from the node's size, so the picture is about 160 to 240 dots tall.
- `labels`: The words on the four plates.
- `luck_seed`: Same number, same luck. 0 rolls fresh luck every fight.

Signals: `battle_started`, `turn_started(hero)`, `command_chosen(hero, command, foe)`, `foe_talked(foe, act, mood)`, `foe_ready(foe)` (it
can be spared from now on), `foe_hurt(foe, damage)`, `foe_spared(foe)`, `foe_beaten(foe)`, `hero_hurt(hero, damage)`, `hero_down(hero)`,
`dodge_phase_started(foes, arena)`, `text_blip` (one letter was typed: play your sound here), `battle_ended(result, gold)`.

Methods: `begin(foes, heroes, items)`, `mood_of(index)`, `can_spare(index)`, `health_of(index)` (a hero), `foe_health_of(index)`,
`items_left()`, `finish_dodge_phase(damage, hero_index)`, `say(lines)` (type your own lines into the box), `set_mood(index, mood)`,
`confirm()` and `cancel()` (what Enter and Escape do), `pose(moment, line)` (hold one moment still for a title screen or a store picture:
`command`, `foes`, `acts`, `items`, `mercy`, `talk`, `strike`, `hit`, `brace`, `spared`).

The sums (damage, moods, the strike) live in `clemency_rules.gd` with no drawing in them.

## Redraw any picture in one bit

```gdscript
var struck := ClemencyRestrike.strike(my_texture, 72, ClemencyRestrike.Look.INK, Color.WHITE, Color.BLACK)
$Sprite2D.texture = ImageTexture.create_from_image(struck)
```

Six looks: `LINE`, `DITHER`, `INK`, `HATCH`, `SCAN`, `STIPPLE`. Busy art reads best in LINE or DITHER; a figure with a clear shape and a
face in INK. A pale creature with strong dark or red marks on its face also keeps its character best in INK or SCAN. Pictures with a
see-through background work best. If you change a texture in place, call `ClemencyRestrike.forget()`.

## Make your own style

Duplicate a `.tres` from `addons/clemency/styles/`, or call `Clemency.style("pinewood")` and change the copy. Every field:

- `ink`: Lines, letters and foes.
- `paper`: What everything is drawn on.
- `scene_ink`: The place behind the foes. Keep it between the ink and the paper so the foes stand out.
- `soul_color`: The soul: the cursor and the player's own heart.
- `mercy_color`: Mercy: a foe ready to be spared, its name and its full mood gauge.
- `health_color`: Health bars and damage numbers.
- `scene`: The place behind the foes, by name (ClemencyScenes.NAMES lists all 48).
- `air` (none, snow, rain, twinkle, embers, bubbles, leaves, fireflies, dust, static, petals, bats): What drifts through the air.
- `air_amount` (0.0 to 2.0): How much of it there is.
- `scene_seed`: Picks this place's own layout of stars, trees, bricks and so on.
- `layout` (classic, crown, ledger left, ledger right, sky, side, pillars, marquee): Where the box, the plates and the party stand.
- `frame` (single, double, heavy, notched, brackets, rivets, rope, chalk, scroll, thorns, film, round, brick, wave, gothic, circuit, stitch, pipes, greek key, bones): How the box's border is drawn.
- `plates` (box, tab, pill, keycap, tag, ribbon, underline, solid, medallion, brackets, ticket, shield): How the four command plates are drawn.
- `soul` (heart, diamond, drop, star, moon, flame, paw, key, leaf, skull, cat, eye, bolt, cog, flower, ghost): The shape of the soul.
- `gauge` (heart bar, hearts, face, thermometer, flower, moon, candle, cells): How a foe's mood is shown over its head.
- `meter` (eye, track, dial, pendulum, ring, bullseye, wave, jaws, skyline, tightrope): What the strike meter looks like. Every one of them plays the same strike.
- `foes` (line, dither, ink, hatch, scan, stipple): How foes are redrawn (see ClemencyRestrike.Look).
- `bold`: Strike every stem of the letters twice.
- `capitals`: Set every line of text in capitals.

`scene` takes a name from `ClemencyScenes.NAMES` (48). Keep `scene_ink` between `paper` and `ink`, so the foes stand out.

The catalogue: `Clemency.ids()`, `Clemency.ids_for_family(family)`, `Clemency.info(id)`, `Clemency.style(id)`, `Clemency.foe(id)`,
`Clemency.style_path(id)`, `Clemency.preview_path(id)`, `Clemency.FOES`.

## The 48 styles

Each one is a `.tres` in `styles/<family>/` and a fight you can play in `presets/<family>/`: open the scene and run it with F6.

**Underground** (6)

- `cellar` Cellar: classic screen, single box, box plates, heart soul, heart bar gauge, eye meter, foes in dither, dust in the air.
- `catacomb` Catacomb: crown screen, bones box, shield plates, skull soul, candle gauge, jaws meter, foes in dither, dust in the air.
- `mine` Mine: ledger left screen, rivets box, solid plates, key soul, cells gauge, track meter, foes in ink, dust in the air.
- `cave` Cave: classic screen, chalk box, underline plates, drop soul, thermometer gauge, pendulum meter, foes in dither, dust in the air.
- `sewer` Sewer: ledger right screen, pipes box, pill plates, drop soul, cells gauge, track meter, foes in dither, bubbles in the air.
- `vault` Vault: marquee screen, double box, medallion plates, cog soul, hearts gauge, dial meter, foes in dither, twinkle in the air.

**Wilds** (6)

- `pinewood` Pinewood: classic screen, round box, pill plates, paw soul, hearts gauge, ring meter, foes in ink, snow in the air.
- `meadow` Meadow: crown screen, stitch box, tag plates, flower soul, flower gauge, tightrope meter, foes in dither, petals in the air.
- `swamp` Swamp: sky screen, thorns box, underline plates, leaf soul, moon gauge, wave meter, foes in ink, fireflies in the air.
- `snowfield` Snowfield: classic screen, notched box, ribbon plates, flame soul, thermometer gauge, bullseye meter, foes in ink, snow in the air.
- `desert` Desert: side screen, greek key box, box plates, diamond soul, thermometer gauge, pendulum meter, foes in line, dust in the air.
- `seashore` Seashore: marquee screen, wave box, ribbon plates, drop soul, flower gauge, wave meter, foes in ink, twinkle in the air.

**Town** (6)

- `rooftops` Rooftops: pillars screen, brick box, box plates, cat soul, face gauge, tightrope meter, foes in ink, twinkle in the air.
- `market` Market: classic screen, rope box, ticket plates, leaf soul, hearts gauge, track meter, foes in ink.
- `library` Library: ledger left screen, double box, tab plates, eye soul, face gauge, eye meter, foes in dither, dust in the air.
- `theatre` Theatre: crown screen, heavy box, ribbon plates, star soul, face gauge, bullseye meter, foes in ink, petals in the air.
- `chapel` Chapel: classic screen, gothic box, shield plates, flame soul, candle gauge, pendulum meter, foes in dither, dust in the air.
- `clocktower` Clocktower: classic screen, rivets box, medallion plates, cog soul, cells gauge, dial meter, foes in line.

**Machine** (6)

- `terminal` Terminal: side screen, single box, brackets plates, bolt soul, cells gauge, track meter, foes in scan, static in the air.
- `circuit` Circuit: ledger right screen, circuit box, keycap plates, bolt soul, cells gauge, wave meter, foes in ink.
- `arcade` Arcade: marquee screen, heavy box, solid plates, ghost soul, hearts gauge, skyline meter, foes in ink, twinkle in the air.
- `radar` Radar: pillars screen, brackets box, brackets plates, diamond soul, thermometer gauge, ring meter, foes in scan.
- `reactor` Reactor: crown screen, pipes box, keycap plates, cog soul, thermometer gauge, dial meter, foes in dither, bubbles in the air.
- `neon_city` Neon City: classic screen, double box, underline plates, cat soul, heart bar gauge, skyline meter, foes in ink, rain in the air.

**Paper** (6)

- `newsprint` Newsprint: crown screen, single box, solid plates, heart soul, face gauge, track meter, foes in dither.
- `sketchbook` Sketchbook: classic screen, chalk box, tab plates, leaf soul, flower gauge, tightrope meter, foes in hatch, leaves in the air.
- `woodcut` Woodcut: classic screen, heavy box, shield plates, flame soul, moon gauge, pendulum meter, foes in scan.
- `blueprint` Blueprint: ledger right screen, brackets box, brackets plates, cog soul, cells gauge, dial meter, foes in line.
- `comic` Comic: classic screen, notched box, ribbon plates, bolt soul, hearts gauge, bullseye meter, foes in ink.
- `manuscript` Manuscript: sky screen, scroll box, tag plates, key soul, candle gauge, eye meter, foes in hatch.

**Dream** (6)

- `clouds` Clouds: classic screen, round box, pill plates, star soul, moon gauge, ring meter, foes in dither, twinkle in the air.
- `carousel` Carousel: crown screen, scroll box, ticket plates, star soul, flower gauge, bullseye meter, foes in ink, twinkle in the air.
- `candyland` Candyland: classic screen, stitch box, medallion plates, heart soul, hearts gauge, jaws meter, foes in ink, petals in the air.
- `moonlit_garden` Moonlit Garden: pillars screen, thorns box, tag plates, flower soul, flower gauge, tightrope meter, foes in line, fireflies in the air.
- `underwater` Underwater: marquee screen, wave box, pill plates, drop soul, thermometer gauge, wave meter, foes in ink, bubbles in the air.
- `aurora` Aurora: sky screen, double box, underline plates, diamond soul, moon gauge, ring meter, foes in ink, snow in the air.

**Dread** (6)

- `graveyard` Graveyard: classic screen, gothic box, box plates, skull soul, candle gauge, jaws meter, foes in dither, bats in the air.
- `asylum` Asylum: side screen, film box, keycap plates, eye soul, face gauge, eye meter, foes in dither, static in the air.
- `blood_moon` Blood Moon: classic screen, thorns box, shield plates, moon soul, moon gauge, pendulum meter, foes in ink, bats in the air.
- `eyes` Eyes: ledger left screen, brackets box, underline plates, eye soul, face gauge, eye meter, foes in line.
- `web` Web: crown screen, rope box, tab plates, ghost soul, candle gauge, jaws meter, foes in hatch, dust in the air.
- `static` Static: marquee screen, film box, solid plates, bolt soul, cells gauge, skyline meter, foes in ink, static in the air.

**Myth** (6)

- `olympus` Olympus: classic screen, greek key box, ribbon plates, star soul, heart bar gauge, tightrope meter, foes in ink, twinkle in the air.
- `dragon_lair` Dragon Lair: classic screen, notched box, shield plates, flame soul, thermometer gauge, jaws meter, foes in ink, embers in the air.
- `shrine` Shrine: pillars screen, bones box, tag plates, flower soul, flower gauge, ring meter, foes in ink, petals in the air.
- `ruins` Ruins: crown screen, rivets box, ticket plates, leaf soul, hearts gauge, track meter, foes in ink, leaves in the air.
- `storm_castle` Storm Castle: ledger right screen, brick box, box plates, bolt soul, heart bar gauge, dial meter, foes in ink, rain in the air.
- `cosmos` Cosmos: sky screen, circuit box, pill plates, star soul, moon gauge, wave meter, foes in dither, twinkle in the air.

## The 24 sample foes

One picture each from our own sprite packs, with acts and lines of their own: `mimic`, `myconid`, `eye_tyrant`, `cave_slime`, `warren_rat`, `stone_warden`, `kobold_shaman`, `roper`, `giant_bat`, `harpy`, `cockatrice`, `wyrmling`, `sentinel`, `crystal_golem`, `magma_crab`, `knight`, `kitsune`, `kappa`, `ember_drake`, `snap_plant`, `great_dragon`, `carrion_crow`, `tomb_spider`, `skeleton`. They are in
`addons/clemency/foes/`. They are there to play with; your game should bring its own.

## Speed

The first picture of a fight redraws each foe and draws the place, which takes a moment (under a second on our test machine); the
result is kept. After that a 1920 x 1080 fight with four foes and four heroes averaged under 12 ms a frame under Forward+ and under
12 ms under Compatibility on the same machine. The picture is redrawn at most thirty times a second.

## Good to know

- The letters are our own 5 x 9 pixel face: plain Latin, digits and common marks. Accented Latin letters lose their accent; other
  scripts show an empty box.
- One to four foes and one to four heroes. A fifth is left out.
- There is no sound in the pack. The signals above are the places to play yours.
- If the node is shown through a scaled parent, keep that scale a whole number or the dots will not all be the same size.

## AI disclosure

This pack is AI-generated: the code, the styles, the places and the words were written by an AI, and the sample foe pictures come from
our own AI-made sprite packs. See LICENSE.txt.

Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
