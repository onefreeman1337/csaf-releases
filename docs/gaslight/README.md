# Gaslight: A Victorian Gothic Mystery Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Gaslight: A Victorian Gothic Mystery Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-05


---

# GASLIGHT — A VICTORIAN GOTHIC MYSTERY SCORE
### 44 tracks, 49:18

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 44 slots, written in
one musical language from one family of 5 themes written in code. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **1,032** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## One theme across two albums

The seed theme of this record, `crimson`, is the countess's theme from The Crimson Court: the same shape (a reach up a fifth,
then three steps down) and the same rhythm, in each track's own key.
It is stated in its own shape in every one of the 44 tracks here, so a game that uses both records
has one theme running from the castle into the city. The countess herself arrives in track 33, "The Countess Comes to
Town", and it is the only track on this record with a harpsichord, the court's instrument.

## The parlour waltzes

10 of the tracks are waltzes in 3/4: The Lamplighter's Round, Market at Dusk, The Drawing Room, A Waltz at the Embassy, Box Seats at the Opera, Tea and Secrets, The Music Box, The Medium's Cabinet, The Countess Comes to Town, Curtain Call.
On every one the accompaniment is a real waltz: across the 357 bars of their loops the bass plays exactly one
note per bar, on the downbeat (357 notes: the chord root 210 times, its fifth 146 times and its third once), and the accompaniment plays the chord on beats two and
three (1428 notes, every one a tone of the chord sounding then). The build checked each of those bars in the MIDI.
Open a waltz's `.mid` and look at the parts named `bass` and `pad`.

## The city's sound

The piano plays in all 44 tracks (2308 notes): the counter-line in 17, the colour in 16, the lead in 6, the waltz accompaniment in 5. Every room and street of the
city shares one instrument as well as one theme.

## The Neapolitan chord

Every one of the 11 full pieces in harmonic minor uses the Neapolitan chord in its second half: the major chord
built on the lowered second degree (in D minor, E flat major), which moves to the dominant and then home to the tonic.
11 Neapolitan chords are declared on the record, and the build
checked that all three of their tones sound in the accompaniment (11 of 11).

### Instruments

Every sound is a General MIDI program, rendered through the GeneralUser GS soundfont. The `.mid` files are
the real sources: load them into your own instruments to replace any part (a felt piano of your own, a real
string quartet). No game cue, waltz or song is quoted anywhere on this record; every tune on it was composed for it.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Gaslight | Title / main theme | D harmonic minor | 84 | 1:23 | 252000 / 3402000 |
|  2 | The Last Train In | Arrival | A aeolian | 126 | 0:55 | 168000 / 2268000 |
|  3 | Fog on the River | Fog | E dorian | 72 | 1:40 | 441000 / 3969000 |
|  4 | The Lamplighter's Round | Street | G aeolian | 108 | 1:05 | 220500 / 2646000 |
|  5 | Market at Dusk | Market | F ionian | 116 | 0:59 | 205293 / 2395086 |
|  6 | The Old Bookshop | Shop | C dorian | 96 | 1:03 | 220500 / 2535750 |
|  7 | Rooms Above the Bakery | Safe room | A# ionian | 66 | 1:49 | 481091 / 4329818 |
|  8 | The Detective's Study | Study | G dorian | 92 | 1:05 | 230087 / 2646000 |
|  9 | A Case Is Opened | Investigation | D aeolian | 104 | 0:58 | 203538 / 2340693 |
| 10 | Evidence by Candlelight | Evidence | B harmonic minor | 80 | 1:15 | 264600 / 3042900 |
| 11 | The Inspector | Character | F dorian | 100 | 1:00 | 211680 / 2434320 |
| 12 | The Drawing Room | Parlour | E harmonic minor | 120 | 0:59 | 198450 / 2381400 |
| 13 | A Waltz at the Embassy | Ballroom | D ionian | 152 | 0:46 | 156671 / 1880053 |
| 14 | Box Seats at the Opera | Opera house | G# harmonic minor | 132 | 0:53 | 180409 / 2164909 |
| 15 | The Gentlemen's Club | Club | C# dorian | 88 | 1:08 | 240545 / 2766273 |
| 16 | Tea and Secrets | Tea room | B aeolian | 112 | 1:01 | 212625 / 2480625 |
| 17 | The Seance | Seance | C harmonic minor | 60 | 2:00 | 529200 / 4762800 |
| 18 | Voices Through the Veil | Spirit voices | F# aeolian | 64 | 1:53 | 496125 / 4465125 |
| 19 | The Music Box | Memory (music box) | A ionian | 96 | 1:13 | 248063 / 2976750 |
| 20 | The Medium's Cabinet | Medium | D# dorian | 84 | 1:21 | 283500 / 3307500 |
| 21 | Rookery Alleys | Alley | C aeolian | 120 | 0:52 | 176400 / 2116800 |
| 22 | The Docks at Low Tide | Docks | G dorian | 76 | 1:35 | 417789 / 3760106 |
| 23 | Under the Bridges | Bridges | D# aeolian | 70 | 1:33 | 453600 / 3628800 |
| 24 | The Asylum Ward | Asylum | F harmonic minor | 66 | 1:49 | 481091 / 4329818 |
| 25 | The Mortuary | Mortuary | G harmonic minor | 58 | 2:04 | 547448 / 4927035 |
| 26 | Hillside Cemetery | Graveyard | E aeolian | 62 | 1:56 | 512129 / 4609161 |
| 27 | The Waxworks | Waxworks | B dorian | 90 | 1:09 | 235200 / 2822400 |
| 28 | Footsteps in the Fog | Pursuit | D aeolian | 144 | 0:43 | 147000 / 1764000 |
| 29 | The Hansom Cab Chase | Chase | E harmonic minor | 156 | 0:40 | 135692 / 1628308 |
| 30 | Across the Rooftops | Rooftops | A dorian | 150 | 0:46 | 141120 / 1905120 |
| 31 | A Knife in the Alley | Battle | C harmonic minor | 160 | 0:39 | 132300 / 1587600 |
| 32 | The Gentleman in Black | Boss | D# harmonic minor | 100 | 1:10 | 211680 / 2857680 |
| 33 | The Countess Comes to Town | Final boss | D harmonic minor | 176 | 0:40 | 135307 / 1623682 |
| 34 | The Truth in the Letters | Reveal | C# aeolian | 76 | 1:19 | 278526 / 3203053 |
| 35 | The Last Lamp Goes Out | Sorrow | A aeolian | 64 | 1:49 | 330750 / 4465125 |
| 36 | Dawn on the Embankment | Ending | D ionian | 88 | 1:19 | 240545 / 3247364 |
| 37 | Rain on the Cobbles | Ambient bed | F aeolian | 54 | 2:13 | 588000 / 5292000 |
| 38 | Curtain Call | Credits | A# ionian | 120 | 0:59 | 198450 / 2381400 |
| 39 | Case Closed | Victory stinger | D ionian | 112 | 0:14 | one-shot |
| 40 | The Trail Goes Cold | Defeat stinger | E harmonic minor | 64 | 0:23 | one-shot |
| 41 | A Clue | Discovery | F# dorian | 88 | 0:17 | one-shot |
| 42 | Someone Is Watching | Alert | B harmonic minor | 132 | 0:11 | one-shot |
| 43 | A Locked Drawer Opens | Item | C# harmonic minor | 96 | 0:13 | one-shot |
| 44 | The Lamps Are Lit | Rest stinger | G aeolian | 72 | 0:20 | one-shot |

## The theme family

Everything here grows from **5 themes written in code**, one seed carried from the castle and four themes of the city:
`crimson` reaches up a fifth on a long note and sighs back down by step: the countess, the same theme The Crimson Court is built on.
`lamplight` is the streets: two steps up, a drop and a climb of a fourth. `parlour` is indoors after dark, the drawing room
and the seance, opening on a dotted note. `clue` is the detective, eighths that climb a third and step back. `pursuit`
runs in eighths and leaps a fourth, for the chase. Building a family of themes from one cell is an old composer's method
and is not claimed as new here; what this record adds is the castle's theme stated in every track of the city, a real
waltz accompaniment on ten tracks, a piano in every track, and the Neapolitan chord on every harmonic-minor piece, each
checked in the shipped MIDI.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `crimson` | Crimson | the seed, carried from the castle: up a fifth, down a step, down a step, down a step; ends a step up | The countess's theme from The Crimson Court, heard in the city: a reach up a fifth on a long note that sighs back down by step. Stated in its own shape in every track, so the castle and the city share one theme. |
| `lamplight` | Lamplight | the streets: up a step, up a step, down a third, up a fourth; ends a fourth up | The streets: the train in, the fog on the river, the lamplighter's round, the market, the docks, the rooftops and the last lamp. Two steps up, a drop, and a climb of a fourth; the only cell that ends a fourth higher. |
| `parlour` | Parlour | indoors after dark: down a step, up a third, down a step, down a third; ends a third down | Indoors after dark: the rooms above the bakery, the drawing room, the embassy ballroom, the opera, tea, the seance, the voices through the veil, the music box, the medium's cabinet, the asylum ward and the rain on the cobbles. The only cell that opens on a dotted note. |
| `clue` | Clue | the detective: up a third, down a step, up a third, down a step; ends a third up | The detective: the bookshop, the study, the case, the evidence, the inspector, the club and the letters. Running eighths that climb a third, step back, and climb again. |
| `pursuit` | Pursuit | the chase: down a step, down a step, up a fourth, down a third; ends a step down | The chase: the rookery alleys, under the bridges, the waxworks, the footsteps in the fog, the hansom cab and the knife in the alley. Running eighths that fall two steps and leap a fourth. |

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
| Distinct keys | 32 |
| Tempo range | 54–176 BPM |
| Instrument palette | 30 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 1032 across the album |
| Development forms | prime, head, inversion, retrograde, retrogradeInversion, contraction |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free three-track preview** — **The Countess Comes to Town**, **The Drawing Room** and **The Hansom Cab Chase**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/gaslight>

This record is sold on one theme heard in every street and room of a Victorian city, the same theme
The Crimson Court is built on, on real waltzes, a piano in every track and the Neapolitan chord. The
three free tracks are three different rooms of it. "The Countess Comes to Town" is the final boss: a
waltz, the seed in its own shape, the Neapolitan chord and the only harpsichord on the record. "The
Drawing Room" is a parlour waltz, violin over the piano. "The Hansom Cab Chase" is the chase at 156 bpm,
a horn over strings and timpani. Open the .mid files and look at the bass parts and the chords.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
