# Racing 00: Free Racing Sound Effects Sampler: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Racing 00: Free Racing Sound Effects Sampler  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/free-racing-sound-effects-sampler  
**Docs published:** 2026-12-25


---

# Racing 00: Free Racing Sound Effects Sampler

**86 free racing sound effects: karts, anti gravity racers, powerboats and jet skis, circuit cars, street racing and police pursuit, and motocross bikes, a demo cut of our four paid racing products, in WAV and OGG, with 19 seamless loops. Free for commercial games, no credit required.**

Works in Godot 4, Unity, Unreal, GameMaker, RPG Maker MV and MZ, and on the web: every file is a plain `.wav` (16 bit,
44.1 kHz, mono) and `.ogg`. The full terms are in `LICENSE.txt`.

---

## What this is

Our racing sounds come in four paid products. **Slipstream** is three arcade racing packs on one page: Item Box
(a toon kart racer: item boxes and the roulette, shells, rockets, bombs, shields and lightning, drifts and boosts, toon engines and horns, balloon battle, coin and flag runner modes, track hazards, terrain rolls, the grand prix and the kart garage), Maglev (an anti gravity racer: hover drives from spin up to full thrum, boost pads, airbrakes and handling, shields and energy, mag lock track sections, wall contact, pickups, weapons, race cues and trackside beds) and Wake (powerboat and jet ski racing: an outboard runabout, an offshore inboard, a jet ski and a hydroplane, hull slap, spray and wake, carves, jumps, trouble, the race and water beds). **Pit Lane** is circuit racing with five cars (a kart, a hatchback, a V8, a rally car and an electric car): starts, five rpm loops each, shifts, limiters and stops, pass bys, skids on five surfaces, turbo and nitro, the pit stop, race cues and five trackside beds.
**Nightrun** is street racing and the police pursuit: nitro, the street car, the drift chain, a pass by grid, traffic, the drag strip, five heat levels, pull over chirps, spike strips and the police helicopter, the bust or the escape, the meet and the mods, and night beds. **Holeshot** is motorbike racing on three bikes (motocross, superbike and trials): the gate drop and the holeshot, throttle loops and starts, dirt roost, air and landings by height, tarmac wheelies, trials, contact and crashes, race and score cues and places. Every pack shares one loudness target. This free
download is a small demo cut of all six packs, so you can hear the engines, items and cues in your own game before buying.

That is 29 of the 295 sounds in Slipstream: Item Box (kart racer); 11 of the 124 sounds in Slipstream: Maglev (anti gravity racer); 10 of the 106 sounds in Slipstream: Wake (powerboat and jet ski); 11 of the 110 sounds in Pit Lane: circuit racing; 9 of the 123 sounds in Nightrun: street racing and police pursuit; 16 of the 206 sounds in Holeshot: motocross and motorbike racing.
It is not a set to ship a whole game on: no engine's rev ladder, item's lifecycle, surface grid or variation set is complete
here. The paid packs hold 964 sounds between them.

Every file here is the same file as the paid file named beside it, byte for byte, at the same sample rate, length and loudness,
and every one of them is also in that pack's own free demo set. Nothing is watermarked, shortened or lowered in quality.
`sampler_proof.json` lists the sha256 of every file and the pack it came from.

| paid page | packs | sounds here | sounds on the page | price | page |
| --- | --- | --- | --- | --- | --- |
| Slipstream | Item Box (kart racer); Maglev (anti gravity racer); Wake (powerboat and jet ski) | 50 | 525 | $14.99 | https://csaf.itch.io/slipstream-arcade-racing-sound-effects |
| Pit Lane | circuit racing | 11 | 110 | $9.99 | https://csaf.itch.io/pit-lane-racing-sound-effects |
| Nightrun | street racing and police pursuit | 9 | 123 | $9.99 | https://csaf.itch.io/nightrun-street-racing-and-police-pursuit-sound-effects |
| Holeshot | motocross and motorbike racing | 16 | 206 | $9.99 | https://csaf.itch.io/holeshot-motocross-and-motorbike-racing-sound-effects |

All four are also inside the Core Systems Asset Factory Sound Library (https://csaf.itch.io/sound-library), one page that holds every sound
effects pack of ours plus every new one.

## File names

The paid packs are separate downloads, so in this one folder every file is **`<pack prefix>_<paid file name>`**:
strip the prefix and you have the name the paid pack uses. `kart_drift_hop_01.wav` is `ItemBox/wav/drift_hop_01.wav` in
Slipstream; `moto_landing_big.wav` is `wav/landing_big.wav` in Holeshot. Prefixes: `kart_` (Slipstream: Item Box (kart racer)), `maglev_` (Slipstream: Maglev (anti gravity racer)), `wake_` (Slipstream: Wake (powerboat and jet ski)), `circuit_` (Pit Lane: circuit racing), `street_` (Nightrun: street racing and police pursuit) and `moto_` (Holeshot: motocross and motorbike racing).

**Rev ladders.** Pit Lane's engines loop at five rpm steps, and the step is in the file name: `circuit_v8_rpm1_loop`,
`circuit_v8_rpm3_loop` and `circuit_v8_rpm5_loop` are three of the V8's five (rpm 2 and 4, and the other four cars, are in the
paid pack).

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Use these sounds in any number of commercial and non commercial
games, on any platform, forever, and modify them freely. You may not resell or redistribute the sounds themselves as a sound
library or asset pack. If you would like to credit them anyway, this line is enough:

```
Sound effects: "Racing 00: Free Racing Sound Effects Sampler" by Core Systems Asset Factory
```

## What is in the download

### Slipstream: Item Box (kart racer): 29 of 295 sounds (9.8%)

The paid pack covers a toon kart racer: item boxes and the roulette, shells, rockets, bombs, shields and lightning, drifts and boosts, toon engines and horns, balloon battle, coin and flag runner modes, track hazards, terrain rolls, the grand prix and the kart garage.

From the paid page **Slipstream** ($14.99, https://csaf.itch.io/slipstream-arcade-racing-sound-effects), folder `ItemBox`. File prefix here: `kart_`.

In this download: 1 of the 5 rungs of its `coin_streak` ladder and 1 of the 5 rungs of its `engine_light` ladder; 1 of the 3 states of its `roulettelife` mechanism, 1 of the 3 states of its `shellshot` mechanism, 1 of the 4 states of its `homingshot` mechanism, 1 of the 3 states of its `rocketshot` mechanism, 1 of the 3 states of its `shieldlife` mechanism, 1 of the 3 states of its `invinciblelife` mechanism, 1 of the 3 states of its `gliderlife` mechanism, 1 of the 3 states of its `flaglife` mechanism, 1 of the 3 states of its `boomeranglife` mechanism, 1 of the 3 states of its `bomblife` mechanism, 1 of the 3 states of its `goolife` mechanism, 1 of the 3 states of its `wallridelife` mechanism, 1 of the 4 states of its `divelife` mechanism, 1 of the 3 states of its `crusherlife` mechanism and 1 of the 3 states of its `firejetlife` mechanism; 1 of the 12 cells of its `terrain_by_pace` grid; 6 of its 57 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `kart_box_shimmer_loop` | `ItemBox/wav/box_shimmer_loop.wav` | Item boxes, box shimmer (loop) | 4.000 | yes |
| `kart_roulette_spin_loop` | `ItemBox/wav/roulette_spin_loop.wav` | The roulette, roulette spin (loop) | 4.000 | yes |
| `kart_shell_throw_01` | `ItemBox/wav/shell_throw_01.wav` | Shell, shell throw | 0.236 |  |
| `kart_homing_launch` | `ItemBox/wav/homing_launch.wav` | Homing shell, homing launch | 0.718 |  |
| `kart_rocket_launch` | `ItemBox/wav/rocket_launch.wav` | Rocket, rocket launch | 0.870 |  |
| `kart_bomb_light_01` | `ItemBox/wav/bomb_light_01.wav` | Bomb, bomb light | 0.485 |  |
| `kart_boomerang_throw_01` | `ItemBox/wav/boomerang_throw_01.wav` | Boomerang, boomerang throw | 0.305 |  |
| `kart_goo_splat_01` | `ItemBox/wav/goo_splat_01.wav` | Goo, goo splat | 0.341 |  |
| `kart_blast_horn_charge` | `ItemBox/wav/blast_horn_charge.wav` | Blast horn, blast horn charge | 0.882 |  |
| `kart_bolt_strike_01` | `ItemBox/wav/bolt_strike_01.wav` | Lightning bolt, bolt strike | 1.116 |  |
| `kart_shield_up` | `ItemBox/wav/shield_up.wav` | Shield, shield up | 0.821 |  |
| `kart_invincible_start` | `ItemBox/wav/invincible_start.wav` | Invincibility, invincible start | 0.665 |  |
| `kart_glider_open` | `ItemBox/wav/glider_open.wav` | The glider, glider open | 0.658 |  |
| `kart_drift_hop_01` | `ItemBox/wav/drift_hop_01.wav` | Drifting, drift hop | 0.366 |  |
| `kart_engine_light_idle_loop` | `ItemBox/wav/engine_light_idle_loop.wav` | Toon engines, engine light idle (loop) | 4.000 | yes |
| `kart_horn_bulb` | `ItemBox/wav/horn_bulb.wav` | Horns, horn bulb | 0.406 |  |
| `kart_coin_streak_one` | `ItemBox/wav/coin_streak_one.wav` | Coins, coin streak one | 0.535 |  |
| `kart_coin_shower_01` | `ItemBox/wav/coin_shower_01.wav` | Coin runner, coin shower | 1.235 |  |
| `kart_flag_grab_01` | `ItemBox/wav/flag_grab_01.wav` | Flag runner, flag grab | 0.236 |  |
| `kart_wallride_engage_01` | `ItemBox/wav/wallride_engage_01.wav` | Wall ride, wallride engage | 0.410 |  |
| `kart_dive_splash_in_01` | `ItemBox/wav/dive_splash_in_01.wav` | The dive, dive splash in | 1.129 |  |
| `kart_crusher_rise_01` | `ItemBox/wav/crusher_rise_01.wav` | Crushing block, crusher rise | 1.809 |  |
| `kart_boulder_roll_loop` | `ItemBox/wav/boulder_roll_loop.wav` | Rolling boulder, boulder roll (loop) | 4.000 | yes |
| `kart_bumper_bounce_01` | `ItemBox/wav/bumper_bounce_01.wav` | Bumper, bumper bounce | 0.367 |  |
| `kart_firejet_ignite_01` | `ItemBox/wav/firejet_ignite_01.wav` | Fire jet, firejet ignite | 0.706 |  |
| `kart_whirlwind_loop` | `ItemBox/wav/whirlwind_loop.wav` | Whirlwind, whirlwind (loop) | 4.000 | yes |
| `kart_terrain_grass_slow_loop` | `ItemBox/wav/terrain_grass_slow_loop.wav` | Terrain roll, terrain grass slow (loop) | 4.000 | yes |
| `kart_cup_select_01` | `ItemBox/wav/cup_select_01.wav` | The grand prix, cup select | 0.172 |  |
| `kart_racer_unlocked` | `ItemBox/wav/racer_unlocked.wav` | Unlocks, racer unlocked | 1.271 |  |

What the paid pack adds: every rung of its 13 ladders, every state of its 18 mechanisms, every take of its 82 variation sets and all 57 loops: 295 sounds in all. Its page also carries a larger free demo (29 sounds of this pack).

### Slipstream: Maglev (anti gravity racer): 11 of 124 sounds (8.9%)

The paid pack covers an anti gravity racer: hover drives from spin up to full thrum, boost pads, airbrakes and handling, shields and energy, mag lock track sections, wall contact, pickups, weapons, race cues and trackside beds.

From the paid page **Slipstream** ($14.99, https://csaf.itch.io/slipstream-arcade-racing-sound-effects), folder `Maglev`. File prefix here: `maglev_`.

In this download: 1 of the 5 rungs of its `shield_force` ladder; 2 of the 3 states of its `thrum_drive` mechanism, 1 of the 3 states of its `airbrake_left` mechanism and 1 of the 4 states of its `missile` mechanism; 1 of the 6 cells of its `barrier_by_contact` grid; 2 of its 33 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `maglev_thrum_spin_up` | `Maglev/wav/thrum_spin_up.wav` | Hover drives, thrum spin up | 1.281 |  |
| `maglev_thrum_idle_loop` | `Maglev/wav/thrum_idle_loop.wav` | Hover drives, thrum idle (loop) | 4.000 | yes |
| `maglev_boost_pad_01` | `Maglev/wav/boost_pad_01.wav` | Boost, boost pad | 0.881 |  |
| `maglev_airbrake_left_in` | `Maglev/wav/airbrake_left_in.wav` | Handling, airbrake left in | 0.564 |  |
| `maglev_shield_hit_graze` | `Maglev/wav/shield_hit_graze.wav` | Shield and energy, shield hit graze | 0.600 |  |
| `maglev_mag_lock_engage_01` | `Maglev/wav/mag_lock_engage_01.wav` | The track, mag lock engage | 0.515 |  |
| `maglev_wall_steel_graze_01` | `Maglev/wav/wall_steel_graze_01.wav` | Wall contact, wall steel graze | 0.688 |  |
| `maglev_pickup_weapon_01` | `Maglev/wav/pickup_weapon_01.wav` | Pickups, pickup weapon | 0.355 |  |
| `maglev_missile_lock` | `Maglev/wav/missile_lock.wav` | Weapons, missile lock | 0.711 |  |
| `maglev_countdown_beep` | `Maglev/wav/countdown_beep.wav` | Race cues, countdown beep | 0.251 |  |
| `maglev_start_grid_bed_loop` | `Maglev/wav/start_grid_bed_loop.wav` | Trackside beds, start grid bed (loop) | 4.000 | yes |

What the paid pack adds: every rung of its 6 ladders, every state of its 10 mechanisms, every take of its 23 variation sets and all 33 loops: 124 sounds in all. Its page also carries a larger free demo (12 sounds of this pack).

### Slipstream: Wake (powerboat and jet ski): 10 of 106 sounds (9.4%)

The paid pack covers powerboat and jet ski racing: an outboard runabout, an offshore inboard, a jet ski and a hydroplane, hull slap, spray and wake, carves, jumps, trouble, the race and water beds.

From the paid page **Slipstream** ($14.99, https://csaf.itch.io/slipstream-arcade-racing-sound-effects), folder `Wake`. File prefix here: `wake_`.

In this download: 1 of the 4 rungs of its `spray` ladder; 1 of the 3 states of its `runabout_engine` mechanism, 1 of the 3 states of its `offshore_engine` mechanism, 1 of the 3 states of its `jet_ski_engine` mechanism, 1 of the 3 states of its `hydro_engine` mechanism and 1 of the 3 states of its `jump` mechanism; 1 of the 8 cells of its `speed_by_sea` grid; 1 of its 29 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `wake_runabout_start` | `Wake/wav/runabout_start.wav` | Outboard runabout, runabout start | 1.997 |  |
| `wake_offshore_start` | `Wake/wav/offshore_start.wav` | Offshore inboard, offshore start | 1.994 |  |
| `wake_jet_ski_start` | `Wake/wav/jet_ski_start.wav` | Jet ski, jet ski start | 1.996 |  |
| `wake_hydro_start` | `Wake/wav/hydro_start.wav` | Hydroplane, hydro start | 1.952 |  |
| `wake_slap_slow_flat_01` | `Wake/wav/slap_slow_flat_01.wav` | Hull slap, slap slow flat | 0.469 |  |
| `wake_spray_slow_loop` | `Wake/wav/spray_slow_loop.wav` | Spray and wake, spray slow (loop) | 4.000 | yes |
| `wake_carve_01` | `Wake/wav/carve_01.wav` | Moves, carve | 0.925 |  |
| `wake_jump_launch_01` | `Wake/wav/jump_launch_01.wav` | Jumps, jump launch | 0.577 |  |
| `wake_dunk_01` | `Wake/wav/dunk_01.wav` | Trouble, dunk | 1.573 |  |
| `wake_start_horn_01` | `Wake/wav/start_horn_01.wav` | The race, start horn | 1.525 |  |

What the paid pack adds: every rung of its 6 ladders, every state of its 5 mechanisms, every take of its 29 variation sets and all 29 loops: 106 sounds in all. Its page also carries a larger free demo (10 sounds of this pack).

### Pit Lane: circuit racing: 11 of 110 sounds (10%)

The paid pack covers circuit racing with five cars (a kart, a hatchback, a V8, a rally car and an electric car): starts, five rpm loops each, shifts, limiters and stops, pass bys, skids on five surfaces, turbo and nitro, the pit stop, race cues and five trackside beds.

From the paid page **Pit Lane** ($9.99, https://csaf.itch.io/pit-lane-racing-sound-effects). File prefix here: `circuit_`.

In this download: 3 of the 5 rungs of its `v8_rpm` ladder and 1 of the 4 rungs of its `v8_passby` ladder; 3 of the 5 states of its `v8` mechanism; 2 of the 10 cells of its `skids` grid; 6 of its 47 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `circuit_v8_start` | `wav/v8_start.wav` | Engines, v8 start | 1.849 |  |
| `circuit_v8_rpm1_loop` | `wav/v8_rpm1_loop.wav` | Engines, v8 rpm1 (loop) | 2.000 | yes |
| `circuit_v8_rpm3_loop` | `wav/v8_rpm3_loop.wav` | Engines, v8 rpm3 (loop) | 2.000 | yes |
| `circuit_v8_rpm5_loop` | `wav/v8_rpm5_loop.wav` | Engines, v8 rpm5 (loop) | 2.000 | yes |
| `circuit_v8_gear_up` | `wav/v8_gear_up.wav` | Engines, v8 gear up | 0.945 |  |
| `circuit_v8_passby_2` | `wav/v8_passby_2.wav` | Pass bys, v8 passby 2 | 2.900 |  |
| `circuit_skid_asphalt_slide_loop` | `wav/skid_asphalt_slide_loop.wav` | Skids, skid asphalt slide (loop) | 2.000 | yes |
| `circuit_skid_gravel_lock_loop` | `wav/skid_gravel_lock_loop.wav` | Skids, skid gravel lock (loop) | 2.000 | yes |
| `circuit_countdown_go` | `wav/countdown_go.wav` | Race cues, countdown go | 1.080 |  |
| `circuit_finish_line` | `wav/finish_line.wav` | Race cues, finish line | 1.600 |  |
| `circuit_amb_grandstand_loop` | `wav/amb_grandstand_loop.wav` | Trackside, amb grandstand (loop) | 4.000 | yes |

What the paid pack adds: every rung of its 11 ladders, every state of its 5 mechanisms, every take of its 4 variation sets and all 47 loops: 110 sounds in all. Its page also carries a larger free demo (25 sounds of this pack).

### Nightrun: street racing and police pursuit: 9 of 123 sounds (7.3%)

The paid pack covers street racing and the police pursuit: nitro, the street car, the drift chain, a pass by grid, traffic, the drag strip, five heat levels, pull over chirps, spike strips and the police helicopter, the bust or the escape, the meet and the mods, and night beds.

From the paid page **Nightrun** ($9.99, https://csaf.itch.io/nightrun-street-racing-and-police-pursuit-sound-effects). File prefix here: `street_`.

In this download: 3 of the 5 rungs of its `heat_by_level` ladder; 2 of the 3 states of its `nitro` mechanism and 1 of the 3 states of its `police_search` mechanism; 2 of the 6 cells of its `3x2_grid` grid; 1 of its 17 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `street_nitro_engaged` | `wav/nitro_engaged.wav` | Nitro, nitro engaged | 1.399 |  |
| `street_nitro_burning_loop` | `wav/nitro_burning_loop.wav` | Nitro, nitro burning (loop) | 3.000 | yes |
| `street_passby_oncoming_car_close` | `wav/passby_oncoming_car_close.wav` | The pass by grid, passby oncoming car close | 1.674 |  |
| `street_passby_police_cruiser_close` | `wav/passby_police_cruiser_close.wav` | The pass by grid, passby police cruiser close | 2.338 |  |
| `street_heat_level_one` | `wav/heat_level_one.wav` | The pursuit, heat level one | 0.309 |  |
| `street_heat_level_three` | `wav/heat_level_three.wav` | The pursuit, heat level three | 0.605 |  |
| `street_heat_level_five` | `wav/heat_level_five.wav` | The pursuit, heat level five | 0.986 |  |
| `street_busted_sting` | `wav/busted_sting.wav` | The pursuit, busted sting | 1.925 |  |
| `street_escaped_sting` | `wav/escaped_sting.wav` | The pursuit, escaped sting | 2.262 |  |

What the paid pack adds: every rung of its 9 ladders, every state of its 9 mechanisms, every take of its 11 variation sets and all 17 loops: 123 sounds in all. Its page also carries a larger free demo (12 sounds of this pack).

### Holeshot: motocross and motorbike racing: 16 of 206 sounds (7.8%)

The paid pack covers motorbike racing on three bikes (motocross, superbike and trials): the gate drop and the holeshot, throttle loops and starts, dirt roost, air and landings by height, tarmac wheelies, trials, contact and crashes, race and score cues and places.

From the paid page **Holeshot** ($9.99, https://csaf.itch.io/holeshot-motocross-and-motorbike-racing-sound-effects). File prefix here: `moto_`.

In this download: 2 of the 4 rungs of its `motocross_bike_by_throttle` ladder and 3 of the 4 rungs of its `landing_by_height` ladder; 2 of the 3 states of its `motocross_bike` mechanism and 2 of the 3 states of its `wheelie` mechanism; 2 of the 12 cells of its `dirt_grid` grid; 3 of its 35 seamless loops.

| file here | file in the paid pack | what it is | seconds | loops |
| --- | --- | --- | --- | --- |
| `moto_gate_drop_01` | `wav/gate_drop_01.wav` | The start, gate drop | 0.917 |  |
| `moto_holeshot_taken` | `wav/holeshot_taken.wav` | Race and score, holeshot taken | 1.486 |  |
| `moto_motocross_bike_start` | `wav/motocross_bike_start.wav` | Motocross bike, motocross bike start | 2.246 |  |
| `moto_motocross_bike_throttle_idle_loop` | `wav/motocross_bike_throttle_idle_loop.wav` | Motocross bike, motocross bike throttle idle (loop) | 2.000 | yes |
| `moto_motocross_bike_throttle_high_loop` | `wav/motocross_bike_throttle_high_loop.wav` | Motocross bike, motocross bike throttle high (loop) | 2.000 | yes |
| `moto_motocross_bike_throttle_on_01` | `wav/motocross_bike_throttle_on_01.wav` | Motocross bike, motocross bike throttle on | 1.362 |  |
| `moto_superbike_throttle_on_01` | `wav/superbike_throttle_on_01.wav` | Superbike, superbike throttle on | 1.496 |  |
| `moto_trials_bike_throttle_on_01` | `wav/trials_bike_throttle_on_01.wav` | Trials bike, trials bike throttle on | 1.198 |  |
| `moto_roost_gravel_01` | `wav/roost_gravel_01.wav` | Dirt, roost gravel | 0.933 |  |
| `moto_roost_loam_01` | `wav/roost_loam_01.wav` | Dirt, roost loam | 0.931 |  |
| `moto_landing_small` | `wav/landing_small.wav` | Air and landings, landing small | 0.169 |  |
| `moto_landing_big` | `wav/landing_big.wav` | Air and landings, landing big | 0.701 |  |
| `moto_landing_huge` | `wav/landing_huge.wav` | Air and landings, landing huge | 1.282 |  |
| `moto_wheelie_up` | `wav/wheelie_up.wav` | Tarmac, wheelie up | 0.966 |  |
| `moto_wheelie_held_loop` | `wav/wheelie_held_loop.wav` | Tarmac, wheelie held (loop) | 2.000 | yes |
| `moto_crash_low_side` | `wav/crash_low_side.wav` | Contact and crashes, crash low side | 1.680 |  |

What the paid pack adds: every rung of its 12 ladders, every state of its 8 mechanisms, every take of its 28 variation sets and all 35 loops: 206 sounds in all. Its page also carries a larger free demo (19 sounds of this pack).

## The loops

19 files loop: `kart_box_shimmer_loop`, `kart_roulette_spin_loop`, `kart_engine_light_idle_loop`, `kart_boulder_roll_loop`, `kart_whirlwind_loop`, `kart_terrain_grass_slow_loop`, `maglev_thrum_idle_loop`, `maglev_start_grid_bed_loop`, `wake_spray_slow_loop`, `circuit_v8_rpm1_loop`, `circuit_v8_rpm3_loop`, `circuit_v8_rpm5_loop`, `circuit_skid_asphalt_slide_loop`, `circuit_skid_gravel_lock_loop`, `circuit_amb_grandstand_loop`, `street_nitro_burning_loop`, `moto_motocross_bike_throttle_idle_loop`, `moto_motocross_bike_throttle_high_loop` and `moto_wheelie_held_loop`. Loop points are written into every one of them: a `smpl`
chunk in the `.wav` and `LOOPSTART` / `LOOPLENGTH` tags in the `.ogg`, and in every one the loop region is the **whole file**,
so ticking *Loop* in any engine is seamless. Only `_loop` files carry loop points.

## Using it

**Gain.** Every file is normalised to the same loudness target and the inner 80% of the download sits inside
**0.44 dB**, so the six packs sit at one level side by side.

**Takes.** Ids ending `_01` are the first take of a variation set (29 sets here, one take each); the other takes are in
the paid packs under `_02`, `_03` and on, so a game wired for `_01` takes the rest without renaming a file.

**Unity**: drop the `ogg` folder into `Assets/`. Tick *Loop* on the AudioSource for the `_loop` files (the loop is the whole clip).

**Unreal**: import the `wav` folder. Tick *Looping* on the `_loop` Sound Waves.

**Godot 4**: import the `wav` folder for the 19 `_loop` files; Godot reads their `smpl` loop points on import with
default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and
Reimport. The one-shots import as one-shots in both formats.

**GameMaker**: import the `ogg` folder as sounds. Play the `_loop` files with `audio_play_sound(snd, priority, true)`.

**RPG Maker MV / MZ**: use the `ogg` files (one-shots in `audio/se`, loops in `audio/bgs`). The loop tags in the `_loop` files
are the ones the engine reads, so the loops loop correctly as BGS.

**Web / HTML5**: use the `ogg` files; for loops set `loop = true` on the audio element or buffer source.

## How it was made

Everything is synthesised from code: no recordings, no third-party samples, no library clips, and nothing musical: the race
cues, heat levels and stings are tones, sweeps and hits, never a melody or a jingle. There is no upstream rights holder behind
these sounds and no third party who could content-ID claim them against your project.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds
themselves are self-contained procedural synthesis (oscillators, filters, resonators, noise and envelopes evaluated in code)
and no generative audio model was used at any point. The cover art and store graphics are AI-generated.

## Honest limits

- The measurements in `pack_proof.json` (801 checks) are **signal** measurements: no clipping, no silence, edges
  trimmed, loop seams continuous, one loudness band. They are not a judgement that the sounds are good. That is what this
  free download is for: listen to them in your game.
- No game, film, franchise, vehicle maker or brand is named or imitated, and no claim is made that any engine matches a
  recording of a real car, boat or motorbike.
- This is a demo cut: 86 sounds, 169 ms to 4.00 s each, 129 seconds of audio in all.

---

*Racing 00: Free Racing Sound Effects Sampler* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
