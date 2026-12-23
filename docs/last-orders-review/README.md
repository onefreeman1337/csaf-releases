# Last Orders: Review, the critic's newspaper clipping for RPG Maker MZ — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Last Orders: Review, the critic's newspaper clipping for RPG Maker MZ  
**Engine:** RPG Maker MZ  
**Docs published:** 2026-12-23


---

# Last Orders: Review for RPG Maker MZ

**The critic's review of the night, printed as a newspaper clipping.** After a night at Last Orders: Bar or a shift at
Last Orders: Counter, one plugin command drops a newspaper on the table: a masthead, a headline written from the night,
the critic's stars stamped on one by one, columns of copy that name the best and the worst orders, who they were for,
the takings and the latte art, and a photograph of the best order printed through a halftone screen. Every clipping is
kept in the save, and a scrapbook pins them all to a cork board.

The review is written from what actually happened. A night where every drink scored in the nineties reads like a love
letter; a shift where cups went back reads like a warning, and names the cup that went back and who it was for. The
photograph is not a stock picture: the best drink of the night is drawn by Last Orders: Bar's own glassware code, or the
best coffee by Last Orders: Counter's, and printed through a rotated dot screen like a real press.

Everything on screen is drawn by the plugin: the table, the paper and its torn edge, the masthead, the device, the
columns, the photograph, the stars, the scrapbook board and its pins. There are no image files, no engine windows and
no engine buttons.

Last Orders: Review is part three of **Last Orders**, a volume of hospitality minigames. It reads the records Bar and
Counter leave in the save. With neither installed it still works: the **custom** source reviews any night you score
yourself with variables (a cooking minigame, a show, a shop).

## Install

1. Copy `LastOrdersReviewCore.js` and `LastOrdersReview.js` into your project's `js/plugins` folder.
2. In the Plugin Manager, add **LastOrdersReviewCore** first, then **LastOrdersReview** below it, and turn both ON. If
   you use Last Orders: Bar or Counter, put them above Review.
3. In any event, after the night, add the plugin command **LastOrdersReview > Print the Review**.

Keep LastOrdersReviewCore above LastOrdersReview: the plugin declares that order for the Plugin Manager's order check.
The game itself runs in either order, because the plugin looks for its core the first time it is used. If the core is
missing or turned off, the command does nothing and the console says which file to install. It never stops your game.

Made for RPG Maker MZ and tested on the MZ 1.10.0 runtime. Headlines and mastheads are set in Palatino Linotype, Book
Antiqua, Palatino or Georgia, and the columns in Times New Roman, Times or Georgia, whichever the player's machine has;
a machine with none of them (some phones and Linux desktops) shows the browser's own serif instead, which changes the
look of the lettering but nothing else.

## Reading the paper

1. The paper drops onto the table, the critic's stars are stamped on one at a time, and the event waits.
2. **OK, Cancel or a click** while the stars are stamping stamps the rest at once. Pressed again, it folds the paper
   away and the event carries on. The clipping is already in the scrapbook.

If there is no night to review (nothing served yet, or with `new`, every night served already has its review), the
command prints nothing, the event carries on and the console says why in one line. To review the last night again, print
`bar`, `counter` or `both`.

## The command: Print the Review

| Argument | What it does |
| --- | --- |
| Night to review | `new` (the night not reviewed yet: the bar, the counter or both), `bar` (the last bar night), `counter` (the last counter shift), `both` (the last bar night and the last counter shift in one review) or `custom` (see below). |
| Paper | `auto` (each venue gets one paper of its own, so a town reads one paper) or one of the six papers below. |
| Venue name | Optional. Blank = the plugin parameter, then the Bar's name, then the Counter's (with neither installed, "The Last Lantern"). Set it for a custom night so the paper names your own house. |
| Critic | Optional. Blank = one of the house critics, chosen by the night. |
| Photograph | `auto` (the drink when its part is installed, else the leader), `drink` (the best order of the night), `leader` (the party leader's face from your own `img/faces`, printed through the screen) or `none` (no photograph: the columns run on where the plate would be). |
| Variable: the critic's stars | Set to the stars, 1 to 5. |
| Custom: what was served | For the custom source: the dish or show the critic names, such as `roast` or `Harvest Pie`. A leading "the" or "a" is dropped, because the copy writes "the roast" itself. |
| Custom: score variable | For the custom source: a variable holding a score of 0 to 100. |
| Custom: guests variable | For the custom source: how many were served (0 = one, at most 12). |
| Custom: takings variable | For the custom source: the takings in gold. |

### The critic's stars

The stars come from the average score of the night's orders: 90 or more is five stars, 78 or more four, 64 or more
three, 48 or more two, anything lower one. A night where any order was sent back cannot earn more than four, and a night
where more than four orders in ten were sent back cannot earn more than two.

### The custom source

Set three variables in your own minigame, then print with the source `custom`: the score (0 to 100), how many were
served and the takings. Each guest scores the same, so the review reads as one dish served to the room. Scores of 50 or
more are paid for; under 50 the dish is sent back.

## The command: Open the Scrapbook

Every review so far, newest first, six to a page on a cork board. The arrow keys choose a clipping (the chosen one is
lifted into the lamp light), **OK** or a click reads it again at full size, **Page Up** and **Page Down** turn the page,
and **Cancel** closes the scrapbook. After reading one, Cancel returns to the same page and the same clipping.

## The six papers

Each paper is built differently, not recoloured: where the name sits, what device it carries, how many columns it sets, how it sets a headline and whether it prints a second ink.

| Id | Paper | Masthead | Columns | Headlines |
| --- | --- | --- | --- | --- |
| `lantern` | **The Evening Lantern** | the name between two boxed ears, a lamp, a thick and thin rule | 3 | capitals |
| `gazette` | **The Harbour Gazette** | the device beside the name, an anchor, a double rule | 2 | italic |
| `courier` | **The Crown Courier** | the device above the name, a crown, a dotted rule | 3 | title case |
| `chronicle` | **The Gaslight Chronicle** | the name reversed out of a black banner, a gas flame, a heavy rule | 2 | capitals |
| `posthorn` | **The Morning Post-Horn** | the name set to the left, a post horn, a hairline rule | 3 | italic |
| `herald` | **The Hearthside Herald** | the name in a ruled frame, a rising sun, an ornamented rule, printed in black and red | 2 | title case |

## The critic's copy

Every review is written from the night: its headline, the deck under it, an opening, the best order with who it was for and its score, the worst (or the one sent back), the latte art poured, the takings and tips, a pull quote and a closing line. There are 40 headlines, eight for each star level, and 87 headlines, decks, openings and closings in all, with 36 paragraphs about the room the paper sets when there is space (12 for a good night, 12 for a middling one, 12 for a bad one, so a two star review never praises the service). 12 house critics sign them: Augusta Penwright, Barnaby Quill, Cressida Vane, Desmond Holloway, Euphemia Locke, Fitzroy Marsh, Gwendolyn Ashby, Horatio Pell, Imogen Thistle, Jasper Crane, Lavinia Stroud, Montague Fell. Name your own in the command.

The same clipping always prints the same words, so a review read again in the scrapbook is the review that was printed.

## Plugin parameters

| Parameter | Default | |
| --- | --- | --- |
| Name of the venue | blank | blank = the Bar's "Name of the bar", or the Counter's name when only the counter is reviewed |
| Clippings kept | 48 | how many clippings the scrapbook keeps, 1 to 200; the oldest go first, and the issue numbers keep counting |
| Sounds | Book1, Knock, Book2, Cursor2 | the paper lands, a star is stamped, a page is turned, the cursor moves: chosen from YOUR project's sound effects and marked as required, so "Exclude unused files" keeps them |

## What a review leaves behind

- The critic's stars in the variable you name.
- A versioned record in the save, shared with Last Orders: Bar and Counter (`$gameSystem._csafLastOrders.review`): every
  clipping kept, so the scrapbook prints it again with the same words, and the count of reviews printed.
- `LastOrders.lastReview` right after the command, for a script call: `{stars, head, paper, venue, issue}`.

The record survives saving and loading without loss. A save made before Review was installed gains an empty record the
first time it is used.

## Performance

Measured in the real MZ engine on the scrapbook, the busiest scene (frames stepped and counted): **15** draw calls a
frame, **0** texture uploads a frame and **0** engine windows drawn, with no growth in the display list while the player
browses. Every page of copy and every photograph is drawn once, when the paper lands or the page turns, never per frame.

## Compatibility

Tested against RPG Maker MZ with the stock scripts unmodified, by running the plugin in the real engine. It extends one
core method, `Game_System.prototype.initialize`, by saved-original prototype extension (the original is called, so
another plugin patching the same method keeps its own code running), and replaces none. The review and the scrapbook
are their own scenes, opened from an event, so they do not stand in the way of map, menu or battle plugins. Last Orders
has not been run together with the large plugin suites.

## Terms

See LICENSE.txt. Use it in commercial and non-commercial games, no royalty, credit appreciated.

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
