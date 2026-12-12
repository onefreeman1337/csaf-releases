# Hedgewitch: A Cozy Witch Life Sim Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Hedgewitch: A Cozy Witch Life Sim Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-12


---

# HEDGEWITCH — A COZY WITCH LIFE SIM SCORE
### 45 tracks, 75:28

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 45 tracks across 45 slots, written in
one musical language from one family of 10 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **4,284** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **45 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **45 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Day and night: 12 places

Every place on this record comes in two takes: a DAY take and a NIGHT take. That is 24 of the 40 full pieces.
Each place has its own lead instrument by day, its own night voice and its own moonlight colour:

- The Cottage: 02 (day, recorder), 03 (night, music box, with celesta as the moonlight colour)
- The Herb Garden: 04 (day, flute), 05 (night, kalimba, with pizzicato strings as the moonlight colour)
- The Potion Shop: 06 (day, harpsichord), 07 (night, dulcimer, with kalimba as the moonlight colour)
- The Brewing Table: 08 (day, marimba), 09 (night, vibraphone, with celesta as the moonlight colour)
- The Village Square: 10 (day, tango accordion), 11 (night, clarinet, with tubular bells as the moonlight colour)
- Market Day: 12 (day, violin), 13 (night, nylon string guitar, with dulcimer as the moonlight colour)
- The Library Tower: 14 (day, English horn), 15 (night, vibraphone, with music box as the moonlight colour)
- The Familiar's Nook: 16 (day, clarinet), 17 (night, kalimba, with vibraphone as the moonlight colour)
- The Forest Path: 18 (day, oboe), 19 (night, ocarina, with orchestral harp as the moonlight colour)
- The Mushroom Ring: 20 (day, celesta), 21 (night, kalimba, with pizzicato strings as the moonlight colour)
- The Moonlit Grove: 22 (day, pan flute), 23 (night, ocarina, with tubular bells as the moonlight colour)
- The Coven Meeting: 24 (day, blown bottle), 25 (night, dulcimer, with celesta as the moonlight colour)

The two takes of a place share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points.

- The DAY take has soft hand percussion (parts `drum` and `kit`) and no colour part.
- The NIGHT take holds every pitched note of the day take at the same time, pitch and length, part by part (lead, pad, bass and counter-line).
  Its lead is played on the place's night voice instead, a string ensemble pad becomes slow strings, every note is played softer
  (velocity x 0.82), the hand percussion is gone, and a moonlight colour part (part `colour`) enters in the second and third loop sections.

Counted from the .mid files: across the 12 places, 7,298 pitched notes of the day takes are found note for note in the night takes;
the day takes carry 3,605 percussion notes the night takes drop, and the night takes add 584 moonlight notes. The two .ogg
files of a place carry the same LOOPSTART and LOOPLENGTH sample values.

So a game can switch from the day take to the night take at the same playback position when the sun goes down, or play both at once and
crossfade, and the melody and harmony carry straight on with no restart. Each take is also a complete piece on its own. Day and night music
is common practice in life sims and is not claimed as new here; what this record adds is that the shared notes are identical in the shipped
files, checked.

## The year and the story

6 full pieces score the year: Spring Sowing, Midsummer, Harvest Moon, Winter Hearth, Rainy Day and First Snow. 9 more score the story of a witch's life: The Witch's Lesson, Broom Flight, The Lantern Festival, A Gentle Scuffle, The Curse, Breaking the Curse, The Lost Familiar, Moonlit Lullaby and Home Again.
Each is one track.

## One seed

Every track on the record, from the title to the last jingle, states the `hedgewitch` theme in its own shape: a small step, a reach up a fourth
and two thirds home. The places each turn on a cell of their own: `sprig` (the cottage, the herb garden), `kettle` (the potion shop, the
brewing table), `basket` (the village square, market day), `quill` (the library tower), `pawprint` (the familiar's nook), `toadstool` (the
forest path, the mushroom ring), `moth` (the moonlit grove) and `spiral` (the coven meeting). `broom` lifts the title, the broom flight and the
scuffle.

## The record

### I. Home

- 01. Hedgewitch
- 02. The Cottage (Day)
- 03. The Cottage (Night)
- 04. The Herb Garden (Day)
- 05. The Herb Garden (Night)
- 06. The Potion Shop (Day)
- 07. The Potion Shop (Night)
- 08. The Brewing Table (Day)
- 09. The Brewing Table (Night)

### II. The Village

- 10. The Village Square (Day)
- 11. The Village Square (Night)
- 12. Market Day (Day)
- 13. Market Day (Night)
- 14. The Library Tower (Day)
- 15. The Library Tower (Night)
- 16. The Familiar's Nook (Day)
- 17. The Familiar's Nook (Night)

### III. The Wild

- 18. The Forest Path (Day)
- 19. The Forest Path (Night)
- 20. The Mushroom Ring (Day)
- 21. The Mushroom Ring (Night)
- 22. The Moonlit Grove (Day)
- 23. The Moonlit Grove (Night)
- 24. The Coven Meeting (Day)
- 25. The Coven Meeting (Night)

### IV. The Year

- 26. Spring Sowing
- 27. Midsummer
- 28. Harvest Moon
- 29. Winter Hearth
- 30. Rainy Day
- 31. First Snow

### V. The Story

- 32. The Witch's Lesson
- 33. Broom Flight
- 34. The Lantern Festival
- 35. A Gentle Scuffle
- 36. The Curse
- 37. Breaking the Curse
- 38. The Lost Familiar
- 39. Moonlit Lullaby
- 40. Home Again

### The Jingles

- 41. Brew Success
- 42. Brew Fail
- 43. Spell Learned
- 44. Delivery Done
- 45. New Day

## Loops

All 40 full pieces loop, the shortest for 67.8 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 5 jingles (Brew Success, Brew Fail, Spell Learned, Delivery Done and New Day) play once and do not loop. They have no percussion.

### Percussion

Only the day takes and Hedgewitch, Midsummer, Broom Flight, The Lantern Festival, A Gentle Scuffle and Breaking the Curse have percussion; every night take has none. Each place's day take
has its own hand percussion (counted from the .mid files):

- Hedgewitch: bass drum, tambourine and open triangle.
- The Cottage (Day): maracas, claves and low wood block.
- The Herb Garden (Day): low conga, maracas and open triangle.
- The Potion Shop (Day): tambourine, claves and low wood block.
- The Brewing Table (Day): high bongo, low bongo and maracas.
- The Village Square (Day): bass drum, side stick and tambourine.
- Market Day (Day): tambourine, open high conga and low conga.
- The Library Tower (Day): claves, low wood block and open triangle.
- The Familiar's Nook (Day): low bongo, maracas and high wood block.
- The Forest Path (Day): low conga, maracas and claves.
- The Mushroom Ring (Day): high wood block, low wood block and open triangle.
- The Moonlit Grove (Day): low floor tom, maracas and open triangle.
- The Coven Meeting (Day): tambourine, high bongo and low conga.
- Midsummer: bass drum, hand clap and tambourine.
- Broom Flight: bass drum, side stick and closed hi-hat.
- The Lantern Festival: bass drum, hand clap and tambourine.
- A Gentle Scuffle: bass drum, snare and closed hi-hat.
- Breaking the Curse: snare, low floor tom and low tom.

### Instruments

Every pitched part is one of 30 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

recorder, flute, harpsichord, marimba, tango accordion, violin, oboe, celesta, pan flute, English horn, clarinet, blown bottle, music box, kalimba, vibraphone, ocarina, nylon string guitar, dulcimer, orchestral harp, voice oohs, string ensemble, slow strings, choir aahs, acoustic bass, viola, cello, bassoon, French horn, tubular bells and pizzicato strings.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No game or film cue is quoted anywhere on this record,
and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Hedgewitch | Title / main theme | D ionian | 96 | 1:53 | 330750 / 4630500 |
|  2 | The Cottage (Day) | Place (day) | F ionian | 88 | 1:55 | 360818 / 4690637 |
|  3 | The Cottage (Night) | Place (night) | F ionian | 88 | 1:55 | 360818 / 4690637 |
|  4 | The Herb Garden (Day) | Place (day) | G lydian | 100 | 1:48 | 317520 / 4445280 |
|  5 | The Herb Garden (Night) | Place (night) | G lydian | 100 | 1:48 | 317520 / 4445280 |
|  6 | The Potion Shop (Day) | Place (day) | A dorian | 108 | 1:40 | 294000 / 4116000 |
|  7 | The Potion Shop (Night) | Place (night) | A dorian | 108 | 1:40 | 294000 / 4116000 |
|  8 | The Brewing Table (Day) | Place (day) | C mixolydian | 112 | 1:36 | 283500 / 3969000 |
|  9 | The Brewing Table (Night) | Place (night) | C mixolydian | 112 | 1:36 | 283500 / 3969000 |
| 10 | The Village Square (Day) | Place (day) | D ionian | 104 | 1:37 | 305308 / 3969000 |
| 11 | The Village Square (Night) | Place (night) | D ionian | 104 | 1:37 | 305308 / 3969000 |
| 12 | Market Day (Day) | Place (day) | G mixolydian | 116 | 1:33 | 273724 / 3832138 |
| 13 | Market Day (Night) | Place (night) | G mixolydian | 116 | 1:33 | 273724 / 3832138 |
| 14 | The Library Tower (Day) | Place (day) | E aeolian | 80 | 2:15 | 396900 / 5556600 |
| 15 | The Library Tower (Night) | Place (night) | E aeolian | 80 | 2:15 | 396900 / 5556600 |
| 16 | The Familiar's Nook (Day) | Place (day) | C ionian | 92 | 1:48 | 345130 / 4400413 |
| 17 | The Familiar's Nook (Night) | Place (night) | C ionian | 92 | 1:48 | 345130 / 4400413 |
| 18 | The Forest Path (Day) | Place (day) | D dorian | 96 | 1:53 | 330750 / 4630500 |
| 19 | The Forest Path (Night) | Place (night) | D dorian | 96 | 1:53 | 330750 / 4630500 |
| 20 | The Mushroom Ring (Day) | Place (day) | F lydian | 108 | 1:32 | 294000 / 3748500 |
| 21 | The Mushroom Ring (Night) | Place (night) | F lydian | 108 | 1:32 | 294000 / 3748500 |
| 22 | The Moonlit Grove (Day) | Place (day) | B aeolian | 76 | 2:28 | 417789 / 6127579 |
| 23 | The Moonlit Grove (Night) | Place (night) | B aeolian | 76 | 2:28 | 417789 / 6127579 |
| 24 | The Coven Meeting (Day) | Place (day) | E harmonic minor | 100 | 1:53 | 317520 / 4656960 |
| 25 | The Coven Meeting (Night) | Place (night) | E harmonic minor | 100 | 1:53 | 317520 / 4656960 |
| 26 | Spring Sowing | Spring | G ionian | 104 | 1:44 | 305308 / 4274307 |
| 27 | Midsummer | Summer | D mixolydian | 120 | 1:30 | 264600 / 3704400 |
| 28 | Harvest Moon | Autumn | A dorian | 92 | 1:55 | 345130 / 4745544 |
| 29 | Winter Hearth | Winter | E ionian | 76 | 2:13 | 417789 / 5431264 |
| 30 | Rainy Day | Rain | F# aeolian | 80 | 2:21 | 396900 / 5821200 |
| 31 | First Snow | Snow | C lydian | 84 | 2:09 | 378000 / 5292000 |
| 32 | The Witch's Lesson | Lesson | F ionian | 96 | 1:53 | 330750 / 4630500 |
| 33 | Broom Flight | World map | D lydian | 128 | 1:24 | 248063 / 3472875 |
| 34 | The Lantern Festival | Festival | C mixolydian | 112 | 1:30 | 283500 / 3685500 |
| 35 | A Gentle Scuffle | Battle | E dorian | 138 | 1:13 | 230087 / 2991130 |
| 36 | The Curse | The curse | C# phrygian | 84 | 2:14 | 378000 / 5544000 |
| 37 | Breaking the Curse | Curse boss | D harmonic minor | 132 | 1:24 | 240545 / 3447819 |
| 38 | The Lost Familiar | Sorrow | G aeolian | 72 | 2:18 | 441000 / 5622750 |
| 39 | Moonlit Lullaby | Lullaby | A ionian | 72 | 2:28 | 441000 / 6063750 |
| 40 | Home Again | Credits | D ionian | 88 | 2:03 | 360818 / 5051455 |
| 41 | Brew Success | Brew success | G ionian | 120 | 0:15 | one-shot |
| 42 | Brew Fail | Brew fail | E aeolian | 96 | 0:16 | one-shot |
| 43 | Spell Learned | Spell learned | F ionian | 100 | 0:19 | one-shot |
| 44 | Delivery Done | Delivery done | C ionian | 120 | 0:17 | one-shot |
| 45 | New Day | New day | D ionian | 84 | 0:18 | one-shot |

## The theme family

Everything here grows from **10 themes written in code**, one seed and nine cells beside it:
`hedgewitch` steps up, reaches a fourth and comes home in two thirds: the witch's own tune, on every track.
`sprig` climbs a third and a step and settles back: the cottage, the herb garden, spring, the winter hearth and the new day.
`kettle` bubbles round a neighbour note and lifts: the potion shop, the brewing table and the brew success.
`basket` skips up in thirds and ends a step higher: the village square, market day, midsummer, the lantern festival and the delivery.
`quill` reaches a fourth and writes a small flourish: the library tower, the lesson, the first snow and the spell learned.
`pawprint` pads up and hops back down: the familiar's nook and the lost familiar.
`toadstool` dips and climbs two thirds under the trees: the forest path and the mushroom ring.
`moth` drifts down and lifts toward the lamp: the moonlit grove, the harvest moon, the rainy day and the lullaby.
`spiral` turns three steps down and reaches home: the coven meeting, the curse, the curse broken and the brew that fails.
`broom` climbs three steps and dips on the wind: the title, the broom flight and the scuffle.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `hedgewitch` | The Hedgewitch | the hedgewitch: up a step, up a fourth, down a third, down a third; ends where it began | The witch's own tune: a small step, a reach up a fourth and two thirds home. Stated in its own shape in every track, from the title to the last jingle. |
| `kettle` | The Kettle | the kettle: up a step, down a step, up a third, down a step; ends a step up | Something bubbling: a neighbour note, a lift and a settle, in even short notes. The potion shop, the brewing table and the brew jingle. |
| `sprig` | The Sprig | the sprig: up a third, up a step, down a step, down a step; ends a step up | Green things growing: a third up, a step higher and two steps back. The cottage, the herb garden, spring, winter by the fire and the new day. |
| `moth` | The Moth | the moth: down a third, down a step, up a fourth, down a step; ends a step down | Night air: a drift down, a lift toward the lamp and a step away. The moonlit grove, the harvest moon, the rainy day and the lullaby. |
| `spiral` | The Spiral | the spiral: down a step, down a step, down a step, up a fourth; ends where it began | A spell turning: three steps down and one reach back to the start. The coven, the curse, the curse broken and the brew that fails. |
| `pawprint` | The Pawprint | the pawprint: up a step, up a third, down a step, down a third; ends where it began | The familiar: a padding climb and a hop back down. The familiar's nook and the lost familiar. |
| `toadstool` | The Toadstool | the toadstool: down a step, up a third, up a third, down a step; ends a third up | The wood: a dip and two thirds upward under the trees. The forest path and the mushroom ring. |
| `quill` | The Quill | the quill: up a fourth, down a third, up a step, down a step; ends a step up | Writing a spell down: a fourth up, a third back and a small flourish. The library tower, the lesson, the first snow and the spell learned. |
| `basket` | The Basket | the basket: up a third, down a step, up a third, down a third; ends a step up | Errands and company: a skipping figure that ends a step higher. The village square, market day, midsummer, the lantern festival and the delivery. |
| `broom` | The Broom | the broom: up a step, up a step, up a step, down a third; ends a step up | Lifting off: three steps climbing and a dip as the wind takes it. The title, the broom flight and the scuffle. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 40 loops the last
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
| Theory checks | **808 passed, 0 failed** across 45 tracks |
| Audio checks | **525 passed, 0 failed** |
| Distinct keys | 23 |
| Tempo range | 72–138 BPM |
| Instrument palette | 31 instruments across the whole album |
| Slots covered | 45 |
| Theme statements | 4284 across the album |
| Development forms | prime, retrograde, head, inversion, contraction, retrogradeInversion, inversion+expansion, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free four-track preview** — **The Potion Shop (Day)**, **The Potion Shop (Night)**, **A Gentle Scuffle** and **Breaking the Curse**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/hedgewitch>

This record is sold on its places: 12 places in a day take and a night take that share every pitched note of the day take. The four
free tracks are "The Potion Shop (Day)" and "The Potion Shop (Night)" (one whole place: open the two .mid files and compare the lead, pad, bass
and counter parts), "A Gentle Scuffle" and "Breaking the Curse".

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
