# Blip Casts: 312 Dialogue Voice Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Blip Casts: 312 Dialogue Voice Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/sound-library  
**Docs published:** 2026-12-05


---

# Blip Casts: Horror, Starship and Monster Dialogue Voices in Three Packs

**312 dialogue sounds in 3 packs, WAV and OGG, for any engine: Haunt (13 horror speakers, 104 sounds), Orbit (13 starship crew, 104 sounds) and Lair (13 talking monsters, 104 sounds).**

Three new casts for the Blip dialogue voice series: 39 speakers, each a different synthesis method, each with the series' eight cues and file names. Every pack is complete in its own folder, with its own Readme, licence, manifest and proofs, so you can copy one folder into a project and leave the others.

Made by Core Systems Asset Factory. Every sound is synthesised from code: no samples, no recordings, no third party audio, no generative audio model. Nothing here is musical.

## The packs

| Folder | Pack | Voices | Sounds |
|---|---|---|---|
| `Haunt/` | Haunt: Horror Dialogue Voices | 13 | 104 |
| `Orbit/` | Orbit: Starship Crew Dialogue Voices | 13 | 104 |
| `Lair/` | Lair: Talking Monster Dialogue Voices | 13 | 104 |
| | **Total** | **39** | **312** |

**Haunt**: A wraith, a shadow, a cultist, a night nurse, a butcher, a porcelain doll, a puppet, a mannequin, the twins, a mirror, a dead radio, a priest and a clown. Several are slow speakers by design: a horror line that types out one blip per word reads as dread rather than chatter.

**Orbit**: A pilot, an engineer, a medic, an admiral, a cadet, a xeno envoy, an insectoid, a smuggler, the shipmind, a drone, a mech, a clone and a quartz being. Human crew, alien crew and machines, each a different synthesis method rather than one patch at thirteen pitches.

**Lair**: A troll, a dragon, a golem, an ogre, a goblin, a kobold, a slime, a lich, a harpy, a mimic, a myconid, a skeleton and a demon. The troll and the dragon speak dark and slow; the goblin, the kobold and the harpy quick and bright.

## Seven casts, no collisions

With Blip 01 to 04 the series holds 91 voices. The shipped distinctness check runs over all of them together: **4,095 of 4,095** pairs are separated (12% in brightness or 25% in length), and **234 of 234** planted re pitched copies were caught. Each pack folder carries `series_proof.json`.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Full terms in `LICENSE.txt` (each pack folder carries the same terms). Credit line, if you want one:

```
Dialogue voices: "Blip Casts" by Core Systems Asset Factory
```

## Proof

Each pack's `pack_proof.json` carries a sha256 and a measurement record for every file: **2,835** signal checks across the three packs, 0 failed. They measure signal, not taste; listen to the free demo first.

*Core Systems Asset Factory · Blip Casts: Horror, Starship and Monster Dialogue Voices in Three Packs · 312 sounds*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
