# Field Days: Cozy Bug Catching, Foraging and Fossil Digging Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Field Days: Cozy Bug Catching, Foraging and Fossil Digging Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Docs published:** 2026-12-14


---

# Field Days: Cozy Bug, Forage and Fossil Sound Effects

**135 sound effects for a cozy life sim's days outdoors: bug catching, foraging, beachcombing and fossil digging, in one consistent style.**

Nine insects (beetle, ladybug, dragonfly, bumblebee, grasshopper, cricket, moth, butterfly, cicada), each through the same catch chain: spotted, caught in the net, tipped into a glass jar and released. The net swung and missed, swept through tall grass and snagged on a branch; the jar, its lid and a finger tapping it; a catch reveal by rarity. Foraging by plant: berries, a wild mushroom, an herb, a wildflower, an acorn and a root, a bush pushed aside, fruit and pinecones falling, a tree shaken at four strengths, and the basket by what goes into it. The shore: shells picked from wet sand and held to the ear, a sand dollar, sea glass, a crab scuttling off, the bucket, driftwood and a wave over the shells. Six fossils (ammonite, trilobite, fern leaf, shark tooth, amber drop, dinosaur bone), each chiselled, brushed and lifted free of its own rock, a reveal ladder from a common find to a perfect specimen, and the dig site's tools. 6 seamless beds and a soft interface set for the field guide and the museum.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Bugs** (36)
- **The net and the jar** (12)
- **Catch reveals** (4)
- **Foraging** (25)
- **The shore** (12)
- **Fossil dig** (22)
- **Dig site tools** (10)
- **Beds** (6)
- **Soft interface** (8)

6 of the files are seamless loops (`*_loop`): `sunny_meadow_bed_loop`, `woodland_floor_bed_loop`, `pond_edge_bed_loop`, `low_tide_shore_bed_loop`, `quarry_dig_site_bed_loop`, `summer_night_field_bed_loop`.

Not in it, on purpose: birds, frogs, other animal voices, any human voice, and anything musical (no jingle, no fanfare). The only animal calls are the insects' own: a cricket's chirp and a cicada's call. The reveals are glints at set pitches, never a tune.

## The catch chain: nine insects, four stages

| insect | spotted | caught in the net | tipped into the jar | released |
| --- | --- | --- | --- | --- |
| Beetle | `beetle_spotted` (0.39 s) | `beetle_caught` (0.98 s) | `beetle_jarred` (1.57 s) | `beetle_released` (0.65 s) |
| Ladybug | `ladybug_spotted` (0.39 s) | `ladybug_caught` (0.98 s) | `ladybug_jarred` (1.56 s) | `ladybug_released` (0.65 s) |
| Dragonfly | `dragonfly_spotted` (0.36 s) | `dragonfly_caught` (0.99 s) | `dragonfly_jarred` (1.56 s) | `dragonfly_released` (0.63 s) |
| Bumblebee | `bumblebee_spotted` (0.55 s) | `bumblebee_caught` (1.37 s) | `bumblebee_jarred` (2.01 s) | `bumblebee_released` (0.90 s) |
| Grasshopper | `grasshopper_spotted` (0.55 s) | `grasshopper_caught` (1.38 s) | `grasshopper_jarred` (2.00 s) | `grasshopper_released` (0.78 s) |
| Cricket | `cricket_spotted` (0.50 s) | `cricket_caught` (1.37 s) | `cricket_jarred` (2.00 s) | `cricket_released` (0.93 s) |
| Moth | `moth_spotted` (0.69 s) | `moth_caught` (1.85 s) | `moth_jarred` (2.56 s) | `moth_released` (1.19 s) |
| Butterfly | `butterfly_spotted` (0.68 s) | `butterfly_caught` (1.86 s) | `butterfly_jarred` (2.56 s) | `butterfly_released` (1.15 s) |
| Cicada | `cicada_spotted` (0.74 s) | `cicada_caught` (1.86 s) | `cicada_jarred` (2.56 s) | `cicada_released` (1.23 s) |

Every insect is its own body: the beetle, built from a low wing drone, a clack for the wing cases closing, and quick taps against the glass in the jar; the ladybug, built from a small quick wing whirr, clicks for the wing cases opening and shutting, and a light tap inside the jar; the dragonfly, built from a papery rattle of four wings, a dart and a hover, and dry ticks against the glass; the bumblebee, built from a round low buzz passing by, the same buzz damped inside the net, and the buzz held inside the jar; the grasshopper, built from a spring off the grass and a clacking flight, a kick in the mesh, and a hop out of the open jar; the cricket, built from a bright chirp in the grass, a quick scramble, and the chirp repeating inside the jar; the moth, built from soft wing beats, the beats striking the net, and soft taps at the glass; the butterfly, built from slow wing beats and a glide, a gentle flap in the mesh, and a quiet flight away on release; the cicada, built from a fast run of clicks rung through a shell that swells and fades, a rattle in the net, and the call inside the jar. Every insect changes the sound and so does the stage: this grid and the fossil grid below were measured from the shipped files, 261 pairs of cells in all (every two insects at one stage, every two stages of one insect, and the same for the fossils), and every pair differs by at least 9% in brightness or 18% in length. Every bug uses the same four names, `<insect>_spotted`, `<insect>_caught`, `<insect>_jarred` and `<insect>_released`, so the code for one bug works for all nine.

## The dig chain: six fossils, three stages, each in its own rock

| fossil | ground | chiselled | brushed | lifted free |
| --- | --- | --- | --- | --- |
| Ammonite | limestone | `ammonite_chiselled` (1.29 s) | `ammonite_brushed` (2.11 s) | `ammonite_lifted` (0.67 s) |
| Trilobite | shale | `trilobite_chiselled` (1.03 s) | `trilobite_brushed` (1.65 s) | `trilobite_lifted` (0.52 s) |
| Fern leaf | siltstone | `fern_chiselled` (1.63 s) | `fern_brushed` (2.70 s) | `fern_lifted` (0.87 s) |
| Shark tooth | sandbank | `shark_tooth_chiselled` (0.64 s) | `shark_tooth_brushed` (1.10 s) | `shark_tooth_lifted` (0.34 s) |
| Amber drop | clay | `amber_chiselled` (0.81 s) | `amber_brushed` (1.27 s) | `amber_lifted` (0.44 s) |
| Dinosaur bone | sandstone | `dinosaur_bone_chiselled` (2.04 s) | `dinosaur_bone_brushed` (3.50 s) | `dinosaur_bone_lifted` (1.12 s) |

The ground decides the sound and how long the work takes: each one is built as a struck body with its own tone and its own grit, and it is worked for as long as it is hard, from a loose sandbank (a few strikes) through clay, shale, limestone and siltstone to hard sandstone (a long run of strikes and the most brushing). The six fossils were measured the same way as the nine insects: every two fossils at one stage differ, as above. Every two stages of one fossil (and every two stages of one insect) sit at least 9% apart in brightness or 18% apart in length, measured over all 15 chains.

## The ordered runs

- **A catch, by rarity**: `catch_common` (0.40 s), `catch_uncommon` (0.81 s), `catch_rare` (1.23 s), `catch_legendary` (1.65 s). The rarer the bug, the longer the reveal holds its glints.
- **A tree, shaken at four strengths**: `tree_shaken_1` (0.51 s), `tree_shaken_2` (0.97 s), `tree_shaken_3` (1.43 s), `tree_shaken_4` (1.87 s). Each harder shake is built with more leaves rustling for longer and more fruit dropping into the grass.
- **A fossil reveal, by rarity**: `fossil_reveal_common` (0.50 s), `fossil_reveal_uncommon` (0.95 s), `fossil_reveal_rare` (1.41 s), `fossil_reveal_perfect_specimen` (1.87 s). A common find, an uncommon one, a rare one, a perfect specimen.

Measured from the shipped files: 9 steps across all 3 runs, each at least 12% longer than the one before; none fails.

## If you also own our other packs

- **Hearthlight (our cozy farming pack)**: the 15 roles the two packs share (a mushroom picked, things into the basket, a night field bed, a dig in loose soil, a stone struck, a bag handled and the soft interface) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Sweep (our metal detecting pack)**: the 21 roles the two packs share (a sieve, a trowel, a find brushed, pulled and rinsed, the reveal by rarity, the journal, a find bagged, a tool set down and on stone, and the shore and woodland beds) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Glimmerwood Dewglade (a kit in Glimmerwood, our fairy world volume of three kits)**: the 14 roles the two packs share (an acorn, berries picked, wings fluttering by, a moth taking off, leaves, a twig, a flower and the dusk and day beds) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Glimmerwood Sporewood (a kit in the same volume)**: the 2 roles the two packs share (things dropped into a basket) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.
- **Glimmerwood Shardlight (a kit in the same volume)**: the 8 roles the two packs share (a chisel on rock, a rock split, a rare reveal, glints and a pry) were measured against each other from both packs' files, and every one differs by at least 9% in brightness or 18% in length.

That is 60 shared roles in all, and no file in this pack is an identical copy of any file in Hearthlight or its two sequels (Hearthlight 02 for the kitchen, Hearthlight 03 for pet care), Sweep, Glimmerwood or Slackwater (our fishing pack); every audio digest was compared at build. The figures ship in `series_proof.json`.

## Using it

**Gain.** Every file is normalised to the same loudness target, so the files play at about the same volume: the middle 80% of them sit within **1.74 dB** of each other.

**Anti repetition.** 16 declared variation sets (files ending `_01`, `_02`): play a random take each time the player does the action.

**A day in the meadow.** Loop `sunny_meadow_bed_loop` (or `woodland_floor_bed_loop`, `pond_edge_bed_loop`, `summer_night_field_bed_loop`). A bug appears: `<insect>_spotted`. The player swings: a random `net_swing_miss_01`/`_02`/`_03` on a miss, `<insect>_caught` on a catch, then `<insect>_jarred` when it goes into the jar, and the reveal by rarity, `catch_common`, `catch_uncommon`, `catch_rare` or `catch_legendary`. Let it go: `<insect>_released`. It got away: `bug_escaped_the_net`. In the field guide: `new_species_logged`, `new_size_record`, `field_guide_opened`, `field_guide_closed`.

**Foraging.** `berries_picked_from_a_bush_01`/`_02`, `wild_mushroom_picked_01`/`_02`, `herb_pulled_from_the_ground_01`/`_02`, `wildflower_picked_01`/`_02`, `acorn_picked_up_01`/`_02`, `wild_root_dug_and_pulled`. Shake a tree with the rung that matches how hard the player shook it, `tree_shaken_1` to `tree_shaken_4`, and drop `fruit_falls_on_the_grass_01`/`_02` or `pinecone_falls_01`/`_02`. Into the basket by what it is: `into_the_basket_flowers`, `into_the_basket_berries`, `into_the_basket_mushrooms`, `into_the_basket_nuts`. The bag is full: `bag_is_full`.

**The shore.** Loop `low_tide_shore_bed_loop`. `shell_picked_from_wet_sand_01`/`_02`, `shell_held_to_the_ear`, `shell_rinsed_in_a_tide_pool`, `sand_dollar_found`, `sea_glass_found`, `crab_scuttles_away_01`/`_02`, `shell_into_a_bucket_01`/`_02`, `driftwood_turned_over`, `wave_washes_over_the_shells`.

**The dig site.** Loop `quarry_dig_site_bed_loop`. Clear the spot with `trowel_scrapes_loose_dirt_01`/`_02` and `sieve_shaken_over_a_bucket_01`/`_02`, or open a nodule with `rock_split_open_with_a_hammer`. Then the fossil's own chain: `<fossil>_chiselled`, `<fossil>_brushed`, `<fossil>_lifted`, and the reveal by rarity, `fossil_reveal_common` to `fossil_reveal_perfect_specimen`. `magnifier_lens_raised`, `specimen_bag_sealed`, `field_journal_page_turned_01`/`_02`, `rock_hammer_set_down`, and `donated_to_the_museum` at the end of the day.

**Engines.** **Godot 4**: import the `wav` folder for the 6 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport. You need only one of the two folders: importing both gives you every sound twice.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the beds in `audio/bgs` and the rest in `audio/se`. Shipping the files inside your game like this is fine, encrypted or not, as it is in any engine build or web export: what `LICENSE.txt` forbids is offering the sound files themselves for other people to download and reuse. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples, no library clips. A beetle, a ladybug and a bumblebee are harmonic wing tones (the wing beat is the fundamental) with the air they move; a dragonfly and a grasshopper are trains of dry wing ticks; a cricket is a rapid run of pulses at one pitch; a moth and a butterfly are soft puffs of moving air; a cicada is a fast run of clicks rung through a shell. The jar is a glass body the insect rings from inside; the lid is a tin thread. The rocks are struck bodies with their own resonances, struck with a contact whose sharpness is derived from each rock's own tone, with grit that crumbles off in the rock's own frequency band; leaves, grass, brushes and sand are friction. The beds are built so the end of each file runs straight into its start. Nothing in it is music and nothing in it is a voice. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written with AI assistance. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. AI tools also wrote the code that draws the store charts from the shipped files, and made the cover illustration.

## Honest limits

- These are **synthesised** and **stylised** sounds, not field recordings. An insect here is its wings or its call made soft for a cozy game, not a nature documentary.
- There is no music and no voice: no jingle, no fanfare, no bird song, no frog, no announcer.
- The measurements in `pack_proof.json` (1232 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the grid, the chains and the runs above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Field Days: Cozy Bug, Forage and Fossil Sound Effects* · Core Systems Asset Factory

More packs, guides and free tools: https://csassetfactory.com/

Credit is appreciated, never required: "SFX: Field Days by Core Systems Asset Factory" (the same line as in LICENSE.txt)


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
