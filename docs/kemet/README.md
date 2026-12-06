# Kemet: An Ancient Egypt Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Kemet: An Ancient Egypt Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/kemet  
**Docs published:** 2026-12-06


---

# KEMET — AN ANCIENT EGYPT SCORE
### 44 tracks, 55:06

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 5 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **3,182** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## One tune across the expedition

The seed theme of this record, `caravan`, is the caravan tune of Desert, the desert and sunken city album: the same shape
(two steps up and the same two steps back) and the same rhythm, in each track's own key and mode.
It is stated in its own shape in every one of the 44 tracks here, so a game that uses both records has one
tune running from the caravan road to the Nile.

## The harp

The harp plays in all 44 tracks (1410 notes): the counter-line in 31, the colour in 9, the bass in 3, the lead in 1. Every place on the river, in the temple, at court
and under the world shares one instrument as well as one tune.

## The Phrygian close

Every one of the 15 full pieces in the phrygian mode walks the same four chords in its second half: the tonic, the
minor chord a whole step below it, the major chord on the sixth degree and the major chord a half step above the tonic
(in E phrygian: E minor, D minor, C major, F major). The last of them falls a half step into the tonic at the loop point.
They are: Kemet, The Flood, The Nilometer, The Hypostyle Hall, The Oracle, The Vizier, Whispers in the Palace, The Valley of the Kings, The Descent, The Burial Chamber, The Curse, The Sleeping King, The Twelve Hours of Night, The Gates of the Duat, Apep, Serpent of Chaos.
The build checked that all three tones of every one of those 60 chords sound in the accompaniment (60 of 60).

## The modes

Every track is written in one of the seven-note church modes (phrygian 16, dorian 9, aeolian 8, mixolydian 4, lydian 4, ionian 3) with chords made only of the notes of
its mode. The build counted every note of every part: 19663 notes, 0 outside their track's mode. So no
scale on this record contains an augmented second. That interval is what defines the Hijaz scale Desert is written in, so
its absence is a measured difference between the two records' scales.

### Instruments

Every sound is a General MIDI program, rendered through the GeneralUser GS soundfont. General MIDI has no lyre, long-necked
lute, double pipe or reed pipe, so those parts are voiced on the nearest programs: the lyre on GM program 107; the long-necked lute on GM program 24; the double pipe on GM program 68; the reed pipe on GM program 75.
The `.mid` files are the real sources: load them into your own instruments to replace any part. No melody of ancient
Egypt survives in notation, so nothing here claims to be one; every tune on this record was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Kemet | Title / main theme | E phrygian | 88 | 1:19 | 240545 / 3247364 |
|  2 | The Nile at Dawn | Dawn | A dorian | 70 | 1:43 | 453600 / 4082400 |
|  3 | The Reed Marsh | Marsh | D aeolian | 84 | 1:23 | 252000 / 3402000 |
|  4 | The Royal Barge | River barge | G mixolydian | 96 | 1:13 | 220500 / 2976750 |
|  5 | Fishers on the River | River | C dorian | 108 | 1:04 | 196000 / 2646000 |
|  6 | The Flood | Flood | F phrygian | 126 | 0:55 | 168000 / 2268000 |
|  7 | The Nilometer | Puzzle | B phrygian | 80 | 1:30 | 264600 / 3704400 |
|  8 | The Hypostyle Hall | Temple hall | C# phrygian | 66 | 1:56 | 481091 / 4650545 |
|  9 | Procession of Priests | Procession | D dorian | 76 | 1:38 | 278526 / 4038632 |
| 10 | The Oracle | Oracle | G# phrygian | 72 | 1:47 | 441000 / 4263000 |
| 11 | The House of Life | Library | F dorian | 92 | 1:21 | 230087 / 3336261 |
| 12 | Festival of Opet | Festival | A# mixolydian | 132 | 0:56 | 160364 / 2325272 |
| 13 | The Sacred Lake | Sacred lake | G lydian | 72 | 1:43 | 441000 / 4116000 |
| 14 | Incense and Lotus | Temple | E aeolian | 80 | 1:33 | 264600 / 3836700 |
| 15 | The Throne Room | Throne room | D ionian | 84 | 1:23 | 252000 / 3402000 |
| 16 | The Vizier | Villain | G phrygian | 92 | 1:16 | 230087 / 3106174 |
| 17 | The Queen's Garden | Garden | A lydian | 80 | 1:27 | 264600 / 3572100 |
| 18 | The Market at Thebes | Market | E dorian | 116 | 1:00 | 182483 / 2463517 |
| 19 | The Royal Scribe | Character | C aeolian | 88 | 1:22 | 240545 / 3367637 |
| 20 | Whispers in the Palace | Sneaking | D phrygian | 96 | 1:13 | 220500 / 2976750 |
| 21 | The Chariot Race | Chase | G aeolian | 156 | 0:45 | 135692 / 1831846 |
| 22 | The Workers' Village | Town / village | A dorian | 100 | 1:12 | 211680 / 2963520 |
| 23 | The Valley of the Kings | Valley | A phrygian | 76 | 1:32 | 278526 / 3760106 |
| 24 | The Descent | Dungeon | F# phrygian | 68 | 1:49 | 466941 / 4358118 |
| 25 | The Painted Corridor | Corridor | B aeolian | 72 | 1:43 | 294000 / 4263000 |
| 26 | The Burial Chamber | Cave | C phrygian | 60 | 2:00 | 529200 / 4762800 |
| 27 | The Curse | Curse | D# phrygian | 84 | 1:26 | 252000 / 3528000 |
| 28 | Tomb Robbers | Battle | E aeolian | 152 | 0:46 | 139263 / 1880053 |
| 29 | The Sleeping King | Boss | B phrygian | 108 | 1:04 | 196000 / 2646000 |
| 30 | The Solar Barque | Voyage | C dorian | 80 | 1:27 | 264600 / 3572100 |
| 31 | The Twelve Hours of Night | Underworld | E phrygian | 64 | 1:53 | 496125 / 4465125 |
| 32 | The Gates of the Duat | Gates | F phrygian | 88 | 1:22 | 240545 / 3367637 |
| 33 | The Lake of Fire | Danger | C# aeolian | 132 | 0:53 | 160364 / 2164909 |
| 34 | The Weighing of the Heart | Judgement | G dorian | 66 | 1:56 | 481091 / 4650545 |
| 35 | The Field of Reeds | Paradise | D lydian | 76 | 1:32 | 278526 / 3760106 |
| 36 | Apep, Serpent of Chaos | Final boss | G# phrygian | 144 | 0:48 | 147000 / 1984500 |
| 37 | Sunrise Over Kemet | Ending | E ionian | 84 | 1:23 | 252000 / 3402000 |
| 38 | The River at Rest | Ambient bed | F dorian | 54 | 2:13 | 588000 / 5292000 |
| 39 | The Gods Are Pleased | Victory stinger | D ionian | 112 | 0:16 | one-shot |
| 40 | Into the Dark Water | Defeat stinger | E aeolian | 64 | 0:23 | one-shot |
| 41 | A Cartouche Revealed | Discovery | A lydian | 88 | 0:19 | one-shot |
| 42 | The Sentinels Stir | Alert | B phrygian | 132 | 0:11 | one-shot |
| 43 | An Amulet | Item | F mixolydian | 96 | 0:17 | one-shot |
| 44 | The Lamps Are Trimmed | Rest stinger | G mixolydian | 72 | 0:16 | one-shot |

## The theme family

Everything here grows from **5 themes written in code**, one seed carried from the desert and four themes of the river kingdom:
`caravan` climbs two steps and comes back: Desert's own caravan tune, carried to the Nile.
`nile` is the river, opening on a dotted note. `temple` is the temple, opening with a leap of a fourth. `pharaoh` is the
court, opening by falling a third. `duat` is the tombs and the underworld, ending a fourth below where it began.
Building a family of themes from one cell is an old composer's method and is not claimed as new here; what this record
adds is Desert's tune stated in every track, a harp in every track, the Phrygian close on every phrygian full piece and
no note outside its mode, each checked in the shipped MIDI.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `caravan` | Caravan | the seed, carried from Desert: up a step, up a step, down a step, down a step; ends where it began | The road that brought the caravan to the river, carried from Desert: two steps up and the same two steps back. Stated in its own shape in every track, so the desert and the Nile share one tune. |
| `nile` | Nile | the river: up a third, down a step, down a step, up a step; ends a step up | The river: dawn on the water, the reed marsh, the royal barge, the fishers, the flood, the nilometer, the sacred lake, the solar barque, the field of reeds and the river at rest. The only cell that opens on a dotted note. |
| `temple` | Temple | the temple: up a fourth, down a step, up a step, down a third; ends a step up | The temple: the hypostyle hall, the procession of priests, the oracle, the house of life, the festival, incense and lotus, the painted corridor and the weighing of the heart. The only cell that opens with a leap of a fourth. |
| `pharaoh` | Pharaoh | the court: down a third, up a step, up a step, up a third; ends a third up | The court: the throne room, the vizier, the queen's garden, the market at Thebes, the royal scribe and the whispers in the palace. The only cell that opens by falling a third. |
| `duat` | Duat | the underworld: down a step, down a third, up a step, down a step; ends a fourth down | The tombs and the underworld: the Valley of the Kings, the descent, the burial chamber, the curse, the sleeping king, the twelve hours of night, the gates of the Duat, the lake of fire and the serpent of chaos. The only cell that ends a fourth below where it began. |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point, and the harmony
   resolves onto the chord the loop restarts on.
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
| Theory checks | **788 passed, 0 failed** across 44 tracks |
| Audio checks | **510 passed, 0 failed** |
| Distinct keys | 31 |
| Tempo range | 54–156 BPM |
| Instrument palette | 30 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 3182 across the album |
| Development forms | prime, inversion, retrograde, retrogradeInversion, contraction, head, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free three-track preview** — **The Sleeping King**, **Kemet** and **The Workers' Village**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/kemet>

This record is sold on four things: Desert's caravan tune heard in every track, a harp in every track,
the Phrygian close on every phrygian full piece and church modes only. The three free tracks carry all four
between them. "The Sleeping King" is the boss fight, the harp as a counter-line under the trumpet and the
close in its second half. "Kemet" is the title, the same close and the caravan tune on the trumpet. "The
Workers' Village" is the town, in A dorian: the caravan tune on the long-necked lute over the harp. All three
state the seed in its own shape. Open the boss .mid and look at the part named counter.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
