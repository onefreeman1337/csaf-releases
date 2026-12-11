# Townbell: An RPG Town Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Townbell: An RPG Town Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-11


---

# TOWNBELL — AN RPG TOWN SCORE
### 49 tracks, 90:37

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 49 tracks across 49 slots, written in
one musical language from one family of 9 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **7,485** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **49 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **49 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Day, night and festival: 12 towns

Every town on this record comes in three versions: a DAY version, a NIGHT version and a FESTIVAL version. That is 36 of the 46 full pieces.
Each town has its own lead instrument by day, its own night voice and its own festival colour and percussion:

- The Harbour Town: 02 (day, tango accordion), 03 (night, clarinet), 04 (festival, adds violin and percussion)
- The Oasis: 05 (day, English horn), 06 (night, nylon string guitar), 07 (festival, adds nylon string guitar and percussion)
- The Snow Village: 08 (day, celesta), 09 (night, music box), 10 (festival, adds tubular bells and percussion)
- The Mining Town: 11 (day, French horn), 12 (night, clarinet), 13 (festival, adds brass section and percussion)
- The Royal Capital: 14 (day, trumpet), 15 (night, clarinet), 16 (festival, adds brass section and percussion)
- The Forest Village: 17 (day, recorder), 18 (night, kalimba), 19 (festival, adds pizzicato strings and percussion)
- The Swamp Hamlet: 20 (day, harmonica), 21 (night, nylon string guitar), 22 (festival, adds banjo and percussion)
- The Sky Port: 23 (day, flute), 24 (night, vibraphone), 25 (festival, adds brass section and percussion)
- The Underground City: 26 (day, marimba), 27 (night, kalimba), 28 (festival, adds tubular bells and percussion)
- The Mountain Monastery: 29 (day, pan flute), 30 (night, ocarina), 31 (festival, adds tubular bells and percussion)
- The Frontier Fort: 32 (day, violin), 33 (night, ocarina), 34 (festival, adds banjo and percussion)
- The Ruined Town: 35 (day, oboe), 36 (night, vibraphone), 37 (festival, adds orchestral harp and percussion)

The three versions of a town share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points.

- The NIGHT version holds every note of the day version at the same time, pitch and length, part by part (lead, pad, bass and counter-line). Its
  lead is played on the town's night voice instead, a string ensemble pad becomes slow strings, and every note is played softer (velocity x 0.82).
- The FESTIVAL version holds every note of the day version at the same time, pitch, length and velocity, and adds two things: a percussion part
  (parts `drum` and `kit`, from the first loop section) and a colour part (part `colour`, from the second). Nothing else changes.

Counted from the .mid files: across the 12 towns, 7,271 notes of the day versions are found note for note in the night versions and
7,271 in the festival versions, and the festivals add 4,255 notes of percussion and colour. The three .ogg files of a town carry the
same LOOPSTART and LOOPLENGTH sample values.

So a game can switch from one version to another at the same playback position (when night falls, or the festival starts), or play two at once
and crossfade, and the melody and harmony carry straight on with no restart. Each version is also a complete piece on its own. Day and night
town music is common practice in RPGs and is not claimed as new here; what this record adds is the festival version on the same grid, and that
the shared notes are identical in the shipped files, checked.

## Inside the walls

9 more full pieces score the places a player walks into: The Inn, The Item Shop, The Smithy, The Guild Hall, The Church, The Castle Hall, The Night Market, The Town Under Attack and Homecoming. Each is one track.

## One seed

Every track on the record, from the title to the last cue, states the `townbell` theme in its own shape: a triad rung upward, a step back and a
fourth home, the bell in every square of the world. The towns each turn on a cell of their own region: `tide` (the Harbour Town, the Sky Port),
`dune` (the Oasis, the Frontier Fort), `frost` (the Snow Village, the Mountain Monastery), `forge` (the Mining Town, the Underground City, the smithy),
`crown` (the title, the Royal Capital, the guild hall, the castle hall), `glade` (the Forest Village, the Swamp Hamlet), `hearth` (the inn, the church,
the homecoming) and `lantern` (the item shop, the night market). The Ruined Town and the town under attack turn on the townbell itself.

## The world

### I. The Coast and the Sands

- 01. Townbell
- 02. The Harbour Town (Day)
- 03. The Harbour Town (Night)
- 04. The Harbour Town (Festival)
- 05. The Oasis (Day)
- 06. The Oasis (Night)
- 07. The Oasis (Festival)

### II. The Cold North

- 08. The Snow Village (Day)
- 09. The Snow Village (Night)
- 10. The Snow Village (Festival)
- 11. The Mining Town (Day)
- 12. The Mining Town (Night)
- 13. The Mining Town (Festival)

### III. The Heartland

- 14. The Royal Capital (Day)
- 15. The Royal Capital (Night)
- 16. The Royal Capital (Festival)
- 17. The Forest Village (Day)
- 18. The Forest Village (Night)
- 19. The Forest Village (Festival)
- 20. The Swamp Hamlet (Day)
- 21. The Swamp Hamlet (Night)
- 22. The Swamp Hamlet (Festival)

### IV. The Heights and the Deep

- 23. The Sky Port (Day)
- 24. The Sky Port (Night)
- 25. The Sky Port (Festival)
- 26. The Underground City (Day)
- 27. The Underground City (Night)
- 28. The Underground City (Festival)
- 29. The Mountain Monastery (Day)
- 30. The Mountain Monastery (Night)
- 31. The Mountain Monastery (Festival)

### V. The Edges of the Map

- 32. The Frontier Fort (Day)
- 33. The Frontier Fort (Night)
- 34. The Frontier Fort (Festival)
- 35. The Ruined Town (Day)
- 36. The Ruined Town (Night)
- 37. The Ruined Town (Festival)

### VI. Inside the Walls

- 38. The Inn
- 39. The Item Shop
- 40. The Smithy
- 41. The Guild Hall
- 42. The Church
- 43. The Castle Hall
- 44. The Night Market
- 45. The Town Under Attack
- 46. Homecoming

### The Cues

- 47. Inn Rest
- 48. Purchase
- 49. Town Bell

## Loops

All 46 full pieces loop, the shortest for 71.7 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 3 cues (Inn Rest, Purchase and Town Bell) play once and do not loop. They have no percussion.

### Percussion

Only the festival versions and Townbell, The Smithy, The Night Market and The Town Under Attack have percussion; every day and night version has none. Each town's festival
has its own kit (counted from the .mid files):

- Townbell: bass drum and snare.
- The Harbour Town (Festival): bass drum, hand clap and tambourine.
- The Oasis (Festival): tambourine, high bongo and low conga.
- The Snow Village (Festival): bass drum, tambourine and open triangle.
- The Mining Town (Festival): bass drum, snare, cowbell and high wood block.
- The Royal Capital (Festival): bass drum and snare.
- The Forest Village (Festival): claves, high wood block and low wood block.
- The Swamp Hamlet (Festival): side stick, low conga and maracas.
- The Sky Port (Festival): bass drum, snare and closed hi-hat.
- The Underground City (Festival): side stick, low floor tom, low tom and low-mid tom.
- The Mountain Monastery (Festival): high wood block, low wood block and open triangle.
- The Frontier Fort (Festival): bass drum, snare and tambourine.
- The Ruined Town (Festival): low floor tom, tambourine and open triangle.
- The Smithy: bass drum, snare and cowbell.
- The Night Market: high bongo, low bongo, open high conga and low conga.
- The Town Under Attack: bass drum, snare and closed hi-hat.

### Instruments

Every pitched part is one of 31 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

tango accordion, English horn, celesta, French horn, trumpet, recorder, harmonica, flute, marimba, pan flute, violin, oboe, clarinet, nylon string guitar, music box, cello, ocarina, kalimba, vibraphone, string ensemble, slow strings, orchestral harp, voice oohs, acoustic bass, pizzicato strings, tuba, viola, bassoon, tubular bells, brass section and banjo.

The `.mid` files are the real sources: load them into your own instruments to replace any part. No game or film cue is quoted anywhere on this record,
and no traditional tune is used; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Townbell | Title / main theme | C ionian | 92 | 1:57 | 345130 / 4831827 |
|  2 | The Harbour Town (Day) | Town (day) | D mixolydian | 96 | 1:49 | 330750 / 4465125 |
|  3 | The Harbour Town (Night) | Town (night) | D mixolydian | 96 | 1:49 | 330750 / 4465125 |
|  4 | The Harbour Town (Festival) | Town (festival) | D mixolydian | 96 | 1:49 | 330750 / 4465125 |
|  5 | The Oasis (Day) | Town (day) | E harmonic minor | 104 | 1:48 | 305308 / 4477846 |
|  6 | The Oasis (Night) | Town (night) | E harmonic minor | 104 | 1:48 | 305308 / 4477846 |
|  7 | The Oasis (Festival) | Town (festival) | E harmonic minor | 104 | 1:48 | 305308 / 4477846 |
|  8 | The Snow Village (Day) | Town (day) | F lydian | 84 | 2:11 | 378000 / 5386500 |
|  9 | The Snow Village (Night) | Town (night) | F lydian | 84 | 2:11 | 378000 / 5386500 |
| 10 | The Snow Village (Festival) | Town (festival) | F lydian | 84 | 2:11 | 378000 / 5386500 |
| 11 | The Mining Town (Day) | Town (day) | C dorian | 108 | 1:40 | 294000 / 4116000 |
| 12 | The Mining Town (Night) | Town (night) | C dorian | 108 | 1:40 | 294000 / 4116000 |
| 13 | The Mining Town (Festival) | Town (festival) | C dorian | 108 | 1:40 | 294000 / 4116000 |
| 14 | The Royal Capital (Day) | Town (day) | A# ionian | 100 | 1:48 | 317520 / 4445280 |
| 15 | The Royal Capital (Night) | Town (night) | A# ionian | 100 | 1:48 | 317520 / 4445280 |
| 16 | The Royal Capital (Festival) | Town (festival) | A# ionian | 100 | 1:48 | 317520 / 4445280 |
| 17 | The Forest Village (Day) | Town (day) | G ionian | 92 | 1:53 | 345130 / 4659261 |
| 18 | The Forest Village (Night) | Town (night) | G ionian | 92 | 1:53 | 345130 / 4659261 |
| 19 | The Forest Village (Festival) | Town (festival) | G ionian | 92 | 1:53 | 345130 / 4659261 |
| 20 | The Swamp Hamlet (Day) | Town (day) | D aeolian | 80 | 2:15 | 396900 / 5556600 |
| 21 | The Swamp Hamlet (Night) | Town (night) | D aeolian | 80 | 2:15 | 396900 / 5556600 |
| 22 | The Swamp Hamlet (Festival) | Town (festival) | D aeolian | 80 | 2:15 | 396900 / 5556600 |
| 23 | The Sky Port (Day) | Town (day) | D lydian | 112 | 1:36 | 283500 / 3969000 |
| 24 | The Sky Port (Night) | Town (night) | D lydian | 112 | 1:36 | 283500 / 3969000 |
| 25 | The Sky Port (Festival) | Town (festival) | D lydian | 112 | 1:36 | 283500 / 3969000 |
| 26 | The Underground City (Day) | Town (day) | E phrygian | 96 | 1:53 | 330750 / 4630500 |
| 27 | The Underground City (Night) | Town (night) | E phrygian | 96 | 1:53 | 330750 / 4630500 |
| 28 | The Underground City (Festival) | Town (festival) | E phrygian | 96 | 1:53 | 330750 / 4630500 |
| 29 | The Mountain Monastery (Day) | Town (day) | A dorian | 76 | 2:28 | 417789 / 6127579 |
| 30 | The Mountain Monastery (Night) | Town (night) | A dorian | 76 | 2:28 | 417789 / 6127579 |
| 31 | The Mountain Monastery (Festival) | Town (festival) | A dorian | 76 | 2:28 | 417789 / 6127579 |
| 32 | The Frontier Fort (Day) | Town (day) | G mixolydian | 116 | 1:37 | 273724 / 4014621 |
| 33 | The Frontier Fort (Night) | Town (night) | G mixolydian | 116 | 1:37 | 273724 / 4014621 |
| 34 | The Frontier Fort (Festival) | Town (festival) | G mixolydian | 116 | 1:37 | 273724 / 4014621 |
| 35 | The Ruined Town (Day) | Town (day) | F# aeolian | 72 | 2:37 | 441000 / 6468000 |
| 36 | The Ruined Town (Night) | Town (night) | F# aeolian | 72 | 2:37 | 441000 / 6468000 |
| 37 | The Ruined Town (Festival) | Town (festival) | F# aeolian | 72 | 2:37 | 441000 / 6468000 |
| 38 | The Inn | Inn / rest | F ionian | 88 | 1:59 | 360818 / 4871046 |
| 39 | The Item Shop | Item shop | C mixolydian | 112 | 1:36 | 283500 / 3969000 |
| 40 | The Smithy | Smithy | D dorian | 104 | 1:44 | 305308 / 4274307 |
| 41 | The Guild Hall | Guild hall | G ionian | 96 | 1:53 | 330750 / 4630500 |
| 42 | The Church | Church | E ionian | 72 | 2:30 | 441000 / 6174000 |
| 43 | The Castle Hall | Castle hall | D ionian | 88 | 2:03 | 360818 / 5051455 |
| 44 | The Night Market | Night market | A harmonic minor | 100 | 1:48 | 317520 / 4445280 |
| 45 | The Town Under Attack | Town under attack | C harmonic minor | 144 | 1:17 | 220500 / 3160500 |
| 46 | Homecoming | Homecoming | D ionian | 84 | 2:04 | 378000 / 5103000 |
| 47 | Inn Rest | Inn rest | F ionian | 80 | 0:22 | one-shot |
| 48 | Purchase | Purchase | G ionian | 120 | 0:17 | one-shot |
| 49 | Town Bell | Town bell | D ionian | 84 | 0:21 | one-shot |

## The theme family

Everything here grows from **9 themes written in code**, one seed and eight cells beside it:
`townbell` rings a triad upward, steps back and falls a fourth home: the bell in every square of the world, on every track.
`tide` rises a step, falls and swells back: the Harbour Town and the Sky Port.
`dune` slides down a slope from a long note: the Oasis and the Frontier Fort.
`frost` reaches up once and comes down three quiet steps: the Snow Village and the Mountain Monastery.
`forge` swings down and up in four even short notes: the Mining Town, the Underground City and the smithy.
`crown` flings a fourth up and settles high: the title, the Royal Capital, the guild hall and the castle hall.
`glade` climbs two steps, dips and steps on: the Forest Village and the Swamp Hamlet.
`hearth` steps down, lifts and comes to rest: the inn, the church, the homecoming and the inn rest.
`lantern` lifts a third, steps back twice and lifts again: the item shop, the night market and the purchase.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `townbell` | The Townbell | the townbell: up a third, up a third, down a step, down a fourth; ends where it began | The bell in every square of the world: a triad rung upward, a step back and a fourth home. Stated in its own shape in every track, from the title to the last cue. |
| `tide` | The Tide | the tide: up a step, down a third, up a fourth, down a step; ends a step up | Water and wind: a small rise, a fall and a long swell back. The Harbour Town and the Sky Port. |
| `dune` | The Dune | the dune: down a step, down a step, up a step, down a third; ends a fourth down | Heat and distance: a long note sliding down a slope. The Oasis and the Frontier Fort. |
| `frost` | The Frost | the frost: up a fourth, down a step, down a step, down a step; ends where it began | Cold air and stillness: one held reach upward and three quiet steps down. The Snow Village and the Mountain Monastery. |
| `forge` | The Forge | the forge: down a third, up a third, down a third, up a step; ends a step down | Hammer strokes: four even short notes that swing down and up. The Mining Town, the Underground City and the smithy. |
| `crown` | The Crown | the crown: up a fourth, down a step, up a third, down a third; ends a third up | The court: a fourth flung up and a climb that settles high. The title, the Royal Capital, the guild hall and the castle hall. |
| `glade` | The Glade | the glade: up a step, up a step, down a third, up a step; ends a step up | Green places: two steps up, a dip and a step on. The Forest Village and the Swamp Hamlet. |
| `hearth` | The Hearth | the hearth: down a step, up a third, down a step, down a step; ends a step down | Somewhere warm to stop: a step down, a lift and two steps to rest. The inn, the church, the homecoming and the inn rest. |
| `lantern` | The Lantern | the lantern: up a third, down a step, down a step, up a third; ends a third up | Trade by lamplight: a third up, two steps back and the third again. The item shop, the night market and the purchase. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 46 loops the last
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
| Theory checks | **884 passed, 0 failed** across 49 tracks |
| Audio checks | **579 passed, 0 failed** |
| Distinct keys | 20 |
| Tempo range | 72–144 BPM |
| Instrument palette | 32 instruments across the whole album |
| Slots covered | 49 |
| Theme statements | 7485 across the album |
| Development forms | head, prime, retrograde, inversion, expansion, retrograde+expansion, contraction, retrogradeInversion+expansion, retrogradeInversion, inversion+expansion, prime+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free four-track preview** — **The Harbour Town (Festival)**, **The Harbour Town (Day)**, **The Harbour Town (Night)** and **The Town Under Attack**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/townbell>

This record is sold on its towns: 12 towns in a day, a night and a festival version that share every note of the day version. The four
free tracks are "The Harbour Town (Festival)", "The Harbour Town (Day)" and "The Harbour Town (Night)" (one whole town: open the three .mid files and
compare the lead, pad, bass and counter parts) and "The Town Under Attack".

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
