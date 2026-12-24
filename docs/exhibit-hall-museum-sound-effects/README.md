# Exhibit Hall: Museum Sound Effects (the ticket desk and turnstile, the audio guide, display cases and hanging the art, the natural history hall, interactive exhibits, the conservation lab, donation and collection chimes, and the night round, 100+ sounds) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Exhibit Hall: Museum Sound Effects (the ticket desk and turnstile, the audio guide, display cases and hanging the art, the natural history hall, interactive exhibits, the conservation lab, donation and collection chimes, and the night round, 100+ sounds)  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/exhibit-hall-museum-sound-effects  
**Docs published:** 2026-12-24


---

# Exhibit Hall: Museum Sound Effects

**176 sound effects for a museum, from the ticket desk to the night round, in one palette: a marble floor under a high hall, oak plinths and crates, plate glass cases with brass locks, steel shutters and drawers, bone and plaster, paper and tissue. Front of house, the audio guide, the galleries, the natural history hall, the conservation lab, collecting cues for management games and the night round. Nobody speaks: no crowd, no tour narration, no guard calling out, and no music.**

- **Front of house:** a ticket printed and torn, a wristband snapped on, the turnstile's accept tone and refuse buzz and its arm turning, one coin, three coins and a handful dropped in the donation box and a note pushed in, the cloakroom token and hanger, a stanchion rope hooked, unhooked and knocked over, the information desk bell, the gift shop till and paper bag, a brochure taken from the rack.
- **The audio guide:** the handset lifted from its dock, its keys, the track start and stop tones, the low battery tone, a QR code read, headphones plugged in.
- **The galleries:** a display case key, lid, sliding front and latch, a hand on the glass, the case light, a plinth slid across the floor, a small, a medium and a large painting hung, the picture wire straightened, a painting lifted off the wall, the sculpture turntable and the diorama motor starting, running (looped) and stopping, the diorama button, the kiosk screen tapped and swiped, the motion lights waking one, two and three rooms.
- **Natural history:** a bird, a stag and a mammoth skeleton settling on their mounts, a cast bone set down and dropped, a small, a medium and a large specimen jar set down, a jar lid unscrewed and its fluid sloshing, the taxidermy case door, the pendulum swinging (looped) and knocking down a peg, the UV lamp in the mineral case.
- **Setting an artefact down:** a plaster bone cast, a clay pot and a bronze figure, each set on an oak plinth, a glass shelf and the marble floor.
- **The conservation lab:** a crate pried open, packing straw parted and foam pulled out, tissue paper unwrapped, a soft brush on stone, a dental pick on bone, a scalpel lifting old paint, the magnifier lamp, cotton gloves pulled on, a wooden and a steel specimen drawer opening and shutting, an archive box, the light table, the label printer.
- **Collecting:** a donation received, an exhibit unlocked, a collection completed in one, two and three strikes, and an appraisal revealed, each one glass chime on one pitch, and an exhibit card set down.
- **The night round:** the closing bell, the roller shutter starting down, running (looped) and landing, the keys on a ring, a torch clicked on, the CCTV monitor switched on and its static (looped), a gallery door bolt thrown and drawn, the case alarm tripping, ringing (looped) and reset, a statue grinding on its base, armour settling on its stand, a skeleton's jaw dropping.
- **Places:** the great hall open, a quiet painting gallery, the basement store and the museum after hours, each an eight second loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Front of house** (29)
- **The audio guide** (11)
- **The galleries** (37)
- **Natural history** (22)
- **Setting an artefact down** (9)
- **The conservation lab** (29)
- **Collecting** (10)
- **The night round** (25)
- **Places** (4)

10 of the files are seamless loops (`*_loop`): `sculpture_turntable_loop`, `diorama_motor_loop`, `pendulum_swing_loop`, `roller_shutter_running_loop`, `cctv_monitor_static_loop`, `case_alarm_ringing_loop`, `great_hall_open_bed_loop`, `painting_gallery_quiet_bed_loop`, `basement_store_bed_loop`, `museum_after_hours_bed_loop`.

## Setting an artefact down: three objects on three surfaces

| surface | a plaster bone cast | a clay pot | a bronze figure |
| --- | --- | --- | --- |
| an oak plinth | 464 Hz, 0.34 s | 1279 Hz, 0.43 s | 2726 Hz, 1.49 s |
| a glass shelf | 3582 Hz, 0.35 s | 3453 Hz, 0.44 s | 3581 Hz, 1.49 s |
| the marble floor | 1294 Hz, 0.43 s | 2001 Hz, 0.46 s | 3064 Hz, 1.52 s |

The Hz figures are brightness (the spectral centroid), not pitch. Measured from the shipped files: of the 18 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). So the object changes the sound and so does what it is set on: on every surface the plaster cast is the shortest and the bronze figure rings the longest.

## Whole moments, in order

Play these files one after another. Where a moment holds a start file and its loop, bring the loop in at the time **Crossfade them** gives below. The length is all of them end to end, with any loop counted once. Each moment stays in one room (the signals and the chimes carry none).

| moment | files | length |
| --- | --- | --- |
| A visitor let in | `ticket_printer_prints_01`, `ticket_torn_01`, `turnstile_accept_tone`, `turnstile_arm_turns_01` | 4.7 s |
| A painting rehung | `painting_lifted_off_the_wall_01`, `picture_wire_straightened_01`, `painting_hung_medium` | 1.8 s |
| A crate unpacked | `crate_pried_open_01`, `packing_straw_parted_01`, `tissue_paper_unwrapped_01`, `soft_brush_on_stone_01` | 4.4 s |
| A collection completed | `exhibit_card_placed_01`, `collection_complete_3` | 3.4 s |
| The night round | `closing_bell_rings`, `roller_shutter_starts_down`, `roller_shutter_running_loop`, `roller_shutter_lands`, `guard_keys_jingle_01`, `torch_clicked_on_01` | 11.9 s |
| A case alarm | `case_alarm_trips`, `case_alarm_ringing_loop`, `case_alarm_reset` | 4.8 s |

They are built to overlap, too: start each file a little before the one before it has rung out and the moment runs together.

## Six sets that climb or fall in order

- **One coin, three coins and a handful dropped in the donation box: a longer fall each time.** `donation_box_one_coin` (1.06 s), `donation_box_three_coins` (1.57 s), `donation_box_a_handful` (2.56 s).
- **A small, a medium and a large frame hung on the picture rail: a deeper knock each time.** `painting_hung_small` (1747 Hz), `painting_hung_medium` (1084 Hz), `painting_hung_large` (723 Hz).
- **A small, a medium and a large specimen jar set down: a lower glass ring each time.** `specimen_jar_set_down_small` (2507 Hz), `specimen_jar_set_down_medium` (1628 Hz), `specimen_jar_set_down_large` (1057 Hz).
- **A bird, a stag and a mammoth skeleton settling on their steel mounts: a longer settle each time.** `skeleton_settles_bird` (1.10 s), `skeleton_settles_stag` (1.68 s), `skeleton_settles_mammoth` (2.80 s).
- **The motion lights waking one, two and three rooms down the gallery: one more bank each time.** `gallery_lights_wake_1_room` (1.09 s), `gallery_lights_wake_2_rooms` (1.97 s), `gallery_lights_wake_3_rooms` (2.75 s).
- **A collection completed in three steps: one more strike of the chime each time.** `collection_complete_1` (1.98 s), `collection_complete_2` (2.52 s), `collection_complete_3` (3.04 s).

Use the one that matches your game: how much a visitor gives, the size of the painting or the jar, the animal on the mount, how many rooms the lights wake, how far a collection has come. Measured from the shipped files: 12 steps from one file to the next; 0 failing. The donation box, the skeletons, the lights and the collection grow in length, because every coin, bone, bank of lights and strike adds to the last. The paintings and the jars fall in brightness, because a larger frame knocks deeper on the wall and a larger jar rings lower. Each step in brightness is at least 8% and each step in length at least 12%. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 2.13 dB apart (the widest is the donation set). Turn the small ones down and the big ones up in your own mixer.

## The pitched sounds, in numbers

So you can set your music around them. Each file holds a single pitch:

| signal | file | pitch |
| --- | --- | --- |
| the turnstile accepts a ticket | `turnstile_accept_tone` | 1320 Hz |
| the turnstile refuses one (a buzz) | `turnstile_refuse_buzz` | 196 Hz |
| the audio guide starts a track | `audio_guide_track_start_tone` | 1046 Hz |
| the audio guide stops a track | `audio_guide_track_stop_tone` | 784 Hz |
| the audio guide battery runs low (twice) | `audio_guide_low_battery_tone` | 440 Hz |
| the audio guide reads a QR code | `audio_guide_qr_code_read` | 1568 Hz |
| a donation received | `donation_received_chime_01` | 1760 Hz |
| an exhibit unlocked | `exhibit_unlocked_chime` | 1175 Hz |
| a collection completed | `collection_complete_1` | 880 Hz |
| an appraisal revealed | `appraisal_reveal_tone_01` | 659 Hz |
| the case alarm (four pulses every loop) | `case_alarm_ringing_loop` | 2093 Hz |
| the closing bell | `closing_bell_rings` | 523 Hz |

The four collecting chimes are one glass rod struck at four sizes, each lower than the one above it in the table, so a game can rank its rewards by them. `collection_complete_1` to `collection_complete_3` strike the same chime one, two and three times. The closing bell is an electric bell: its hammer strikes one gong about 31 times in 1.7 s, then it rings out.

## Seven systems, every state

- **The sculpture turntable**: starting to turn `sculpture_turntable_starts`, turning, looped `sculpture_turntable_loop`, running down `sculpture_turntable_stops`
- **The diorama motor**: starting up `diorama_motor_starts`, running, looped `diorama_motor_loop`, running down `diorama_motor_stops`
- **The roller shutter**: starting down `roller_shutter_starts_down`, running, looped `roller_shutter_running_loop`, landing `roller_shutter_lands`
- **The case alarm**: tripping `case_alarm_trips`, ringing, looped `case_alarm_ringing_loop`, reset with its key `case_alarm_reset`
- **The display case lid**: lifting open `display_case_lid_lifts_open`, lowered shut `display_case_lid_lowered_shut`
- **The wooden specimen drawer**: sliding open `specimen_drawer_wood_slides_open`, sliding shut `specimen_drawer_wood_slides_shut`
- **The steel specimen drawer**: sliding open `specimen_drawer_steel_slides_open`, sliding shut `specimen_drawer_steel_slides_shut`

**Crossfade them.** A start file rings on after the machine is up to speed, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `sculpture_turntable_starts` | `sculpture_turntable_loop` | 1.2 s |
| `diorama_motor_starts` | `diorama_motor_loop` | 1.0 s |
| `roller_shutter_starts_down` | `roller_shutter_running_loop` | 0.9 s |
| `case_alarm_trips` | `case_alarm_ringing_loop` | 0.54 s, so its first pulse lands one beat after the trip's |

Hold the loop for as long as the machine runs, then start the stop file and fade the loop out under it. Every stop comes in at the loop's level within its first 0.15 s, so the loop can fade out as soon as the stop begins. The display case lid, the wooden specimen drawer and the steel specimen drawer have no loop: each of their files plays once, whole.

Inside each system, any two of its states differ by at least 9% in brightness or 18% in length, a start and a stop against their own loop included (15 pairs, system by system). Files of two different systems were not compared, and some of them are close. `case_alarm_trips` sits 0.7% from `case_alarm_ringing_loop` in brightness and is apart from it in length: the trip is the alarm's own tone starting. We read the loop points back from the finished files.

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `display_case_lid_lowered_shut` | 0.51 s |
| `stanchion_rope_hooked` | 0.24 s |
| `stanchion_knocked_over` | 0.29 s |
| `specimen_drawer_wood_slides_shut` | 0.50 s |
| `specimen_drawer_steel_slides_shut` | 0.52 s * |
| `roller_shutter_lands` | 0.52 s |
| `exhibit_unlocked_chime` | 0.33 s |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

These land a little late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `turnstile_arm_turns_` | the arm meeting its stop | 0.38 to 0.45 s |
| `crate_pried_open_` | the lid coming free | 0.49 to 0.59 s |
| `gallery_door_bolt_thrown_` | the bolt seating | 0.24 to 0.30 s |
| `exhibit_card_placed_` | the card landing | 0.06 to 0.07 s |
| `appraisal_reveal_tone_` | the chime | 0.50 to 0.61 s |
| `painting_lifted_off_the_wall_` | the frame set down | 0.30 to 0.36 s |
| `ticket_printer_prints_` | the cutter | 0.69 to 0.83 s |
| `donation_box_note_pushed_in_` | the note dropping in | 0.26 to 0.31 s |
| `display_case_front_slides_` | the glass meeting its stop | 0.57 to 0.69 s |

A file in neither table starts with its moment, or has no single one to aim at.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `donation_box_one_coin`, `donation_box_three_coins` and `donation_box_a_handful`: one, three and nine coins, each striking the coins below it and the oak box.
- `skeleton_settles_bird`, `skeleton_settles_stag` and `skeleton_settles_mammoth`: 7, 14 and 22 bones ticking on a steel mount, and the mammoth's mount creaks under it.
- `gallery_lights_wake_3_rooms`: three banks of lights, each a relay and the tubes catching, 0.82 s apart, every room farther and quieter.
- `stanchion_knocked_over`: the post falling, landing on the marble, and six knocks of its brass base rolling to a stop.
- `gift_shop_till_drawer_opens`: the drawer sliding out onto its stop and eight coins settling in it.
- `guard_keys_jingle_01` to `guard_keys_jingle_03`: sixteen keys on a ring.
- `specimen_jar_fluid_sloshes_01` and `_02`: fluid against the glass and nine small bubbles.
- `painting_lifted_off_the_wall_01` and `_02`: the frame lifted off its hook and then set down.
- `soft_brush_on_stone_01` and `_02`: three strokes of the brush. `cotton_gloves_pulled_on_01` and `_02`: both gloves, one after the other.

The loops repeat, so anything in them comes round again:

- `great_hall_open_bed_loop`: the air handling high in the roof, three turnstile clunks and two stanchion clinks far across the marble. No crowd.
- `painting_gallery_quiet_bed_loop`: the climate unit's low air and two creaks of the floor.
- `basement_store_bed_loop`: a dehumidifier humming on 73 Hz, its fan, and five ticks of a pipe.
- `museum_after_hours_bed_loop`: the building's air very low, three ticks of metal cooling and one far creak.
- `sculpture_turntable_loop`: the motor, its bearing and two knocks of the plinth. `diorama_motor_loop`: a small geared motor whining on 466 Hz and 36 gear teeth, every sixth heavier.
- `pendulum_swing_loop`: a heavy bob through still air, with two ticks of its cable. `roller_shutter_running_loop`: twelve slats clacking over the drum, the motor under them.
- `cctv_monitor_static_loop`: static with a faint line whine on 15734 Hz above it. `case_alarm_ringing_loop`: four pulses of the alarm tone.

## Nobody speaks, and there is no music

There are no voices: no crowd, no tour narration, no guard calling out, no children. That is deliberate, so that you can add your own. The signals, the chimes and the bell are single pitch cues, not music.

## If you also own our other packs

We compared 43 pairs of files with five of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Sanctum (church and cathedral)**, 8 comparisons: a coin given in a box, coins given in a box, a small bell rung, a bell rung for the hour, a lock turned with a key, a big hall by day, a big hall at night and a quiet side room.
- **Cellblock (prison)**, 11 comparisons: keys carried on a ring, a keypad pressed, access accepted, access refused, lights switched on, a heavy lock thrown, an alarm ringing, a gate starting, a gate running, a gate stopping and the building at night.
- **Casebook (detective investigation)**, 8 comparisons: a magnifier brought over, a UV lamp switched on, a torch switched on, an archive room, a card put up, a set completed, something found and a lamp switched on.
- **Concourse (airport terminal)**, 8 comparisons: a ticket printed, a code scanned and accepted, a scan refused, a kiosk touched, a queue barrier hooked, a label printed, a motor running a display and an empty terminal at night.
- **Matinee (movie theater)**, 8 comparisons: a ticket printed, a ticket torn, a rope hooked, a rope unhooked, a till drawer opened, a torch clicked on, the lights raised and a closed front of house.

That is 43 comparisons over 35 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have doors, glass and machines that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. All five are inside our Sound Library (https://csaf.itch.io/sound-library), and all but Casebook also have a page on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, -20 dB RMS, with its peak held at or under -1.5 dBFS; 132 of the 176 files land within 2 dB of it. 9 files sit 5 dB or more under the target; the quietest is `kiosk_screen_tap_02`, 10.9 dB under. Raise them in your mixer if they sit too low beside your other sounds. Each of those is a short, sharp file whose peak reached the ceiling first. The inner 80% of the pack sits inside **3.36 dB**.

**Anti repetition.** 54 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. A single digit with no leading zero (`collection_complete_1`, `gallery_lights_wake_1_room`) is a step in an ordered set, not a take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 6 files lose the most there: `sculpture_turntable_starts`, `sculpture_turntable_stops`, `roller_shutter_starts_down`, `roller_shutter_lands`, `sculpture_turntable_loop`, `painting_gallery_quiet_bed_loop`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Rooms.** Most files carry a gallery room, quietly, so the museum is heard as one building. The great hall, with its longer tail off the marble, carries front of house, the gallery lights, the skeletons, the pendulum (its peg and its loop) and the night round, the case alarm and its loop included. The conservation lab is a smaller, deader room: `crate_pried_open`, `packing_straw_parted`, `packing_foam_pulled_out`, `tissue_paper_unwrapped`, `soft_brush_on_stone`, `dental_pick_on_bone`, `scalpel_lifts_old_paint`, `magnifier_lamp_swung_over`, `cotton_gloves_pulled_on`, `specimen_drawer_wood_slides_open`, `specimen_drawer_wood_slides_shut`, `specimen_drawer_steel_slides_open`, `specimen_drawer_steel_slides_shut`, `archive_box_lid_lifted`, `light_table_switched_on` and `label_printer_prints`. The basement store loop has a store room of its own. The turnstile and audio guide tones, the kiosk swipe, the CCTV monitor and the collecting chimes carry no room, so they sit in front of the scene: `appraisal_reveal_tone`, `audio_guide_low_battery_tone`, `audio_guide_qr_code_read`, `audio_guide_track_start_tone`, `audio_guide_track_stop_tone`, `cctv_monitor_switched_on`, `collection_complete_1`, `collection_complete_2`, `collection_complete_3`, `donation_received_chime`, `exhibit_unlocked_chime`, `kiosk_page_swipe`, `turnstile_accept_tone` and `turnstile_refuse_buzz`.

**Engines.** **Godot 4**: import the `wav` folder for the 10 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 10 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so a machine loop started as a BGS stops the place bed that was playing: keep the bed as the BGS and play the machine loops through a plugin that plays more than one loop, or let one of them take the BGS while no bed runs. The stock Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each material is its own struck body with its own partials: the marble floor answers short and hard, oak knocks, plate glass rings high and a jar rings lower with every size, brass and steel clink and clunk, bone and plaster are dry and short. Paper, tissue, straw and cotton are friction noise, each through its own band. The electronic signals are single tones. The collecting chime is one glass rod at four sizes. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The picture on the cover was painted by an AI image model; the lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. No museum, artist, person, film or game is imitated or named.
- Not in the pack: voices of any kind (no crowd, no tour narration, no guard, no children), music, footsteps (nobody walks the halls here), digging at a dig site, mummies, dinosaur or creature calls, lockpicks, laser grids and vault drills.
- Not in the pack either: a room door opening, closing or creaking (the gallery door is only bolted and unbolted; the one door that swings is the small glass door of the taxidermy case), glass breaking or a case smashed, a fail or error cue for a management game (the collecting cues are all rewards; the turnstile's refuse buzz is the one refusal), a PA announcement chime, or a game menu set. There are no dry versions: the great hall's tail is part of every front of house and night round file that carries a room.
- There is one turnstile, one donation box, one information desk bell and one closing bell. The skeletons are three animals, and the artefact grid is three objects on three surfaces. Every file is mono, the four place loops included.
- The place loops are eight seconds long and mono, and they repeat: the great hall's loop carries three turnstile clunks and two rope clinks that come round every eight seconds. For a long stay in one room, play it under an ambience of your own, or let it rest between scenes.
- The measurements in `pack_proof.json` (1605 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Exhibit Hall: Museum Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Exhibit Hall by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
