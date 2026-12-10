# Concourse: 132 Airport Terminal Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Concourse: 132 Airport Terminal Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/concourse-airport-terminal-sound-effects  
**Docs published:** 2026-12-10


---

# Concourse — Airport Terminal Sound Effects

**132 sound effects for an airport, from the kerb to the carousel: check-in with the bag on the scale (by size), the tag printer, the boarding pass printer, the kiosk and the passport reader; the security lane with trays pulled, loaded and slid, the X-ray belt, the walk through arch (clear and alarm), the hand wand, the bag search and the trace swab; the gate with the PA chime (by tone count), the split-flap departures board (by rows), the boarding scanner and the gate door; the jet bridge and the cabin, with the aircraft door, overhead bins, seatbelts, the crew call chime, the galley trolley, tray tables, shades and the lavatory; arrivals with the carousel and bags dropped on it (by weight); a rolling case grid of four floors at two paces; the apron's belt loader, baggage tug and a jet at the gate from spool up to spool down; and eight beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Check-in** (22)
- **The security lane** (28)
- **The gate** (17)
- **The jet bridge and the cabin** (27)
- **Arrivals and the carousel** (14)
- **The rolling case grid** (8)
- **The apron** (8)
- **The beds** (8)

13 of the files are seamless loops (`*_loop`): `checkin_belt_run_loop`, `xray_belt_run_loop`, `carousel_belt_run_loop`, `belt_loader_run_loop`, `jet_at_gate_idle_loop`, `busy_concourse_bed_loop`, `quiet_gate_lounge_bed_loop`, `food_court_bed_loop`, `baggage_hall_bed_loop`, `empty_terminal_at_night_bed_loop`, `cabin_boarding_bed_loop`, `cabin_cruise_bed_loop`, `cabin_descent_bed_loop`.

## 5 machines, start to stop

- **Check-in belt**: belt on `checkin_belt_start`, running `checkin_belt_run_loop`, belt off `checkin_belt_stop`, bag jammed `checkin_belt_bag_jammed`
- **X-ray belt**: belt on `xray_belt_start`, running `xray_belt_run_loop`, belt off `xray_belt_stop`, reversed for a second look `xray_belt_reversed_for_a_second_look`
- **Baggage carousel**: start buzzer `carousel_start_buzzer`, turning `carousel_belt_run_loop`, stopping `carousel_stop`, jam alarm `carousel_bag_jam_alarm`
- **Belt loader**: start `belt_loader_start`, running `belt_loader_run_loop`, stop `belt_loader_stop`
- **Jet at the gate**: spooling up `jet_at_gate_spool_up`, idling `jet_at_gate_idle_loop`, spooling down `jet_at_gate_spool_down`

Every two states of one machine sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as the machine runs, then the stop.

## The rolling case grid: four floors, two paces

| floor | at a stroll | in a hurry |
| --- | --- | --- |
| Terrazzo | `case_rolled_on_terrazzo_stroll` (3.31 s) | `case_rolled_on_terrazzo_hurry` (2.29 s) |
| Carpet | `case_rolled_on_carpet_stroll` (2.21 s) | `case_rolled_on_carpet_hurry` (1.42 s) |
| Jet bridge floor | `case_rolled_on_jet_bridge_stroll` (3.35 s) | `case_rolled_on_jet_bridge_hurry` (2.23 s) |
| Tarmac | `case_rolled_on_tarmac_stroll` (3.67 s) | `case_rolled_on_tarmac_hurry` (2.40 s) |

One pass of a four wheeled case across terrazzo, carpet, the ribbed jet bridge floor and the tarmac, at a stroll and in a hurry. Every floor changes the sound and every pace changes it: across the grid, 16 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `case_rolled_on_<floor>_<pace>`.

## The ordered runs

- **A bag onto the check-in scale, by size**: `bag_onto_scale_cabin_bag` (0.90 s, 3118 Hz), `bag_onto_scale_suitcase` (0.94 s, 1517 Hz), `bag_onto_scale_large_case` (1.01 s, 1051 Hz). A cabin bag, a suitcase and a large case; each step darker than the last.
- **A bag dropped on the carousel, by weight**: `bag_dropped_on_carousel_light` (1.02 s, 1480 Hz), `bag_dropped_on_carousel_medium` (1.01 s, 937 Hz), `bag_dropped_on_carousel_heavy` (0.95 s, 819 Hz). Light, medium and heavy; each step darker than the last.
- **The PA chime, by tone count**: `pa_chime_two_tones` (1.50 s), `pa_chime_three_tones` (1.99 s), `pa_chime_four_tones` (2.40 s). Two, three and four struck tones; each longer than the last.
- **The split-flap board, by rows**: `split_flap_one_row` (1.29 s), `split_flap_three_rows` (2.05 s), `split_flap_whole_board` (3.57 s). One row, three rows and the whole board turning over; each longer than the last.

Measured from the shipped files: 8 ladder steps, the scale's and the carousel's each at least 8% darker and the chime's and the board's each at least 12% longer than the one before; 0 failing.

## If you also own our other packs

- **Shelf Life (our store simulator pack: its checkout belt against our X-ray belt)**: the 3 roles the two packs share (a belt starting, running and stopping) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack: its checkout belt against our baggage carousel)**: the 3 roles the two packs share (a belt starting, running and stopping) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack: its checkout belt, scanner and scale against our check-in desk)**: the 7 roles the two packs share (a belt starting, running and stopping, a code scanned and refused, an item set on, a weight settling) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Cellblock (our prison pack)**: the 8 roles the two packs share (a two, three and four tone PA, a tray slid on rails, a PA line opening, a secure door opened and shut, a warning buzzer) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Concrete (our modern city pack)**: the 5 roles the two packs share (a public PA chime, a waiting room, a building after hours, a transport hall, a card reader beep) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Footfall (our footsteps pack)**: the 2 roles the two packs share (footsteps on a metal floor) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Dogfight (our aircraft pack)**: the 2 roles the two packs share (an aircraft engine starting and idling) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Forecourt (our gas station pack)**: the 4 roles the two packs share (an accept tone, a refuse tone, a slip printing, a key press) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Top Shelf (our bar and nightclub pack)**: the 2 roles the two packs share (a label printing and a reader accepting) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 36 shared roles in all, and no file in this pack is an identical copy of any file in Shelf Life, Cellblock, Concrete, Footfall, Dogfight, Forecourt or Top Shelf (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.66 dB**.

**Anti repetition.** 21 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**Check-in, wired.** Loop `busy_concourse_bed_loop` under the hall. A random `kiosk_touch_beep_01`/`_02`, then `passport_reader_accept` (or `passport_reader_refuse`) and `boarding_pass_printer`. At the desk, `bag_onto_scale_suitcase`, `scale_reading_settles_beep`, `bag_tag_printer` and a random `bag_tag_peeled_and_looped_on_01`/`_02`; then `checkin_belt_start`, loop `checkin_belt_run_loop` while the bag rides away, and `checkin_belt_stop`. If it sticks, `checkin_belt_bag_jammed`.

**Security, wired.** A random `tray_pulled_from_stack_01`/`_02`, then `laptop_set_into_tray`, a random `keys_and_coins_into_tray_01`/`_02` and `shoes_dropped_into_tray`; a random `tray_slid_on_rollers_01`/`_02` onto the belt, `xray_belt_start`, loop `xray_belt_run_loop`, `xray_belt_stop`. Walk the passenger through with `arch_walked_through_clear`, or `arch_walked_through_alarm`, a random `hand_wand_sweep_01`/`_02` and `hand_wand_alert`. For a bag check: `xray_belt_reversed_for_a_second_look`, `bag_unzipped_for_search`, a random `bag_searched_by_hand_01`/`_02`, `trace_swab_analyser_clear` (or `trace_swab_analyser_alarm`) and `bag_zipped_shut`.

**Boarding, wired.** Loop `quiet_gate_lounge_bed_loop`. `pa_microphone_keyed_on`, `pa_chime_three_tones`, then `pa_microphone_keyed_off` (the announcement itself is yours: there is no voice in this pack). Scan each pass with a random `boarding_scanner_accept_01`/`_02` (or `boarding_scanner_refuse`), open `gate_door_push_bar_opened`, then a random `jet_bridge_footsteps_01`/`_02`. In the cabin loop `cabin_boarding_bed_loop`; `aircraft_door_closed_and_locked`, then `seatbelt_sign_chime` and loop `cabin_cruise_bed_loop`.

**Arrivals, wired.** Loop `baggage_hall_bed_loop`. `carousel_start_buzzer`, loop `carousel_belt_run_loop`, and drop bags with `bag_dropped_on_carousel_light`, `_medium` or `_heavy`. Take one with a random `bag_pulled_off_the_belt_01`/`_02`, `case_handle_extended`, then `case_rolled_on_terrazzo_stroll` to walk out.

**Engines.** **Godot 4**: import the `wav` folder for the 13 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the machine loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. The trays, the scale plate, the bins, the doors, the seatbelt buckles, coins, keys and the chime bars are modal material models struck by contacts of different hardness; the belts, the carousel and the belt loader are motors driving rollers, slats and chains; the split-flap board is built from counted flaps falling in a ripple; the printers, the scanners and the readers are small motors and plain electronic tones; the jet at the gate is a turbine's whine over the roar of its core; the concourse, the security lane, the gate, the jet bridge, the cabin, the baggage hall and the apron are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real airport. There are no voices, no announcements and no crowd chatter: the PA keys on, chimes and keys off with nothing spoken, and the busy concourse is heels, cases and the hall's air, not people talking.
- The jet at the gate is a ground idle heard from the terminal side; there is no takeoff, no landing and no engine at full power.
- The kiosk, the scanners, the readers and the alarms are plain electronic cues; the PA chime is struck bars on an original interval set, a signal and never a tune.
- The measurements in `pack_proof.json` (1212 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the runs, the grid and the machines above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Concourse — Airport Terminal Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
