# Solano: 44 Mediterranean Village Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Solano: 44 Mediterranean Village Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-06


---

# SOLANO — A MEDITERRANEAN COAST VILLAGE SCORE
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
of every theme in every track — **1,649** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## One tune across two villages

The seed theme of this record, `hearth`, is the village tune of Hearthmoot, the Celtic folk village album: the same shape
(up a third, one step further, back down a third, settle one step) and the same rhythm, in each track's own key.
It is stated in its own shape in every one of the 44 tracks here, so a game that uses both records has one
tune running from the northern village down to the coast.

## The guitar

The nylon-string guitar plays in all 44 tracks (2712 notes): the counter-line in 21, the colour in 10, the dance accompaniment in 9, the lead in 4. Every street, boat and
feast of the village shares one instrument as well as one tune.

## The Andalusian descent

Every one of the 13 full pieces in the aeolian mode (the natural minor) walks the descent known as the Andalusian cadence in its
second half: the tonic, then the major chords a step and two steps below it, then the major dominant (in A minor: A minor,
G major, F major, E major), which meets the tonic again at the loop point.
They are: The Boats Go Out, Siesta, The Well in the Square, Down to the Cove, The Watchtower Ruins, Storm Over the Bay, Corsairs in the Harbour, The Corsair Captain, A Letter From Home, The Lovers' Song, Wine and Old Stories, Midnight on the Quay, Waves on the Shingle.
The build checked that all three tones of every one of those 52 chords sound in the accompaniment (52 of 52).

## The dances

10 of the tracks are dances in 3/4: Morning Market, The Bakery Steps, The Lemon Grove, The Cafe Under the Vines, Nets Mended at Dusk, Lanterns on the Water, The Festa Begins, Dance in the Square, Fireworks Over the Bay, Wine and Old Stories.
On every one the accompaniment is a real dance accompaniment: across the 332 bars of their loops the bass plays exactly one
note per bar, on the downbeat (332 notes: the chord root 168 times and its fifth 164 times), and the guitar or the accordion plays the chord on beats two
and three (1328 notes, every one a tone of the chord sounding then; with the bass note, every one of those beats sounds
all three tones of its chord). The build checked each of those bars in the MIDI.
Open a dance's `.mid` and look at the parts named `bass` and `pad`.

### Instruments

Every sound is a General MIDI program, rendered through the GeneralUser GS soundfont. General MIDI has no mandolin, bouzouki
or santouri, so those parts are voiced on the nearest programs: the mandolin on GM program 25; the bouzouki on GM program 105; the santouri (hammered dulcimer) on GM program 15; the chapel harmonium on GM program 20; the village accordion on GM program 23.
The `.mid` files are the real sources: load them into your own instruments to replace any part (a real mandolin, a real
bouzouki). No folk song, dance tune or hymn is quoted anywhere on this record; every tune on it was composed for it in the
Mediterranean folk idiom.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Solano | Title / main theme | D ionian | 92 | 1:16 | 230087 / 3106174 |
|  2 | White Walls at Dawn | Dawn | A mixolydian | 72 | 1:40 | 441000 / 3969000 |
|  3 | The Boats Go Out | Harbour | E aeolian | 104 | 1:05 | 203538 / 2646000 |
|  4 | The Piazza | Town / village | G ionian | 112 | 0:56 | 189000 / 2268000 |
|  5 | Morning Market | Market | D mixolydian | 120 | 0:51 | 132300 / 2116800 |
|  6 | The Fish Market | Fish market | A dorian | 116 | 0:56 | 182483 / 2281034 |
|  7 | The Bakery Steps | Shop | F ionian | 100 | 1:01 | 158760 / 2540160 |
|  8 | Up the Olive Terraces | Field / overworld | E mixolydian | 96 | 1:13 | 220500 / 2976750 |
|  9 | The Old Press | Work | G dorian | 108 | 1:04 | 196000 / 2646000 |
| 10 | Goats on the Hillside | Hillside | A ionian | 88 | 1:19 | 240545 / 3247364 |
| 11 | Siesta | Siesta | D aeolian | 60 | 2:00 | 529200 / 4762800 |
| 12 | The Fishermen's Chapel | Chapel | C dorian | 66 | 1:49 | 481091 / 4329818 |
| 13 | The Lemon Grove | Grove | C ionian | 84 | 1:21 | 283500 / 3307500 |
| 14 | The Well in the Square | Square | G aeolian | 92 | 1:08 | 230087 / 2761043 |
| 15 | Cats Along the Roofs | Rooftops | B mixolydian | 126 | 0:50 | 168000 / 2016000 |
| 16 | The Cafe Under the Vines | Cafe | A# ionian | 104 | 0:59 | 152654 / 2442461 |
| 17 | The Coast Road | Road | G mixolydian | 116 | 0:58 | 182483 / 2372276 |
| 18 | Down to the Cove | Cove | F# aeolian | 80 | 1:24 | 264600 / 3439800 |
| 19 | Sea Caves | Cave | E dorian | 64 | 1:49 | 496125 / 4299750 |
| 20 | The Watchtower Ruins | Ruins | C aeolian | 76 | 1:32 | 278526 / 3760106 |
| 21 | The Smugglers' Stair | Sneaking | F dorian | 96 | 1:05 | 220500 / 2646000 |
| 22 | Storm Over the Bay | Storm | D aeolian | 152 | 0:44 | 139263 / 1810421 |
| 23 | Corsairs in the Harbour | Battle | E aeolian | 160 | 0:41 | 132300 / 1653750 |
| 24 | The Corsair Captain | Boss | G aeolian | 108 | 1:04 | 196000 / 2646000 |
| 25 | Nets Mended at Dusk | Dusk | G mixolydian | 84 | 1:19 | 283500 / 3213000 |
| 26 | The Lighthouse | Lighthouse | E ionian | 72 | 1:37 | 441000 / 3822000 |
| 27 | A Letter From Home | Sorrow | B aeolian | 68 | 1:42 | 311294 / 4202471 |
| 28 | The Old Fisherman | Character | D dorian | 88 | 1:16 | 240545 / 3127091 |
| 29 | Lanterns on the Water | Evening | B ionian | 90 | 1:14 | 176400 / 3087000 |
| 30 | The Festa Begins | Feast | C mixolydian | 132 | 0:48 | 120273 / 1984500 |
| 31 | The Procession | Procession | F ionian | 76 | 1:28 | 278526 / 3620842 |
| 32 | Dance in the Square | Dance | D mixolydian | 152 | 0:41 | 104447 / 1723382 |
| 33 | Fireworks Over the Bay | Fireworks | G ionian | 140 | 0:46 | 113400 / 1927800 |
| 34 | The Lovers' Song | Love theme | A aeolian | 70 | 1:39 | 302400 / 4082400 |
| 35 | Wine and Old Stories | Taverna | C# aeolian | 108 | 0:57 | 147000 / 2352000 |
| 36 | Midnight on the Quay | Night | C# aeolian | 64 | 1:49 | 496125 / 4299750 |
| 37 | The Boats Come Home | Ending | D ionian | 88 | 1:19 | 240545 / 3247364 |
| 38 | Waves on the Shingle | Ambient bed | F aeolian | 54 | 2:13 | 588000 / 5292000 |
| 39 | A Good Catch | Victory stinger | D ionian | 112 | 0:14 | one-shot |
| 40 | Lost at Sea | Defeat stinger | E aeolian | 64 | 0:23 | one-shot |
| 41 | A Shell on the Sand | Discovery | A ionian | 88 | 0:17 | one-shot |
| 42 | Sails on the Horizon | Alert | B aeolian | 132 | 0:13 | one-shot |
| 43 | A Gift From the Sea | Item | F mixolydian | 96 | 0:18 | one-shot |
| 44 | The Lanterns Are Lit | Rest stinger | G mixolydian | 72 | 0:20 | one-shot |

## The theme family

Everything here grows from **5 themes written in code**, one seed carried from the northern village and four themes of the coast:
`hearth` climbs a third and a step and settles back: Hearthmoot's own village tune, carried south.
`harbour` is the sea and the boats, falling a fourth at its close. `olive` is the land above the village, the terraces
and the groves, opening on a dotted note. `piazza` is the square, eighths that turn on a step and climb a third. `festa`
is the feast night, opening with a leap of a fourth. Building a family of themes from one cell is an old composer's method
and is not claimed as new here; what this record adds is Hearthmoot's tune stated in every track of the coast, a guitar in
every track, the Andalusian descent on every minor full piece and a real dance accompaniment on ten tracks, each checked in
the shipped MIDI.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `hearth` | Hearth | the seed, carried from Hearthmoot: up a third, up a step, down a third, down a step; ends where it began | The tune the village knows, carried south from Hearthmoot: up a third, one step further, back down a third, settle one step. Stated in its own shape in every track, so the northern village and the coast village share one tune. |
| `harbour` | Harbour | the sea: down a step, up a third, up a step, down a fourth; ends a step down | The sea and the boats: the boats going out, the fish market, the coast road, the cove, the sea caves, the storm, the corsairs, the nets at dusk, the lighthouse, the old fisherman and midnight on the quay. The only cell that falls a fourth at its close. |
| `olive` | Olive | the hills: up a third, down a step, up a step, up a step; ends a fourth up | The land above the village: dawn on the white walls, the olive terraces, the old press, the goats on the hillside and the lemon grove. The only cell that opens on a dotted note and the only one that ends a fourth higher. |
| `piazza` | Piazza | the square: up a step, down a step, up a third, down a step; ends a step up | The village square: the piazza, the morning market, the bakery steps, the well, the cats on the roofs, the cafe under the vines, the smugglers' stair and the taverna. Running eighths that turn on a step and climb a third. |
| `festa` | Festa | the feast: up a fourth, down a step, down a step, down a third; ends a step down | The feast night: the festa, the procession, the dance in the square and the fireworks over the bay. The only cell that opens with a leap of a fourth. |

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
| Distinct keys | 30 |
| Tempo range | 54–160 BPM |
| Instrument palette | 31 instruments across the whole album |
| Slots covered | 44 |
| Theme statements | 1649 across the album |
| Development forms | prime, inversion, retrograde, contraction, head, retrogradeInversion, inversion+expansion, retrograde+expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free three-track preview** — **Wine and Old Stories**, **The Corsair Captain** and **Solano**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/solano>

This record is sold on four things: one tune heard in every street of a coast village (the same tune
Hearthmoot is built on), a guitar in every track, the Andalusian descent and real 3/4 dances. The three free
tracks carry all four between them. "Wine and Old Stories" is the taverna, a 3/4 dance with the guitar on
beats two and three under the accordion, and the descent in its second half. "The Corsair Captain" is the
boss fight: the descent again, with the guitar as a counter-line. "Solano" is the title, with the guitar
carrying the lead. All three state the seed in its own shape. Open the taverna .mid and look at the parts
named bass and pad.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
