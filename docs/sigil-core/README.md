# Sigil Core: Magic Circle Generator for RPG Maker MZ and MV: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Sigil Core: Magic Circle Generator for RPG Maker MZ and MV  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/sigil-core  
**Docs published:** 2027-01-02


---

# Sigil Core — Procedural Spell-Sigil Engine for RPG Maker MZ and MV

**Your spells draw their own art.**

Point Sigil Core at the skills you already have. For every one of them it generates a unique,
deterministic, animated sigil — derived from that skill's own properties in your database. No
artist, no two hundred hand-drawn icons, no asset pack to match up by hand.

The same skill always produces the same sigil, on every machine and in every save. Nothing is
random at run time.

---

## Install

1. Copy the files from `js/plugins/` into your project's `js/plugins/` folder.
2. Open the Plugin Manager and add them **in this order**:

   | # | Plugin | What it is |
   | --- | --- | --- |
   | 1 | `SigilCore` | The generator. Decides *what* a sigil is. Draws nothing. |
   | 2 | `SigilRender` | The renderer. Glow, inscription, rotation. |
   | 3 | `SigilGrimoire` | The Grimoire scene. Optional. |
   | 4 | `SigilBattle` | Cast seals in battle (new in 1.2.0). Optional. |

   Order matters: `SigilRender`, `SigilGrimoire` and `SigilBattle` declare `SigilCore` as their base, and
   `SigilBattle` also needs `SigilRender` above it. Use any of the optional two, both, or neither.

   **In RPG Maker MV 1.6:** also copy `CSAF_MVBridge.js` and put it **at the top of the list**, above
   `SigilCore`. It supplies the few parts of MZ's scripting these plugins use and MV lacks, changes no
   window of yours or of any other plugin, and does nothing at all in MZ (you can leave it out there).

3. That is the whole installation. There is nothing to configure before it works — ten element
   palettes ship built in, and every parameter has a working default.

---

## Try it in thirty seconds

Make an event, add **Plugin Command → SigilGrimoire → Open the Grimoire**, leave Actor at 0, and
talk to it. In MV, the event's Plugin Command line is `SigilGrimoire open` (or `SigilGrimoire open actorId=1`). Every skill your party knows is there, each with its own seal.

With `SigilBattle` installed, start any battle and cast a spell: the seal draws itself on the floor
and breaks into light as the spell's animation starts. In side view it lies under the caster; in
front view (MZ's default) a party member's seal lies at the front of the field over their status
column, and an enemy's lies under the enemy.

---

## Cast seals in battle (SigilBattle, new in 1.2.0)

When an actor or an enemy uses a skill, **that skill's own seal** (the same figure the Grimoire shows)
inscribes itself stroke by stroke on the floor under the caster, lies flat in perspective and turns,
then breaks into light and rising sparks the moment the skill's animation plays.

- **Every skill gets a different seal**, because the seal is derived from the skill (see the table
  below). A Fire spell and an Ice spell cast by the same actor look nothing alike; an enemy casting
  your hero's spell draws the same figure, sized to its own picture.
- **It waits for the seal.** The skill's animation is held until the seal has finished drawing, capped
  at **Longest hold** frames (36 by default, 0.6 seconds), so a skill's animation starts at most 0.6
  seconds later than it would without the seal. Turn the hold off and the animation plays on time
  while the seal breaks early.
- **Attack and Guard draw nothing** by default, so ordinary turns stay quick. Turn either on with a
  parameter, or tag a single skill.
- **Side view and front view.** In side view the seal lies under the actor's battler. Front view (MZ's
  default) draws no party sprites: the party stands where the camera is. So a party member's seal
  lies at the front of the field over their column of the battle status window, drawn in front of
  the enemies, and follows the window when it slides. Enemies get theirs underfoot, behind them, in
  both views. MV lists the party in rows, so there the party's seals line up along the status
  window's top edge in party order.

| Parameter | Default | Notes |
| --- | --- | --- |
| **Seals for the party / Seals for enemies** | Show / Show | Turn either side off. |
| **Seal on Attack / Seal on Guard** | No / No | Also draw a seal for the plain Attack or Guard skill. |
| **Which skills** | Every skill | Or *Magical hit type only*, or *Only skills tagged* `<Sigil Seal: on>`. |
| **Party seal size** | 132 | On-screen width in pixels. |
| **Enemy seal smallest / largest** | 110 / 300 | An enemy's seal is sized to its picture, inside these bounds. |
| **Floor tilt** | 38 | How flat the seal lies, as a percentage of its width. 100 faces the camera. |
| **Inscription length** | 40 | Frames to draw the seal under the caster. |
| **Hold the action for the seal** | Hold | Hold the animation until the seal is drawn. |
| **Longest hold** | 36 | The most frames a hold may add to one action. 0 turns the hold off. |
| **Break length** | 34 | Frames the seal takes to break into light. |
| **Turn speed** | 28 | Degrees per second, from the first stroke until it breaks. The inner ring turns the other way. |
| **Seal glow** | 170 | Bloom, as a percentage of SigilRender's Glow strength. A seal lying flat needs more. |
| **Seal light** | Light | *Light* adds to the floor (dark and mid battlebacks). *Ink* paints it (very bright snow or desert). |
| **Switch that turns seals off** | 0 | While this switch is ON no seal is drawn (a cutscene, a tutorial). |

**Skill notes.** `<Sigil Seal: on>` draws that skill's seal even when **Which skills** or the Attack
and Guard settings would skip it. `<Sigil Seal: off>` never draws it. **Seals for the party / enemies**,
the off switch and the plugin command still win over a note.

**Plugin command.** *SigilBattle → Cast seals on or off* turns seals on or off for the rest of the
game, and the choice is saved with the game. In MV the line is `SigilBattle on` or `SigilBattle off`.

**Script.** `SigilBattle.cast(battler, $dataSkills[id])` draws a seal now;
`SigilBattle.land(battler)` breaks it into light. A seal nobody lands breaks by itself after four
seconds of holding, so a forgotten `land` never leaves one on the floor.

**Cost.** Six seals are pooled and reused, with eighteen spark sprites each; a seal repaints only while
it is being inscribed and is a sprite transform after that. Leaving the battle frees every bitmap it
made. Nothing is stored in your save except one on/off flag.

---

## What decides what

This is the part worth understanding, because it is what makes the art feel like *your* game's art
rather than a random generator's.

| Your database field | What it changes |
| --- | --- |
| **Damage → Element** | The palette. The whole figure is drawn in that element's ink and glow. |
| **Damage → Type** | The glyph family, drawn at the centre of the seal. |
| **Scope** | The arrangement — a single core, a mirrored pair, or an encircling outer band. |
| **Hit Type** | The stroke character: solid for Certain Hit, heavy for Physical, dashed for Magical. |
| **MP / TP cost** | The complexity budget. An expensive spell earns more rings, marks and nodes. |
| **Skill id + name** | The seed. Two skills that agree on everything above still look different. |

The five glyph families:

- **Strike** — HP damage. A blade through a tight ring.
- **Hex** — MP damage, or a skill whose whole job is applying states. An inverted, off-axis star.
- **Mend** — HP or MP recovery. Concentric, unbroken, quiet.
- **Drain** — an open spiral of arcs, pulling inward.
- **Ward** — no damage formula and no states. A stable triangle.

### The one rule behind the look

Everything angular sits on a single N-fold rotational symmetry, chosen per skill between your
`symmetryMin` and `symmetryMax`. One sector is decided and then repeated. That constraint is the
entire difference between a sigil and a scribble — an earlier draft without it produced figures that
were objectively more varied and looked like noise.

---

## Parameters

### SigilCore

| Parameter | Default | Notes |
| --- | --- | --- |
| **Element palettes** | *(empty → 10 built-ins)* | One entry per element id. Leave it empty and you get the ten shipped palettes; add even one and yours replace them entirely. |
| **Base complexity** | 4 | How much geometry the plainest skill gets. |
| **Complexity per 10 MP** | 2 | What an expensive spell earns. |
| **Complexity cap** | 11 | Past this a sigil reads as noise. Raise it with your eyes open. |
| **Minimum symmetry order / Maximum symmetry order** | 3 / 8 | 3 gives triangles, 8 gives dense stars. Narrow the range to make your game's magic feel consistent. |
| **Seed salt** | `sigil` | **Change this to reroll every sigil in the game at once.** Same salt always gives the same art. |

### SigilRender

| Parameter | Default | Notes |
| --- | --- | --- |
| **Glow strength** | 100 | Percentage. 0 draws flat lines with no bloom. |
| **Inscription length** | 78 | Frames to draw a sigil from nothing. 60 = one second. |
| **Rotation speed** | 6 | Degrees per second for the outer layer. The inner layer counter-rotates faster. |
| **Supersampling** | 2x | Draws at double size and scales down. **The single biggest difference to how clean the lines look.** Set it to Off only if you are targeting very low-end hardware. |

### SigilGrimoire

| Parameter | Default | Notes |
| --- | --- | --- |
| **Grimoire title** | `GRIMOIRE` | Heading text. |
| **Typeface** | *(blank → serif stack)* | A CSS font family. Blank gives a serif stack; anything is better than MZ's default font, which is the loudest "this is RPG Maker" signal a screenshot can carry. |
| **Show derived facts** | ON | The symmetry / complexity / strokes / seed strip under the sigil. Turn it off for a pure-art presentation. |

---

## Using sigils outside the Grimoire

Everything is available to your own code.

```js
// A finished sigil for any database skill. Cached after the first call.
const sig = SigilCore.forSkillId(11);

// A sprite that inscribes itself and then turns forever.
const sprite = new Sprite_Sigil(160);      // 160 on-screen pixels
sprite.setSigil(sig);                      // pass true as a 2nd arg to skip the animation
sprite.x = 400; sprite.y = 300;
this.addChild(sprite);

// Or two counter-rotating layers, which is what the Grimoire uses.
const pair = new Sprite_SigilPair(220);
pair.setSigil(sig);

// Or just a Bitmap you blit yourself.
const bmp = SigilRender.toBitmap(sig, 128, 1.0);   // sigil, size, progress 0..1
```

`Sprite_Sigil` also exposes `isComplete()` and `finish()`, so you can hold a cast until the seal has
finished drawing.

---

## Performance

- **Generation happens once per skill and is cached** for the process lifetime. It is a pure
  function of the skill and the configuration, so caching is safe.
- **The cache is deliberately NOT stored on `$gameSystem` or any `$game*` object.** Anything parked
  there is serialised into every save file by `JsonEx` and kept for the whole playthrough. Your
  saves stay the size they were.
- **Repainting is throttled.** The inscription redraws on a quantised step rather than every frame,
  and stops entirely once the figure is complete. Rotation after that is a sprite transform and
  costs nothing.
- Measured in the real MZ engine on a Grimoire page with a live two-layer sigil: 9 draw calls a frame, no texture uploads, no growth in display objects, and 0 of 1,800 measured frames over the 60 FPS budget.

---

## Compatibility

- `SigilCore`, `SigilRender` and `SigilGrimoire` patch nothing in MZ. They add new classes and read
  `$dataSkills`; they do not extend or replace any core method, so they cannot conflict with a battle
  system, a menu replacement or a skill-tree plugin.
- `SigilBattle` (optional) **extends** six engine methods and replaces none: each saves the original
  and calls it. They are `BattleManager.startAction`, `BattleManager.endAction`,
  `Window_BattleLog.prototype.startAction`, `Window_BattleLog.prototype.showAnimation`,
  `Spriteset_Battle.prototype.createLowerLayer` and `Scene_Battle.prototype.terminate` (frees the
  seal bitmaps as the battle ends). It adds one new method, `Window_BattleLog.prototype.csafSigilSealHold`.
  Put it below your battle-system plugins. A seal is cast from `BattleManager.startAction` and the
  hold lives in the battle log, so a battle system that replaces the battle log still shows seals,
  without the hold; they break when the action ends.
- **It does not restyle your game.** The Grimoire's windows are private classes. Shared classes
  like `Window_Gold` and `Window_Help` are untouched, because theming a shared prototype would mean
  installing this plugin silently restyled your entire project.
- Runs in RPG Maker **MZ**, and in **MV 1.6** with `CSAF_MVBridge.js` at the top of the Plugin Manager
  (see Install). The shipped download was installed into a blank MZ project and a blank MV 1.6
  project, loaded in alphabetical order (SigilBattle first), and the plugin commands, the skill
  notes, the script calls, the off switch, the save and the Grimoire were run in real battles and
  scenes on both engines. Parameter parsing is covered by the headless test suite.

## What this does NOT do

Stated plainly, so nobody buys it for something it is not:

- It does **not** replace MZ's battle animations. The cast seal plays *before and under* your
  skill's own animation, which still plays as you set it, after a hold of at most **Longest hold**
  frames (0.6 seconds by default; 0 turns the hold off).
- It does **not** generate icons for the item or equipment database — skills only.
- It does **not** export PNGs to disk. Sigils are generated at run time.
- It is **not** a magic system. It changes how your spells look, not how they work.

---

## Also from CSAF, for RPG Maker MZ

- [Verdict Core](https://csaf.itch.io/verdict-core) — investigation, cross-examination and deduction
- [Chronicle Core](https://csaf.itch.io/chronicle-core) — branching quests, foreclosed choices, faction reputation
- [Bazaar Core](https://csaf.itch.io/bazaar-core) — supply, demand, depleting stock, trade routes
- [Chimera Core](https://csaf.itch.io/chimera-core) — creature genetics, breeding, box storage
- [Chimera Battle](https://csaf.itch.io/chimera-battle) — type chart, move sets, status effects, matchup AI
- [Chimera Field](https://csaf.itch.io/chimera-field) — spawn tables, rarity tiers, variant rates, Dex

---

## Licence

See `LICENSE.txt`. Short version: use it in unlimited games, commercial or free, keep 100% of your
revenue, modify it however you like. Do not resell or redistribute the plugin itself.

## AI disclosure

An AI agent (Claude, by Anthropic) wrote all of the code in this product; the store artwork is AI
generated too. No audio and no in-game text or dialogue ship with this product.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
