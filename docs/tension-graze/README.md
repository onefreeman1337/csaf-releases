# Tension Graze: a Deltarune-style party TP gauge filled by grazing bullets, for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Tension Graze: a Deltarune-style party TP gauge filled by grazing bullets, for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/mz-plugin-library  
**Docs published:** 2026-12-06


---

# Tension Graze for RPG Maker MZ

**Version 1.0.0 · Part 2 of the Tension volume · Core Systems Asset Factory · https://csaf.itch.io**

Tension Graze gives your party one **Tension gauge**, the way Deltarune does. The gauge is a vertical meter drawn at the left
of the battle. It fills when a member **defends**, when a member's **attack lands**, and, with Barrage installed, when the
player's soul **grazes** an enemy's bullets without being hit. Your skills' **TP costs are paid from it**. Playing it safe
fills it slowly, and dodging close fills it fast.

Part 2 works on its own on MZ's own battle screen. It also works with **Tension Stage** (part 1, the Deltarune-style battle
layout) and with **Barrage** (the bullet-dodge enemy turns), or with both. **The graze needs Barrage.** Both are separate
CSAF plugins, sold inside the MZ Plugin Library (https://csaf.itch.io/mz-plugin-library) with this one; neither is in this
download. The store images show all three together. Part 3 of the volume (a multi-member timing FIGHT) is coming next. It is
not in this download.

---

## Install

1. Copy `js/plugins/TensionGrazeCore.js` and `js/plugins/TensionGraze.js` into your project's `js/plugins/` folder.
2. In the Plugin Manager, add **both** and turn them ON. The order does not matter, and Tension Stage and Barrage can sit
   anywhere in the list too. TensionGraze looks for its core the first time a battle starts. If the core is missing, the
   plugin writes one console warning and your battles stay MZ's own.
3. If you use MZ's own battle screen (no Tension Stage), turn off **Database > System 1 > Display TP in Battle**, so the
   party gauge is the only TP on screen.
4. Start a battle.

There are no images, fonts or sounds to copy. Everything is drawn in code at run time.

---

## What you see

**The gauge.** A tall meter with a white frame round a dark well, at the left of the battle. It has a tick every 10% (a
longer one at 50), the percentage drawn above it in the plugin's own pixel type, and your label (default `TP`) down its
left side. The orange fill has a lit left edge and fine scanlines. It turns gold and reads **MAX** at 100. When the gauge
fills, it eases up to the new value, and the part just added flashes white and fades. When a skill spends from it, it
drops at once.

**Where it stands.** With Tension Stage, it stands left of the party, above the member panels. Without it, it stands at the
left of MZ's own battle screen, above the status window. It hides while a message window is open (event text, and the
battle's opening and closing messages). The battle log does not hide it.

**The cost preview.** While a skill list is open, the gauge marks what the selected skill would cost. A **pulsing pale
band** covers the part it would spend. When the gauge is too low, **red stripes** cover the part that is still missing.

**The graze** (with Barrage). While an enemy's attack plays in Barrage's arena, passing close to a bullet without touching it
is a graze. A ring flashes round the soul, sparks fly off on the side the bullet passed, and the gauge rises live. When the
attack ends, a line under the arena's verdict says how many bullets you grazed and how much they added, for example
`11 GRAZES  +51%`. No graze counts while the soul is flashing after a hit. The ring stays lit while any bullet is inside
the graze distance, but one bullet pays at most its first contact plus *Graze: most per bullet* (3 + 2 by default), so
circling one bullet stops paying.

---

## How the gauge fills and empties

| Source | Adds (default) |
| --- | --- |
| DEFEND (MZ's Guard) | 16 |
| Every hit of a member's attack (MZ's Attack) that lands on an enemy | 4 |
| Graze, first contact with a bullet | 3, once per bullet |
| Graze, staying close to that bullet | 0.15 a frame, up to 2 more per bullet |
| A skill's **TP Gain** (Database > Skills) and **Gain TP** effects, while *Skills pay from the gauge* is ON | its value |
| `<Tension Gain: 10>` on a skill or item | 10 (a negative number takes it away) |
| Plugin commands **Gain Tension** and **Set Tension** | the amount you give |

The gauge runs from 0 to 100. The attack and guard skills behind FIGHT and DEFEND fill it by the two parameters above. Their
own TP Gain (5 and 10 in a new project) stays with the member's own TP, as in MZ, so it is never counted twice.

**Spending it.** With *Skills pay from the gauge* ON (the default), every skill's **TP cost** is paid from the party gauge in
battle, by whichever member uses it. A 50 TP skill needs the gauge at 50 or more, and using it takes 50 away. MZ's own checks
decide whether a skill can be used, so a skill the gauge cannot pay for is greyed out in the list. Outside battle, TP works
as MZ's own. Each member's own TP still exists (it fills from damage as usual), but battle skills no longer read it.

**Saving.** The gauge is saved with the party, so it survives a save and load. It carries from one battle to the next only
with *Keep between battles* ON.

---

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| Off switch | 0 | While this switch is ON, a battle that starts has no gauge, and TP works as MZ's own. 0 = never. |
| Gauge at battle start | 0 | 0 to 100 |
| Keep between battles | OFF | ON = the gauge carries over from battle to battle (and is saved). |
| Skills pay from the gauge | ON | OFF = the gauge only fills and shows, and skills pay TP as MZ's own. |
| DEFEND fills | 16 | |
| Landed attack fills | 4 | per hit |
| Graze: first contact | 3 | per bullet |
| Graze: staying close (per frame) | 0.15 | |
| Graze: most per bullet | 2 | the most *staying close* adds for one bullet, on top of its first contact |
| Graze distance | 12 | how far past touching a bullet still counts, in Barrage arena pixels |
| Gauge colour | #ff8a1e | |
| Full gauge colour | #ffd23a | |
| Gauge label | TP | drawn down the gauge's left side |

---

## Compatibility

- **Made for** MZ's turn-based battles, on MZ's own battle screen or on Tension Stage's.
- **Barrage** (another CSAF battle plugin, also in the MZ Plugin Library): the graze needs it. Without Barrage the gauge
  fills from DEFEND, attacks, skills and commands only. Tension Graze does not change any Barrage file. It reads each attack
  as Barrage plays it.
- **Tension Stage** (part 1): the gauge moves to stand left of the party and above the panels.
- **Not together with** plugins that replace how MZ pays skill costs, such as VisuStella Skills and States Core's cost
  system. With them, turn *Skills pay from the gauge* OFF, and the gauge only fills and shows.
- **Display TP in Battle**: turn it off when you use MZ's own battle screen (see Install).
- Load order: any. Recommended: TensionGrazeCore above TensionGraze.

---

## For other plugins

```js
TensionGraze.value()      // the gauge, 0 to 100
TensionGraze.gain(10)     // add (a negative number takes away)
TensionGraze.set(50)      // set
TensionGraze.lastPhase()  // the last Barrage attack: {gain, raw, grazes, firsts}
```

In `lastPhase()`, `firsts` is the number of bullets grazed (the number the arena shows), `grazes` is the number of
bullet-frames spent grazing, `gain` is what the gauge took and `raw` is what the grazes earned before the 100 cap.

---

## Measured

In MZ's real engine, with the skill list open and the cost band on screen, the gauge costs **0** bitmap redraws and **0**
texture uploads a frame. Its number, fill, ticks and bands are cut from images drawn once, so nothing is redrawn while it
moves. The whole frame came to **36** draw calls against a budget of 60. In an automated battle on MZ's own screen, every
one of the 1,723 bitmap redraws counted came from MZ's own windows and sprites, and **none** from the gauge.

The graze rule is one function that the engine and our test suite both call. On a real Barrage attack the two agreed
exactly: 5 bullets grazed over 66 bullet-frames, and the same gauge gain. Over 7 attack patterns × 3 difficulty tiers ×
12 seeds, a test soul that hugs bullets gained **20.6** per attack on average. A soul that keeps well away gained **7.5**,
and gained nothing in 41% of attacks. No single attack filled the whole gauge (the most was 69.1).

---

## Credits and licence

Copyright (c) 2026 Core Systems Asset Factory. See `LICENSE.txt`. Every line of code was written with AI assistance.
Deltarune and Undertale are trademarks of their owner; this product is not affiliated with them.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
