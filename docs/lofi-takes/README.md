# Lofi Takes: 132 Idle, Shop and Visual Novel Music Tracks — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Lofi Takes: 132 Idle, Shop and Visual Novel Music Tracks  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-11-30


---

# Lofi Takes: three lofi game scores, every loop in two or three takes

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete lofi game music albums**: **Ticking Over** for idle, clicker and desktop companion games, **Counter** for shop, cafe and cooking sims, and
**After Class** for story games and visual novels. **132 tracks** in all (108 full pieces and 24 short cues), each as an
**.ogg** file and its editable **.mid** source (132 MIDI files), about **3 h 23 min** of music, plus **64 drumless
stems**. **108** of the tracks carry sample-accurate loop points in their OGG tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the
other 24 are short cues that play once.

## Takes: one loop, two or three ways

All **108 full pieces** are takes of **42 loops**: rest, working and busy on Ticking Over; sun, rain and snow on Counter; full and talk on After Class. The takes of one loop share the tempo, the metre, the
key, the sections, the chord of every bar and the loop points, so a game can start them together and crossfade, or switch at the loop point,
when the player gets busy, the weather turns or a dialogue box opens, without a jump in the music. Which notes the takes share differs per
album and is written in each album's bullet below; each album's own verifier checked it note for note in this download. Each album's own
`README.md` lists every take in its track list, explains its takes in a section of their own (what each take holds and how to fade
between them), and has engine notes for Godot, Unity, GameMaker and RPG Maker. Each take is a complete mix levelled on its own, so the
takes are made to be faded between, not stacked.

## What is in it

| folder | album | tracks | full pieces | loops x takes | cues | drumless stems | running time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ticking-over/` | Ticking Over (A Lofi Idle Game Score, Every Loop at Three Levels) | 44 | 36 | 12 x 3 | 8 | 12 | 68:55 |
| `counter/` | Counter (A Lofi Shop Sim Score, Every Phase in Sun, Rain and Snow) | 44 | 36 | 12 x 3 | 8 | 24 | 67:21 |
| `after-class/` | After Class (A Lofi Visual Novel Score, Every Scene With a Talk Take) | 44 | 36 | 18 x 2 | 8 | 28 | 67:11 |

- **Ticking Over** (`ticking-over/`), for idle, clicker and desktop companion games. Twelve loops, each in three levels (rest, working and busy) that share the tempo, the metre, the key, the sections, the chord of every bar and the loop points: all 36 of its full pieces. Its own verifier checks that the rest level's 5,340 lead, keys and bass notes are each found note for note at working and at busy; working adds the drums (5,968 hits, the same at busy), and busy adds 1,104 notes of colour and counter-line. The busy level of every loop also ships as a drumless stem (`stems/`, 12 in all, each .mid and .ogg with the same loop points). Plus eight short cues: "Bought", "Upgraded", "Goal Reached", "Achievement", "Collected", "Prestige", "Bonus", and "New Place Unlocked".
  Its seed theme `tick` (it climbs a third and a step and settles one step above where it began) sounds in its own shape in **all 44 tracks**.
- **Counter** (`counter/`), for shop, cafe and cooking sims. Twelve loops, each in three takes (sun, rain and snow) that share the tempo, the metre, the key, the sections, the chord of every bar and the loop points: all 36 of its full pieces. Its own verifier checks that the sun take's 5,452 lead, keys and bass notes are the same notes in rain and in snow, played on a different instrument in each take; snow repeats sun's 848 colour notes on another instrument, rain adds 288 counter-line notes, and the drums are a room kit in sun (6,160 hits), a brush kit in rain (4,528) and none in snow. The sun and rain takes of every loop also ship as a drumless stem (`stems/`, 24 in all, each .mid and .ogg with the same loop points). Plus eight short cues: "Order Up", "Sale", "Happy Customer", "Tip Jar", "New Recipe", "Shop Upgraded", "Five Stars", and "Closed for the Day".
  Its seed theme `bell` (it rings up a fourth, falls back and settles one step above where it began, the shop door) sounds in its own shape in **all 44 tracks**.
- **After Class** (`after-class/`), for story games and visual novels. Eighteen scenes, each in two takes (full and talk) that share the tempo, the metre, the key, the sections, the chord of every bar and the loop points: all 36 of its full pieces. Its own verifier checks that the keys, bass and drums (6,228 notes and 7,084 drum hits) are the same notes on the same instruments at the same channel volume in both takes; the full take adds the lead (1,540 notes) and a colour part (1,216), and the talk take plays a counter-line instead (828 notes) that never rises above the lowest note the lead plays; the album's README prints, for each of the 18 scenes, the level to play the talk take at so the shared parts stay level. Every take of the fourteen scenes with drums also ships as a drumless stem (`stems/`, 28 in all, each .mid and .ogg with the same loop points). Plus eight short cues: "Chapter Card", "A Choice", "Closer", "Distance", "New Message", "Memory", "It Clicks", and "The End".
  Its seed theme `chime` (it climbs two notes and falls back past where it began, the school chime) sounds in its own shape in **all 44 tracks**.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its drumless stems, its own `README.md` (every track by
title, the takes, and how to use the loop tags in Godot, Unity, GameMaker and RPG Maker), its own `LICENSE.txt` and a `proofs/` folder with
what was measured on its MIDI and audio. Start with an album's `README.md`.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, and a Standard MIDI File beside every track and every stem.
The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and MZ read them with no setup; the album
Readmes say how to use them in other engines.

## Also in the Music Library

All three albums are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and
adds each new one on its launch day. This volume is the three lofi scores on their own.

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
