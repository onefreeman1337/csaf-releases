# Makeover: 163 Home Renovation Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Makeover: 163 Home Renovation Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/makeover-home-renovation-sound-effects  
**Docs published:** 2026-12-10


---

# Makeover — Home Renovation Sim Sound Effects

**163 sound effects for a home renovation or house flipping sim, one room from strip out to reveal: the strip out (a sledgehammer through drywall at three strengths, the wallpaper steamer, scraping and tearing old paper, carpet ripped up, gripper rods and skirting prised off, tiles chiselled off, the skip), the walls (filler, plaster mixed, troweled and sanded by hand and by sander), the paint (the tin, the stir, the tray, the roller at three speeds, the brush, masking tape, the stepladder), the wallpaper (paste, hang, smooth, trim), the floors (click lock laminate, nailed boards, carpet stretched and cut, tiles scored, snapped, set and grouted), the fit out (sink, tap, screwdriver, door, switch, bulb) and the job (sweep, wipe, vacuum, the before and after reveal in three sizes, paid, sold), with two room tone beds.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The strip out** (32)
- **The walls: fill, plaster, sand** (24)
- **The paint** (28)
- **The wallpaper** (14)
- **The floors** (37)
- **The fit out** (13)
- **The job** (13)
- **Room beds** (2)

10 of the files are seamless loops (`*_loop`): `wallpaper_steamer_run_loop`, `plaster_mixer_run_loop`, `orbital_sander_run_loop`, `roller_wall_slow_loop`, `roller_wall_steady_loop`, `roller_wall_fast_loop`, `tap_run_loop`, `vacuum_run_loop`, `stripped_room_bed_loop`, `finished_room_bed_loop`.

## Three ladders

- **The sledgehammer through drywall**: `sledgehammer_drywall_light` (2570 Hz), `sledgehammer_drywall_medium` (3407 Hz), `sledgehammer_drywall_heavy` (4306 Hz). A harder blow cracks more of the board, so it reads brighter. Pick the rung from the player's swing.
- **The paint roller on a wall**: `roller_wall_slow_loop` (2 strokes a loop, 2667 Hz), `roller_wall_steady_loop` (3 strokes a loop, 3579 Hz), `roller_wall_fast_loop` (4 strokes a loop, 4525 Hz). Each is a seamless loop of whole strokes; crossfade up the ladder as the player paints faster.
- **The reveal**: `reveal_small` (1.25 s), `reveal_medium` (2.08 s), `reveal_big` (3.35 s). A small fix, a room, a whole house: each one longer than the last. The reveal is air and scattered glints at random pitches, not a jingle.

Measured from the shipped files: 6 steps, each at least 8% brighter (or 12% longer, for the reveal) than the one before; 0 failing.

## 6 tools and fittings from start to stop

- **wallpaper steamer**: heat up `wallpaper_steamer_start`, at the boil `wallpaper_steamer_run_loop`, switch off `wallpaper_steamer_stop`, spit `wallpaper_steamer_spit`
- **orbital sander**: switch on `orbital_sander_start`, run `orbital_sander_run_loop`, switch off `orbital_sander_stop`
- **paddle mixer in a plaster bucket**: switch on `plaster_mixer_start`, mix `plaster_mixer_run_loop`, switch off `plaster_mixer_stop`
- **paint roller**: load in the tray `roller_load_tray_01`, roll on the wall `roller_wall_steady_loop`, lift off `roller_lift_off`
- **kitchen tap**: turn on `tap_turn_on`, run `tap_run_loop`, turn off `tap_turn_off`
- **vacuum cleaner**: switch on `vacuum_start`, run `vacuum_run_loop`, switch off `vacuum_stop`

Start it, loop it while it runs, stop it, and for the steamer the spit of boiling water. No two states of one tool sit within 9% in brightness and 18% in length of each other, and every loop flag is read out of the rendered file.

## If you also own our other packs

- **Homecraft (the Spotless housework kit)**: the 10 roles the two packs share (the broom, the cloth, the wring, the shake, the brush, the bucket filling and the job done stinger) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Garage (the car mechanic workshop)**: the 2 roles the two packs share (the ratchet) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Haulage (vehicles, motors and machines under load)**: the 7 roles the two packs share (power tools and motors spinning up, running and spinning down) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 19 shared roles in all, and no file in this pack carries the samples of any file in those packs. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **2.06 dB**.

**Anti repetition.** 46 declared variation sets (files ending `_01`, `_02`, ...): play a random take each time the player does the action.

**Engines.** **Godot 4**: import the `wav` folder for the 10 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the room beds and the running tools in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Paint, paste, plaster and adhesive are a wet, tacky stroke (a stick and slip friction for the tool, a low squish for the wet mass, and a sparse crackle for the film peeling away); paper and carpet tear as dense crackle; drywall, wood, laminate, steel, aluminium, tin, ceramic, glass and rubber are modal material models struck by contacts of different hardness; the steamer, the tap and the pour are bubbles and shaped noise; the sander, the mixer, the screwdriver and the vacuum are motors with their own load; the stripped room, the finished room, the kitchen and the drive outside are reverberation models fed from the same sources. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings of a real renovation or of any branded tool. There are no voices, no radio and no music.
- The measurements in `pack_proof.json` (1487 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the ladders and tools above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Makeover — Home Renovation Sim Sound Effects* · Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
