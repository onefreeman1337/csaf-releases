# Red Dust: Mars Colony and Surface Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Red Dust: Mars Colony and Surface Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/red-dust-mars-colony-and-surface-sound-effects  
**Docs published:** 2026-12-12


---

# Red Dust — Mars Colony and Surface Sound Effects

**103 sound effects for a colony on the surface of Mars, in 147 files: the pressurised rover (motors started, cruising slow and fast, powered down, wheels on regolith, on gravel and across an ice crust, a slip in fine dust, the suspension bottoming out, the brake, the cab hatch, the console); the core drill (spun up, boring shallow, half a metre and a full core, into ice, the core sealed in its tube, a sample scooped into the sieve, a rock prised loose, the weather mast); boot steps on three grounds at three weights; the dust storm (light, strong and severe, a gust rocking the rover, the front arriving, grit on the visor, the suit radio, sand on the dome); the habitat (the oxygen plant, the water extractor, three life support fans, hydroponics, the pressure door, the 3D printer, the medbay, lockers, the keypad, the hull ticking at night); the colony (solar panels, the dish, the antenna mast, the cargo lander, the drone, the battery bank); and six beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## Two airs: the suit and the thin air

Mars air is thin, so the same event sounds different inside a helmet and across open ground. Every outdoor sound in this pack ships twice, rendered from **one event** (one seed, one source):

- **`_suit`**: as the helmet hears it. Close, the low end carried in through the suit, the helmet's own small shell around it.
- **`_air`**: as the thin cold air carries it. A short travel delay, the highs rolled off above about 1.5 kHz, and a slow return off the terrain.

44 sounds come in both airs (counted once each in the 103). The thin air render is darker than the suit render in **44 of 44** pairs, measured from the shipped files; for example `rover_motors_start_suit` measures 1392 Hz and `rover_motors_start_air` 757 Hz. Every pair was also checked against its neighbours in 10 groups (244 pairs of files), so no two files in a group sit closer than 9% in brightness and 18% in length at once.

**Wire it as**: play `_suit` when the player character is the one in the suit (first person, or the camera at the helmet), and `_air` for the same event heard from farther off, or by a second character standing outside. A crossfade between the two works as a distance control.

6 sounds come only in the suit, because they only exist inside the helmet: `weather_mast_reading_chirp`, `grit_on_the_visor_01`, `grit_on_the_visor_02`, `grit_on_the_visor_03`, `suit_radio_static_crackle_01`, `suit_radio_static_crackle_02`. The interior (the habitat, the rover cab, the dome) is ordinary pressurised air and ships once.

## What is in it

- **The rover** (24 files)
- **The drill and the sample** (19 files)
- **Boot steps** (20 files)
- **The storm** (19 files)
- **The habitat** (37 files)
- **The colony** (20 files)
- **The beds** (8 files)

31 of the files are seamless loops (`*_loop`): `rover_cruise_slow_suit_loop`, `rover_cruise_slow_air_loop`, `rover_cruise_fast_suit_loop`, `rover_cruise_fast_air_loop`, `weather_mast_anemometer_suit_loop`, `weather_mast_anemometer_air_loop`, `dust_storm_light_suit_loop`, `dust_storm_light_air_loop`, `dust_storm_strong_suit_loop`, `dust_storm_strong_air_loop`, `dust_storm_severe_suit_loop`, `dust_storm_severe_air_loop`, `sand_against_the_dome_panels_loop`, `oxygen_plant_running_loop`, `water_extractor_running_loop`, `life_support_fan_small_module_loop`, `life_support_fan_medium_module_loop`, `life_support_fan_large_module_loop`, `grow_light_ballast_hum_loop`, `printer_3d_laying_a_part_loop`, `solar_tracker_motors_suit_loop`, `solar_tracker_motors_air_loop`, `battery_bank_hum_loop`, `hab_common_module_bed_loop`, `hydroponics_bay_bed_loop`, `rover_cab_driving_bed_loop`, `medbay_at_night_bed_loop`, `surface_calm_day_bed_suit_loop`, `surface_calm_day_bed_air_loop`, `surface_at_night_bed_suit_loop`, `surface_at_night_bed_air_loop`.

## 4 things that start, run and stop

- **The rover**: started `rover_motors_start_suit`, cruising `rover_cruise_slow_suit_loop`, powered down `rover_motors_powered_down_suit`
- **The oxygen plant**: started `oxygen_plant_started`, running `oxygen_plant_running_loop`, shut down `oxygen_plant_shut_down`
- **The water extractor**: heating the ice `water_extractor_heating_the_ice`, running `water_extractor_running_loop`, cycle done `water_extractor_cycle_done`
- **The 3D printer**: started `printer_3d_started`, laying a part `printer_3d_laying_a_part_loop`, finished `printer_3d_part_finished`

Every two states of one of these sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as it runs, then the stop.

## The alarms and chirps are our own

Every alert tone was written for this pack. The figures are in `pack.json` under `alertTones`: the oxygen plant fault is 740 then 555 Hz, 3 times; the battery bank fault 980, 980, 1310 Hz, 2 times; the medbay scan complete 1180 then 1575 Hz. They are signals, not tunes.

## The step grid: three grounds, three weights

| ground | a light step | a walking step | a heavy step |
| --- | --- | --- | --- |
| Regolith | `boot_step_on_regolith_light_suit` (0.24 s) | `boot_step_on_regolith_medium_suit` (0.34 s) | `boot_step_on_regolith_heavy_suit` (0.47 s) |
| Gravel | `boot_step_on_gravel_light_suit` (0.29 s) | `boot_step_on_gravel_medium_suit` (0.41 s) | `boot_step_on_gravel_heavy_suit` (0.58 s) |
| Ice | `boot_step_on_ice_light_suit` (0.17 s) | `boot_step_on_ice_medium_suit` (0.34 s) | `boot_step_on_ice_heavy_suit` (0.53 s) |

A boot landing on loose regolith, on gravel and on an ice crust, lightly, walking and heavily (the suit renders shown; each has its `_air` twin). Every ground changes the step and so does the weight: across the grid, 18 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `boot_step_on_<ground>_<light|medium|heavy>_<suit|air>`.

## The ordered runs

- **The core drill, by depth, in the suit**: `core_drill_bore_shallow_suit` (1.15 s), `core_drill_bore_half_metre_suit` (2.31 s), `core_drill_bore_full_core_suit` (4.43 s). Each longer than the last.
- **The same three bores in the thin air**: `core_drill_bore_shallow_air` (1.80 s), `core_drill_bore_half_metre_air` (3.83 s), `core_drill_bore_full_core_air` (6.10 s). The order holds in both airs.
- **The dust storm, by strength**: `dust_storm_light_suit_loop` (6.00 s, 2030 Hz), `dust_storm_strong_suit_loop` (4.80 s, 3332 Hz), `dust_storm_severe_suit_loop` (3.80 s, 4240 Hz). Each brighter than the last: the harder it blows, the more grit.
- **Life support fans, by module size**: `life_support_fan_small_module_loop` (3.00 s, 4791 Hz), `life_support_fan_medium_module_loop` (3.00 s, 2907 Hz), `life_support_fan_large_module_loop` (3.00 s, 1501 Hz). Each deeper than the last.

Measured from the shipped files: 8 ladder steps, each at least 12% longer or 8% brighter or deeper than the one before, in the declared direction; 0 failing.

## If you also own our other packs

- **Squall (our weather pack)**: the 6 roles the two packs share (three sandstorm beds, a dry gust, a storm arriving and sand ticking on a surface) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Hullward Hardsuit and Tools (our space station suit pack)**: the 5 roles the two packs share (three steps on regolith, a drill spun up and a helmet set down) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Hullward Station and Airlocks (our space station pack)**: the 11 roles the two packs share (a fan, two beds, a locker opened and shut, a pressure door opened and sealed, a plant started, running and shut down, and a crate) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Farside (our spaceflight pack)**: the 3 roles the two packs share (a retro burn, a touchdown and a strut extending) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Haulage (our vehicle engines pack)**: the 6 roles the two packs share (a motor started and switched off, a brake, tyres on gravel, a wheel losing grip and a suspension bump) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 31 shared roles in all, and no file in this pack is an identical copy of any file in Squall, Hullward, Farside, Haulage, Servo or Precinct (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **0.85 dB**.

**Anti repetition.** 12 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**A drive out.** Loop `surface_calm_day_bed_suit_loop`. `rover_cab_hatch_sealed`, a random `rover_cab_console_beep_01`/`_02`/`_03`, `rover_motors_start_suit`, then loop `rover_cruise_slow_suit_loop` (or `rover_cruise_fast_suit_loop`) while it drives, `rover_wheels_on_gravel_suit` over rough ground, `rover_suspension_bottoming_out_suit` in a dip, `rover_brake_to_a_stop_suit` and `rover_motors_powered_down_suit`.

**A core sample.** `core_drill_spin_up_suit`, then `core_drill_bore_shallow_suit` (or `core_drill_bore_half_metre_suit` / `core_drill_bore_full_core_suit` for a deeper hole), `core_pulled_and_sealed_in_its_tube_suit`, `sample_scooped_into_the_sieve_suit`. Use the `_air` files when another character drills nearby.

**A storm comes in.** `storm_front_arriving_suit`, then loop `dust_storm_light_suit_loop`, crossfading to `dust_storm_strong_suit_loop` and `dust_storm_severe_suit_loop` as it builds; a random `grit_on_the_visor_01`/`_02`/`_03` and `gust_rocks_the_rover_suit` on top. Inside, loop `sand_against_the_dome_panels_loop` with a random `dome_panel_creak_01`/`_02`/`_03`.

**Back inside.** `pressure_door_between_modules_opened`, `pressure_door_between_modules_sealed`, a random `helmet_set_down_on_the_rack_01`/`_02`, loop `hab_common_module_bed_loop`. `oxygen_plant_started`, loop `oxygen_plant_running_loop`, `oxygen_plant_shut_down`, and `oxygen_plant_fault_alarm` when it fails.

**Engines.** **Godot 4**: import the `wav` folder for the 31 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds, the storm loops and the machine loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Each outdoor event is rendered once dry and then heard twice: through a model of a helmet (a low passed copy of the event added by energy, the top cut, a very small shell reverberation) and through a model of thin air over open ground (a travel delay, a steep roll off, a sparse terrain return sized from the event). The rover motors and the drill are geared motor tones with their grind; the wheels, the steps and the drill bite are grains of friction over struck bodies of basalt, stone and ice; the habitat machines are fan, pump and stepper motor models; the fittings, lockers, the printer and the dish are struck metal and plastic bodies; the hab, the cab, the plant room, the hydroponics bay, the medbay, the dome and the battery shed are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings, and nobody has recorded on Mars: the two airs are a model of thin air, not a measurement of it. There are no voices anywhere: no radio chatter, no breathing, no mission control. The suit radio is static on an empty channel.
- There are no weapons, no creatures and no music in this pack.
- The measurements in `pack_proof.json` (1366 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the two airs, the runs, the grid and the lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Red Dust — Mars Colony and Surface Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
