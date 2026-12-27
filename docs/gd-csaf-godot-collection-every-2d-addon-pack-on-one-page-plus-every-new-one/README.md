# Godot Library: All 47 Godot 4 Shader, 2D VFX and Addon Packs + Every New One: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Godot Library: All 47 Godot 4 Shader, 2D VFX and Addon Packs + Every New One  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Store page:** https://csaf.itch.io/godot-collection  
**Docs published:** 2026-12-27


---

# CSAF Godot Collection - 47 addon packs for Godot 4 in one project

Every paid Godot addon pack from Core Systems Asset Factory in one download: **47 addons, 2,431 presets**, all loading together in one
Godot 4.7 project. Weather, water, fog of war, lighting, shadows, occlusion, movement dust, combat VFX, spell seals, breakables, doors, small life,
sea life, journey maps, tapestries, tarot, notices, jigsaw puzzles, battle damage, material ageing, trees that fall and statues struck from your own sprites. 2D only. Every preset is computed at runtime by
shaders, particles or `_draw()` code, with its parameters exposed.

- **Godot version:** built and tested on **Godot 4.7.2**, under **both renderers: Forward+ and Compatibility**. Older 4.x versions were NOT run, so they are not claimed.
- **The addons are the same files as the single packs:** each `addons/<name>/` folder here is byte for byte the folder in that pack's own download.
  The demos moved from `demo/` to `demos/<name>/`; two demo walkers were renamed so they can share a project.
- **AI:** every shader, scene and script was written by an AI (see LICENSE.txt).

## Try it

1. Unzip anywhere. In the Godot Project Manager press **Import** and pick `godot/project.godot`. The first import takes a minute or two.
2. Press **Play**. The browser shows one card per addon; arrows or the mouse choose, **Enter** or a click opens that pack's own demo, and **F10** comes back from any demo.
   A demo's own keys are listed in `docs/<name>/Readme_for_Users.md`.
3. Open **The World**, the bar under the cards: one town at dusk with 18 of the addons running at once, each through the public calls its own Readme shows.
   A traveller walks it by itself; arrows or WASD take over. The source is `godot/collection/world.gd`, about 580 lines, and it is a fair example of how they combine.

The first time a scene opens, the screen says it is drawing while shaders compile. That can take a few seconds once, and Godot keeps the result.

## Use one in your game

Copy `godot/addons/<name>/` into your own project's `addons/` folder, as that pack's Readme says. There is no plugin to enable; the classes register themselves. Keep the folder name, because each addon's scenes reference
`res://addons/<name>/` by path. Copy one, some or all of them: no addon depends on another, none uses `demos/` or `collection/`, and all 47 load together with no class name clash.

## Memory

Vivarium and Fathom paint each species into a texture once and keep it, shared between nodes. A game showing a few species at game size uses little. At the large size the store pictures use, opening all 60 Fathom presets one after another in one run reached about 900 MB of textures, and Vulkan on our test machine's integrated AMD Radeon then began refusing buffers. If you swap species a lot, call `FathomAtlas.clear_cache()` or `VivariumAtlas.clear_cache()` after a scene change: with that call the same 60 presets stayed under 30 MB with no errors.

## One measured limit under Compatibility

Every addon loads and runs alone and together. One stress case is not safe under Compatibility: with Cartography and Fogbank scenes alive at the same time, half of each kind, 56 scenes ran clean three times out of three, and 64 crashed the engine three times out of three. Forward+ ran 96 with no crash. Raising `rendering/gl_compatibility/item_buffer_size` in Project Settings to 131072 moved the crash point up, to between 80 and 96 scenes. Each addon alone, and these two together at up to 56 scenes, ran clean under both renderers.

**Runecast, Starchart and Planchette on Windows.** With finished drawings from all three on one screen under Compatibility, the native AMD OpenGL driver on our test machine's AMD Radeon timed out in 4 runs of 4. Each of the three ran clean on its own. Over ANGLE (Direct3D 11) the same screen ran clean on the same card. If your game puts two or more of these drawings on screen together under Compatibility on Windows, set `rendering/gl_compatibility/driver.windows` to `opengl3_angle` in Project Settings. Forward+ is not affected.

## What is inside

| addon | what it is | presets | page |
| --- | --- | --- | --- |
| `addons/emberflux/` | Combat VFX: slashes, bursts, projectiles, auras and status marks | 120 | only in this collection |
| `addons/sigil_core/` | Procedural magic circles and spell seals that cast, hold and break | 60 | [its page](https://csaf.itch.io/sigil-core-godot) |
| `addons/weatherglass/` | 2D weather and atmosphere shaders: rain, snow, fog, storms | 48 | only in this collection |
| `addons/verdigris/` | Material ageing shaders: rust, patina, frost, moss and wear on your own sprites | 48 | only in this collection |
| `addons/tidewater/` | 2D water: top-down bodies, side-on liquids, falls and underwater filters | 48 | [its page](https://csaf.itch.io/tidewater-godot) |
| `addons/jigsaw/` | Jigsaw puzzles cut from any picture, a one-call minigame | 48 | only in this collection |
| `addons/lantern/` | 2D lighting: light shapes, living flames, a day clock and darkness layers | 48 | only in this collection |
| `addons/cartography/` | A journey map that draws itself as the player explores, PNG export | 48 | [its page](https://csaf.itch.io/cartography-godot) |
| `addons/arras/` | The playthrough woven into a tapestry, 48 scenes, acts frozen when woven | 48 | only in this collection |
| `addons/broadsheet/` | Letters, notices and coins drawn from your game data | 48 | only in this collection |
| `addons/augury/` | 78 tarot cards drawn in code, eight deck styles, upright and reversed | 78 | [its page](https://csaf.itch.io/augury-godot) |
| `addons/fogbank/` | 2D fog of war with walls, vision cones and explored memory | 48 | only in this collection |
| `addons/gnomon/` | Sprite shadows cast from your own sprites, y-sorted and non-stacking | 48 | only in this collection |
| `addons/glimpse/` | See characters behind trees, walls and roofs, 48 occlusion styles | 48 | only in this collection |
| `addons/smithereens/` | 2D breakables cut from your own sprite, broken the way their material would | 48 | [its page](https://csaf.itch.io/smithereens-godot) |
| `addons/kickup/` | Surface aware movement dust: steps, landings, skids, dashes, wall slides | 48 | only in this collection |
| `addons/scathe/` | Battle damage drawn into your own sprites as HP falls | 49 | only in this collection |
| `addons/vivarium/` | 48 species of small life drawn in code, placed from your TileMapLayer | 48 | only in this collection |
| `addons/threshold/` | 48 door, gate and chest openings rebuilt from your own tiles | 48 | only in this collection |
| `addons/fathom/` | Underwater levels: 48 sea creatures and 12 seas drawn in code | 60 | [its page](https://csaf.itch.io/fathom-godot) |
| `addons/timber/` | Choppable trees cut from your own TileMapLayer: 48 fell styles | 48 | [its page](https://csaf.itch.io/timber-godot) |
| `addons/warhost/` | Army battles soldier by soldier under generated banners: 48 staged battles | 48 | only in this collection |
| `addons/township/` | NPC daily routines on your own map, and 50 working places that wake with their people | 50 | only in this collection |
| `addons/wrack/` | Aftermath recipes that burn, ruin, overgrow or flood your own TileMapLayer | 40 | in this collection and in the [Faultline](https://csaf.itch.io/faultline-godot) volume |
| `addons/plinth/` | Statues struck from your own sprites: 48 materials, live petrify and a carved base | 48 | [its page](https://csaf.itch.io/plinth-godot) |
| `addons/dungeon_forge/` | Dungeons, caves and towns generated onto your own tiles: 48 level recipes | 48 | [its page](https://csaf.itch.io/dungeon-forge-godot) |
| `addons/cloudshadow/` | Cloud shadows that fall by surface on your own tiles: 48 skies | 48 | [its page](https://csaf.itch.io/cloudshadow-godot) |
| `addons/creel/` | Fishing on your own water tiles: cast, bite, reel duel and 48 catches drawn in code | 48 | in this collection and in the [Undertow](https://csaf.itch.io/undertow-godot) volume |
| `addons/seam/` | Mining and destructible ground on your own TileMapLayer: 48 strata, ores and gems | 48 | in this collection and in the [Faultline](https://csaf.itch.io/faultline-godot) volume |
| `addons/equinox/` | Seasons drawn onto your own tiles: snow, autumn, spring and summer in 48 looks | 48 | [its page](https://csaf.itch.io/equinox-godot) |
| `addons/refectory/` | Plated dishes drawn from your recipes: 20 dish forms on 16 vessels, 46 demo dishes | 46 | [its page](https://csaf.itch.io/refectory-godot) |
| `addons/barrage/` | Undertale-style dodge phases for your battles: 48 attacks, projectiles drawn in code | 48 | [its page](https://csaf.itch.io/barrage-godot) |
| `addons/aviary/` | 48 bird species drawn in code that perch, peck and swim on your own tiles | 48 | [its page](https://csaf.itch.io/aviary-godot) |
| `addons/sentiment_tether/` | Feelings drawn onto your own portraits and party bonds drawn as cords: 96 presets | 96 | [its page](https://csaf.itch.io/sentiment-tether-godot) |
| `addons/foreshore/` | Shorelines drawn along your own tiles: surf, spray, wet sand and a moving tide, 48 coasts | 48 | in this collection and in the [Undertow](https://csaf.itch.io/undertow-godot) volume |
| `addons/escapement/` | Clockwork gear puzzles drawn in code: seeded, always solvable, 48 mechanisms | 48 | [its page](https://csaf.itch.io/escapement-godot) |
| `addons/schuss/` | Downhill run minigames drawn in code: ski, sled, mine cart and raft, 48 courses | 48 | [its page](https://csaf.itch.io/schuss-godot) |
| `addons/wake/` | Wakes, splashes and rain rings on your own water tiles, clipped to your shore: 48 styles | 48 | in this collection and in the [Undertow](https://csaf.itch.io/undertow-godot) volume |
| `addons/runecast/` | Rune casts drawn in code: 12 generated alphabets, 4 spreads, 48 readings your game acts on | 48 | in this collection and in the [Soothsay](https://csaf.itch.io/soothsay-godot) volume |
| `addons/starchart/` | Star charts that draw themselves: 12 styles, 4 chart kinds, 48 readings your game acts on | 48 | in this collection and in the [Soothsay](https://csaf.itch.io/soothsay-godot) volume |
| `addons/planchette/` | Spirit boards that spell any word: 12 styles, 4 layouts, 48 boards, a reading your game acts on | 48 | in this collection and in the [Soothsay](https://csaf.itch.io/soothsay-godot) volume |
| `addons/reef/` | Reefs grown on your own TileMapLayer: 12 families in 4 waters, 48 presets, swaying on one current, cut to the open water | 48 | [its page](https://csaf.itch.io/reef-godot) |
| `addons/worlds/` | World maps generated from a seed: rivers, kingdoms, cities, roads and names, 48 styles | 48 | [its page](https://csaf.itch.io/worlds-godot) |
| `addons/overworlds/` | Level select maps generated from a seed: trails, run charts, islands and hubs, paths that ink in, 48 styles | 48 | [its page](https://csaf.itch.io/overworlds-godot) |
| `addons/clemency/` | Mercy battles: fight, talk or spare, your own enemies redrawn in one bit, 48 styles | 48 | only in this collection |
| `addons/reels/` | Slot machines drawn in code: 8 themes, 6 cabinets, 48 machines, exact pay tables and a result for every spin | 48 | only in this collection |
| `addons/kept_battle/` | ATB battles from JSON: 48 techs and 8 chords drawn in code, enemy AI tables, a battle UI and a demo encounter | 56 | only in this collection |

That is **2,431 presets** in all. Each addon's full preset list and every parameter are in `docs/<name>/Readme_for_Users.md`.

## New packs

New CSAF Godot addon packs are added to this download on the day they launch, at no extra cost if you already own it. No promise is made about how many or how often. itch shows the new file on your download page.

## Licence

See `LICENSE.txt`. Short version: use everything in any number of your games, royalty free, no credit required; no resale or redistribution of the files as a pack; no AI training.
Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
