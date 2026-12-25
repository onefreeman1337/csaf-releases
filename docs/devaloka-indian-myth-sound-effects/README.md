# Devaloka: 153 Indian Myth Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Devaloka: 153 Indian Myth Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/devaloka-indian-myth-sound-effects  
**Docs published:** 2026-12-25


---

# Devaloka: Indian Myth Sound Effects

**153 sound effects for Indian myth, from the temple to the battlefield, in one palette: bell bronze and brass, a blown conch and a double reed, teak and rosewood, camphor flame and ghee, drumskins, iron and steel, the stone temple, the festival street, the open battlefield and the palace hall. The temple, the festival, the epic war, a weapon landing, divine weapons, the palace court, menu cues and four places. Nobody speaks: no chanting, no words, no crowd and no music.**

- **The temple:** a temple hand bell rung one, two and three times, the great bell at the door struck, a conch call, camphor lit, an oil lamp's wick lit, an incense stick lit, a coconut broken on the stone, flowers scattered, water poured from a brass pot, rice poured on a brass plate, ghee poured on the fire, the fire offering catching, burning (looped) and dying down, the sanctum doors opened and closed, the temple reed's one held note and the procession's barrel drum.
- **The festival:** a string of firecrackers short, medium and long, a single firecracker, a rocket launched and bursting, a sparkler lit and burning (looped), colour powder thrown, water squirted from a brass pump, a marigold garland thrown, and the great temple chariot starting, rolling (looped) and halting.
- **The epic war:** war conchs blown by one, two and three warriors, a war chariot setting off, racing (looped) and reined in, a chariot wheel over stones, a longbow drawn, an arrow loosed, a volley loosed and a volley landing, a mace swung and two maces clashing, a discus thrown spinning and caught on its return, a war elephant trumpeting and a war elephant charging.
- **A weapon landing:** an arrow, a mace and a spinning discus, each against a bronze shield, a chariot's wooden side and packed earth.
- **Divine weapons:** weapons of fire, water, wind and serpent, each invoked and released, two divine weapons colliding, and a flying chariot rising, flying (looped) and landing.
- **The palace court:** kettle drums announcing the court and a kettle drum struck, carved shutters opened and closed, a dancer's anklet bells stamped one, two and three times and shaken, a royal fly whisk waved, a jewel casket opened and closed, gold coins poured into the treasury and a gold coin dropped, elephant bells passing, a palanquin set down, palm leaf pages turned, a stylus scratching a palm leaf, a bucket drawn up a stepwell and a palace swing creaking.
- **Menu cues:** a plucked string with a buzzing bridge: cursor, confirm, cancel, open and close.
- **Places:** a temple courtyard, a festival night, a battlefield at dusk and a palace garden, each an eight second loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The temple** (36)
- **The festival** (21)
- **The epic war** (30)
- **A weapon landing** (9)
- **Divine weapons** (13)
- **The palace court** (33)
- **Menu cues** (7)
- **Places** (4)

9 of the files are seamless loops (`*_loop`): `fire_offering_burning_loop`, `sparkler_burning_loop`, `temple_chariot_rolling_loop`, `war_chariot_racing_loop`, `flying_chariot_flying_loop`, `temple_courtyard_bed_loop`, `festival_night_bed_loop`, `battlefield_at_dusk_bed_loop`, `palace_garden_bed_loop`.

## A weapon landing: three weapons against three targets

| target | an arrow | a mace | a spinning discus |
| --- | --- | --- | --- |
| a bronze shield | 1004 Hz, 1.60 s | 891 Hz, 1.57 s | 1734 Hz, 1.59 s |
| a chariot's wooden side | 1127 Hz, 0.46 s | 680 Hz, 0.45 s | 2735 Hz, 0.53 s |
| packed earth | 443 Hz, 0.41 s | 360 Hz, 0.54 s | 681 Hz, 0.56 s |

The Hz figures are brightness (the spectral centroid), not pitch. Measured from the shipped files: of the 18 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). So the weapon changes the sound and so does what it hits. The bronze shield rings on longest under every weapon. The steel discus is the brightest on every target. Packed earth swallows every blow and is the darkest under every weapon, with clods falling after it.

## Whole moments, in order

Play these files one after another. Where a moment holds a start file and its loop, bring the loop in at the time **Crossfade them** gives below. The length is all of them end to end, with any loop counted once. Each moment stays in one place.

| moment | files | length |
| --- | --- | --- |
| An evening worship | `great_bell_struck_01`, `oil_lamp_wick_lit_01`, `camphor_flame_lit_01`, `temple_hand_bell_rung_3_times`, `conch_call_01`, `flowers_scattered_01` | 14.3 s |
| A festival night | `sparkler_lit_01`, `firecracker_single_01`, `firecracker_string_long`, `rocket_launched_and_bursts_01`, `colour_powder_thrown_01` | 12.7 s |
| The battle opens | `war_conch_blown_by_3_warriors`, `war_chariot_sets_off`, `war_chariot_racing_loop`, `longbow_drawn_01`, `arrow_volley_loosed_01`, `arrow_volley_lands_01` | 14.1 s |
| A divine weapon duel | `fire_weapon_invoked`, `water_weapon_invoked`, `fire_weapon_released`, `water_weapon_released`, `divine_weapons_collide_01` | 12.0 s |
| The court assembles | `kettle_drums_announce_the_court_01`, `carved_shutters_opened`, `royal_fly_whisk_waved_01`, `anklet_bells_3_stamps` | 10.0 s |
| The treasury opened | `jewel_casket_opened`, `gold_coins_poured_into_the_treasury_01`, `gold_coin_dropped_01`, `jewel_casket_closed` | 4.8 s |

They are built to overlap, too: start each file a little before the one before it has rung out and the moment runs together.

## Four sets that grow in order

- **The temple hand bell rung one, two and three times: one more ring each time, the last ring left to fade.** `temple_hand_bell_rung_1_time` (2.70 s), `temple_hand_bell_rung_2_times` (3.46 s), `temple_hand_bell_rung_3_times` (4.38 s).
- **A string of firecrackers, short, medium and long: more crackers each time, the bangs running faster as the fuse burns down.** `firecracker_string_short` (2.98 s), `firecracker_string_medium` (4.22 s), `firecracker_string_long` (6.54 s).
- **War conchs blown by one, two and three warriors before the battle: each warrior joins after the last, holding the same note.** `war_conch_blown_by_1_warrior` (2.33 s), `war_conch_blown_by_2_warriors` (3.22 s), `war_conch_blown_by_3_warriors` (4.11 s).
- **A dancer's anklet bells stamped one, two and three times on a stone floor: one more stamp each time.** `anklet_bells_1_stamp` (0.71 s), `anklet_bells_2_stamps` (1.14 s), `anklet_bells_3_stamps` (1.80 s).

Use the one that matches your game: how many times a bell is rung, how big a celebration is, how many warriors answer the call, how long a dancer's step runs. Measured from the shipped files: 8 steps from one file to the next; 0 failing. All four grow in length, because every ring, cracker, warrior and stamp adds to the last: each ring of the hand bell is the clapper striking three times, the three firecracker strings hold 6, 16 and 34 crackers, and each warrior joins 0.9 s after the last. Each step in length is at least 12%. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 1.10 dB apart (the widest is the firecracker string set). Turn the small ones down and the big ones up in your own mixer.

## The pitched sounds, in numbers

So you can set your music around them. Each holds a single pitch, never a tune:

| sound | file | pitch |
| --- | --- | --- |
| the war conch, one warrior (two and three warriors blow the same note, a few cents apart) | `war_conch_blown_by_1_warrior` | 247 Hz |
| the temple hand bell (each strike within half a percent of it) | `temple_hand_bell_rung_1_time` | 1480 Hz |
| the menu confirm pluck | `string_ui_confirm` | 330 Hz |
| the menu open pluck | `string_ui_open` | 294 Hz |
| the menu close pluck | `string_ui_close` | 247 Hz |
| the menu cancel pluck | `string_ui_cancel` | 196 Hz |

Other pitched sounds move from take to take, so a random take never repeats one note exactly. The great bell moves most, its three takes on three different strike notes, so pick one take where a bell must sit in your music's key. The great bell's strike note (`great_bell_struck_01` to `_03`, 349 to 439 Hz across its three takes, with a hum an octave below), the conch call (333 to 334 Hz across its two takes), the temple reed (468 to 469 Hz across its two takes), the barrel drum (150 to 152 Hz across its three takes), the kettle drum struck (75 to 76 Hz across its three takes), the kettle drums announcing the court (74 to 83 Hz across its two takes, one pitch inside each take) and the menu cursor (440 to 466 Hz across its three takes). The war elephant's trumpet climbs and falls between about 260 and 560 Hz and holds no note.

## Five systems, every state

- **The fire offering**: catching `fire_offering_catches`, burning, looped `fire_offering_burning_loop`, dying down `fire_offering_dies_down`
- **The temple chariot**: starting to roll `temple_chariot_starts`, rolling, looped `temple_chariot_rolling_loop`, halting `temple_chariot_halts`
- **The war chariot**: setting off `war_chariot_sets_off`, racing, looped `war_chariot_racing_loop`, reined in `war_chariot_reined_in`
- **The flying chariot**: rising `flying_chariot_rises`, flying, looped `flying_chariot_flying_loop`, landing `flying_chariot_lands`
- **The carved shutters**: opened `carved_shutters_opened`, closed `carved_shutters_closed`

**Crossfade them.** A start file runs on after the action is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `fire_offering_catches` | `fire_offering_burning_loop` | 2.1 s |
| `temple_chariot_starts` | `temple_chariot_rolling_loop` | 2.5 s |
| `war_chariot_sets_off` | `war_chariot_racing_loop` | 2.9 s |
| `flying_chariot_rises` | `flying_chariot_flying_loop` | 2.9 s |

Hold the loop for as long as the action runs, then start the stop file and fade the loop out under it. Every stop comes in at the loop's level within its first 0.15 s, so the loop can fade out as soon as the stop begins. The carved shutters have no loop: each of their files plays once, whole.

Inside each system, any two of its states differ by at least 9% in brightness or 18% in length, a start and a stop against their own loop included (13 pairs, system by system). Files of two different systems were not compared, and some of them are close. `war_chariot_reined_in` sits 3.1% from `war_chariot_racing_loop` in brightness and is apart from it in length. We read the loop points back from the finished files.

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `sanctum_doors_opened` | 2.50 s * |
| `sanctum_doors_closed` | 1.35 s |
| `carved_shutters_opened` | 1.05 s |
| `temple_chariot_halts` | 1.50 s |
| `flying_chariot_lands` | 2.50 s * |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

These land a little late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `rocket_launched_and_bursts_` | the burst | 0.91 to 1.10 s |
| `firecracker_single_` | the bang | 0.41 to 0.59 s |
| `discus_caught_on_its_return_` | the catch | 0.23 to 0.28 s |
| `palanquin_set_down_` | the poles meeting the floor | 0.24 to 0.30 s |
| `divine_weapons_collide_` | the collision | 0.57 s |
| `maces_clash_` | the clash | 0.12 s |
| `stepwell_bucket_drawn_up_` | the bucket knocking the rim | 1.66 to 2.00 s |

Any other file in neither table starts with its moment, or has no single one to aim at.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `temple_hand_bell_rung_1_time` to `temple_hand_bell_rung_3_times`: each ring is a swing of the bell with its clapper striking three times; the last ring is left to fade.
- `firecracker_string_short`, `firecracker_string_medium` and `firecracker_string_long`: the fuse fizzing, then 6, 16 and 34 bangs running faster as it burns down, and a low rumble after the last.
- `war_conch_blown_by_1_warrior` to `war_conch_blown_by_3_warriors`: the first conch, then each warrior joining on the same note.
- `anklet_bells_1_stamp` to `anklet_bells_3_stamps`: each stamp is a bare foot on the stone floor and the bells shaking.
- `war_chariot_sets_off`: the whip's crack and seven gallop strides (each three hooves) gathering speed, the wheels on the ground and the axle creaking. `war_chariot_reined_in`: six strides slowing and the wheels skidding.
- `chariot_wheel_over_stones_01` and `_02`: seven knocks of the wheel on stone.
- `war_elephant_charges_01` and `_02`: seven heavy footfalls coming faster and the elephant trumpeting partway in.
- `coconut_broken_on_stone_01` to `_03`: the crack on the stone, three pieces falling and the coconut water running out.
- `rocket_launched_and_bursts_01` and `_02`: the rocket rushing up with its whistle rising, the burst, and its crackle falling away.
- `sanctum_doors_opened`: the iron latch, a long creak, the doors meeting the wall and a small bell answering. `sanctum_doors_closed`: a creak, the doors meeting and the iron bar dropped.
- `kettle_drums_announce_the_court_01` and `_02`: twelve beats rising and quickening, then two heavy beats.
- `jewel_casket_opened`: the latch, the lid's creak and knock, and twelve small jewels shifting.
- `gold_coin_dropped_01` to `_03`: six bounces, each shorter and quieter, then the coin spinning down.
- `elephant_bells_passing_01` and `_02`: nine strokes of the neck bells growing and fading as the elephant passes, over five heavy footfalls.
- `stepwell_bucket_drawn_up_01` and `_02`: the rope creaking up the well, drips falling back, the bucket knocking the rim and its water poured out.
- `stylus_scratches_a_palm_leaf_01` and `_02`: four strokes of the stylus. `palace_swing_creaks_01` and `_02`: two swings.
- `fire_offering_dies_down`: the flame thinning, the crackle slowing to a few last ticks and a low hiss of embers.

The loops repeat, so anything in them comes round again:

- `temple_courtyard_bed_loop`: a light breeze over stone, a lamp's soft crackle and a hand bell rung two times far inside. Nobody speaks.
- `festival_night_bed_loop`: warm night air and seven firecrackers going off far across the town, with a faint crackle.
- `battlefield_at_dusk_bed_loop`: wind over the plain in long gusts and three far off clashes of metal.
- `palace_garden_bed_loop`: water running in a stone channel (26 drops), a breeze, and an elephant's neck bell once, far off.
- `fire_offering_burning_loop`: the flame breathing under a dense crackle and the sizzle of ghee. `sparkler_burning_loop`: a dense bright spitting with a thin hiss.
- `temple_chariot_rolling_loop`: the great wheels' low rumble, two wheel thuds, two creaks of the axle and eight strokes of its swaying bells.
- `war_chariot_racing_loop`: five gallop strides, the wheels rattling over hard ground and eight ticks of the axle.
- `flying_chariot_flying_loop`: a steady low hum near 110 Hz with a bronze shimmer above it, wind streaming past and two slow swells.

## Nobody speaks, and there is no music

There are no voices: no chanting, no prayers, no words, no crowd, no battle cries. That is deliberate, so that you can add your own. The only animal voice is the war elephant's trumpet. The conch and the reed are signals, not music: each holds one note. Each drum is tuned near one pitch (the Pitches section gives every take), the bells ring, and the menu cues are single plucks.

## If you also own our other packs

We compared 72 pairs of files with five of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Thousand Nights (Arabian Nights palace, bazaar and caravan)**, 21 comparisons: a lamp lit, a carved window opened, a carved window closed, a jewelled box opened, a jewelled box closed, a palace signal struck, a blade on a brass shield, riding at the gallop, riders reined in, riders spurred on, water poured from a vessel, a palace court with water, feathers or a fan swept, a great door unbarred, a great door shut, a menu confirm, a menu back, a menu move, a magic fire thrown, a line written and a town at night.
- **Hellas's Heroes pack (chariots, bows, the arena)**, 13 comparisons: a chariot mounted and away, a chariot rolling, a chariot halted, a bow drawn, an arrow away, an arrow volley, a blade on a shield, a club on a shield, a discus thrown, a discus landing, a thrown shaft landing, a battlefield heard far off and coins handled.
- **Hellas's Gods pack (temples, offerings, divine strikes)**, 14 comparisons: temple doors, a sacred fire lit, an offering burnt, an offering poured, a temple hall, a divine strike, a storm called, a wind of the gods, a surge of water raised, a surge of water crashing, a divine ascent, a divine arrival, a radiance held and an altar struck.
- **Jianghu (wuxia and xianxia)**, 11 comparisons: a fire cast, a fire strike, a water cast, a water strike, weapons clashing, a menu confirm, a menu cancel, a menu cursor, a menu opened, a menu closed and coins counted.
- **Duat (an ancient Egypt suite)**, 13 comparisons: a temple court, a temple gong or bell struck, a bow loosed, a bow drawn, a torch or flame lit, coins picked up, small bells shaken, a stone door raised, a menu confirm, a menu cancel, a menu cursor, a fire power charged and a fire power released.

That is 72 comparisons over 50 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have bells, fire and battle sounds that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. All five are inside our Sound Library (https://csaf.itch.io/sound-library), and all of them also have a page on https://csaf.itch.io/ (Hellas's Heroes and Hellas's Gods share one).

## Using it

**Gain.** Every file is levelled toward one loudness target, -20 dB RMS, with its peak held at or under -1.5 dBFS; 152 of the 153 files land within 2 dB of it. No file sits 5 dB or more under the target; the quietest is `mace_hits_bronze_shield`, 2.1 dB under. The inner 80% of the pack sits inside **1.2 dB**.

**Anti repetition.** 43 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. A single digit with no leading zero (`anklet_bells_2_stamps`, `war_conch_blown_by_3_warriors`) is a step in an ordered set, not a take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 12 files (from seven sounds) lose the most there: `kettle_drum_struck` (all three takes), `kettle_drums_announce_the_court` (both takes), `barrel_drum_struck` (all three takes), `temple_chariot_rolling_loop`, `sanctum_doors_closed`, `mace_hits_packed_earth`, `temple_chariot_halts`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** Every one shot except the menu cues carries one of six places, quietly, so the world is heard as one. The temple carries the stone temple's long tail. The festival carries the open street. The war, the weapon landings and the divine weapons carry the open battlefield, with almost no reflection. The palace court carries the palace hall, except the elephant bells, the palanquin and the swing (the garden) and the stepwell bucket (the stepwell's deep echo). The menu cues are dry. Of the loops, two sit in the temple (the fire offering and the courtyard), three in the street (the sparkler, the temple chariot and the festival night), three on the battlefield (the war chariot, the flying chariot and the battlefield at dusk) and one in the garden.

**Engines.** **Godot 4**: import the `wav` folder for the 9 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 9 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so a system loop started as a BGS stops the place bed that was playing: keep the bed as the BGS and play the system loops through a plugin that plays more than one loop, or let one of them take the BGS while no bed runs. The stock Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each material is its own struck body with its own partials: bell bronze rings long and bright, brass rings thinner and shorter, teak and rosewood knock, granite thuds low and dry, iron clangs and steel bites high. The conch and the reed are one held note each, with the breath and the rasp of a blown shell or a double reed. Fire is breath noise, crackle and the flame's flutter; a firecracker is a broadband crack with its low body. Each drum is one membrane tuned near one pitch, and the menu string is one plucked string with a buzzing bridge. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The picture on the cover was painted by an AI image model; the lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. They are inspired by Indian myth and its temples, festivals, wars and courts; they evoke temple practice in general and reproduce no specific rite, chant or recording; they imitate no real site, person, film or game, and no god or epic is named.
- Not in the pack: voices of any kind (no chanting, prayers, words, crowd or battle cries), music (no melody, no rhythm pattern beyond a drum roll), animal voices other than the war elephant, horses heard only as hooves, footsteps other than the dancer's stamps and the elephants' footfalls, and rain, thunder or storms (wind does blow, in three of the four place loops and in the wind weapon).
- The conch and the reed hold one note each. There are two drums (a barrel drum and a kettle drum, each tuned near one pitch; the Pitches section gives every take), and the grid is three weapons against three targets. There are no dry versions: each one shot keeps its place. Every file is mono, the four place loops included.
- The place loops are eight seconds long and mono, and they repeat: the festival night carries seven far firecrackers that come round every eight seconds. For a long stay in one place, play it under an ambience of your own, or let it rest between scenes.
- The measurements in `pack_proof.json` (1397 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Devaloka: Indian Myth Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Devaloka by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
