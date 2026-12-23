# Silverbough: Elven City and Wood Elf Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Silverbough: Elven City and Wood Elf Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/silverbough-elven-city-and-wood-elf-sound-effects  
**Docs published:** 2026-12-23


---

# Silverbough: Elven City and Wood Elf Sound Effects

**138 sound effects for an elven city, in one palette: the living wood it grows, the leafsteel blades and the bows of its wood elves, silver bells and glass, water, quiet magic and the crafts of the city. Plus four places to stand in, menu sounds and cues. The elves themselves make no sound here: no voices and no footsteps.**

- **Living wood:** doors that grow open and shut at three sizes, a door that refuses, shutters, a branch bridge growing out and drawing back, root stairs, creaking boughs, and a tree lift that starts, climbs (looped) and stops, with its rope straining.
- **Leafsteel:** a blade drawn and sheathed, five swing weights from a dagger to a great blade, parries, and a long ring.
- **Hits by material:** a leafsteel blade and an elven arrow, each on cloth, leather, plate armour and living wood.
- **The bow line:** an arrow drawn from the quiver, the quiver rustling, an arrow nocked, three bows drawn and loosed, arrows flying past, a bow lowered.
- **Silver and glass:** six silver bells by size, glass chimes stirring, a goblet rim singing, a goblet set down, two glasses touching, a harp latch opening and locking, and a star lamp that wakes, glows (looped) and dims.
- **Water and moon:** a moonwell that wakes, answers (looped) and settles, an offering dropped into it, dew drops, and a rill fountain (looped).
- **Quiet magic:** a glade ward raised, holding (looped), turning a blow, breaking and lowered, a healing leaf unfurling, and a path lighting underfoot.
- **Craft:** a silver hammer tapping, the shuttle and the beater of a loom, a seed planted, a cordial poured, an archive page turned and a scroll unrolled.
- **Places:** a city in the canopy, a great hall of living wood, a glade by night and a moonlit archive, each an eight second loop.
- **Menus and cues:** eight menu files, a quest updated cue and a place discovered cue.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Living wood** (24)
- **Leafsteel** (16)
- **Hits by material** (16)
- **The bow line** (16)
- **Silver and glass** (18)
- **Water and moon** (9)
- **Quiet magic** (11)
- **Craft** (14)
- **Places** (4)
- **Menus and cues** (10)

9 of the files are seamless loops (`*_loop`): `tree_lift_climbing_loop`, `star_lamp_glowing_loop`, `moonwell_answering_loop`, `rill_fountain_loop`, `glade_ward_holding_loop`, `canopy_city_bed_loop`, `great_hall_bed_loop`, `glade_by_night_bed_loop`, `moonlit_archive_bed_loop`.

## A blade and an arrow on four materials

| what it hits | a leafsteel blade | an elven arrow |
| --- | --- | --- |
| cloth | 5474 Hz, 0.66 s | 3181 Hz, 0.63 s |
| leather | 609 Hz, 0.63 s | 515 Hz, 0.67 s |
| plate armour | 2732 Hz, 1.32 s | 4539 Hz, 0.65 s |
| living wood | 1875 Hz, 0.81 s | 497 Hz, 1.36 s |

The Hz figures are brightness (the spectral centroid), not pitch, and every figure is the mean of that sound's takes. Measured from the shipped files: of the 16 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). So the material changes the sound, and so does what strikes it.

## Whole moments, in order

Play these files one after another. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| An arrow from the quiver to the tree | `arrow_drawn_from_quiver_01`, `arrow_nocked_01`, `bow_draw_long`, `bow_loose_long`, `arrow_flies_past_01`, `arrow_on_livewood_01` | 6.5 s |
| A ride on the tree lift | `tree_lift_starts`, `tree_lift_climbing_loop`, `tree_lift_stops`, `small_door_grows_open` | 10.6 s |
| The moonwell answers | `moonwell_offering_01`, `moonwell_wakes`, `moonwell_answering_loop`, `moonwell_settles` | 13.0 s |
| The glade ward raised and broken | `glade_ward_raised`, `glade_ward_holding_loop`, `glade_ward_turns_a_blow_01`, `glade_ward_breaks` | 10.0 s |

They are built to overlap, too: start the next file a little before the last one has rung out and the moment runs together.

## Five sets that climb or fall in order

- **A small door, the hall door and the city gate growing open: a longer growth each time.** `small_door_grows_open` (2.09 s), `hall_door_grows_open` (3.06 s), `city_gate_grows_open` (5.06 s).
- **Six silver bells from the tiny to the tower bell: each one lower than the last.** `silver_bell_tiny` (3853 Hz), `silver_bell_small` (2999 Hz), `silver_bell_middle` (2197 Hz), `silver_bell_large` (1647 Hz), `silver_bell_great` (1258 Hz), `silver_bell_tower` (937 Hz).
- **A hunting bow, a longbow and a war bow drawn to full: a longer draw each time.** `bow_draw_hunting` (1.14 s), `bow_draw_long` (1.50 s), `bow_draw_war` (2.07 s).
- **The same three bows loosed: a deeper string each time.** `bow_loose_hunting` (1235 Hz), `bow_loose_long` (963 Hz), `bow_loose_war` (673 Hz).
- **A leafsteel dagger, short blade, long blade, glaive and great blade swung: each one darker than the last.** `leafsteel_swing_dagger_01` to `leafsteel_swing_dagger_02` (3693 Hz), `leafsteel_swing_shortblade_01` to `leafsteel_swing_shortblade_02` (2904 Hz), `leafsteel_swing_longblade_01` to `leafsteel_swing_longblade_02` (2341 Hz), `leafsteel_swing_glaive_01` to `leafsteel_swing_glaive_02` (1901 Hz), `leafsteel_swing_greatblade_01` to `leafsteel_swing_greatblade_02` (1650 Hz).

Use the one that matches your game: the door for the size of the opening, the bell for the size of the tower, the bow and the blade for the weight your character carries. Measured from the shipped files: 15 steps from one file to the next; 0 failing. The bells, the loosed strings and the swings fall in brightness, because a bigger bell, a heavier bow and a heavier blade sound lower. The doors and the draws grow in length. Each step in brightness is at least 8% and each step in length at least 12%. Every file is levelled toward one loudness, so a set says little by its level: from the first file to the last the widest change is 0.6 dB. Turn the small bell down and the tower bell up in your own mixer.

## The pitched sounds, in numbers

So you can set your music around them:

| bell | strike tone |
| --- | --- |
| `silver_bell_tiny` | 2400 Hz |
| `silver_bell_small` | 1800 Hz |
| `silver_bell_middle` | 1350 Hz |
| `silver_bell_large` | 1012.5 Hz |
| `silver_bell_great` | 759.4 Hz |
| `silver_bell_tower` | 569.5 Hz |

Each bell is three quarters of the pitch of the one before it. The bow strings sound on 196 Hz for the hunting bow, 147 Hz for the longbow and 110 Hz for the war bow. The star lamp glows on 528 and 529 Hz together, so it beats once a second. The moonwell shimmers on 396 Hz, and the glade ward holds on 264 Hz with a second tone 1 Hz above it, so it beats too. The goblet rim sings on 1046 Hz. The harp latch plucks 392 Hz as it opens and 294 Hz as it locks.

The cues are struck bells. `menu_confirm` is 1320 then 1980 Hz. `quest_updated_cue` strikes 1760, 2200, 2640 Hz. `place_discovered_cue` strikes the tower, the great, the large and the middle bells of the set (569.5, 759.4, 1012.5, 1350 Hz) over the hum of the ward.

## Six systems, every state

- **The tree lift**: setting off `tree_lift_starts`, climbing, looped `tree_lift_climbing_loop`, arriving `tree_lift_stops`
- **A star lamp**: waking `star_lamp_wakes`, glowing, looped `star_lamp_glowing_loop`, dimming `star_lamp_dims`
- **The moonwell**: waking `moonwell_wakes`, answering, looped `moonwell_answering_loop`, settling `moonwell_settles`
- **The glade ward**: raised `glade_ward_raised`, holding, looped `glade_ward_holding_loop`, breaking `glade_ward_breaks`, lowered `glade_ward_lowered`
- **The branch bridge**: growing out `branch_bridge_grows_out`, drawing back `branch_bridge_draws_back`
- **The hall door**: growing open `hall_door_grows_open`, growing shut `hall_door_grows_shut`, refusing (locked) `hall_door_refuses`

**Crossfade them.** A start file rings on after the thing itself has settled, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `tree_lift_starts` | `tree_lift_climbing_loop` | 1.5 s |
| `star_lamp_wakes` | `star_lamp_glowing_loop` | 1.3 s |
| `moonwell_wakes` | `moonwell_answering_loop` | 2.1 s |
| `glade_ward_raised` | `glade_ward_holding_loop` | 2.1 s |

Hold the loop for as long as the state lasts, then start the ending and fade the loop out under it. No ending builds up slowly, so the loop never has to be held on under one. The branch bridge and the hall door have no loop: each of their files plays once, whole.

Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship). We read the loop points back from the finished files. 

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `small_door_grows_open` | 1.10 s * |
| `hall_door_grows_open` | 2.07 s * |
| `city_gate_grows_open` | 3.56 s * |
| `small_door_grows_shut` | 0.88 s * |
| `hall_door_grows_shut` | 1.67 s * |
| `city_gate_grows_shut` | 2.88 s * |
| `hall_door_refuses` | 0.69 s * |
| `tree_lift_stops` | 1.12 s * |
| `leafsteel_sheathed` | 0.64 s * |
| `harp_latch_locks` | 0.33 s |
| `bow_lowered` | 0.52 s * |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

These land a little late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `shutter_closes_` | the shutter growing shut | 0.28 to 0.34 s |

A file in neither table starts with its moment, or has no single one to aim at.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `small_door_grows_open` and the two larger doors: the wood growing, the leaf seating against its frame, then a few leaves falling. The `_grows_shut` files seat harder and knock once more after.
- `hall_door_refuses`: two short pushes of the wood against its frame, then it settles back.
- `branch_bridge_grows_out`: the branch growing, four smaller joints locking on the way, the far end seating, and leaves falling.
- `leafsteel_drawn`: the edge singing along the scabbard, then the blade ringing once it is clear. `leafsteel_sheathed` ends on the guard meeting wood and leather.
- `bow_loose_hunting` and the other two: the string, the slap of it, the limb and a rush of air.
- `star_lamp_wakes` ends on a glass ping. `glade_ward_raised` ends on five small bells. `glade_ward_breaks` throws fourteen pieces of glass and some leaves. `healing_leaf_unfurls_01` and `_02` end on six glints.

The root stair steps are three takes of one step on a stair of roots, so a climb can vary them. They are not a walking set: the pack has no footsteps.

The loops repeat, so anything in them comes round again:

- `canopy_city_bed_loop`: wind through leaves high in the crowns, five creaks of a bough, ten flurries of leaves, and two bells far off: the large and great bells of the set, muffled.
- `great_hall_bed_loop`: the low air of a large hall of living wood, three slow creaks and three small glints of glass.
- `glade_by_night_bed_loop`: still air under the trees, six drops of water, a faint high crackle and the moonwell's 396 Hz shimmer, far off.
- `moonlit_archive_bed_loop`: the air of a small closed room, a hum on 132 Hz, two pages stirring and two creaks of a shelf.
- `tree_lift_climbing_loop`: eight creaks of the rope and the wood, 32 knocks of the cage, and leaves going past.
- `rill_fountain_loop`: running water with 90 bubbles in it. `moonwell_answering_loop`: water, fourteen drops and the 396 Hz shimmer swelling three times. `star_lamp_glowing_loop` swells two times.

## Nobody speaks, and there is no music

The elves have no voices: no words, no song, no breath. There are no birds and no animals; the forest here is air, wood, water and leaves. That is deliberate, so that you can add your own. The cues are struck bells, two to four of them rising: short signals for a menu, a quest or a new place, not music.

## If you also own our other packs

We compared 56 pairs of files with seven of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Tuath: The Druid Grove (Celtic myth)**, 6 comparisons: a bough under strain, an offering to a well, a holy spring running, a grove at rest, a drink poured and a wand of wood swept.
- **Tuath: The Otherworld (Celtic myth)**, 8 comparisons: a magic circle wakes, a magic circle holds, a magic circle closes, a door in the hill opens, a silver branch shaken, a gold cup set down, a glade at night and a hall under the hill.
- **Glimmerwood: Dewglade (fairy worlds)**, 7 comparisons: a flower bell struck, dew falling, a brook, a glade by day, a charm woven, a curse lifted and a step on moss.
- **Steel and Bone (medieval combat)**, 7 comparisons: a sword drawn, a sword sheathed, blade meets blade, a blade on leather, a blade on plate, an arrow on leather and an arrow on plate.
- **Portcullis (dungeon mechanisms)**, 7 comparisons: a door starts open, a door shuts, a locked door tried, a rope lift starts, a rope lift running, a rope lift stops and a latch let go.
- **Sengoku (shinobi and samurai)**, 10 comparisons: a blade drawn slowly, a blade sheathed, a blade swung, a temple bell, bells shaken, a menu moved, a menu confirmed, a menu left, a menu opened and a scroll unrolled.
- **Akatsuki (anime JRPG)**, 11 comparisons: a blade drawn, a blade rings, a small bell, a wind chime, a healing chime, a menu moved, a menu confirmed, a menu refused, an item equipped, a page turned and wood creaks.

That is 56 comparisons over 46 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have wood, metal, water and bells that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. All seven are inside our Sound Library (https://csaf.itch.io/sound-library), and all but Steel and Bone and Portcullis also have a page on https://csaf.itch.io/ (Tuath Grove and Tuath Otherworld share one).

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. 5 files sit 5 dB or more under the target; the quietest is `arrow_nocked_02`, 8.2 dB under. Raise them in your mixer if they sit too low beside your other sounds. The inner 80% of the pack sits inside **1.74 dB**.

**Anti repetition.** 38 declared variation sets (files ending `_01`, `_02`, and so on): play a random take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 6 files (from four sounds) lose the most there: `bow_loose_war`, `root_stair_step`, `arrow_on_livewood`, `arrow_on_leather`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Rooms.** Most files carry the same hall of living wood, quietly, so the city is heard as one place. The open air ones carry the canopy instead: `leafsteel_swing_dagger`, `leafsteel_swing_shortblade`, `leafsteel_swing_longblade`, `leafsteel_swing_glaive`, `leafsteel_swing_greatblade`, `arrow_flies_past` and `glass_chimes_stir`. The page and the scroll carry a small archive: `archive_page_turned` and `scroll_unrolled`. The menu sounds carry no room. So an archer outdoors still carries the hall in the draw and the loose; only the arrow flying past carries the open air.

**Engines.** **Godot 4**: import the `wav` folder for the 9 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 9 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each set has its own material. Living wood is green fibre under strain: short creaks that rise in pitch as it grows, a fibre hiss and the leaves it carries. Leafsteel sings like a glass rim as it is drawn and rings long and clear, with no iron clang in it. The bow is a string with true harmonic partials and a limb that creaks under the draw. Silver and glass are struck bodies with their own partials. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The picture on the cover was painted by an AI image model; the lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. No elf, city, language or place from any book, film or game is imitated or named.
- Not in the pack: voices, footsteps (the only steps are a stair of roots), birdsong, animals and horses, music, crowds, coins, chests, item pickups, and fire or ice spells. Steel and Bone, our weapon and armour pack, has iron weapons on more materials; Portcullis has more doors.
- There is one moonwell, one glade ward, one tree lift and one branch bridge. The leafsteel parries are blade on blade; there is no shield.
- The place loops are eight seconds long. If a player stands in one place for minutes, layer one of the other loops over it now and then.
- The measurements in `pack_proof.json` (1262 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Silverbough: Elven City and Wood Elf Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Silverbough by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
