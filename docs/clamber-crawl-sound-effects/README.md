# Clamber Crawl: Vent, Crawlspace and Prone Sound Effects in Three Packs — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Clamber Crawl: Vent, Crawlspace and Prone Sound Effects in Three Packs  
**Engine:** Procedural audio synthesis from Node (ZzFX-class oscillators/noise + layered DSP, deterministic, licence-clean - NO third-party samples) rendered to WAV + OGG via ffmpeg - engine-agnostic sound-effect packs. Inherits the music wing’s cannot-hear discipline and signal gates; see Wings/SoundFX/CLAUDE.md.  
**Store page:** https://csaf.itch.io/clamber-crawl-sound-effects  
**Docs published:** 2026-12-09


---

# Clamber Crawl: Vent, Crawlspace and Prone Sound Effects in Three Packs (Vents and Ducts, Crawlspaces and Tunnels, Crouch, Prone and Cover)

**342 sound effects in 3 kits, WAV and OGG, for any game engine: Vents and Ducts (116 sounds, inside the ductwork), Crawlspaces and Tunnels (110 sounds, under the floor) and Crouch, Prone and Cover (116 sounds, down low and behind cover).**

Everything the body does below standing height, in three packs: inside the ductwork, from hands and knees, elbow and belly crawls through four kinds of duct to the vent grate kicked out and the drop onto the floor below; under the floor, from crawls on six surfaces to squeezes, slides under, trapdoors, hatches and a drain pipe; and down low and behind cover, from crouching and going prone to the slam into cover and hiding in a locker, under a bed or in a closet. Every contact is made by one body (one palm, one sole, one set of clothes, plus knees, elbows, forearms and the belly), so the three packs sound like one character, and every move that changes with the body comes at light, medium and heavy weight. Every pack is built as structure a game wires to its systems: ladders by weight, height and distance, lifecycles with a seamless loop to hold, and grids that answer two values the game already holds. Each pack is complete in its own folder, with its own Readme, licence, naming manifest and proof, so you can copy one folder into a project and leave the others.

Made by Core Systems Asset Factory. Every sound is synthesised from code: no samples, no recordings, no third party audio, no generative audio model. Nothing here is musical.

## The kits

| Folder | Kit | Sounds | Loops |
|---|---|---|---|
| `VentsDucts/` | Vents and Ducts Sound Effects | 116 | 12 |
| `CrawlspacesTunnels/` | Clamber Crawl Crawlspaces and Tunnels: Surface Crawls, Squeezes, Hatches and Tunnel Sound Effects | 110 | 6 |
| `CrouchProneCover/` | Clamber Crawl Crouch, Prone and Cover: Crouches, Prone Crawls, Cover Slams and Hiding Place Sound Effects | 116 | 9 |
| | **Total** | **342** | **27** |

**Vents and Ducts**: Vents and Ducts is the inside of sheet metal ductwork: a narrow metal box around the body on every side, a tight bright ring and a short tail. The crawl grid puts every crawl through every kind of duct under one name, so a game picks the file from the move the animation plays and the duct the character is in; the weight ladders darken from light to heavy, so one weight switch drives them; the grate and the two duct crawls are lifecycles, the crawl itself a seamless loop to hold for as long as the character stays in the duct.

**Crawlspaces and Tunnels**: Crawlspaces and Tunnels is the low space under floors and through the ground: joists and boards close overhead, a dead boxy reflection and a short dark tail, dirt, gravel, mud, floorboards, concrete and rubble. The crawl grid puts every crawl on every surface under one name, so a game picks the file from the crawl the animation plays and the ground the character is on; the squeeze, the drop in and the climb out darken with weight and the slide under lengthens with the gap; the trapdoor, the hatch and the two crawls are lifecycles, every held crawl a seamless loop.

**Crouch, Prone and Cover**: Crouch, Prone and Cover is the body going low in the open and behind cover, and hiding: grass, sand, gravel and concrete under the body, cover of concrete, wood, metal and sandbags, and the close quiet of a locker, a closet and the space under a bed. The crouch, the drop to prone, the getting up and the four cover slams darken with weight, so one weight switch drives them; the four prone crawls and the three hiding places are lifecycles, every held crawl a seamless loop.

## Licence, the short version

**Royalty free. Commercial use. No attribution required.** Full terms in `LICENSE.txt` (each kit folder carries the same terms). Credit line, if you want one:

```
Sound effects: "Clamber Crawl" by Core Systems Asset Factory
```

## Proof

Each kit's `pack_proof.json` carries a sha256 and a full measurement record for every file: **3,137** signal checks across the three kits, 0 failed. They measure signal, not taste; listen to the free demo first.

*Core Systems Asset Factory · Clamber Crawl: Vent, Crawlspace and Prone Sound Effects in Three Packs (Vents and Ducts, Crawlspaces and Tunnels, Crouch, Prone and Cover) · 342 sounds*


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
