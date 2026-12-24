# Free PS1 Style Starter Kit for Godot 4 — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Free PS1 Style Starter Kit for Godot 4  
**Engine:** Godot 4.7.2 addon packs (Tools/godot, GDScript + .gdshader, 2D-first): Line A1 VFX and shader packs of 40+ runtime-computed presets with exported parameters, compiling under BOTH Forward+ and Compatibility; Line A2 ports of CSAF's SOLD RPG Maker winners (sigil-core, wrack, jigsaw); Line B Chronicle's systems re-shipped with their designed look after the JRPG has played them (M1). PROVEN by Kernel/godot/gd_gate.js (headless import + --check-only parse + demo run, then every preset photographed WINDOWED under forward_plus and gl_compatibility against an empty-stage control, two visibility instruments, dedupe.js + a pixel-level pair check, raw-source, docs, no .godot cache; the agent then LOOKS). See Wings/Godot/CLAUDE.md.  
**Docs published:** 2026-12-24


---

# Free PS1 Style Starter Kit for Godot 4

A small playable 3D project you open in Godot and run: a knight you control in third person, a village yard drawn
with a PS1 style shader, two villagers to talk to (one of them wanders the yard), eight gems to collect, a title screen, a pause
screen and a looping music track. Every script is GDScript, commented line by line for someone learning Godot.

The characters, the shader, the sounds and the music come from three free CSAF samplers. Their three full libraries,
and the collection of every CSAF Godot pack:

- PSX Character Library (every character pack): https://csaf.itch.io/psx-character-library
- Sound Library (every sound effects pack): https://csaf.itch.io/sound-library
- Music Library (every music pack): https://csaf.itch.io/music-library
- Godot Collection (every CSAF Godot pack): https://csaf.itch.io/godot-collection

## Run it

1. Unzip anywhere. The folder `godot/` is the Godot project.
2. Open Godot **4.7.2**, choose **Import**, pick `godot/project.godot`, then **Import & Edit**.
3. Press **F5** (Run Project). The title screen opens.

The first import takes a little while: Godot imports the three character models and the sounds. Tested on Godot
4.7.2 only; older 4.x versions were NOT run.

Renderers: the project runs under **Forward+** and under **Compatibility** (Project > Project Settings > Rendering >
Renderer). On Windows, Compatibility runs on ANGLE (`rendering/gl_compatibility/driver.windows = "opengl3_angle"`
in `project.godot`). Both were run before release with zero error lines.

## Controls

| action | keyboard / mouse | gamepad |
| --- | --- | --- |
| move | W A S D or the arrow keys | left stick |
| run | Shift (hold) | right shoulder RB (hold) |
| jump | Space | A (bottom face button) |
| talk, next line | E or Enter | X (left face button) |
| turn the camera | mouse (click the game window first) or Q / R | right stick |
| pause | Esc or P | Start |
| menus | arrows + Enter, Space or E | d-pad + A |

Every action is created in code in `scripts/game_input.gd`, so the list above is the whole story; change a key there.

## What is in the yard

- **The knight** (`iv_knight` from the PSX Characters Sampler) is the player: idle, walk, jog when running, a jump
  (the airborne Jump clip, then Jump_Land on touchdown; `player.gd` explains why Jump_Start is left out), footstep and
  landing sounds, a blob shadow, and a camera on a SpringArm3D that pulls in when a wall or the cottage is behind it.
- **The innkeeper** (`gh_innkeeper`) stands by the cottage. Walk up and press E: the dialogue box types his lines with
  a blip sound and he plays his talking clip. Collect all eight gems and his lines change.
- **The elf lord** (`ef_lord`, the sampler's name for him) wanders the west side of the yard by himself; walk up and
  press E and he has one line of his own.
- **Eight gems** spin and bob around the yard. Each one plays a pickup sound; the eighth plays a bigger one and the
  counter turns gold.
- **The yard** is built from Godot primitives in `scripts/yard.gd`: ground, path, pond, cottage, well, fence, trees,
  crates, barrels, a hay bale and a bench. Every surface is drawn with the sampler's PS1 shader and a small texture
  painted in code (`scripts/ps1.gd`), so there are no texture files to manage.
- **Title screen** with START / QUIT, and a **pause menu** (Resume, Restart, Title screen, Quit) that dims the scene and
  lowers the music.
- **One music track** that loops from the point its composer marked, not from the start.

## The files

```
godot/
  project.godot          480 x 270 game drawn at 2x in a 960 x 540 window, two autoloads
  scenes/title.tscn      the first scene: the title screen
  scenes/yard.tscn       the level
  scripts/
    game_input.gd        (autoload GameInput) every input action, made in code
    music.gd             (autoload Music) the looping track, kept playing between scenes
    title.gd             the title screen: the yard behind it, the logo, the menu
    yard.gd              builds the whole level, places everyone, runs gems, talking and pause
    player.gd            the third person controller and its camera
    npc.gd               a villager who can talk and, if asked, wander
    psx_model.gd         loads a sampler character and plays its clips
    ps1.gd               the PS1 look: shader materials and textures painted in code
    pickup.gd            a gem you collect
    dialogue_box.gd      the typewriter dialogue box with a name tag
    pause_menu.gd        the pause menu
    ps1_window.gd        the blue gradient window every menu uses
    pixel_text.gd        a 5 x 7 pixel font drawn with rectangles (no font file)
    sfx.gd               every sound effect goes through Sfx.play() (silent in a headless run)
    shadows.gd           the round blob shadow under characters and gems
    ground_stick.gd      keeps a blob shadow on the ground when its owner jumps
  assets/
    characters/          3 characters + the PSX shader (licence: LICENSE.txt + NOTICE.txt in that folder)
    sfx/                 7 sounds (licence: LICENSE.txt in that folder)
    music/               1 track (licence: LICENSE.txt in that folder)
```

Each `assets/` folder also has a `SOURCE.txt` naming the free sampler page and the original file name of every file.

## Make it yours

- **Swap the player or a villager.** In `scripts/yard.gd` change `PLAYER_MODEL`, `TALKER_MODEL` or `WANDERER_MODEL` to
  any `<id>_skin0.glb` from the PSX Characters Sampler (40 characters) or a CSAF PSX character pack: every one shares the
  same skeleton and the same 46 clips, so the controller keeps working. Copy the model's folder into
  `godot/assets/characters/` first.
- **Use another clip.** Every sampler character carries these 46 clips. Godot drops `_Loop` from the name and marks the
  clip looping (`Walk_Loop` plays as `Walk`): A_TPose, Crouch_Fwd_Loop, Crouch_Idle_Loop, Dance_Loop, Death01,
  Driving_Loop, Fixing_Kneeling, Hit_Chest, Hit_Head, Idle_Loop, Idle_Talking_Loop, Idle_Torch_Loop, Interact,
  Jog_Fwd_Loop, Jump_Land, Jump_Loop, Jump_Start, PickUp_Table, Pistol_Aim_Down, Pistol_Aim_Neutral, Pistol_Aim_Up,
  Pistol_Idle_Loop, Pistol_Reload, Pistol_Shoot, Punch_Cross, Punch_Enter, Punch_Jab, Push_Loop, Roll, Roll_RM,
  Sitting_Enter, Sitting_Exit, Sitting_Idle_Loop, Sitting_Talking_Loop, Spell_Simple_Enter, Spell_Simple_Exit,
  Spell_Simple_Idle_Loop, Spell_Simple_Shoot, Sprint_Loop, Swim_Fwd_Loop, Swim_Idle_Loop, Sword_Attack,
  Sword_Attack_RM, Sword_Idle, Walk_Formal_Loop, Walk_Loop. Play one with `model.play("Sword_Attack")` (see
  `psx_model.gd`).
- **Change what people say.** The `lines` arrays in `scripts/yard.gd` (`_spawn_people`); one string per box.
- **Move or add gems.** `GEM_SPOTS` at the top of `scripts/yard.gd`; the counter follows the count.
- **Tune the feel.** In `scripts/player.gd`: `walk_speed` (2.4), `run_speed` (5.2), `jump_velocity` (5.0), `turn_speed`
  (12.0), `mouse_sensitivity` (0.004), `camera_distance` (4.2). In `scripts/npc.gd`: `walk_speed` (1.3), `talk_radius`
  (2.4), `wander_area` (a Rect2 of x, z, width, depth in metres). The typing speed is `CHARS_PER_SECOND` (38) in
  `scripts/dialogue_box.gd`.
- **Tune the PS1 look.** In `scripts/ps1.gd`: `FOG` (the fog and sky colour), `FOG_START` (9 m) and `FOG_END` (34 m), and
  `SNAP` (the vertex snapping grid, set to the 480 x 270 game size). The shader itself
  (`assets/characters/shaders/godot_psx.gdshader`) has these uniforms: `albedo` (the texture), `snap_resolution`,
  `affine_strength` (texture warp), `colour_levels` (colour depth), `dither`, `fog_colour`, `fog_start`, `fog_end`,
  `brightness`.
- **Change the music.** `TRACK` and `LOOP_START_SAMPLES` in `scripts/music.gd`. The loop point comes from the music
  sampler's README table; for another track, look up its own loop start there.

## Licences

- **The code is MIT** (`godot/LICENSE_CODE.txt`): every script, both scenes and `project.godot`. Use it, change it, ship
  it in anything, free or paid.
- **The assets keep the licences their samplers ship**, unchanged, in each `assets/` folder: use the characters, sounds
  and music free in your games, commercial too, no credit needed; do not resell or redistribute the model, sound or
  music files themselves as assets. Read each folder's `LICENSE.txt` for the exact words.
- The top level `LICENSE.txt` sums both up.

**AI disclosure:** the code was written with AI tools. The characters' bodies and textures are AI-generated. The sound
effects are synthesised by AI-written code and the music is composed by AI-written code (no generative audio model).
The dialogue lines are AI-written.

## Where the assets come from (all free)

- PSX Characters Sampler: https://csaf.itch.io/psx-characters-sampler
- Game Sound Effects Sampler: https://csaf.itch.io/game-sound-effects-sampler
- Free Game Music Sampler: https://csaf.itch.io/free-game-music-sampler

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
