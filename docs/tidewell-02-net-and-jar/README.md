# Tidewell 02: Net and Jar, 120 Catchable Insects and Small Creatures in Three Catch Tables — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tidewell 02: Net and Jar, 120 Catchable Insects and Small Creatures in Three Catch Tables  
**Engine:** PixelLab API (REST, from Node) — engine-agnostic PNG/sheet output  
**Store page:** https://csaf.itch.io/sprite-library  
**Docs published:** 2026-12-05


---

# Tidewell 02: Net and Jar, 120 Insects and Small Creatures [96x96]

Tidewell 02 is 120 animated pixel-art insects and small creatures in 96x96 cells for any 2D engine, with Godot 4 SpriteFrames included and GameMaker-ready strips. Every creature has a still (use it as the inventory or catch-log icon), a 6-frame loop in the world, a pose inside a glass jar and a pose inside a bug net, sorted into three catch tables with a ready index of habitat, time of day, season and rarity. Commercial use is allowed and credit is not required.

## What is inside

- **120 creatures** in three catch tables:
  - Meadow and Wood by Day (40): Monarch Butterfly, Tiger Swallowtail, Cabbage White, Common Blue, Red Admiral, Painted Lady, Peacock Butterfly, Brimstone, Orange Tip, Small Copper, Blue Morpho, Purple Emperor, Honeybee, Bumblebee, Carpenter Bee, Yellowjacket, Giant Hornet, Hoverfly, Cicada, Hummingbird Hawk-moth, Seven-spot Ladybird, Stag Beetle, Rhinoceros Beetle, Jewel Beetle, Dung Beetle, Rose Chafer, Longhorn Beetle, Acorn Weevil, Tiger Beetle, Praying Mantis, Orchid Mantis, Red Wood Ant, Swallowtail Caterpillar, Walking Stick, Green Shield Bug, Garden Orb-weaver, Zebra Jumping Spider, Meadow Grasshopper, Migratory Locust, Leafhopper
  - Night (40): Luna Moth, Atlas Moth, Rosy Maple Moth, Death's-head Hawk-moth, Polyphemus Moth, Cecropia Moth, Garden Tiger Moth, Peppered Moth, Emperor Moth, Elephant Hawk-moth, Red Underwing, Firefly, Glowworm, Field Cricket, Katydid, Camel Cricket, Tree Cricket, Mole Cricket, Ground Beetle, Hercules Beetle, Atlas Beetle, Cockchafer, Burying Beetle, Violin Beetle, Bombardier Beetle, Giraffe Stag Beetle, Click Beetle, Emperor Scorpion, Tarantula, Wolf Spider, Giant Centipede, Giant Millipede, Cockroach, Earwig, Harvestman, Giant Weta, Antlion, Green Lacewing, Mosquito, Crane Fly
  - Pond and Garden (40): Emperor Dragonfly, Scarlet Darter, Golden-ringed Dragonfly, Banded Demoiselle, Azure Damselfly, Mayfly, Caddisfly, Pond Skater, Great Diving Beetle, Whirligig Beetle, Backswimmer, Water Scorpion, Giant Water Bug, Dragonfly Nymph, Tadpole, Great Pond Snail, Ramshorn Snail, Common Frog, Green Tree Frog, Common Toad, Poison Dart Frog, Fire Salamander, Great Crested Newt, Axolotl, Garden Snail, Leopard Slug, Earthworm, Pill Bug, Green Aphid, Leafcutter Ant, Scarlet Lily Beetle, Hawk-moth Caterpillar, Mason Bee, Crab Spider, Froghopper, Golden Tortoise Beetle, 22-spot Ladybird, Ruby-tailed Wasp, Diving Bell Spider, Raft Spider
- **Three views, one style.** 74 creatures are drawn top-down like a pinned specimen, head up (butterflies, moths, beetles, dragonflies, spiders: the view that shows their pattern), 4 of them on a diagonal, head up and to the right (Giant Centipede, Earwig, Great Diving Beetle, Dragonfly Nymph); 42 are drawn from the side, head to the right (bees, grasshoppers, frogs, toads, snails); 4 are drawn three-quarter from above, head to the right (Hercules Beetle, Fire Salamander, Great Crested Newt, Axolotl). The catalogue's `view`, `diagonal` and `facing` columns say which. Creatures the model drew facing the other way were flipped or turned (whole pixels, never resampled) so that every side view faces right and every top-down view faces up.
- **Animations per creature:** `idle` (1 frame), one 6-frame loop (`flutter` 24, `buzz` 21, `crawl` 61, `hop` 9, `swim` 5), `jar` (1 frame) and `net` (1 frame). Loops play at flutter 10 fps, buzz 12 fps, crawl 8 fps, hop 8 fps, swim 8 fps.
- **1080 frame PNGs** in `96x96/frames/`, named `<creature>_<animation>_<facing>_<frame>.png` (facing `east` for side views, `north` for top-down views).
- **480 strips** in `96x96/sheets/`, one row per animation, named `<creature>_<animation>_<facing>_strip<frames>.png`.
- **120 Godot 4 SpriteFrames** in `engine_import/godot/96x96/`, one per creature.
- **tidewell02_catalogue.csv** and **tidewell02_catalogue.json**: name, table, habitat, time of day (day 70, night 45, dusk 2, dawn 3), season, rarity (common 51, uncommon 38, rare 21, legendary 10), a suggested coin value (common 10, uncommon 25, rare 60, legendary 150, the Tidewell 01 scale), view, facing, motion and the file names.
- **pack.json** and **frames.json**: the manifest and every frame's sheet, x, y, w and h.

## Use it

- **Godot 4**: copy `engine_import/godot/96x96/` into your project, add an AnimatedSprite2D, set its Sprite Frames to `<creature>.tres` and play the loop (for example `flutter_north` or `hop_east`); `jar_<facing>` and `net_<facing>` are the caught poses. Set Texture Filter to Nearest.
- **GameMaker**: import a strip with Create Sprite From Strip; the `_strip6` suffix gives the frame count. Each frame is 96x96.
- **Unity, Defold, LÖVE, Phaser and the rest**: slice any strip into 96x96 cells, or load the frame PNGs. Use point filtering.
- **Placement**: in the world animations the creature is drawn at its own size inside the cell, with room around it for the jar and net poses that share the cell. Side-view and three-quarter crawlers and hoppers stand on one ground line (row 74 of 96); flyers and swimmers are centred. A hop rises inside the cell, so play it in place.
- **Facing left**: flip the sprite horizontally in your engine (Godot: flip_h; GameMaker: image_xscale = -1).

## The consistency proof (measured on these files)

- Every opaque pixel of all 2040 shipped images is one of the **403 colours** in `pack.json → palette`.
- Every frame is exactly 96x96; every strip is a whole number of cells; alpha is strictly on or off (no anti-aliasing).
- The alignment checker measured 1080 frames: 0 defects, 0 accepted (it measures where each frame sits and whether it moves; the jar and net poses are declared as single stills inside a container, so their ground line, the jar's floor, is not compared with the creature's). Loose parts are checked separately: every loop frame and every jar pose has no more separate pieces than the creature's own still, and where the model drew an antenna or a leg tip one or two pixels off the body (16 creatures) the gap was filled with that part's own colour (24 pixels in total).
- An independent reviewer opened every frame of every creature and every store image before release; what it found was fixed before this build or is disclosed in this file (the declared diagonal and three-quarter views, and the net-pose limits below).
- The outline check compares every pair of creatures. 82 pairs of one family (butterfly and butterfly, frog and toad) share a body plan and are told apart by colour and pattern; each was looked at side by side and recorded, and each clears a separate pixel-difference floor of 70%.
- Every loop is made from the creature's own pixels moved by whole rows and columns: no new colour, no redrawn pixel, and every frame differs from every other frame of its loop by at least 2%.

## Limits, stated plainly

- The loops are simple and in place: wings fold toward the body, legs step one pixel, bodies ripple, hoppers rise and land. They are not hand-animated walk cycles.
- 7 small-winged flyers hover with a one pixel drift and no wing fold (Giant Hornet, Hoverfly, Firefly, Tree Cricket, Antlion, Mosquito, Crane Fly), because folding their thin wings tore pixels loose.
- 31 creatures with long thin legs or antennae step as a whole body, one pixel side to side and up, instead of moving their legs (Stag Beetle, Longhorn Beetle, Tiger Beetle, Red Wood Ant, Walking Stick, Garden Orb-weaver, Zebra Jumping Spider, Leafhopper, Mole Cricket, Ground Beetle, Giraffe Stag Beetle, Click Beetle, Tarantula, Wolf Spider, Giant Centipede, Earwig, Harvestman, Giant Weta, Pond Skater, Great Diving Beetle, Water Scorpion, Dragonfly Nymph, Leopard Slug, Pill Bug, Green Aphid, Leafcutter Ant, Scarlet Lily Beetle, Crab Spider, Golden Tortoise Beetle, Diving Bell Spider, Raft Spider), for the same reason.
- In the net pose the bag is narrower than the jar, so its edge hides the ends of the widest creatures, and a pale creature (the peppered moth) reads faintly through the white mesh. The jar pose shows every creature whole.
- Creatures are drawn at catch-table size, so a mosquito and a stag beetle are similar in size on screen. Scale them in your scene if your game needs real sizes.

## How it was made

The creatures, the jar and the net were drawn by PixelLab, a generative AI pixel-art model, from text prompts written by an AI agent, and each one was looked at before it was kept. The loops and the caught poses are made by code from those drawings. The store listing carries the matching Generative AI tags.

Made by Core Systems Asset Factory. See LICENSE.txt.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
