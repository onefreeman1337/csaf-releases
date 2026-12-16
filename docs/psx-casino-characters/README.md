# PSX Casino: 42 Low Poly 3D Staff, Guest and Heist Characters — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** PSX Casino: 42 Low Poly 3D Staff, Guest and Heist Characters  
**Engine:** Low-poly PSX-era 3D model packs (Blender 5.2.3 headless under Tools/blender + MPFB/MakeHuman, CC0 output): rigged, animated character packs of 12-14 bodies x 3 palette skins (40+ entities), 300-1,575 tris each, ONE 256 px RGB555 texture per skin, the CC0 Quaternius humanoid skeleton with its 45 CC0 clips, GLB per skin + FBX + OBJ + .blend, the shipped PSX shader; bodies are built from code and PAINTED by OpenAI over their own orthographic renders (Kernel/capture/image_gen.js --ref, ~$0.16 per character), projected back and baked (Kernel/poly3d/build_pack.js). PROVEN by Kernel/poly3d/psx_gate.js (sha256, GLB containers, PNG sizes, tri budgets, distinct skins, look sheets, pack law, --break-test) + fresh_install.js (blank Godot 4 import); the agent then LOOKS at every sheet and a fresh subagent on Fable reviews (operator 2026-10-23). Themes: everything the itch top-sellers shelf shows transacting, never one genre. Creatures and props open at Roadmap M1. See Wings/Poly3D/CLAUDE.md.  
**Docs published:** 2026-12-16


---

# PSX Casino - 42 rigged low poly characters for casino and heist games

Three PS1-style character packs from Core Systems Asset Factory in one purchase, each a separate download:

- **The House** (14 characters, 42 skins), the staff who run the floor. Own page: https://csaf.itch.io/the-house-psx-casino-staff
- **The Players** (14 characters, 42 skins), the guests who fill it. Own page: https://csaf.itch.io/the-players-psx-casino-guests
- **The Crew** (14 characters, 42 skins), the heist team who came to rob it. Own page: https://csaf.itch.io/the-crew-psx-casino-heist-crew

In total: 42 characters, 126 palette skins, 45 animation clips each on one CC0 humanoid skeleton, 1492 to 1499 triangles per character, one 256 px texture per skin. GLB, FBX, OBJ + MTL and Blender source for every character, and a PSX shader for Godot 4.

Each download is the same build the pack's own page serves, byte for byte: unzip it and read its own `Readme_for_Users.md` for the import notes (Godot 4, Unity 6, Unreal 5), the clip list and the per character table. Every pack carries its own `LICENSE.txt` and `NOTICE.txt`: the three licences are the same terms word for word (only the first line, the pack's name, differs) and the three notices are identical.

The three casts share one skeleton and one shader. No two packs share a model, texture or Blender file name, so the three `models/` and `blender_source/` folders can sit side by side in one project. Each pack's top level files (`Readme_for_Users.md`, `LICENSE.txt`, `NOTICE.txt`, `pack.json`) and its shader share their names with the other two packs (the shader is the same file in all three), so unzip each pack into its own folder.

## The characters

### The House

| character | triangles | skins |
| --- | --- | --- |
| Blackjack dealer | 1497 | 3 |
| Roulette croupier | 1497 | 3 |
| Pit boss | 1495 | 3 |
| Cocktail server | 1497 | 3 |
| Security officer | 1498 | 3 |
| Casino host | 1496 | 3 |
| Valet | 1498 | 3 |
| Cage cashier | 1497 | 3 |
| Bartender | 1498 | 3 |
| Poker dealer | 1495 | 3 |
| Slot technician | 1495 | 3 |
| Lounge singer | 1492 | 3 |
| Casino manager | 1497 | 3 |
| Surveillance operator | 1499 | 3 |

### The Players

| character | triangles | skins |
| --- | --- | --- |
| High roller | 1497 | 3 |
| Heiress | 1495 | 3 |
| Tourist | 1496 | 3 |
| Slot machine regular | 1497 | 3 |
| Card counter | 1496 | 3 |
| Party guest | 1499 | 3 |
| Rancher | 1498 | 3 |
| Blackjack regular | 1498 | 3 |
| Lucky winner | 1494 | 3 |
| Bus tour retiree | 1493 | 3 |
| Young whale | 1498 | 3 |
| Show night guest | 1496 | 3 |
| Craps regular | 1494 | 3 |
| Rich widow | 1493 | 3 |

### The Crew

| character | triangles | skins |
| --- | --- | --- |
| Mastermind | 1498 | 3 |
| Safecracker | 1498 | 3 |
| Hacker | 1498 | 3 |
| Getaway driver | 1498 | 3 |
| Muscle | 1498 | 3 |
| Grifter | 1497 | 3 |
| Demolitions expert | 1498 | 3 |
| Cat burglar | 1496 | 3 |
| Electrician | 1498 | 3 |
| Lookout | 1494 | 3 |
| Forger | 1497 | 3 |
| Pickpocket | 1497 | 3 |
| Inside man | 1496 | 3 |
| Fence | 1497 | 3 |

## Free sampler

The free sampler download on the itch page (https://csaf.itch.io/psx-casino-characters) holds one character from each pack, the blackjack dealer, the high roller and the mastermind (the same files each pack's own page gives away), with all three skins, every clip and the shader.

## Made with AI tools

The bodies were built by scripts an AI system wrote, and every texture is an AI image model's painting projected onto the mesh. Code: yes. Graphics: yes. Sounds: no. Text: no.

Core Systems Asset Factory · https://csaf.itch.io/psx-character-library holds every character pack we make, including these three.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
