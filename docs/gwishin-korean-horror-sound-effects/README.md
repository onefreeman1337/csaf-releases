# Gwishin: Korean Horror Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Gwishin: Korean Horror Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2026-12-29


---

# Gwishin: Korean Horror Sound Effects

**163 sound effects for Korean horror, in one palette: the haunted hanok (its paper doors, the pine floor of the open hall, the ondol floor, the pickling jars and the well in the yard, the funeral candle and the ancestral altar, the wall clock, the roof tiles, the punggyeong wind bell and the village shrine), the anomaly apartment (the door lock, the steel front door, the lift, the intercom, the corridor light, the garbage chute, the stairwell and the subway platform, where a train still pulls in after the last one has gone) and the folk spirits (a gwishin's wordless wail by distance, the hem of her white mourning dress and her white sleeve, dokkaebi fire and the dokkaebi's club, soul fire and the nine tailed fox, a tiger in the dark, the village guardian posts, the grim reaper's steps, the funeral bier's handbell, and the shaman's bells, fan and gong with salt, beans and a paper talisman), with three hanok loops that stack as the threat rises. On top of that count come sixteen anomaly twins: sixteen of the apartment sounds again, each wrong in one named and measured way. There is no human voice and no music in it.**

- **The haunted hanok:** a sliding paper lattice door between rooms slid open, slid shut, caught in its track and rattled by the wind, its paper torn a slit, a hole and wide open, the pine floor of the open hall creaking under a light, heavy and heaviest step and creaking once on its own, bare feet on the boards, knocks under the ondol floor, an onggi pickling jar's lid lifted and set back, the jar knocked from inside and its lid rattling by itself, a pine plank dragged over the yard stones and a gourd dipper dropped down the well, a funeral candle lit, guttering and blown out, a brass bowl set on the altar, a spoon set upright in the rice bowl, the altar table jolted, the wall clock wound, ticking (looped) and stopped dead, a roof tile sliding off and shattering, a gust across the tiled roof, the punggyeong (a small brass wind bell with a fish shaped clapper) at the eaves, the cloth strips of the village shrine snapping, a stone added to the shrine cairn, the straw rope over the gate rustling and the gate bolt slid back.
- **The anomaly apartment:** the digital door lock's keypad woken, the code keyed, the door unlocked and locked, the wrong code once, twice and three times and the alarm after too many tries, the steel front door shut and knocked on, the door viewer's cover flicked aside, the lift called, its arrival chime, its doors opened and closed, the car setting off, moving (looped) and stopping, passing a floor, its lights flickering, the intercom's call tone, answered to static and hung up, the corridor's motion sensor light clicked on, humming (looped) and timed out, the garbage chute hatch opened, a bag dropped down the chute and the hatch slammed, footsteps in the stairwell, and the subway platform's door warning, its chime, its screen doors opened and closed and a train pulling in and pulling out (the platform's bed is the platform after the last train; a train pulling in over it is the anomaly).
- **The anomaly twins:** sixteen of the apartment sounds again, each rendered from the same seed as its original with one change, named in its file name: five slowed, five reversed, three detuned a semitone and three with one event too many, for a game where the player must notice that something is wrong.
- **The folk spirits:** a gwishin's wordless wail far, near and behind you, its sigh, the hem of a white hemp mourning dress dragged over the boards, a white cloth dropping from the rafters, its white sleeve sweeping past, a spirit appearing and vanishing, dokkaebi fire flaring up, burning (looped), snuffed out and scattering, the dokkaebi's club struck on the ground and conjuring something, soul fire (honbul, the light a soul gives off as it leaves) flickering, a fox crying in the hills, the nine tailed fox turning a somersault as it changes and its nine tails sweeping, a tiger growling in the dark and roaring across the valley, the village guardian posts groaning and toppling, the grim reaper's footsteps on the boards, the handbell rung by the leader of a funeral bier, and the shaman's warding: the bells shaken, the jing gong struck, the paper fan snapped open, a paper talisman pressed onto the door with the palm and a talisman burning up, salt thrown and red beans scattered (no janggu drum: this is warding, not a full gut), plus four scares (something from the rafters, a wail in the ear, a paper door bursting, the lift doors slamming open).
- **The beds:** the hanok at night with a paper doors layer and a moan close by layer over it (three loops that stack, see below), the apartment corridor at night, the subway platform after the last train and the village shrine in the wind, each looped.

A gwishin is a Korean ghost, most often a young woman in white mourning clothes; a dokkaebi is a goblin of folk tales who carries a club and shows itself as blue fire; a gumiho is a fox with nine tails that can take a human shape. A hanok is a traditional Korean house, with paper covered lattice doors, a raised pine floor and an ondol floor heated from below. Every sound of the spirits here is a material, a fire, a wind, an animal or a wordless tone: none of them is a human voice (the tiger and the fox are animal calls).

The anomaly twins are for a game where the player must notice that something is wrong: an apartment sound plays as it should, and later it plays again with one thing changed. Each twin was rendered from the same seed as its original with one change, and the change is measured from the files (see **The anomaly twins, measured** below).

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The haunted hanok** (59)
- **The anomaly apartment** (42)
- **The anomaly twins** (16)
- **The folk spirits** (56)
- **The beds** (6)

10 of the files are seamless loops (`*_loop`): `wall_clock_ticking_loop`, `lift_car_moving_loop`, `corridor_light_humming_loop`, `dokkaebi_fire_burning_loop`, `hanok_at_night_bed_loop`, `paper_doors_shivering_layer_loop`, `moan_close_by_layer_loop`, `apartment_corridor_at_night_bed_loop`, `subway_platform_after_the_last_train_bed_loop`, `village_shrine_in_the_wind_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the four sets), `mechanisms` (the four systems), `systems` (the threat stack), `chains` (the moments), `tones` (the design pitches) and `twins` (each twin, its original and its change); you never need it to use the sounds. `pack_proof.json` holds every measurement and check, `series_proof.json` the comparisons with our other packs and `twins_proof.json` the measurements of every twin against its original.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and a later file in the same moment ends it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A system's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| The stopped clock | `wall_clock_wound`, `wall_clock_ticking_loop`, `wall_clock_stopped_dead`, `maru_board_creaks_once_01`, `paper_door_slid_open_01`, `gwishin_sigh_01` | 10.8 s |
| The floor that is not there | `lift_call_button_pressed`, `lift_arrival_chime`, `lift_doors_opened`, `lift_doors_closed`, `lift_car_set_off`, `lift_car_moving_loop`, `lift_lights_flickering_01`, `lift_car_stopped`, `lift_arrival_chime_twin_reversed`, `lift_doors_opened_twin_slowed` | 19.4 s |
| Coming home late | `corridor_light_clicked_on`, `corridor_light_humming_loop`, `door_lock_keypad_woken`, `door_lock_code_keyed`, `door_lock_unlocked`, `corridor_light_timed_out`, `front_door_shut`, `front_door_knocked_twin_one_extra` | 9.4 s |
| The last train | `platform_chime`, `train_pulling_in`, `platform_door_warning`, `platform_screen_doors_opened`, `platform_screen_doors_closed`, `train_pulling_out`, `platform_chime_twin_detuned` | 20.4 s |
| The dokkaebi's tricks | `dokkaebi_fire_flared_up`, `dokkaebi_fire_burning_loop`, `dokkaebi_club_struck_on_the_ground_01`, `dokkaebi_club_conjures_something_01`, `dokkaebi_fire_snuffed_out`, `dokkaebi_fires_scattering` | 9.3 s |
| Warding the house | `jing_gong_struck_01`, `shaman_bells_shaken_01`, `shaman_fan_snapped_open_01`, `talisman_pasted_on_the_door_01`, `salt_thrown_01`, `red_beans_scattered_01`, `talisman_burns_up`, `spirit_vanishes_01` | 12.2 s |

## Four sets that grow in order

- **The pine floor of the open hall creaking under a light, a heavy and the heaviest step, each heavier step a darker creak.** `maru_boards_creak_light` (1181 Hz), `maru_boards_creak_heavy` (880 Hz), `maru_boards_creak_heaviest` (633 Hz).
- **A wordless wail far off, near and right behind you, each closer wail brighter.** `gwishin_wail_far` (564 Hz), `gwishin_wail_near` (862 Hz), `gwishin_wail_behind_you` (1104 Hz).
- **The paper of a lattice door torn a slit, a hole and wide open, each tear longer.** `paper_door_torn_a_slit` (0.24 s), `paper_door_torn_a_hole` (0.70 s), `paper_door_torn_wide_open` (1.69 s).
- **The wrong code keyed once, twice and three times, each run of tries longer.** `door_lock_wrong_code_once` (1.14 s), `door_lock_wrong_code_twice` (2.39 s), `door_lock_wrong_code_three_times` (3.64 s).

Measured from the shipped files: 8 steps from one file to the next; 0 failing. Two sets move in brightness: the pine floor grows darker with each heavier step and the wail grows brighter as it comes closer, each rung at least 8% away from the one before; brightness here and below is the spectral centroid, the balance point of the spectrum, so its Hz figure is not a pitch. The other two grow in length: each rung runs at least 12% longer than the one before. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.21 dB apart (the widest is the paper door tear set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The pine floor:** pick by the weight of what is walking, the light creak for a child and the heaviest for something that should not be that heavy: `maru_boards_creak_light`, `maru_boards_creak_heavy` and `maru_boards_creak_heaviest`. **The wail:** pick by how close it is, or play them in order as it comes for the player: `gwishin_wail_far`, `gwishin_wail_near` and `gwishin_wail_behind_you`. **The paper door:** pick by how much gets through, a finger, a hand or the whole thing: `paper_door_torn_a_slit`, `paper_door_torn_a_hole` and `paper_door_torn_wide_open`. **The wrong code:** pick by how many times the player has failed at the door: `door_lock_wrong_code_once`, `door_lock_wrong_code_twice` and `door_lock_wrong_code_three_times`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the wind bell, the jing gong and the bier handbell hold the same pitch: a take changes the length and the sounds around the tone, never the tone.

| sound | file | pitch |
| --- | --- | --- |
| the door lock keypad: one pitch for every key | `door_lock_code_keyed` | 1660 Hz |
| the door lock waking: one short pitch | `door_lock_keypad_woken` | 2093 Hz |
| the door lock confirm, its lower tone (rising on unlock, falling on lock) | `door_lock_unlocked` | 1047 Hz |
| the door lock confirm, its upper tone | `door_lock_unlocked` | 1397 Hz |
| the wrong code buzz: one low pitch | `door_lock_wrong_code_once` | 392 Hz |
| the lift call button tick: one short pitch | `lift_call_button_pressed` | 1568 Hz |
| the lift arrival chime: one struck pitch, doubled a hair sharp so it beats slowly as it rings | `lift_arrival_chime` | 880 Hz |
| the intercom call tone: one pitch, pulsed in three pairs | `intercom_call_tone` | 784 Hz |
| the platform chime, its first tone (the two fall) | `platform_chime` | 1319 Hz |
| the platform chime, its second tone | `platform_chime` | 988 Hz |
| the platform door warning: one pitch, pulsed | `platform_door_warning` | 2349 Hz |
| the punggyeong wind bell at the eaves: one struck pitch | `wind_bell_at_the_eaves_01` | 1245 Hz |
| the shaman's jing gong: one struck pitch that sags a little as it rings | `jing_gong_struck_01` | 196 Hz |
| the funeral bier's handbell: one struck pitch | `bier_handbell_01` | 1480 Hz |
| the corridor light's tubes: their ballast buzz, at twice the 60 Hz mains | `corridor_light_humming_loop` | 120 Hz |

## Four systems, every state

These are listed under `mechanisms` in `pack.json`; the threat stack further down is listed there under `systems`.

- **The motion sensor light in the corridor**: clicked on by the motion sensor `corridor_light_clicked_on`, humming, looped `corridor_light_humming_loop`, timed out `corridor_light_timed_out`
- **The apartment lift car**: set off, the brake let go `lift_car_set_off`, moving in its shaft, looped `lift_car_moving_loop`, stopped at a floor `lift_car_stopped`
- **The dokkaebi fire**: flared up `dokkaebi_fire_flared_up`, burning, looped `dokkaebi_fire_burning_loop`, snuffed out `dokkaebi_fire_snuffed_out`
- **The wall clock in the hanok**: wound `wall_clock_wound`, ticking, looped `wall_clock_ticking_loop`, stopped dead `wall_clock_stopped_dead`

**Crossfade them.** A start file runs on after the machine is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `corridor_light_clicked_on` | `corridor_light_humming_loop` | 0.7 s |
| `lift_car_set_off` | `lift_car_moving_loop` | 1.9 s |
| `dokkaebi_fire_flared_up` | `dokkaebi_fire_burning_loop` | 1.1 s |
| `wall_clock_wound` | `wall_clock_ticking_loop` | 1.3 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. One ending builds up slowly, so keep the loop at full level for longer there: `wall_clock_ticking_loop` for 3.4 s into `wall_clock_stopped_dead`.

In tone, 9 of the 12 pairs of states inside a system, a start and an ending against their own loop included, are at least 9% apart in brightness. `lift_car_stopped` is 4.5% from `lift_car_moving_loop` in brightness, so that pair sits close in tone. It counts as apart only on length, and a loop's length is just its period, so treat that pair as close: crossfade from the loop into the one shot rather than cutting. `lift_car_set_off` and `lift_car_stopped` are 4.8% apart in brightness and 48% apart in length; and `dokkaebi_fire_flared_up` and `dokkaebi_fire_snuffed_out` are 1.8% apart in brightness and 22% apart in length: one shots told apart by length. Every pair is at least 9% apart in brightness or 18% apart in length (for a pair with a loop, length means the loop's period); files of two different systems were not compared. We read the loop points back from the finished files.

## The anomaly twins, measured

Sixteen apartment sounds ship twice. Use the original most of the time and its twin when the anomaly is present. Every twin's file name is its original's name, then `_twin_`, then its change (`slowed`, `reversed`, `detuned` or `one_extra`), so a script can pair them. The twins are extra files: without them the pack still holds 163 different sounds (153 one shots and 10 loops).

| original | twin | change | measured |
| --- | --- | --- | --- |
| `door_lock_code_keyed` | `door_lock_code_keyed_twin_one_extra` | one key, knock or step too many | 4 onsets, then 5 |
| `door_lock_unlocked` | `door_lock_unlocked_twin_detuned` | every pitch a semitone flat, every event where it was | spectrum x0.944, 3 onsets, each within 1 ms |
| `door_lock_locked` | `door_lock_locked_twin_reversed` | the original played backwards, ending in a short fade where the original began | backwards 1.00, forwards 0.10 |
| `front_door_shut` | `front_door_shut_twin_reversed` | the original played backwards, ending in a short fade where the original began | backwards 1.00, forwards 0.11 |
| `front_door_knocked` | `front_door_knocked_twin_one_extra` | one key, knock or step too many | 3 onsets, then 4 |
| `lift_call_button_pressed` | `lift_call_button_pressed_twin_slowed` | played at 0.8 speed, so it is longer and lower, like a slowed tape | length x1.25, spectrum x0.80 |
| `lift_arrival_chime` | `lift_arrival_chime_twin_reversed` | the original played backwards, ending in a short fade where the original began | backwards 1.00, forwards 0.03 |
| `lift_doors_opened` | `lift_doors_opened_twin_slowed` | played at 0.8 speed, so it is longer and lower, like a slowed tape | length x1.25, spectrum x0.80 |
| `lift_doors_closed` | `lift_doors_closed_twin_reversed` | the original played backwards, ending in a short fade where the original began | backwards 1.00, forwards 0.10 |
| `intercom_call_tone` | `intercom_call_tone_twin_detuned` | every pitch a semitone flat, every event where it was | spectrum x0.944, 6 onsets, each within 1 ms |
| `intercom_answered_to_static` | `intercom_answered_to_static_twin_slowed` | played at 0.8 speed, so it is longer and lower, like a slowed tape | length x1.25, spectrum x0.80 |
| `garbage_bag_dropped_down_the_chute` | `garbage_bag_dropped_down_the_chute_twin_reversed` | the original played backwards, ending in a short fade where the original began | backwards 1.00, forwards 0.06 |
| `stairwell_footsteps` | `stairwell_footsteps_twin_one_extra` | one key, knock or step too many | 6 onsets, then 7 |
| `platform_chime` | `platform_chime_twin_detuned` | every pitch a semitone flat, every event where it was | spectrum x0.944, 2 onsets, each within 1 ms |
| `platform_screen_doors_opened` | `platform_screen_doors_opened_twin_slowed` | played at 0.8 speed, so it is longer and lower, like a slowed tape | length x1.25, spectrum x0.80 |
| `train_pulling_in` | `train_pulling_in_twin_slowed` | played at 0.8 speed, so it is longer and lower, like a slowed tape | length x1.25, spectrum x0.80 |

How each change is measured. A slowed twin must run x1.25 as long as its original, within 5%, with its spectrum moved down by x0.8, within 2%: one factor moves both, as a slowed tape does. A reversed twin played backwards must match its original sample for sample (a correlation of at least 0.9, leaving out its last 0.15 s, which is a short fade so it does not end in a click), and must not match it forwards (at most 0.5). A detuned twin's spectrum must sit one semitone down (x0.9439, within 2%) with every onset within 15 ms of the original's, which a semitone resample would miss. A one extra twin must count one more onset than its original, and the original must count the events its recipe plays; nothing else is compared on those three, so the shared events are not checked one by one, and the extra event makes each of them longer (x1.16 to x1.35). We also planted 75 controls that must fail: each original passed off as its own twin, each twin judged as every wrong change, a semitone resample judged as detuned, a reversed twin judged against another sound, and a one extra twin with its last event cut. All 75 failed. This measures the change, not how easy it is to notice in a game, which depends on what the player is doing.

## The hanok by threat, three loops that stack

`hanok_at_night_bed_loop`, `paper_doors_shivering_layer_loop` and `moan_close_by_layer_loop` are three loops of one length (6.0 s each). Play the first alone for a quiet night in the house, add the second when something has come into the yard and the third when it is just behind the paper: start every layer at the same moment and raise or lower a layer's volume to move the threat up or down, so the layers stay in step. The hanok at night: wind over the roof tiles, the boards settling, a paper door ticking now and then. The paper doors layer: every lattice door in the house shivering in its frame. The moan close by layer: a low wordless moan just behind the paper.

We summed the layers from the shipped files, one tier at a time, and each sum wraps without a click or a change of level, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `hanok_at_night_bed_loop` | 18.0 dB | 2.0 dB |
| `hanok_at_night_bed_loop` + `paper_doors_shivering_layer_loop` | 18.3 dB | -0.8 dB |
| `hanok_at_night_bed_loop` + `paper_doors_shivering_layer_loop` + `moan_close_by_layer_loop` | 16.6 dB | -1.0 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (0.8 dB for two layers and 1.0 dB for three layers).

## No voices, no music

Nobody speaks and nothing sings: the wail, the sigh and the moan are wordless synthesised tones, the intercom answers to static with no voice on the line, the shaman's warding has bells, a gong, a fan, salt and beans but no chant, and no scare carries a scream. No cue is a tune: the chimes, the tones, the wind bell and the bier handbell each hold one pitch, or two for the door lock's confirm and the platform chime, and the shaman's cluster of small bells is shaken, never played as notes. Every sound is synthesised from code.

## Beside Golmok and our other packs

Golmok, modern Korea, comes with this pack on the same page. Gwishin leaves out Golmok's PC bang, its karaoke room, its bus and its tent bar; Joss's hopping corpse and its coffin; and Dread's heartbeats, its risers and its bell tolls. Some jobs are in more than one of our packs, so we measured them.

We compared 67 pairs of files with Golmok and two of our other packs, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Golmok (modern Korean city sound effects)**, 16 comparisons: an apartment, looped, a door locked shut, a door opened, a panel slid along its track, transit doors opening, transit doors closing, a call button pressed, a light switched on, a light switched off, a motor running, looped, a machine winding down, a tick, looped, sounds under the heated floor, feet at the door of the house, a pickling lid lifted and a lid set back shut.
- **Joss (Chinese folk horror sound effects)**, 36 comparisons: a gong struck, a second gong, a paper talisman, a second paper talisman, paper trembling, looped, paper burning up, a handbell for the dead, a second handbell, grains thrown at a spirit, more grains thrown, a candle lit, a flame guttering, a flame guttering deeply, a flame going out, ghost fire flaring, more ghost fire, ghost fire burning, looped, a paper window pierced, a paper window slit, a paper window torn open, a bell at the eaves, a second bell at the eaves, a knock at the gate or door, something dropped down a well, heavy steps on boards, light steps, spirits rushing past, spirits rushing past again, a paper jump scare, a jump scare from above, a slow reveal, a cold reveal, knocking from inside, faint knocking from inside, a courtyard at night, looped and a shrine or hall, looped.
- **Dread (horror atmosphere sound effects)**, 15 comparisons: a small scare, a bigger scare, a door scare, the biggest scare, a static burst, a door slammed, a hatch slammed, a floor creak, a second floor creak, a third floor creak, three knocks, a knock from below, a reveal sting, a creaking house, looped and wind, looped.

That is 67 comparisons over 49 different sounds of this pack (61 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in three more of ours, and no file in this pack carries the samples of any of them. Golmok is sold with this pack on the same itch page (https://csaf.itch.io/golmok-modern-korean-city-sound-effects), so one purchase gets both. Dread is inside our Sound Library (https://csaf.itch.io/sound-library), and Joss (https://csaf.itch.io/joss-chinese-folk-horror-sound-effects) has its own page.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 160 of the 179 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 5 files sit 5 dB or more under the target: `wall_clock_wound`, 15.0 dB under; `wall_clock_stopped_dead`, 13.5 dB under; `wall_clock_ticking_loop`, 11.5 dB under; `talisman_pasted_on_the_door_01`, 5.8 dB under; `lift_car_stopped`, 5.1 dB under. Of these, `wall_clock_stopped_dead` and `lift_car_stopped` are endings turned down on purpose, so that each opens at the level of the loop it follows (see "Crossfade them" above). `wall_clock_wound` is a start turned down on purpose, so that its tail meets the loop that follows at the loop's level. `wall_clock_ticking_loop` and `talisman_pasted_on_the_door_01` each reached the peak ceiling before their loudness reached the target, so raise them in your mixer if they sit too low. The inner 80% of the pack sits inside **2.13 dB**.

**Anti repetition.** 49 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the four ordered sets above, the word inside a name (`maru_boards_creak_heavy`, `gwishin_wail_near`, `paper_door_torn_a_hole`) is the step, not a take. Anywhere else a word in a name names a different sound: `paper_door_slid_open_01` and `paper_door_slid_shut_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 25 files (from eighteen sounds) lose the most there: `knocks_under_the_ondol_floor` (both takes), `dokkaebi_club_struck_on_the_ground` (both takes), `reaper_footsteps_on_the_boards` (both takes), `guardian_post_groaning` (both takes), `corridor_light_clicked_on`, `corridor_light_timed_out`, `lift_car_set_off`, `corridor_light_humming_loop`, `front_door_knocked`, `front_door_knocked_twin_one_extra`, `front_door_shut`, `lift_car_stopped`, `onggi_jar_knocked_from_inside` (both takes), `lift_lights_flickering` (both takes), `maru_boards_creak_heaviest`, `guardian_post_toppled`, `jing_gong_struck` (both takes), `front_door_shut_twin_reversed`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** These one shots have no room built in: the rungs of the four sets above (so each rung's length is the sound itself and never a room's tail), and `wind_gust_across_the_tiled_roof_01` and `wind_gust_across_the_tiled_roof_02`, `garbage_bag_dropped_down_the_chute` and `garbage_bag_dropped_down_the_chute_twin_reversed`. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. In the haunted hanok, `onggi_jar_lid_lifted`, `onggi_jar_lid_set_back`, `onggi_jar_knocked_from_inside`, `onggi_lid_rattling_by_itself`, `pine_plank_dragged_over_the_stones`, `gourd_dipper_dropped_down_the_well`, `roof_tile_slid_off_and_shattered`, `wind_bell_at_the_eaves`, `straw_rope_over_the_gate_rustling` and `gate_bolt_slid_back` have the hanok's yard, open to the sky inside its walls; `shrine_cloth_strips_snapping` and `stone_added_to_the_shrine_cairn` have the open hillside of the village shrine; the rest of its one shots have the inside of the hanok, its paper doors and its pine floor. In the anomaly apartment, `platform_door_warning`, `platform_chime`, `platform_screen_doors_opened`, `platform_screen_doors_closed`, `train_pulling_in` and `train_pulling_out` have the underground platform, tiled and hard; `door_viewer_cover_flicked`, `intercom_call_tone`, `intercom_answered_to_static` and `intercom_hung_up` have the apartment inside the front door; `lift_car_set_off`, `lift_car_stopped`, `lift_passing_a_floor` and `lift_lights_flickering` have the inside of the steel lift car; `stairwell_footsteps` has the concrete stairwell; the rest of its one shots have the apartment corridor, concrete and long. In the anomaly twins, `platform_chime_twin_detuned`, `platform_screen_doors_opened_twin_slowed` and `train_pulling_in_twin_slowed` have the underground platform, tiled and hard; `intercom_call_tone_twin_detuned` and `intercom_answered_to_static_twin_slowed` have the apartment inside the front door; `stairwell_footsteps_twin_one_extra` has the concrete stairwell; the rest of its one shots have the apartment corridor, concrete and long. In the folk spirits, `dokkaebi_fire_flared_up`, `dokkaebi_fire_snuffed_out`, `dokkaebi_fires_scattering`, `dokkaebi_club_struck_on_the_ground`, `dokkaebi_club_conjures_something`, `soul_fire_flickering`, `tiger_growl_in_the_dark`, `bier_handbell` and `jing_gong_struck` have the hanok's yard, open to the sky inside its walls; `fox_cry_in_the_hills`, `tiger_roar_across_the_valley`, `guardian_post_groaning` and `guardian_post_toppled` have the open hillside of the village shrine; `scare_lift_doors_slam_open` has the inside of the steel lift car; the rest of its one shots have the inside of the hanok, its paper doors and its pine floor. Every loop has its room built in.

**Engines.** **Godot 4**: import the `wav` folder for the 10 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 10 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: pine (the hanok's doors, its floor and its altar table), the thin wooden lattice of the paper doors, the onggi jar's fired clay, a glazed lid, the fired clay roof tiles, stone (the ondol floor, the yard stones, the cairn), a dried gourd dipper, yugi (the brass of the altar bowls and spoons), struck bells (the wind bell, the lift and platform chimes, the bier handbell), steel (the front door, the lift doors, the train), small steel latches and bolts, hard plastic (the door lock's keys, the lift button, the intercom handset, the light's switch), the sheet steel garbage chute, the glass panels of the platform screen doors, the dokkaebi's wooden club, dry red beans, the ribs of a paper fan, the carved wooden guardian posts, the wall clock's works, the shaman's small bell cluster, the small high glints the club throws off and the rubber edges of the lift and platform doors. The wind, the paper, the static, the fire, the salt and the breath in the wail are shaped noise; the lift car and the platform doors are motors whose pitch follows their speed, and the corridor tubes buzz on the mains. The gwishin's wail, its sigh and the moan are not voices: the wail and the moan are a glide of harmonics with a breath of noise, shaped by vowel like filters, and the sigh is that breath alone through the same filters, with no words and no recorded or generated voice behind any of them. Each loop is built so that its end runs straight on into its start, so it wraps without a seam or a change of level. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video. The folk figures (the gwishin, the dokkaebi, the gumiho, the grim reaper, the tiger) belong to old Korean tales, not to any one work.
- Not in the pack: human voices of any kind (no chant, no scream, no announcement), music of any kind, the janggu drum of a full shaman's rite, the busy apartment by day with its neighbours, the street and the city outside, the subway train's ride between stations, and the great bronze temple bell and temple drums.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1811 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and systems above. They are not a judgement that the pack sounds good, and nobody has listened to it for this document. Listen to the free demo before you buy.

---

*Gwishin: Korean Horror Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Gwishin by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
