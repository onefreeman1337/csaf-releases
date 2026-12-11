# Jackpot Floor: 50 Casino and Slot Machine Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Jackpot Floor: 50 Casino and Slot Machine Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-11


---

# JACKPOT FLOOR — A SLOT MACHINE AND CASINO GAME SCORE
### 50 tracks, 71:01

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 50 tracks across 50 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **7,191** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **50 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **50 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Twelve machines, three versions each: 36 of the 43 full pieces

Every one of the 12 slot machines on this record comes in three versions, one per spin state:

- the **BASE GAME** version, for ordinary spins;
- the **FREE SPINS** version, for the free spins feature;
- the **BONUS ROUND** version, for the bonus game.

The three versions of a machine share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are
layers of one piece. FREE SPINS holds every note of the base game at the same time, pitch, length and velocity, part by part (lead, pad, bass
and counter-line), and adds the machine's drum parts (parts `drum` and `kit`, from the first loop section). The BONUS ROUND holds every note of
free spins and adds one more instrument (part `colour`, from the first loop section). Nothing else changes.

- **Pharaoh's Gold** (04, 05, 06): oboe lead; free spins adds bass drum, low tom, high tom and cabasa; the bonus round adds brass section.
- **Shogun's Fortune** (07, 08, 09): shakuhachi lead; free spins adds side stick, low floor tom, high floor tom and claves; the bonus round adds shamisen.
- **Dragon Dynasty** (10, 11, 12): violin lead; free spins adds bass drum, low tom, high tom and open triangle; the bonus round adds celesta.
- **Mount Olympus** (13, 14, 15): French horn lead; free spins adds bass drum, snare and low floor tom; the bonus round adds trumpet.
- **Pirate's Bounty** (16, 17, 18): tango accordion lead; free spins adds bass drum, snare and closed hi-hat; the bonus round adds brass section.
- **Safari Sun** (19, 20, 21): pan flute lead; free spins adds high bongo, open high conga, low conga and maracas; the bonus round adds vibraphone.
- **Gold Rush** (22, 23, 24): harmonica lead; free spins adds bass drum, snare and high wood block; the bonus round adds banjo.
- **Lucky Clover** (25, 26, 27): whistle lead; free spins adds snare, low floor tom and tambourine; the bonus round adds dulcimer.
- **Fairy Tale Castle** (28, 29, 30): flute lead; free spins adds bass drum, muted triangle and open triangle; the bonus round adds celesta.
- **Haunted Manor** (31, 32, 33): celesta lead; free spins adds low floor tom, ride cymbal and ride bell; the bonus round adds vibraphone.
- **Star Voyager** (34, 35, 36): saw lead; free spins adds bass drum, snare, closed hi-hat and claves; the bonus round adds vibraphone.
- **Pixel Jackpot** (37, 38, 39): square lead; free spins adds bass drum, snare and closed hi-hat; the bonus round adds marimba.

Counted from the .mid files: across the 12 machines, 7,230 notes of the base game versions are found note for note in the free spins
versions, which add 5,990 drum hits; every note of the free spins versions is found in the bonus round versions, which add
2,028 notes of colour. Each machine's three .ogg files carry the same LOOPSTART and LOOPLENGTH sample values.

So a game can switch from one state to the next at the same playback position (when free spins trigger, when the bonus starts, when it ends),
or play all three at once in sync and fade the upper layers in and out, and the melody and harmony carry straight on with no restart. Each
version is also a complete piece on its own. Layered music for game states is an old habit and is not claimed as new here; what this record adds
is that the shared notes are identical in the shipped files, and checked.

## One seed

Every track on the record, from the title to the last cue, states the `jackpot` theme in its own shape: three quick notes climbing like reels
stopping one by one, then the long fall home. The Old World Row (Pharaoh's Gold, Shogun's Fortune, Dragon Dynasty, Mount Olympus) turns on
`sands`, the Adventure Row (Pirate's Bounty, Safari Sun, Gold Rush, Lucky Clover) on `voyage`, the Night Row (Fairy Tale Castle, Haunted Manor,
Star Voyager, Pixel Jackpot) on `moonlight`; the four tables on `felt`; the title, the lobby, the cashier and the trigger cues on `reels`; the win cues
and the near miss on `payout`.

## The floor

### The Floor Opens

- 01. Jackpot Floor
- 02. The Casino Lobby
- 03. The Cashier's Cage

### The Old World Row

- 04. Pharaoh's Gold (Base Game)
- 05. Pharaoh's Gold (Free Spins)
- 06. Pharaoh's Gold (Bonus Round)
- 07. Shogun's Fortune (Base Game)
- 08. Shogun's Fortune (Free Spins)
- 09. Shogun's Fortune (Bonus Round)
- 10. Dragon Dynasty (Base Game)
- 11. Dragon Dynasty (Free Spins)
- 12. Dragon Dynasty (Bonus Round)
- 13. Mount Olympus (Base Game)
- 14. Mount Olympus (Free Spins)
- 15. Mount Olympus (Bonus Round)

### The Adventure Row

- 16. Pirate's Bounty (Base Game)
- 17. Pirate's Bounty (Free Spins)
- 18. Pirate's Bounty (Bonus Round)
- 19. Safari Sun (Base Game)
- 20. Safari Sun (Free Spins)
- 21. Safari Sun (Bonus Round)
- 22. Gold Rush (Base Game)
- 23. Gold Rush (Free Spins)
- 24. Gold Rush (Bonus Round)
- 25. Lucky Clover (Base Game)
- 26. Lucky Clover (Free Spins)
- 27. Lucky Clover (Bonus Round)

### The Night Row

- 28. Fairy Tale Castle (Base Game)
- 29. Fairy Tale Castle (Free Spins)
- 30. Fairy Tale Castle (Bonus Round)
- 31. Haunted Manor (Base Game)
- 32. Haunted Manor (Free Spins)
- 33. Haunted Manor (Bonus Round)
- 34. Star Voyager (Base Game)
- 35. Star Voyager (Free Spins)
- 36. Star Voyager (Bonus Round)
- 37. Pixel Jackpot (Base Game)
- 38. Pixel Jackpot (Free Spins)
- 39. Pixel Jackpot (Bonus Round)

### The Tables

- 40. The Poker Room
- 41. The Blackjack Table
- 42. The Roulette Wheel
- 43. The Baccarat Salon

### The Cues

- 44. Small Win
- 45. Big Win
- 46. Mega Win
- 47. Jackpot!
- 48. Near Miss
- 49. Free Spins Triggered
- 50. Bonus Round Triggered

## Loops

All 43 full pieces loop, the shortest for 68.6 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 7 cues (Small Win, Big Win, Mega Win, Jackpot!, Near Miss, Free Spins Triggered and Bonus Round Triggered) play once and do not loop. They have no percussion.

### Percussion

Every base game version has none. The free spins and bonus round versions carry their machine's own kit (listed above); of the other pieces, the
title, the lobby, the poker room and the blackjack table have percussion (Jackpot Floor: bass drum, snare and closed hi-hat; The Casino Lobby: bass drum, side stick and ride cymbal; The Poker Room: bass drum, side stick, pedal hi-hat and ride cymbal; The Blackjack Table: bass drum, snare, ride cymbal and cowbell),
and the cashier, the roulette wheel and the baccarat salon have none.

### Instruments

Every pitched part is one of 31 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

acoustic grand piano, celesta, vibraphone, marimba, dulcimer, harmonica, tango accordion, steel string guitar, acoustic bass, synth bass, violin, cello, orchestral harp, string ensemble, slow strings, choir aahs, trumpet, French horn, brass section, tenor sax, oboe, clarinet, flute, pan flute, shakuhachi, whistle, square lead, saw lead, banjo, shamisen and koto.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No game, film or casino cue is quoted anywhere on
this record, and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Jackpot Floor | Title screen | A# ionian | 120 | 1:30 | 264600 / 3704400 |
|  2 | The Casino Lobby | Lobby | F ionian | 104 | 1:44 | 305308 / 4274307 |
|  3 | The Cashier's Cage | Cashier / shop | C mixolydian | 96 | 1:53 | 330750 / 4630500 |
|  4 | Pharaoh's Gold (Base Game) | Base game | E harmonic minor | 112 | 1:41 | 283500 / 4158000 |
|  5 | Pharaoh's Gold (Free Spins) | Free spins | E harmonic minor | 112 | 1:41 | 283500 / 4158000 |
|  6 | Pharaoh's Gold (Bonus Round) | Bonus round | E harmonic minor | 112 | 1:41 | 283500 / 4158000 |
|  7 | Shogun's Fortune (Base Game) | Base game | A phrygian | 104 | 1:48 | 305308 / 4477846 |
|  8 | Shogun's Fortune (Free Spins) | Free spins | A phrygian | 104 | 1:48 | 305308 / 4477846 |
|  9 | Shogun's Fortune (Bonus Round) | Bonus round | A phrygian | 104 | 1:48 | 305308 / 4477846 |
| 10 | Dragon Dynasty (Base Game) | Base game | G ionian | 116 | 1:37 | 273724 / 4014621 |
| 11 | Dragon Dynasty (Free Spins) | Free spins | G ionian | 116 | 1:37 | 273724 / 4014621 |
| 12 | Dragon Dynasty (Bonus Round) | Bonus round | G ionian | 116 | 1:37 | 273724 / 4014621 |
| 13 | Mount Olympus (Base Game) | Base game | F lydian | 100 | 1:53 | 317520 / 4656960 |
| 14 | Mount Olympus (Free Spins) | Free spins | F lydian | 100 | 1:53 | 317520 / 4656960 |
| 15 | Mount Olympus (Bonus Round) | Bonus round | F lydian | 100 | 1:53 | 317520 / 4656960 |
| 16 | Pirate's Bounty (Base Game) | Base game | D dorian | 120 | 1:30 | 264600 / 3704400 |
| 17 | Pirate's Bounty (Free Spins) | Free spins | D dorian | 120 | 1:30 | 264600 / 3704400 |
| 18 | Pirate's Bounty (Bonus Round) | Bonus round | D dorian | 120 | 1:30 | 264600 / 3704400 |
| 19 | Safari Sun (Base Game) | Base game | A mixolydian | 118 | 1:32 | 269085 / 3767186 |
| 20 | Safari Sun (Free Spins) | Free spins | A mixolydian | 118 | 1:32 | 269085 / 3767186 |
| 21 | Safari Sun (Bonus Round) | Bonus round | A mixolydian | 118 | 1:32 | 269085 / 3767186 |
| 22 | Gold Rush (Base Game) | Base game | G mixolydian | 126 | 1:26 | 252000 / 3528000 |
| 23 | Gold Rush (Free Spins) | Free spins | G mixolydian | 126 | 1:26 | 252000 / 3528000 |
| 24 | Gold Rush (Bonus Round) | Bonus round | G mixolydian | 126 | 1:26 | 252000 / 3528000 |
| 25 | Lucky Clover (Base Game) | Base game | A dorian | 132 | 1:16 | 240545 / 3127091 |
| 26 | Lucky Clover (Free Spins) | Free spins | A dorian | 132 | 1:16 | 240545 / 3127091 |
| 27 | Lucky Clover (Bonus Round) | Bonus round | A dorian | 132 | 1:16 | 240545 / 3127091 |
| 28 | Fairy Tale Castle (Base Game) | Base game | D lydian | 108 | 1:40 | 294000 / 4116000 |
| 29 | Fairy Tale Castle (Free Spins) | Free spins | D lydian | 108 | 1:40 | 294000 / 4116000 |
| 30 | Fairy Tale Castle (Bonus Round) | Bonus round | D lydian | 108 | 1:40 | 294000 / 4116000 |
| 31 | Haunted Manor (Base Game) | Base game | D harmonic minor | 96 | 1:53 | 330750 / 4630500 |
| 32 | Haunted Manor (Free Spins) | Free spins | D harmonic minor | 96 | 1:53 | 330750 / 4630500 |
| 33 | Haunted Manor (Bonus Round) | Bonus round | D harmonic minor | 96 | 1:53 | 330750 / 4630500 |
| 34 | Star Voyager (Base Game) | Base game | C# aeolian | 110 | 1:38 | 288655 / 4041163 |
| 35 | Star Voyager (Free Spins) | Free spins | C# aeolian | 110 | 1:38 | 288655 / 4041163 |
| 36 | Star Voyager (Bonus Round) | Bonus round | C# aeolian | 110 | 1:38 | 288655 / 4041163 |
| 37 | Pixel Jackpot (Base Game) | Base game | C ionian | 140 | 1:14 | 226800 / 3024000 |
| 38 | Pixel Jackpot (Free Spins) | Free spins | C ionian | 140 | 1:14 | 226800 / 3024000 |
| 39 | Pixel Jackpot (Bonus Round) | Bonus round | C ionian | 140 | 1:14 | 226800 / 3024000 |
| 40 | The Poker Room | Table game | E dorian | 92 | 1:57 | 345130 / 4831827 |
| 41 | The Blackjack Table | Table game | A# mixolydian | 112 | 1:36 | 283500 / 3969000 |
| 42 | The Roulette Wheel | Table game | A harmonic minor | 132 | 1:15 | 240545 / 3066955 |
| 43 | The Baccarat Salon | Table game | D# ionian | 88 | 2:03 | 360818 / 5051455 |
| 44 | Small Win | Win | C ionian | 132 | 0:16 | one-shot |
| 45 | Big Win | Big win | D ionian | 120 | 0:14 | one-shot |
| 46 | Mega Win | Mega win | E lydian | 116 | 0:14 | one-shot |
| 47 | Jackpot! | Jackpot | F ionian | 112 | 0:13 | one-shot |
| 48 | Near Miss | Near miss | D aeolian | 84 | 0:17 | one-shot |
| 49 | Free Spins Triggered | Free spins start | G mixolydian | 128 | 0:15 | one-shot |
| 50 | Bonus Round Triggered | Bonus round start | A lydian | 124 | 0:11 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`jackpot` climbs three quick notes and falls home: every track.
`reels` climbs three even steps and drops: the title, the lobby, the cashier and the trigger cues.
`sands` sinks two steps and climbs back: the Old World Row.
`voyage` jumps, checks and walks on up: the Adventure Row.
`moonlight` drops twice, each half taken back: the Night Row.
`felt` steps back and a third forward, twice: the four tables.
`payout` climbs and settles on a held note: the win cues and the near miss.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `jackpot` | The Jackpot | the jackpot: up a third, up a third, down a step, down a fourth; ends where it began | Three quick notes climbing like reels stopping one by one, then the long fall home. Stated in its own shape in every track, from the title to the last cue. |
| `reels` | The Reels | the reels: up a step, up a step, up a step, down a third; ends a step up | The spin itself: three even steps up and a drop. The title, the lobby, the cashier and the trigger cues. |
| `sands` | The Sands | the sands: down a step, down a step, up a third, down a step; ends a step down | The Old World Row (Pharaoh's Gold, Shogun's Fortune, Dragon Dynasty, Mount Olympus): a long note sinking two steps and climbing back. |
| `voyage` | The Voyage | the voyage: up a third, down a step, up a step, up a step; ends a fourth up | The Adventure Row (Pirate's Bounty, Safari Sun, Gold Rush, Lucky Clover): a jump, a check, and a walk on up the road. |
| `moonlight` | The Moonlight | the moonlight: down a third, up a step, down a third, up a step; ends a third down | The Night Row (Fairy Tale Castle, Haunted Manor, Star Voyager, Pixel Jackpot): two drops, each half taken back. |
| `felt` | The Felt | the felt: down a step, up a third, down a step, up a third; ends a third up | The Tables (poker, blackjack, roulette, baccarat): a dotted step back and a third forward, twice. |
| `payout` | The Payout | the payout: up a third, up a step, up a step, down a step; ends a fourth up | The wins: a third, two steps up and a held note settling. The four win cues and the near miss. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 43 loops the last
   chord is the chord the loop restarts on.
2. **Rendered to loop.** Each track is rendered *past* its loop end, and that decay tail is summed
   back over the head of the loop. The reverb carries across the join instead of being cut at it.

## Engine notes

**RPG Maker MV / MZ** — copy the `.ogg` files into `audio/bgm/`. The loop tags are read
automatically; no plugin and no configuration. Stingers belong in `audio/me/` (victory, defeat)
or `audio/se/`.

**Godot 4** — select the `.ogg`, and in the Import dock tick **Loop** and set **Loop Offset** to the
LOOPSTART figure above divided by 44100 (Godot counts in seconds), then press **Reimport**. Each file
ends exactly at its loop end, so there is no loop-end field to fill.

**Unity** — set the clip to *Streaming* for the long tracks and *Decompress On Load* for the
stingers. Unity has no native loop-point field, so either trim to the loop region or use the
sample values above with a scripted `AudioSource.timeSamples` jump.

**GameMaker** — drop the `.ogg` in as an audio asset. Use the LOOPSTART value with
`audio_sound_loop_start()` (GameMaker counts in seconds; divide by 44100).

**Anything else** — the `.mid` files are plain Standard MIDI Format 1 and will open in any DAW
or tracker.

## How this was verified

No claim here is decorative. The pack ships with the reports that produced these numbers.

| | |
| --- | --- |
| Theory checks | **894 passed, 0 failed** across 50 tracks |
| Audio checks | **579 passed, 0 failed** |
| Distinct keys | 23 |
| Tempo range | 84–140 BPM |
| Instrument palette | 31 instruments across the whole album |
| Slots covered | 50 |
| Theme statements | 7191 across the album |
| Development forms | head, prime, inversion, retrograde, contraction, retrogradeInversion, inversion+expansion, expansion, retrograde+expansion, prime+expansion, retrogradeInversion+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **Pharaoh's Gold (Bonus Round)**, **Pharaoh's Gold (Base Game)**, **Pharaoh's Gold (Free Spins)**, **Jackpot Floor** and **The Poker Room**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/jackpot-floor>

This record is sold on its machines: 12 slot machines in a base game, a free spins and a bonus round version that share every note of the layer
below. The five free tracks are "Pharaoh's Gold" in all three versions (one whole machine: open the three .mid files and compare the lead, pad,
bass and counter parts), "Jackpot Floor" (the title) and "The Poker Room" (a table game).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
