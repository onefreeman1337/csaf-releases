# Triage: Hospital and Medical Horror Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Triage: Hospital and Medical Horror Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/triage-hospital-and-medical-horror-sound-effects  
**Docs published:** 2026-12-10


---

# Triage — Hospital and Medical Horror Sound Effects

**154 sound effects for a hospital level, by day and by night: the working ward (gurneys and wheelchairs rolling at three speeds, the IV pole, drip and infusion pump, curtains, bed rails and the bed motor, the call button, a bedside monitor at three oxygen saturations and its alarms, pills, syringes, gloves, charts, sharps, the ward doors, the keycard and the lift), the operating theatre (instruments on the tray, the surgical drill, the bone saw, suction, cautery, the scrub sink, the ventilator and the defibrillator), and the night shift gone wrong (12 ward sounds with a horror twin, slams, crashes and the morgue drawer), with five place beds from the day ward to the morgue's cold room.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The working ward** (95)
- **The operating theatre** (35)
- **The night shift gone wrong** (19)
- **Place beds** (5)

37 of the files are seamless loops (`*_loop`): `gurney_linoleum_slow_loop`, `gurney_linoleum_walk_loop`, `gurney_linoleum_rush_loop`, `gurney_tile_slow_loop`, `gurney_tile_walk_loop`, `gurney_tile_rush_loop`, `wheelchair_linoleum_slow_loop`, `wheelchair_linoleum_walk_loop`, `wheelchair_linoleum_rush_loop`, `iv_pole_roll_loop`, `iv_drip_loop`, `infusion_pump_run_loop`, `infusion_pump_occlusion_alarm_loop`, `med_cart_roll_loop`, `monitor_rest_loop`, `monitor_rising_loop`, `monitor_failing_loop`, `monitor_alarm_medium_loop`, `monitor_alarm_high_loop`, `lift_travel_loop`, `tube_light_hum_loop`, `drill_run_loop`, `bone_saw_run_loop`, `suction_run_loop`, `scrub_sink_run_loop`, `ventilator_bellows_loop`, `defib_charged_loop`, `gurney_rolling_alone_loop`, `wheelchair_rolling_alone_loop`, `monitor_empty_room_loop`, `tube_light_flicker_loop`, `alarm_unanswered_loop`, `ward_day_bed_loop`, `ward_night_bed_loop`, `corridor_night_bed_loop`, `operating_theatre_bed_loop`, `morgue_cold_room_bed_loop`.

## Every ward sound and its horror twin

| object | normal | gone wrong | what moved |
| --- | --- | --- | --- |
| **the PA chime** | `pa_chime` | `pa_chime_wrong` | slowed to 0.55x and detuned a quarter tone flat, in an empty ward |
| **the nurse call chime** | `call_chime` | `call_chime_wrong` | the tone sags as it rings, stuttering |
| **the lift arrival ding** | `lift_arrival_ding` | `lift_ding_wrong_floor` | struck lower and late, the bell cracked |
| **the privacy curtain** | `curtain_pull_open` | `curtain_drag_alone` | dragged slowly by nobody |
| **the gurney** | `gurney_linoleum_walk_loop` | `gurney_rolling_alone_loop` | rolling alone at a crawl on one squeaking caster |
| **the wheelchair** | `wheelchair_linoleum_walk_loop` | `wheelchair_rolling_alone_loop` | rolling alone, the push rim ticking |
| **the bedside monitor** | `monitor_rest_loop` | `monitor_empty_room_loop` | heard from an empty room down the corridor, slowed to 60 beats a minute |
| **the IV drip** | `iv_drip_loop` | `iv_drip_slowing` | slowing until it stops |
| **the tube light** | `tube_light_hum_loop` | `tube_light_flicker_loop` | the ballast failing, the tube stuttering |
| **the ward swing doors** | `swing_doors_push_through` | `swing_door_creak_alone` | opening slowly on their own, the hinge creaking |
| **the bed motor** | `bed_motor_raise` | `bed_motor_by_itself` | running by itself in jerks |
| **the monitor alarm** | `monitor_alarm_high_loop` | `alarm_unanswered_loop` | unanswered, the speaker distorting, a corridor away |

Fire the normal sound all level long, then swap in its twin when the lights go. Measured on the shipped files: 12 normal and twin pairs and 132 pairs between objects, 0 too close (at least 9% apart in brightness or 18% in length).

## Wheels at three speeds

- `gurney_linoleum_slow_loop` (0.60 m/s, 1376 Hz), `gurney_linoleum_walk_loop` (1.20 m/s, 1974 Hz), `gurney_linoleum_rush_loop` (2.25 m/s, 2797 Hz).
- `gurney_tile_slow_loop` (0.60 m/s, 919 Hz), `gurney_tile_walk_loop` (1.20 m/s, 1431 Hz), `gurney_tile_rush_loop` (2.25 m/s, 2222 Hz).
- `wheelchair_linoleum_slow_loop` (0.72 m/s, 1235 Hz), `wheelchair_linoleum_walk_loop` (1.44 m/s, 1669 Hz), `wheelchair_linoleum_rush_loop` (2.16 m/s, 2319 Hz).

Every speed is a seamless loop holding a whole number of wheel turns and floor joints, so the wrap is the steady state. Crossfade up the ladder as the player runs.

## The bedside monitor as the patient worsens

`monitor_rest_loop` (SpO2 98%, 72 beats a minute), `monitor_rising_loop` (SpO2 91%, 108 beats a minute), `monitor_failing_loop` (SpO2 84%, 144 beats a minute). The pulse tone falls a semitone for every percent of oxygen saturation while the heart rate climbs, so one value in your game drives both. `monitor_alarm_medium_loop` and `monitor_alarm_high_loop` are the two alarm priorities; `monitor_alarm_silence` is the silence key with its acknowledging chirp, and `monitor_lead_off` is the low triple tone for a lead that has come off.

The ladders measured from the shipped files: 8 steps, each at least 8% brighter (or darker, for the monitor) than the one before; 0 failing.

## 9 machines from start to stop

- **gurney (four 125 mm swivel casters)**: start `gurney_start`, move `gurney_linoleum_walk_loop`, stop `gurney_stop`, fail `gurney_caster_jam`
- **wheelchair (24 inch rear wheels, small front casters)**: start `wheelchair_start`, move `wheelchair_linoleum_walk_loop`, stop `wheelchair_brake_set`
- **infusion pump**: start `infusion_pump_start`, move `infusion_pump_run_loop`, stop `infusion_pump_stop`, fail `infusion_pump_occlusion_alarm_loop`
- **surgical drill**: start `drill_start`, move `drill_run_loop`, stop `drill_stop`
- **oscillating bone saw**: start `bone_saw_start`, move `bone_saw_run_loop`, stop `bone_saw_stop`
- **suction unit**: start `suction_start`, move `suction_run_loop`, stop `suction_stop`
- **scrub sink (knee lever)**: start `scrub_sink_on`, move `scrub_sink_run_loop`, stop `scrub_sink_off`
- **hospital lift**: doors close `lift_doors_close`, travel `lift_travel_loop`, arrival `lift_arrival_ding`, doors open `lift_doors_open`
- **defibrillator**: charge `defib_charge`, charged and ready `defib_charged_loop`, shock `defib_discharge`, disarm `defib_disarm`

Start it, loop it while it runs, stop it, and where the machine has one, the failure (a caster jamming, a pump alarm for a blocked line, a defibrillator disarmed). No two states of one machine sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## If you also own our other packs

- **Haulage (vehicles, motors and machines under load)**: the 10 roles the two packs share (power tools spinning up, running and spinning down, a compressor and a pump) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Dread (horror atmospheres and stingers)**: the 12 roles the two packs share (slammed and creaking doors, thuds, drips, glass, scrapes, heartbeats, hollow rooms and static) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 22 shared roles in all, and no file in this pack carries the samples of any file in either. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.97 dB**.

**Anti repetition.** 21 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Engines.** **Godot 4**: import the `wav` folder for the 37 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the place beds, the hums and the running machines in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Casters and wheels are a rolling period of rotation and floor joints; steel, aluminium, plastic, glass, rubber and board are modal material models struck by contacts of different hardness; the drill, the bone saw and the suction are motors with their own load; the monitor and the alarms are tones and pulses built on whole beats so they loop; air, water and the ventilator are shaped noise; the ward, the corridor, the theatre, the lift, an empty room and the morgue are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real hospital, real medical devices or real alarms. They are not modelled on any manufacturer's device and are not suitable for any medical or safety use. There are no voices, no screams and no PA announcements.
- The measurements in `pack_proof.json` (1434 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Triage — Hospital and Medical Horror Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
