# Matinee: Movie Theater and Projection Booth Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Matinee: Movie Theater and Projection Booth Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/matinee-movie-theater-and-projection-booth-sound-effects  
**Docs published:** 2026-12-13


---

# Matinee — Movie Theater and Projection Booth Sound Effects

**121 sound effects for a movie theater, in 154 files: the projection booth (the xenon lamp struck, the lamphouse fan, the 35mm projector started, running at sound speed and at silent speed, run down and stopped, the changeover bell and the douser, a reel loaded, the film threaded through the gate, the film snapping, the tail flapping on the reel, a frame burning in the gate, the film can, the fire shutter, the platter, the rewind bench, the splicer and the digital projector); the auditorium (three kinds of seat folded down and up, the curtain, the house lights, the exit door, the padded doors, the screen speakers, the sticky floor, popcorn underfoot, the usher's flashlight, a drink knocked over); the concession stand (the popcorn machine from switch on to the last pops, the kettle dumped, the scoop, the bag, the butter pump, the soda fountain, ice, lids, straws, a box of candy, the hot dog roller, the till); the lobby and the box office (the ticket printer, the stub torn, the stanchion rope, the poster frames, the marquee letters, the glass doors); the drive-in (the window speaker, the car radio, a car rolling onto the gravel); the theater after it closed; and 7 bed loops.**

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## Two theaters: the working house and the one that closed

A movie theater sounds one way when it is running and another when it has been shut for years. Every booth and auditorium sound in this pack ships twice, rendered from **one event** (one seed, one source):

- **`_open`**: the working theater. A short, dry room: the seats, the curtains and the carpet soak it up and take the highs above about 6.5 kHz.
- **`_dead`**: the theater that closed. The same event in a bare room: the side walls answering each other, and a long, bright tail sized from the event.

33 sounds come in both theaters (counted once each in the 121). Measured from the shipped files, the closed theater is brighter than the working one in **33 of 33** pairs and rings longer in **25 of 25** one-shot pairs; for example `projector_35mm_started_open` measures 3.18 s at 1454 Hz and `projector_35mm_started_dead` 4.38 s at 2808 Hz. Every pair was also checked against its neighbours in 6 groups (253 pairs of files), so no two files in a group sit closer than 9% in brightness and 18% in length at once.

**Wire it as**: one game set in both times (the cinema in its day, the same cinema abandoned) uses the `_open` and `_dead` files of the same action, so the player hears the building change. A horror game set in a closed theater uses the `_dead` files and the events in *The theater that closed*.

## What is in it

- **The projection booth** (43 files)
- **The auditorium** (40 files)
- **The concession stand** (27 files)
- **The lobby and the box office** (15 files)
- **The drive-in** (6 files)
- **The theater that closed** (16 files)
- **The beds** (7 files)

28 of the files are seamless loops (`*_loop`): `lamphouse_fan_open_loop`, `lamphouse_fan_dead_loop`, `projector_35mm_running_at_sound_speed_open_loop`, `projector_35mm_running_at_sound_speed_dead_loop`, `projector_35mm_running_at_silent_speed_open_loop`, `projector_35mm_running_at_silent_speed_dead_loop`, `film_tail_flapping_on_the_reel_open_loop`, `film_tail_flapping_on_the_reel_dead_loop`, `platter_system_turning_loop`, `digital_projector_fan_loop`, `curtain_traveling_open_loop`, `curtain_traveling_dead_loop`, `screen_speaker_buzz_open_loop`, `screen_speaker_buzz_dead_loop`, `popcorn_first_pops_loop`, `popcorn_popping_loop`, `popcorn_full_roll_loop`, `hot_dog_roller_turning_loop`, `window_speaker_hum_loop`, `failing_ballast_flicker_loop`, `wind_through_the_broken_lobby_door_loop`, `auditorium_before_the_show_bed_open_loop`, `auditorium_before_the_show_bed_dead_loop`, `projection_booth_bed_open_loop`, `projection_booth_bed_dead_loop`, `lobby_on_a_quiet_afternoon_bed_loop`, `closed_lobby_bed_loop`, `drive_in_lot_at_night_bed_loop`.

## 4 things that start, run and stop

- **The 35mm projector**: started `projector_35mm_started_open`, running at sound speed `projector_35mm_running_at_sound_speed_open_loop`, run down and stopped `projector_35mm_run_down_and_stopped_open`
- **The curtain**: opening `curtain_opening_open`, traveling `curtain_traveling_open_loop`, closed `curtain_closed_open`
- **The popcorn machine**: kettle switched on `popcorn_kettle_switched_on`, popping `popcorn_popping_loop`, last pops and kettle off `popcorn_last_pops_and_kettle_off`
- **The digital projector**: powered on `digital_projector_powered_on`, running `digital_projector_fan_loop`, powered down `digital_projector_powered_down`

Every two states of one of these sit at least 9% apart in brightness or 18% apart in length (either is enough), and every loop flag is read out of the rendered file. Play the start, loop the running state for as long as it runs, then the stop. The projector and the curtain have the same three states in the closed theater (the `_dead` files).

## The seat grid: three seats, two actions

| seat | folded down | let spring up |
| --- | --- | --- |
| A new plush seat | `seat_plush_folded_down_open` (0.60 s) | `seat_plush_folded_up_open` (0.36 s) |
| An old wooden seat | `seat_wood_folded_down_open` (0.75 s) | `seat_wood_folded_up_open` (0.61 s) |
| A broken seat | `seat_broken_folded_down_open` (1.48 s) | `seat_broken_folded_up_open` (2.33 s) |

A new plush seat, an old wooden seat and a broken seat, folded down and let spring back up (the working theater shown; each has its `_dead` twin). Every seat changes the sound and so does the action: across the grid, 9 pairs of cells were compared from the shipped files and every one differs by at least 9% in brightness or 18% in length. Wire it as `seat_<plush|wood|broken>_folded_<down|up>_<open|dead>`.

## The ordered runs

- **The rewind bench, by reel size**: `rewind_bench_trailer_reel` (1.73 s), `rewind_bench_two_thousand_foot_reel` (2.95 s), `rewind_bench_feature_reel` (5.12 s). Each longer than the last.
- **The soda fountain, by cup size**: `soda_poured_small_cup` (1.85 s), `soda_poured_medium_cup` (2.74 s), `soda_poured_large_cup` (3.93 s). Each longer than the last.
- **The popcorn machine, by stage**: `popcorn_first_pops_loop` (4.00 s, 3485 Hz), `popcorn_popping_loop` (4.00 s, 5044 Hz), `popcorn_full_roll_loop` (4.00 s, 6288 Hz). Each brighter than the last: the faster it pops, the hotter the kettle sounds.

Measured from the shipped files: 6 ladder steps, each at least 12% longer or 8% brighter than the one before, in the declared direction; 0 failing.

## If you also own our other packs

- **Escapement (our clockwork and machine room pack)**: the 11 roles the two packs share (a mechanism running, starting, winding down and dying, two bells, a grind, a switch, a latch, a plate dropped and a spinning loop) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Shelf Life (our store simulator pack, the checkout)**: the 5 roles the two packs share (a till drawer opened and shut, a slip printed and torn, and a paper bag filled) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Prize Floor (our redemption arcade pack, the ticket alley)**: the 5 roles the two packs share (a ticket torn and printed, a bag rustled, and a glass door opened and shut) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 21 shared roles in all, and no file in this pack is an identical copy of any file in Escapement, Prize Floor, Shelf Life, Concrete, Precinct or Red Dust (every audio digest compared at build). The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target; the inner 80% of the pack sits inside **2.28 dB**.

**Anti repetition.** 23 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**A showing.** At the door: a random `ticket_stub_torn_01`/`_02`/`_03`. At the stand: `popcorn_scooped_into_a_bag_01`, `butter_pump_pressed_01`, `soda_poured_medium_cup`, `cup_lid_pressed_on_01`, `straw_pushed_through_the_lid_01`. In the house: loop `auditorium_before_the_show_bed_open_loop`, `seat_plush_folded_down_open`, `house_lights_dimmed_open`, `curtain_opening_open`, then loop `curtain_traveling_open_loop` until it stops and `projector_35mm_running_at_sound_speed_open_loop` behind it.

**In the booth.** `xenon_lamp_struck_open`, loop `lamphouse_fan_open_loop`, `reel_loaded_on_the_spindle_open`, `film_threaded_through_the_gate_open`, `projector_35mm_started_open`, loop `projector_35mm_running_at_sound_speed_open_loop`. At the end of the reel: `changeover_cue_bell_open`, `douser_thrown_at_the_changeover_open`. When it goes wrong: `film_snapped_in_the_gate_open`, then loop `film_tail_flapping_on_the_reel_open_loop`; or `frame_burning_in_the_gate_open` and `booth_fire_shutter_dropped_open`.

**The closed theater.** Loop `closed_lobby_bed_loop` and `wind_through_the_broken_lobby_door_loop`; a random `roof_drip_into_the_aisle_01`/`_02`/`_03` and `rotten_floorboard_creak_01`/`_02`; `booth_door_forced_open`, then `projector_that_will_not_catch_01` and the `_dead` files of anything the player touches. Loop `failing_ballast_flicker_loop` under a dying light.

**Engines.** **Godot 4**: import the `wav` folder for the 28 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds and the machine loops in `audio/bgs` and the rest in `audio/se`. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. Each booth and auditorium event is rendered once dry and then heard twice: in a model of the working room (short reflections, a small tail, a two pole roll off for the soft furnishings) and in a model of the same room bare (early reflections between parallel walls, a long bright tail sized from the event). The projector is a train of struck claw and sprocket bodies at the frame rate over a motor and a shutter's air; the reels, cans and shutters are struck aluminium, tin and steel; the seats are wood, iron and fabric; the popcorn is grains of band noise over a stirring motor; the soda fountain is a fizzing band and a cup resonance rising as it fills. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover art and store graphics are AI generated.

## Honest limits

- These are **synthesised** sounds, not recordings. There are no voices anywhere: no crowd, no audience laughing, no usher speaking, no film soundtrack, no speech on the drive-in radio (it is tuned to a quiet carrier).
- There is no music and there are no film score stings in this pack.
- The measurements in `pack_proof.json` (1426 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the two theaters, the runs, the grid and the lifecycles above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Matinee — Movie Theater and Projection Booth Sound Effects* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/
Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
