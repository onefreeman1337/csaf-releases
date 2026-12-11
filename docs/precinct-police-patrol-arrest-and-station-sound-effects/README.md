# Precinct: Police Patrol, Arrest and Station Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Precinct: Police Patrol, Arrest and Station Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/precinct-police-patrol-arrest-and-station-sound-effects  
**Docs published:** 2026-12-11


---

# Precinct — Police Patrol, Arrest and Station Sound Effects

**143 sound effects for the work of a patrol officer: the cruiser (doors, the rear door on the back seat, the cage partition, the light bar switched on, flashing at two rates and off, the wail siren spun up, wailing and wound down, the yelp and the hi-lo, the rumbler, the horn, the PA mic keyed, the dash terminal, the radar lock, the trunk and the rifle rack lock); the radio (key-up chirps, the squelch tail on a strong, fair and weak signal, static, the shoulder mic, the channel knob, the dispatch call and emergency tones and an open channel loop); the traffic stop (a knock on the window, the flashlight, a ticket page torn out, the citation printer, the breathalyzer, a road flare struck, burning and snuffed out, cones and the spike strip); the arrest (handcuffs drawn, ratcheted loose, snug and tight, double locked and keyed off, zip cuffs, the expandable baton, the taser armed, test arced, fired and its cartridge ejected, pepper spray, the holster, the duty belt, a suspect on the bonnet); the raid (a grid of the breaching ram on a wooden, a steel and a barricaded door that holds or gives, a door kicked in, riot shields and a shield wall, the flashbang from pin to ringing ears); the station (the desk bell, the buzz-in door, the property tray, fingerprints in ink and on the livescan, the booking camera, the evidence locker, evidence bags and markers, the UV torch, crime scene tape); and six beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The cruiser** (30)
- **The radio** (15)
- **The traffic stop** (17)
- **The arrest** (29)
- **The ram grid** (6)
- **The raid** (11)
- **The station** (29)
- **The beds** (6)

15 of the files are seamless loops (`*_loop`): `light_bar_flasher_slow_loop`, `light_bar_flasher_fast_loop`, `siren_wail_loop`, `siren_yelp_loop`, `siren_hi_lo_loop`, `radio_open_channel_hiss_loop`, `road_flare_burning_loop`, `shield_wall_advancing_loop`, `uv_torch_hum_loop`, `patrol_car_at_night_bed_loop`, `roadside_stop_at_night_bed_loop`, `dispatch_room_bed_loop`, `station_front_desk_bed_loop`, `crime_scene_at_night_bed_loop`, `evidence_room_bed_loop`.

## 4 things that start, run and stop

- **The wail siren**: spun up `siren_wail_spin_up`, wailing `siren_wail_loop`, wound down `siren_wail_wind_down`
- **The light bar**: switched on `light_bar_switched_on`, flashing `light_bar_flasher_slow_loop`, switched off `light_bar_switched_off`
- **A road flare**: struck `road_flare_struck`, burning `road_flare_burning_loop`, snuffed out `road_flare_snuffed_out`
- **The UV torch**: switched on `uv_torch_switched_on`, running `uv_torch_hum_loop`, switched off `uv_torch_switched_off`

Every two states of one of these sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as it runs, then the stop.

## The sirens are our own

Every siren and alert tone was written for this pack and copies no real department's tones. The figures are in `pack.json` under `sirenTones`:

- **Wail**: one sweep between 655 and 1205 Hz every 5 s.
- **Yelp**: 3.2 up-sweeps a second between 720 and 1460 Hz.
- **Hi-lo**: 885 and 645 Hz, 0.5 s each.
- **Rumbler**: a low sweep between 182 and 265 Hz.
- **Dispatch call**: 1370 and 1745 Hz alternating; **emergency**: 1615 Hz warbled 7 times a second.

## The ram grid: three doors, holding or giving

| door | it holds | it gives |
| --- | --- | --- |
| A wooden door | `breaching_ram_wooden_door_holds` (0.92 s) | `breaching_ram_wooden_door_gives` (1.41 s) |
| A steel door | `breaching_ram_steel_door_holds` (2.49 s) | `breaching_ram_steel_door_gives` (3.35 s) |
| A barricaded door | `breaching_ram_barricaded_door_holds` (1.57 s) | `breaching_ram_barricaded_door_gives` (2.01 s) |

One swing of the breaching ram into a wooden door, a steel door and a door barricaded with a cabinet, with the door holding or giving. Every door changes the sound and so does the outcome: across the grid, 9 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `breaching_ram_<door>_<holds|gives>`: play `holds` for each strike that fails and `gives` on the last.

## The ordered runs

- **Handcuffs, by clicks**: `handcuffs_ratcheted_loose` (0.25 s), `handcuffs_ratcheted_snug` (0.45 s), `handcuffs_ratcheted_tight` (0.73 s). Loose, snug and tight, more clicks of the ratchet each time; each longer than the last.
- **The taser, by ride**: `taser_test_arc` (0.93 s), `taser_fired_short_ride` (1.62 s), `taser_fired_full_cycle` (4.92 s). The test arc held about a second, a short ride and the full cycle; each longer than the last.
- **The radio squelch tail, by signal**: `radio_squelch_tail_strong_signal` (0.41 s, 4435 Hz), `radio_squelch_tail_fair_signal` (0.41 s, 2999 Hz), `radio_squelch_tail_weak_signal` (0.41 s, 2046 Hz). A strong, a fair and a weak signal; each duller than the last.
- **Crime scene tape, by pull**: `crime_scene_tape_short_pull` (0.74 s), `crime_scene_tape_arm_length_pull` (1.45 s), `crime_scene_tape_across_a_doorway` (2.90 s). A short pull, an arm's length and across a doorway; each longer than the last.

Measured from the shipped files: 8 ladder steps, the squelch's each at least 8% duller and the cuffs', the taser's and the tape's each at least 12% longer than the one before; 0 failing.

## If you also own our other packs

- **Cellblock (our prison pack)**: the 11 roles the two packs share (handcuffs on and off, a radio squelch, a baton, a door buzzed open and refused, a reader accepting and refusing, a PA line, a horn) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Casebook (our detective investigation pack)**: the 10 roles the two packs share (a flashlight on and off, a UV light on, running and off, a camera shutter, a fingerprint, and a station, car and crime scene bed) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Concourse (our airport terminal pack)**: the 7 roles the two packs share (a PA microphone keyed on and off, a small printer, pockets into a tray, reader tones and a key press) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Servo (our robots and mechs pack)**: the 3 roles the two packs share (an electric arc and two discharges, against the taser) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Ship Systems (our sci-fi interface pack)**: the 5 roles the two packs share (radio static, a channel opened and closed, a key press) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 36 shared roles in all, and no file in this pack is an identical copy of any file in Cellblock, Casebook, Concourse, Servo, Ship Systems or Black Bell (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.59 dB**.

**Anti repetition.** 24 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**A traffic stop.** Loop `patrol_car_at_night_bed_loop`. `light_bar_switched_on`, loop `light_bar_flasher_slow_loop`, then `siren_wail_spin_up` into `siren_wail_loop` while you chase and `siren_wail_wind_down` when the car pulls over. Switch to `roadside_stop_at_night_bed_loop`. `cruiser_door_opened_01`, `cruiser_door_shut_01`, `flashlight_clicked_on`, a random `knock_on_the_driver_window_01`/`_02`. A random `dash_terminal_key_press_01`/`_02`/`_03` per key to run the plate, `citation_printer_printing`, a random `ticket_page_torn_out_01`/`_02`.

**An arrest.** `holster_snap_opened` or `taser_arming_switch` and `taser_fired_short_ride`. `suspect_pressed_onto_the_bonnet_01`, `handcuffs_pulled_from_the_pouch`, `handcuffs_ratcheted_snug` (or `_loose` / `_tight`), `handcuffs_double_locked`. `rear_door_shut_on_the_back_seat`, `cage_partition_slid_shut_and_latched`. On the radio: a random `handheld_radio_key_up_chirp_01`/`_02`/`_03`, then `radio_squelch_tail_strong_signal` (or `_fair_signal` / `_weak_signal` farther from the tower).

**A raid.** `flashbang_pin_pulled`, `flashbang_thrown_and_bouncing`, `flashbang_detonation`, then `flashbang_ringing_aftermath` under the player's hearing. `breaching_ram_wooden_door_holds` for each strike that fails and `breaching_ram_wooden_door_gives` on the last; `breaching_ram_set_down` after.

**Booking.** Loop `station_front_desk_bed_loop`. A random `front_desk_bell_01`/`_02`, `buzz_in_door_released`, `property_tray_set_down`, `pockets_emptied_into_the_tray`, `fingerprint_ink_rolled_out`, a random `fingerprint_card_pressed_01`/`_02` per finger, `livescan_finger_on_the_glass` and `livescan_accepted`, a random `booking_camera_shutter_01`/`_02`. Evidence: a random `evidence_bag_sealed_01`/`_02`, `evidence_locker_unlocked`, `evidence_locker_door_opened`, `evidence_locker_door_shut`.

**Engines.** **Godot 4**: import the `wav` folder for the 15 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds, the sirens and the flasher, flare, shield wall, channel and UV loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The sirens are a horn loaded tone rich in odd harmonics following the pitch curves above, and every siren loop holds a whole number of sweeps or steps with its phase closed, so the wrap lands where the waveform already is; the taser is a pulse train of sharp cracks over an arc hiss; the radio is band limited to a voice channel with its squelch tail as a burst of noise; the car doors, the bonnet, the trunk and the lockers are sheet metal panels; the cuffs, the baton, the holster, the pins and the latches are small metal bodies struck by contacts of different hardness; the shields, the cones, the markers and the trays are plastic bodies; the doors are wooden and steel bodies; the street, the cruiser's cabin, the roadside, the station, the hallway and the dispatch room are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings. There are no voices anywhere: no radio chatter, no dispatcher, no commands shouted, no crowd. The PA and the radio are keyed open on an empty channel.
- There are no gunshots in this pack and no dogs. The flashbang is a stun device, not a weapon firing.
- The sirens and tones are our own; they are not the tones of any real police force, so they will not sound like a particular country's police to someone who knows them.
- The measurements in `pack_proof.json` (1313 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the runs, the grid and the lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Precinct — Police Patrol, Arrest and Station Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
