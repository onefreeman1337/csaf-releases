# Emberwrit Skill Sets for RPG Maker MZ: 40 pixel battle skills, each an animation sheet + its own sound effect + an icon, ready for the Animations tab — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Emberwrit Skill Sets for RPG Maker MZ: 40 pixel battle skills, each an animation sheet + its own sound effect + an icon, ready for the Animations tab  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-04


---

# Emberwrit Skill Sets for RPG Maker MZ

40 pixel-art battle skills for RPG Maker MZ (tested on the MZ 1.10.0 runtime). Every skill is a 12-frame
animation sheet, its own sound effect and a 32x32 icon, installed by one plugin and a note tag. The same art ships as
Godot 4 SpriteFrames, GameMaker strips and plain PNG sheets at 96x96 and 48x48. Royalty-free in commercial games.

Eight families of five: Blade, Impact, Fire, Ice, Thunder, Wind, Earth and Water, Light and Support, Shadow and Status.

## RPG Maker MZ: install

1. Copy the three folders inside `rpgmaker_mz/` (`img`, `audio`, `js`) into your project folder. They only add
   files named `Emberwrit_*`, `EmberwritIcons.png` and `CSAF_EmberwritSkills.js`; nothing of yours is replaced.
2. Open the Plugin Manager, add **CSAF_EmberwritSkills** and turn it ON.
3. In a skill or item, write a note tag with the skill's key (the table below):
   - `<Emberwrit: flame_burst>` plays Flame Burst when the skill is used.
   - `<Emberwrit Icon: flame_burst>` gives the skill the Flame Burst icon (optional).

That is all. The tag replaces whatever the skill's Animation field says. Nothing is written into your
`data/Animations.json`: the plugin adds the 40 animations when the game starts.

| parameter | default | what it does |
| --- | --- | --- |
| Start ID | 2001 | the 40 animations take IDs 2001 to 2040 (slash first, void last). Use those numbers anywhere an animation ID is asked for, e.g. `$gameTemp.requestAnimation([$gamePlayer], 2001)` |
| Icon Base Index | 9000 | icon indexes 9000 to 9039 draw from `img/system/EmberwritIcons.png`; your IconSet.png is never edited |
| SE Volume | 90 | the volume each skill's sound plays at |
| Pixel Perfect | ON | draws these sheets with square pixels (only these sheets) |

How it plays: MZ 1.10 still runs the MV animation format, at a fixed 15 frames per second (4 game frames per
animation frame). Each sheet holds the 96 px art centred in the format's 192 px cells and plays at
200%, so one art pixel is two screen pixels. Skills marked **feet** in the table are placed on the target's
feet, the rest on its centre. On an ACTOR target MZ mirrors every animation, as it does for its own.
For scripts and other plugins: `CSAF_Emberwrit.animationId('slash')` and `CSAF_Emberwrit.iconIndex('slash')`.

## Godot 4

`engine_import/godot/96x96/`: one `<skill>.tres` SpriteFrames per skill plus its sheet. Add an AnimatedSprite2D,
set its Sprite Frames to the .tres and `play("play_fx")` (15 fps, loop off). Set the texture filter to Nearest so
the pixels stay square. `README_Godot.txt` in that folder says the same in three lines.

## GameMaker

`engine_import/gamemaker/96x96/` and `48x48/`: one strip per skill named `<skill>_strip12.png`. Import as a
strip of 12 frames, set the origin to the anchor pixel (`skills.json`), sprite speed 15 frames per second,
and destroy the instance on Animation End.

## Unity and anything else

Every skill is in `96x96/sheets/` and `48x48/sheets/` as a 12-frame horizontal strip, and frame by frame in
`frames/`. The 48 is drawn at 48, never shrunk from the 96. `frames.json` maps every frame to its sheet rectangle;
`skills.json` lists every skill with its anchor pixel at both sizes, hit frame, sound and MZ IDs.

## Sounds and icons

`sounds/wav/` and `sounds/ogg/`: one sound per skill, 44.1 kHz mono, cut to its animation: the skill flashes its target
on its hit frame, and `sounds.json` gives where each hit lands in its file. They are synthesised from code, not
recorded and not sampled. `icons/32x32/` holds the 40 icons, and `icons/emberwrit_icons_sheet.png` the same 8 x 5 sheet
the MZ plugin uses (row by row in table order).

## Anchors

- **centre**: put this point on the middle of the target.
- **feet**: put this point on the target's feet (the effect rises from the ground).

## The 40 skills

### Blade (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | `slash` | Slash | centre | 2 | 0.53 s | One clean diagonal cut: a bright crescent sweeps across the target and breaks into sparks. |
| 1 | `cross_slash` | Cross Slash | centre | 5 | 0.73 s | Two cuts in quick succession that cross in an X, then a flash where they meet. |
| 2 | `flurry` | Flurry | centre | 3 | 0.61 s | Three fast cuts from three angles, each leaving a thin trail and a spark. |
| 3 | `whirlwind` | Whirlwind | centre | 4 | 0.79 s | A full spinning cut: a ring of steel sweeps once around the target with speed streaks. |
| 4 | `rising_cut` | Rising Cut | centre | 2 | 0.48 s | An upward cut from below: a tall crescent climbs through the target and throws sparks skyward. |

### Impact (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | `punch` | Punch | centre | 0 | 0.40 s | A compact strike: a hard white star, a shock ring and a few speed lines. |
| 6 | `heavy_blow` | Heavy Blow | centre | 0 | 0.70 s | A crushing hit: a wide star, the air cracking in jagged lines, and stone chips flung out. |
| 7 | `combo` | Combo | centre | 0 | 0.70 s | Three quick hits that land in different places, each its own small burst. |
| 8 | `shockwave` | Shockwave | feet | 0 | 1.00 s | A ground strike: a ring of force rolls out along the floor, kicking up dust and grit. |
| 9 | `critical` | Critical Hit | centre | 0 | 0.96 s | The big one: an eight-point white star bursts over the target, then a shower of sparkles. |

### Fire (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | `ember` | Ember | centre | 4 | 0.71 s | A small fireball streaks in, bursts on the target and leaves curling smoke. |
| 11 | `flame_burst` | Flame Burst | centre | 1 | 1.18 s | An explosion of fire: a hot core swells, tongues of flame lick outward and upward, smoke rolls off. |
| 12 | `fire_pillar` | Fire Pillar | feet | 3 | 1.10 s | A column of fire erupts from the ground under the target and roars upward. |
| 13 | `inferno` | Inferno | feet | 3 | 1.25 s | A ring of flames rises all around the target, closes in, and burns down to embers. |
| 14 | `meteor` | Meteor | feet | 5 | 1.08 s | A blazing rock falls from the sky with a long trail, lands at the target's feet and blasts outward along the ground, throwing debris. |

### Ice (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 15 | `frost` | Frost | centre | 6 | 0.90 s | Ice crystals spiral in and lock around the target in a cluster, then shatter into glitter. |
| 16 | `ice_spike` | Ice Spike | feet | 2 | 0.95 s | Spikes of ice burst up from the ground under the target one after another, then crumble. |
| 17 | `blizzard` | Blizzard | centre | 4 | 1.29 s | A howling gust of snow and ice shards sweeps across the target from the side. |
| 18 | `freeze` | Freeze | feet | 8 | 1.05 s | A shell of ice grows up around the target from the feet, holds, cracks and shatters. |
| 19 | `hail` | Hailstorm | centre | 3 | 0.81 s | Shards of ice rain down at a slant, each one bursting into frost where it lands. |

### Thunder (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 20 | `spark` | Spark | centre | 1 | 0.50 s | Crackling arcs of static jump around the target in quick flickers. |
| 21 | `bolt` | Thunderbolt | centre | 2 | 1.44 s | A single bolt cracks down from the sky onto the target, a white flash, then fading sparks. |
| 22 | `chain_lightning` | Chain Lightning | centre | 2 | 1.03 s | A bolt strikes the target and forks into three branches that arc out across the field. |
| 23 | `thunderstorm` | Thunderstorm | centre | 1 | 0.98 s | Three bolts fall one after another across the target, each leaving a scorch flash. |
| 24 | `ball_lightning` | Ball Lightning | centre | 7 | 0.97 s | An orb of lightning gathers over the target, crackling and swelling, then bursts. |

### Wind, Earth and Water (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 25 | `gust` | Gust | centre | 3 | 1.19 s | Curling crescents of wind blow through the target, with leaves caught in the stream. |
| 26 | `tornado` | Tornado | feet | 4 | 1.39 s | A funnel of wind rises from the ground and spins around the target, then breaks apart. |
| 27 | `rockfall` | Rockfall | centre | 3 | 0.65 s | Boulders drop from above and crash onto the target in a burst of grit and dust. |
| 28 | `quake` | Quake | feet | 2 | 1.49 s | The ground splits under the target: cracks race outward and slabs of rock heave up. |
| 29 | `torrent` | Torrent | feet | 3 | 0.92 s | A column of water bursts up from the ground through the target and crashes down in a splash. |

### Light and Support (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 30 | `heal` | Heal | feet | 4 | 1.22 s | Soft green light rises from a ring at the target's feet, carrying sparkles and small crosses upward. |
| 31 | `holy_beam` | Holy Beam | feet | 3 | 1.04 s | A pillar of golden light drops from above onto the target and pulses, ringed with motes. |
| 32 | `revive` | Revive | feet | 6 | 1.10 s | Sparkles gather from every side into a column of light, a ring blooms at the feet, and the light lifts away. |
| 33 | `barrier` | Barrier | centre | 4 | 1.27 s | A six-sided shield of light folds up around the target, shimmers once and settles. |
| 34 | `power_up` | Power Up | feet | 3 | 0.46 s | A red-gold aura flares at the feet and arrows climb the target: attack raised. |

### Shadow and Status (5)

| # | key | skill | anchor | hit frame | sound | what it does |
| --- | --- | --- | --- | --- | --- | --- |
| 35 | `shadow_claw` | Shadow Claw | centre | 2 | 0.52 s | Three violet claw marks rake across the target from a curl of dark mist. |
| 36 | `curse` | Curse | centre | 7 | 0.92 s | A ring of dark sigils circles the target, tightens, and sinks into it with a violet pulse. |
| 37 | `poison` | Poison | centre | 3 | 0.84 s | A green cloud of venom bubbles up over the target, popping and dripping as it thins. |
| 38 | `drain` | Drain | centre | 2 | 0.65 s | Red motes of life are torn out of the target and spiral up and away toward the caster. |
| 39 | `void` | Void | centre | 10 | 1.05 s | A rift of darkness opens on the target, drags violet sparks into itself and snaps shut. |

## What was tested before this shipped

In a blank RPG Maker MZ 1.10.0 project, installed exactly as above with the default parameters, every one of the 40
skills was played on a battle target through MZ's own animation sprite: 480 frames read in order, each
sound fired once, each target flashed, the sheets drawn with square pixels, and an actor target mirrored. The pixels
MZ drew matched the shipped sheets (40 of 40) and icons (40 of 40) exactly;
the stock IconSet still drew its own icons; every sound decoded in MZ at its file's length (40 of 40).
The Godot 4.7.2 headless run loaded all 40 .tres files and built every frame and region exactly as declared.

## Licence and AI disclosure

Royalty-free for commercial and non-commercial games; no attribution required; do not resell or redistribute the files
as an asset pack (LICENSE.txt). The art and code were written with AI: every frame was drawn by a procedural generator
whose code was written with AI, and no image-generation model was used. The sounds are synthesised from code (no
samples, no generative-audio model). Copyright (c) 2026 Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
