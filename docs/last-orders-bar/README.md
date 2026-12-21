# Last Orders: Bar, a bartending minigame for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Last Orders: Bar, a bartending minigame for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-21


---

# Last Orders: Bar for RPG Maker MZ

**A bartending minigame for RPG Maker MZ: your player steps behind a lamp-lit bar and makes real drinks for the people
of your world.** Take the right glass from the rack, pour from a back bar of 38 bottles, watch the liquid rise in the
true shape of the glass, then build, stir or shake it, add the ice and the garnish, and serve. Each patron scores the
drink out of 100, pays for it and tips for a good one. Forty house drinks in twelve glasses ship with it, and any item
in your database can become a drink or a bottle of your own.

Everything on screen is drawn by the plugin: the room and its lantern, the patrons in silhouette against the lamp, the
back bar and every bottle on it, the glasses, the liquid, the ice, the garnish, the recipe card, the brass plates and
the score card. There are no image files, no engine windows and no engine buttons.

Last Orders: Bar is part one of **Last Orders**, a volume of hospitality minigames.

## Install

1. Copy `LastOrdersBarCore.js` and `LastOrdersBar.js` into your project's `js/plugins` folder.
2. In the Plugin Manager, add **LastOrdersBarCore** first, then **LastOrdersBar** below it, and turn both ON.
3. In any event, add the plugin command **LastOrdersBar > Tend the Bar**.

Keep LastOrdersBarCore above LastOrdersBar: the plugin declares that order for the Plugin Manager's order check.
The game itself runs in either order, because the plugin looks for its core the first time it is used. If the core
is missing or turned off, the command does nothing and the console says which file to install. It never stops your
game.

Made for RPG Maker MZ and tested on the MZ 1.10.0 runtime. The scene draws its text in Palatino Linotype, Book Antiqua,
Palatino or Georgia, whichever the player's machine has; a machine with none of them (some phones and Linux desktops)
shows the browser's own serif instead, which changes the look of the lettering but nothing else.

## Playing a night

1. A patron walks up to the bar and orders. Their order is on the ticket at the top, the recipe on the card at the
   bottom left.
2. **Take a glass.** Left and Right move along the rack, OK takes it (or click a glass).
3. **Pour.** The arrow keys move along the back bar. **Hold OK** to pour the chosen bottle, or hold the mouse button on
   the glass. A bottle pours 45 ml a second. Bitters pour one dash per press. The board at the bottom right shows how
   much of each bottle is in the glass, with a mark at the measure the card asks for.
4. **Finish.** Shift, Page Down or the Finish plate. Up and Down choose Method, Ice or Garnish; Left and Right change
   it; OK (or the Serve plate) serves. Cancel goes back to the bottles.
5. **Serve.** A stirred drink is swirled and a shaken one is shaken, and the glass settles into the drink you made.
   The patron gives a score card and a line, and pays.

**Cancel** while pouring tips the glass out; with an empty glass it puts the glass back on the rack. At the end of the
night a tally shows every patron, their drink, its score out of 100, its stars and the takings. The event waits until the night is over.

### How a glass fills

- The liquid level follows the glass's real shape: half the volume of a cocktail glass sits near the rim, half a
  highball sits at half height.
- **Built** drinks keep their layers. Syrups (Pomegranate Syrup, Sugar Syrup, Honey Syrup) sink to the bottom as their
  own band. Cream and Dark Rum float on top. Everything else mixes into one band between them. In a **shot glass** every
  bottle keeps its own layer, heaviest at the bottom, so layered shots work.
- **Stirred** and **shaken** drinks mix into one colour. Stirring keeps soda bubbles; shaking knocks them out. A shaken
  drink with Egg White raises a white head, and one with Espresso raises crema.
- A fizzy drink in a glass tankard raises a head.
- Colours mix the way liquids do (they absorb), so a yellow juice and a blue liqueur make green, never grey.

### Scoring

| Part | Points | How it is judged |
| --- | --- | --- |
| Mix | 50 | how close your proportions are to the recipe's |
| Measure | 15 | how close the total volume is |
| Glass | 10 | the recipe's glass |
| Method | 10 | build, stir or shake as the recipe says |
| Ice | 5 | the recipe's ice |
| Garnish | 10 | the recipe's garnish |

90 or more is three stars, 72 or more two, 50 or more one. A drink under 50 is sent back and pays nothing. A drink
that pays earns its price, and above 60 points a tip that grows to the **Tip rate** share of its price at 100.

## The command: Tend the Bar

| Argument | What it does |
| --- | --- |
| Patrons tonight | 1 to 12 patrons (default 4). |
| Patron names | Optional, comma separated, served in order. Blank = the sixteen house regulars, shuffled. |
| Drinks ordered | Optional, comma separated drink ids (see the menu below, or `item12` for an item drink), served in order and repeated. Blank = each patron orders from the menu, never the drink the patron before them had. |
| Menu | `house` (the forty house drinks), `items` (only your item drinks) or `both`. |
| Recipe card | `measures` (every pour in ml and a mark on the board), `ingredients` (the bottles, no amounts) or `name` (only the name and the glass: the player must know the drink). |
| Variable: takings | Set to the night's takings. |
| Variable: stars earned | Set to the stars earned tonight. |
| Variable: drinks paid for | Set to how many drinks were paid for. |
| Variable: three-star drinks | Set to how many drinks scored 90 or more. |
| Seed | Optional. Blank = keyed to this map, this event and how many nights have been tended there, so every night is different but the same save always replays the same night. |

## Plugin parameters

| Parameter | Default | |
| --- | --- | --- |
| Pay takings into gold | ON | the night's takings are added to the party's gold when the night ends |
| Tip rate | 0.5 | the share of a drink's price a perfect drink tips |
| Name of the bar | The Last Lantern | shown on the night's tally |
| Sounds | Liquid, Ice1, Cursor1, Coin, Buzzer1, Applause1, Cursor2, Water2, Water1 | every sound the bar plays, each its own parameter (pouring, ice and shaking, a glass or bottle taken, paid, sent back, a three-star drink, cursor move, glass tipped out, a dash of bitters), chosen from YOUR project's sound effects and marked as required, so "Exclude unused files" keeps them |

## Your own drinks and bottles (item notes)

Any item becomes a drink on your menu. The item's **name** is the drink's name, its **price** the drink's price, and the
first line of its **description** the patron's line:

```
<Last Orders Drink>
glass: coupe
ice: none
method: shake
garnish: cherry
pour: gin 45, lemon 25, syrup 15
</Last Orders Drink>
```

Any item can also become a **bottle** on the back bar, built on a house bottle (it pours, sinks, floats and fizzes like
it) under the item's own name, with its own colour if you give one:

```
<Last Orders Bottle: greenliq>
<Last Orders Colour: #66aa22>
```

The back bar holds forty bottles (four shelves of ten) and the house bottles take thirty-eight places. The last two go
to your own bottles: first any that tonight's orders pour, then the rest in item order. On a night whose orders pour
more than two of your bottles, every one of them is shelved, in the places of house bottles no order that night pours.

Pour it in a drink by the item's id: `pour: item12 30, soda 100`. Glasses, ice, methods and garnishes are listed below.
A note the plugin cannot read (an unknown glass, bottle, ice, method or garnish, no `pour:` line, or more than the glass
holds) is reported in the console with the item id, and that drink is left off the menu.

## What a night leaves behind

- The takings go to the party's gold (if the parameter is ON) and to the variables you chose.
- The save keeps a versioned record: nights tended, drinks served, stars, takings and the last night drink by drink.
  Script calls can read it as `LastOrders.store().bar`, and `LastOrders.lastNight` right after the command.

## The house menu: 40 drinks

| Id | Drink | Glass | Method | Ice | Pour | Garnish | Price |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `wyvernsour` | **Wyvern Sour** | Coupe | Shake | Neat | Barley Whisky 50 ml, Lemon Juice 25 ml, Sugar Syrup 15 ml, Egg White 20 ml | Cherry | 14 |
| `lanternfizz` | **Lantern Fizz** | Highball | Build | Cubes | Juniper Gin 45 ml, Lemon Juice 20 ml, Sugar Syrup 15 ml, Soda Water 100 ml | Lemon twist | 11 |
| `miremule` | **Mire Mule** | Glass tankard | Build | Cubes | Clear Spirit 45 ml, Lime Juice 15 ml, Ginger Beer 140 ml | Lime wedge | 11 |
| `knightsold` | **Knight's Old Fashioned** | Rocks glass | Stir | One sphere | Corn Whisky 60 ml, Sugar Syrup 8 ml, Bitters 3 dashes | Orange wheel | 15 |
| `courtier` | **The Courtier** | Cocktail glass | Stir | Neat | Juniper Gin 60 ml, Dry Vermouth 15 ml | Olive on a pick | 14 |
| `hearthstone` | **Hearthstone** | Rocks glass | Stir | Cubes | Juniper Gin 30 ml, Bitter Red 30 ml, Red Vermouth 30 ml | Orange wheel | 14 |
| `harbour` | **Harbour Daiquiri** | Coupe | Shake | Neat | Cane Rum 50 ml, Lime Juice 25 ml, Sugar Syrup 15 ml | Lime wedge | 12 |
| `sunsetridge` | **Sunset Ridge** | Highball | Build | Cubes | Agave Spirit 45 ml, Orange Juice 120 ml, Pomegranate Syrup 15 ml | Orange wheel | 12 |
| `lagoon` | **Deepwater Lagoon** | Hurricane | Shake | Crushed | Cane Rum 40 ml, Blue Liqueur 25 ml, Pineapple Juice 100 ml, Lime Juice 15 ml | Paper parasol | 13 |
| `thicket` | **Mint Thicket** | Collins glass | Build | Crushed | Cane Rum 50 ml, Lime Juice 25 ml, Sugar Syrup 20 ml, Soda Water 90 ml | Mint sprig | 12 |
| `blacktower` | **Black Tower** | Cocktail glass | Shake | Neat | Clear Spirit 40 ml, Coffee Liqueur 20 ml, Espresso 30 ml | Three coffee beans | 15 |
| `threemoons` | **Three Moons** | Shot glass | Build | Neat | Coffee Liqueur 15 ml, Cream Liqueur 15 ml, Orange Liqueur 15 ml | No garnish | 9 |
| `crimsoncourt` | **Crimson Court** | Cocktail glass | Shake | Neat | Clear Spirit 40 ml, Orange Liqueur 15 ml, Cranberry Juice 30 ml, Lime Juice 10 ml | Sugar rim | 13 |
| `dawnflute` | **Dawn Flute** | Flute | Build | Neat | Orange Juice 60 ml, Sparkling Wine 90 ml | Orange wheel | 12 |
| `bramble` | **Bramble Flute** | Flute | Build | Neat | Sparkling Wine 130 ml, Pomegranate Syrup 10 ml | Cherry | 12 |
| `grog` | **Smugglers' Grog** | Glass tankard | Build | Neat | Dark Rum 45 ml, Lime Juice 15 ml, Honey Syrup 20 ml, Ginger Beer 120 ml | Cinnamon stick | 12 |
| `darksquall` | **Dark Squall** | Highball | Build | Cubes | Ginger Beer 140 ml, Dark Rum 45 ml | Lime wedge | 12 |
| `hollowpine` | **Hollow Pine** | Balloon glass | Build | Cubes | Juniper Gin 50 ml, Tonic Water 160 ml | Lemon twist | 11 |
| `toddy` | **Shepherd's Toddy** | Glass tankard | Build | Neat | Barley Whisky 45 ml, Honey Syrup 20 ml, Lemon Juice 15 ml, Hot Water 140 ml | Cinnamon stick | 10 |
| `oldvintage` | **Old Vintage** | Snifter | Build | Neat | Grape Brandy 70 ml | No garnish | 14 |
| `velvetduke` | **Velvet Duke** | Coupe | Shake | Neat | Grape Brandy 30 ml, Coffee Liqueur 30 ml, Cream 30 ml | Cinnamon stick | 14 |
| `whitegale` | **White Gale** | Rocks glass | Build | Cubes | Clear Spirit 40 ml, Coffee Liqueur 25 ml, Cream 35 ml | No garnish | 12 |
| `bloodytide` | **Bloody Tide** | Highball | Stir | Cubes | Clear Spirit 45 ml, Tomato Juice 120 ml, Lemon Juice 15 ml | Celery stalk | 12 |
| `herbsmash` | **Herbalist's Smash** | Rocks glass | Shake | Crushed | Corn Whisky 50 ml, Lemon Juice 20 ml, Sugar Syrup 15 ml | Mint sprig | 13 |
| `saltroad` | **Salt Road** | Coupe | Shake | Neat | Agave Spirit 50 ml, Orange Liqueur 20 ml, Lime Juice 25 ml | Salt rim | 13 |
| `palerider` | **Pale Rider** | Highball | Build | Cubes | Agave Spirit 50 ml, Lime Juice 15 ml, Cranberry Juice 25 ml, Soda Water 100 ml | Salt rim | 11 |
| `witchbrew` | **Witch's Brew** | Bell glass | Stir | Neat | Herb Liqueur 30 ml, Juniper Gin 30 ml, Lemon Juice 10 ml | Lemon twist | 14 |
| `emeraldfizz` | **Emerald Fizz** | Highball | Build | Cubes | Herb Liqueur 35 ml, Lime Juice 15 ml, Soda Water 130 ml | Mint sprig | 11 |
| `bardspunch` | **Bard's Punch** | Hurricane | Shake | Crushed | Cane Rum 30 ml, Dark Rum 20 ml, Orange Juice 70 ml, Pineapple Juice 70 ml, Pomegranate Syrup 10 ml | Pineapple wedge | 13 |
| `frostbite` | **Frostbite** | Highball | Build | Crushed | Clear Spirit 40 ml, Blue Liqueur 20 ml, Lemon Juice 15 ml, Soda Water 110 ml | Lemon twist | 11 |
| `meadhorn` | **Mead Horn** | Glass tankard | Build | Neat | Honey Mead 300 ml | No garnish | 9 |
| `orchard` | **Orchard Ale** | Glass tankard | Build | Neat | Apple Cider 320 ml | No garnish | 8 |
| `rosecourt` | **Rose Court** | Flute | Build | Neat | Red Vermouth 20 ml, Sparkling Wine 120 ml | Cherry | 12 |
| `hunter` | **Hunter's Manhattan** | Bell glass | Stir | Neat | Corn Whisky 50 ml, Red Vermouth 25 ml, Bitters 3 dashes | Cherry | 15 |
| `silverbijou` | **Silver Bijou** | Bell glass | Stir | Neat | Juniper Gin 40 ml, Dry Vermouth 20 ml, Orange Liqueur 10 ml | Lemon twist | 14 |
| `sapphiresour` | **Sapphire Sour** | Coupe | Shake | Neat | Juniper Gin 45 ml, Blue Liqueur 15 ml, Lemon Juice 25 ml, Egg White 20 ml | Cherry | 14 |
| `rubyshot` | **Ruby Shot** | Shot glass | Build | Neat | Pomegranate Syrup 10 ml, Clear Spirit 30 ml | No garnish | 7 |
| `dragonbreath` | **Dragon's Breath** | Shot glass | Build | Neat | Bitter Red 15 ml, Agave Spirit 25 ml | Cinnamon stick | 8 |
| `highlandmist` | **Highland Mist** | Highball | Build | Cubes | Barley Whisky 50 ml, Soda Water 150 ml | Lemon twist | 10 |
| `moonmilk` | **Moonmilk** | Balloon glass | Shake | Cubes | Cane Rum 30 ml, Cream 60 ml, Honey Syrup 15 ml, Plum Liqueur 20 ml | Cinnamon stick | 13 |

## The back bar: 38 bottles

Use the id in a `pour:` line or a `<Last Orders Bottle: id>` tag. **Sinks** = poured as its own band at the bottom of a built drink; **floats** = rides on top; **fizzes** = bubbles; **foams** = raises a head when shaken; **dash** = poured one dash per press.

| Id | Bottle | Behaviour |
| --- | --- | --- |
| `clear` | Clear Spirit | mixes |
| `gin` | Juniper Gin | mixes |
| `rum` | Cane Rum | mixes |
| `darkrum` | Dark Rum | floats |
| `agave` | Agave Spirit | mixes |
| `whisky` | Barley Whisky | mixes |
| `bourbon` | Corn Whisky | mixes |
| `brandy` | Grape Brandy | mixes |
| `mead` | Honey Mead | mixes |
| `sparkling` | Sparkling Wine | fizzes |
| `redverm` | Red Vermouth | mixes |
| `dryverm` | Dry Vermouth | mixes |
| `bitterred` | Bitter Red | mixes |
| `orangeliq` | Orange Liqueur | mixes |
| `coffeeliq` | Coffee Liqueur | mixes |
| `creamliq` | Cream Liqueur | mixes |
| `blueliq` | Blue Liqueur | mixes |
| `greenliq` | Herb Liqueur | mixes |
| `plumliq` | Plum Liqueur | mixes |
| `grenadine` | Pomegranate Syrup | sinks |
| `syrup` | Sugar Syrup | sinks |
| `honey` | Honey Syrup | sinks |
| `lime` | Lime Juice | mixes |
| `lemon` | Lemon Juice | mixes |
| `orange` | Orange Juice | mixes |
| `cranberry` | Cranberry Juice | mixes |
| `pineapple` | Pineapple Juice | mixes |
| `tomato` | Tomato Juice | mixes |
| `cola` | Dark Soda | fizzes |
| `soda` | Soda Water | fizzes |
| `tonic` | Tonic Water | fizzes |
| `gingerbeer` | Ginger Beer | fizzes |
| `cider` | Apple Cider | fizzes |
| `water` | Hot Water | mixes |
| `cream` | Cream | floats |
| `eggwhite` | Egg White | foams |
| `espresso` | Espresso | foams |
| `bitters` | Bitters | dash |

## Glasses, ice, methods and garnishes

| Glass id | Glass | Holds |
| --- | --- | --- |
| `coupe` | Coupe | 180 ml |
| `martini` | Cocktail glass | 170 ml |
| `nicknora` | Bell glass | 160 ml |
| `rocks` | Rocks glass | 260 ml |
| `highball` | Highball | 340 ml |
| `collins` | Collins glass | 360 ml |
| `flute` | Flute | 180 ml |
| `wine` | Balloon glass | 320 ml |
| `snifter` | Snifter | 260 ml |
| `hurricane` | Hurricane | 420 ml |
| `tankard` | Glass tankard | 460 ml |
| `shot` | Shot glass | 60 ml |

Ice: `none` (Neat), `cubes` (Cubes), `crushed` (Crushed), `sphere` (One sphere).

Methods: `build`, `stir`, `shake`.

Garnishes: `none` (No garnish), `lime` (Lime wedge), `lemon` (Lemon twist), `orange` (Orange wheel), `cherry` (Cherry), `olive` (Olive on a pick), `mint` (Mint sprig), `saltrim` (Salt rim), `sugarrim` (Sugar rim), `pineapple` (Pineapple wedge), `umbrella` (Paper parasol), `cinnamon` (Cinnamon stick), `beans` (Three coffee beans), `celery` (Celery stalk).

## The house regulars

Sixteen patrons, each a silhouette against the lamp: seven kinds of hat or hood (wide brim, hood, pointed hat, beret, horned helm, feathered cap, tall hat) or a bare head, four kinds of hair and three necklines. Each regular's hat is chosen to suit them, two regulars to each of the eight looks: Old Brannoc, Wren, Captain Hale, Sister Ama, Tobin the Fletcher, Mira, The Quiet Stranger, Dagny, Fennick, Lady Orsolya, Pell, Iorwen, Gruff, Selka, Master Ulric, Tam. Name your own in the command and each new name gets its own figure, drawn from the name.

## Compatibility

The scene is its own scene (`Scene_LastOrdersBar`), opened over the map and closed back to it. The plugin adds one line
to `Game_System.prototype.initialize` (calling the original first) to create its save record, and nothing else in the
engine is changed.

## Terms

See `LICENSE.txt`. Copyright Core Systems Asset Factory.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
