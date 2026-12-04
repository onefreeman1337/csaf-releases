# Horde: Survivors-like Sound Effects in Three Packs (Auto Weapons and Evolutions, The Swarm, Gems Chests and Level Ups) — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Horde: Survivors-like Sound Effects in Three Packs (Auto Weapons and Evolutions, The Swarm, Gems Chests and Level Ups)  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Docs published:** 2026-12-04


---

# Horde: Survivors Like Sound Effects in Three Packs (Arsenal, Swarm and Loot)

**326 sound effects in 3 kits, WAV and OGG, for any game engine: Arsenal (108 sounds, the weapons of a survivors like), Swarm (112 sounds, the horde) and Loot (106 sounds, the reward loop).**

Everything a survivors like (a bullet heaven) needs in sound, in three packs: the weapons, from twelve auto weapons each as found and evolved to a ring of blades, a frost field, a drone and a barrier; the horde, from every kind of hit on every enemy body to deaths, a boss, the harbinger at the end of a run and a spawn portal; and the loot, from XP gems at four sizes and a pickup streak to chests at four rarities, the level up, upgrade cards and pickups. Every pack is built as structure a game wires to its systems: ladders by weapon level, horde size, gem size, streak and rarity, lifecycles with a seamless loop to hold, and grids that answer two values the game already holds. The one shots are built short, with short tails, because a run fires them hundreds of times a minute. Each pack is complete in its own folder, with its own Readme, licence, naming manifest and proof, so you can copy one folder into a project and leave the others.

Made by Core Systems Asset Factory. Every sound is synthesised from code: no samples, no recordings, no third party audio, no generative audio model. Nothing here is musical.

## The kits

| Folder | Kit | Sounds | Loops |
|---|---|---|---|
| `Arsenal/` | Horde Arsenal: Auto Weapon and Evolution Sound Effects for Survivors Like Games | 108 | 3 |
| `Swarm/` | Horde Swarm: Survivors Like Enemy Hits, Deaths, Bosses and the Horde Closing In | 112 | 8 |
| `Loot/` | Horde Loot: Gem, Chest, Coin, Card and Level Up Sound Effects for Survivors Like Games | 106 | 2 |
| | **Total** | **326** | **13** |

**Arsenal**: Arsenal is arcade fantasy weapon fire built to be heard hundreds of times a minute: short attacks and short tails in a small dry armoury room, steel for the blades, glass for the flask, iron for the mine, flame, frost and arcane light. The weapon grid is built so that every weapon differs from every other in length or brightness, and every evolved form is the same weapon bigger (longer, with its own extra layer), never a re pitch of its base. The power ladder maps to a weapon level a game already holds; the evolution, the ring of blades, the frost field, the drone and the barrier are lifecycles, every state its own file.

**Swarm**: Swarm is a night horde of small fantasy monsters on open ground, almost dry, with a very short slap and little tail. The hits are short so hundreds can stack: the hit grid puts every kind of hit on every enemy body under one name, so a game picks the file from what was hit and what hit it. The horde ladder maps to the enemy count a game already holds; the elite, the boss, the harbinger and the spawn portal are lifecycles, every state its own file.

**Loot**: Loot is the sound of a run paying out: struck crystal and glass for the gems, gold coins, a wood and iron chest, parchment cards, light and air for a level up, in a small bright room with little tail. The gem, the streak and the chest rarity are ladders a game maps to a number it already holds, the streak climbing by brightness and never by a scale; the magnet, the chest roulette, the level up and the revive are lifecycles, every state its own file.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Full terms in `LICENSE.txt` (each kit folder carries the same terms). Credit line, if you want one:

```
Sound effects: "Horde" by Core Systems Asset Factory
```

## Proof

Each kit's `pack_proof.json` carries a sha256 and a full measurement record for every file: **2,979** signal checks across the three kits, 0 failed. They measure signal, not taste; listen to the free demo first.

*Core Systems Asset Factory · Horde: Survivors Like Sound Effects in Three Packs (Arsenal, Swarm and Loot) · 326 sounds*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
