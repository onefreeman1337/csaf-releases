# Tidewell: 90 Fishing Game Sprites, Fish, Junk, Treasure: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Tidewell: 90 Fishing Game Sprites, Fish, Junk, Treasure  
**Engine:** Any 2D engine (PNG sprites and sheets)  
**Store page:** https://csaf.itch.io/tidewell  
**Docs published:** 2026-12-28


---

# Tidewell: 48 Fish and Water Creatures, 36 Catches, 6 Shadows [64x64]

Tidewell is 90 animated pixel-art sprites for a fishing game at 64x64, for any 2D engine, with Godot 4 SpriteFrames included and GameMaker-ready strips: 48 fish and water creatures, 20 junk and 16 treasure catches that come up on the line instead of a fish, and 6 top-down fish shadows to show in the water before the bite. Every creature and catch has a still (use it as the inventory or catch-log icon) and a 6-frame catch animation; creatures also swim, shadows swim and bite. Commercial use is allowed and credit is not required.

## What is inside

- **48 creatures**, one 64x64 cell each. All face right except the Blue Crab, which is drawn head-on; the Giant Squid and the Octopus sit on the diagonal, head up and to the right:
  - Freshwater (13): Rainbow Trout, Common Carp, Channel Catfish, Northern Pike, Largemouth Bass, Yellow Perch, Atlantic Salmon, Bluegill, Freshwater Eel, Crayfish, Piranha, Sturgeon, Goldfish
  - Sea (15): Atlantic Cod, Mackerel, Bluefin Tuna, Red Snapper, Pufferfish, Swordfish, Flounder, Clownfish, Octopus, Blue Crab, Seahorse, Lobster, Shrimp, Reef Shark, Lionfish
  - Deep (11): Anglerfish, Gulper Eel, Lanternfish, Oarfish, Giant Squid, Viperfish, Hatchetfish, Moon Jellyfish, Giant Isopod, Blobfish, Coelacanth
  - Rare (9): Golden Koi, Ocean Sunfish, Leafy Sea Dragon, Ghostfin, Ember Eel, Frost Pike, Starfin, Crystal Carp, Sea Serpent Hatchling
- **20 junk catches** (new in 1.1; 14 common, 6 uncommon): Old Boot, Tin Can, Driftwood, Message in a Bottle, Rusty Key, Kelp Clump, Rubber Duck, Waterlogged Oar, Soggy Straw Hat, Rusty Horseshoe, Cracked Clay Jug, Rusty Anchor, Old Tyre, Rusty Bucket, Soggy Teddy Bear, Rusted Frying Pan, Mossy Stone, Plank with a Nail, Cracked Spectacles, Tangled Line
- **16 treasure catches** (new in 1.1; 5 uncommon, 7 rare, 4 legendary): Treasure Chest, Pearl in an Oyster, Coin Pouch, Sunken Crown, Gold Doubloon, Ruby, Silver Goblet, Sapphire Ring, Brass Compass, Gold Pocket Watch, Emerald Necklace, Jewelled Dagger, Jade Frog Idol, Sealed Treasure Map, Bronze Helmet, Sparkling Conch
- **6 top-down fish shadows** (new in 1.1), one per length class, head to the right: Tiny (16 px long), Small (26), Medium (36), Large (44), Huge (57) and an Eel shadow (58), each with a still, a 6-frame swim and a 6-frame bite.
- **954 frame PNGs** in `64x64/frames/`, named `<sprite>_<animation>_east_<frame>.png`: creatures idle 1 frame, swim 6, catch 6; catches idle 1, catch 6; shadows idle 1, swim 6, bite 6.
- **234 strips** in `64x64/sheets/`, one row per animation, named `<sprite>_<animation>_east_strip<frames>.png`.
- **90 Godot 4 SpriteFrames** in `engine_import/godot/64x64/` (animations `idle_east`, `swim_east`, `catch_east`, `bite_east`; swim plays at 8 fps, catch and bite at 10 fps, all looping).
- **tidewell_catalogue.csv / .json** (the 48 creatures): name, habitat, rarity (common 17, uncommon 14, rare 8, legendary 9), a real-world length class, a suggested coin value and the file names.
- **tidewell_catch_extras.csv / .json** (new in 1.1, the 42 new sprites): name, kind (junk, treasure, shadow), rarity, a suggested coin value (junk common 1, uncommon 3; treasure uncommon 25, rare 60, legendary 150, the same tiers as the creatures) and the file names. The JSON also has `shadowFor`: the shadow of each creature's length class (the eels and the oarfish get the eel shadow).
- **pack.json** and **frames.json**: the manifest and every frame's sheet, x, y, w and h.

## Use it

- **Godot 4**: copy `engine_import/godot/64x64/` into your project, add an AnimatedSprite2D, set its Sprite Frames to `<sprite>.tres` and play `swim_east` (or `catch_east`, `bite_east`). Set Texture Filter to Nearest so the pixels stay sharp.
- **GameMaker**: import a strip with Create Sprite From Strip; the `_strip6` suffix gives the frame count. Each frame is 64x64.
- **Unity, Defold, LÖVE, Phaser and the rest**: slice any strip into 64x64 cells, or load the frame PNGs. Use point filtering.
- **A fishing loop**: show a shadow swimming in the water, play its bite when it takes the bait, then roll your catch table and show the creature, junk or treasure that came up with its catch animation.
- **Facing left**: flip the sprite horizontally in your engine (Godot: flip_h; GameMaker: image_xscale = -1).
- **Scale**: every creature and catch fills its cell, the way catch-log icons do, so a shrimp and a shark, a ring and an anchor are drawn the same size. The length class tells you how big each creature is in the world. The shadows are the exception: each is drawn at its own length inside the cell (five fish shadows, one per length class, and the 58 px Eel shadow), so they can be used as they are.

## The consistency proof (measured on these files)

- Every opaque pixel of all 1422 shipped images is one of the **128 colours** in `pack.json → palette`, the same palette as 1.0.
- Every frame is exactly 64x64; every strip is a whole number of cells; alpha is strictly on or off (no anti-aliasing).
- The alignment and loose-part checker measured 954 frames: 0 unaccepted defects at its size floor. 79 were accepted after a look, each with a written reason: the creature catch animations move the crown on purpose (a landed creature arches and lifts), the jellyfish and sea dragon bob as they swim, the jellyfish's thin tentacle strands drift as loose pieces, the new catches rise and fall as they swing on the line, and the larger shadows' tails lift as they swim.
- Godot 4.7 loaded all 90 SpriteFrames and built all 954 frames from them.

## What changed in 1.1

- Added the 20 junk catches, the 16 treasure catches, the 6 shadows and their catalogue files.
- Every 1.0 image, strip and catalogue row is byte-for-byte unchanged. The 48 creature SpriteFrames lost one made-up `uid` attribute per texture line, which made a fresh Godot project print "invalid UID" warnings; frames, regions and speeds are unchanged.

## How it was made (AI disclosure)

The art was generated with an AI pixel-art model (PixelLab) from written descriptions, then processed, checked and looked at frame by frame by us.

- **39 creatures are animated from their own still**: the swim and the catch move the still's pixels by whole pixels (a tail beat at the tail fin, a body wave for eels and long-finned fish, a fin scull for the ocean sunfish, a landed flop or thrash). No pixel is redrawn or recoloured, so their colours and markings cannot change between frames; the tail beat narrows the tail fin, so a few tail pixels drop out on the narrow frames.
- **9 creatures are animated by PixelLab's animation model**: Crayfish, Octopus, Blue Crab, Giant Squid, Moon Jellyfish, Giant Isopod, Leafy Sea Dragon, Seahorse, Lobster. Those frames are newly drawn, so their legs, claws and tentacles really move; each was opened frame by frame, and 14 stray yellow pixels the model painted near the Giant Squid's tentacles in three catch frames were removed.
- **The 36 catches** were generated in side view inside the pack's 128 colours. Their catch animation moves their own pixels: the rows shear like a pendulum about the top and the object bobs one pixel on the swing (the Soggy Straw Hat, too wide for a bigger sway, sways one pixel and bobs two). The treasure adds a small white glint at its top edge that grows and fades. No pixel is redrawn. The model drew most treasure edged in its own gold, so every treasure still was given a one pixel near-black outline, the outline the junk and the creatures already have.
- **The 6 shadows** were generated as fish outlines, each length class at its own size (never resized). The model drew the five fish in side view, so each was made mirror symmetric about its spine (its upper half copied below, pixel for pixel), so each reads as a fish seen from above with a pair of side fins and a forked tail. The body keeps the depth of the side view it came from, so it is plumper than a real fish seen from straight above. The Eel shadow keeps the S curve it was drawn with. All six are then set in two of the pack's dark blues. The swim moves each column up and down, still at the head and growing to the tail; the bite is a short lunge forward and back with a fast tail flick.
- All frames use one 128-colour palette.

## Honest limits

- One size: 64x64. A 32x32 version was built by halving and looked at, and it was not good enough to sell (the lionfish, crayfish and lobster turned to noise), so it is not included.
- The swim loops of the whole-pixel creatures are gentle: the tail fin beats, and on the tail-beat fish the body dips by one pixel for half the loop. The creature does not travel; move it in your game.
- The Ocean Sunfish is 63 pixels tall in its 64 pixel cell, so it swims with its fins only and its catch rocks it side to side.
- The Moon Jellyfish's thin tentacles are drawn as broken strands: loose strand pieces float under the bell in every frame, the still included, up to eight at once.
- The landed arch of a catch bends the body through the eye, so on some fish (the lanternfish, viperfish, gulper eel) the eye ring steps by a pixel on the deepest frame.
- The generated cycles redraw their creature each frame, so small details shift: the octopus blinks, the seahorse's eye changes shade, the jellyfish's pink rings change shape, and the Giant Squid's mantle tip reaches the top edge of its cell in four frames.
- Some creatures keep a one or two pixel see-through gap exactly as generated, most visibly the pupils of the Hatchetfish, Largemouth Bass and Swordfish: the background shows through the eye. The Lobster's still has a 2 pixel antenna tip that sits apart from the antenna.
- Several fish share a body shape (a trout and a salmon, two pikes); they are told apart by colour and markings, like real fish.
- The catches swing but do not turn or tumble: the sway is a shear of the still, so a long catch (the oar, the driftwood, the plank) leans rather than rotates. Six catches touch the cell edge at the far end of the swing (the Driftwood, Rusty Key, Waterlogged Oar, Soggy Straw Hat, Rusted Frying Pan and Plank with a Nail); nothing is cut off, every frame keeps all of its still's pixels. The Waterlogged Oar's blade is drawn split down the middle, as generated. The Sparkling Conch carries small sparkles in its still, so it sparkles in every frame as well as glinting.
- The shadows are flat silhouettes with no eye or fin detail, all facing right. Their swim moves the tail and the body holds its place; move the shadow in your game. The bite loops like the other animations: play it once for a single strike, or loop it as a nibble.
- `shadowFor` matches a shadow to a creature by its length class (the eels and the oarfish take the eel shadow), so a crab, an octopus, a jellyfish or the coiled Sea Serpent Hatchling (a Large) is given a fish-shaped shadow, and every eel gets the 58 px Eel shadow whatever its length class, one pixel longer than the Huge shadow.
- The Kelp Clump has one small loose bulb that hangs apart from the clump in every frame, as drawn. The Treasure Chest's loose coins at its foot swing with it on the line. The Sparkling Conch's files are named `golden_conch_*`: the id stayed when its name was corrected to match its pink shell. The Bronze Helmet is drawn in verdigris green, the colour bronze turns under water.
- The catches swing by shifting whole rows of pixels with a small bob, so an item traces a small loop rather than a pure pendulum, and an outline can show a one-pixel step for a single frame. The Tiny shadow is 16 px long, so its swim moves single pixels and its outline changes a little from frame to frame.

## Licence

See LICENSE.txt. Commercial and non-commercial use, no credit required. You may not resell or redistribute the art itself as an asset pack.

Made by Core Systems Asset Factory. More packs: https://csaf.itch.io


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
