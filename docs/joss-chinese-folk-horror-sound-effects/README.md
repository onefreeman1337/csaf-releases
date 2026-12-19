# Joss: Chinese Folk Horror Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Joss: Chinese Folk Horror Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/joss-chinese-folk-horror-sound-effects  
**Docs published:** 2026-12-19


---

# Joss: Chinese Folk Horror Sound Effects

**233 sound effects for a Chinese folk horror game: a hopping corpse (jiangshi) and the yellow paper talisman that stops it, the corpse herder's bell, joss paper and divination blocks, a funeral and a ghost wedding, a haunted courtyard, the ghost festival, and the dread around them.**

- **The hopping corpse:** both stiff feet landing on stone, earth and boards at three weights, the hops far off, across the courtyard, at the gate and beside you, hopping slow and in a chase (looped), the corpse waking, turning to face you, stopping dead and toppling, stiff arms, nails on wood, your breath held, and the paper slapped on, trembling (looped), peeling and falling off.
- **The herder and the exorcist:** the herder's bell at three distances and shaken, a file of the dead led down a road (looped), a peachwood sword, a coin sword, an eight sided mirror, an ink line, sticky rice, and a ward drawn, held (looped), struck, released and broken.
- **Offerings and the altar:** joss paper folded, lit, fed and burning at three sizes (looped), the brazier, incense in the ash, divination blocks with three answers, fortune sticks, spirit money, a bowl, wine poured for the dead, a red candle and an ancestor tablet.
- **The funeral and the ghost wedding:** gongs, cymbals, single reed cries, a procession (looped), a coffin lid dragged, dropped, nailed and burst open, a knock from inside at three strengths, a red sedan chair, firecrackers, a bridal crown, a red thread, and a paper effigy that stands up, walks (looped) and burns.
- **The haunted courtyard:** the gate, the well and what climbs it, lanterns lit, guttering in three stages and going out, paper windows pierced and torn, a shadow crossing, the wooden fish, an embroidered shoe, silk over the sill, an abacus counting by itself, a string of pearls breaking, eave bells and the bell at dawn.
- **The ghost festival and the night watch:** river lanterns set down and pulled under, the watch's clappers and gong, the ghost gate opening and shutting, ghosts rushing past, ghost fire (looped) and offerings snatched.
- **Dread and game feel:** five dread steps, three dread beds (looped), eight jump scares, two reveals, a chase from start to escape, sanity at three levels (looped), a save at the altar, a clue, an offering accepted and refused, and almanac pages.
- **Places:** a courtyard at night, an ancestral hall, a grave hill, a paper shop, a river of lanterns and a mountain road in fog, each an eight second loop. Three carry a sound you may want to know about: the courtyard has a far wooden fish and a gate creaking, the river has the night watch's clappers far off, and the paper shop has rain on its awning. None of the six carries a hop or the herder's bell, so a corpse coming is always your own cue.

Royalty free. Commercial use. No credit required. The full terms are in `LICENSE.txt`.

---

## What is in it

- **Hopping corpse** (43)
- **Herder and exorcist** (32)
- **Offerings and altar** (32)
- **Funeral and ghost wedding** (37)
- **Haunted courtyard** (36)
- **Ghost festival and night watch** (14)
- **Dread and game feel** (33)
- **Places** (6)

31 of the files are seamless loops (`*_loop`): `hopping_slow_loop`, `hopping_chase_loop`, `breath_held_loop`, `paper_trembling_loop`, `corpses_herded_loop`, `ward_holding_loop`, `joss_paper_burning_small_loop`, `joss_paper_burning_medium_loop`, `joss_paper_burning_large_loop`, `fortune_sticks_shaken_loop`, `funeral_procession_loop`, `coffin_carried_loop`, `sedan_chair_carried_loop`, `paper_effigy_walking_loop`, `well_rope_hauled_loop`, `lantern_burning_loop`, `wooden_fish_loop`, `ghost_fire_loop`, `dread_low_loop`, `dread_rising_loop`, `dread_high_loop`, `chase_pulse_loop`, `sanity_fraying_loop`, `sanity_slipping_loop`, `sanity_gone_loop`, `courtyard_at_night_bed_loop`, `ancestral_hall_bed_loop`, `grave_hill_bed_loop`, `paper_shop_bed_loop`, `river_of_lanterns_bed_loop`, `mountain_road_in_fog_bed_loop`.

## The hop, by ground and by weight

| ground | a light corpse | a medium corpse | a heavy corpse |
| --- | --- | --- | --- |
| stone | `hop_on_stone_light_01` / `hop_on_stone_light_02` (3967 Hz, 0.43 s) | `hop_on_stone_medium_01` / `hop_on_stone_medium_02` (3249 Hz, 0.45 s) | `hop_on_stone_heavy_01` / `hop_on_stone_heavy_02` (2631 Hz, 0.50 s) |
| earth | `hop_on_earth_light_01` / `hop_on_earth_light_02` (765 Hz, 0.45 s) | `hop_on_earth_medium_01` / `hop_on_earth_medium_02` (496 Hz, 0.47 s) | `hop_on_earth_heavy_01` / `hop_on_earth_heavy_02` (349 Hz, 0.52 s) |
| boards | `hop_on_boards_light_01` / `hop_on_boards_light_02` (1766 Hz, 0.44 s) | `hop_on_boards_medium_01` / `hop_on_boards_medium_02` (924 Hz, 0.51 s) | `hop_on_boards_heavy_01` / `hop_on_boards_heavy_02` (835 Hz, 0.61 s) |

The ground changes the sound and so does the weight. Measured from the shipped files: of the 18 comparisons along the grid's rows and columns, every one differs by at least 9% in brightness or 18% in length (or both). Every cell has two takes and the figures are the mean of both; a single take can land nearer the next weight than the means do, so choose the weight first, then a random take inside it.

**To bring a corpse closer,** play `hops_far_off`, then `hops_across_the_courtyard`, `hops_at_the_gate` and `hops_beside_you`. All four are the same three hops; only the air between you changes. They do not climb in loudness: like the rest of the pack they are levelled to one target, and they sit within 2.4 dB of each other, the nearest one the quietest. So set the distance with volume too: start `hops_far_off` well down and bring each step up.

## 10 ladders: every scale moves in order

- **The hops coming closer: far off, across the courtyard, at the gate and beside you, each one clearer and drier.** `hops_far_off` (399 Hz), `hops_across_the_courtyard` (709 Hz), `hops_at_the_gate` (1514 Hz), `hops_beside_you` (3012 Hz).
- **The corpse herder's bell: far off, on the road and at the gate, each one clearer.** `herder_bell_far_off` (1312 Hz), `herder_bell_on_the_road` (1789 Hz), `herder_bell_at_the_gate` (2465 Hz).
- **Joss paper burning, small, medium and large: a bigger fire, a deeper roar.** `joss_paper_burning_small_loop` (6806 Hz), `joss_paper_burning_medium_loop` (4376 Hz), `joss_paper_burning_large_loop` (2825 Hz).
- **The lantern guttering lightly, deeply and almost out: each stage duller.** `lantern_gutters_lightly` (2801 Hz), `lantern_gutters_deeply` (1331 Hz), `lantern_gutters_almost_out` (576 Hz).
- **A nail driven into a coffin lid: each blow higher as it goes in.** `coffin_nail_first_blow` (1326 Hz), `coffin_nail_second_blow` (1894 Hz), `coffin_nail_last_blow` (2534 Hz).
- **A knock from inside the coffin, faint, firm and violent: harder, brighter.** `coffin_knock_faint` (376 Hz), `coffin_knock_firm` (501 Hz), `coffin_knock_violent` (1515 Hz).
- **Firecrackers: one, a few and a whole string, each longer.** `firecrackers_one` (0.43 s), `firecrackers_a_few` (0.95 s), `firecrackers_a_whole_string` (3.03 s).
- **Five dread steps: each one higher than the last.** `dread_step_one` (486 Hz), `dread_step_two` (727 Hz), `dread_step_three` (1042 Hz), `dread_step_four` (1384 Hz), `dread_step_five` (1833 Hz).
- **The dread bed at three levels, low, rising and high: each brighter.** `dread_low_loop` (402 Hz), `dread_rising_loop` (626 Hz), `dread_high_loop` (998 Hz).
- **Sanity fraying, slipping and gone: each brighter and busier.** `sanity_fraying_loop` (2122 Hz), `sanity_slipping_loop` (3374 Hz), `sanity_gone_loop` (5020 Hz).

Play the rung that matches your game's state: a half empty sanity bar plays `sanity_slipping_loop`. Measured from the shipped files: 23 moves from one rung to the next, 9 ladders each at least 8% apart in brightness per rung (the spectral centroid, the Hz figures above) and 1 at least 12% longer per rung (the seconds above); 0 failing. Two ladders run the other way on purpose: a bigger paper fire roars deeper, and a lantern going out gets duller. No ladder is a ladder of loudness, so turn a faint knock or a far bell down in your own mixer. Those Hz figures are brightness, not pitch. The pitches, for comparison: the herder's bell is struck at 1240 Hz, the bell at dawn at 132 Hz, the night watch gong at 236 Hz, the reed at 466 Hz before it bends, the five dread steps at 78, 104, 139, 185, 247 Hz, and the bowl at the altar at 528 Hz.

## 11 systems, every state

- **The paper on the forehead**: slapped on `paper_slapped_on_the_forehead_01` / `paper_slapped_on_the_forehead_02`, trembling, looped `paper_trembling_loop`, falling off `paper_falls_off`
- **A held breath**: drawn in `breath_held`, held, your own heart close and muffled, looped `breath_held_loop`, let go `breath_let_go`
- **A ward on the ground**: drawn `ward_drawn`, holding, looped `ward_holding_loop`, released `ward_released`, broken `ward_breaks`
- **A joss paper fire**: lit `joss_paper_lit`, burning, looped `joss_paper_burning_medium_loop`, burning out `joss_paper_burns_out`
- **The fortune sticks**: the cup picked up `fortune_sticks_picked_up`, shaken, looped `fortune_sticks_shaken_loop`, one stick falling `fortune_stick_falls_01` / `fortune_stick_falls_02`
- **The red sedan chair**: lifted `sedan_chair_lifted`, carried, looped `sedan_chair_carried_loop`, set down `sedan_chair_set_down`
- **A paper effigy**: standing up `paper_effigy_stands_up`, walking, looped `paper_effigy_walking_loop`, collapsing `paper_effigy_collapses`
- **The courtyard well**: the bucket dropped `well_bucket_dropped`, the rope hauled, looped `well_rope_hauled_loop`, the bucket coming up `well_bucket_comes_up`
- **A paper lantern**: lit `lantern_lit`, burning, looped `lantern_burning_loop`, going out `lantern_goes_out`
- **The chase**: the chase beginning `chase_begins`, its pulse, looped `chase_pulse_loop`, the dead losing you `chase_lost`
- **The divination blocks**: a yes `divination_blocks_answer_yes`, a no `divination_blocks_answer_no`, the laughing answer `divination_blocks_answer_laughing`

Play the start, hold the loop for as long as the state lasts, then play the stop. The paper on the forehead is the clearest case: `paper_slapped_on_the_forehead_01` as the player lands it, `paper_trembling_loop` while it holds, `paper_peels_at_the_edge` as a warning, then `paper_falls_off`. The divination blocks have no loop: throw them with `divination_blocks_thrown_01`, then play the answer. Any two states of one system differ by at least 9% in brightness or 18% in length (length counts here because a start and a stop play once, at the length they ship), and every loop flag is read out of the rendered file. `ward_breaks` with `ward_holding_loop`; `fortune_sticks_picked_up` with `fortune_sticks_shaken_loop`; `sedan_chair_lifted` with `sedan_chair_carried_loop`; `paper_effigy_stands_up` with `paper_effigy_walking_loop`: these pairs sit close in brightness and are told apart by length, so crossfade from one to the other.

## Nobody speaks, and nothing here is a tune

There is no chanting, no wailing, no whispering and no singing in the pack: the breath is filtered noise, and the ghosts going by are air. The gongs, cymbals and bells are single strokes or a steady procession; the reed plays single bent notes (two at once in `jump_scare_reed`), never a melody. So it sits under your own voice acting and your own music.

## If you also own our other packs

Where this pack fills a role one of our other packs already fills, the two files were measured against each other. Every comparison below differs by at least 9% in brightness or 18% in length, and where either file is a loop, by brightness alone, because your game decides how long a loop runs.

- **Jianghu (wuxia: sects, sword and spirit)**, 18 comparisons: a dread sting, a shock and a reveal, paper lit, burning, put on and failing, a ward drawn, held and broken, a sword swung and striking, coins on a string, a bowl, a cup poured, a page, a mountain bed and a hall bed.
- **Leshy (its unclean kit, Slavic folk horror)**, 3 comparisons: a coffin knock, a coffin burst open and a light guttering.
- **Leshy (its rites kit)**, 6 comparisons: a ward drawn, held and broken, the well, a gate ring and a house at night.
- **Leshy (its spirits kit)**, 4 comparisons: steps behind you, a light kindling and drifting, and a spirit going by.
- **Repose (a funeral home, a morgue and a graveyard)**, 6 comparisons: a coffin lid shut, knocking from inside, a lid pushed from inside, a chapel bed against our hall bed, a grave bed and a memorial set down.
- **Sanctum (a church, a cathedral and its crypt)**, 7 comparisons: a great bell, a hand bell, a candle lit, a flame burning, a lid dragged, coins and a page turned.

That is 44 comparisons over 36 different sounds of this pack; every figure ships in `series_proof.json`. Separately, the build hashed the decoded samples of every file in Jianghu, Leshy, Repose, Sanctum, Akatsuki (our feudal Japan pack) and Black Bell, and no file in this pack carries the samples of any of them. Jianghu is heroes, sects and swords; this one is the dead they leave behind. Every one of them is on our itch page: https://csaf.itch.io/

## Using it

**Gain.** Every file is normalised toward the same loudness target, except where a sharp transient reaches the peak ceiling first and holds the file lower. 5 files sit 5 dB or more under the target; the quietest is `paper_slapped_on_the_forehead_02`, 5.6 dB under. Raise them in your mixer if they sit too low beside your other sounds. The inner 80% of the pack sits inside **2.3 dB**.

**Anti repetition.** 46 declared variation sets (files ending `_01`, `_02`, `_03`): play a random take.

**Rooms.** Most files carry a small walled courtyard. Altar and household sounds sit in a small hall, the bucket and the climb in the well's shaft, the river lanterns on open water. The breath, the almanac pages and these loops are dry: `breath_held_loop`, `paper_trembling_loop`, `ward_holding_loop`, `joss_paper_burning_small_loop`, `joss_paper_burning_medium_loop`, `joss_paper_burning_large_loop`, `lantern_burning_loop`, `ghost_fire_loop`, `dread_low_loop`, `dread_rising_loop`, `dread_high_loop`, `sanity_fraying_loop`, `sanity_slipping_loop`, `sanity_gone_loop`. If the sounds that start and stop one of them need to match it, send the loop to your own room reverb.

**Engines.** **Godot 4**: import the `wav` folder for the 31 loops; Godot reads their `smpl` loop points on import with default settings. The `.ogg` loops import with *Loop* off: select them, tick *Loop* in the Import dock (Loop Offset 0) and Reimport.

**Unity**: import the `ogg` or `wav` files; tick Loop on the AudioSource for the `_loop` files. **GameMaker**: add the `.ogg` files as audio assets and play the loops with `loop = true`. **RPG Maker MV / MZ**: the `.ogg` loops carry `LOOPSTART` / `LOOPLENGTH` comments, which RPG Maker reads; put the 31 `_loop` files in `audio/bgs` and the rest in `audio/se`. Shipping them inside your game that way is allowed (`LICENSE.txt`, restriction 2); offering the files themselves for download is not. **Unreal**, **FMOD**, **Wwise**: use the `wav` files and set looping on the loops.

## How it was made

Everything is synthesised from code: no recordings, no third party samples and no library clips. Paper is a stream of separate creases, each a tiny snap, not one burst of noise. Wood, bronze, coins, porcelain and bone are struck bodies modelled from their modes. A gong speaks first and its metal blooms after. Old wood creaks by sticking and slipping through a beam. Distance takes the top end off a sound and gives its echo back late. The loops are built as circles, so each wraps as its own steady state. The synthesis is deterministic, so the same code run twice produces identical audio. There is no upstream rights holder behind this pack.

**AI disclosure, stated truthfully:** the code that generates these sounds was written by AI tools, and so were this document and the store page text. The sounds themselves are self contained procedural synthesis, and no generative audio model was used at any point. The painted background of the cover was made with an AI image model; the figure on it is drawn by that same AI written code, and so are the store charts, from the shipped files.

## Honest limits

- These are **synthesised** sounds, not field recordings of a temple, a funeral or a real instrument. They are made for fiction in the folk horror tradition, and no real temple, school, text or family is imitated or named. The customs behind them (the ghost festival, divination blocks, ghost weddings) are real, and some are still practised.
- The setting is Chinese folk horror. It is not a kit for Korean, Japanese or Western ghost stories; we have other packs for some of those.
- There are no voices and no melodies. The only footsteps are the hop, the herded dead, the embroidered shoe, the paper effigy, and the bearers inside the procession, coffin and sedan chair loops.
- The measurements in `pack_proof.json` (2139 checks) are **signal** measurements: no clipping, no silence, edges trimmed, seams that close, one loudness band, and the hop grid, ladders and systems above. They are not a judgement that the pack sounds good. Listen to the free demo before you buy.

---

*Joss: Chinese Folk Horror Sound Effects* · Core Systems Asset Factory

Credit is appreciated, never required: "SFX: Joss by Core Systems Asset Factory"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
