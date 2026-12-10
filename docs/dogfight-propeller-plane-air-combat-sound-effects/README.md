# Dogfight: Propeller Plane Air Combat Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Dogfight: Propeller Plane Air Combat Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/dogfight-propeller-plane-air-combat-sound-effects  
**Docs published:** 2026-12-10


---

# Dogfight — Propeller Plane Air Combat Sound Effects

**138 sound effects for a WW1 or WW2 propeller plane combat game: three piston engines (a WW1 rotary, a WW2 V12 inline and a WW2 radial) from start to sputtering out, each at idle, cruise and full throttle; fighters flown past with the Doppler computed from the geometry; the cockpit and its switches; synchronised machine guns, wing guns, a 20 mm cannon and the rear gunner; flak, bombs and cannon heard from three distances; taking hits; the bomb run; and the end, from the stall warning to the parachute and the wreck.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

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

29 of the files are seamless loops (`*_loop`): `rotary_idle_loop`, `rotary_cruise_loop`, `rotary_full_loop`, `inline_idle_loop`, `inline_cruise_loop`, `inline_full_loop`, `radial_idle_loop`, `radial_cruise_loop`, `radial_full_loop`, `bomber_formation_overhead_loop`, `radio_static_loop`, `cockpit_cruise_loop`, `cockpit_full_throttle_loop`, `cockpit_canopy_open_loop`, `twin_mg_fire_loop`, `wing_guns_fire_loop`, `cannon_fire_loop`, `engine_smoking_loop`, `fire_on_board_loop`, `flak_barrage_loop`, `stall_warning_loop`, `spin_loop`, `engine_windmill_loop`, `parachute_descent_loop`, `wreck_burning_loop`, `airfield_dawn_bed_loop`, `high_altitude_bed_loop`, `bomber_interior_bed_loop`, `night_raid_bed_loop`.

## Three engines, three throttle settings each

- **WW1 rotary (nine cylinders, two blade propeller, direct drive)**: `rotary_idle_loop` (600 rpm, 1909 Hz), `rotary_cruise_loop` (1080 rpm, 2513 Hz), `rotary_full_loop` (1320 rpm, 3204 Hz).
- **WW2 V12 inline (twelve cylinders, three blade propeller, reduction gear)**: `inline_idle_loop` (780 rpm, 1206 Hz), `inline_cruise_loop` (2040 rpm, 1687 Hz), `inline_full_loop` (2880 rpm, 2366 Hz).
- **WW2 radial (nine cylinders, three blade propeller, reduction gear)**: `radial_idle_loop` (720 rpm, 1197 Hz), `radial_cruise_loop` (1800 rpm, 1601 Hz), `radial_full_loop` (2400 rpm, 2165 Hz).

Every throttle setting is a seamless loop holding a whole number of cylinder firings and a whole number of propeller blade passes, so the wrap is the steady state. Each rung measures brighter than the last (6 steps, 0 failing): crossfade between them as the throttle moves. `rotary_blip_switch` is the WW1 pilot cutting the ignition in and out to slow a rotary; `inline_dive`, `radial_dive` and `inline_pull_out` climb and fall with airspeed.

## Pass-bys

`rotary_pass_by` (50 m/s, closest 20 m), `inline_pass_by_slow` (70 m/s, closest 25 m), `inline_pass_by_fast` (125 m/s, closest 18 m), `inline_pass_by_dive` (175 m/s, closest 14 m), `radial_pass_by_slow` (65 m/s, closest 30 m), `radial_pass_by_fast` (115 m/s, closest 20 m), `radial_pass_by_dive` (165 m/s, closest 15 m). The pitch shift, the level and the loss of high end with distance are computed from where the plane is when each sound left it, not drawn as a pitch bend. `bomber_formation_overhead_loop` is a formation droning over at height.

## Four events heard from three distances

| | close | mid distance | far |
| --- | --- | --- | --- |
| **a flak burst** | `flak_burst_close` (1.04 s) | `flak_burst_mid` (1.82 s) | `flak_burst_far` (4.37 s) |
| **a bomb impact** | `bomb_impact_close` (3.26 s) | `bomb_impact_mid` (3.69 s) | `bomb_impact_far` (5.33 s) |
| **a 20 mm cannon burst** | `cannon_heard_close` (1.03 s) | `cannon_heard_mid` (1.87 s) | `cannon_heard_far` (4.11 s) |
| **a wing gun burst** | `wing_guns_heard_close` (0.71 s) | `wing_guns_heard_mid` (1.53 s) | `wing_guns_heard_far` (2.47 s) |

Close, the crack and the full spectrum; at mid distance, the top rolled off and the sky answering; far, a low thump and a long tail. Measured on the shipped files: 12 distance pairs and 18 event pairs, 0 too close (at least 9% apart in brightness or 18% in length).

## Six machines from start to failure

- **WW1 rotary (nine cylinders, two blade propeller, direct drive)**: start `rotary_start`, move `rotary_cruise_loop`, stop `rotary_shutdown`, fail `rotary_sputter_out`
- **WW2 V12 inline (twelve cylinders, three blade propeller, reduction gear)**: start `inline_start`, move `inline_cruise_loop`, stop `inline_shutdown`, fail `inline_sputter_out`
- **WW2 radial (nine cylinders, three blade propeller, reduction gear)**: start `radial_start`, move `radial_cruise_loop`, stop `radial_shutdown`, fail `radial_sputter_out`
- **Synchronised twin machine guns**: start `twin_mg_fire_start`, move `twin_mg_fire_loop`, stop `twin_mg_fire_stop`, fail `twin_mg_jam`
- **Wing guns**: start `wing_guns_fire_start`, move `wing_guns_fire_loop`, stop `wing_guns_fire_stop`, fail `wing_guns_jam`
- **20 mm cannon**: start `cannon_fire_start`, move `cannon_fire_loop`, stop `cannon_fire_stop`, fail `cannon_jam`

Start, a loop while it runs, stop, and the way it fails (an engine sputtering out of fuel, a gun jamming). No two states of one machine sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## If you also own our other combat packs

- **Barrage (shmup and bullet hell)**: the 16 roles the two packs share (rapid fire, explosions, bombs, hits, warnings, fire and smoke) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Leeward 02, The Sea Fight (age of sail naval battle)**: the 15 roles the two packs share (rapid fire, explosions, bombs, hits, warnings, fire and smoke) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 31 shared roles in all, and no file in this pack carries the samples of any file in either. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.19 dB**.

**Anti repetition.** 15 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Engines.** **Godot 4**: import the `wav` folder for the 29 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the engine, cockpit and place loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Each engine is a train of cylinder firing pulses through an exhaust and a propeller whose blades chop the air at their own rate; the guns are a crack, an action and the airframe answering; steel, aluminium skin, brass, glass, wood, doped fabric and Bakelite are modal material models struck by contacts of different hardness; wind and fire are shaped noise; the pass-bys solve for where the plane was when each sound left it; the cockpit, the bomber's fuselage, the airfield and the open sky are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of real aircraft, guns or explosions. There are no voices and no radio chatter.
- The measurements in `pack_proof.json` (1282 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Dogfight — Propeller Plane Air Combat Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
