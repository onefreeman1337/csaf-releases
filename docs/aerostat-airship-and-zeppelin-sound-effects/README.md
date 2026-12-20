# Aerostat: Airship and Zeppelin Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Aerostat: Airship and Zeppelin Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/aerostat-airship-and-zeppelin-sound-effects  
**Docs published:** 2026-12-20


---

# Aerostat: Airship and Zeppelin Sound Effects

**244 sound effects for an airship game: the envelope and its gas, engines and propellers, the gondola, mooring and cargo, the open sky, other craft going by, trouble in the air, and menus to match.**

- **The envelope and its gas:** the envelope, the metal frame, the rigging and a loose flap of canvas, each in a light, a steady and a hard gust; the envelope fluttering and drumming (looped); the frame under three loads; the gas hose, the gas valve and the burner, each opened, held (looped) and closed; gas let out for a moment, for longer and in an emergency; a pinhole, a ripped seam and the whole envelope tearing open; patching it, and the envelope going down.
- **Engines and propellers:** an engine cranked over, started, shut down and failing; the engines idling, cruising, full ahead and on emergency power (looped); the throttle both ways; a misfire that starts, holds (looped) and clears; backfires and an overheating engine; the propeller spinning up, at three speeds (looped) and running down, its pitch changed, feathered, and a blade breaking; oil, fuel and a spanner.
- **The gondola:** the helm (looped), the elevator wheel, the altimeter climbing and falling, a gauge tapped, the speaking tube uncapped, blown through and capped; water ballast (looped) let go a little, by half and all at once; sand ballast and sandbags; a gyro compass and a searchlight (both looped), a signal lamp, doors, windows, a spyglass, boots on the catwalk and the deck, and a rope ladder.
- **Mooring and cargo:** the mooring mast's clamp, lines thrown, landing, snapping taut, under three strains, parting, made fast and cast off; the mooring winch, the cargo hatch and the cargo winch (all looped); the gangway, crates, a cargo net; the ship lifting away, settling on the field and nudging the dock.
- **The open sky:** the wind at height in three strengths (looped), a cloud entered, held (looped) and left, rain on the envelope and a storm (both looped), an updraught, a downdraught, rough air and ice.
- **Other craft going by:** a zeppelin far off, nearer and overhead; a small skiff that starts, flies (looped), stops and darts past; a balloon drifting by.
- **Trouble in the air:** a hand cranked alarm (looped), a gas fire (looped), a gas cell exploding, the long descent (looped) pulled level or ending on the ground, crossbow bolts, a harpoon, boarding hooks and lines, and another ship scraping the hull.
- **Menus and game feel:** menu sounds, a sky chart, a course marked, a voyage starting, a port reached, cargo delivered, a discovery, a part unlocked, a ship upgraded, a rank gained, time to sail, two warnings, a save in the log and a ship lost.
- **Places:** the gondola cabin, the open deck, an engine car, inside the hull, above the clouds and the mooring field, each an eight second loop. None of the six carries an alarm, a struck plate or a gas valve, so those are always your own cue. The small sounds each one does carry are listed under "What the place loops carry".

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The envelope and its gas** (56)
- **Engines and propellers** (31)
- **The gondola** (48)
- **Mooring and cargo** (35)
- **The open sky** (15)
- **Other craft going by** (10)
- **Trouble in the air** (23)
- **Menus and game feel** (20)
- **Places** (6)

36 of the files are seamless loops (`*_loop`): `envelope_fluttering_loop`, `envelope_drumming_hard_loop`, `gas_filling_the_envelope_loop`, `gas_valve_venting_loop`, `burner_roaring_loop`, `engines_idling_loop`, `engines_cruising_loop`, `engines_full_ahead_loop`, `engines_emergency_power_loop`, `engine_misfiring_loop`, `propeller_turning_slow_loop`, `propeller_cruising_loop`, `propeller_at_speed_loop`, `helm_turning_loop`, `ballast_water_falling_loop`, `gyro_compass_running_loop`, `searchlight_burning_loop`, `mooring_winch_hauling_loop`, `cargo_hatch_winding_loop`, `cargo_winch_lifting_loop`, `wind_aloft_light_loop`, `wind_aloft_fresh_loop`, `wind_aloft_gale_loop`, `inside_a_cloud_loop`, `rain_on_the_envelope_loop`, `storm_buffets_the_ship_loop`, `skiff_flying_loop`, `alarm_sounding_loop`, `gas_fire_burning_loop`, `long_descent_loop`, `gondola_cabin_bed_loop`, `open_deck_bed_loop`, `engine_car_bed_loop`, `inside_the_hull_bed_loop`, `above_the_clouds_bed_loop`, `mooring_field_bed_loop`.

## The gust grid, by what the wind moves and how hard it blows

| moved | a light gust | a steady gust | a hard gust |
| --- | --- | --- | --- |
| the envelope | `envelope_in_a_light_gust_01` / `envelope_in_a_light_gust_02` (382 Hz, 1.40 s) | `envelope_in_a_steady_gust_01` / `envelope_in_a_steady_gust_02` (513 Hz, 1.75 s) | `envelope_in_a_hard_gust_01` / `envelope_in_a_hard_gust_02` (734 Hz, 3.04 s) |
| the metal frame | `frame_in_a_light_gust_01` / `frame_in_a_light_gust_02` (2084 Hz, 1.31 s) | `frame_in_a_steady_gust_01` / `frame_in_a_steady_gust_02` (1754 Hz, 1.75 s) | `frame_in_a_hard_gust_01` / `frame_in_a_hard_gust_02` (1570 Hz, 2.48 s) |
| the rigging | `rigging_in_a_light_gust_01` / `rigging_in_a_light_gust_02` (1710 Hz, 1.61 s) | `rigging_in_a_steady_gust_01` / `rigging_in_a_steady_gust_02` (2364 Hz, 1.91 s) | `rigging_in_a_hard_gust_01` / `rigging_in_a_hard_gust_02` (3341 Hz, 2.41 s) |
| a loose flap of canvas | `loose_canvas_in_a_light_gust_01` / `loose_canvas_in_a_light_gust_02` (1427 Hz, 1.35 s) | `loose_canvas_in_a_steady_gust_01` / `loose_canvas_in_a_steady_gust_02` (2021 Hz, 1.63 s) | `loose_canvas_in_a_hard_gust_01` / `loose_canvas_in_a_hard_gust_02` (2669 Hz, 2.16 s) |

Each part of the ship makes its own sound, and that sound changes again as the gust gets stronger. Measured from the shipped files: of the 30 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). Every cell has two takes and the figures are the mean of both.

When your game's wind rises, pick the column, then play one file from each row a little apart. That is one gust going through the whole ship. Keep one of the `wind_aloft_` loops under it.

**To bring a zeppelin closer,** use `zeppelin_passes_far_off`, `zeppelin_passes_nearer` and `zeppelin_passes_overhead`. Each one is a whole pass: it swells, drops in pitch and fades away. Played in order they are three passes, each closer than the last, so use them for a ship that circles you, or pick the one that fits. They are levelled to one target like the rest of the pack, and no two of the three sit more than 0.5 dB apart, so the distance you hear is yours to set with volume.

## Nine sets that climb or fall in order

- **The engines idling, cruising, full ahead and on emergency power: each one faster and brighter.** `engines_idling_loop` (571 Hz), `engines_cruising_loop` (1874 Hz), `engines_full_ahead_loop` (2572 Hz), `engines_emergency_power_loop` (3868 Hz).
- **The propeller turning slowly, cruising and at speed: the blades come round faster each time.** `propeller_turning_slow_loop` (624 Hz), `propeller_cruising_loop` (1287 Hz), `propeller_at_speed_loop` (2485 Hz).
- **The wind at height, light, fresh and a gale: each one higher and rougher.** `wind_aloft_light_loop` (997 Hz), `wind_aloft_fresh_loop` (1936 Hz), `wind_aloft_gale_loop` (3475 Hz).
- **The gas valve held for a moment, held longer and wide open in an emergency.** `gas_vented_short` (1.39 s), `gas_vented_long` (2.19 s), `gas_vented_emergency` (4.17 s).
- **A pinhole, a ripped seam and the whole envelope tearing open: each one bigger and lower.** `pinhole_leaks` (8629 Hz), `seam_rips` (3778 Hz), `envelope_tears_open` (1437 Hz).
- **The metal frame under a light load, a heavy one and one that will break it: each groan deeper.** `frame_under_light_load` (2238 Hz), `frame_under_heavy_load` (1177 Hz), `frame_under_breaking_load` (790 Hz).
- **A mooring line under a light strain, a heavy one and about to part: it creaks higher as it tightens.** `mooring_line_takes_a_light_strain` (903 Hz), `mooring_line_takes_a_heavy_strain` (1505 Hz), `mooring_line_is_about_to_part` (2709 Hz).
- **A little of the water ballast let go, half of it and all of it: each fall longer.** `water_ballast_dropped_a_little` (0.64 s), `water_ballast_dropped_half` (1.56 s), `water_ballast_dropped_all` (3.50 s).
- **A zeppelin going by far off, nearer and right overhead: each one clearer.** `zeppelin_passes_far_off` (250 Hz), `zeppelin_passes_nearer` (646 Hz), `zeppelin_passes_overhead` (1693 Hz).

Play the file that matches your game's state: the engines at your throttle setting, the wind at your altitude, the line at the strain your physics reports. Measured from the shipped files: 19 steps from one file to the next; 0 failing. Seven sets move in brightness (the spectral centroid, the Hz figures above), each step at least 8% apart, and two move in length: the gas let out and the water let go. Two fall on purpose: a bigger hole and a heavier load each sound lower. No set climbs in loudness, so turn the light wind or the far zeppelin down in your own mixer.

Those Hz figures are brightness, not pitch. The pitched sounds, so you can set your music around them: the alarm is a rasp at 370 Hz that leans 40 Hz either way. Four loops hold a steady note: `gyro_compass_running_loop` drones on 210 Hz with 420 Hz the louder, `searchlight_burning_loop` hums on 100 Hz with 200 Hz the louder, `propeller_at_speed_loop` has a hum at 116 Hz in it and `engines_emergency_power_loop` a thin whine at 1520 Hz. Every note that is struck uses one brass instrument plate. It sits in `port_reached` (554 Hz), `cargo_delivered` (620 Hz), `discovery_made` (740 Hz), `saved_in_the_log` (415 Hz), `voyage_starts` (330 Hz), and `rank_gained` strikes two, at 440 and 660 Hz. `altitude_warning` strikes 1320 Hz twice and `low_gas_warning` goes from 990 to 740 Hz. `menu_confirm` is two notes (880 and 1180 Hz), `part_unlocked` one (1040 Hz), `ship_upgraded` three (520, 700, 930 Hz) and `time_to_sail` ends on 1240 Hz.

The propeller loops turn at 9, 17, 29 blades a second, so you can match your animation to them.

## 18 systems, every state

- **The engine**: starting `engine_starts`, idling, looped `engines_idling_loop`, shutting down `engine_shuts_down`, failing, from cruising speed, `engine_fails`
- **The misfire**: starting to miss `engine_starts_to_misfire`, misfiring, looped `engine_misfiring_loop`, catching again `engine_catches_again`
- **The propeller**: spinning up `propeller_spins_up`, cruising, looped `propeller_cruising_loop`, running down `propeller_runs_down`
- **The gas hose**: opened `gas_hose_opened`, filling the envelope, looped `gas_filling_the_envelope_loop`, closed `gas_hose_closed`
- **The gas valve**: opened `gas_valve_opened`, venting, looped `gas_valve_venting_loop`, shut `gas_valve_shut`
- **The burner**: lit `burner_lit`, roaring, looped `burner_roaring_loop`, cut `burner_cut`
- **The helm**: unlocked `helm_unlocked`, turning, looped `helm_turning_loop`, held `helm_held`
- **The ballast gate**: opened `ballast_gate_opened`, water falling, looped `ballast_water_falling_loop`, shut `ballast_gate_shut`
- **The gyro compass**: spinning up `gyro_compass_spins_up`, running, looped `gyro_compass_running_loop`, running down `gyro_compass_runs_down`
- **The searchlight**: struck `searchlight_struck`, burning, looped `searchlight_burning_loop`, cut `searchlight_cut`
- **The mooring winch**: starting `mooring_winch_starts`, hauling, looped `mooring_winch_hauling_loop`, locking `mooring_winch_locks`
- **The cargo hatch**: unlocking `cargo_hatch_unlocks`, winding, looped `cargo_hatch_winding_loop`, shutting `cargo_hatch_shuts`
- **The cargo winch**: starting `cargo_winch_starts`, lifting, looped `cargo_winch_lifting_loop`, the brake set `cargo_winch_brake_set`
- **The cloud**: entered `cloud_entered`, inside it, looped `inside_a_cloud_loop`, left `cloud_left`
- **The skiff**: starting `skiff_engine_starts`, flying, looped `skiff_flying_loop`, stopping `skiff_engine_stops`
- **The alarm**: cranked up `alarm_cranked_up`, sounding, looped `alarm_sounding_loop`, running down `alarm_runs_down`
- **The gas fire**: catching `gas_fire_catches`, burning, looped `gas_fire_burning_loop`, put out `gas_fire_put_out`
- **The long descent**: beginning `long_descent_begins`, falling, looped `long_descent_loop`, pulled level `descent_pulled_level`, coming down hard `ship_comes_down_hard`

**Crossfade them.** A start file rings on in its room after the machine itself has settled, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `engine_starts` | `engines_idling_loop` | 2.3 s |
| `engine_starts_to_misfire` | `engine_misfiring_loop` | 1.5 s |
| `propeller_spins_up` | `propeller_cruising_loop` | 3.1 s |
| `gas_hose_opened` | `gas_filling_the_envelope_loop` | 1.2 s |
| `gas_valve_opened` | `gas_valve_venting_loop` | 0.9 s |
| `burner_lit` | `burner_roaring_loop` | 1.2 s |
| `helm_unlocked` | `helm_turning_loop` | together with it |
| `ballast_gate_opened` | `ballast_water_falling_loop` | 1.0 s |
| `gyro_compass_spins_up` | `gyro_compass_running_loop` | 2.0 s |
| `searchlight_struck` | `searchlight_burning_loop` | 0.9 s |
| `mooring_winch_starts` | `mooring_winch_hauling_loop` | 1.6 s |
| `cargo_hatch_unlocks` | `cargo_hatch_winding_loop` | 0.6 s |
| `cargo_winch_starts` | `cargo_winch_lifting_loop` | 1.4 s |
| `cloud_entered` | `inside_a_cloud_loop` | 2.1 s |
| `skiff_engine_starts` | `skiff_flying_loop` | 1.8 s |
| `alarm_cranked_up` | `alarm_sounding_loop` | 1.6 s |
| `gas_fire_catches` | `gas_fire_burning_loop` | 1.6 s |
| `long_descent_begins` | `long_descent_loop` | 2.8 s |
| `throttle_pushed_forward` | `engines_cruising_loop` | 1.9 s |
| `throttle_pulled_back` | `engines_idling_loop` | 1.4 s |

Hold the loop for as long as the state lasts, then start the ending and fade the loop out under it. Two endings build up slowly, so keep the loop at full level for longer there: `inside_a_cloud_loop` for 0.3 s into `cloud_left` and `long_descent_loop` for 0.6 s into `ship_comes_down_hard`.

**Engine speeds, so a file meets the loop it joins.** The engines fire 22 times a second idling, 41 cruising, 58 full ahead and 76 on emergency power. `engine_starts` settles at 22 and `engine_shuts_down` begins there. `throttle_pushed_forward` climbs from 22 to 41 and `throttle_pulled_back` falls from 41 to 22. `engine_starts_to_misfire` slows from 41 to 27, the misfire holds at 27 and `engine_catches_again` climbs back to 41. `engine_fails` begins at 41, so play it out of the cruising loop. Between cruising, full ahead and emergency power, fade from one loop to the next.

A whole flight, as an example: `mooring_line_cast_off_01`, `mooring_mast_clamp_releases` and `ship_lifts_away`; then `engine_starts` into `engines_idling_loop`, `throttle_pushed_forward` into `engines_cruising_loop`, with `wind_aloft_fresh_loop` under it all; `cloud_entered`, `inside_a_cloud_loop` and `cloud_left` on the way; then `throttle_pulled_back` into `engines_idling_loop`, `mooring_line_thrown_01`, the mooring winch and `ship_settles_on_the_field`. Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship). We read the loop points back from the finished files. These files are close to their own loop in brightness and differ from it by length: `engine_catches_again`, `gas_hose_closed`, `gas_valve_opened`, `burner_lit`, `burner_cut`, `gyro_compass_spins_up`, `searchlight_struck`, `searchlight_cut`, `cloud_entered` and `skiff_engine_starts`.

## What the place loops carry

Each place loop is eight seconds, so anything in it comes round again. So that you do not double a cue of your own:

- `gondola_cabin_bed_loop`: the engines at cruising speed heard through the floor, still air and a faint shiver of window glass.
- `open_deck_bed_loop`: wind, the propellers turning at cruising speed (17 blades a second) and eleven small creaks of rope.
- `engine_car_bed_loop`: the engines full ahead right beside you, with their valves ticking. Do not play an engine loop over it.
- `inside_the_hull_bed_loop`: slow air and fourteen soft beats of the envelope.
- `above_the_clouds_bed_loop`: thin high wind with a faint whistle in it, and nothing else.
- `mooring_field_bed_loop`: wind through long grass and the mast's cable humming.

So the gondola, the open deck and the engine car are always under way. With the engines stopped, use `inside_the_hull_bed_loop` or `mooring_field_bed_loop`, or a `wind_aloft_` loop.

## What some other files carry

These hold more than their name says, for the same reason:

- `voyage_starts`: a latch, a struck plate, a rush of air and the envelope filling.
- `port_reached`: a soft landing, a rope taking the strain, then the plate. `cargo_delivered`: a crate set down, a little chain, then the plate.
- `time_to_sail`: eight quick clock ticks, then the plate.
- `descent_pulled_level`: the frame straining, the wind dying off and the engines coming back under it.
- `ship_comes_down_hard`: the impact, girders buckling, loose parts and canvas tearing.
- `zeppelin_passes_far_off`, `zeppelin_passes_nearer`, `zeppelin_passes_overhead`: the engines, the propellers and the air around the hull together.
- `balloon_drifts_past`: one short burst of its burner and its basket creaking.
- `bolt_hits_the_envelope_01` to `bolt_hits_the_envelope_03`, and `seam_rips`: a little gas escaping afterwards.
- `propeller_pitch_changed_01`, `propeller_pitch_changed_02`: the gear, then the blades biting harder.
- `long_descent_loop`: wind whistling on two notes, canvas cracking and the frame groaning.
- `storm_buffets_the_ship_loop`: the envelope booming and the frame groaning. `envelope_drumming_hard_loop`: canvas cracking.
- `mooring_winch_starts`, `mooring_winch_hauling_loop`: the winch's own small engine, chugging.
- `helm_turning_loop`: rope creaking over a pulley.
- `downdraught_drops_the_ship`: a heavy thud and loose metal near its end.
- `harpoon_fired`: its line running out. `gas_cell_explodes`: cloth tearing and metal falling.
- `gas_vented_emergency`: the frame groaning once.
- `rank_gained`: two drum beats before the plates. `low_gas_warning`: a little gas after them.

## Nobody speaks, and nothing here is a tune

There is no speech, no shouting and no crowd in the pack. The speaking tube is a cap, a breath of air and a cap again, so the orders are yours to record. The struck sounds are one, two or three notes each and never a melody. So the pack sits under your own voice acting and your own music.

## If you also own our other packs

We compared 111 pairs of files with eight of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Dogfight (propeller planes)**, 22 comparisons: an engine starting, an engine idling, an engine cruising, an engine flat out, an engine shutting down, an engine dying, a sick engine, a propeller turning on the wind, a small engine flying, a small craft going by, a big craft going by, the throttle pushed forward, the throttle pulled back, a fire on board, the start of a dive, a hit on fabric, high above the clouds, the landing field, coming down on the ground, the fuel cock, the frame under strain and a trim wheel.
- **Haulage (trucks and heavy machines)**, 14 comparisons: an engine starting, an engine idling, an engine under full load, an engine stopping, an engine failing, an engine cranked over, a small engine running, a small engine starting, a small engine stopping, a crate set down, a load made tight, a spanner turned, a cab door shut and a cab door opened.
- **Leeward 03 (steamships)**, 20 comparisons: the engine starting, the engine slow, the engine full ahead, the engine winding down, the screw or the propeller, a winch starting, a winch hauling, a winch stopping, the speaking tube blown, an instrument moving, the hull under load, a hatch opened, a hatch shut, a main valve opened, a main valve shut, on deck, under way, beside the engine, in the passenger cabin, a rivet and steps on metal.
- **Leeward (sailing ships)**, 17 comparisons: a rope under strain, a rope breaking, a rope thrown, a rope tied off, a gale in the rigging, a storm, slack cloth in the wind, cloth tearing, a cargo winch, a crate set down, a chart unrolled, a spyglass drawn out, steps on deck, a ladder climbed, a cabin door, the hull meeting something and arrival.
- **Iron Road (steam railway)**, 10 comparisons: a furnace or a burner, a steady leak, water pouring, a carriage or a cabin, a window let down, a window put up, two heavy parts joined, sand let go, pressure let off and something big going by.
- **Squall (weather)**, 9 comparisons: a low wind, a high wind, a gust arriving, canvas flapping, heavy rain, fog or cloud, fog or cloud arriving, fog or cloud leaving and a fire burning.
- **Brass and Pressure (steampunk combat)**, 8 comparisons: a harpoon fired, a hook catching, a line reeled in, a rivet popping, a steady leak, the engine space, a menu confirmed and a menu left.
- **Turnout (firefighting)**, 11 comparisons: an engine starting, an engine idling, an engine under way, a siren or an alarm starting, a siren or an alarm sounding, a siren or an alarm ending, a big fire, a fire put out, a rope let go, a cab door shut and a menu confirmed.

That is 111 comparisons over 87 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have engines, wind and ropes that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. All eight are inside our Sound Library (https://csaf.itch.io/sound-library), and all but Brass and Pressure also have pages of their own on https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. 2 files sit 5 dB or more under the target; the quietest is `rivet_pops_01`, 6.7 dB under. Raise them in your mixer if they sit too low beside your other sounds. The inner 80% of the pack sits inside **1.14 dB**.

**Anti repetition.** 45 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. One boot file or one rung file is one single step, so your walk cycle sets the pace.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and these twenty files lose the most there: `engines_idling_loop`, `crate_set_down_02`, `boots_on_the_deck_02`, `zeppelin_passes_far_off`, `crate_set_down_01`, `engine_shuts_down`, `cabin_shaken_by_rough_air_02`, `boots_on_the_deck_01`, `cabin_shaken_by_rough_air_01`, `gondola_cabin_bed_loop`, `inside_the_hull_bed_loop`, `boots_on_the_deck_04`, `boots_on_the_deck_03`, `cabin_door_shut`, `throttle_pulled_back`, `engine_backfires_02`, `envelope_in_a_light_gust_02`, `inside_a_cloud_loop`, `envelope_in_a_light_gust_01`, `ship_settles_on_the_field`. Where one of them has to carry a moment on a phone, layer something brighter over it (a rivet, a flap of canvas) or pick another file.

**Rooms.** The room is part of each file, so this is where every one shot sounds:

- **The envelope and its gas:** inside the hull, a great soft space, except gas hose opened, gas hose closed, gas hose coupled, envelope deflates (an open mooring field); burner lit, burner cut, burner short burst (open air beside the ship).
- **Engines and propellers:** an engine car, small and metal, except propeller spins up, propeller runs down, propeller feathered, propeller blade breaks (open air beside the ship).
- **The gondola:** the gondola cabin, except water ballast dropped a little, water ballast dropped half, water ballast dropped all, sand ballast poured, sandbag cut loose, searchlight struck, searchlight cut, signal lamp short flash, signal lamp long flash, boots on the deck, rope ladder climbed, rope ladder dropped (open air beside the ship); boots on the catwalk (inside the hull, a great soft space).
- **Mooring and cargo:** an open mooring field, except cargo hatch unlocks, cargo hatch shuts, cargo winch starts, cargo winch brake set, crate set down, crate swings on the hook, cargo net drawn tight (inside the hull, a great soft space).
- **The open sky:** open air beside the ship, except cabin shaken by rough air (the gondola cabin); ice creeps over the hull (inside the hull, a great soft space).
- **Other craft going by:** open air beside the ship, except zeppelin passes far off, zeppelin passes nearer, zeppelin passes overhead (their own air, by distance).
- **Trouble in the air:** inside the hull, a great soft space, except gas cell explodes, long descent begins, descent pulled level, harpoon fired, boarding hook catches the rail, boarding line slid down (open air beside the ship); bolt hits the gondola (the gondola cabin); ship comes down hard (an open mooring field).
- **Menus and game feel:** a very small room, except voyage starts, port reached, cargo delivered, discovery made, ship upgraded, rank gained, time to sail, altitude warning, low gas warning (the gondola cabin); ship lost (open air beside the ship).

The hull rings on the longest. The three `wind_aloft_` loops and `above_the_clouds_bed_loop` carry no room at all, because there is nothing up there for the sound to come back from. The other loops carry the space they sit in, and `inside_the_hull_bed_loop` carries the most.

**Engines.** **Godot 4**: import the `wav` folder for the 36 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 36 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. The envelope is a stretched membrane, the frame a light metal beam that sticks and slips, and the ropes the same motion in a softer material. Whenever the airship's engines run there are two of them, the second about one firing a second faster than the first, so they throb against each other; the skiff has one. A propeller is air chopped once for every blade. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The sky on the cover was painted by an AI image model; the airship on it, the lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They are not tested or approved as a real alarm or training signal, so do not rely on them as one. No real airship, maker or game is imitated or named.
- Not in the pack: a ship's bell, a horn or whistle, an engine order telegraph, an anchor, guns, cannon and thunder, or a loop of another airship holding its place beside yours. Leeward has a bell, a fog horn, an anchor, a musket and cannon; Leeward 03 has whistles and the telegraph; Squall has the thunder.
- The airship is made up: a metal frame with gas cells inside one outer skin, which the file names simply call the envelope, and a burner for games that want one. Its engines burn fuel and are not steam engines; for steam, see Leeward 03, Iron Road and Brass and Pressure.
- There is one airship engine at four throttle settings, one propeller at three speeds and one small skiff. If aircraft engines are your whole subject, buy a pack that goes deep on them and use this one for the ship around them.
- There are no voices and no melodies. The orders and the theme are yours to record.
- The measurements in `pack_proof.json` (2243 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the gust grid, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Aerostat: Airship and Zeppelin Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Aerostat by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
