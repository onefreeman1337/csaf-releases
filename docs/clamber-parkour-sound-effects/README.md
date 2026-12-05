# Clamber Parkour: 322 Parkour Sound Effects — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Clamber Parkour: 322 Parkour Sound Effects  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Docs published:** 2026-12-05


---

# Clamber Parkour: Parkour Sound Effects in Three Packs (Vaults and Wall Runs, Slides, Rolls and Landings, Rails, Bars and Rooftops)

**322 sound effects in 3 kits, WAV and OGG, for any game engine: Vaults and Wall Runs (105 sounds, over the obstacle), Slides, Rolls and Landings (111 sounds, down to the ground) and Rails, Bars and Rooftops (106 sounds, across the roofs).**

Everything the moves between climbing and running need in sound, in three packs: over the obstacle, from speed, kong, lazy, dash and reverse vaults on four obstacles to wall jumps, cat leaps, tic tacs and wall runs; down to the ground, from a precision hop to a two storey drop and a crash at three weights, rolls, slides and falls; and across the roofs, from a rail landing and a leap between roofs to a bar swing, an awning, a pole slide, a fire escape, skylights and tiles. Every contact is made by one body (one palm, one trainer sole, one set of clothes), so the three packs sound like one character, and every move that changes with the body comes at light, medium and heavy weight. Every pack is built as structure a game wires to its systems: ladders by weight, height and distance, lifecycles with a seamless loop to hold, and grids that answer two values the game already holds. Each pack is complete in its own folder, with its own Readme, licence, naming manifest and proof, so you can copy one folder into a project and leave the others.

Made by Core Systems Asset Factory. Every sound is synthesised from code: no samples, no recordings, no third party audio, no generative audio model. Nothing here is musical.

## The kits

| Folder | Kit | Sounds | Loops |
|---|---|---|---|
| `VaultsWallRuns/` | Vaults and Wall Runs Sound Effects | 105 | 6 |
| `SlidesRollsLandings/` | Clamber Parkour Slides, Rolls and Landings: Height and Weight Landings, Roll Outs, Slides and Falls Sound Effects | 111 | 6 |
| `RailsBarsRooftops/` | Clamber Parkour Rails, Bars and Rooftops: Rail Landings, Bar Swings, Roof Gaps and Rooftop Sound Effects | 106 | 10 |
| | **Total** | **322** | **22** |

**Vaults and Wall Runs**: Vaults and Wall Runs is the obstacle: a concrete courtyard with hard walls close by, a short slap echo and a medium tail, brick, concrete, steel railings, wooden fences and a shipping container. The vault grid puts every vault on every obstacle under one name, so a game picks the file from the vault the animation plays and the obstacle it plants on; the four weight ladders darken from light to heavy, so one weight switch drives them; the two wall runs are lifecycles, the run itself a seamless loop to hold for as long as the character stays on the wall.

**Slides, Rolls and Landings**: Slides, Rolls and Landings is the body meeting the ground: a narrow alley with two close walls, a fast flutter and a short dark tail, concrete, gravel, sheet metal, wet tile and grass. The landing grid puts every height at every weight under one name, so a game picks the file from the fall height and the character's weight; the roll ladder lengthens with the height of the drop and the hero landing darkens with weight; the four slides are lifecycles, the slide itself a seamless loop to hold for as long as the character slides.

**Rails, Bars and Rooftops**: Rails, Bars and Rooftops is the city above the street: open air with no close walls, one far slap off a neighbouring building and a long thin tail, steel rails and scaffold tubes, bars, tin and tile roofs, skylights, vents and the wind. The rail landing darkens with weight and the roof gap lengthens with the distance, so a game maps them to the character and the leap it measured; the rail balance, the bar swing, the awning, the pole slide and the fire escape are lifecycles, every held state a seamless loop.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Full terms in `LICENSE.txt` (each kit folder carries the same terms). Credit line, if you want one:

```
Sound effects: "Clamber Parkour" by Core Systems Asset Factory
```

## Proof

Each kit's `pack_proof.json` carries a sha256 and a full measurement record for every file: **2,952** signal checks across the three kits, 0 failed. They measure signal, not taste; listen to the free demo first.

*Core Systems Asset Factory · Clamber Parkour: Parkour Sound Effects in Three Packs (Vaults and Wall Runs, Slides, Rolls and Landings, Rails, Bars and Rooftops) · 322 sounds*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
