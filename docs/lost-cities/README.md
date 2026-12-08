# Lost Cities: 132 Desert, Jungle and Egypt Game Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Lost Cities: 132 Desert, Jungle and Egypt Game Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-08


---

# Lost Cities: three complete adventure game scores, the desert, the jungle and ancient Egypt

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete game music albums** for the places an expedition game goes: a desert road, its oasis towns and a sunken city (Desert), a jungle expedition up a river to a lost temple (Canopy), and ancient Egypt, from the Nile to the underworld (Kemet).
**132 tracks** in all (110 full pieces and 22 short cues), each as an **.ogg** file and its editable
**.mid** source (132 MIDI files), about **3 h 01 min** of music. **110** of the tracks carry sample-accurate loop
points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other 22 are short cues that play once.

## One tune from the desert to the Nile

Kemet is built on Desert's seed theme `caravan`: the same scale steps (up a step, up a step, down a step, down a step) in both albums' `album.json`.
In Desert's `album.json` the cell is written in Hijaz, with an augmented second inside it (semitones 1, 3, down 3, down 1); in Kemet's
it is written with none (semitones 1, 2, down 2, down 1), and Kemet plays it in the church modes. It is stated in 43 of the 44 Desert tracks (the one Desert track without it, Ambush in the Dunes, is a short cue that states another of its themes) and in its own shape
in all 44 Kemet tracks. A game whose road runs from the dunes to the Nile can carry one tune between them. Canopy has a
seed theme of its own, `river` (up a step, up a step, down a third, up a step).

## What is in it

| folder | album | tracks | full pieces | cues | loop-tagged | running time |
| --- | --- | --- | --- | --- | --- | --- |
| `desert/` | Desert (Caravan, Dunes & the Sunken City) | 44 | 34 | 10 | 34 | 45:52 |
| `canopy/` | Canopy (A Jungle Expedition Score) | 44 | 38 | 6 | 38 | 80:00 |
| `kemet/` | Kemet (An Ancient Egypt Score) | 44 | 38 | 6 | 38 | 55:06 |

- **Desert** (`desert/`, Caravan, Dunes & the Sunken City) scores a desert road, its oasis towns and a sunken city: 34 full pieces and ten short cues (Water!, Treasure in the Sand, Ambush in the Dunes, The Wyrm Falls, Lost to the Sands, Seasoned Traveller, A Bargain Struck, The Sealed Gate Opens, Rest at the Well, and The Sultan's Summons).
  Its seed theme `caravan` (up a step, up a step, down a step, down a step) is stated in **43 of its 44 tracks** (1,107 statements in every form); the one track without it (Ambush in the Dunes) states another of the album's themes. Every track is in Hijaz or the harmonic minor (26 and 18), each with an augmented second in it: no minor third above the key note sounds in any part of the 26 Hijaz tracks, and the melody plays its scale's colour note at least twice in every track (369 in all).
- **Canopy** (`canopy/`, A Jungle Expedition Score) scores a jungle expedition up a river to a lost temple: 38 full pieces and six short cues (Discovery, Trap Sprung, Treasure, Rest at Camp, Victory, and Lost in the Jungle).
  Its seed theme `river` (up a step, up a step, down a third, up a step) is stated in its own shape in **all 44 tracks** (1,272 statements in every form). Its band changes as the expedition goes in: the jungle instruments carry 0% of the notes in the first leg and 100% in the fifth; in 24 tracks two mallet parts interlock and never strike together (9,324 grid slots); all 38 full pieces loop from where their A section starts.
- **Kemet** (`kemet/`, An Ancient Egypt Score) scores ancient Egypt, from the Nile to the underworld: 38 full pieces and six short cues (The Gods Are Pleased, Into the Dark Water, A Cartouche Revealed, The Sentinels Stir, An Amulet, and The Lamps Are Trimmed).
  Its seed theme `caravan` (up a step, up a step, down a step, down a step) is stated in its own shape in **all 44 tracks** (1,856 statements in every form). A harp plays in all 44 tracks (1,410 notes); all 15 phrygian full pieces close on the Phrygian cadence (i, vii, VI, bII, every chord's three tones sounded, 60 of 60); 0 of 19,663 notes fall outside their track's church mode.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, and how to
use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with what was measured on
its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

## Also in the Music Library

Desert and Canopy are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one; Kemet is the newest and joins it at its next update. This volume is the three expedition albums on their own.

## How this download was made

Each album folder was copied from that album's own tested download, and every file was checked against that download's manifest by
sha256 before it was copied; catalogue.json records each folder's digest. Nothing was re-rendered for this volume.

## Licence

`LICENSE.txt` in this folder covers the whole download, and every album also carries its own `LICENSE.txt`. In short: use the music
in commercial games and other finished work, in as many projects as you like, no credit required; do not resell or redistribute the
music itself as music. A copy and paste credit line is in `LICENSE.txt` if you want one.

## How the music was made

Every track is composed by code: themes and chord progressions written in code, developed across each album by a composition system
written with AI assistance, then rendered from the MIDI through FluidSynth and the GeneralUser GS soundfont. There are no recorded
samples beyond that soundfont and no generative audio model anywhere in the chain. The cover art and store images are AI-generated.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
