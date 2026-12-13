# Brawl Street: Beat 'em Up Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Brawl Street: Beat 'em Up Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/brawl-street-beat-em-up-sound-effects  
**Docs published:** 2026-12-13


---

# Brawl Street — Beat 'em Up Sound Effects

**124 sound effects for a side scrolling beat 'em up: the street weapons, the fight, the breakables, the bonus car, the pickups and the stage flow, the layer a one on one fighting game pack does not carry.**

Six street weapons (a knife, a glass bottle, a bike chain, a lead pipe, a baseball bat and a sledgehammer), each picked up, swung at air, landed on an enemy and dropped on the asphalt, plus a knife thrown into a door, a bat snapped over a back, a weapon thrown end over end, a pipe dragged and a chain whirled. The fight: the combo string from the first punch to the finisher, grabs, knees and a headbutt in the hold, a throw over the shoulder, a back elbow, a jump kick, a dash attack, an elbow drop, a special spin attack, knockdowns from a fall to a launch down the street, and getting up. Enemies thrown into a brick wall, a parked car, a dumpster, a chain link fence, a shop window and a row of trash cans. Six breakables (a barrel, a crate, an oil drum, a trash can, a phone booth and an arcade cabinet) that take a hit and then break, and the item revealed in the wreckage. The bonus car wrecked in 5 stages, its tyre and its alarm. Food, a soda, cash, an extra life and a token. The stage flow: the GO arrow, enemy waves through a door, on a motorbike, out of a van and under a shutter, the boss warning, the boss health bar and the final hit, the stage clear and its tally, the time bonus, the continue, game over, a second player dropping in and the elevator. Footsteps, a run, a jump, landings and a skid; a backup special; and 4 beds.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The weapon grid** (18)
- **The street weapons** (12)
- **The fight** (23)
- **Thrown into the scenery** (6)
- **The breakables** (13)
- **The bonus car** (7)
- **The pickups** (10)
- **The stage flow** (20)
- **Moving through the street** (8)
- **The backup special** (3)
- **The beds** (4)

8 of the files are seamless loops (`*_loop`): `bonus_car_alarm_loop`, `time_bonus_counting_loop`, `elevator_riding_loop`, `running_on_the_asphalt_loop`, `back_alley_at_night_bed_loop`, `subway_car_moving_bed_loop`, `factory_floor_bed_loop`, `dockside_at_night_bed_loop`.

Not in it, on purpose: an announcer, taunts, grunts and any voice, and anything musical (no jingle, no stage clear tune). The stage flow cues are impacts, ticks, beeps and alarms.

## The weapon grid: six street weapons, three actions

| weapon | swung at air | landed on an enemy | dropped on the asphalt |
| --- | --- | --- | --- |
| A knife | `knife_swung_at_air` (0.38 s) | `knife_landed_on_an_enemy` (0.33 s) | `knife_dropped_on_the_asphalt` (0.62 s) |
| A glass bottle | `bottle_swung_at_air` (0.40 s) | `bottle_landed_on_an_enemy` (0.46 s) | `bottle_dropped_on_the_asphalt` (0.56 s) |
| A bike chain | `bike_chain_swung_at_air` (0.42 s) | `bike_chain_landed_on_an_enemy` (0.76 s) | `bike_chain_dropped_on_the_asphalt` (1.02 s) |
| A lead pipe | `lead_pipe_swung_at_air` (0.48 s) | `lead_pipe_landed_on_an_enemy` (0.36 s) | `lead_pipe_dropped_on_the_asphalt` (0.89 s) |
| A baseball bat | `baseball_bat_swung_at_air` (0.52 s) | `baseball_bat_landed_on_an_enemy` (0.49 s) | `baseball_bat_dropped_on_the_asphalt` (1.06 s) |
| A sledgehammer | `sledgehammer_swung_at_air` (0.61 s) | `sledgehammer_landed_on_an_enemy` (0.85 s) | `sledgehammer_dropped_on_the_asphalt` (0.55 s) |

Eighteen renders, each its own seed. Every weapon is built as its own body: a knife is a thin steel blade (a slash more than a hit), a bottle is a glass shell that breaks over the head, a bike chain is steel links struck against each other, a lead pipe is a hollow tube, a bat is a wooden beam, a sledgehammer is an iron head that drives the enemy down onto the street. Every weapon changes the sound and so does the action: across the grid, 63 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `<weapon>_<swung_at_air|landed_on_an_enemy|dropped_on_the_asphalt>`, plus `<weapon>_picked_up` for each weapon.

## The ordered runs

- **The combo string, by brightness**: `combo_punch_first` (1644 Hz), `combo_punch_second` (1369 Hz), `combo_punch_third` (949 Hz), `combo_finisher` (799 Hz). Each hit is built with more body and less crack than the last, so each measures darker than the one before, through three hits and the finisher. (The Hz figure is the brightness, the spectral centroid, not a pitch.)
- **The knockdown, by force**: `knocked_down_on_the_asphalt` (0.39 s), `knocked_down_sliding_across_the_asphalt` (0.89 s), `knocked_down_launched_down_the_street` (1.65 s). Dropped where he stood, sent sliding across the asphalt, launched down the street.
- **The bonus car, by damage**: `bonus_car_dented` (0.39 s), `bonus_car_dented_deeper` (0.59 s), `bonus_car_windshield_cracked` (0.76 s), `bonus_car_door_torn_off` (1.34 s), `bonus_car_wrecked` (1.73 s). Dented, dented deeper, the windshield cracked, a door torn off, wrecked.
- **The food, by health**: `apple_eaten` (0.30 s), `burger_eaten` (0.75 s), `roast_chicken_eaten` (1.21 s). An apple, a burger, a roast chicken: the more it heals, the longer it takes to eat.
- **The cash, by value**: `coins_picked_up` (0.40 s), `cash_picked_up` (0.56 s), `money_bag_picked_up` (0.91 s), `gold_bar_picked_up` (1.35 s). Coins, a fold of cash, a money bag, a gold bar.

Measured from the shipped files: 14 ladder steps across all 5 ladders. Each step of the combo is at least 8% darker than the one before it, and each step of the other runs at least 12% longer; none fails.

## Six things to hit and then wreck, and an elevator

- **A wooden barrel**: hit `wooden_barrel_hit`, smashed open `wooden_barrel_smashed_open`
- **A wooden crate**: hit `wooden_crate_hit`, smashed open `wooden_crate_smashed_open`
- **An oil drum**: hit `oil_drum_hit`, burst open `oil_drum_burst_open`
- **A trash can**: hit `trash_can_hit`, knocked flying `trash_can_knocked_flying`
- **A phone booth**: hit `phone_booth_hit`, its glass shattered `phone_booth_glass_shattered`
- **An arcade cabinet**: hit `arcade_cabinet_hit`, its screen smashed `arcade_cabinet_screen_smashed`
- **The elevator**: started `elevator_started`, riding `elevator_riding_loop`, stopped `elevator_stopped`

Every two states of one of these sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag was read back from the shipped file. Play the hit on the first strike and the break on the last; play `item_revealed_in_the_wreckage` when the pickup appears. For the elevator stage, play the start, loop the ride for as long as it runs, then the stop.

## If you also own our other packs

- **Haymaker (our fighting game pack)**: the 32 roles the two packs share (hits from light to launcher, a finishing impact, swings at air, kicks landing, the grab and the throw slam, knockdowns and a ground bounce, getting up, a jump, landings, a dash, a step, a body into and off a wall, three beds, timer ticks, a start slam, a buzzer, a special move and a confirm) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shatterworks (our breakables pack, sold inside the Sound Library)**: the 8 roles the two packs share (a barrel and a crate struck and broken, a bottle broken and glass panes struck and broken) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Ringside (our boxing and cage fighting pack)**: the 11 roles the two packs share (knees to the body, the clinch, a fence hit by a thrown body, a body slammed to the floor, a jab, a heavy hook, a knockdown, a planted step, a punch at air and a gym bed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Treasury (our coin and treasure pack)**: the 3 roles the two packs share (coins picked up, a coin into a box and a coin rung) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 54 shared roles in all, and no file in this pack is an identical copy of any file in Haymaker, Ringside, Shatterworks, Treasury, our footsteps pack Footfall or our police pack Precinct (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.18 dB**.

**Anti repetition.** 10 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**A street stage.** Loop `back_alley_at_night_bed_loop` (or the subway car, the factory floor or the docks). Blink the GO arrow with a random `go_arrow_blink_01`/`_02`. Walking: a random `footstep_on_the_asphalt_01`/`_02`/`_03` per step; running: loop `running_on_the_asphalt_loop`; `jump_off_the_asphalt`, a random `landing_on_the_asphalt_01`/`_02`, `dash_sneaker_skid`. A wave arrives: `enemy_wave_door_kicked_open`, `enemy_wave_motorbike_arrives`, `enemy_wave_van_door_slid_open` or `enemy_wave_shutter_rolled_up`. A second player joins: `player_two_drops_in`.

**The fight.** Each button press of the combo plays the next rung: `combo_punch_first`, `combo_punch_second`, `combo_punch_third`, `combo_finisher`. Grabs: a random `grab_and_hold_01`/`_02`, then `knee_in_the_hold_01`/`_02`/`_03` or `headbutt_in_the_hold`, and `thrown_over_the_shoulder`. `back_attack_elbow_01`/`_02`, `jump_kick_landed_01`/`_02`, `dash_attack_shoulder_charge`, `elbow_drop_on_a_downed_enemy`, `special_spin_attack`. Down: `knocked_down_on_the_asphalt`, `knocked_down_sliding_across_the_asphalt` or `knocked_down_launched_down_the_street` by how hard the hit was, then a random `getting_up_off_the_asphalt_01`/`_02`. A thrown enemy meeting the scenery: `thrown_into_a_brick_wall`, `thrown_into_a_parked_car`, `thrown_into_a_dumpster`, `thrown_into_a_chain_link_fence`, `thrown_into_a_shop_window`, `thrown_into_a_row_of_trash_cans`.

**Weapons.** `<weapon>_picked_up` when it is grabbed, `<weapon>_swung_at_air` on a miss, `<weapon>_landed_on_an_enemy` on a hit, `<weapon>_dropped_on_the_asphalt` when it is knocked loose or thrown away. Extras: `knife_thrown_into_a_wooden_door`, `baseball_bat_snapped_over_a_back` (the bat breaks), `weapon_thrown_end_over_end_01`/`_02`, `lead_pipe_dragged_along_the_asphalt` (an enemy walking in with a pipe), `bike_chain_whirled_overhead`.

**Pickups and the bonus stage.** `apple_eaten`, `burger_eaten` or `roast_chicken_eaten` by how much health it gives; `soda_can_opened_and_drunk`; `coins_picked_up`, `cash_picked_up`, `money_bag_picked_up` or `gold_bar_picked_up` by value; `extra_life_picked_up`, `special_token_picked_up`. The bonus car: one rung per stage of damage, `bonus_car_tyre_burst`, and loop `bonus_car_alarm_loop` once it is wrecked.

**The boss and the end of the stage.** `boss_warning_alarm`, `boss_health_bar_filled`, `boss_defeated_final_hit`. `stage_clear_impact`, then a random `score_tally_tick_01`/`_02` per point counted and loop `time_bonus_counting_loop` while the clock drains. Continue: `continue_countdown_tick` per second, `continue_accepted` (a coin dropped in the slot), or `game_over_shutter_slammed_down`. The backup special: `backup_patrol_car_screeches_in`, `backup_rocket_launched`, `backup_blast_clears_the_screen`.

**Engines.** **Godot 4**: import the `wav` folder for the 8 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the other loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Every weapon is a struck body with its own modes (a steel blade, a glass shell, steel links, a hollow tube, a wooden beam, an iron head), excited by a contact whose sharpness is derived from that body's own partials; a bare hit is a sub millisecond crack, a skin slap and the body's resonance, and the combo darkens by scaling that whole chain. Glass breaks as a crack and a cloud of shards; wood as cracks and falling splinters; the oil drum, the dumpster, the trash cans and the bonus car are sheet steel panels that boom; the street is asphalt with a short slap back off brick walls on both sides. The engines, the shutter and the elevator are pulse trains and hums rung through resonant modes; the alarms and the GO arrow are single pitched tones. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings. There are no voices anywhere: no announcer, no grunts, no taunts, no crowd.
- There is no music: no stage tune, no boss theme, no jingle. The stage clear is an impact and a shimmer.
- The measurements in `pack_proof.json` (1135 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, the runs and the lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Brawl Street — Beat 'em Up Sound Effects* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/

Credit is appreciated, never required: "SFX: Brawl Street by Core Systems Asset Factory" (the same line as in LICENSE.txt)


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
