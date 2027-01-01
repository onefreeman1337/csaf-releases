# Starfall Meadow: a 2D Starter Project for Godot 4.7: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Starfall Meadow: a 2D Starter Project for Godot 4.7  
**Engine:** Godot 4  
**Docs published:** 2027-01-01


---

# Starfall Meadow: a 2D Starter Project for Godot 4.7

A small, complete, playable 2D game for Godot 4.7 that you open, play, and then turn into your own. A top down meadow,
a player, three companions who talk, five star shards to find, a shrine that wakes when they are all found, a title
screen, a pause menu and an ending, all in plain GDScript, with a guide file written for your AI coding assistant.

## What is inside

- `godot/`: the Godot 4.7 project. Open this folder in Godot and press F5.
- 1 level written as text (`godot/data/meadow.txt`, 48 x 30 cells): edit a letter, press F5.
- 4 characters, each with a walk cycle and an idle pose for all four directions, 64 x 64 frames.
- A 16 px meadow tileset with a 47 shape upland set: plateau edges and cliffs are worked out from the level text.
- The Hearthwood pixel UI theme: dialogue box with a name plate and a typewriter, HUD, pause menu, title, ending.
- 7 sound effects and 3 music tracks, each looping from the loop point set for it in `scripts/game.gd` (AGENTS.md
  has the recipe for swapping in your own track).
- 4 MIT Godot addons doing the runtime effects: a Tidewater pond, Weatherglass leaves and fireflies, Emberflux bursts
  on every pickup, a Sigil Core seal over the shrine.
- 14 game scripts, each opening with a comment that says what it does, and 7 scenes.
- `godot/tools/check.gd`: a self-check with 25 tests (run it after any change; section 4).
- `godot/AGENTS.md`: the project guide for AI coding assistants, with `CLAUDE.md`, `GEMINI.md` and
  `.github/copilot-instructions.md` pointing to it.

## 1. Open and play

1. Install Godot 4.7 (this project was run on 4.7.2; older versions were not run).
2. In the Project Manager choose Import, pick `godot/project.godot`, and open it. The first open imports the assets.
3. Press F5.

Controls: move with WASD, the arrow keys, the left stick or the d-pad; talk with E, Space, Enter or pad A; pause with
Esc, P or Start; F11 toggles full screen. The picture scales by whole steps only, so a 1920 x 1080 screen shows every
pixel at exactly 2x.

Both of Godot's desktop renderers were run start to finish: Forward+ and Compatibility.

## 2. Make it yours

- **The level** is `godot/data/meadow.txt`: `.` meadow, `#` upland, `~` water, `P` start, `F` `D` `B` companions,
  `*` shards, `S` the shrine.
- **Every line of dialogue**, the title's name and tagline, the goal banners and the ending text are in
  `godot/data/dialogue.json`.
- **Effects** are exported settings: the shard burst (`burst_id` on the shard), the shrine seal (`seal_id`), the day
  and dusk weather and the dusk tint (on the meadow scene's script), the pond (`lake_preset` on the map).
- Step by step recipes (add a companion, add a sound, retile, restyle the UI) are in `godot/AGENTS.md`, section 6.

## 3. With an AI coding assistant

Point your assistant at the `godot/` folder. `AGENTS.md` tells it where everything is, how the level and dialogue data
work, what the `Game` autoload offers, and the rules that keep the project working (no preloads in the autoload, do not
edit the addons, the UI and world units). Most assistants read `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` or
`.github/copilot-instructions.md` on their own.

## 4. The self-check

From the `godot/` folder:

```
godot --headless --import
godot --headless --script res://tools/check.gd
```

`godot` means your Godot executable (its full path if it is not on your PATH); on Windows use the `_console.exe` that
sits beside the editor exe, or you will see no output. It compiles every script, checks the level text (one start, one
shrine, every shard and companion reachable on foot), checks every upland shape has a tile, checks every companion has
all its lines and that they fit the box, checks the title text and that every banner fits its plate, and loads every
scene and every sound and track the game plays. It prints `CHECK DONE | 25 passed | 0 failed` on the shipped project
and exits 1 on any failure.

## 5. What it is made from

Every art, sound and music file is a copy of a file from one of our free samplers; `SOURCE.txt` in each folder names
the sampler and the original file, and `LICENSE.txt` beside it is that sampler's licence:

- Characters: Wildmark Sampler, https://csaf.itch.io/wildmark-sampler
- Tiles: Verdant 00 Sampler, https://csaf.itch.io/verdant-00-sample
- UI theme: UI Kit Sampler, https://csaf.itch.io/ui-kit-sampler-12-free-pixel-ui-themes
- Sounds: Game Sound Effects Sampler, https://csaf.itch.io/game-sound-effects-sampler
- Music: Free Game Music Sampler, https://csaf.itch.io/free-game-music-sampler
- Addons: Godot 4 Shader and VFX Sampler, https://csaf.itch.io/godot-sampler

The full Godot packs behind the four addons (hundreds of presets) are in the CSAF Godot Collection:
https://csaf.itch.io/godot-collection

## 6. Licence and AI disclosure

See `LICENSE.txt`. In short: make and sell games with everything here; do not resell the project, its code or its
assets as a template or an asset pack. The code, the dialogue and the art are AI-generated (details in `LICENSE.txt`
and in each folder's licence).

More packs, guides and free tools: https://csassetfactory.com/

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
