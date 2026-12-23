# Last Orders: Counter, a coffee bar minigame for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Last Orders: Counter, a coffee bar minigame for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-23


---

# Last Orders: Counter for RPG Maker MZ

**A coffee counter minigame for RPG Maker MZ: your player works the morning rush at a copper-domed espresso machine and
pours the latte art by hand.** Take the right cup from the shelf, pull the shot and watch the dial, steam the milk to the
foam and the heat the ticket asks for, then pour it from above while the heart, the tulip or the rosetta forms where
you moved the jug. Each customer scores the cup out of 100, pays for it and tips for a good one. Thirty house coffees in
ten cups ship with it, and any item in your database can become a coffee of your own.

The art is not picked from a list. The plugin keeps the milk the player actually poured, where they poured it, and
reads the pattern back out of it: pour in one place for a heart, stop and start for a tulip, wiggle while you draw
back for a rosetta. An off-centre or lopsided pour shows on the cup and costs points.

Everything on screen is drawn by the plugin: the cafe and its window, the espresso machine, the cup shelf, every cup,
the crema, the milk and the foam, the art, the toppings, the ticket rail, the dials and the score card. There are no
image files, no engine windows and no engine buttons.

Last Orders: Counter is part two of **Last Orders**, a volume of hospitality minigames. It works on its own; with
Last Orders: Bar installed too, both keep their records side by side in the same save.

## Install

1. Copy `LastOrdersCounterCore.js` and `LastOrdersCounter.js` into your project's `js/plugins` folder.
2. In the Plugin Manager, add **LastOrdersCounterCore** first, then **LastOrdersCounter** below it, and turn both ON.
3. In any event, add the plugin command **LastOrdersCounter > Open the Counter**.

Keep LastOrdersCounterCore above LastOrdersCounter: the plugin declares that order for the Plugin Manager's order
check. The game itself runs in either order, because the plugin looks for its core the first time it is used. If the
core is missing or turned off, the command does nothing and the console says which file to install. It never stops
your game.

Made for RPG Maker MZ and tested on the MZ 1.10.0 runtime. The scene draws its text in Palatino Linotype, Book Antiqua,
Palatino or Georgia, whichever the player's machine has; a machine with none of them (some phones and Linux desktops)
shows the browser's own serif instead, which changes the look of the lettering but nothing else.

## Working a shift

1. A customer comes to the counter and hangs a ticket on the rail: the coffee, its cup and, on a measures ticket,
   every number.
2. **Take a cup.** Left and Right move along the shelf, Up and Down jump a row, OK takes it (or click a cup).
3. **Pull the shot.** Up and Down choose the row (the basket or the syrup), Left and Right change it. **Hold OK** (or
   hold the mouse on the machine) to pull, and let go to stop. The dial counts the seconds and marks the band the
   ticket asks for. Shift (or the Next button) moves on; Cancel dumps the shot and you can pull again.
4. **Steam the milk.** **Hold OK** to steam. **Up** puts the wand tip at the surface, where it stretches the milk and
   the foam grows; **Down** sinks it, where it only heats. Foam only grows while the milk is under 66 degrees. The
   thermometer shows the heat; over 74 degrees the milk scalds and the foam starts to collapse. Shift moves on; Cancel
   starts a fresh jug. An americano gets hot water here instead: hold OK to run it.
5. **Pour.** The cup is now seen from above. The arrow keys (or the mouse) move the jug; **hold OK** (or hold the mouse
   in the cup) to pour. Until the cup is nearly half full the milk sinks under the crema and only lightens it; after
   that the white shows and the art forms where the jug is. **Shift** pulls through the art (the point of a heart,
   the stem of a tulip or a rosetta); **Page Down** finishes without pulling through (a macchiato's dot).
6. **Finish and serve.** Left and Right choose the topping (and, on a coffee with no shot, the syrup), OK serves.
   The customer gives a score card and a line, and pays.

At the end of the shift a tally shows every cup from above, the art the customer got, its score out of 100, its stars
and the takings. The event waits until the shift is over.

### Scoring

| Part | Points | How it is judged |
| --- | --- | --- |
| Cup | 10 | the ticket's cup |
| Basket | 8 | single or double, as the ticket says (coffees with a shot) |
| Shot | 16 | full marks within 3 seconds of the shot's time, nothing at 13 seconds off |
| Milk or Water | 8 | how close the amount is to the ticket's |
| Foam | 12 | the foam inside the texture's band (steamed milk) |
| Heat | 10 | full marks within 4 degrees; a scalded jug (over 74) scores nothing (steamed milk) |
| Art | 18 | the pattern the ticket asks for; a near miss (a tulip for a heart) earns part (coffees with art) |
| Centred | 6 | how close the art sits to the middle of the cup (coffees with art) |
| Balance | 6 | how even the art is left to right (coffees with art) |
| Syrup | 5 | the ticket's syrup |
| Topping | 5 | the ticket's topping |

Parts that do not apply to a coffee are left out and the total is scaled to 100, so an espresso is judged on its cup,
basket, shot, syrup and topping alone. The score card shows each part's points, the points earned out of the points
that applied, and the score out of 100. 90 or more is three stars, 72 or more two, 50 or more one. A cup under 50 is
sent back and pays nothing. A cup that pays earns its price, and above 60 points a tip that grows to the **Tip rate**
share of its price at 100.

## The command: Open the Counter

| Argument | What it does |
| --- | --- |
| Customers | 1 to 12 customers (default 4). |
| Customer names | Optional, comma separated, served in order. Blank = the sixteen regulars, shuffled. |
| Coffees ordered | Optional, comma separated coffee ids (see the menu below, or `item12` for an item coffee), served in order and repeated. Blank = each customer orders from the menu, never the coffee the customer before them had. |
| Menu | `house` (the thirty house coffees), `items` (only your item coffees) or `both`. |
| Ticket | `measures` (every step with its numbers, and the target band on each dial), `ingredients` (the steps, no numbers) or `name` (only the coffee's name and its cup: the player must know the coffee). |
| Variable: takings | Set to the shift's takings, tips included. |
| Variable: stars earned | Set to the stars earned this shift. |
| Variable: cups paid for | Set to how many cups were paid for. |
| Variable: three-star cups | Set to how many cups scored 90 or more. |
| Seed | Optional. Blank = keyed to this map, this event and how many shifts have been worked there, so every shift is different but the same save always replays the same shift. |

## Plugin parameters

| Parameter | Default | |
| --- | --- | --- |
| Pay takings into gold | ON | the shift's takings are added to the party's gold when it ends |
| Tip rate | 0.5 | the share of a cup's price a perfect cup tips |
| Name of the counter | The Copper Kettle | shown on the machine and on the shift's tally |
| Sounds | Liquid, Wind1, Water1, Cursor1, Coin, Buzzer1, Applause1, Cursor2, Water2 | every sound the counter plays, each its own parameter (a shot pulling or hot water, steaming, milk pouring, a cup taken, paid, sent back, a three-star cup, cursor move, a shot or jug dumped), chosen from YOUR project's sound effects and marked as required, so "Exclude unused files" keeps them |

## Your own coffees (item notes)

Any item becomes a coffee on your menu. The item's **name** is the coffee's name, its **price** the coffee's price,
and the first line of its **description** the customer's line:

```
<Last Orders Coffee>
cup: flatwhite
shots: 2 ristretto
milk: 110 flat 60
art: rosetta
syrup: none
topping: none
</Last Orders Coffee>
```

- `shots:` 0, 1 or 2, then the style (`ristretto`, `normale` or `espresso`, `lungo`). Blank = one normale.
- `milk:` `none`, `water 150` (an americano's hot water in ml), or the steamed milk as `<ml> <texture> <degrees>`.
- `art:` a pattern, `any` (any heart, tulip or rosetta is full marks) or `none`. Steamed milk with no art line asks for `any`.

Order it by the item's id: `item12`. A note the plugin cannot read (an unknown cup, shot style, texture, art, syrup or
topping, art without steamed milk, a coffee with neither a shot nor milk, or more than the cup holds) is reported in
the console with the item id, and that coffee is left off the menu.

## What a shift leaves behind

- The takings go to the party's gold (if the parameter is ON) and to the variables you chose.
- The save keeps a versioned record: shifts worked, cups served, stars, takings, three-star cups, how many of each
  art pattern were poured, and the last shift cup by cup. Script calls can read it as `LastOrders.store().counter`,
  and `LastOrders.lastShift` right after the command.

## The house menu: 30 coffees

| Id | Coffee | Cup | Shots | Milk | Art | Syrup | Topping | Price |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `espresso` | **Espresso** | Demitasse | single espresso | none | No art | No syrup | Nothing on top | 3 |
| `doppio` | **Doppio** | Demitasse | double espresso | none | No art | No syrup | Nothing on top | 4 |
| `ristretto` | **Ristretto** | Demitasse | single ristretto | none | No art | No syrup | Nothing on top | 3 |
| `lungo` | **Lungo** | Demitasse | single lungo | none | No art | No syrup | Nothing on top | 3 |
| `americano` | **Americano** | Mug | double espresso | 200 ml hot water | No art | No syrup | Nothing on top | 4 |
| `longblack` | **Long Black** | Tulip cup | double espresso | 120 ml hot water | No art | No syrup | Nothing on top | 4 |
| `macchiato` | **Macchiato** | Demitasse | single espresso | 25 ml foamy, 60 degrees | A white dot | No syrup | Nothing on top | 4 |
| `cortado` | **Cortado** | Cortado glass | double espresso | 60 ml silky, 58 degrees | Heart | No syrup | Nothing on top | 5 |
| `piccolo` | **Piccolo** | Piccolo glass | single ristretto | 60 ml silky, 58 degrees | Tulip | No syrup | Nothing on top | 5 |
| `flatwhite` | **Flat White** | Flat white cup | double ristretto | 110 ml flat, 60 degrees | Rosetta | No syrup | Nothing on top | 6 |
| `cappuccino` | **Cappuccino** | Cappuccino cup | single espresso | 120 ml foamy, 62 degrees | Heart | No syrup | Cocoa dust | 6 |
| `drycap` | **Dry Cappuccino** | Cappuccino cup | single espresso | 110 ml dry, 64 degrees | No art | No syrup | Cinnamon dust | 6 |
| `latte` | **Caffè Latte** | Latte glass | single espresso | 220 ml silky, 62 degrees | Rosetta | No syrup | Nothing on top | 6 |
| `aulait` | **Café au Lait** | Café bowl | double espresso | 240 ml silky, 60 degrees | Tulip | No syrup | Nothing on top | 7 |
| `mocha` | **Mocha** | Mug | double espresso | 200 ml silky, 62 degrees | Heart | Chocolate | Cocoa dust | 7 |
| `caramellatte` | **Caramel Latte** | Latte glass | single espresso | 220 ml silky, 62 degrees | No art | Caramel | Caramel lattice | 7 |
| `vanillalatte` | **Vanilla Latte** | Mug | single espresso | 240 ml silky, 62 degrees | Tulip | Vanilla | Nothing on top | 7 |
| `hazellatte` | **Hazelnut Latte** | Tulip cup | single espresso | 160 ml silky, 62 degrees | Heart | Hazelnut | Nothing on top | 7 |
| `honeylatte` | **Honey Latte** | Café bowl | single espresso | 240 ml silky, 60 degrees | Rosetta | Honey | Cinnamon dust | 7 |
| `nutmeg` | **Winter Nutmeg** | Mug | double espresso | 220 ml foamy, 66 degrees | Any art | Vanilla | Grated nutmeg | 7 |
| `vienna` | **Vienna** | Coffee glass | double espresso | none | No art | No syrup | Whipped cream | 6 |
| `lungolatte` | **Lungo Latte** | Tulip cup | single lungo | 140 ml silky, 60 degrees | Tulip | No syrup | Nothing on top | 6 |
| `ristrettobianco` | **Ristretto Bianco** | Flat white cup | double ristretto | 100 ml flat, 58 degrees | Heart | No syrup | Nothing on top | 6 |
| `kidsmilk` | **Warm Milk** | Cortado glass | none | 100 ml foamy, 45 degrees | No art | Honey | Cinnamon dust | 3 |
| `breve` | **Breve** | Cappuccino cup | single espresso | 120 ml silky, 58 degrees | Tulip | No syrup | Chocolate drizzle | 7 |
| `glasscap` | **Glass Cappuccino** | Coffee glass | single espresso | 160 ml foamy, 62 degrees | Heart | No syrup | Cocoa dust | 7 |
| `caramelmac` | **Caramel Macchiato** | Latte glass | double espresso | 200 ml foamy, 62 degrees | A white dot | Vanilla | Caramel lattice | 8 |
| `mochabowl` | **Bowl of Mocha** | Café bowl | double espresso | 240 ml silky, 62 degrees | Tulip | Chocolate | Chocolate drizzle | 8 |
| `doublerosetta` | **Barista Flat White** | Tulip cup | double ristretto | 140 ml flat, 60 degrees | Rosetta | No syrup | Nothing on top | 7 |
| `honeycap` | **Honey Cappuccino** | Cappuccino cup | double espresso | 120 ml foamy, 62 degrees | Any art | Honey | Cinnamon dust | 7 |

## Cups

Use the id in a `cup:` line.

| Cup id | Cup | Holds |
| --- | --- | --- |
| `demitasse` | Demitasse | 90 ml |
| `cortado` | Cortado glass | 140 ml |
| `piccolo` | Piccolo glass | 100 ml |
| `flatwhite` | Flat white cup | 170 ml |
| `cappuccino` | Cappuccino cup | 190 ml |
| `tulip` | Tulip cup | 220 ml |
| `bowl` | Café bowl | 320 ml |
| `latteglass` | Latte glass | 300 ml |
| `mug` | Mug | 340 ml |
| `coffeeglass` | Coffee glass | 260 ml |

## Shots, milk, art, syrups and toppings

| Shot style | Shot | Time | One shot |
| --- | --- | --- | --- |
| `ristretto` | Ristretto | 18 seconds | 20 ml |
| `normale` | Espresso | 27 seconds | 30 ml |
| `lungo` | Lungo | 40 seconds | 50 ml |

| Milk texture | Foam |
| --- | --- |
| `flat` | 4 to 12 percent of the milk |
| `silky` | 10 to 22 percent of the milk |
| `foamy` | 24 to 42 percent of the milk |
| `dry` | 44 to 72 percent of the milk |

Art: `none` (No art), `dot` (A white dot), `heart` (Heart), `tulip` (Tulip), `rosetta` (Rosetta), `any` (Any art).

Syrups: `none` (No syrup), `vanilla` (Vanilla), `caramel` (Caramel), `hazelnut` (Hazelnut), `chocolate` (Chocolate), `honey` (Honey).

Toppings: `none` (Nothing on top), `cocoa` (Cocoa dust), `cinnamon` (Cinnamon dust), `nutmeg` (Grated nutmeg), `chocdrizzle` (Chocolate drizzle), `caramel` (Caramel lattice), `cream` (Whipped cream).

## The regulars

16 regulars come to the counter, each hanging their ticket on the rail: Elodie the Scribe, Brother Tomas, Merrit, Aunt Wilma, Kestrel, Ser Bolton, Pip, Odalys, The Night Watchman, Hester, Corwin, Lark, Madam Vey, Juniper, Old Fen, Rosalind. Name your own in the command.

## Compatibility

The scene is its own scene (`Scene_LastOrdersCounter`), opened over the map and closed back to it. The plugin adds one
line to `Game_System.prototype.initialize` (calling the original first) to create its save record, and nothing else in
the engine is changed. Last Orders: Bar and Last Orders: Counter share one save record and each keeps its own part of
it; either can be installed first.

## Terms

See `LICENSE.txt`. Copyright Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
