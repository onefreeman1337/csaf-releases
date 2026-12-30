# Hanyang: Joseon Korea Sound Effects: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Hanyang: Joseon Korea Sound Effects  
**Engine:** Any engine (WAV and OGG)  
**Docs published:** 2026-12-30


---

# Hanyang: Joseon Korea Sound Effects

**149 sound effects for one Joseon game, in one palette: the palace court (the petition drum by strength, the gate bar and the great doors, the royal palanquin, court boots and silk robes, the tablet, the seal and the decree scroll, ink, brush and hanji, the folding screen, the bamboo blind, the guard's spear, the horn bow and the archery range by distance, and the water clock), the market town (rice cake pounded, rice sacks by weight, brass bowls and spoons, coins poured by amount, counted and dropped, the steelyard, the abacus, the ox cart, sandals and clogs, the inn's cauldron, laundry paddles and smoothing sticks, the A frame carrier, the ferry, the curfew bell and the night watch) and the Joseon war (the short arrow through its guide tube, the whistling arrow, the rocket arrow cart by volley size, the bronze cannon, the turtle ship, lamellar armour, the hwando, the spear, the war flail, signal flags and the beacon fires), with three battle loops that stack and three beds. There are no voices and no music in it.**

- **The palace court:** the petition drum at the palace gate struck softly, firmly and hard, the gate bar lifted and dropped into its brackets, the great doors opened and shut, the royal palanquin lifted, carried (looped) and set down, court boots on the stone court, silk robes in a deep bow, an official's tablet set on the table, the royal seal stamped, the decree scroll unrolled and rolled up, the ink stick ground on the ink stone, a brush stroke on hanji, a folding screen opened, a bamboo blind rolled down, a guard's spear grounded on stone, the horn bow drawn and loosed, an arrow striking the target near, at the middle mark and far, an arrow falling short into the sand and the water clock marking the hour.
- **The market town:** rice cake pounded with the mallet, a rice sack dropped small, half and full, brass bowls stacked, brass spoons and chopsticks tipped out, coins poured (a few, a handful and the whole string), a string of coins counted and dropped on the counter, the steelyard settling, abacus beads flicked, the ox cart set rolling, rolling on packed earth (looped) and halted, straw sandals on packed earth, wooden clogs on stone, the inn's cauldron lid slid off and set back, laundry beaten with paddles, cloth smoothed with dadeumi sticks, an A frame carrier set down, the ferry pole pushed off, the ferry hull bumping the landing, the great bell struck for the curfew and the night watch's clappers.
- **The Joseon war:** a short arrow loosed through its guide tube, a whistling signal arrow, an arrow thudding into a wooden shield, the rocket arrow cart's fuse lit, burning (looped) and the volley launched, a rocket arrow volley of ten arrows, half the rack and the full rack, rocket arrows whistling overhead and scattering on impact, a single rocket arrow launched, the bronze cannon rammed and fired, the turtle ship's oars run out, in stroke (looped) and shipped, smoke from its dragon head, its broadside and its ram, lamellar armour on the march, the hwando drawn, striking a shield and sheathed, a spear thrust and withdrawn, a war flail swung and struck, a signal flag snapping on its pole, the beacon fire lit, burning (looped) and smothered, and the beacon answered on the far hill.
- **The beds:** the battle far off with an arrows and armour layer and a rocket volleys layer over it (three loops that stack, see below), the palace courtyard at dawn, the market lane at noon and the river ferry crossing, each looped.

Every sound here is an object, a material or an action of the era: stone, timber, lacquer, paper, silk, brass, iron, bamboo, black powder, fire and water. The people are left for your game to give a voice to.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **The palace court** (48)
- **The market town** (46)
- **The Joseon war** (49)
- **The beds** (6)

11 of the files are seamless loops (`*_loop`): `palanquin_carried_loop`, `ox_cart_rolling_on_packed_earth_loop`, `hwacha_fuse_burning_loop`, `turtle_ship_oars_in_stroke_loop`, `beacon_fire_burning_loop`, `battle_far_off_bed_loop`, `arrows_and_armour_layer_loop`, `rocket_volleys_layer_loop`, `palace_courtyard_at_dawn_bed_loop`, `market_lane_at_noon_bed_loop`, `river_ferry_crossing_bed_loop`.

Beside the sounds: `MANIFEST.md` lists every file with its length and whether it loops. `pack.json` is the design data the pack was built from, for a script that wires the sets into your game: `declaredSlots` (the sections), `ladders` (the five sets), `mechanisms` (the five lifecycles: a start, a loop and an ending each), `systems` (the battle layers), `chains` (the moments) and `tones` (the design pitches); you never need it to use the sounds. `pack_proof.json` holds every gate measurement and check, and `series_proof.json` the comparisons with our other packs; the crossfade times, the endings' levels, the level spread inside a set, the small speaker list and the stacked loops' crest and gain figures below come from the build's own measurements of the same shipped files and are printed here, not in a file.

## Whole moments, in order

Play these files one after another. A loop in a moment keeps running under the files after it, for as long as your scene needs, and the same moment stops it. Where a start file comes just before its loop, bring the loop in at the time given under **Crossfade them** below. A lifecycle's loop runs on under every file until its own ending comes, wherever that is in the moment: start the ending and fade the loop out under it. The length is all of the files end to end, with each loop counted once at its own length.

| moment | files | length |
| --- | --- | --- |
| The petition | `petition_drum_struck_hard`, `palace_gate_bar_lifted_01`, `palace_great_doors_opened`, `court_boots_on_the_stone_court_01`, `silk_robes_in_a_deep_bow_01`, `decree_scroll_unrolled_01`, `royal_seal_stamped_01`, `decree_scroll_rolled_up_01` | 15.4 s |
| The royal procession | `palace_great_doors_opened`, `palanquin_lifted`, `palanquin_carried_loop`, `court_boots_on_the_stone_court_02`, `palanquin_set_down`, `silk_robes_in_a_deep_bow_02` | 11.6 s |
| Market day | `ox_cart_set_rolling`, `ox_cart_rolling_on_packed_earth_loop`, `ox_cart_halted`, `rice_sack_dropped_full`, `steelyard_balance_settling_01`, `string_of_coins_counted_01`, `coins_poured_a_handful` | 11.1 s |
| The curfew | `great_bell_struck_for_the_curfew_01`, `cauldron_lid_set_back_01`, `wooden_clogs_on_stone_01`, `night_watch_clappers_01`, `palace_gate_bar_dropped_into_its_brackets_01` | 9.5 s |
| The beacon chain | `beacon_fire_lit`, `beacon_fire_burning_loop`, `beacon_answered_on_the_far_hill_01`, `beacon_answered_on_the_far_hill_02`, `beacon_fire_smothered` | 9.5 s |
| The rocket volley | `hwacha_fuse_lit`, `hwacha_fuse_burning_loop`, `hwacha_volley_launched`, `rocket_arrows_whistling_overhead_01`, `rocket_arrows_scatter_on_impact_01` | 10.5 s |
| The turtle ship in battle | `turtle_ship_oars_run_out`, `turtle_ship_oars_in_stroke_loop`, `turtle_ship_smoke_from_the_dragon_head_01`, `turtle_ship_broadside`, `turtle_ship_rams_a_hull_01`, `turtle_ship_oars_shipped` | 13.7 s |

## Five sets that grow in order

- **The petition drum at the palace gate struck softly, firmly and hard, each harder stroke brighter.** `petition_drum_struck_softly` (107 Hz), `petition_drum_struck_firmly` (145 Hz), `petition_drum_struck_hard` (197 Hz).
- **An arrow striking the wooden target near, at the middle mark and far down the range, each farther strike darker.** `arrow_strikes_the_target_near` (1671 Hz), `arrow_strikes_the_target_at_the_middle_mark` (1201 Hz), `arrow_strikes_the_target_far` (855 Hz).
- **A straw sack of rice dropped on the boards small, half and full, each heavier sack darker.** `rice_sack_dropped_small` (4387 Hz), `rice_sack_dropped_half` (3357 Hz), `rice_sack_dropped_full` (2479 Hz).
- **Brass coins poured a few, a handful and the whole string at once, each pour longer.** `coins_poured_a_few` (0.35 s), `coins_poured_a_handful` (0.89 s), `coins_poured_the_whole_string` (2.51 s).
- **The rocket arrow cart firing ten arrows, half its rack and the full rack, each volley longer.** `rocket_arrow_volley_ten_arrows` (0.97 s), `rocket_arrow_volley_half_the_rack` (1.99 s), `rocket_arrow_volley_the_full_rack` (3.85 s).

Measured from the shipped files: 10 steps from one file to the next; 0 failing. Three sets move in brightness: the petition drum grows brighter with each harder stroke, the target darker with each farther strike and the rice sack darker with each heavier sack, each rung at least 8% away from the one before; brightness here and below is the spectral centroid, the balance point of the spectrum, so its Hz figure is not a pitch. The other two move in length, each rung at least 12% away from the one before: the coins pour longer as there are more of them, and the rocket volley runs longer as the cart fires more of its rack. Every file is levelled toward one loudness, so a set says little by its level: inside any one set the loudest and the quietest file are at most 0.99 dB apart (the widest is the petition drum set). Turn the early rungs down and the late ones up in your own mixer if you want the level to climb too.

## Picking the rung

Each set maps onto something your game already knows. **The petition drum:** pick by how urgent the petition is, softly for a timid caller and hard for a grievance that cannot wait: `petition_drum_struck_softly`, `petition_drum_struck_firmly` and `petition_drum_struck_hard`. **The target:** pick by how far down the range the target stands from the listener: `arrow_strikes_the_target_near`, `arrow_strikes_the_target_at_the_middle_mark` and `arrow_strikes_the_target_far`. **The rice sack:** pick by how full the sack is: `rice_sack_dropped_small`, `rice_sack_dropped_half` and `rice_sack_dropped_full`. **The coins:** pick by the price, a few coins for a bowl of soup and the whole string for a big purchase: `coins_poured_a_few`, `coins_poured_a_handful` and `coins_poured_the_whole_string`. **The rocket volley:** pick by how much of its rack the cart fires: `rocket_arrow_volley_ten_arrows`, `rocket_arrow_volley_half_the_rack` and `rocket_arrow_volley_the_full_rack`.

## The pitched sounds, in numbers

So you can set your music around them. Each is built around one pitch, never a tune, and the figure given is the pitch it is built on. Where a row names take 01, the other takes of the curfew bell, the signal arrow and the water clock hold the same pitch: a take changes the length and the sounds around the tone, never the tone.

| sound | file | pitch |
| --- | --- | --- |
| the great bell of the bell pavilion, struck by a swinging log for the curfew: one struck pitch with the slow beat of its two near modes | `great_bell_struck_for_the_curfew_01` | 98 Hz |
| the petition drum at the palace gate: the head's one low pitch, the same at every strength | `petition_drum_struck_softly` | 72 Hz |
| the whistling signal arrow: its bone whistle's one pitch, falling a little as the arrow slows | `whistling_signal_arrow_loosed_01` | 2200 Hz |
| the palace water clock's works: the bronze ball's one ringing pitch as it drops onto the lever that releases the hour | `water_clock_marks_the_hour_01` | 1320 Hz |

The rocket arrows overhead, in `rocket_arrows_whistling_overhead_01`, its take and `rocket_volleys_layer_loop`, whistle at pitches of their own that fall as each arrow passes, and hold no single pitch. Struck things ring at resonances of their own, part of the object's sound rather than a held tone: the brass bowls between 620 and 1180 Hz and the night watch's clappers near 1300 Hz, each moved a little by the take. Every figure in this section is the design figure its recipe is built on, not a measurement.

## Five lifecycles, every state

- **The royal palanquin and its bearers**: lifted onto the bearers' shoulders `palanquin_lifted`, carried at an even pace, looped `palanquin_carried_loop`, set down on the stone `palanquin_set_down`
- **The ox cart on the market road**: set rolling `ox_cart_set_rolling`, rolling on packed earth, looped `ox_cart_rolling_on_packed_earth_loop`, halted `ox_cart_halted`
- **The rocket arrow cart's fuse**: lit `hwacha_fuse_lit`, burning down, looped `hwacha_fuse_burning_loop`, burnt through: the volley leaves the rack `hwacha_volley_launched`
- **The turtle ship's oars**: run out through the ports `turtle_ship_oars_run_out`, in stroke, looped `turtle_ship_oars_in_stroke_loop`, shipped `turtle_ship_oars_shipped`
- **The beacon fire on the hill**: lit `beacon_fire_lit`, burning, looped `beacon_fire_burning_loop`, smothered with earth `beacon_fire_smothered`

**Crossfade them.** A start file runs on after the thing is under way, so do not wait for it to finish. Start the loop this long after the start file begins and fade across in about a third of a second. The times are measured from the shipped files.

| play | then start | after |
| --- | --- | --- |
| `palanquin_lifted` | `palanquin_carried_loop` | 1.0 s |
| `ox_cart_set_rolling` | `ox_cart_rolling_on_packed_earth_loop` | 1.5 s |
| `hwacha_fuse_lit` | `hwacha_fuse_burning_loop` | 0.8 s |
| `turtle_ship_oars_run_out` | `turtle_ship_oars_in_stroke_loop` | 1.2 s |
| `beacon_fire_lit` | `beacon_fire_burning_loop` | 1.6 s |

Hold the loop for as long as it runs, then start the ending and fade the loop out under it. Each ending opens at its loop's level: its first 0.15 s sits within 0.1 dB of the loop, and its loudest 40 ms there is no more than 0.1 dB above the loop's own loudest 40 ms. So the loop can fade out as soon as the ending begins.

Four of the starts and endings sit close in tone to their own loops and are told apart by use: each plays once while its loop runs on. In one lifecycle the start and the ending are told apart by length, at least 25% apart. Files of two different lifecycles were not compared; each file's brightness and length are in `pack_proof.json`. We read the loop points back from the finished files.

## The battle by how close it is, three loops that stack

`battle_far_off_bed_loop`, `arrows_and_armour_layer_loop` and `rocket_volleys_layer_loop` are three loops of one length (6.0 s each). Play the first alone while the fight is far off, add the second when the arrows reach your scene and the third when the rocket carts open fire: start every layer at the same moment and raise or lower a layer's volume to bring the battle nearer or push it back, so the layers stay in step. The battle far off: a low rumble of hooves and wheels and far clashes of steel across the valley, wind over it. The arrows and armour layer: volleys of arrows hissing and the scales of armour moving close by. The rocket volleys layer: rocket arrows whistling over and bursting across the field.

We summed the layers from the shipped files, one tier at a time, and measured each sum at its wrap: no click, and no change of level larger than the loop already makes inside itself, with its crest factor at or under 22 dB (a bed, not a pile of peaks):

| play together | crest factor | gain that brings the peak to full scale |
| --- | --- | --- |
| `battle_far_off_bed_loop` | 16.8 dB | 3.2 dB |
| `battle_far_off_bed_loop` + `arrows_and_armour_layer_loop` | 16.5 dB | 0.5 dB |
| `battle_far_off_bed_loop` + `arrows_and_armour_layer_loop` + `rocket_volleys_layer_loop` | 16.4 dB | -0.7 dB |

The layers add up, so the full stack is louder than any one layer; the last column is how much you can raise that sum before its peak reaches full scale. A negative figure means that sum, played with every layer at full level, would peak over full scale by that much: turn the layers down together by at least that much (0.7 dB for three layers).

## No voices, no music

Nobody speaks, sings or shouts: there are no voices, no crowd and no war cries, so the voices of your own game can sit over the scene. There is no music and no instrument of the court or the folk band: no gong, no janggu, no flute and no strings. The petition drum and the curfew bell are signals struck one stroke at a time, each built on one pitch, and no cue is a tune. No drama, film, game or person is named anywhere in the pack, and every sound is synthesised from code.

## Beside our other packs

Golmok (modern Korea) and Gwishin (Korean horror) come with this pack on the same page. Hanyang leaves out Golmok's PC bang, its karaoke room, its bus and its tent bar; Gwishin's haunted hanok, its apartment and its spirits; Jianghu's qi, its flying swords and its talismans; and Sengoku's katana, its shuriken and its castle. Some jobs are in more than one of our packs, so we measured them.

We compared 51 pairs of files with those two packs and two more of ours, picking files that do the same job in both. Every pair differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Golmok (modern Korean city sound effects)**, 11 comparisons: a lid lifted off a pot, a lid set back on, a shop front rolled down, bowls set on a table, chopsticks set down, everyday footsteps, a street, looped, a vehicle setting off, a vehicle running, looped, a vehicle stopping and paying at the counter.
- **Gwishin (Korean horror sound effects)**, 11 comparisons: a gate bolt or bar, a second gate bolt or bar, a paper panel opened, a brass bowl set down, a flame lit, a flame put out, a fire burning, looped, a courtyard, looped, cloth snapping in the wind, a sleeve sweeping and feet in a hanok.
- **Jianghu (wuxia and xianxia sound effects)**, 12 comparisons: a brush stroke, a second brush stroke, a scroll unrolled, a scroll rolled up, a seal stamped, a string of coins, a spear thrust, a blade drawn, a blade sheathed, a blade meets a guard, bowls set down and a sleeve swept.
- **Sengoku (samurai and shinobi sound effects)**, 17 comparisons: a great drum struck softly, a great drum struck firmly, a great drum struck hard, armour on the march, armour on the march again, a banner in the wind, a second banner, great gates opened, great gates shut, a sword drawn, a sword sheathed, a blade on armour, an army, looped, a great bell, a fire lit for the night, a sliding panel opened and steps on earth.

That is 51 comparisons over 37 different sounds of this pack (47 files: where a sound has takes, each comparison names the take it used). It is not a comparison with everything we sell: other packs of ours have impacts, motors and hisses that were not measured here. Every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in those packs and in five more of ours, and no file in this pack carries the samples of any of them. Golmok and Gwishin are the other two packs on this page, so one purchase gets all three. Jianghu and Sengoku have their own pages on https://csaf.itch.io/.

## Using it

**Gain.** Every file is levelled toward one loudness target, 20 dB under full scale RMS, with its peak held at least 1.5 dB under full scale; 120 of the 149 files land within 2 dB of it. That loudness is measured over each file's sounding span, from its first to its last sample within 50 dB of its peak, so a quiet tail does not pull a file down; a meter that averages the whole file reads files with a long tail lower. 4 files sit 5 dB or more under the target: `palanquin_set_down`, 7.0 dB under; `beacon_fire_smothered`, 6.6 dB under; `beacon_fire_lit`, 5.4 dB under; `ox_cart_halted`, 5.2 dB under. Of these, `palanquin_set_down`, `beacon_fire_smothered` and `ox_cart_halted` are endings turned down on purpose, so that each opens at the level of the loop it follows (see "Crossfade them" above). `beacon_fire_lit` is a start turned down on purpose, so that its tail meets the loop that follows at the loop's level. The inner 80% of the pack sits inside **2.63 dB**.

**Anti repetition.** 53 declared variation sets (files ending `_01`, `_02`, and so on): play a random take. In the five ordered sets above, the word inside a name (`petition_drum_struck_firmly`, `arrow_strikes_the_target_at_the_middle_mark`, `coins_poured_a_handful`) is the step, not a take. Anywhere else a word in a name names a different sound: `horn_bow_drawn_01` and `horn_bow_loosed_01` are takes of two different sounds, not steps of a measured set.

**Small speakers.** Phones and laptops reproduce little below 300 Hz, and 14 files (from twelve sounds) lose the most there: `petition_drum_struck_softly`, `petition_drum_struck_firmly`, `great_bell_struck_for_the_curfew` (both takes), `petition_drum_struck_hard`, `ferry_hull_bumps_the_landing` (both takes), `palace_great_doors_shut`, `bronze_cannon_fired` (take 01 of two), `palace_great_doors_opened`, `ox_cart_set_rolling`, `rice_cake_pounded_with_the_mallet` (take 03 of three), `turtle_ship_broadside`, `rice_sack_dropped_full`. Where one of them has to carry a moment on a phone, layer something brighter over it.

**Places.** These one shots have no room built in: the rungs of the five sets above (so each rung's length is the sound itself and never a room's tail), and `great_bell_struck_for_the_curfew_01` and `great_bell_struck_for_the_curfew_02`, `rocket_arrows_whistling_overhead_01` and `rocket_arrows_whistling_overhead_02`, `signal_flag_snapping_on_its_pole_01` and `signal_flag_snapping_on_its_pole_02` and `beacon_answered_on_the_far_hill_01` and `beacon_answered_on_the_far_hill_02`. Every other one shot has a little of its room's reverb built in, so it sits in the space it comes from. In the palace court, `horn_bow_drawn`, `horn_bow_loosed` and `arrow_falls_short_into_the_sand` have the open archery range; the rest of its one shots have the palace, its stone courts and timber halls. In the market town, `string_of_coins_counted`, `string_of_coins_dropped_on_the_counter`, `steelyard_balance_settling` and `abacus_beads_flicked` have a small shop with a wooden counter; `cauldron_lid_slid_off`, `cauldron_lid_set_back` and `cloth_smoothed_with_dadeumi_sticks` have a small room of the inn; `ferry_pole_pushed_off` and `ferry_hull_bumps_the_landing` have the open river; `laundry_beaten_with_paddles` has the stream bank below the town; the rest of its one shots have the market lane between low tiled houses. In the Joseon war, `turtle_ship_smoke_from_the_dragon_head`, `turtle_ship_broadside` and `turtle_ship_rams_a_hull` have the open river; `turtle_ship_oars_run_out` and `turtle_ship_oars_shipped` have the turtle ship's enclosed deck; `beacon_fire_lit` and `beacon_fire_smothered` have the beacon hilltop; the rest of its one shots have the open battlefield. Every loop has its room built in.

**Engines.** **Godot 4**: import the `wav` folder for the 11 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 11 `_loop` files in `audio/bgs` and the rest in `audio/se`. RPG Maker plays one BGS at a time, so play extra loops through a plugin that plays more than one, and the standard Play BGS command starts a loop at full level, so there the crossfade above becomes a cut. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Each struck material is its own body with its own partials: dressed stone, from the courts and steps to the fine ink stone (the ink stone, the stone under the clogs and the spear), pine boards (the tables and counters, the target, the shields, the bearers' poles), oak (the great doors and the gate bar, the ox cart's wheels, the turtle ship's oars), lacquered wood (the palanquin cabin, the official's tablet, the folding screen), the jade of the royal seal, bronze (the water clock's ball, the cannon's barrel, the sword guard), brass bowls and spoons, brass coins on their cord, iron (the gate brackets, the cauldron and its lid, the steelyard's hook), the small iron scales of lamellar armour, bamboo (the arrow shafts, the guide tube, the blind's slats, the ferry pole), the horn bows, the night watch's hardwood clappers, the abacus beads, the steel of the hwando and the thick red pine plank hulls of the ferry and the turtle ship. The fuse, the rocket arrows, the black powder, the fires, the paper, the silk, the water and the wind are shaped noise. The whistling arrow and the rocket arrows overhead are tones whose pitch falls as each one flies. Each loop is built so that its end runs straight on into its start, so it wraps without a click, and its level at the wrap moves no more than it moves inside the loop. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The cover picture was made by an AI image model, and its lettering and the store charts are drawn by AI written code.

## Honest limits

- These are **synthesised** sounds, not field recordings. They are made for games, film and video.
- Not in the pack: voices of any kind (no shouting, war cries, crowd or chanting), music of any kind and any musical instrument (no gong, no janggu, no flute, no strings: the petition drum, the curfew bell and the watch clappers are single signal strokes), the water clock's own bell, drum and gong (its ball and lever are in), animal calls (no ox lowing, no horse neighing), rain and storms, the palace kitchen, and the sounds of any existing game, drama or film.
- There are no dry versions of the placed files: each one shot outside the dry ones named under **Places** keeps its place. Every file is mono.
- The measurements in `pack_proof.json` (1512 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the sets and lifecycles above. They are not a judgement that the pack sounds good, and nobody has listened to it. Listen to the free demo before you buy.

---

*Hanyang: Joseon Korea Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Hanyang by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
