# Pocket Trilogy: 126 Game Boy Tracks as .uge for GB Studio — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Pocket Trilogy: 126 Game Boy Tracks as .uge for GB Studio  
**Engine:** MIDI composition from Node (deterministic, theory-checkable) + rendered OGG via a redistribution-cleared soundfont - engine-agnostic music packs. Renderer + soundfont licence gate is the wing's first architecture decision; see Wings/Music/CLAUDE.md 3.  
**Docs published:** 2026-12-05


---

# Pocket Trilogy: three Game Boy game scores for GB Studio, every track as a native .uge file

Copyright (c) 2026 Core Systems Asset Factory

This download holds **3 complete Game Boy game music albums**: **Four Greens** (a handheld adventure score), **Nightward**
(a Game Boy gothic score) and **Fieldfare** (a Game Boy farm and town score). **126 tracks** in all (110 full pieces and 16
short cues), and every one of them comes three ways:

- a **.uge** file for GB Studio's music editor (hUGETracker format): **138 files**, 126 songs plus 12 drum takes;
- an **.ogg** recording and its editable **.mid** source (126 MIDI files), about **2 h 14 min** of music, for any engine;
- a **chip recording** of the .uge played on an emulated Game Boy (**138** recordings in the `previews_chip/` folders), so you can hear
  what the .uge sounds like on the console's own sound chip before you load it.

**108** of the .ogg tracks carry sample accurate loop points in their tags (`LOOPSTART` and `LOOPLENGTH`, in samples); the other
18 play once: the 16 short cues, and Four Greens' "Morning On The Last Day" and "Four Greens (Reprise)" (its ending and credits pieces). In the .uge files the looping songs play their intro once and then loop their main
section by a position jump at the end of the song; each album's `GB_STUDIO_README.md` says how to change that.

## Written for the Game Boy's channels

Every song uses only the two pulse channels and the wave channel, at most three notes at once, one note per voice. The noise channel (CH4) is
left free for your sound effects. Each album's own channel budget proof was run again on this download: **630 assertions**
over its MIDI, all passed. Where a song also comes as a **drum take** (`<name>-drums.uge`), that second file adds a kick, snare and hat part on
the noise channel; use the drumless file in any scene whose sound effects need CH4.

## What is in it

| folder | album | tracks | full pieces | cues | .uge files | drum takes | running time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `four-greens/` | Four Greens (A Handheld Adventure Score) | 42 | 38 | 4 | 42 | 0 | 47:01 |
| `nightward/` | Nightward (A Game Boy Gothic Score) | 42 | 36 | 6 | 50 | 8 | 43:53 |
| `fieldfare/` | Fieldfare (A Game Boy Farm and Town Score) | 42 | 36 | 6 | 46 | 4 | 42:53 |

- **Four Greens** (`four-greens/`), a handheld adventure score. 42 tracks: 38 full pieces and four short cues ("You Found Something", "Clear", "Out Of Hearts", and "Stronger"), about 47 minutes, 37 keys, 58 to 168 BPM. 42 .uge songs and 42 chip recordings. No song carries a drum take: the noise channel is always free for your sound effects.
  Four themes (Carry, Shade, Spark, and Morning), all cut from one cell, the seed theme Carry; its own channel budget proof, run again on this download, passed 210 of 210 assertions.
- **Nightward** (`nightward/`), a Game Boy gothic score. 42 tracks: 36 full pieces and six short cues ("You Found A Key", "The Hall Is Clear", "The Candle Gutters", "The Blood Runs Stronger", "A Door Opens", and "The Curse"), about 44 minutes, 41 keys, 60 to 168 BPM. 42 .uge songs and 50 chip recordings. Eight songs also come as a drum take on the noise channel ("Something On The Stair", "The House Guard", "Cornered", "The Black Knight", "The Witch Of The West Wing", "The Count", "The Last Stair", and "Run For The Gate").
  Five themes (Bloodline, Veil, Thorn, Count, and Dawn), all cut from one cell, the seed theme Bloodline; its own channel budget proof, run again on this download, passed 210 of 210 assertions.
- **Fieldfare** (`fieldfare/`), a Game Boy farm and town score. 42 tracks: 36 full pieces and six short cues ("You Found Something", "A Good Day's Work", "Carried Home", "Green Thumb", "Lights Out", and "First Prize"), about 43 minutes, 34 keys, 60 to 152 BPM. 42 .uge songs and 46 chip recordings. Four songs also come as a drum take on the noise channel ("The Spring Festival", "The Harvest Fair", "The Lantern Dance", and "The Goat Got Out").
  Five themes (Furrow, Lane, Seam, Reel, and Hearth), all cut from one cell, the seed theme Furrow; its own channel budget proof, run again on this download, passed 210 of 210 assertions.

Each album folder is that album's own download, unchanged: its tracks, its MIDI, its `uge/` and `previews_chip/` folders, its own
`README.md` (every track by title, slot, key and tempo, and how to use the loop tags in Godot, Unity, GameMaker and RPG Maker), its
`GB_STUDIO_README.md` (how to load the .uge files in GB Studio, tempo, instruments, wave tables, and how they were checked), its
`CHANNEL_MAP.md` (which part plays on which channel), its own `LICENSE.txt` and a `proofs/` folder with what was measured on its
MIDI and audio. Start with an album's `GB_STUDIO_README.md` if you use GB Studio.

## Using the .uge files in GB Studio

1. In your project settings, set the Music Format to UGE.
2. Copy the .uge files you want into your project's `assets/music` folder.
3. Start one with GB Studio's music events, like any other song.

Each album's `GB_STUDIO_README.md` lists every song with its tempo, its speed in ticks per row, and the instrument on each channel, and
says how the files were checked: loaded, saved and exported by GB Studio's own published .uge code, and played by its music driver on an
emulated Game Boy. They were not opened inside the GB Studio app itself, which was not installed where they were made.

## Formats

Counted from the files in this download: OGG Vorbis at 44.1 kHz, stereo, a Standard MIDI File beside every track,
and a hUGETracker .uge file for every track. The loop points are written into each looping .ogg file's Vorbis comments, so RPG Maker MV and
MZ read them with no setup; the album Readmes say how to use them in other engines.

## Also in the Music Library

All three albums are also inside the CSAF Music Library (https://csaf.itch.io/music-library), which holds every music album the studio has made and adds
each new one on its launch day. This volume is the three Game Boy scores on their own.

## How this download was made

Each album folder was copied from that album's own tested download, and every file was checked against that download's manifest by sha256
before it was copied; catalogue.json records each folder's digest. Nothing was re-rendered or re-converted for this volume.

## Licence

`LICENSE.txt` in this folder covers the whole download, and every album also carries its own `LICENSE.txt`. In short: use the music in
commercial games and other finished work, in as many projects as you like, no credit required; do not resell or redistribute the music itself
as music. A copy and paste credit line is in `LICENSE.txt` if you want one.

## How the music was made

Every track is composed by code: themes and chord progressions written in code, developed across each album by a composition system written
with AI assistance. The .ogg audio was rendered from the MIDI with FluidSynth and the GeneralUser GS soundfont; the .uge files were converted
from the same MIDI by code, and the chip recordings were made by playing each .uge on an emulated Game Boy. No soundfont or game audio is
included, and there is no generative audio model anywhere in the chain. The full wording is in `LICENSE.txt`. The cover art and store images
are AI-generated. Nobody here can hear the music: every claim above is a count or a measurement, not a judgement.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
