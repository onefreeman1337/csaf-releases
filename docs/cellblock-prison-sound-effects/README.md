# Cellblock: Prison Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Cellblock: Prison Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/cellblock-prison-sound-effects  
**Docs published:** 2026-12-10


---

# Cellblock — Prison Sound Effects

**127 sound effects for a modern prison game, one day inside from the morning rack to lights out and the escape: the cell doors (a motorised barred door from its unlock buzz to its slam and its jam, a hinged steel door with its food slot and peephole), the rack (a tier of doors racking shut at three sizes and racking open), the sally port, the rolling yard gate, keys and keypads, the routine (the count bell and buzzer, wordless PA tones, lights out and lights on), lockdown (the klaxon at three lengths, its loop, the strobe relays), the cell, the mess hall, the yard, the guards, the visiting room, the escape (digging, cutting, the searchlight), a strike grid of three strikers on four surfaces, and six beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Cell doors** (16)
- **The rack** (4)
- **Lockdown** (6)
- **The sally port** (4)
- **The yard gate** (3)
- **Keys and keypads** (11)
- **The routine** (8)
- **The cell** (15)
- **The mess hall** (9)
- **The yard** (8)
- **The guards** (8)
- **The visiting room** (5)
- **The escape** (12)
- **The strike grid** (12)
- **The beds** (6)

11 of the files are seamless loops (`*_loop`): `barred_door_travel_loop`, `yard_gate_roll_loop`, `lockdown_klaxon_loop`, `strobe_relay_loop`, `searchlight_hum_loop`, `cellblock_day_bed_loop`, `cellblock_night_bed_loop`, `mess_hall_bed_loop`, `yard_bed_loop`, `solitary_bed_loop`, `visiting_room_bed_loop`.

## 5 doors and machines, start to stop

- **motorised barred cell door**: unlock buzz `barred_door_unlock_buzz`, travel `barred_door_travel_loop`, slam shut `barred_door_close_slam_01`/`_02`, jam `barred_door_jam`
- **hinged steel cell door**: unlock `steel_door_unlock`, swing open `steel_door_swing_open`, slam shut `steel_door_close_slam_01`/`_02`, locked, rattled `steel_door_locked_rattle`
- **sally port door**: buzzer release `sally_port_buzzer_release`, open `sally_port_door_open`, close `sally_port_door_close`, buzz denied `sally_port_buzz_denied`
- **rolling yard gate**: start `yard_gate_start`, roll `yard_gate_roll_loop`, stop `yard_gate_stop`
- **yard searchlight**: relay on `searchlight_relay_on`, hum `searchlight_hum_loop`, off `searchlight_off`

Every two states of one machine sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. The barred door's travel loop is a rail and its rollers under a motor whine; play it for as long as the door moves.

## The strike grid: three strikers, four surfaces

| striker | cell bars | steel door | mess table | yard fence |
| --- | --- | --- | --- | --- |
| baton | `baton_on_bars` (1.71 s) | `baton_on_door` (2.55 s) | `baton_on_table` (0.94 s) | `baton_on_fence` (0.56 s) |
| tin cup | `cup_on_bars` (1.72 s) | `cup_on_door` (2.55 s) | `cup_on_table` (0.92 s) | `cup_on_fence` (0.80 s) |
| key ring | `keys_on_bars` (1.70 s) | `keys_on_door` (2.53 s) | `keys_on_table` (0.99 s) | `keys_on_fence` (0.75 s) |

A baton, a tin cup and a key ring on the cell bars, a steel door, a mess table and the yard fence. Every striker changes the sound and every surface changes it: across the grid, 30 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `<striker>_on_<surface>`.

## The ordered runs

- **The lockdown klaxon**: `klaxon_short` (1.84 s), `klaxon_medium` (2.80 s), `klaxon_long` (4.40 s). Short, medium and long, each one longer than the last.
- **The PA tone**: `pa_tone_two` (2.12 s), `pa_tone_three` (2.73 s), `pa_tone_four` (3.48 s). Two, three and four wordless chime tones over the open line, at stepped pitches that belong to no scale: a cue, never a tune.
- **The rack**: `rack_close_four_doors` (2.09 s), `rack_close_eight_doors` (3.00 s), `rack_close_whole_tier` (4.67 s). Four doors, eight doors and the whole tier racking shut in a staggered run; more doors, a longer run.
- **A tin cup along the bars**: `tin_cup_bars_slow` (2.91 s), `tin_cup_bars_medium` (2.19 s), `tin_cup_bars_fast` (1.84 s). Twelve bars at three paces; the faster the hand, the shorter the run.

Measured from the shipped files: 8 ladder steps, each at least 12% longer or shorter than the one before, in the declared direction; 0 failing.

## If you also own our other packs

- **Sixgun (the frontier jailhouse in our western pack)**: the 5 roles the two packs share (a cell door opened and slammed, a jailer's keys, and the jail at rest) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Portcullis (dungeon doors and locks)**: the 6 roles the two packs share (an iron door starting, moving, slamming and tried while locked, a bolt drawn, a key turned) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Hullward (the station airlocks kit)**: the 4 roles the two packs share (a klaxon, a breaker bank thrown, and a heavy door opening and closing) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Hullward (the terminals and signals kit)**: the 4 roles the two packs share (a keypad pressed, accepting and refusing) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 19 shared roles in all, and no file in this pack is an identical copy of any file in Sixgun, Portcullis, Hullward or Triage (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **1.05 dB**.

**Anti repetition.** 18 declared variation sets (files ending `_01`, `_02`, ...): play a random take each time the player does the action.

**A lockdown, wired.** Loop `cellblock_day_bed_loop` for the tier; on the alarm play `klaxon_long` then loop `lockdown_klaxon_loop` with `strobe_relay_loop` under it; play `lockdown_every_door_slams` as the doors go; when it ends, `pa_tone_three` and `lights_on_breaker_bank`. For one cell door: `barred_door_unlock_buzz`, loop `barred_door_travel_loop` while it moves, then `barred_door_open_stop`; to shut it, a random `barred_door_close_slam_01`/`_02`; if the player is locked out, `barred_door_jam`.

**Engines.** **Godot 4**: import the `wav` folder for the 11 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the alarm loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Bars, doors, rails, fence wire, trays, cups, keys, cuffs and weight plates are modal material models (steel bar, steel plate, cast iron, tin, chain, keys, glass, plastic, stone, spring steel) struck by contacts of different hardness; the buzzers, the klaxon, the PA and the searchlight are electrical tones through small horns; friction, scrape and rubble are noise textures in their own bands; water is bubbles; the cellblock tier, the cell, the mess hall, the yard and the visiting room are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real prison or of any real door system. There are no voices and no music: the guard radio is its key click, open channel and squelch only, and the PA is wordless tones over the open line, never speech.
- The measurements in `pack_proof.json` (1165 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the runs, the grid and the doors above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Cellblock — Prison Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
