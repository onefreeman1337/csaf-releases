# Repose: Morgue, Funeral Home and Crematorium Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Repose: Morgue, Funeral Home and Crematorium Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/repose-morgue-funeral-home-and-crematorium-sound-effects  
**Docs published:** 2026-12-16


---

# Repose: Morgue, Funeral Home and Crematorium Sound Effects

**149 sound effects for the building where the dead are kept: the cold room (the walk in door, the chamber doors and their latches, the body trays rolled out and in, empty and loaded, the tray lifter, the compressor and the temperature alarm), the body (the body bag unzipped and zipped at three speeds, the toe tag, the sheet, the transfer board, the scale and the personal effects), the prep room (the tilting table and its drain, the faucet and the hose, the instruments, the embalming machine at three pressures, the aspirator, cabinets and drawers), the crematorium (the retort door, the casket charged in, the burner from preheat to full fire, cooling, the hearth rake, the ash pan, the processor and the urn), the funeral home (casket lids in wood and metal, the church truck on carpet and on tile at three speeds, the chapel doors, the guest book, the pews and the candle), the graveside (the lowering device, the vault lid, earth on the lid), the hearse and its deck rollers, and the night shift gone wrong (horror twins of 14 everyday sounds, a power cut, a burner flaring and something dragged), with six place beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The cold room** (19)
- **The body** (18)
- **The prep room** (24)
- **The crematorium** (24)
- **The funeral home** (26)
- **The graveside** (8)
- **The hearse** (7)
- **The night shift gone wrong** (17)
- **Place beds** (6)

31 of the files are seamless loops (`*_loop`): `compressor_run_loop`, `temperature_alarm_loop`, `table_drain_loop`, `faucet_run_loop`, `table_hose_spray_loop`, `embalming_pump_low_loop`, `embalming_pump_medium_loop`, `embalming_pump_high_loop`, `aspirator_run_loop`, `retort_preheat_loop`, `retort_primary_burner_loop`, `retort_full_fire_loop`, `retort_cooling_ticks_loop`, `processor_run_loop`, `church_truck_carpet_slow_loop`, `church_truck_carpet_walk_loop`, `church_truck_carpet_brisk_loop`, `church_truck_tile_slow_loop`, `church_truck_tile_walk_loop`, `church_truck_tile_brisk_loop`, `lowering_device_lowering_loop`, `compressor_failing_loop`, `embalming_pump_running_alone_loop`, `church_truck_rolling_alone_loop`, `lowering_device_reeling_back_loop`, `cold_room_at_night_bed_loop`, `prep_room_bed_loop`, `crematorium_hall_bed_loop`, `chapel_at_night_bed_loop`, `graveside_bed_loop`, `hearse_garage_bed_loop`.

## Every sound and its horror twin

| object | normal | gone wrong | what moved |
| --- | --- | --- | --- |
| **the chamber door** | `chamber_door_opened` | `chamber_door_opens_by_itself` | the latch lifting by itself and the door drawn open slowly on its hinge |
| **the chamber tray** | `tray_rolled_out_loaded` | `tray_rolls_out_by_itself` | rolling out alone in jerks, stopping and starting |
| **the body bag zip** | `body_bag_unzipped_steady` | `body_bag_unzips_from_inside` | opened from within, a tooth at a time, with pauses |
| **the sheet** | `sheet_pulled_back_01` / `sheet_pulled_back_02` | `sheet_slides_off_by_itself` | slipping off the table slowly, nobody pulling |
| **the cold room compressor** | `compressor_run_loop` | `compressor_failing_loop` | stalling and catching, the relay chattering |
| **the embalming pump** | `embalming_pump_low_loop` | `embalming_pump_running_alone_loop` | running by itself at an uneven rate, the motor labouring |
| **the retort door seal** | `retort_door_sealed` | `retort_door_will_not_seal` | the clamp slipping, the door banging back off its seat |
| **a knock on a chamber door** | `chamber_door_rapped` | `knocking_from_inside_a_chamber` | muffled, from the inside, slower each time |
| **the casket lid** | `casket_lid_closed_wood` | `casket_lid_pushed_from_inside` | thumps under the lid, the lid lifting a crack and falling back |
| **the church truck** | `church_truck_tile_walk_loop` | `church_truck_rolling_alone_loop` | rolling alone at a crawl down the tiled corridor, one caster squealing |
| **the toe tag** | `toe_tag_tied` | `toe_tag_twitching` | the card tag ticking against the tray as the foot twitches |
| **the prep room faucet** | `faucet_on` | `faucet_turns_on_by_itself` | the valve squealing open slowly, the pipes knocking |
| **the lowering device** | `lowering_device_lowering_loop` | `lowering_device_reeling_back_loop` | the straps reeling back up, the ratchet clicking |
| **the chapel doors** | `chapel_doors_opened` | `chapel_doors_open_by_themselves` | swinging open slowly with nobody there, the hinges groaning |

Use the normal sound through the working day, then swap in its twin when the night shift goes wrong. Measured on the shipped files: 14 normal and twin pairs and 182 pairs between objects, 0 too close (at least 9% apart in brightness or 18% in length).

## The church truck at three speeds, on carpet and on tile

- `church_truck_carpet_slow_loop` (0.63 m/s, 680 Hz), `church_truck_carpet_walk_loop` (1.00 m/s, 963 Hz), `church_truck_carpet_brisk_loop` (1.50 m/s, 1327 Hz).
- `church_truck_tile_slow_loop` (0.63 m/s, 580 Hz), `church_truck_tile_walk_loop` (1.00 m/s, 793 Hz), `church_truck_tile_brisk_loop` (1.50 m/s, 1145 Hz).

Every speed is a seamless loop holding a whole number of caster turns (and, on tile, floor joints), so the wrap is the steady state. Crossfade up the ladder as the procession speeds up.

## The body bag, the embalming pump and the retort

- `body_bag_unzipped_slow`, `body_bag_unzipped_steady`, `body_bag_unzipped_fast`; `body_bag_zipped_slow`, `body_bag_zipped_steady`, `body_bag_zipped_fast`: the zip slow, steady and fast, each faster and brighter than the last.
- `embalming_pump_low_loop` (low pressure, 6 pulses a loop), `embalming_pump_medium_loop` (medium pressure, 9 pulses a loop), `embalming_pump_high_loop` (high pressure, 12 pulses a loop): the motor works harder and the pulsation quickens from low to high.
- `retort_preheat_loop` (preheat), `retort_primary_burner_loop` (primary burner), `retort_full_fire_loop` (full fire): the burner roar from preheat to full fire.

The ladders measured from the shipped files: 12 steps, each at least 8% brighter (a higher spectral centroid, the Hz figures above) than the one before; 0 failing.

## 10 machines and fittings, every state

- **cold room compressor**: start `compressor_start`, run `compressor_run_loop`, stop `compressor_stop`, fail `compressor_failing_loop`
- **embalming machine**: start `embalming_machine_switched_on`, run `embalming_pump_medium_loop`, stop `embalming_machine_switched_off`
- **hydro aspirator**: start `aspirator_start`, run `aspirator_run_loop`, stop `aspirator_stop`
- **prep room faucet**: on `faucet_on`, run `faucet_run_loop`, off `faucet_off`
- **retort burner**: start `burner_ignition`, run `retort_full_fire_loop`, stop `burner_shut_down`, cooling down `retort_cooling_ticks_loop`
- **retort door**: raised `retort_door_raised`, lowered `retort_door_lowered`, sealed `retort_door_sealed`, will not seal `retort_door_will_not_seal`
- **cremains processor**: start `processor_start`, run `processor_run_loop`, stop `processor_stop`
- **church truck (a folding steel frame on six 95 mm casters, a casket on top)**: start `church_truck_start`, rolling `church_truck_carpet_walk_loop`, stop `church_truck_stop`
- **graveside lowering device**: brake released `lowering_device_brake_released`, lowering `lowering_device_lowering_loop`, brake set `lowering_device_brake_set`, straps pulled free `lowering_device_straps_pulled_free`
- **hearse deck rollers**: casket slid in `casket_slid_in_on_the_deck_rollers`, deck pins locked `deck_pins_locked`, casket slid out `casket_slid_out_on_the_deck_rollers`

8 of them run: start it, loop it while it runs, stop it, and where the machine has one, the failure or the last state (2 fail: a compressor failing and a retort door that will not seal; a burner also cools down and the lowering straps pull free). The other two (retort door and hearse deck rollers) have no running loop: their states are one shots in order. No two states of one machine or fitting sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## If you also own our other packs

- **Triage (hospital and medical horror)**: the 25 roles the two packs share (the morgue drawer, the cold room, the gurney, the instrument tray, the scrub sink, suction, the pump, drawers, the alarm and doors opening alone) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Black Bell (a plague town)**: the 7 roles the two packs share (earth thrown on the dead, the pyres burning and lit, knocking from inside, a body laid down, a load lowered on a line and a heavy door barred) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Dread (horror atmospheres and stingers)**: the 3 roles the two packs share (the knock, the creaking door, the slam and the distant thud) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 35 shared roles in all; the role figures ship in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those three packs (and in three more of ours) and no file in this pack carries the samples of any of them.

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file a little lower; the inner 80% of the pack sits inside **1.13 dB**.

**Anti repetition.** 15 declared variation sets (files ending `_01`, `_02`, ...): play a random take.

**Engines.** **Godot 4**: import the `wav` folder for the 31 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the place beds, the running machines and the fires in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Steel doors, trays and cabinets, porcelain, bronze, glass, wood and the casket are modal material models struck by contacts of different hardness; the trays, the deck and the church truck roll on a period of casters and rollers; zips, sheets and bags are friction; the pumps, the compressor, the aspirator and the processor are motors with their own load and whole number pulsations so they loop; the retort is turbulent burner noise under slow cycles with crackle above it; water is shaped noise and bubbles; the cold room, the prep room, the crematorium hall, the chapel, the graveside, the hearse garage and the building at night are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art is AI generated; the store charts are drawn from the shipped files by that same AI written code.

## Honest limits

- These are **synthesised** sounds, not recordings of a real morgue, funeral home, crematorium or cemetery, and not modelled on any manufacturer's equipment. There are no voices, no screams, no bodily sounds and no music.
- The hearse is its rear doors, its deck rollers and the removal cot: there is no hearse engine or drive. There are no autopsy tools.
- The measurements in `pack_proof.json` (1383 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, ladders and machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Repose: Morgue, Funeral Home and Crematorium Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
