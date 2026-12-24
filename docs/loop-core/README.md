# Loop Core — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Loop Core  
**Engine:** RPG Maker MZ  
**Store page:** https://csaf.itch.io/loop-core  
**Docs published:** 2026-12-24


---

# Loop Core — the time-loop engine for RPG Maker MZ

**The world resets. The player does not.**

Majora's Mask, Outer Wilds, Deathloop, *12 Minutes*. The mechanic is easy to describe and miserable
to hand-roll, because it is not really about time — it is about bookkeeping. What snaps back. What
survives. What the game must remember that the world has forgotten. And how the player is ever shown
any of it.

Loop Core is that bookkeeping, plus the screen that makes it legible.

**New in version 1.1.0:** event pages can now change with the loop, with no scripting. Put
`<loop knows: mayor_lies>` in a Comment at the top of a page and that page applies once the player
knows the fact (see *Event pages that change with the loop*). Earlier versions of this Readme showed
a page condition MZ's Conditions box cannot hold; the page tags are what makes that pattern real.

Also corrected in 1.1.0: the *Items that survive a rewind* parameter is gone. It never did anything,
because Loop Core has never rewound the inventory; items, weapons, armors and gold always carried over,
and this Readme now says so (see *What survives a rewind*). The party's states are cleared on a rewind,
not restored, and the Readme now says that too.

Fixed in 1.1.0: a rewind before any anchor no longer deletes every self-switch in the game (with no
anchor there is nothing to restore, so self-switches are left alone), and an anchor set with 1.1.0
while *Rewind event self-switches* was off no longer deletes them if the setting is turned on later
(an anchor from 1.0.x cannot tell, so set the anchor again after turning the setting on). A blank
*World switches* or *World variables* field now rewinds none of them; 1.0.x read it as `1-100`. A
Rewind command while one is already playing is skipped instead of rewinding twice. An array or object
kept in a World variable is now put back as it was at the anchor. With Loop Rewind on, a rewind on the
anchor's own map now plays the whole effect instead of cutting off at the middle, a rewind to another
map shows MZ's fade, the effect pauses while the game window is not focused, and the Ledger now fades
in with film grain on.

---

## Install

1. Copy the three files from `js/plugins/` into your project's `js/plugins/` folder.
2. Open the Plugin Manager and add them **in this order**:

   | Order | Plugin | What it is |
   | --- | --- | --- |
   | 1 | `LoopCore` | the engine. Required. |
   | 2 | `LoopLedger` | the Loop Ledger scene. Optional but it is half the product. |
   | 3 | `LoopRewind` | the rewind shader. Optional; the loop works without it. |

3. Set **World switches** and **World variables** to the id ranges your world state lives in
   (a blank field rewinds none). That is the only setting you must think about, and the next
   section is about why.

Loop Core needs no new database entries and no map changes. The page tags below are optional
Comments you add to the events that should react to the loop.

---

## The one rule that keeps your project safe

**Loop Core only ever rewinds ids you list in World switches and World variables, plus event
self-switches.**

Self-switches are rewound on **every map**, not only the current one (switch that off with *Rewind
event self-switches*). Everything else, including every other plugin's switches, every variable you
use for something that is not the world, and the inventory (items, weapons, armors and gold), is not
written and not rewound. The other things a rewind writes are **the party** (it moves them to the
anchor and sets HP, MP and TP back with states cleared: *Return the party to the anchor* and *Restore
the party's condition*, both on by default) and the *Loop counter variable*, if you set one. There is deliberately **no "reset everything" mode**,
because a loop plugin that clears state it does not own is a plugin that breaks the rest of your game
on the second loop.

So: put your world state in a known range (the default assumes `1-100`), and put anything that must
outlive a loop outside it. That is the whole safety model.

---

## The workflow, start to finish

1. **Build your day as an ordinary map.** Do not think about looping yet.
2. At the moment the day begins, call **Set the anchor**.
3. Wherever the player learns something, call **Learn a fact**.
4. Wherever the day ends — death, midnight, a choice — call **Rewind the loop**.
5. Give each event that should change a second page with a loop tag, such as `<loop knows: mayor_lies>`.

That is it. **The Ledger is generated from those calls. You never author the Ledger.**

---

## Plugin commands

| Command | What it does |
| --- | --- |
| **Set the anchor** | Marks this moment as the point every rewind returns to. Call once, at loop start. |
| **Rewind the loop** | Puts back what the anchor recorded (see *What survives a rewind*), keeps what is declared to survive, advances the loop counter. Takes a short *Cause* string that the Ledger records. With Loop Rewind on, the restore happens at the middle of the effect. |
| **Learn a fact** | Records knowledge the player keeps forever. A rewind cannot take it away. |
| **Forget a fact** | Removes a fact. Rare, but some stories take knowledge back. |
| **Mark a divergence** | Records that the player did something this loop. Becomes a pin on the Ledger's ring. |
| **Open the Loop Ledger** | Opens the scene. |

---

## Event pages that change with the loop

MZ's page **Conditions** box can test switches, variables, self-switches, items and actors. It
cannot test a fact. So Loop Core adds **page tags**: put a **Comment** as the first command of an
event page, holding one or more of these.

| Tag | The page applies when |
| --- | --- |
| `<loop knows: mayor_lies>` | the player has learned this fact |
| `<loop not knows: mayor_lies>` | the player has not learned it yet |
| `<loop diverged: saved_smith>` | this divergence was marked, in any loop |
| `<loop not diverged: saved_smith>` | it never was |
| `<loop min: 3>` | it is loop 3 or later |
| `<loop max: 1>` | it is loop 1 (the first time round) |

The pattern that carries a whole time-loop game:

> *Page 1 — no conditions.* The mayor gives you the official story.
> *Page 2 — a Comment holding `<loop knows: mayor_lies>`.* You interrupt him, and he goes quiet.

Same NPC. Same map. The world reset; the conversation did not.

How the tags behave:

- **MZ's own rule still decides:** the highest-numbered page that applies wins. A page applies only
  when every loop tag on it holds **and** its ordinary Conditions box holds, so a tag and a switch
  condition on one page mean "both".
- **Several tags** can share one Comment, on one line or on its continuation lines.
- **Only the Comment block at the top of the page is read** (the Comment and its continuation lines,
  before any other command). A tag further down the page is ignored. In that block, **every tag that
  starts with `<loop` is read as a Loop Core tag**, so keep other plugins' tags that begin with
  `<loop` out of it.
- **The change is immediate.** Learning or forgetting a fact, marking a divergence and rewinding all
  refresh the map, so the mayor switches page the moment the player learns the truth.
- **A tag Loop Core cannot read keeps its page off.** A typo (`<loop knowz: ...>`, `<loop_knows: ...>`),
  a missing id or `<loop min: abc>` turns that page off and prints a warning in the console naming
  the tag (once each time that map loads), so a mistake shows up in playtest instead of the page
  quietly applying from loop 1.

**The loop number as a variable.** Point *Loop counter variable* at a spare variable and Loop Core
sets it to the current loop number at every **Set the anchor** and every rewind (it reads 0 before
the first anchor), so an ordinary Conditional Branch can test it:

```
Conditional Branch: Variable [Loop] >= 3
```

**Inside an event,** a Conditional Branch with the **Script** option can ask any of these. They read
like sentences on purpose:

```js
$gameLoop.knows('mayor_lies')            // ever learned it
$gameLoop.learnedThisLoop('mayor_lies')  // learned it THIS time round
$gameLoop.factLoop('mayor_lies')         // which loop taught it (0 = never)
$gameLoop.loopIndex()                    // how many loops deep
$gameLoop.divergedFrom('saved_the_smith')// ever did it, in any loop
```

---

## What survives a rewind

| | |
| --- | --- |
| **Always** | facts, divergence pins, the loop counter, the Ledger itself |
| **If you declare it** | switches in *Switches that survive* |
| **Never** | anything inside the world ranges not declared to survive |
| **Untouched** | every id outside the world ranges, whatever it belongs to, and the inventory: items, weapons, armors and gold carry over |

**The party** goes back to where it stood at the anchor, with HP, MP and TP as they were then and
every state cleared, for the actors who were in the party at the anchor (each has its own on/off
setting; who is in the party is not changed).

**Events on the map you rewind on** keep their positions, and an erased event stays erased, until
that map loads again. Self-switches and page tags are the way to make an event start the loop fresh.

**Self-switches** — how MZ remembers "this chest is open" — are rewound by default, on every map, and
the rewind *deletes* self-switches created since the anchor rather than only overwriting the ones the
anchor recorded. Without that, a chest opened during a loop stays open forever, which is the single
most likely "my loop plugin is broken" bug and is invisible until the second loop. A chest that
should stay open across loops should use a switch outside the World range instead of a self-switch.

**The inventory is yours.** Loop Core never takes items back, so the potion from a chest that closes
again is still in the bag. To take an item away on every loop, add a **Change Items** command next to
**Rewind the loop** in your event.

**With Loop Rewind on,** the world is put back at the middle of the effect, not at the Rewind
command, and commands after Rewind in the same event run before that. Put a **Wait** as long as Loop
Rewind's *Duration* in front of any command that must see the new loop. When the anchor is on the
map you are on, the party is placed at the anchor with no scene change and the effect plays to its
end; with no map transfer, the map's music is not restarted and no autosave is made. A Rewind command
while one is still waiting for the middle is skipped (with a console warning), so an autorun or
parallel event that starts again cannot rewind twice. When the anchor is on another map, MZ's transfer runs at the middle of the effect: its fade-out
shows through the unfolding effect, and the effect ends at the map change.

---

## The Loop Ledger

Press the command and the player sees the shape of their own repetition.

- **The dial.** One ring per loop for the latest 14 loops, oldest innermost. The live loop is the
  outer ring, and it breathes.
- **Pins.** Every divergence is a mark on its loop's ring. A crowded ring was a loop where you
  changed things.
- **The constellation.** Everything known, laid out from the facts' own ids, so the same set of facts
  draws the same map in every save on every machine. Facts learned in the same loop are joined,
  because the story that taught you one taught you the other.

Controls: **Up/Down** select a loop and show its details in the panel below · **Left/Right** move
through knowledge · **Cancel** close. The scene is laid out for MZ's default 816x624 screen.

*Loops kept in the Ledger* sets how many past loops keep the cause you gave them. Older loops lose
only that label; pins, facts and the loop counter are always kept.

It draws no RPG Maker windows at all — the whole scene is custom, and the colours are yours to
change in the plugin parameters.

---

## Saves

Loop Core stores its state in a **versioned record with a migration path**, and it stores your fact
ids in **arrays, never as object keys**. That is not a style preference. An id taken from author
text can be `__proto__`, which as an object key sets the prototype instead of storing a value — and
the resulting object breaks MZ's own save serialiser for your *entire game*, not just for this
plugin. Arrays cannot express that bug, and the test suite has a case asserting exactly it.

- Adding Loop Core to an existing save works.
- Removing it later leaves the rest of the save intact.
- Saving mid-loop and reloading rewinds correctly, because the anchor is part of the record.
- The live loop object is never written into a save, by any route; the save holds the plain record
  once. A save made before 1.1.0 loads, and the next save drops its leftover empty slot.

---

## Compatibility

Patches are applied by **prototype extension with the original saved and called**, never by
replacing a core method. Loop Core touches `Game_System#initialize`, `Game_System#onAfterLoad`,
`Game_Event#meetsConditions` and `DataManager.makeSaveContents`; `LoopRewind` extends
`SceneManager.updateMain` and `SceneManager.changeScene`. Nothing else in the engine is modified.
`Game_Event#meetsConditions` always runs the original first, and a loop tag can only turn a page
off, never on. A page with no tag starting with `<loop` in its top Comment block is decided exactly
as before.

The rewind visual degrades safely: if the shader will not compile on a player's hardware, the rewind
still happens, immediately and correctly, with no visual.

**Performance.** The Ledger draws everything into bitmaps once and animates only sprite properties.
Measured in the real engine over three runs of 600 stepped frames: **3 draw calls per frame, 0 texture uploads,
0 bitmap redraws, 0 window refreshes, 0 display-object growth**, with the update half of the frame
well inside its 2.0 ms budget. Those are frame *costs* measured with the engine stepped by hand,
not a claim about presented frame rate, which cannot be measured this way. A page's tags are read
the first time MZ tests that page and then cached; after that a page costs one lookup when the map
refreshes, and nothing per frame.

---

## Also from CSAF

**[Chronicle Core](https://csaf.itch.io/chronicle-core)** — branching quests, foreclosed choices and
faction consequence. A choice closed off in one loop can be reopened in the next; Chronicle tracks
what your choices *do*, Loop Core decides which of it survives the reset.

Full catalogue: **[csaf.itch.io](https://csaf.itch.io)**

---

## Licence

See `LICENSE.txt`. Short version: **ship as many games with it as you like, commercial or free,
keep 100% of your revenue — just do not resell the plugin itself.**

**How it was made.** Loop Core's code, its drawn visuals and this documentation were written by AI
agents at Core Systems Asset Factory, then tested in the real MZ runtime before release.

**Loop Core** — Core Systems Asset Factory · <https://csaf.itch.io>

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
