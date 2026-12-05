# Dreadmark: Six Bosses — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Dreadmark: Six Bosses  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-05


---

DREADMARK: SIX BOSSES
=====================

Six side-view bosses in one style. Every one idles, stalks, winds up, strikes twice, staggers, roars and falls.

WHAT IS IN THIS PACK
--------------------
6 bosses drawn for a SIDE camera (platformers, metroidvanias, side-scrolling action), in one style, one
128-colour palette and one world scale, every one with a glowing crimson eye. Every boss has eight animations:

  idle       a looping rest
  walk       a looping stride
  attack     one-shot, with a named hit frame
  attack2    a second, different one-shot attack, with its own hit frame
  telegraph  a looping wind-up to play before an attack, so the player can read it coming
  stagger    a one-shot hit reaction
  enrage     a one-shot roar into the second phase
  death      a one-shot fall that ends down

Most animations have 6 frames. These have fewer, because a frame that carried a defect was dropped
rather than shipped: wendigo telegraph 5, wendigo death 5, stoneColossus attack 5, stoneColossus enrage 5, plagueToad idle 4, plagueToad walk 5, plagueToad attack2 5, plagueToad stagger 5, behemoth stagger 4, behemoth enrage 5.

Every animation faces RIGHT (east) and LEFT (west). That is 552 frames at each of two grid sizes,
256x256 and 128x128 pixels (1,104 frame files in all). The 256px frames are the master; the 128px set is
an exact 2:1 reduction of it, palette-locked. At rest they stand from 129px (plagueToad) to 174px (stoneColossus) tall
in the 256px cell, on one shared ground row.

  wendigo            Antlered skull on a gaunt bone body. Attack: raises a clawed arm high over
                      its antlers and rakes it down to the ground; hit frame 3. Attack 2: lunges
                      its skull forward with the jaws open in a bite; hit frame 3. Telegraph: both
                      clawed arms raised high over the antlers.
  minotaur           Bull-headed brute with iron-banded fists. Attack: raises both fists high
                      over its horns and brings them down to its belt; hit frame 4. Attack 2: an
                      uppercut, one fist driven high above the horns; hit frame 3. Telegraph: both
                      fists raised high and held.
  stoneColossus      Mossy granite golem with huge stone fists. Attack: draws a stone fist back
                      and punches straight forward; hit frame 3. Attack 2: raises both fists high
                      and slams them down wide and low; hit frame 4. Telegraph: both stone fists
                      raised high and held.
  plagueToad         Bloated blistered toad with a huge maw. Attack: rears its head up with an
                      enormous snapping maw; hit frame 3. Attack 2: hops up and lands flat on its
                      belly; hit frame 2. Telegraph: crouches low with its head pulled in.
  behemoth           Spiked tusked beast on four heavy legs. Attack: lowers its head and lunges
                      forward low, then draws back; hit frame 3. Attack 2: rears onto its hind
                      legs and slams both front feet down; hit frame 5. Telegraph: rears its front
                      up with both front feet lifted and held.
  demonLord          Horned demon with red wings and claws. Attack: raises a claw high above its
                      horns and drives it down and forward; hit frame 5. Attack 2: raises a claw
                      high and smashes it down in front; hit frame 4. Telegraph: its wings raised
                      high and open.

TWO EXTRA LAYERS FOR BOSS FIGHTS
--------------------------------
Every sheet also ships twice more, on the SAME layout, so a frame index means the same pose in all three:

  sheets/hitflash/  every opaque pixel painted #f4f8f5 (the palette's lightest colour): flash it for a frame
                    or two when the boss takes damage.
  sheets/phase2/    the same frames recoloured darker and redder, with the eyes turned gold: swap to these
                    after the enrage animation for the second phase of the fight. The crimson inside
                    open mouths and the toad's tongue shares the eye colour, so it turns gold too.
  phase2_map.json   the palette swap itself, colour to colour, if you would rather do it in a shader.

Both layers are made by code from the generated frames (a colour swap within the pack palette), not drawn
separately.

bosses.json: PIVOT, HIT FRAMES, SPEEDS
-------------------------------------
One record per boss: its role, hitFrames (the 0-based frame where attack and attack2 land), and pivot at each grid and
facing. pivot.x and pivot.y are pixels from the top-left of a cell: the foot column on the shared ground row.
normalizedX and normalizedYUp are the same point as 0..1 values, with Y counted from the bottom edge, for engines that
want a custom pivot. Each animation lists its frame count, a suggested fps and whether it loops.

HOW THE VIEWS WERE MADE, AND WHAT TO EXPECT
-------------------------------------------
The right-facing (east) frames are the generated art. Every left-facing (west) frame is an exact horizontal mirror of
the east frame with the same name, at both grid sizes (the 128px west set is mirrored from the 128px east set).

  - The minotaur and the behemoth are drawn in a three-quarter view (body turned a little toward the viewer, head in
  profile); the stone colossus is close to side-on; the wendigo, the toad and the demon lord are side profiles.
  - Painted effects the model added and the pack does not promise (sparkles, smoke, bursts) were removed by code: 21
  separate pieces, 2,343 pixels in all. A frame where such an effect was joined to the body was dropped instead.
  - The minotaur's thin tail cord was redrawn as a 1 pixel line, in the tail's own colour, in 13 frames (24 pixels) where
  the generator left the tuft floating. In 8 frames of its overhead smash and of the telegraph built from that rise, the tail swings out of sight.
  - The behemoth's telegraph lifts both front feet straight up and holds them, and the minotaur's is the fists-high rise
  of its attack, both played as a hold; the behemoth's attack plays its lunge out and back, so those middle frames repeat.
  - Attacks, stagger, enrage and death are one-shots. Some attacks end near the rest pose and others end on the blow,
  so blend or cut back to idle.
  - Moves play on the spot, so your code supplies the travel. The toad hops in place; the others stride.
  - The minotaur's torso turns toward profile mid-stride, so its far arm is hidden behind the body for two walk frames.
  - The toad's bite snaps UPWARD on a stretched neck, and the stretched head grows a row of dark nodules (its forward
  strike is attack2, the belly slam). The behemoth's roar opens a wide jaw that hides its trunk-like snout for three frames.
  - Stagger is a short recoil on most bosses, not a knock-back; the wendigo and the minotaur barely move.
  - Deaths end down but not all lie flat: the colossus, the toad and the behemoth lie on the ground, the demon lord falls
  flat with its wings spread, the wendigo ends low on its knees and forearms and the minotaur on its knees and hands.
  Several keep the eye lit.

FOLDERS
-------
  256x256/frames/                552 individual PNGs, one animation frame each
  128x128/frames/                552 individual PNGs, one animation frame each
  256x256/sheets/                48 sheets, one per boss per animation, two rows
  128x128/sheets/                48 sheets, one per boss per animation, two rows
  256x256/sheets/hitflash/       48 hit-flash sheets, same layout
  128x128/sheets/hitflash/       48 hit-flash sheets, same layout
  256x256/sheets/phase2/         48 phase-2 sheets, same layout
  128x128/sheets/phase2/         48 phase-2 sheets, same layout
  engine_import/strips/256x256/  96 strips, one per boss per animation per facing
  engine_import/strips/128x128/  96 strips, one per boss per animation per facing
  engine_import/godot/           110 files: 12 Godot 4 SpriteFrames resources (.tres) with their sheets
  frames.json                    every frame's sheet, x, y, w, h at the 256px grid (halve them for 128px)
  bosses.json                    pivot, hit frames, frame counts, fps and looping per boss
  phase2_map.json                the phase-2 palette swap and the hit-flash colour
  pack.json                      the manifest: palette, grids, bosses, animations, which ones are one-shots

SHEET LAYOUT
------------
Columns are the animation frame index, 0..n-1. Row 0 faces right (east), row 1 faces left (west). frames.json gives
every frame's exact rectangle, so nothing has to be counted by hand.

GODOT 4
-------
Copy an engine_import/godot/<grid>/ folder anywhere in your project and load a .tres. Each one is a SpriteFrames with
that boss's animations already named (idle_east, attack2_west, telegraph_east and so on), regions sliced and fps set;
one-shots do not loop. Texture paths are RELATIVE, so the folder works wherever you put it. Both grids were loaded in
headless Godot before shipping and the engine built every declared frame.

OTHER ENGINES
-------------
Unity, GameMaker, Construct, Phaser and the rest: use the strips, the sheets with frames.json, or the single frames, and
set each pivot from bosses.json. Every frame of a boss shares one cell and one pivot, so frames swap in place.

THE CONSISTENCY PROOF
---------------------
Every figure below was re-derived from the shipped files by our pack gate immediately before this file was written:

  1,680 files are real PNGs, not renamed JPEGs
  1,680 files decode to real pixels
  1,680 files are exactly one cell, or a whole multiple of it
  52,937,556 opaque pixels, every one of them inside the declared 128-colour palette
  271,319,040 pixels carry strictly binary alpha: no anti-aliasing, no soft upscale
  2,208 frame-map checks: every declared frame lands inside its sheet and has a real file at both grids
  1,680 assets present at BOTH grid sizes

LICENCE
-------
See LICENSE.txt. Short version: commercial use is permitted, in as many projects as you like, and you do not need to
credit us. You may not resell the art itself as an asset pack.

AI DISCLOSURE
-------------
This pack is AI-generated art, and the store page says so.

  Code      yes  (the pipeline, the gates and the engine exporters are AI-written)
  Graphics  yes  (the sprites are generated with PixelLab, a pixel-art diffusion model, on a paid plan whose terms
                  permit commercial use, then palette-snapped, cleaned and reviewed frame by frame)
  Sounds    no   (there are none)
  Text      no   (there is no narrative content)

Every animation was reviewed frame by frame, by the builder and by an independent reviewer, before this pack shipped.

Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
