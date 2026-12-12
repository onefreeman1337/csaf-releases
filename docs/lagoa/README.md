# Lagoa: A Bossa Nova and Lounge Score for Cafe, Beach and Hotel Games — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Lagoa: A Bossa Nova and Lounge Score for Cafe, Beach and Hotel Games  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-12


---

# LAGOA — A BOSSA NOVA AND LOUNGE SCORE FOR CAFE, BEACH AND HOTEL GAMES
### 48 tracks, 60:11

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 48 tracks across 48 slots, written in
one musical language from one family of 7 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **5,573** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **48 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **48 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## Eighteen places, a day and an evening each: 36 of the 42 full pieces

Every one of the 18 places on this record has two versions, one after the other in the track list:

- a **DAY** loop, for the place in daylight;
- an **EVENING** version of that loop, for the same place after sunset.

The DAY and EVENING of a place share the tempo, the metre, the key, the number of bars, the chord of every bar and the loop points. They are
layers of one piece. EVENING holds every note of the day at the same time, pitch, length and velocity, part by part (lead, pad, bass,
counter-line and the drum part `drum`), and adds a second percussion part (part `kit`) and one more instrument (part `colour`), both from the
first bar of the loop. Nothing else changes, and the tempo does not change.

- **Cafe Counter** (04, 05; 124 beats a minute, D ionian): the day on a flute lead over nylon string guitar and acoustic bass, with bass drum, side stick and maracas; the evening adds a second percussion part (ride cymbal and open triangle) and vibraphone.
- **The Terrace** (06, 07; 120 beats a minute, F lydian): the day on an alto sax lead over jazz electric guitar and acoustic bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (low conga and cabasa) and electric piano 1.
- **The Bookshop** (08, 09; 108 beats a minute, A dorian): the day on a clarinet lead over acoustic grand piano and fretless bass, with bass drum and side stick; the evening adds a second percussion part (ride cymbal and muted triangle) and celesta.
- **The Bakery** (10, 11; 128 beats a minute, G mixolydian): the day on a marimba lead over nylon string guitar and fingered electric bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (tambourine and high wood block) and music box.
- **The Record Shop** (12, 13; 116 beats a minute, E dorian): the day on an electric piano 1 lead over clean electric guitar and fingered electric bass, with bass drum, side stick and pedal hi-hat; the evening adds a second percussion part (open hi-hat and ride cymbal) and vibraphone.
- **The Flower Market** (14, 15; 132 beats a minute, C ionian): the day on a harmonica lead over steel string guitar and acoustic bass, with bass drum, side stick and maracas; the evening adds a second percussion part (open high conga and low conga) and marimba.
- **The Boardwalk** (16, 17; 136 beats a minute, A mixolydian): the day on a trumpet lead over nylon string guitar and fingered electric bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (high bongo and cabasa) and celesta.
- **The Beach Bar** (18, 19; 126 beats a minute, D dorian): the day on a pan flute lead over jazz electric guitar and acoustic bass, with bass drum, side stick and maracas; the evening adds a second percussion part (open high conga and low conga) and marimba.
- **The Pool** (20, 21; 118 beats a minute, A sharp lydian): the day on a vibraphone lead over string ensemble and fretless bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (cabasa and open triangle) and orchestral harp.
- **The Marina** (22, 23; 122 beats a minute, E mixolydian): the day on a nylon string guitar lead over electric piano 1 and acoustic bass, with bass drum, side stick and pedal hi-hat; the evening adds a second percussion part (ride cymbal and ride bell) and vibraphone.
- **The Lighthouse Path** (24, 25; 104 beats a minute, G aeolian): the day on a tango accordion lead over nylon string guitar and acoustic bass, with bass drum and side stick; the evening adds a second percussion part (maracas and muted triangle) and orchestral harp.
- **The Sunset Dock** (26, 27; 98 beats a minute, F dorian): the day on a tenor sax lead over slow string ensemble and fretless bass, with bass drum, side stick and pedal hi-hat; the evening adds a second percussion part (ride cymbal and open triangle) and electric piano 1.
- **The Hotel Lobby** (28, 29; 112 beats a minute, C lydian): the day on an acoustic grand piano lead over string ensemble and acoustic bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (ride cymbal and tambourine) and vibraphone.
- **The Lift** (30, 31; 120 beats a minute, D ionian): the day on a celesta lead over voice oohs and fingered electric bass, with bass drum, side stick and cabasa; the evening adds a second percussion part (open hi-hat and open triangle) and orchestral harp.
- **The Rooftop Bar** (32, 33; 110 beats a minute, G dorian): the day on a muted trumpet lead over jazz electric guitar and acoustic bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (open hi-hat and ride cymbal) and electric piano 1.
- **The Plaza** (34, 35; 130 beats a minute, A ionian): the day on a flute lead over steel string guitar and fingered electric bass, with bass drum, side stick and maracas; the evening adds a second percussion part (tambourine, high bongo and low bongo) and vibraphone.
- **The Tram** (36, 37; 134 beats a minute, A sharp mixolydian): the day on a jazz electric guitar lead over acoustic grand piano and acoustic bass, with bass drum, side stick and closed hi-hat; the evening adds a second percussion part (cowbell and high wood block) and celesta.
- **The Night Market** (38, 39; 116 beats a minute, E aeolian): the day on an alto sax lead over clean electric guitar and fretless bass, with bass drum, side stick and maracas; the evening adds a second percussion part (muted high conga, open high conga and low conga) and marimba.

Counted from the .mid files: across the 18 places, 21,636 notes of the day versions are found note for note in the evening
versions, which add 7,182 percussion hits and 2,736 notes of colour. Each place's two .ogg files carry the same
LOOPSTART and LOOPLENGTH sample values.

So a game can switch from the day to the evening at the same playback position (when the sun sets, when the lamps come on, when the cafe turns
into a bar) and back again, or play both at once in sync and fade the upper layer in and out, and the melody and harmony carry straight on with no
restart. Each version is also a complete piece on its own. Layered music for game states is an old habit and is not claimed as new here; what this
record adds is that the shared notes are identical in the shipped files, and checked.

## The bossa groove

On 41 of the 42 full pieces the bass plays the bossa figure in every bar it sounds: the root for a dotted quarter, the fifth on the
"and" of two and again on beat three, and the root on the "and" of four, leading into the next bar (1,558 bars, counted from the files).
Rainy Day walks instead. The side stick plays the bossa clave (in its 3-2 or its 2-3 form) and the bass drum
follows the bass. The comping part (guitar, piano, electric piano, strings, harp or voices) changes its pattern by section: syncopated, plucked, rolled or on the offbeat. Three of the cues hold chords instead.

## One seed

Every track on the record, from the title to the last cue, states the `lagoa` theme in its own shape: a dip of a third, a step and a lift, settling
back on the note it started from, on the 3+3+2 of the comp. The Cafe Quarter turns on `terrace`, the Beach on `swell`, the Hotel and the Town on
`lobby`; the arrival screens on `breeze`; the evening's end on `sunset`; and most of the cues on `bell`.

## The resort

### Arrival

- 01. Lagoa
- 02. Main Menu
- 03. Resort Map

### The Cafe Quarter

- 04. Cafe Counter
- 05. Cafe Counter (Evening)
- 06. The Terrace
- 07. The Terrace (Evening)
- 08. The Bookshop
- 09. The Bookshop (Evening)
- 10. The Bakery
- 11. The Bakery (Evening)
- 12. The Record Shop
- 13. The Record Shop (Evening)
- 14. The Flower Market
- 15. The Flower Market (Evening)

### The Beach

- 16. The Boardwalk
- 17. The Boardwalk (Evening)
- 18. The Beach Bar
- 19. The Beach Bar (Evening)
- 20. The Pool
- 21. The Pool (Evening)
- 22. The Marina
- 23. The Marina (Evening)
- 24. The Lighthouse Path
- 25. The Lighthouse Path (Evening)
- 26. The Sunset Dock
- 27. The Sunset Dock (Evening)

### The Hotel and the Town

- 28. The Hotel Lobby
- 29. The Hotel Lobby (Evening)
- 30. The Lift
- 31. The Lift (Evening)
- 32. The Rooftop Bar
- 33. The Rooftop Bar (Evening)
- 34. The Plaza
- 35. The Plaza (Evening)
- 36. The Tram
- 37. The Tram (Evening)
- 38. The Night Market
- 39. The Night Market (Evening)

### Evening's End

- 40. Rainy Day
- 41. Closing Time
- 42. Credits

### The Cues

- 43. Order Up
- 44. Room Key
- 45. Sale
- 46. New Day
- 47. Snapshot
- 48. Lights Out

## Loops

All 42 full pieces loop, the shortest for 67.1 seconds (read the LOOPSTART and LOOPLENGTH tags in any .ogg). Each opens with the seed
once, and the loop point sits after that opening, so in a game the opening plays once.
The 6 cues (Order Up, Room Key, Sale, New Day, Snapshot and Lights Out) play once and do not loop. They have no percussion.

### Percussion

Every day and evening version has drums (listed above). Of the other 6 pieces, 6 have percussion:

- Lagoa: bass drum, side stick, closed hi-hat, cabasa and open triangle.
- Main Menu: bass drum, side stick, pedal hi-hat and ride cymbal.
- Resort Map: bass drum, side stick, open high conga and maracas.
- Rainy Day: bass drum, side stick, cabasa and muted triangle.
- Closing Time: bass drum, side stick, pedal hi-hat and ride cymbal.
- Credits: bass drum, side stick, closed hi-hat, cabasa and open triangle.

### Instruments

Every pitched part is one of 31 General MIDI programs, named here by their General MIDI names, and the percussion is the General MIDI drum kit. All of it is rendered through the GeneralUser GS soundfont.

acoustic grand piano, electric piano 1, electric piano 2, celesta, music box, vibraphone, marimba, harmonica, tango accordion, nylon string guitar, steel string guitar, jazz electric guitar, clean electric guitar, acoustic bass, fingered electric bass, fretless bass, cello, orchestral harp, string ensemble, slow string ensemble, choir aahs, voice oohs, trumpet, trombone, muted trumpet, French horn, alto sax, tenor sax, clarinet, flute and pan flute.

Bossa nova and lounge here mean writing of that kind (a syncopated comp, a root and fifth bass, the clave on the side stick, flute, saxes, muted
trumpet, vibraphone and electric piano) played by a General MIDI bank; it is not a recording of a band. The `.mid` files are the real sources: load
them into your own instruments to replace any part. No song is quoted anywhere on this record, and no traditional tune is used; every tune on it was
composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Lagoa | Title screen | F lydian | 126 | 1:18 | 252000 / 3192000 |
|  2 | Main Menu | Main menu | D dorian | 112 | 1:28 | 283500 / 3591000 |
|  3 | Resort Map | Map / travel | A lydian | 104 | 1:35 | 305308 / 3867230 |
|  4 | Cafe Counter | Day | D ionian | 124 | 1:19 | 256065 / 3243483 |
|  5 | Cafe Counter (Evening) | Evening | D ionian | 124 | 1:19 | 256065 / 3243483 |
|  6 | The Terrace | Day | F lydian | 120 | 1:22 | 264600 / 3351600 |
|  7 | The Terrace (Evening) | Evening | F lydian | 120 | 1:22 | 264600 / 3351600 |
|  8 | The Bookshop | Day | A dorian | 108 | 1:31 | 294000 / 3724000 |
|  9 | The Bookshop (Evening) | Evening | A dorian | 108 | 1:31 | 294000 / 3724000 |
| 10 | The Bakery | Day | G mixolydian | 128 | 1:17 | 248063 / 3142125 |
| 11 | The Bakery (Evening) | Evening | G mixolydian | 128 | 1:17 | 248063 / 3142125 |
| 12 | The Record Shop | Day | E dorian | 116 | 1:25 | 273724 / 3467173 |
| 13 | The Record Shop (Evening) | Evening | E dorian | 116 | 1:25 | 273724 / 3467173 |
| 14 | The Flower Market | Day | C ionian | 132 | 1:15 | 240545 / 3046910 |
| 15 | The Flower Market (Evening) | Evening | C ionian | 132 | 1:15 | 240545 / 3046910 |
| 16 | The Boardwalk | Day | A mixolydian | 136 | 1:12 | 233471 / 2957294 |
| 17 | The Boardwalk (Evening) | Evening | A mixolydian | 136 | 1:12 | 233471 / 2957294 |
| 18 | The Beach Bar | Day | D dorian | 126 | 1:18 | 252000 / 3192000 |
| 19 | The Beach Bar (Evening) | Evening | D dorian | 126 | 1:18 | 252000 / 3192000 |
| 20 | The Pool | Day | A# lydian | 118 | 1:23 | 269085 / 3408407 |
| 21 | The Pool (Evening) | Evening | A# lydian | 118 | 1:23 | 269085 / 3408407 |
| 22 | The Marina | Day | E mixolydian | 122 | 1:21 | 260262 / 3296656 |
| 23 | The Marina (Evening) | Evening | E mixolydian | 122 | 1:21 | 260262 / 3296656 |
| 24 | The Lighthouse Path | Day | G aeolian | 104 | 1:35 | 305308 / 3867230 |
| 25 | The Lighthouse Path (Evening) | Evening | G aeolian | 104 | 1:35 | 305308 / 3867230 |
| 26 | The Sunset Dock | Day | F dorian | 98 | 1:40 | 324000 / 4104000 |
| 27 | The Sunset Dock (Evening) | Evening | F dorian | 98 | 1:40 | 324000 / 4104000 |
| 28 | The Hotel Lobby | Day | C lydian | 112 | 1:28 | 283500 / 3591000 |
| 29 | The Hotel Lobby (Evening) | Evening | C lydian | 112 | 1:28 | 283500 / 3591000 |
| 30 | The Lift | Day | D ionian | 120 | 1:22 | 264600 / 3351600 |
| 31 | The Lift (Evening) | Evening | D ionian | 120 | 1:22 | 264600 / 3351600 |
| 32 | The Rooftop Bar | Day | G dorian | 110 | 1:29 | 288655 / 3656290 |
| 33 | The Rooftop Bar (Evening) | Evening | G dorian | 110 | 1:29 | 288655 / 3656290 |
| 34 | The Plaza | Day | A ionian | 130 | 1:16 | 244246 / 3093785 |
| 35 | The Plaza (Evening) | Evening | A ionian | 130 | 1:16 | 244246 / 3093785 |
| 36 | The Tram | Day | A# mixolydian | 134 | 1:13 | 236955 / 3001433 |
| 37 | The Tram (Evening) | Evening | A# mixolydian | 134 | 1:13 | 236955 / 3001433 |
| 38 | The Night Market | Day | E aeolian | 116 | 1:25 | 273724 / 3467173 |
| 39 | The Night Market (Evening) | Evening | E aeolian | 116 | 1:25 | 273724 / 3467173 |
| 40 | Rainy Day | Rainy day | E aeolian | 92 | 1:47 | 345130 / 4371653 |
| 41 | Closing Time | Closing time | B dorian | 100 | 1:38 | 317520 / 4021920 |
| 42 | Credits | Credits | C ionian | 118 | 1:23 | 269085 / 3408407 |
| 43 | Order Up | Order up | D ionian | 124 | 0:12 | one-shot |
| 44 | Room Key | Room key | C lydian | 112 | 0:13 | one-shot |
| 45 | Sale | Sale / till | G ionian | 128 | 0:12 | one-shot |
| 46 | New Day | New day | A lydian | 104 | 0:16 | one-shot |
| 47 | Snapshot | Snapshot | E mixolydian | 132 | 0:12 | one-shot |
| 48 | Lights Out | Lights out | F dorian | 96 | 0:14 | one-shot |

## The theme family

Everything here grows from **7 themes written in code**, one seed and six cells beside it:
`lagoa` dips a third and lifts back home: every track.
`breeze` steps, lifts a third and eases down: the arrival screens.
`terrace` climbs two steps, turns back and steps on: the Cafe Quarter.
`swell` rises a third and a step and falls back the same way: the Beach.
`lobby` falls two steps and climbs past where it began: the Hotel and the Town.
`sunset` falls slowly with one small lift: the evening's end.
`bell` climbs quickly and drops back: the cues.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `lagoa` | The Lagoa | the lagoa: down a third, up a step, up a third, down a step; ends where it began | A small wave: a dip of a third, a step and a lift, settling back on the note it started from, on the 3+3+2 of the comp. Stated in its own shape in every track, from the title to the last cue. |
| `breeze` | The Breeze | the breeze: up a step, up a third, down a step, down a step; ends a step up | Arrival: a step, a lift of a third and an easy fall. The title, the main menu, the resort map and the new-day cue. |
| `terrace` | The Terrace | the terrace: up a step, up a step, down a third, up a step; ends a step up | The Cafe Quarter (cafe counter, terrace, bookshop, bakery, record shop, flower market): two steps up, a turn back and a step on. |
| `swell` | The Swell | the swell: up a third, up a step, down a step, down a third; ends where it began | The Beach (boardwalk, beach bar, pool, marina, lighthouse path, sunset dock): a wave that rises a third and a step and falls back the same way. |
| `lobby` | The Lobby | the lobby: down a step, down a step, up a third, up a step; ends a step up | The Hotel and the Town (hotel lobby, lift, rooftop bar, plaza, tram, night market): two steps down and a climb past where it began. |
| `sunset` | The Sunset | the sunset: down a step, down a third, up a step, down a step; ends a fourth down | Evening's End (rainy day, closing time, credits): a slow fall with one small lift on the way down. |
| `bell` | The Bell | the bell: up a third, up a step, up a step, down a third; ends a third up | The counter bell: a quick climb and a drop back, for the cues (order up, room key, sale, snapshot). |

## Why the loops actually loop

A track that is **cut** at a bar line rather than **written** to repeat drops the decay of its last bar.
Even with a sample-perfect loop point, if the music has any reverb or natural decay you hear the seam,
because the tail is missing.

Two things were done about that:

1. **Composed to loop.** The final bar is written to sound *into* the loop point. On all 42 loops the last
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
| Theory checks | **860 passed, 0 failed** across 48 tracks |
| Audio checks | **558 passed, 0 failed** |
| Distinct keys | 20 |
| Tempo range | 92–136 BPM |
| Instrument palette | 31 instruments across the whole album |
| Slots covered | 48 |
| Theme statements | 5573 across the album |
| Development forms | prime, contraction, head, inversion, retrograde, retrogradeInversion, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free five-track preview** — **The Beach Bar (Evening)**, **The Beach Bar**, **Lagoa**, **The Terrace** and **The Hotel Lobby (Evening)**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/lagoa>

This record is sold on its places: 18 places, each with a day loop and an evening version that holds every note of the day.
The five free tracks are The Beach Bar in both versions (open the two .mid files and compare the lead, pad, bass, counter and drum parts),
"Lagoa" (the title), The Terrace (the day) and The Hotel Lobby (Evening).

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
