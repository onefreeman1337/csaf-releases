# Dogfight: 252 Propeller Plane Air Combat Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Dogfight: 252 Propeller Plane Air Combat Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Store page:** https://csaf.itch.io/dogfight-propeller-plane-air-combat-sound-effects  
**Docs published:** 2026-12-30


---

# Dogfight — Propeller Plane Air Combat Sound Effects

**252 sound effects for a WW1 or WW2 propeller plane combat game: three piston engines (a WW1 rotary, a WW2 V12 inline and a WW2 radial) from start to sputtering out, taxiing, and at idle, cruise and full throttle; takeoffs and landings on grass, a runway and a carrier deck, with the catapult and the arrestor wire; the flight line and the scramble; fighters flown past with the Doppler computed from the geometry; the cockpit and its switches; synchronised machine guns, wing guns, a 20 mm cannon and the rear gunner; a ground battery and its searchlight; flak, bombs and cannon heard from three distances; the dive siren, rockets and a torpedo; taking hits; the bomb run; and the end, from the stall warning to the parachute and the wreck.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

**New in version 1.1.0:** 114 sounds for the ground and the deck (the last 9 groups below). Every sound from version 1.0 is unchanged: its 138 `.wav` files are byte identical to 1.0's, and its `.ogg` files decode to the same audio with the same loop points. Only the Ogg stream serial number inside each `.ogg` differs, so version control will list those files as changed.

---

## What is in it

- **The engines** (22)
- **Pass-bys** (8)
- **The cockpit** (19)
- **The guns** (29)
- **Heard from three distances** (12)
- **Taking hits** (24)
- **The bombs** (8)
- **The end** (12)
- **Place beds** (4)
- **Taxi and takeoff** (12)
- **Landing** (18)
- **The carrier deck** (17)
- **The flight line** (18)
- **The scramble** (8)
- **The ground battery** (20)
- **The dive siren** (6)
- **Rockets** (9)
- **The torpedo** (6)

46 of the files are seamless loops (`*_loop`): `rotary_idle_loop`, `rotary_cruise_loop`, `rotary_full_loop`, `inline_idle_loop`, `inline_cruise_loop`, `inline_full_loop`, `radial_idle_loop`, `radial_cruise_loop`, `radial_full_loop`, `bomber_formation_overhead_loop`, `radio_static_loop`, `cockpit_cruise_loop`, `cockpit_full_throttle_loop`, `cockpit_canopy_open_loop`, `twin_mg_fire_loop`, `wing_guns_fire_loop`, `cannon_fire_loop`, `engine_smoking_loop`, `fire_on_board_loop`, `flak_barrage_loop`, `stall_warning_loop`, `spin_loop`, `engine_windmill_loop`, `parachute_descent_loop`, `wreck_burning_loop`, `airfield_dawn_bed_loop`, `high_altitude_bed_loop`, `bomber_interior_bed_loop`, `night_raid_bed_loop`, `rotary_taxi_grass_loop`, `rotary_taxi_runway_loop`, `inline_taxi_grass_loop`, `inline_taxi_runway_loop`, `radial_taxi_grass_loop`, `radial_taxi_runway_loop`, `carrier_deck_bed_loop`, `refuel_flow_loop`, `scramble_bell_loop`, `air_raid_siren_wail_loop`, `light_aa_gun_fire_loop`, `searchlight_arc_loop`, `aa_battery_bed_loop`, `dive_siren_slow_loop`, `dive_siren_medium_loop`, `dive_siren_fast_loop`, `torpedo_running_loop`.

## Three engines, three throttle settings each

- **WW1 rotary (nine cylinders, two blade propeller, direct drive)**: `rotary_idle_loop` (600 rpm, 1909 Hz), `rotary_cruise_loop` (1080 rpm, 2513 Hz), `rotary_full_loop` (1320 rpm, 3204 Hz).
- **WW2 V12 inline (twelve cylinders, three blade propeller, reduction gear)**: `inline_idle_loop` (780 rpm, 1206 Hz), `inline_cruise_loop` (2040 rpm, 1687 Hz), `inline_full_loop` (2880 rpm, 2366 Hz).
- **WW2 radial (nine cylinders, three blade propeller, reduction gear)**: `radial_idle_loop` (720 rpm, 1197 Hz), `radial_cruise_loop` (1800 rpm, 1601 Hz), `radial_full_loop` (2400 rpm, 2165 Hz).

Every throttle setting is a seamless loop holding a whole number of cylinder firings and a whole number of propeller blade passes, so the wrap is the steady state. Each rung measures brighter than the last: crossfade between them as the throttle moves. The Hz figures in this Readme are brightness (the spectral centroid of the shipped file), not pitch. Every ladder in the pack climbs at every step on its own axis: brightness for 4 of them (the three engines and the dive siren by airspeed), length for `arrestor_wire_by_weight`; 10 steps over 5 ladders, 0 failing. `rotary_blip_switch` is the WW1 pilot cutting the ignition in and out to slow a rotary; `inline_dive`, `radial_dive` and `inline_pull_out` climb and fall with airspeed.

## Pass-bys

`rotary_pass_by` (50 m/s, closest 20 m), `inline_pass_by_slow` (70 m/s, closest 25 m), `inline_pass_by_fast` (125 m/s, closest 18 m), `inline_pass_by_dive` (175 m/s, closest 14 m), `radial_pass_by_slow` (65 m/s, closest 30 m), `radial_pass_by_fast` (115 m/s, closest 20 m), `radial_pass_by_dive` (165 m/s, closest 15 m). The pitch shift, the level and the loss of high end with distance are computed from where the plane is when each sound left it, not drawn as a pitch bend. `bomber_formation_overhead_loop` is a formation droning over at height.

## Four events heard from three distances

| | close | mid distance | far |
| --- | --- | --- | --- |
| **a flak burst** | `flak_burst_close` (1.04 s) | `flak_burst_mid` (1.82 s) | `flak_burst_far` (4.37 s) |
| **a bomb impact** | `bomb_impact_close` (3.26 s) | `bomb_impact_mid` (3.69 s) | `bomb_impact_far` (5.33 s) |
| **a 20 mm cannon burst** | `cannon_heard_close` (1.03 s) | `cannon_heard_mid` (1.87 s) | `cannon_heard_far` (4.11 s) |
| **a wing gun burst** | `wing_guns_heard_close` (0.71 s) | `wing_guns_heard_mid` (1.53 s) | `wing_guns_heard_far` (2.47 s) |

Close, the crack and the full spectrum. From close to mid distance the top end rolls off (every mid file measures darker than its close one); from mid to far the tail grows (every far file is the longest of its row), while the brightness changes little. Measured on the shipped files: 12 distance pairs and 18 event pairs, 0 too close (at least 9% apart in brightness or 18% in length).

## 10 machines, 36 states

- **WW1 rotary (nine cylinders, two blade propeller, direct drive)**: start `rotary_start`, move `rotary_cruise_loop`, stop `rotary_shutdown`, fail `rotary_sputter_out`
- **WW2 V12 inline (twelve cylinders, three blade propeller, reduction gear)**: start `inline_start`, move `inline_cruise_loop`, stop `inline_shutdown`, fail `inline_sputter_out`
- **WW2 radial (nine cylinders, three blade propeller, reduction gear)**: start `radial_start`, move `radial_cruise_loop`, stop `radial_shutdown`, fail `radial_sputter_out`
- **Synchronised twin machine guns**: start `twin_mg_fire_start`, move `twin_mg_fire_loop`, stop `twin_mg_fire_stop`, fail `twin_mg_jam`
- **Wing guns**: start `wing_guns_fire_start`, move `wing_guns_fire_loop`, stop `wing_guns_fire_stop`, fail `wing_guns_jam`
- **20 mm cannon**: start `cannon_fire_start`, move `cannon_fire_loop`, stop `cannon_fire_stop`, fail `cannon_jam`
- **Refuelling bowser pump and hose**: start `refuel_pump_start`, move `refuel_flow_loop`, stop `refuel_pump_stop`, fail `refuel_tank_overflow`
- **Air raid siren (motor driven, one tone)**: start `air_raid_siren_wind_up`, move `air_raid_siren_wail_loop`, stop `air_raid_siren_wind_down`
- **Carbon arc searchlight**: start `searchlight_strike`, move `searchlight_arc_loop`
- **Aerial torpedo**: start `torpedo_water_entry_01` or `torpedo_water_entry_02`, move `torpedo_running_loop`, stop `torpedo_hit_ship`

Every machine has a start and a loop while it runs; 9 of them have a stop and 7 the way they fail (an engine sputtering out of fuel, a gun jamming, the bowser's tank overflowing). Not every machine has all four: the air raid siren ships no fail state; the carbon arc searchlight ships no stop or fail state; the aerial torpedo ships no fail state. 36 states over 10 machines. No two states of one machine sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## The ground and the deck (new in 1.1.0)

- **Taxiing**: the rotary at 780 rpm (between its 600 rpm idle and 1080 rpm cruise); the inline at 1020 rpm (between its 780 rpm idle and 2040 rpm cruise); the radial at 960 rpm (between its 720 rpm idle and 1800 rpm cruise), on grass and on a runway: `rotary_taxi_grass_loop`, `rotary_taxi_runway_loop`, `inline_taxi_grass_loop`, `inline_taxi_runway_loop`, `radial_taxi_grass_loop`, `radial_taxi_runway_loop`. Each is a seamless loop of whole firings and blade passes, like the throttle settings.
- **Takeoff**: `rotary_takeoff_grass`, `inline_takeoff_grass`, `inline_takeoff_runway`, `radial_takeoff_grass`, `radial_takeoff_runway`, `radial_takeoff_carrier_deck`, from the throttle opening to the climb away; the tyres stop at lift off.
- **Landing**: touchdowns on grass, runway and a carrier deck, tyre chirps, rollouts, brakes, and the landings that go wrong (`ground_swerve_wingtip_scrape`, `nose_over`, `belly_landing`).
- **The carrier deck**: the catapult from `catapult_hook_up` to `catapult_shuttle_return`, `tail_hook_lowered`, the arrestor wire taking a light, a medium and a heavy aircraft (`arrestor_wire_catch_light` 1.87 s, `arrestor_wire_catch_medium` 2.76 s, `arrestor_wire_catch_heavy` 4.06 s: a ladder by weight, each heavier catch longer), the reset, the wave off, the barrier, the deck lift and the tie downs, and `carrier_deck_bed_loop`.
- **The flight line**: chocks, a magneto check run up for the V12 and the radial, the refuelling bowser (start, flow loop, stop, and the tank overflowing), ammunition belts, cowling panels, the starter trolley, climbing in, the harness, the hangar door.
- **The scramble**: `scramble_bell_loop` (one pitch, held), the hand bell, the hut door, running to the aircraft, and the air raid siren from `air_raid_siren_wind_up` through `air_raid_siren_wail_loop` to `air_raid_siren_wind_down`, plus `all_clear_siren` (one steady tone).
- **The ground battery**, heard from its own gun pit: a light gun (single shots, a fire loop, clips, cases, the traverse handwheel), a heavy gun (shots, breech, rammer), the searchlight (`searchlight_strike`, `searchlight_arc_loop`), flak bursting overhead, splinters falling on the roofs, and `aa_battery_bed_loop`.
- **The dive siren**: `dive_siren_slow_loop` (brightness 2181 Hz), `dive_siren_medium_loop` (brightness 3029 Hz), `dive_siren_fast_loop` (brightness 4094 Hz), a ladder by airspeed, plus `dive_siren_whole_dive` and the dive brakes.
- **Rockets**: rail launches, an eight rocket salvo, one flying past with computed Doppler, and impacts into ground, water and armour.
- **The torpedo**: `torpedo_release`, the water entry, `torpedo_running_loop` heard through the water, a hit on a ship and a hit far off.

## If you also own our other combat packs

- **Barrage (shmup and bullet hell)**: for each of the 17 roles the two packs share (rapid fire, explosions, a bomb, the engine, hits on armour, a warning, something fast flying past and a rocket away), one file from each pack was measured against the other, and every pair differs by at least 9% in brightness or 18% in length.
- **Leeward 02, The Sea Fight (age of sail naval battle)**: for each of the 17 roles the two packs share (shells whistling in, the big explosions, things falling into the water, fire, holed canvas, smoke, splinters and a parting stay), one file from each pack was measured against the other, and every pair differs by at least 9% in brightness or 18% in length.

That is 34 shared roles in all, and no file in this pack carries the samples of any file in either. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.22 dB**.

**Anti repetition.** 33 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Engines.** **Godot 4**: import the `wav` folder for the 46 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put every `_loop` file in `audio/bgs` (RPG Maker loops BGS and BGM, never SE) and the rest in `audio/se`. Files inside your game's own audio folders are part of your game build, which the licence allows. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Each engine is a train of cylinder firing pulses through an exhaust and a propeller whose blades chop the air at their own rate; the guns are a crack, an action and the airframe answering; steel, aluminium skin, brass, glass, wood, doped fabric and Bakelite are modal material models struck by contacts of different hardness; wind and fire are shaped noise; the pass-bys solve for where the plane was when each sound left it; tyres on grass, runway and deck planking are a rumble that follows ground speed plus the surface's own bumps and joints; the cockpit, the bomber's fuselage, the airfield, the open sky, a carrier's flight deck, a sandbagged gun pit and a steel hangar are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice: the bells are struck at one pitch, and each siren is one tone rising and falling with its rotor or its airspeed, never a melody or a phrase. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art is AI generated; the gallery plates are drawn by code from the shipped files.

## Honest limits

- These are **synthesised** sounds, not recordings of real aircraft, guns or explosions. There are no voices and no radio chatter.
- The measurements in `pack_proof.json` (2577 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Dogfight — Propeller Plane Air Combat Sound Effects* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
