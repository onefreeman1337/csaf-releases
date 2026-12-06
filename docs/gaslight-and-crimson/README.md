# Gaslight and Crimson: 132 Gothic Game Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Gaslight and Crimson: 132 Gothic Game Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-06


---

# Gaslight and Crimson: three complete gothic game scores, the vampire castle, the cathedral and the Victorian city

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete game music albums** for one gothic world: the vampire castle (The Crimson Court), the cathedral (The Holy Order), and the Victorian city (Gaslight).
**132 tracks** in all (114 full pieces and 18 short cues), each as an **.ogg** file and its editable
**.mid** source (132 MIDI files), about **2 h 34 min** of music. **114** of the tracks carry sample-accurate loop
points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other 18 are short cues that play once.

## One theme between the castle and the city

Gaslight is built on the same seed theme as The Crimson Court: `crimson`, with the same degrees and intervals in both albums' `album.json`,
stated in its own shape in every track of both (88 tracks). A game that visits the castle and the city can carry one theme
between them. The castle's harpsichord plays in exactly one Gaslight track, The Countess Comes to Town (`33-the-countess-comes-to-town`).

## What is in it

| folder | album | tracks | full pieces | cues | loop-tagged | running time |
| --- | --- | --- | --- | --- | --- | --- |
| `the-crimson-court/` | The Crimson Court (A Vampire Castle Score) | 44 | 38 | 6 | 38 | 45:24 |
| `the-holy-order/` | The Holy Order (Cathedral, Vigil & Judgement) | 44 | 38 | 6 | 38 | 58:50 |
| `gaslight/` | Gaslight (A Victorian Gothic Mystery Score) | 44 | 38 | 6 | 38 | 49:18 |

- **The Crimson Court** (`the-crimson-court/`, A Vampire Castle Score) scores the vampire castle: 38 full pieces (16 of them waltzes in 3/4) and six short cues (The Stake Strikes, Drained, A Coffin's Rest, A Hidden Passage, They Know You Are Here, and A Relic of the Old Blood).
  Its seed theme `crimson` (it reaches up a fifth on a long note and sighs back down by step: the countess) is stated in its own shape in **all 44 tracks** (392 statements in every form). A harpsichord plays in all 44 tracks.
- **The Holy Order** (`the-holy-order/`, Cathedral, Vigil & Judgement) scores the cathedral: 38 full pieces and six short cues (Thanks Be, Ashes to Ashes, Blessed, A Relic Found, Sanctuary, and The Bells Ring Out).
  Its seed theme `introit` (it rises a step and a third and falls back by step, the way a chant incipit does) is stated in its own shape in **all 44 tracks** (774 statements in every form). A choir sings in all 44 tracks.
- **Gaslight** (`gaslight/`, A Victorian Gothic Mystery Score) scores the Victorian city: 38 full pieces (10 of them waltzes in 3/4) and six short cues (Case Closed, The Trail Goes Cold, A Clue, Someone Is Watching, A Locked Drawer Opens, and The Lamps Are Lit).
  Its seed theme `crimson` (it reaches up a fifth on a long note and sighs back down by step: the countess, the same theme The Crimson Court is built on) is stated in its own shape in **all 44 tracks** (296 statements in every form). A piano plays in all 44 tracks.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its own `README.md` (every track by title, and how to
use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with what was measured on
its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

## Also in the Music Library

All three albums are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one on its launch day. This volume is the three gothic albums on their own.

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
