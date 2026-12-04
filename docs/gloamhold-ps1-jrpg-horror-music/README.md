# Gloamhold: A PlayStation-Era JRPG and Horror Score — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Gloamhold: A PlayStation-Era JRPG and Horror Score  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Store page:** https://csaf.itch.io/music-library  
**Docs published:** 2026-12-04


---

# GLOAMHOLD — A PLAYSTATION-ERA JRPG AND HORROR SCORE
### 44 tracks, 51:54

Core Systems Asset Factory

---

## What this is

Most game-music packs are a **grab-bag**: tracks bought or bundled together that happen to share a
genre. Drop three of them into one project and the player hears the seams — different rooms,
different instruments, different composers.

**This is an album, not a bag.** 44 tracks across 31 slots, written in
one musical language from one family of 6 hand-authored themes. That is not a
description, it is a measurement: the harness reads the finished MIDI back and counts every statement
of every theme in every track — **1,728** of them here — and the
report is in this download. Your game gets a **score**, not a playlist.

## What you get

- **44 × `.ogg`** — OGG Vorbis, 44.1 kHz stereo, ready to drop in
- **44 × `.mid`** — the **editable MIDI sources**. Re-voice them, re-orchestrate
  them, change the tempo, pull out a single line.
- **Sample-accurate loop metadata** — `LOOPSTART` / `LOOPLENGTH` in the OGG Vorbis comments,
  denominated in samples, which is exactly what **RPG Maker MV / MZ** reads
- **Per-engine import notes** (below)
- **A royalty-free licence** for commercial games (see `LICENSE.txt`)

## The PlayStation render profile

This pack is rendered on a PlayStation-style profile built for it. The orchestra (strings, brass, woodwinds,
harp, piano and marimba) is sampled players from **VSCO 2 Community Edition by Versilian Studios** (CC0; thank
you), reduced to 22,050 Hz mono, looped on 28-sample blocks and passed through the PlayStation's own sample
codec (PS-ADPCM), the way a PS1 sound bank was built; those players carry the melody in 38 of the
44 tracks. Each track's room sound is one of 6 PlayStation sound-chip reverb presets
(Hall, Studio Medium, Studio Large, Studio Small, Room, Space Echo), implemented from the public psx-spx documentation and
chosen per slot. The other instruments (celesta, music box, tubular bells, nylon guitar, acoustic bass, timpani, choir, voice pad, bowed pad, halo pad) come from the GeneralUser GS
soundfont. Nothing here was ripped from a game, and no sample is included in the download.

## The sound set (`sfx/`)

Twelve short UI and event cues written from the same five-note vow and rendered on the same profile, so a
game's menus sound like its score: cursor, confirm, cancel, error, menu open and close, save point, item
get, heal, door unlock, the Gloam stirring, and a battle start. Each ships as `.ogg` with its `.mid`.
Their measured onset, peak and length are in `sfx/sfx_proof.json`.

## Track list

| # | Title | Slot | Key | BPM | Length | LOOPSTART / LOOPLENGTH |
| --- | --- | --- | --- | --- | --- | --- |
|  1 | Gloamhold | Title / main theme | D aeolian | 80 | 1:36 | 529200 / 3704400 |
|  2 | Lamplight Quay | Town / village | F ionian | 96 | 1:10 | 220500 / 2866500 |
|  3 | The Mill Village | Town / village | G mixolydian | 104 | 1:05 | 203538 / 2646000 |
|  4 | Capital of Bells | Town / village | A# ionian | 92 | 1:13 | 230087 / 2991130 |
|  5 | The Quay After Dark | Town at night | F dorian | 72 | 1:33 | 294000 / 3822000 |
|  6 | The Shop Under the Stairs | Shop | C ionian | 108 | 0:58 | 196000 / 2352000 |
|  7 | The Long Gloaming | Field / overworld | D dorian | 120 | 1:24 | 176400 / 3528000 |
|  8 | Wind Over the Barrows | Field / overworld | E aeolian | 112 | 1:00 | 189000 / 2457000 |
|  9 | The Thornwood | Forest | A dorian | 92 | 1:13 | 230087 / 2991130 |
| 10 | Starlit Road | Field at night | G aeolian | 96 | 1:04 | 165375 / 2646000 |
| 11 | The Inn at the Crossing | Safe room | D# ionian | 66 | 1:42 | 320727 / 4169455 |
| 12 | A Candle in the Chapel | Safe room | A lydian | 62 | 1:48 | 341419 / 4438452 |
| 13 | The Save Crystal | Save point | C ionian | 60 | 1:44 | 352800 / 4233600 |
| 14 | Steel at Dusk | Battle | E aeolian | 148 | 0:42 | 143027 / 1716324 |
| 15 | The Elite Guard | Elite battle | B harmonicMinor | 156 | 0:40 | 135692 / 1628308 |
| 16 | Last Stand at the Gate | Desperate battle | C aeolian | 164 | 0:38 | 129073 / 1548878 |
| 17 | Ambush in the Reeds | Ambush battle | G dorian | 144 | 0:43 | 147000 / 1764000 |
| 18 | The Warden | Boss | D harmonicMinor | 138 | 0:59 | 153391 / 2454261 |
| 19 | Crown of Thorns | Boss | F aeolian | 132 | 0:47 | 160364 / 1924363 |
| 20 | The Gloam Itself | Final boss | E phrygian | 126 | 1:05 | 168000 / 2688000 |
| 21 | The Thing That Wears the King | Boss | A harmonicMinor | 140 | 0:45 | 151200 / 1814400 |
| 22 | The Drowned Cistern | Dungeon | C dorian | 84 | 1:20 | 252000 / 3276000 |
| 23 | Clockwork Undercroft | Dungeon | F# aeolian | 96 | 1:10 | 220500 / 2866500 |
| 24 | Crystal Hollow | Cave | D aeolian | 66 | 1:35 | 320727 / 3848728 |
| 25 | Temple of the First Flame | Final / sacred place | G ionian | 68 | 1:39 | 311294 / 4046824 |
| 26 | The Hospice at Lowmere | Dread | E phrygian | 64 | 1:45 | 330750 / 4299750 |
| 27 | The Well That Answers | Dread | B phrygian | 58 | 1:48 | 364966 / 4379586 |
| 28 | Specimen Hall | Dread | C phrygian | 70 | 1:36 | 302400 / 3931200 |
| 29 | Portrait of the Queen | Dread | F phrygian | 66 | 1:33 | 240545 / 3848728 |
| 30 | What the Lanterns Hide | Dread | G phrygian | 74 | 1:31 | 286054 / 3718703 |
| 31 | It Follows the Light | Chase | D phrygian | 152 | 0:41 | 139263 / 1671158 |
| 32 | The King's Sorrow | Sorrow | A aeolian | 64 | 1:45 | 330750 / 4299750 |
| 33 | The Regent Schemes | Villain | D# harmonicMinor | 92 | 1:08 | 230087 / 2761043 |
| 34 | Banners on the Causeway | March | C mixolydian | 112 | 0:56 | 189000 / 2268000 |
| 35 | Morning Over Gloamhold | Ending | D ionian | 80 | 2:00 | 264600 / 5027400 |
| 36 | Ember and Ash | Ambient bed | E dorian | 52 | 2:00 | 407077 / 4884923 |
| 37 | Rain on the Quay | Ambient bed | G# ionian | 50 | 2:05 | 423360 / 5080320 |
| 38 | The Hours Before Dawn | Ambient bed | B aeolian | 48 | 2:10 | 441000 / 5292000 |
| 39 | Victory at Gloaming | Victory stinger | C ionian | 120 | 0:16 | one-shot |
| 40 | Fallen | Defeat stinger | A aeolian | 66 | 0:17 | one-shot |
| 41 | The Gloam Notices | Alert stinger | E phrygian | 120 | 0:14 | one-shot |
| 42 | Level Up | Level-up stinger | F ionian | 132 | 0:09 | one-shot |
| 43 | Treasure Found | Item get | G ionian | 112 | 0:11 | one-shot |
| 44 | Rest at the Inn | Rest stinger | D ionian | 72 | 0:18 | one-shot |

## The theme family

Everything here grows from **6 hand-authored themes**, all cut from one five-note
vow: **two steps up from the tonic and a third more** (1 - 2 - 3 - 5), then **one step back** (4).
In daylight that first step is a whole tone; every place the Gloam has taken is in phrygian, where the
same first step is a semitone. The cell never changes; the kingdom changes around it.
Every track states at least one of them — in its original form, inverted, backwards, widened or
compressed.

| id | Theme | Built from | Role |
| --- | --- | --- | --- |
| `vow` | The Vow | the seed: two steps up from the tonic, a third more, then one step back | The hero's vow and the title theme. 1 - 2 - 3 - 5 - 4: it climbs past where a tune would rest and settles a step short. Its first step is the album's hinge: a whole tone in daylight, a semitone wherever the Gloam has taken hold. Stated in all forty-four tracks. |
| `road` | The Road | the vow walked: a third up first, a step back, then two steps on | The fields and the long journey. The vow's third taken first, then the two steps it began with, so the road keeps going where the vow turned back. |
| `blade` | The Blade | the vow hammered: one note struck twice, two steps up, a third down | Every battle and both marches. The vow's opening steps with a repeated strike in front of them and a fall of a third behind: a cut and a recovery. |
| `gloam` | The Gloam | the vow upside down and slowed: two steps down, a third more, one step back up | The dread places. The seed inverted at half speed; in phrygian its last move climbs back onto the flat second the vow began with. |
| `hearth` | The Hearth | the vow narrowed to a lullaby: two steps up and home again | Towns, inns and every safe room. The vow with its reach taken away: up two steps and back down them, the most singable cell in the family. |
| `dawn` | Dawn | the vow allowed to finish: the step back becomes a fourth up to the octave | Withheld. Identical to the vow for three notes; then, instead of settling back, it climbs to the tonic an octave up. Heard in the title, the victory fanfare and the ending only, so the end of the album is the vow kept. |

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
| Distinct keys | 34 |
| Tempo range | 48–164 BPM |
| Instrument palette | 31 instruments across the whole album |
| Slots covered | 31 |
| Theme statements | 1728 across the album |
| Development forms | prime, contraction, inversion, head, retrograde, retrogradeInversion, expansion |

Every track was checked for key discipline, resolving harmony, voice-leading (no parallel fifths or
octaves between the outer voices), grid alignment, playable instrument ranges, melodic singability,
a varying density curve, and loop-seam continuity. The audio was checked for silence, clipping,
headroom, loudness, and that the loop tags in the **shipped bytes** match the composed loop.

⚠️ **What those numbers are not.** They establish that the music is *technically sound* — correctly
written, correctly rendered, correctly tagged. They are not a claim about taste, and no amount of
them can be. Judge that yourself from the **free two-track preview** — **The Long Gloaming** and **The Gloam Itself**,
complete tracks with their `.mid` sources, downloadable without paying
from the same itch page you got this from: <https://csaf.itch.io/music-library>

The whole record is one five-note vow, so these two are that vow at its two extremes. The first is the
open field, the vow walked in dorian with a whole tone on its first step. The second is the final boss, the
same vow in phrygian, where that first step is a semitone. If you cannot hear that they are the same tune,
do not buy the other forty-two.

## Licence

Royalty-free for commercial and non-commercial games. See `LICENSE.txt` for the exact terms.

---

*Core Systems Asset Factory*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
