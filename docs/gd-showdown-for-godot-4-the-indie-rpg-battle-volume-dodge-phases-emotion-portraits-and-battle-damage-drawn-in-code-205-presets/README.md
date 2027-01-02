# Showdown v1.0.0, the indie RPG battle volume (Barrage, Sentiment and Tether, Scathe + 12 encounters): Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Showdown v1.0.0, the indie RPG battle volume (Barrage, Sentiment and Tether, Scathe + 12 encounters)  
**Engine:** Godot 4  
**Docs published:** 2027-01-02


---

# Showdown for Godot 4

**The indie RPG battle volume: four addons, 205 presets, one Godot 4.7 project.** Version 1.0.0 · Core Systems Asset Factory

Showdown puts the battle screen of a story-driven indie RPG into your game: a dodge phase where the player moves a soul
through the enemy's attack, portraits that show how each hero feels, a cord between two heroes that knots and strains, and
damage drawn into the enemy's own sprite as its HP falls. Three finished addons and one new layer that joins them:

| part | folder | what it does | presets |
| --- | --- | --- | --- |
| **Barrage** | `addons/barrage/` | bullet-hell dodge phases: 48 attacks drawn in code, each with a damage multiplier from the hits taken | 48 attacks |
| **Sentiment and Tether** | `addons/sentiment_tether/` | emotion portraits (frames, marks and a wash on your own portrait art, 4 feelings x 3 rungs x 4 styles) and relationship cords between two portraits (8 materials x 6 conditions) | 48 + 48 |
| **Scathe** | `addons/scathe/` | battle damage drawn into your own sprites: cuts, cracks, scorch, rime, shock, blight and acid on 7 materials, the whole body wearing down at each HP band | 49 |
| **Showdown** | `addons/showdown/` | NEW: one router that joins the three (a dodge phase moves HP, feelings and the bond; a feeling sets a strike's damage; a strike marks the enemy), a small battle loop, and 12 worked encounters | 12 encounters |

Each part works alone and ships with its own Readme in `docs/` (`Barrage_Readme.md`, `Sentiment_and_Tether_Readme.md`,
`Scathe_Readme.md`); its demo paths point at `godot/demos/<part>/`, where this volume keeps each part's demo. The router and
ShowdownBattle work with any of the three present: a missing part is one warning naming it, and the steps that need it are
skipped (with no arena, the foe's turn passes and moves nothing). The 12 shipped encounters use all three.

## Install

Copy the folder of each part you want from `godot/addons/` into your project's `addons/` folder, keeping the folder names
(each part finds its own files by that path). None needs a plugin enabled. Set up each part as its own Readme says: a
BarrageArena where the dodge phase plays, a Scathe node as the child of the enemy's Sprite2D, a SentimentLayer as the child of
each portrait, a TetherCord2D between two portraits.

## The router: Showdown in your own battle scene

Add a **ShowdownRouter** node and point its NodePaths at the parts. It finds each one by what it can do (its methods), never by
its class, so it needs none of the others installed.

```gdscript
@onready var router: ShowdownRouter = $ShowdownRouter

func _on_hero_attacks(hero: int) -> void:
	var r := router.strike(hero, "Fire")       # the feeling wheel sets the damage; Scathe draws a scorch into the enemy
	print(r["damage"], " damage, band ", r["band"])

func _on_enemy_turn(attack: BarrageAttack) -> void:
	router.dodging_hero = 0
	$Arena.open(attack)                          # when the phase ends the router moves HP, feelings and the bond by itself
```

Exports: `rules` (a ShowdownRules; empty = defaults), `arena` (anything with `open()`, `preview()` and a `finished(result)`
signal), `foe_damage` (the Scathe node), `foe_feeling_layer` (optional), `hero_feeling_layers` (Array of NodePath, party order,
optional), `cord` (optional), `party_size` (0 = as many heroes as `hero_feeling_layers` or `hero_max_hp` has entries, at least
one; set it when your party has more heroes than either), `foe_max_hp` (240), `hero_max_hp` (PackedFloat32Array, `[100]`;
a hero with no entry takes the first one's), `default_element` ("Slash"), `dodging_hero` (0), `auto_route` (on: the arena's
`finished` signal is routed by itself; off: call `route_dodge()` yourself). The fight is lost (`fight_over(false)`) when
every hero of the party is down, so the party size is exactly the heroes you have.

Methods:

- `route_dodge(result, hero = -1)`: result is Barrage's `finished` Dictionary. Damage = `foe_power` x Barrage's multiplier (0
  hits = 0). Then the feeling: a clean dodge raises `on_clean_dodge`, `shaken_hits` or more raise `on_shaken`, a hero under
  `cornered_below` of max HP turns `on_cornered` at rung 3. Then the bond: a fall severs the cord, a clean dodge ties a knot and
  lifts its value by `bond_step`, a shaken phase strains it. Returns `{hero, hits, damage, hp, feeling, bond}`. A phase
  marked `skipped`, a fallen hero or a decided fight moves nothing (the result carries `skipped` with the reason).
- `strike(hero = 0, element = "")`: damage = `strike_power` x the feeling wheel (Sentiment's rule: happy beats angry, angry
  beats sad, sad beats happy; `advantage_win` when the hero's feeling beats the enemy's, `advantage_lose` when it is beaten),
  plus `anger_bonus` per rung of an angry hero, x `fear_penalty` for an afraid one. The element name goes to Scathe, which picks
  the mark (Fire scorches, Ice and Water rime, Thunder shocks, Poison and Dark blight, Earth, Stone and Hammer crack, Acid eats,
  anything else cuts). Returns `{damage, advantage, kind, band, hp}`.
- `reset()` (full HP, the rules' opening feelings, Scathe mended, a new cord), `bind()` (resolve the paths again after adding
  parts at run time; returns what was found), `parts()`, `foe_band()` (0 above 75% HP, then 1, 2, 3 below 25%),
  `hero_feeling_of(hero)`, `foe_feeling_of()`, `set_hero_feeling(hero, emotion, level)`, `set_foe_feeling(emotion, level)`,
  `is_over()`, `get_state()` (JSON-safe: HP, feelings, band, cord), and the static `ShowdownRouter.advantage(attacker, defender)`.

Signals: `hero_hurt(hero, damage, hp, hits)`, `hero_feeling(hero, emotion, level)`, `bond_changed(condition, value, knots)`,
`foe_struck(damage, kind, band, hp)`, `foe_feeling(emotion, level)`, `fight_over(won)`.

## The rules (ShowdownRules)

One Resource per tone of fight; every number the router uses is here. Dodge phase: `foe_power` (24), `on_clean_dodge`
("happy"), `shaken_hits` (2), `on_shaken` ("afraid"), `cornered_below` (0.3), `on_cornered` ("angry"); "none" = no change.
Bond: `bond_step` (0.08), `strain_on_shaken` (on), `sever_on_fall` (on). Strike: `strike_power` (30), `advantage_win` (1.5),
`advantage_lose` (0.5), `anger_bonus` (0.1), `fear_penalty` (0.75). Enemy: `foe_start` ("angry"), `foe_start_level` (1); each
HP band it crosses raises its feeling one rung (two bands in one blow, two rungs), and `foe_last_band` ("none") is what it feels below 25% (a beast rages, a knight despairs).

## The 12 encounters

An encounter is a ShowdownEncounter resource (`addons/showdown/encounters/<id>.tres`): the enemy (art, Scathe material, max HP,
one Barrage attack per HP band, the last repeating), one or two heroes (portrait, name, element), the feeling styles, the cord,
the rules, the colours, and the showcase moment a still shows. **ShowdownBattle** plays one:

```gdscript
var b := ShowdownBattle.new()
b.encounter = load("res://addons/showdown/encounters/ember_wyrm.tres")
add_child(b)   # a 480 x 320 stage: scale the node. Enter or Space strikes, the arrow keys (or the mouse) dodge, R restarts
```

The 12 are built on Scathe's 7 painted creatures: five creatures fight twice, each time with other attacks, heroes, feelings,
cord and rules (the Storm Drake is the Ember Wyrm's body, the Rune Knight the Ossuary Warden's armour, the Briar Colossus the
Quarry Golem's, the Hive Carapace the Tomb Scarab's, the Carnival Ogre the Hill Ogre's). The portraits are Sentiment's demo
faces, so a face can carry a different name in another encounter.

| encounter | enemy (material) | attacks by HP band | heroes (element) | what it shows |
| --- | --- | --- | --- | --- |
| `ember_wyrm` | wyvern (scale) | Cinder Rain, Ember Spiral, Dragon's Fury | Maren (Ice), Tova (Slash) | rime and cuts; a clean dodge knots the rope |
| `ossuary_warden` | armour (metal) | Ossuary Wall, Ribcage, Iron Maiden | Edric (Thunder), Alma (Light) | two hits frighten the cleric and strain the chain |
| `bog_ooze` | ooze (slime) | Bubble Rings, Froth, Tide Rings | Wren (Fire) | a bad phase makes her sad, and sad beats the ooze's joy |
| `tomb_scarab` | scarab (shell) | Loose Change, Toll Gate, Fan of Cards | Sable (Acid), Brann (Hammer) | acid and cracks in the shell; barbed wire |
| `quarry_golem` | golem (stone) | Rockfall, Crushing Walls, Starfall | Iso (Earth), Vale (Hammer) | the opening of a fight: two cracks, a frightened monk |
| `lantern_wraith` | wraith (spirit) | Will-o-Wheel, Lich's Requiem | Maud (Fire), Liese (Light) | here a clean dodge makes heroes angry, and angry beats sad |
| `hill_ogre` | ogre (flesh) | Crossed Blades, Hail Burst, Pincushion | Fen (Poison), Pip (Thunder) | blight and shock; an afraid bard strikes softer |
| `storm_drake` | wyvern (scale) | Gale of Feathers, Tesla Cross, Starburst | Garrick (Fire) | one hero; the phases panel in the empty place |
| `rune_knight` | armour (metal) | Rune Spiral, Rune Corridor, Archmage's Hex | Corvin (Acid) | two clean dodges make him ecstatic; the plate melts |
| `briar_colossus` | golem (stone) | Bramble Path, Bramble Cross, Whirlwind | Ilsa (Fire), Nyx (Slash) | the last HP band: worn, scorched and cut all over |
| `hive_carapace` | scarab (shell) | Hornet Rain, Static Snipe, Pack Hunt | Aurel (Ice), Tamsin (Poison) | the wheel cuts both ways: a sad mage strikes at half |
| `carnival_ogre` | ogre (flesh) | Fireworks, Blossom Burst, Waltz | Bryn (Fire), Moll (Ice) | a delighted enemy; a sad witch's ice hits hardest |

ShowdownBattle exports: `encounter`, `autostart` (on), `auto_play` (heroes strike and the soul stays put by themselves: an
attract loop), `beat` (0.7 s), `action_strike` (`ui_accept`), `action_restart` (an action named `restart_showdown` if your
project has one), `restart_on_r` (on: R restarts as well; turn it off when your game uses R). Signals `turn_changed(side, hero)`, `battle_ended(won)`. `seek(events, frame, soul_hero)`
gives a still: it replays events (`strike:<hero>`, `dodge:<hero>:<hits>`, `feel:<hero>:<emotion>:<level>`,
`foe:<emotion>:<level>`) with no animation and holds the arena at a frame. ShowdownBattle is the small loop the 12 encounters
run on, not a battle system: for your own battle, use ShowdownRouter alone. Each part is created from its global class name,
so a missing part is one warning. Setting `encounter` while a fight runs builds the new stage and starts its fight again.

Make your own encounter by duplicating a shipped `.tres` and changing its fields in the Inspector: any Texture2D as the enemy
(Scathe draws into it), any BarrageAttack, any portrait.

## The project

Open `godot/project.godot` and press F5. The menu opens each part's own demo (every attack, feeling, cord and damage preset in
it) and **the 12 encounters**: Tab and Shift+Tab change the encounter, A switches the attract loop on or off, Enter or Space
strikes, the arrow keys or the mouse move the soul, R starts the fight again. Keys 1 to 4 pick a card on the menu; F10 comes back
to it from any demo. `godot/showdown_demo/` and `godot/demos/` are demo code; your game does not need them.

The global class names added are Barrage's (`BarrageArena`, `BarrageAttack`...), Sentiment and Tether's (`SentimentLayer`,
`TetherCord2D`...), Scathe's (`Scathe`...) and `ShowdownRouter`, `ShowdownRules`, `ShowdownEncounter`, `ShowdownBattle`:
rename yours if your project already uses one.

## Renderers and versions

Every preset of the four parts was run and photographed under **Forward+** and **Compatibility** (OpenGL 3, the web renderer)
in Godot **4.7.2**, in this one project, with zero shader or script errors under either. Earlier Godot 4 versions were not run.

## Licence

See LICENSE.txt: use it in any number of games, edit it freely; no resale or redistribution of the files as a pack; no AI
training. The sample portraits (`addons/sentiment_tether/demo_faces/`) and the seven painted creatures
(`addons/scathe/demo_cast/`) are CSAF's own AI-generated cast, and so is the painted battleback of Scathe's demo
(`godot/demos/scathe/art/`); the two fonts beside Barrage, Sentiment and Showdown are SIL
Open Font License typefaces with their licences in the same folder.

This volume is AI-generated: every script, shader and preset, the demos and the 12 encounters were written by an AI.

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
