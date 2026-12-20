# Keystone: Golem and Living Statue Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Keystone: Golem and Living Statue Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/keystone-golem-and-living-statue-sound-effects  
**Docs published:** 2026-12-20


---

# Keystone: Golem and Living Statue Sound Effects

**266 sound effects for a golem, in four materials: stone, clay, crystal and iron. Each one wakes, builds itself out of blocks, walks at three weights, fights, gets chipped, cracked and broken, comes apart and puts itself back together. Plus a living statue, a guardian door, a rune seal, boss cues and menu sounds.**

- **Waking and rising:** dust running off, the core lighting, then stirring, getting to one knee and standing up.
- **Assembly:** a block joining, a limb going on, the whole body coming together, a block pulled free, a limb coming off.
- **Moving:** steps at three weights, a turn on the spot, a kneel.
- **Attacking:** a wind up, a fist to the ground, an arm sweep, a boulder thrown, a boulder landing, a shockwave.
- **Being hit:** chipped, cracked, a chunk knocked off, the core exposed.
- **The core:** idle, strained and critical (all looped), an overload, and going out.
- **Falling and rebuilding:** a stagger, a short and a long collapse, dust settling, and the rebuild as a start, a loop and a finish.
- **The living statue:** its head turning, moving while nobody looks, freezing when seen, opening and closing its hand, drawing a stone sword, stepping off its plinth and back on, the plinth locking and unlocking.
- **The guardian arena:** a stone door that breaks loose, grinds (looped), then stops open or shuts, a rune seal that lights, holds (looped) and breaks, pillars, rubble, grit from the ceiling, a floor slab dropping away.
- **Boss cues and menus:** the golem wakes, the second phase, the golem defeated, a weak point found, and four menu sounds.
- **Places:** a temple of statues, a core chamber and a quarry at night, each an eight second loop.

The first seven of those groups exist once for each golem, with the same 56 file names behind `stone_`, `clay_`, `crystal_` and `iron_`. Write your code once and change the first word.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Waking and rising** (24)
- **Assembly** (32)
- **Moving** (48)
- **Attacking** (40)
- **Being hit** (32)
- **The core** (20)
- **Falling and rebuilding** (28)
- **The living statue** (14)
- **The guardian arena** (16)
- **Boss cues and menus** (9)
- **Places** (3)

21 of the files are seamless loops (`*_loop`): `stone_core_idle_loop`, `stone_core_strained_loop`, `stone_core_critical_loop`, `stone_rebuild_loop`, `clay_core_idle_loop`, `clay_core_strained_loop`, `clay_core_critical_loop`, `clay_rebuild_loop`, `crystal_core_idle_loop`, `crystal_core_strained_loop`, `crystal_core_critical_loop`, `crystal_rebuild_loop`, `iron_core_idle_loop`, `iron_core_strained_loop`, `iron_core_critical_loop`, `iron_rebuild_loop`, `guardian_door_grinding_loop`, `rune_seal_holding_loop`, `temple_of_statues_bed_loop`, `core_chamber_bed_loop`, `quarry_at_night_bed_loop`.

## Four golems, not one golem played at four speeds

| what happens | the stone golem | the clay golem | the crystal golem | the iron golem |
| --- | --- | --- | --- | --- |
| a block joins | 1459 Hz, 0.74 s | 1304 Hz, 0.80 s | 2714 Hz, 0.77 s | 1956 Hz, 0.79 s |
| a heavy step | 329 Hz, 0.75 s | 259 Hz, 0.81 s | 1046 Hz, 0.78 s | 685 Hz, 0.78 s |
| a fist to the ground | 1422 Hz, 0.97 s | 739 Hz, 1.07 s | 2555 Hz, 0.97 s | 2131 Hz, 1.14 s |
| chipped | 2052 Hz, 0.63 s | 1511 Hz, 0.64 s | 4562 Hz, 0.63 s | 3293 Hz, 0.61 s |
| cracked | 2726 Hz, 0.90 s | 1515 Hz, 0.92 s | 4585 Hz, 0.81 s | 3275 Hz, 0.88 s |
| a chunk knocked off | 1488 Hz, 1.34 s | 1158 Hz, 1.39 s | 3208 Hz, 1.39 s | 2356 Hz, 1.45 s |
| a boulder lands | 1649 Hz, 1.60 s | 954 Hz, 1.34 s | 2867 Hz, 1.33 s | 2219 Hz, 1.90 s |
| the long collapse | 1866 Hz, 4.07 s | 1053 Hz, 4.60 s | 3445 Hz, 3.23 s | 2370 Hz, 3.82 s |

The Hz figures are brightness (the spectral centroid), not pitch, and every figure is the mean of that sound's takes. Measured from the shipped files: of the 160 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both).

We also checked that no golem is another one sped up or slowed down. Each of the 56 files of one golem was set against the same file of each of the others, 336 pairs, and searched for a single speed between 0.4 and 2.5 times that would turn the first into the second. None of them has one. To know the search works, we made copies at other speeds, one for each of the 360 pairs we searched (these and the rebuild pairs further down), and looked for those: it found 359 of 360 at 0.95 times the speed and 360 of 360 at 1.1 times the speed. The figures are in `bodies_proof.json`.

## Whole moments, in order

Play these files one after another. The length is all of them end to end, with any loop counted once.

| moment | files | length |
| --- | --- | --- |
| The stone golem wakes | `stone_dust_runs_off_01`, `stone_core_lights`, `stone_rises_stirs`, `stone_rises_to_one_knee`, `stone_rises_to_full_height` | 10.2 s |
| The stone golem comes together | `stone_block_joins_01`, `stone_block_joins_02`, `stone_limb_assembles`, `stone_body_assembles` | 7.3 s |
| The stone golem falls | `stone_core_exposed`, `stone_staggers`, `stone_core_goes_out`, `stone_crumbles_long`, `stone_dust_settles` | 14.4 s |
| The stone golem puts itself back | `stone_rebuild_starts`, `stone_rebuild_loop`, `stone_rebuild_finishes`, `stone_core_idle_loop` | 13.3 s |
| The clay golem wakes | `clay_dust_runs_off_01`, `clay_core_lights`, `clay_rises_stirs`, `clay_rises_to_one_knee`, `clay_rises_to_full_height` | 11.5 s |
| The clay golem comes together | `clay_block_joins_01`, `clay_block_joins_02`, `clay_limb_assembles`, `clay_body_assembles` | 8.3 s |
| The clay golem falls | `clay_core_exposed`, `clay_staggers`, `clay_core_goes_out`, `clay_crumbles_long`, `clay_dust_settles` | 14.3 s |
| The clay golem puts itself back | `clay_rebuild_starts`, `clay_rebuild_loop`, `clay_rebuild_finishes`, `clay_core_idle_loop` | 13.6 s |
| The crystal golem wakes | `crystal_dust_runs_off_01`, `crystal_core_lights`, `crystal_rises_stirs`, `crystal_rises_to_one_knee`, `crystal_rises_to_full_height` | 8.7 s |
| The crystal golem comes together | `crystal_block_joins_01`, `crystal_block_joins_02`, `crystal_limb_assembles`, `crystal_body_assembles` | 6.8 s |
| The crystal golem falls | `crystal_core_exposed`, `crystal_staggers`, `crystal_core_goes_out`, `crystal_crumbles_long`, `crystal_dust_settles` | 10.5 s |
| The crystal golem puts itself back | `crystal_rebuild_starts`, `crystal_rebuild_loop`, `crystal_rebuild_finishes`, `crystal_core_idle_loop` | 12.8 s |
| The iron golem wakes | `iron_dust_runs_off_01`, `iron_core_lights`, `iron_rises_stirs`, `iron_rises_to_one_knee`, `iron_rises_to_full_height` | 10.2 s |
| The iron golem comes together | `iron_block_joins_01`, `iron_block_joins_02`, `iron_limb_assembles`, `iron_body_assembles` | 7.5 s |
| The iron golem falls | `iron_core_exposed`, `iron_staggers`, `iron_core_goes_out`, `iron_crumbles_long`, `iron_dust_settles` | 13.6 s |
| The iron golem puts itself back | `iron_rebuild_starts`, `iron_rebuild_loop`, `iron_rebuild_finishes`, `iron_core_idle_loop` | 13.2 s |

They are built to overlap, too: start the next file a little before the last one has rung out and the move runs together.

## Sixteen sets that climb or fall in order

- **The stone golem stepping at three weights: each one lower than the last.** `stone_step_light_01` to `stone_step_light_03` (589 Hz), `stone_step_heavy_01` to `stone_step_heavy_03` (329 Hz), `stone_step_colossal_01` to `stone_step_colossal_03` (222 Hz).
- **The core of the stone golem idle, strained and critical: higher and quicker each time.** `stone_core_idle_loop` (353 Hz), `stone_core_strained_loop` (541 Hz), `stone_core_critical_loop` (1080 Hz).
- **The stone golem stirring, getting to one knee and standing: a longer move each time.** `stone_rises_stirs` (1.07 s), `stone_rises_to_one_knee` (1.76 s), `stone_rises_to_full_height` (3.35 s).
- **The stone golem chipped, cracked, broken and brought down: more of it falls each time.** `stone_chipped_01` to `stone_chipped_03` (0.63 s), `stone_cracked_01` to `stone_cracked_02` (0.90 s), `stone_chunk_knocked_off_01` to `stone_chunk_knocked_off_02` (1.34 s), `stone_crumbles_short` (1.82 s), `stone_crumbles_long` (4.07 s).
- **The clay golem stepping at three weights: each one lower than the last.** `clay_step_light_01` to `clay_step_light_03` (492 Hz), `clay_step_heavy_01` to `clay_step_heavy_03` (259 Hz), `clay_step_colossal_01` to `clay_step_colossal_03` (160 Hz).
- **The core of the clay golem idle, strained and critical: higher and quicker each time.** `clay_core_idle_loop` (473 Hz), `clay_core_strained_loop` (808 Hz), `clay_core_critical_loop` (1464 Hz).
- **The clay golem stirring, getting to one knee and standing: a longer move each time.** `clay_rises_stirs` (1.17 s), `clay_rises_to_one_knee` (2.02 s), `clay_rises_to_full_height` (3.73 s).
- **The clay golem chipped, cracked, broken and brought down: more of it falls each time.** `clay_chipped_01` to `clay_chipped_03` (0.64 s), `clay_cracked_01` to `clay_cracked_02` (0.92 s), `clay_chunk_knocked_off_01` to `clay_chunk_knocked_off_02` (1.39 s), `clay_crumbles_short` (2.12 s), `clay_crumbles_long` (4.60 s).
- **The crystal golem stepping at three weights: each one lower than the last.** `crystal_step_light_01` to `crystal_step_light_03` (2049 Hz), `crystal_step_heavy_01` to `crystal_step_heavy_03` (1046 Hz), `crystal_step_colossal_01` to `crystal_step_colossal_03` (620 Hz).
- **The core of the crystal golem idle, strained and critical: higher and quicker each time.** `crystal_core_idle_loop` (1647 Hz), `crystal_core_strained_loop` (3414 Hz), `crystal_core_critical_loop` (5256 Hz).
- **The crystal golem stirring, getting to one knee and standing: a longer move each time.** `crystal_rises_stirs` (1.04 s), `crystal_rises_to_one_knee` (1.76 s), `crystal_rises_to_full_height` (2.72 s).
- **The crystal golem chipped, cracked, broken and brought down: more of it falls each time.** `crystal_chipped_01` to `crystal_chipped_03` (0.63 s), `crystal_cracked_01` to `crystal_cracked_02` (0.81 s), `crystal_chunk_knocked_off_01` to `crystal_chunk_knocked_off_02` (1.39 s), `crystal_crumbles_short` (1.64 s), `crystal_crumbles_long` (3.23 s).
- **The iron golem stepping at three weights: each one lower than the last.** `iron_step_light_01` to `iron_step_light_03` (1247 Hz), `iron_step_heavy_01` to `iron_step_heavy_03` (685 Hz), `iron_step_colossal_01` to `iron_step_colossal_03` (380 Hz).
- **The core of the iron golem idle, strained and critical: higher and quicker each time.** `iron_core_idle_loop` (445 Hz), `iron_core_strained_loop` (875 Hz), `iron_core_critical_loop` (1767 Hz).
- **The iron golem stirring, getting to one knee and standing: a longer move each time.** `iron_rises_stirs` (1.15 s), `iron_rises_to_one_knee` (1.92 s), `iron_rises_to_full_height` (3.45 s).
- **The iron golem chipped, cracked, broken and brought down: more of it falls each time.** `iron_chipped_01` to `iron_chipped_03` (0.61 s), `iron_cracked_01` to `iron_cracked_02` (0.88 s), `iron_chunk_knocked_off_01` to `iron_chunk_knocked_off_02` (1.45 s), `iron_crumbles_short` (1.81 s), `iron_crumbles_long` (3.82 s).

Use the one that matches your game: the step for the size of your golem, the core loop for how hurt it is, the chip, crack, chunk and collapse for how big the hit was. Measured from the shipped files: 40 steps from one file to the next; 0 failing. The steps fall in brightness, because a heavier golem sounds lower. The cores climb in brightness. The rises and the damage grow in length. Each step in brightness is at least 8% and each step in length at least 12%. Every file is levelled toward one loudness, so a set says little by its level: from the first file to the last the widest change is 4.0 dB. Turn the light step down and the colossal one up in your own mixer.

## The cores, in numbers

| core | idle | strained | critical |
| --- | --- | --- | --- |
| Stone | 55 Hz, 0.5 | 66 Hz, 1 | 82.5 Hz, 2 |
| Clay | 44 Hz, 0.75 | 55 Hz, 1.5 | 66 Hz, 2.5 |
| Crystal | 396 Hz, 1 | 528 Hz, 2 | 704 Hz, 4 |
| Iron | 60 Hz, 1.5 | 75 Hz, 3 | 90 Hz, 5 |

The first figure is the note the core hums on, the second is how many times it pulses each second, so your glow can pulse with it. The crystal core is two tones a little apart, so it also shimmers.

The other pitched sounds, so you can set your music around them: the rune seal hums on 330 Hz. The cues are struck blocks: `golem_wakes_cue` goes from 110 to 82.5 Hz, `second_phase_cue` strikes 82.5, 110, 146.5 Hz, `golem_defeated_cue` goes from 82.5 to 55 Hz, and `weak_point_found_cue` strikes 622 Hz twice. `menu_confirm` is 294 then 392 Hz.

## 10 systems, every state

- **The core of the stone golem**: lighting `stone_core_lights`, idling, looped `stone_core_idle_loop`, going out `stone_core_goes_out`, overloading `stone_core_overloads`
- **The core of the clay golem**: lighting `clay_core_lights`, idling, looped `clay_core_idle_loop`, going out `clay_core_goes_out`, overloading `clay_core_overloads`
- **The core of the crystal golem**: lighting `crystal_core_lights`, idling, looped `crystal_core_idle_loop`, going out `crystal_core_goes_out`, overloading `crystal_core_overloads`
- **The core of the iron golem**: lighting `iron_core_lights`, idling, looped `iron_core_idle_loop`, going out `iron_core_goes_out`, overloading `iron_core_overloads`
- **The rebuild of the stone golem**: the first pieces stirring `stone_rebuild_starts`, pieces coming home, looped `stone_rebuild_loop`, the last piece seating `stone_rebuild_finishes`
- **The rebuild of the clay golem**: the first pieces stirring `clay_rebuild_starts`, pieces coming home, looped `clay_rebuild_loop`, the last piece seating `clay_rebuild_finishes`
- **The rebuild of the crystal golem**: the first pieces stirring `crystal_rebuild_starts`, pieces coming home, looped `crystal_rebuild_loop`, the last piece seating `crystal_rebuild_finishes`
- **The rebuild of the iron golem**: the first pieces stirring `iron_rebuild_starts`, pieces coming home, looped `iron_rebuild_loop`, the last piece seating `iron_rebuild_finishes`
- **The guardian door**: breaking loose `guardian_door_starts`, grinding, looped `guardian_door_grinding_loop`, stopping open `guardian_door_stops_open`, shutting `guardian_door_shuts`
- **The rune seal**: lighting `rune_seal_lights`, holding, looped `rune_seal_holding_loop`, breaking `rune_seal_breaks`

**Crossfade them.** A start file rings on in its hall after the thing itself has settled, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `stone_core_lights` | `stone_core_idle_loop` | 1.7 s |
| `clay_core_lights` | `clay_core_idle_loop` | 2.2 s |
| `crystal_core_lights` | `crystal_core_idle_loop` | 1.2 s |
| `iron_core_lights` | `iron_core_idle_loop` | 1.5 s |
| `stone_rebuild_starts` | `stone_rebuild_loop` | 1.2 s |
| `clay_rebuild_starts` | `clay_rebuild_loop` | 1.4 s |
| `crystal_rebuild_starts` | `crystal_rebuild_loop` | 0.9 s |
| `iron_rebuild_starts` | `iron_rebuild_loop` | 1.2 s |
| `guardian_door_starts` | `guardian_door_grinding_loop` | 1.3 s |
| `rune_seal_lights` | `rune_seal_holding_loop` | 1.3 s |

Hold the loop for as long as the state lasts, then start the ending and fade the loop out under it. One ending builds up slowly, so keep the loop at full level for longer there: `crystal_core_critical_loop` for 0.3 s into `crystal_core_overloads`.

**Which loop leads into which ending.** `_core_goes_out` starts from the idle core and `_core_overloads` from the critical one, so step a core back down to its idle loop before it goes out. When a rebuild finishes, its core is back at idle and already lit, so do not play `_core_lights` again. Bring the idle loop in under the finish: `stone_core_idle_loop` 1.2 s into `stone_rebuild_finishes`, `clay_core_idle_loop` 1.5 s into `clay_rebuild_finishes`, `crystal_core_idle_loop` 1.1 s into `crystal_rebuild_finishes` and `iron_core_idle_loop` 1.3 s into `iron_rebuild_finishes`.

The rebuild loop already has the strained core humming under its pieces, so do not play a core loop over it. The stone one has seven pieces coming home, the clay one has six pieces coming home, the crystal one has twelve pieces coming home and the iron one has ten pieces coming home in its five seconds. The hum pulses with the pieces, not at the strained rate in the table above: 1.4 times a second for stone, 1.2 times a second for clay, 2.4 times a second for crystal and 2.0 times a second for iron.

The rebuild is its own sound, not the collapse played backwards. We reversed both collapses of each golem and searched every rebuild file against them the same way, at any speed from 0.4 to 2.5 times: 24 pairs, none of them a match. The figures are in `rebuild_proof.json`.

Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship). We read the loop points back from the finished files. These files are close to their own loop in brightness and differ from it by length: `crystal_rebuild_starts` and `guardian_door_shuts`.

## When the hit lands

These files move before they land, so start them early. The time is from the start of the file to the hit, measured from the shipped files.

| file | the hit |
| --- | --- |
| `stone_rises_to_one_knee` | 1.25 s * |
| `clay_rises_to_one_knee` | 1.44 s |
| `crystal_rises_to_one_knee` | 1.00 s |
| `iron_rises_to_one_knee` | 1.19 s * |
| `stone_rises_to_full_height` | 2.36 s |
| `clay_rises_to_full_height` | 2.74 s |
| `crystal_rises_to_full_height` | 1.90 s * |
| `iron_rises_to_full_height` | 2.25 s |
| `stone_body_assembles` | 3.03 s * |
| `clay_body_assembles` | 3.50 s |
| `crystal_body_assembles` | 2.45 s * |
| `iron_body_assembles` | 2.89 s * |
| `stone_kneels` | 0.82 s |
| `clay_kneels` | 0.95 s |
| `crystal_kneels` | 0.66 s |
| `iron_kneels` | 0.78 s |
| `stone_limb_comes_off` | 0.74 s |
| `clay_limb_comes_off` | 0.80 s |
| `crystal_limb_comes_off` | 0.66 s * |
| `iron_limb_comes_off` | 0.72 s |
| `stone_core_overloads` | 2.09 s |
| `clay_core_overloads` | 2.44 s * |
| `crystal_core_overloads` | 1.68 s * |
| `iron_core_overloads` | 1.99 s |
| `stone_crumbles_long` | 0.81 s |
| `clay_crumbles_long` | 0.93 s |
| `crystal_crumbles_long` | 0.65 s |
| `iron_crumbles_long` | 0.77 s |
| `stone_rebuild_finishes` | 0.62 s |
| `clay_rebuild_finishes` | 0.70 s * |
| `crystal_rebuild_finishes` | 0.49 s |
| `iron_rebuild_finishes` | 0.58 s |
| `statue_closes_its_hand` | 0.33 s |
| `statue_steps_off_its_plinth` | 0.63 s |
| `plinth_locks` | 0.78 s * |
| `guardian_door_stops_open` | 0.79 s * |
| `guardian_door_shuts` | 0.63 s |
| `rune_seal_breaks` | 0.24 s |
| `pillar_falls` | 1.62 s |
| `floor_slab_drops_away` | 1.38 s |

A star means something earlier in the file is about as loud, so go by the time and not by the loudest moment.

These land a little late too, all four golems and every take:

| file | the hit | after |
| --- | --- | --- |
| `_step_light_` | a short scrape | 0.02 to 0.04 s |
| `_step_heavy_` | a scrape | 0.05 to 0.08 s |
| `_step_colossal_` | a longer scrape | 0.10 to 0.14 s |
| `_fist_slams_` | a rush of air | 0.10 to 0.15 s |
| `_block_joins_` | the block sliding in | 0.07 to 0.15 s |

A file in neither table starts with its hit, or has no single one to aim at.

## What some files carry

These hold more than their name says, so that you do not double a sound of your own:

- `stone_core_exposed` and the other three: a break and four pieces falling, with about two seconds of the core heard through the hole under them.
- `stone_core_overloads` and the other three: the core climbing on from critical for about two seconds, then the burst.
- `stone_rises_to_full_height` and the other three: four smaller pieces on the way up, the last block seating, and a joint locking.
- `stone_crumbles_long` and the other three: a break, the body coming down, fifteen more pieces, then the head landing and rolling.
- `stone_rebuild_finishes` and the other three: the core settling back to idle under the last pieces.
- The boulders bounce: three more times for stone, one more time for clay, four more times for crystal and four more times for iron. The staggers are two steps for stone, three steps for clay, three steps for crystal and three steps for iron.
- `statue_moves_while_unseen_01` and `_02`: six quick steps, each a little sooner than the last. `statue_steps_off_its_plinth` and `statue_steps_back_on_its_plinth`: two steps each.
- `statue_opens_its_hand` and `statue_closes_its_hand`: five fingers, one by one; the second ends with the fist closing.
- `golem_wakes_cue` and `golem_defeated_cue` have stone dust under them, and `second_phase_cue` has a break and a rush of air.

Every step file is one single step, so your walk cycle sets the pace.

The place loops are eight seconds long, so anything in them comes round again:

- `temple_of_statues_bed_loop`: the air of a large stone hall, eleven small chips ticking, four falls of dust and two blocks settling far off.
- `core_chamber_bed_loop`: a 55 Hz hum that swells eight times, a thin tone on 396 Hz, some crackle and five ticks of metal. That is the note of the idle stone core; the clay core idles on 44 Hz and the iron one on 60 Hz.
- `quarry_at_night_bed_loop`: night wind, twenty six short chirps of an insect, five runs of pebbles and three clinks of a chain. It carries the quiet stone hall like every other file, although a quarry is outdoors.

## Nobody speaks, and nothing here is a tune

The golems have no voices: no roar, no groan, no words. That is deliberate, so that you can add your own, or leave a thing made of rock silent. The cues are two or three struck notes and never a melody.

## If you also own our other packs

We compared 59 pairs of files with seven of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Shatterworks (breakables)**, 11 comparisons: stone cracked, stone broken apart, stone bits settling, stone under load, clay cracked, clay broken, clay bits settling, crystal cracked, crystal broken, crystal bits settling and crystal under load.
- **Creature Vocal Forge (monster voices)**, 6 comparisons: a golem attacks, a golem is hurt, a golem is finished, a golem at rest, rock running off a golem and a golem notices you.
- **Servo (robots and mechs)**, 12 comparisons: a machine wakes, a core running, the heaviest step, the lightest step, armour hit, a machine comes down, a machine goes out, a core fails, a joint working, a menu moved, a menu confirmed and a menu left.
- **Steel and Bone (medieval combat)**, 7 comparisons: a hammer and iron, a hammer and stone, a fist and stone, a fist and iron, a light hit on stone, a light hit on iron and a sword drawn.
- **Portcullis (dungeon mechanisms)**, 6 comparisons: a stone door starts, a stone door moving, a stone door shuts, something hidden lets go, something hidden seats and the floor drops away.
- **Lodestone (a working mine)**, 10 comparisons: the roof comes down, rock giving way, the dust after, grit from above, loose rock moving, a fall of rock, rock chipped, clay chipped, a step on rock and a deep quiet place.
- **Upheaval (natural disasters)**, 7 comparisons: masonry falling, a slab cracking, a boulder landing, wet earth slapped, rock split, the ground breaking and blocks tumbling.

That is 59 comparisons over 49 different sounds of this pack. It is not a comparison with everything we sell: other packs of ours have stone, metal and doors that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs, and no file in this pack carries the samples of any of them. All seven are inside our Sound Library (https://csaf.itch.io/sound-library), and all but Shatterworks, Steel and Bone, Portcullis, Lodestone and Upheaval also have pages of their own on https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. 1 file sits 5 dB or more under the target; the quietest is `stone_chipped_03`, 5.7 dB under. Raise them in your mixer if they sit too low beside your other sounds. The inner 80% of the pack sits inside **1.61 dB**.

**Anti repetition.** 59 declared variation sets (files ending `_01`, `_02`, and so on): play a random take.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 57 files (from 41 sounds) lose the most there: `stone_core_idle_loop`, `golem_defeated_cue`, `golem_wakes_cue`, `clay_step_colossal`, `stone_step_colossal`, `clay_core_idle_loop`, `stone_step_heavy`, `stone_shockwave`, `stone_core_strained_loop`, `clay_core_lights`, `clay_core_goes_out`, `stone_fist_slams`, `stone_core_lights`, `stone_core_goes_out`, `stone_core_exposed`, `iron_core_idle_loop`, `iron_step_colossal`, `clay_step_heavy`, `second_phase_cue`, `stone_rebuild_loop`, `stone_boulder_lands`, `clay_core_strained_loop`, `stone_rebuild_starts`, `clay_fist_slams`, `stone_step_light`, `clay_shockwave`, `menu_refused`, `stone_rebuild_finishes`, `guardian_door_shuts`, `clay_core_exposed`, `pillar_falls`, `guardian_door_starts`, `stone_body_assembles`, `stone_crumbles_short`, `core_chamber_bed_loop`, `clay_rebuild_starts`, `floor_slab_drops_away`, `clay_boulder_lands`, `stone_chunk_knocked_off`, `iron_fist_slams`, `stone_limb_assembles`. Where one of them has to carry a moment on a phone, layer something brighter over it, such as a `_chipped_` or a `_dust_runs_off_` file of the same golem.

**Rooms.** Every file carries the same hall of cut stone, quietly, so the four golems are heard in one place. The menu sounds are the exception: they carry no room.

**Engines.** **Godot 4**: import the `wav` folder for the 21 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 21 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each golem has its own physics. Stone is short dull resonances under a slow grind that sticks and slips. Clay hardly rings at all: a slap, a suck and a wet drag in lumps. Crystal is long clear rings and friction that sings. Iron is hollow plates, rivets and chain. Each falls apart in its own rhythm as well: clay lurches, crystal runs away with itself, iron keeps time. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The golem on the cover was painted by an AI image model; the light in it, the lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. No golem from any book, film, game or faith is imitated or named.
- Not in the pack: voices and roars, loose objects breaking, and footsteps of anybody else. Creature Vocal Forge, our monster voice pack, has golem voices; Shatterworks has bricks, pots and crystal that break as objects; Portcullis has more stone doors.
- There is one living statue, and it is marble. There is one guardian door and one rune seal. The statue can draw its sword, but the pack has no sound for swinging it, and none for the statue being hit or broken.
- `stone_crumbles_long` and the other big falls play once at the length they ship. If your golem falls often, vary the pitch a little each time.
- The measurements in `pack_proof.json` (2426 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, sets and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Keystone: Golem and Living Statue Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Keystone by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
