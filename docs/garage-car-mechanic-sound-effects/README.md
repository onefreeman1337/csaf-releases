# Garage: Car Mechanic Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Garage: Car Mechanic Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/garage-car-mechanic-sound-effects  
**Docs published:** 2026-12-09


---

# Garage — Car Mechanic Sound Effects

**144 sound effects for a car mechanic or garage game: the two post lift, the floor jack, the creeper and the compressor; the impact wrench, ratchets, the breaker bar and the torque wrench; the engine you strip down and start again (bonnet, bolts, oil, filter, plugs, belt, battery, the crank that fails three ways and the one that catches); the tyre bay; and the job itself, from the part arriving to the car keys handed back.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The bay** (35)
- **The tools** (30)
- **The engine** (36)
- **The tyre bay** (18)
- **The job** (8)
- **Heard from three places** (12)
- **Place beds** (5)

17 of the files are seamless loops (`*_loop`): `lift_raise_loop`, `lift_lower_loop`, `creeper_roll_loop`, `compressor_run_loop`, `oil_drain_loop`, `engine_idle_loop`, `engine_fast_idle_loop`, `engine_high_rev_loop`, `engine_misfire_loop`, `engine_rod_knock_loop`, `tyre_changer_spin_loop`, `balancer_spin_loop`, `workshop_bay_bed_loop`, `under_the_car_bed_loop`, `tyre_bay_bed_loop`, `office_bed_loop`, `after_hours_bed_loop`.

## The engine on the lift

**Idle, fast idle and held revs**: `engine_idle_loop` (1341 Hz), `engine_fast_idle_loop` (1681 Hz), `engine_high_rev_loop` (2214 Hz). A four cylinder engine firing twice per turn of the crank: idle 780 rpm, fast idle 1500 rpm, high rev 3200 rpm. Every speed is a seamless loop; crossfade between them.

**Three rev tests**: `rev_test_light` (1680 Hz), `rev_test_medium` (2199 Hz), `rev_test_full` (2906 Hz). Blipped from idle and back: light to 1700 rpm, medium to 3400 rpm, full to 6200 rpm.

Each rung measures brighter than the last (4 steps, 0 failing). Two faults ship as loops at idle: `engine_misfire_loop` (one firing in six missing, the next one harder) and `engine_rod_knock_loop` (a knock once a turn).

## The crank that fails, three ways, and the one that catches

- `crank_dead_click`: a flat battery. The solenoid clicks, nothing turns, twice.
- `crank_slow_grind`: a weak battery. The starter drags slower at every compression, then gives up.
- `crank_flooded_cough`: too much fuel. It cranks and coughs and never catches.
- `crank_catches`: it turns, fires, flares and settles towards idle.

## Four events heard from three places

| | under the car | in the bay | from the office |
| --- | --- | --- | --- |
| **the impact wrench** | `impact_from_under_car` (0.91 s) | `impact_from_bay` (1.35 s) | `impact_from_office` (1.35 s) |
| **a rev** | `rev_from_under_car` (2.24 s) | `rev_from_bay` (2.60 s) | `rev_from_office` (2.54 s) |
| **the blow gun** | `blow_from_under_car` (0.74 s) | `blow_from_bay` (1.43 s) | `blow_from_office` (1.38 s) |
| **a dropped spanner** | `drop_from_under_car` (0.64 s) | `drop_from_bay` (0.97 s) | `drop_from_office` (0.89 s) |

Under the car the source is a hand's width away and the floor pan answers; in the bay the concrete and the steel roof carry it; from the office it comes through a block wall and the service window with the top gone. Measured on the shipped files: 12 place pairs and 18 event pairs, 0 too close (at least 9% apart in brightness or 18% in length).

## Six machines from start to failure

- **Two post lift, raising**: start `lift_raise_start`, move `lift_raise_loop`, stop `lift_raise_stop`, fail `lift_strain_fail`
- **Two post lift, lowering**: start `lift_lower_start`, move `lift_lower_loop`, stop `lift_lower_stop`, fail `lift_lower_jerk_fail`
- **Air compressor**: start `compressor_start`, move `compressor_run_loop`, stop `compressor_cut_out`, fail `compressor_stall`
- **The engine**: start `crank_catches`, move `engine_idle_loop`, stop `engine_shut_off`, fail `crank_flooded_cough`
- **Tyre changer**: start `tyre_changer_start`, move `tyre_changer_spin_loop`, stop `tyre_changer_stop`, fail `tyre_changer_bead_slip`
- **Wheel balancer**: start `balancer_spin_up`, move `balancer_spin_loop`, stop `balancer_spin_down`, fail `balancer_wobble_fail`

Start, a loop while it runs, stop, and the way it fails. No two states of one machine sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## If you also own our other vehicle packs

Haulage (vehicles, motors and machines under load) carries a small workshop row, and Pit Lane (racing) carries a pit stop wheel gun and air jack. Garage is the whole repair job around them.

- **Haulage**: the 29 roles the two packs share were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Pit Lane**: the 12 roles the two packs share were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 41 shared roles in all, and no file in this pack carries the samples of any file in either. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.97 dB**.

**Anti repetition.** 28 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Engines.** **Godot 4**: import the `wav` folder for the 17 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the machine and place loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Tool steel, small hardened parts, cast iron, sheet steel, aluminium, rubber, plastic, lead and cardboard are modal material models struck or dragged by contacts of different hardness; air is shaped noise; oil is built from the physics of ringing bubbles, bigger and slower than water's; the engine is a train of firing pulses, the starter a motor whose whine sags at every compression, the impact wrench a vane motor and a hammer; the bay, the space under the car, the tyre bay and the office are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of real cars, tools or workshops. There are no voices and no radio.
- The measurements in `pack_proof.json` (1324 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Garage — Car Mechanic Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
