# Dojo: Martial Arts Training and Tournament Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Dojo: Martial Arts Training and Tournament Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/dojo-martial-arts-training-and-tournament-sound-effects  
**Docs published:** 2026-12-23


---

# Dojo: Martial Arts Training and Tournament Sound Effects

**159 sound effects for the dojo half of a martial arts game, in one palette: rice straw tatami over a sprung wooden floor, white oak and rattan, cotton canvas, a bronze bowl and a tournament hall. Training gear, breaking, the gi, falls and throws on the mat, kata weapons in wood, rank and the tournament scoreboard. Nobody speaks: no shouts, no referee calls, no crowd.**

- **The dojo:** a sliding door that opens and shuts, bare feet walking and running on tatami and on the wooden floor, a pivot, a stamp, a bow with the gi settling, the training drum calling the class and struck.
- **Training gear:** the makiwara struck by a fist, an open palm and a knife hand at three strengths, its post creaking back, the wooden dummy's arms and leg, a kick shield and arm pads at three strengths, a striking board on the wall.
- **Breaking:** pine boards and roof tiles broken one to five at a time, a concrete block, a break that fails and bounces, the pieces landing.
- **The gi:** a sleeve and a trouser leg snapping in light, medium and heavy cotton, a belt tied and pulled tight, a grip on the lapel and on the sleeve.
- **On the mat:** breakfalls front, back, side and rolling, a hip throw landing a light, a medium and a heavy partner, a shoulder throw, a foot sweep, a pin and a tap out.
- **Kata weapons in wood:** a bo staff that starts to spin, spins (looped) and is caught, strikes and blocks; bokken clacks, parries and swings; nunchaku that start to whirl, whirl (looped) and are caught, wrap and clack; tonfa; rattan sticks; and a pair of sai, the one ringing steel in the pack.
- **Drill loops:** the wooden dummy and the rattan sticks, each slow and fast.
- **Rank:** the bronze bowl struck for each belt from white to black, a certificate stamped.
- **The tournament:** a referee's flag, one, two and three points on the scoreboard, a penalty, the match start, the time warning and the match end, scoreboard cards flipping, a bracket advancing, a medal placed and a step up onto the podium.
- **Places:** an empty dojo at dawn, a dojo at practice and a tournament hall, each an eight second loop.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The dojo** (21)
- **Training gear** (24)
- **Breaking** (15)
- **The gi** (14)
- **On the mat** (19)
- **Kata weapons** (31)
- **Drill loops** (4)
- **Rank** (10)
- **The tournament** (18)
- **Places** (3)

9 of the files are seamless loops (`*_loop`): `bo_staff_spin_loop`, `nunchaku_whirl_loop`, `wooden_dummy_drill_slow_loop`, `wooden_dummy_drill_fast_loop`, `rattan_drill_slow_loop`, `rattan_drill_fast_loop`, `dojo_empty_at_dawn_bed_loop`, `dojo_at_practice_bed_loop`, `tournament_hall_bed_loop`.

## The makiwara: three strikes at three strengths

| strength | a fist | an open palm | a knife hand |
| --- | --- | --- | --- |
| light | 754 Hz, 0.32 s | 965 Hz, 0.35 s | 2150 Hz, 0.32 s |
| medium | 671 Hz, 0.46 s | 1163 Hz, 0.47 s | 1864 Hz, 0.46 s |
| full power | 742 Hz, 0.67 s | 1023 Hz, 0.67 s | 1572 Hz, 0.68 s |

The Hz figures are brightness (the spectral centroid), not pitch. Measured from the shipped files: of the 18 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). So the strike changes the sound, and so does how hard it lands: a fist is the dullest contact and a knife hand the sharpest, and the harder the strike, the longer the post rings after it.

## Whole moments, in order

Play these files one after another. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| Three boards broken | `bow_gi_settles_01`, `stamp_on_wood_01`, `gi_sleeve_snap_medium`, `pine_boards_break_3` | 2.6 s |
| A kata with the bo | `bo_staff_spin_starts`, `bo_staff_spin_loop`, `bo_staff_strike_01`, `bo_staff_block_01`, `bo_staff_caught` | 5.1 s |
| A grip, a throw and the breakfall | `grip_lapel_tug_01`, `grip_sleeve_tug_01`, `hip_throw_lands_medium`, `pin_settles_01`, `tap_out_01` | 3.4 s |
| A promotion to black belt | `bow_gi_settles_02`, `belt_tied_01`, `belt_pulled_tight_01`, `belt_promotion_black`, `certificate_stamped_01` | 8.2 s |
| A point scored at the tournament | `match_starts_signal`, `referee_flag_snaps_01`, `point_awarded_1`, `scoreboard_card_flips_01` | 2.8 s |

They are built to overlap, too: start the next file a little before the last one has rung out and the moment runs together.

## Nine sets that climb or fall in order

- **One to five pine boards broken in one strike: a longer break with every board.** `pine_boards_break_1` (0.56 s), `pine_boards_break_2` (0.67 s), `pine_boards_break_3` (0.84 s), `pine_boards_break_4` (1.10 s), `pine_boards_break_5` (1.33 s).
- **One to five roof tiles broken in one strike: a longer collapse with every tile.** `roof_tiles_break_1` (0.60 s), `roof_tiles_break_2` (0.75 s), `roof_tiles_break_3` (0.95 s), `roof_tiles_break_4` (1.21 s), `roof_tiles_break_5` (1.55 s).
- **A kick shield taking a light, a medium and a full power kick: a sharper slap each time.** `kick_shield_light` (681 Hz), `kick_shield_medium` (1024 Hz), `kick_shield_full` (1475 Hz).
- **Curved arm pads taking a light, a medium and a full power kick: a sharper pop each time.** `arm_pads_light` (774 Hz), `arm_pads_medium` (1057 Hz), `arm_pads_full` (1575 Hz).
- **The sleeve snapping on a punch in light, medium and heavy cotton: a deeper snap each time.** `gi_sleeve_snap_light` (3777 Hz), `gi_sleeve_snap_medium` (2928 Hz), `gi_sleeve_snap_heavy` (2160 Hz).
- **The trouser leg snapping on a kick in light, medium and heavy cotton: a deeper snap each time.** `gi_trouser_snap_light` (3225 Hz), `gi_trouser_snap_medium` (2527 Hz), `gi_trouser_snap_heavy` (1905 Hz).
- **A hip throw landing a light, a medium and a heavy partner on the tatami: a longer landing each time.** `hip_throw_lands_light` (0.68 s), `hip_throw_lands_medium` (0.95 s), `hip_throw_lands_heavy` (1.35 s).
- **The bronze bowl struck for a new belt, from white to black: each rank a lower bowl than the last.** `belt_promotion_white` (3078 Hz), `belt_promotion_yellow` (2526 Hz), `belt_promotion_orange` (2005 Hz), `belt_promotion_green` (1633 Hz), `belt_promotion_blue` (1318 Hz), `belt_promotion_purple` (1042 Hz), `belt_promotion_brown` (957 Hz), `belt_promotion_black` (730 Hz).
- **One, two and three points on the scoreboard: one more signal each time.** `point_awarded_1` (0.25 s), `point_awarded_2` (0.45 s), `point_awarded_3` (0.65 s).

Use the one that matches your game: the number of boards a character breaks, how hard a kick lands on the shield, the weight of the partner thrown, the belt earned. Measured from the shipped files: 27 steps from one file to the next; 0 failing. The breaks, the hip throw and the points grow in length, because every board or tile adds a crack and more pieces, a heavier partner lands longer, and each point is one more signal. The kick shield and the arm pads climb in brightness, because a harder kick slaps sharper. The gi and the bowl fall in brightness, because heavier cotton snaps lower and every rank's bowl is lower than the last. Each step in brightness is at least 8% and each step in length at least 12%. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 1.4 dB apart (the widest is the roof tiles set). Turn the light kick down and the full power kick up in your own mixer.

## The pitched sounds, in numbers

So you can set your music around them:

| belt | bowl strike tone |
| --- | --- |
| `belt_promotion_white` | 1980 Hz |
| `belt_promotion_yellow` | 1620 Hz |
| `belt_promotion_orange` | 1330 Hz |
| `belt_promotion_green` | 1090 Hz |
| `belt_promotion_blue` | 890 Hz |
| `belt_promotion_purple` | 730 Hz |
| `belt_promotion_brown` | 600 Hz |
| `belt_promotion_black` | 490 Hz |

Each bowl is at most 0.82 times the pitch of the one before it. The training drum's body sounds on 92 Hz. The scoreboard signals are single electronic tones, never a tune: a point on 1480 Hz (one, two or three of them), the penalty on 220 Hz, the match start on 740 Hz, the time warning three times on 980 Hz and the match end on 494 Hz. The medal is struck from the same bronze as the bowls: `medal_placed_01` rings on 1980 Hz, the white belt's tone, so a promotion followed by a medal repeats it, and `medal_placed_02` on 2218 Hz. The sai ring on 1240 Hz (`sai_rings_01`) and 1389 Hz (`sai_rings_02`), each with a partial 1.3 times higher.

## Three systems, every state

- **The bo staff**: starting to spin `bo_staff_spin_starts`, spinning, looped `bo_staff_spin_loop`, caught `bo_staff_caught`
- **The nunchaku**: starting to whirl `nunchaku_whirl_starts`, whirling, looped `nunchaku_whirl_loop`, caught `nunchaku_caught`
- **The dojo door**: sliding open `dojo_door_slides_open`, sliding shut `dojo_door_slides_shut`

**Crossfade them.** A start file rings on after the weapon is up to speed, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `bo_staff_spin_starts` | `bo_staff_spin_loop` | 1.1 s |
| `nunchaku_whirl_starts` | `nunchaku_whirl_loop` | 0.8 s |

Hold the loop for as long as the spin lasts, then start the catch and fade the loop out under it. Every catch comes in at the loop's level within its first 0.15 s, so the loop can fade out as soon as the catch begins. The dojo door has no loop: each of its files plays once, whole.

A start, a catch and the door's two files play once, at the length they ship, so between them length counts: any two differ by at least 9% in brightness or 18% in length. A loop runs as long as your game needs, so against its loop each start and catch is judged by brightness alone, and three of them sit closer than 9%: `bo_staff_caught` is 3.3% from `bo_staff_spin_loop`, `nunchaku_whirl_starts` is 6.2% from `nunchaku_whirl_loop` and `nunchaku_caught` is 8.3% from `nunchaku_whirl_loop`. That is by design: a start runs up into its loop and a catch begins inside it, so the crossfade does not jump. We read the loop points back from the finished files.

## When the moment lands

These files move before they land, so start them early. The time is from the start of the file to the moment, measured from the shipped files.

| file | lands at |
| --- | --- |
| `dojo_door_slides_open` | 1.23 s * |
| `dojo_door_slides_shut` | 0.77 s * |
| `bo_staff_caught` | 0.12 s |
| `nunchaku_caught` | 0.10 s |
| `hip_throw_lands_light` | 0.28 s |
| `hip_throw_lands_medium` | 0.34 s |
| `hip_throw_lands_heavy` | 0.40 s |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

These land a little late too, every take:

| file | the moment | after |
| --- | --- | --- |
| `bo_staff_strike_` | the staff landing | 0.23 to 0.27 s |
| `tonfa_strike_` | the tonfa landing | 0.14 to 0.16 s |
| `shoulder_throw_lands_` | the landing | 0.34 to 0.41 s |
| `foot_sweep_` | the foot meeting the ankle | 0.08 to 0.09 s |
| `breakfall_rolling_` | the slap at the end of the roll | 0.33 to 0.42 s |
| `belt_tied_` | the knot pulled tight | 0.77 to 0.93 s |
| `scoreboard_card_flips_` | the card landing | 0.07 to 0.08 s |
| `medal_placed_` | the medal touching | 0.24 to 0.29 s |
| `nunchaku_wraps_` | the sticks meeting the body | 0.21 to 0.26 s |

A file in neither table starts with its moment, or has no single one to aim at.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `pine_boards_break_1` to `_5` and `roof_tiles_break_1` to `_5`: the strike, a crack for every board or tile, then the pieces landing on the floor. `concrete_block_breaks` ends on its rubble settling.
- `hip_throw_lands_light`, `_medium` and `_heavy`: the partner going over, the landing on the tatami, the arm slapping the mat as they fall the way they are taught, and the gi settling.
- `makiwara_fist_light` and the other eight: the contact on the rope pad, then the post ringing and creaking back.
- `training_drum_call`: eight strikes of one drum, closing together, to call a class. It is a signal on one pitch, not a rhythm to dance to.
- `tap_out_01` and `_02`: three taps of a palm on the mat.

The loops repeat, so anything in them comes round again:

- `dojo_empty_at_dawn_bed_loop`: still air in an empty hall, three breezes moving the paper screens and four ticks of the floor.
- `dojo_at_practice_bed_loop`: eighteen bare footsteps on the tatami, six rustles of a gi and two breakfalls across the hall.
- `tournament_hall_bed_loop`: the air of a big hall, nine falls on mats far off, two creaks of a bench and five steps on the wooden floor.
- `bo_staff_spin_loop`: sixteen passes of the staff's ends. `nunchaku_whirl_loop`: 24 passes of the sticks and 24 ticks of the chain.
- `wooden_dummy_drill_slow_loop` and `_fast_loop`: eight and 20 forearm clacks on the dummy's arms, with two shins on its leg. `rattan_drill_slow_loop` and `_fast_loop`: twelve and 28 clacks of a high and a low stick, with four steps.

## Nobody speaks, and there is no music

There are no voices: no shouts on a strike, no counting, no referee calls, no crowd. That is deliberate, so that you can add your own. The scoreboard signals and the drum call are single pitch signals, not music.

## If you also own our other packs

We compared 49 pairs of files with five of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Ringside (boxing and cage fighting)**, 10 comparisons: a foot planted on the mat, a pivot on the mat, a tap out, a fighter slammed to the mat, a fighter falls flat, a pad struck, a training target punched, a door opened, a training room at work and an empty hall before the bouts.
- **Haymaker (fighting game)**, 11 comparisons: a round begins, time is up, a throw slams down, a grab, a foot lands, a step, a kick swung, a punch swung, a menu confirmed, a training room and a dojo.
- **Sengoku (shinobi and samurai)**, 9 comparisons: a sliding door, a step on tatami, a throw, a drum struck, bronze struck for a ceremony, a polearm clash, a blade parried, a blade swung and a menu moved.
- **Jianghu (wuxia and xianxia)**, 8 comparisons: a seal stamped, a wooden strike, a guard block, a sleeve in motion, a leap lands, a heavy body hit, a duel begins and a menu confirmed.
- **Brawl Street (beat 'em up)**, 11 comparisons: a chain whirled, a chain swung, thrown over the shoulder, a grab, a footstep, a landing, wood smashed, wood struck and holding, a wooden club lands, a tally tick and a punch lands.

That is 49 comparisons over 37 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have wood, cloth and floors that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. All five are inside our Sound Library (https://csaf.itch.io/sound-library), and all of them also have a page on https://csaf.itch.io/.

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. No file sits 5 dB or more under the target; the quietest is `scoreboard_card_flips_02`, 4.7 dB under. The inner 80% of the pack sits inside **2.13 dB**.

**Anti repetition.** 43 declared variation sets (files ending `_01`, `_02`, and so on): play a random take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 22 files (from thirteen sounds) lose the most there: `training_drum_strike` (both takes), `training_drum_call`, `stamp_on_wood` (both takes), `breakfall_side` (both takes), `breakfall_back` (both takes), `barefoot_walk_wood` (takes 02 and 03 of three), `barefoot_run_tatami` (both takes), `barefoot_walk_tatami` (all three takes), `barefoot_run_wood` (take 02 of two), `shoulder_throw_lands` (take 01 of two), `breakfall_front` (take 01 of two), `podium_step_up` (both takes), `makiwara_knife_hand_medium`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Rooms.** Most files carry the same wooden hall, quietly, so the dojo is heard as one place. The falls and throws carry the same hall over the mats, a little deader: `breakfall_front`, `breakfall_back`, `breakfall_side`, `breakfall_rolling`, `hip_throw_lands_light`, `hip_throw_lands_medium`, `hip_throw_lands_heavy`, `shoulder_throw_lands`, `foot_sweep`, `pin_settles` and `tap_out`. The flag, the scoreboard cards, the medal and the podium carry the tournament hall: `referee_flag_snaps`, `scoreboard_card_flips`, `medal_placed` and `podium_step_up`. The scoreboard signals and the bracket tick carry no room: `point_awarded_1`, `point_awarded_2`, `point_awarded_3`, `penalty_signal`, `match_starts_signal`, `match_time_warning`, `match_ends_signal` and `bracket_advance_tick`.

**Engines.** **Godot 4**: import the `wav` folder for the 9 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 9 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so a spin or drill loop started as a BGS stops the place bed that was playing: keep the bed as the BGS and play the spin and drill loops through a plugin that plays more than one loop, or let one of them take the BGS while no bed runs. The stock Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. RPG Maker MV plays `.m4a` instead of `.ogg` on phones and tablets, and this pack ships no `.m4a`, so convert the files for a mobile MV build. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each set has its own material. The tatami is a soft straw body over a sprung floor that rings low under it. The oak and the rattan are struck bodies with their own partials, so a staff clacks and a cane knocks. The gi is cotton noise whose band falls as the cloth gets heavier. A break is a crack for every board, then pieces of the same pine. The rank bowl is one bronze body at eight sizes. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The picture on the cover was painted by an AI image model; the lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. No school, master, person, film or game is imitated or named; the store tags name the arts the sounds suit.
- Not in the pack: voices of any kind, crowds, music, gloved punches, punches and kicks landing on an opponent, swords of steel and thrown blades.
- Also not here: a heavy bag, a punching bag or a speed bag; a foam or vinyl competition mat (every fall and throw lands on tatami over a sprung wooden floor); shoes (every walking and running file is bare feet, so no referee or official walks in shoes); a gong or a bell for the rounds (the match signals are electronic tones). Every file is mono, the three place loops included. Ringside, our boxing and cage pack, has gloves on bodies; Haymaker, our fighting game pack, has hits on bodies and combo counters; Sengoku has steel blades.
- The strikes land on training gear: the makiwara, the dummy, the shield, the pads and the wall board. There is one bo, one pair of nunchaku and one pair of sai.
- The place loops are eight seconds long. If a player stands in one place for minutes, layer one of the drill loops over it now and then.
- The measurements in `pack_proof.json` (1451 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Dojo: Martial Arts Training and Tournament Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Dojo by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
