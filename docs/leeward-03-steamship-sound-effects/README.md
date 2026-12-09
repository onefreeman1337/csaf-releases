# Leeward 03: 128 Steamship and Ironclad Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Leeward 03: 128 Steamship and Ironclad Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/leeward-03-steamship-sound-effects  
**Docs published:** 2026-12-09


---

# Leeward 03 — Steam and Iron

**128 sound effects for a steamship and an ironclad: the engine room and its telegraph, the stokehold and boilers, paddle wheels and the screw at speed, steam whistles from a launch to a liner, the fog siren and the ship's bell, the riveted iron hull, and the ironclad's turret, breech and guns.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Engine** (7)
- **Engine telegraph** (10)
- **Stokehold and boilers** (14)
- **Paddle and screw** (11)
- **Whistles, siren and bell** (17)
- **Iron hull** (25)
- **Ironclad** (23)
- **Heard from three places** (15)
- **Place beds** (6)

20 of the files are seamless loops (`*_loop`): `engine_slow_loop`, `engine_half_loop`, `engine_full_loop`, `engine_flank_loop`, `bilge_pump_loop`, `paddle_s1_loop`, `paddle_s2_loop`, `paddle_s3_loop`, `screw_s1_loop`, `screw_s2_loop`, `screw_s3_loop`, `watertight_door_wheel_loop`, `windlass_heave_loop`, `turret_traverse_loop`, `engine_room_bed_loop`, `stokehold_bed_loop`, `deck_underway_bed_loop`, `paddle_box_bed_loop`, `turret_bed_loop`, `saloon_bed_loop`.

## The engine at four speeds, the drive at three

**The triple expansion engine**: `engine_slow_loop` (1625 Hz), `engine_half_loop` (2281 Hz), `engine_full_loop` (3246 Hz), `engine_flank_loop` (4273 Hz). Three cylinders, a beat at each end of each stroke: slow 45 rpm, half 60 rpm, full 100 rpm, flank 120 rpm.

**The paddle wheels**: `paddle_s1_loop` (2212 Hz), `paddle_s2_loop` (2907 Hz), `paddle_s3_loop` (3687 Hz).

**The screw under the stern**: `screw_s1_loop` (1060 Hz), `screw_s2_loop` (1477 Hz), `screw_s3_loop` (1954 Hz). Heard from the after hold.

Every speed is a seamless loop and each rung measures brighter than the last (7 steps, 0 failing). Crossfade between them as the ship changes speed.

## The engine telegraph

Every order is its own file: `telegraph_stop`, `telegraph_slow_ahead`, `telegraph_half_ahead`, `telegraph_full_ahead`, `telegraph_slow_astern`, `telegraph_half_astern`, `telegraph_full_astern`, plus `telegraph_finished_with_engines` and two replies from the engine room. The handle clicks through one detent per notch from Stop, so a bigger order is a longer sweep; the gong below answers once for ahead and twice for astern.

## Whistle signals

Manoeuvring signals as codes of identical blasts: `signal_altering_to_starboard`, `signal_altering_to_port`, `signal_going_astern`, `signal_danger`, `signal_leaving_berth`. Plus whistles by size (launch, tug, steamer, liner), the fog siren, and the ship's bell struck singly and at two bells and eight bells.

## Five events heard from three places

| | in the engine room | on the open deck | from another ship |
| --- | --- | --- | --- |
| **the whistle** | `whistle_from_engine_room` (1.74 s) | `whistle_from_deck` (1.91 s) | `whistle_from_another_ship` (2.24 s) |
| **the safety valve** | `valve_from_engine_room` (2.21 s) | `valve_from_deck` (2.42 s) | `valve_from_another_ship` (2.73 s) |
| **a heavy gun** | `gun_from_engine_room` (3.10 s) | `gun_from_deck` (3.04 s) | `gun_from_another_ship` (3.20 s) |
| **a shell on armour** | `armour_from_engine_room` (2.02 s) | `armour_from_deck` (1.97 s) | `armour_from_another_ship` (2.42 s) |
| **the fog siren** | `siren_from_engine_room` (3.21 s) | `siren_from_deck` (3.33 s) | `siren_from_another_ship` (3.61 s) |

In the engine room the event comes through the hull and the deckheads, the top gone and the iron room ringing; on deck it is in the open air; from another ship it is across the water, the top stripped by distance. Measured on the shipped files: 15 place pairs and 30 event pairs, 0 too close (at least 9% apart in brightness or 18% in length).

## Five lifecycles

- **Engine**: start `engine_start`, move `engine_half_loop`, stop `engine_wind_down`, fail `engine_stall`
- **Paddle wheels**: start `paddle_engage`, move `paddle_s2_loop`, stop `paddle_disengage`, fail `paddle_float_broken`
- **Turret**: start `turret_traverse_start`, move `turret_traverse_loop`, stop `turret_traverse_stop`, fail `turret_jammed`
- **Watertight door**: start `watertight_door_dogs_off`, move `watertight_door_wheel_loop`, stop `watertight_door_seat`, fail `watertight_door_jammed`
- **Steam windlass**: start `windlass_start`, move `windlass_heave_loop`, stop `windlass_stop`, fail `windlass_chain_slips`

Start, a loop while it runs, stop, and the way it fails. No two states of one lifecycle sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## If you also own our other packs

This is the third Leeward set. Leeward is the sailing ship at sea and in harbour, Leeward 02 is that ship in a sea fight, and Iron Road is the steam locomotive. Steam and Iron is the steamship, which none of them carries.

- **Leeward**: the 17 roles the two packs share were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Leeward 02**: the 14 roles the two packs share were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Iron Road**: the 18 roles the two packs share were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 49 shared roles in all, and no file in this pack carries the samples of any file in those three. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.06 dB**.

**Anti repetition.** 14 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Engines.** **Godot 4**: import the `wav` folder for the 20 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the engine, drive and place loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Cast iron, riveted hull plate, armour, brass, a cast steel bell, chain and oak are modal material models struck or dragged by contacts of different hardness; steam is shaped noise; water is built from the physics of ringing air bubbles; the whistles are pipes under rising steam pressure; the guns are noise bursts, resonant bodies and smoke; the engine room, stokehold, hold, turret, deck and the water between ships are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of real ships, engines or guns. There are no voices: no shouts, orders or cries.
- The measurements in `pack_proof.json` (1183 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Leeward 03 — Steam and Iron* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
