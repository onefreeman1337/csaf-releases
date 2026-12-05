# On the Beat: 402 Rhythm, Time and Trailer Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** On the Beat: 402 Rhythm, Time and Trailer Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/on-the-beat-rhythm-time-and-trailer-sound-effects  
**Docs published:** 2026-12-05


---

# On the Beat: Rhythm, Time Control and Trailer Sound Kits

**402 sound effects in 3 kits, WAV and OGG, for any game engine: Backbeat (131 sounds, the feedback layer of a rhythm game), Sandglass (135 sounds, the sound of a time control mechanic) and Cold Open (136 sounds, the sound of a game trailer).**

Three kits cut to the frame, for sound that has to land on a beat. Each kit is a complete pack in its own folder, with its own Readme, licence, naming manifest and proof, so you can copy one folder into a project and leave the others.

Made by Core Systems Asset Factory. Every sound is synthesised from code: no samples, no recordings, no third party audio, no generative audio model. Nothing here is musical.

## The kits

| Folder | Kit | Sounds | Loops |
|---|---|---|---|
| `Backbeat/` | Backbeat: Rhythm Game Sound Effects | 131 | 7 |
| `Sandglass/` | Sandglass: Time Control Sound Effects | 135 | 28 |
| `ColdOpen/` | Cold Open: Game Trailer Sound Effects | 136 | 0 |
| | **Total** | **402** | **35** |

**Backbeat**: Backbeat is built for a game to wire. Every hitsound and judgement starts its transient at the very start of the file, measured from the shipped audio, so a game that schedules a hit on the beat hears it on the beat, and a latency calibration measured against these files measures your pipeline, not our pre roll.

**Sandglass**: Sandglass is built around the states a game enters. Every verb has enter takes, a seamless loop to hold for as long as the power lasts, exit takes and a refused take for when the meter is empty, in a worn tape voice, a clockwork voice and an arcane voice, so the same mechanic fits a VHS game, a steampunk game or a fantasy game.

**Cold Open**: Cold Open is for the trailer a developer has to cut at launch, and for title cards, logo screens, cutscenes and boss intros. The assembled hit beds come with a CSV listing every hit by time at a stated tempo, so you cut your footage to the sound rather than hunting for transients.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Full terms in `LICENSE.txt` (each kit folder carries the same terms). Credit line, if you want one:

```
Sound effects: "On the Beat" by Core Systems Asset Factory
```

## Proof

Each kit's `pack_proof.json` carries a sha256 and a full measurement record for every file: **3,683** signal checks across the three kits, 0 failed. They measure signal, not taste; listen to the free demo first.

*Core Systems Asset Factory · On the Beat: Rhythm, Time Control and Trailer Sound Kits · 402 sounds*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
