# Spellhall: Wizard Academy Sound Effects (the school day of a magic school: the enchanted bell, wand practice from fizzle to misfire to success, levitation and transfiguration lessons, broom lessons from hover to crash, the flying books of the library, owl post, moving stairs, the house points tally and the dueling club, 100+ sounds): Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Spellhall: Wizard Academy Sound Effects (the school day of a magic school: the enchanted bell, wand practice from fizzle to misfire to success, levitation and transfiguration lessons, broom lessons from hover to crash, the flying books of the library, owl post, moving stairs, the house points tally and the dueling club, 100+ sounds)  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Docs published:** 2026-12-26


---

# Spellhall: Wizard Academy Sound Effects

**123 sound effects for the school day of a magic school, in one palette: the wand's spark and its glimmer, oak desks and castle stone, parchment and leather books, the broom's ash handle and straw, one bronze class bell, glass house point gems, an owl's feathers and the dueling club's glassy ward. The pack covers wand practice, misfires, a levitation lesson, a change lesson, a broom lesson, the castle, the library, the owl post, the dueling club, menu cues and six places. Nobody speaks: no voices, no owl calls and no music.**

- **Wand practice:** three charms (the spark charm, the levitation charm and the change charm), each at four steps of a student learning it: a fizzle, a sputter, a misfire and the clean cast. Also a wand drawn, a flourish and a wand tapped on a desk.
- **Misfires:** what a misfire does: a puff of smoke, a spell bouncing off the wall, a desk singed.
- **Levitation lesson:** a feather lifting, a levitated object wobbling, the charm held (looped), and a levitated quill, book and desk let fall.
- **Change lesson:** a half change, a full change, a change undone, and a charmed teacup running away across the desk.
- **Broom lesson:** the broom called up to the hand, the kick off, a wobble, laps at three speeds, a hard landing, a crash, and the broom hovering (looped).
- **The castle:** the enchanted class bell, the moving stairs starting, swinging (looped) and settling into place, a portrait frame creaking, a suit of armour shuffling, the floating candles lit together, house points poured in at three sizes and taken away, a knock on the common room door and the door opening and closing.
- **The library:** a book flying back to its shelf, a chained tome rattling, pages turning by themselves, a book snapping shut, and the restricted section ward raised, humming (looped) and lowered.
- **Owl post:** an owl's wings at the window, the owl landing on the sill, a parcel dropped on the table, a letter's seal popped, and the owlery window opened and closed.
- **Dueling club:** a practice shield raised and hit, a disarmed wand clattering, a stun charm thudding, and robes swishing as the duellists bow.
- **Menu cues:** single wand sparks: cursor, confirm, cancel, open and close.
- **Places:** the great hall at breakfast, a classroom during a lesson, the library after hours, the owlery at dawn, the common room by the fire and a castle corridor at night, each an eight second loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Wand practice** (19)
- **Misfires** (6)
- **Levitation lesson** (8)
- **Change lesson** (8)
- **Broom lesson** (14)
- **The castle** (21)
- **The library** (13)
- **Owl post** (10)
- **Dueling club** (11)
- **Menu cues** (7)
- **Places** (6)

10 of the files are seamless loops (`*_loop`): `levitation_held_loop`, `broom_hovering_loop`, `moving_stairs_swinging_loop`, `restricted_ward_humming_loop`, `great_hall_at_breakfast_bed_loop`, `classroom_during_a_lesson_bed_loop`, `library_after_hours_bed_loop`, `owlery_at_dawn_bed_loop`, `common_room_by_the_fire_bed_loop`, `castle_corridor_at_night_bed_loop`.

## Practice, step by step

Each charm comes at four steps of a student learning it, so your game can show a student getting better: `_1_fizzle` (a spark that dies at the wand tip), `_2_sputter` (four short catches that do not hold), `_3_misfire` (it gathers for 0.28 s, then cracks and goes the wrong way) and `_4_clean` (a 0.52 s charge, a release and a ring that holds). Each step carries the charm further, so each file is longer than the step before: spark 0.35, 0.81, 1.12, 1.84 s, levitation 0.35, 0.83, 1.13, 1.84 s and change 0.33, 0.85, 1.12, 1.84 s. Pair a misfire with one of the **Misfires** files for what it hits.

## Whole moments, in order

Play these files one after another. Where a moment holds a start file and its loop, bring the loop in at the time **Crossfade them** gives below. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| The first bell | `class_bell_01`, `moving_stairs_start`, `moving_stairs_swinging_loop`, `moving_stairs_settle_into_place`, `common_room_door_closes` | 15.2 s |
| A wand lesson | `wand_drawn_01`, `spark_charm_1_fizzle`, `spark_charm_2_sputter`, `spark_charm_3_misfire`, `misfire_singes_a_desk_01`, `spark_charm_4_clean` | 6.5 s |
| A levitation lesson | `levitation_charm_2_sputter`, `feather_lifts_01`, `levitated_object_wobbles_01`, `levitation_held_loop`, `levitated_book_dropped` | 8.8 s |
| A broom lesson | `broom_called_to_the_hand_01`, `broom_kick_off_01`, `broom_wobbles_01`, `broom_lap_slow`, `broom_lap_fast`, `broom_crash_01` | 7.8 s |
| Owl post at breakfast | `owl_wings_at_the_window_01`, `owl_lands_on_the_sill_01`, `parcel_dropped_on_the_table_01`, `letter_seal_popped_01` | 4.6 s |
| The dueling club | `robes_swish_as_duellists_bow_01`, `practice_shield_raised_01`, `practice_shield_hit_01`, `stun_charm_thuds_01`, `disarmed_wand_clatters_01`, `house_points_50_poured_in` | 6.8 s |

They are built to overlap, too: start each file a little before the one before it has rung out and the moment runs together.

## Six sets that grow in order

- **The spark charm as a student learns it: a fizzle, a sputter, a misfire, then the clean cast, each attempt carrying the charm further.** `spark_charm_1_fizzle` (0.35 s), `spark_charm_2_sputter` (0.81 s), `spark_charm_3_misfire` (1.12 s), `spark_charm_4_clean` (1.84 s).
- **The levitation charm as a student learns it: a fizzle, a sputter, a misfire, then the clean cast, each attempt carrying the charm further.** `levitation_charm_1_fizzle` (0.35 s), `levitation_charm_2_sputter` (0.83 s), `levitation_charm_3_misfire` (1.13 s), `levitation_charm_4_clean` (1.84 s).
- **The change charm as a student learns it: a fizzle, a sputter, a misfire, then the clean cast, each attempt carrying the charm further.** `change_charm_1_fizzle` (0.33 s), `change_charm_2_sputter` (0.85 s), `change_charm_3_misfire` (1.12 s), `change_charm_4_clean` (1.84 s).
- **A levitated quill, book and desk let fall, the heavier thing landing longer and lower.** `levitated_quill_dropped` (0.42 s), `levitated_book_dropped` (0.72 s), `levitated_desk_dropped` (1.70 s).
- **A broom passing at three speeds: the faster the lap, the shorter and brighter the pass.** `broom_lap_slow` (2.43 s), `broom_lap_steady` (1.56 s), `broom_lap_fast` (0.98 s).
- **Glass gems poured into the house hourglass at three sizes of award, the bigger award pouring longer.** `house_points_10_poured_in` (0.99 s), `house_points_50_poured_in` (1.44 s), `house_points_100_poured_in` (2.28 s).

Measured from the shipped files: 15 steps from one file to the next; 0 failing. Five sets grow in length (the practice steps, the falling weights and the house points); the broom laps shrink, because a faster lap passes sooner. Each step in length is at least 12%. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 1.63 dB apart (the widest is the spark charm practice set). Turn the small ones down and the big ones up in your own mixer.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch or one sweep, never a tune, and the figure given is that main pitch (a few carry a quieter tone beside it):

| sound | file | pitch |
| --- | --- | --- |
| the class bell: every stroke of both takes (the two takes are under 1 Hz apart) | `class_bell_01` | 622 Hz |
| the spark charm: the note its clean cast rings at | `spark_charm_4_clean` | 1568 Hz |
| the levitation charm: the note its clean cast rings at, and the held loop | `levitation_held_loop` | 784 Hz |
| the change charm: the note its clean cast rings at, as a wobbling pair of close tones | `change_charm_4_clean` | 523 Hz |
| the restricted section ward: its hum | `restricted_ward_humming_loop` | 110 Hz |
| the practice shield: the glassy ring when raised, take 01 (the takes move it, below) | `practice_shield_raised_01` | 330 Hz |
| the menu confirm spark | `spark_ui_confirm` | 2349 Hz |
| the menu open spark | `spark_ui_open` | 1760 Hz |
| the menu close spark | `spark_ui_close` | 1568 Hz |
| the menu cancel spark, where it starts (it then sags) | `spark_ui_cancel` | 1175 Hz |

Three loops hold a steady hum or tone under their noise: the broom hovering (`broom_hovering_loop`, 55 Hz), the restricted section ward (`restricted_ward_humming_loop`, 110 Hz) and the held levitation (`levitation_held_loop`, 784 Hz). The ward's hum beats slowly against a second tone 1.25 Hz above it.

The menu cursor changes from take to take (2093 to 2260 Hz across its three takes), and so does the practice shield's ring (330 to 370 Hz across its two takes), so a random take never repeats one note exactly. The charms bend on purpose: the fizzle falls, the misfire sweeps down, the levitation charm rises and the change charm wobbles.

## Four systems, every state

- **The moving stairs**: starting to swing `moving_stairs_start`, swinging, looped `moving_stairs_swinging_loop`, settling into place `moving_stairs_settle_into_place`
- **The restricted section ward**: raised `restricted_ward_raised`, humming, looped `restricted_ward_humming_loop`, lowered `restricted_ward_lowered`
- **The common room door**: opened `common_room_door_opens`, closed and latched `common_room_door_closes`
- **The owlery window**: unlatched and opened `owlery_window_opened`, swung shut and latched `owlery_window_closed`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `moving_stairs_start` | `moving_stairs_swinging_loop` | 2.2 s |
| `restricted_ward_raised` | `restricted_ward_humming_loop` | 1.6 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins. The common room door and the owlery window have no loop: each of their files plays once, whole.

Inside each system, any two of its states differ by at least 9% in brightness or 18% in length, a start and an ending against their own loop included (8 pairs, system by system). Files of two different systems were not compared. Three of the 8 pairs are apart on length alone, under 9% apart in brightness. We read the loop points back from the finished files.

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `levitated_quill_dropped` | 0.16 s * |
| `levitated_book_dropped` | 0.25 s |
| `levitated_desk_dropped` | 0.32 s |
| `common_room_door_closes` | 0.72 s |
| `owlery_window_closed` | 0.52 s |
| `moving_stairs_settle_into_place` | 0.86 s * |

These land late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `broom_called_to_the_hand_` | the handle landing in the palm | 0.29 to 0.35 s |
| `broom_hard_landing_` | the broom hitting the ground | 0.22 to 0.27 s |
| `broom_crash_` | the crash | 0.32 to 0.39 s |
| `book_snaps_shut_` | the covers meeting | 0.09 to 0.11 s |
| `disarmed_wand_clatters_` | the wand hitting the floor | 0.43 to 0.51 s * |
| `practice_shield_raised_` | the shield ringing up | 0.31 to 0.37 s |
| `book_flies_back_to_its_shelf_` | the book landing on its shelf | 0.87 to 1.27 s |
| `owl_lands_on_the_sill_` | the claws on the stone | 0.36 to 0.43 s * |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

Other files are not timed here.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `class_bell_01` and `_02`: one bronze bell rung by hand, six strokes, one every 0.17 s in `_01` and 0.14 s in `_02`, then left to ring.
- `common_room_door_knock_01` and `_02`: three knocks on oak. `pages_turn_by_themselves_01` to `_03`: four pages with a faint glimmer under them.
- `levitated_quill_dropped`, `levitated_book_dropped` and `levitated_desk_dropped`: each opens with the charm letting go, a short falling glimmer, before the thing lands.
- `misfire_singes_a_desk_01` and `_02`: the crack, then the wood sizzling and crackling as it scorches. `misfire_bounces_off_the_wall_01` and `_02`: the crack, the spell striking stone, and a fainter second strike.
- `charmed_teacup_runs_away_01` and `_02`: china feet skittering faster and faster over wood with the saucer rattling behind, fading as it goes.
- `broom_crash_01` and `_02`: the dive, the hit, straw scattering and the handle bouncing as it settles.
- `house_points_10_poured_in`, `_50_` and `_100_`: glass gems pouring, one more gem settling at the end. `house_points_taken_away_01` and `_02`: gems leaving, rising in pitch as they go.
- `owl_wings_at_the_window_01` and `_02`: five wingbeats. `owl_lands_on_the_sill_01` and `_02`: two wingbeats, claws on stone, feathers settling. The owl never calls.

The loops repeat, so anything in them comes round again:

- `great_hall_at_breakfast_bed_loop`: the hall's air, the candles' flames, 16 pieces of china and cutlery set down and wings passing over once.
- `classroom_during_a_lesson_bed_loop`: six quill strokes, two spark charm fizzles across the room and a desk creaking once.
- `library_after_hours_bed_loop`: near silence, the ward humming far off, a page turning by itself twice and the shelves ticking.
- `owlery_at_dawn_bed_loop`: wind through the open tower, straw shifting, three owls settling their wings and claws on the perches.
- `common_room_by_the_fire_bed_loop`: the fire's roar and crackle, a log settling and an armchair creaking. `castle_corridor_at_night_bed_loop`: a cold draught, armour shifting far off, a portrait frame creaking and the stairs grinding in the distance.

## Nobody speaks, and there is no music

There are no voices: no students, no teachers, no incantations, no crowd. That is deliberate, so that you can add your own. The owl is heard by its wings and its feet, never a call. The class bell is one bell at one pitch, and the menu cues are single sparks at fixed pitches. There is no school music: put your own over the places.

## If you also own our other packs

We compared 13 pairs of files with three of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Sixfold (elemental casting chains)**, 4 comparisons: a charm fizzles out, a spell released, a ward raised and a spell hits.
- **Alembic (the alchemist's workbench)**, 4 comparisons: a puff of smoke, a reaction goes wrong, a page turned and a book closed.
- **Glimmerwood (mushroom, crystal and fairy worlds: the Dewglade kit)**, 5 comparisons: magic dust in the air, a charm woven, wings passing, a veil or ward switched on and a veil or ward held.

That is 13 comparisons over 13 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have doors, books and wings that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. Sixfold and Alembic are inside our Sound Library (https://csaf.itch.io/sound-library), and Glimmerwood has its own page on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, -20 dB RMS, with its peak held at or under -1.5 dBFS; 119 of the 123 files land within 2 dB of it. No file sits 5 dB or more under the target; the quietest is `restricted_ward_lowered`, 4.9 dB under. The inner 80% of the pack sits inside **1.16 dB**.

**Anti repetition.** 37 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. A single digit with no leading zero (`spark_charm_2_sputter`, `house_points_50_poured_in`) is a step in an ordered set, not a take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 10 files (from seven sounds) lose the most there: `restricted_ward_raised`, `restricted_ward_lowered`, `levitated_desk_dropped`, `common_room_door_knock` (both takes), `stun_charm_thuds` (both takes), `restricted_ward_humming_loop`, `book_snaps_shut` (both takes). Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** Every one shot except the menu cues carries one of five places, quietly, so the school is heard as one building. The four lessons (wand practice, misfires, levitation and change) carry a stone classroom. The broom lesson carries the open practice yard. The library carries its own quiet, book lined room. The portraits, the armour and the common room door carry a long stone corridor. Everything else carries the great hall. The menu cues are dry. The loops reuse the same five rooms: the owlery at dawn takes the great hall's long ring, the common room by the fire takes the library's close, quiet room, and the other place loops take the room they are named for; the held levitation carries the classroom, the hovering broom the yard, the moving stairs the great hall and the ward the library.

**Engines.** **Godot 4**: import the `wav` folder for the 10 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 10 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so a loop started as a BGS stops the place bed that was playing: keep the bed as the BGS and play the other loops through a plugin that plays more than one loop, or let one of them take the BGS while no bed runs. The stock Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. The wand is a train of bright sparks over a glimmer, a small cluster of tones with a quick shimmer, and each charm has its own colour: the spark charm bright, the levitation charm airy and rising, the change charm a wobbling pair. Each material is its own struck body with its own partials: oak desks and doors, castle stone, a leather book cover, the broom's ash handle, a bronze bell, glass gems, armour plate, iron chain links, china. Paper, straw, robes and feathers are shaped noise; the moving stairs are stone grinding on stone. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They are inspired by magic schools in general and name no book, film, game, school or character of any story.
- Not in the pack: voices of any kind (no students, teachers, incantations or crowd), music of any kind, owl calls (the owl is only its wings and feet), potion brewing, combat spells and elemental casting (fireballs, lightning, ice), fairies and creatures, and footsteps as files of their own.
- There are no dry versions: each one shot but the menu cues keeps its place. Every file is mono, the six place loops included.
- The place loops are eight seconds long and mono, and they repeat. For a long stay in one place, play it under an ambience of your own, or let it rest between scenes.
- The measurements in `pack_proof.json` (1127 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Spellhall: Wizard Academy Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Spellhall by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
