# Deepwarren Forge: 11 Golem and Fire Monster Sprites — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Deepwarren Forge: 11 Golem and Fire Monster Sprites  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Docs published:** 2026-12-04


---

DEEPWARREN · The Forge Below
============================

Eleven top-down monsters, combat-complete: idle, walk, strike, hurt and death in four directions.

WHAT IS IN THIS PACK
--------------------
Eleven monsters in three casts, combat-complete. THE FORGE: ironGolem, animatedArmour,
clockworkSentinel, minotaur. THE BURNING DEEP: fireSalamander, obsidianHound, magmaCrab, emberImp.
THE GOLEM QUARRY: clayGolem, crystalGolem, sandGolem. Every one of them has:

  idle   1 frame x 4 directions (south, west, east, north), a still standing pose
  walk   6 frames x 4 directions (south, west, east, north), a looping walk
  strike 6 frames x 4 directions (south, west, east, north), a one-shot attack: fists, claws, jaws, pincers, horns, or the minotaur's axe
  hurt   6 frames x 4 directions (south, west, east, north), a one-shot flinch that returns to the standing pose
  death  6 frames x 4 directions (south, west, east, north), a one-shot fall

That is 100 frames per character and 1,100 frames in the pack at each of 2 grid sizes: 160x160 and
80x80 pixels. The 160px frames are the master, drawn natively (nothing in them is upscaled); the
80px set is an exact 2:1 reduction of it, palette-locked, so it stays crisp. In the 160px cell the
south idles measure 72 to 123px tall; the cell is that large so strikes at full reach and deaths lying
flat fit without clipping.

  animatedArmour     Empty horned plate armour with a shield. Strike: punches
                     with its free fist in profile while the shield swings back; head-on it sweeps
                     the shield across its chest.
  clayGolem          A squat round terracotta clay golem. Strike: punches in
                     profile; head-on it hunches and brings its mitten fists together; from behind
                     both arms rise over its head.
  clockworkSentinel  A brass orb automaton with one cyan lens. Strike: reaches
                     out with a claw in profile; head-on and from behind both claws come together
                     under the orb.
  crystalGolem       A white quartz golem with crystal spikes. Strike: throws a
                     big crystal-fist punch in profile and holds it; head-on it hunches with the
                     fists together; from behind it flexes both arms up at its sides.
  emberImp           A small ember-red imp with black horns. Strike: rakes out
                     with a clawed hand in profile; head-on it ducks its horned head in a butt;
                     from behind one arm rises high and comes down.
  fireSalamander     A black salamander spotted ember-orange. Strike: snaps its
                     jaws open and shut, widest head-on; from behind the body hunches low.
  ironGolem          A riveted iron golem with a visored head. Strike: throws a
                     lunging punch in profile; head-on it hunches and brings both fists together
                     at the waist.
  magmaCrab          A basalt crab that scuttles sideways. Strike: snaps its
                     pincers closed and open.
  minotaur           A bull-headed minotaur with a double axe. Strike: winds
                     the double axe up behind and over its shoulder and chops it down in front of
                     its feet.
  obsidianHound      A coal-black hound with crimson spikes. Strike: springs
                     forward and lands in profile; head-on it ducks its head low and snaps its
                     jaws open.
  sandGolem          A hunched golem of golden sandstone. Strike: punches in
                     profile; from behind its right arm rises beside its head and swings down.

ONE STYLE, ONE SCALE
--------------------
All eleven share one 128-colour palette: the 44 colours of the Deepwarren series palette, plus 84
more fitted to this cast, so they sit beside the earlier Deepwarren monsters without a colour clash.
They are drawn to one scale in one cell, so they stand in the same scene without resizing: the ember
imp is 74px tall, the clay golem 98px, the minotaur 115px and the crystal golem 110px. Every
monster's feet stand on row 148 of the 160px cell (row 74 of the 80px cell).

HOW THE VIEWS WERE MADE (disclosed so you are not surprised)
-----------------------------------------------------------
South (front) and north (back) are generated art for every state. For the side views, one profile
was generated and the other is its exact horizontal mirror:

  The WEST death is the generated EAST death mirrored, pixel for pixel, for: animatedArmour, clayGolem, clockworkSentinel, crystalGolem, emberImp, fireSalamander, ironGolem, magmaCrab, minotaur, obsidianHound, sandGolem.
  The WEST hurt is the generated EAST hurt mirrored, pixel for pixel, for: animatedArmour, clayGolem, clockworkSentinel, crystalGolem, emberImp, fireSalamander, ironGolem, magmaCrab, minotaur, obsidianHound, sandGolem.
  The WEST idle is the generated EAST idle mirrored, pixel for pixel, for: animatedArmour, clayGolem, clockworkSentinel, crystalGolem, emberImp, fireSalamander, ironGolem, magmaCrab, minotaur, obsidianHound, sandGolem.
  The WEST strike is the generated EAST strike mirrored, pixel for pixel, for: animatedArmour, clayGolem, clockworkSentinel, crystalGolem, emberImp, fireSalamander, ironGolem, magmaCrab, minotaur, obsidianHound, sandGolem.
  The WEST walk is the generated EAST walk mirrored, pixel for pixel, for: animatedArmour, clayGolem, clockworkSentinel, crystalGolem, emberImp, fireSalamander, ironGolem, magmaCrab, minotaur, obsidianHound, sandGolem.

(Checked pixel for pixel at the 160px master; the 80px set is reduced from it facing by facing.)
Anything carried on one side therefore swaps sides between east and west in those cycles: the
minotaur's axe and the animated armour's shield change hands in the west views.

The magma crab is the one exception to "one profile generated": a crab moves sideways, so its east
row is its FRONT view (the same frames as south) and its west row is that mirrored. It shows its
stalk eyes and both pincers whichever way it scuttles.

  * Strikes, hurts and deaths are one-shots: every strike plays out once and every hurt returns to
  the standing pose.
  * Edits to the generated art, all of them pixel edits of the model's own frames: a painted ground
  shadow was erased under the sand golem's front idle and under the fire salamander; a small plate
  on the back of the clockwork sentinel's orb that read like a letter was painted over with the
  orb's own brass; the magma crab's stalk eyes in its walk were recoloured from violet to the cast's
  cyan; a few painted sparks and specks were removed from individual strike and death frames.
  * Some head-on and back-view strikes and hurts are small, because a punch, a bite or a flinch
  toward or away from the camera barely changes the outline. The obsidian hound, the fire salamander
  and the clockwork sentinel move least in those views.
  * Magma crab: it is drawn facing you in all four directions, so its side and back rows repeat its
  front view. A crab scuttles sideways, and its generated side and back views did not match its
  front. Its strikes start with the pincers already closed.
  * Animated armour: in its head-on strike the figure shrinks slightly as it hunches behind the
  shield.
  * Obsidian hound: its eyes stay lit in its front death, and in profile its body carries grey
  saddle-like plates.
  * Ember imp: in profile its two horns overlap into one.
  * Iron golem: its eye glow is a slightly greener cyan on the last frame of its front death than
  when it stands.
  * Animated armour: the crimson tabard and sash are not drawn on the last frame of its death, where
  it lies face down.
  * Animated armour and crystal golem: in their side-view hurts the torso twists toward you as the
  arms swing out, while the head stays in profile.
  * Blinks: the fire salamander closes its eye in two of the six frames of its side-view walk, the
  clay golem in one frame of its side-view walk and the sand golem in one frame of its front walk,
  so the cyan eye is dark there.
  * Clay golem: from behind, the sprout on its head is a small grey-green nub rather than the cream
  leaf it shows from the front, and a thin dark gap shows between belly and arm in two frames of its
  side-view walk.
  * Ember imp: one or two loose pixels sit beside its hand in two frames of its side-view strike;
  from behind the back of its head is glossier than from the front; the arrowhead tip of its tail is
  not drawn in the last two frames of its back-view death; its side-view death flattens to a thin
  shape on the last two frames.
  * Crystal golem: in its back-view death both curled fists show among the back spikes of the fallen
  body; the far foot is a rough dark shape in two frames of its side-view strike.
  * Clay golem: a faint fold shows across its back on the last two frames of its side-view death; a
  few stray pixels sit by the far foot in one frame of its side-view walk; toenails are drawn on its
  feet in the back-view walk.
  * Minotaur: in its side-view strike the axe is swung by the far hand, while it stands, walks,
  flinches and falls with the axe in the near hand; in one frame of that strike its eye is grey
  rather than cyan; in its front strike the belly under the crossed arms is a flat dark block.
  * Fire salamander: from behind, its tail is tucked out of sight in the last two frames of its
  death; its eye closes in some frames of its side-view strike; a three-pixel cream speck sits under
  a front foot in one frame of its front hurt.
  * Sand golem: in its back-view strike the rising arm is drawn with a striped forearm and a
  smoother fist than the rest of its block body; a one-pixel grey streak sits inside one hand in the
  last frame of its front strike.

FOLDERS
-------
  160x160/frames/       1,100 individual PNGs, one animation frame each
  80x80/frames/         1,100 individual PNGs, one animation frame each
  160x160/sheets/       55 sheets, one per character per state
  80x80/sheets/         55 sheets, one per character per state
  frames.json           every frame's sheet, x, y, w, h at the 160px grid
  pack.json             the manifest: palette, grids, characters, states, which states are one-shots
  rpgmaker_mz/          22 RPG Maker MZ character sheets ($-prefixed, 3x4 walk, both grids)
  engine_import/godot/  134 files: 22 Godot 4 SpriteFrames resources (.tres) with their sheets

SHEET LAYOUT
------------
Columns are the animation frame index, 0..n-1. Rows are south / west / east / north, RPG Maker
character-sheet order. Every sheet has four rows. frames.json gives every frame's exact rectangle,
so nothing has to be counted by hand.

RPG MAKER MZ
------------
Drop the contents of rpgmaker_mz/160x160/ (or 80x80/) into img/characters/. The files are
$-prefixed, so MZ treats each one as a single 3x4 character sheet and the walk plays down / left /
right / up out of the box. The strike, hurt and death sheets are in 160x160/sheets/ and
80x80/sheets/ for your own battle or event animations.

GODOT 4
-------
Copy an engine_import/godot/<grid>/ folder anywhere in your project and load a .tres. Each one is a
SpriteFrames with that monster's animations already named (idle_south, walk_west, strike_east,
death_north and so on), regions sliced and fps set; strike, hurt, death do not loop. The texture
paths are RELATIVE, so the folder works wherever you put it. Both grids were loaded in Godot 4.7.2
before shipping and the engine built every declared frame: 1,100 per grid, every one a real
AtlasTexture, every region exact.

THE CONSISTENCY PROOF
---------------------
Every figure below was re-derived from the shipped files by `node Kernel/sprites/pack_proof.js`
immediately before this file was written, not typed from a previous build:

  2,442 files are real PNGs, not renamed JPEGs
  2,442 files decode to real pixels
  2,442 files are exactly one cell, or a whole multiple of it
  18,724,480 opaque pixels, every one of them inside the declared 128-colour palette
  109,824,000 pixels carry strictly binary alpha: no anti-aliasing, no soft upscale
  4,400 frame-map checks: all 1,100 entries in frames.json land inside their sheets,
  and every declared frame has a real file at both grid sizes
  2,442 asset slots checked: every asset present at one grid size is present at the other

The palette is 128 colours and it is closed: no pixel anywhere in the pack, at either grid, in any
state, sits outside it. The richest single frame carries 42 of them.

LICENCE
-------
See LICENSE.txt. Short version: commercial use is permitted, in as many projects as you like, and
you do not need to credit us. You may not resell the art itself as an asset pack.

AI DISCLOSURE
-------------
This pack is AI-generated art, and the store page says so.

  Code      yes  (the pipeline, the gates and the engine exporters are AI-written)
  Graphics  yes  (the sprites are generated with PixelLab, a pixel-art diffusion model, on a paid
                  plan whose terms permit commercial use, then palette-snapped, cleaned and
                  reviewed frame by frame)
  Sounds    no   (there are none)
  Text      no   (there is no narrative content)

Every character was opened at four facings and every animation cycle was reviewed frame by frame
before this pack shipped. The mechanical proof above is the part you do not have to take our word
for: run the numbers against the files you just downloaded.

Core Systems Asset Factory


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
