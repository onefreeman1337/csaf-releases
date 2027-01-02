# Augury for Godot 4: 78 Tarot Cards in 16 Deck Styles: Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product, and no purchase is required to read it._


**Product:** Augury for Godot 4: 78 Tarot Cards in 16 Deck Styles  
**Engine:** Godot 4  
**Docs published:** 2027-01-02


---

# Augury for Godot 4 - 78 Tarot Cards in 16 Deck Styles, Drawn in Code

All 78 tarot cards, printed at runtime by GDScript `_draw()` code: 22 major arcana, 40 pip cards in authored
arrangements and 16 court cards, in 16 deck styles, upright or reversed, face up or face down, at any size, smooth or as
pixel cards. No card image ships in this addon: every face, frame, numeral and title is drawn from one corpus of shapes.
It comes with a card node, a seeded deck, four spreads, a fanned hand, the player's card album and a PNG exporter for
games on any other engine.

Version 1.1.0 adds eight deck styles that each print in their own hand (see "Styles"), the card album (`AuguryAlbum`)
and the fanned hand (`AuguryHand`). Everything in 1.0 works as before; the 78 card scenes still print in Ivory.

Made for Godot 4.7 (run on 4.7.2 under Forward+ and Compatibility). Older Godot 4 versions were not run.

## Install

1. Copy the folder `addons/augury/` into your project's `addons/` folder. There is no plugin to enable.
2. Use the cards from code or from the scenes in `addons/augury/cards/` (one scene per card).

Keep the folder at `addons/augury/`: the card, hand and album scenes and the sixteen style files point at that path. If
the folder is moved or renamed, Augury prints one error naming the path it expected and prints the cards in Ivory.

The demo project in this folder (`godot/`) opens on `res://demo/demo.tscn`: the whole deck on a card table.
Demo keys: Left/Right page, S next style (all sixteen), R reversed, P pixel cards, F turn every card over, 1-4 deal a
spread (single, three, cross, road), Space reshuffle the spread, A the album (Left/Right turns its spreads), D draw a card
into the album, H a fanned hand of five, Tab back to the deck, E export this style to PNG. The demo's album is saved as
the profile `demo` after every draw, so it is still there the next time you run the demo.

## Use

```gdscript
var card := AuguryCard.new()
card.card_key = "major:moon"            # see "Card keys" below
card.style = AuguryStyle.named("celestial")
card.card_size = Vector2(172, 300)
add_child(card)
card.flip()                             # turn it over; emits flipped(face_up)
```

```gdscript
var deck := AuguryDeck.new(1234)        # the same seed always deals the same cards
deck.reversed_chance = 0.25
for c in deck.draw(3):                  # [{"key": "coin:queen", "reversed": false}, ...]
	print(AuguryCorpus.card(c["key"])["title"])
```

```gdscript
var spread := AugurySpread.new()
spread.layout = "cross"                 # "single", "three", "cross", "path"
spread.deck_seed = 7
add_child(spread)
spread.deal()                           # deals face down, then turns each card in order
```

Print a card into your own node from its `_draw()`:

```gdscript
func _draw() -> void:
	AuguryPaint.draw_card(self, "stave:10", Rect2(0, 0, 172, 300), AuguryStyle.named("ember"))
```

## The card album (AuguryAlbum)

One spread per arcana (Major Arcana, Chalices, Blades, Coins, Staves) and one slot per card. An empty slot shows the
card's number; a recorded card turns into its slot and settles (0.45 s). A card drawn more than once carries its count on
its corner; a card last drawn reversed sits upside down in its slot. The binding, pages, lettering and cards follow the album's style.

```gdscript
var album := AuguryAlbum.new()
album.style = AuguryStyle.named("botanical")
album.album_size = Vector2(900, 540)
add_child(album)
album.load_profile("slot1")             # user://augury_album_slot1.json, if it exists
album.record("major:moon", true)        # the player drew The Moon reversed; true the first time
album.page = album.page_of("major:moon")
album.save_profile("slot1")
```

| property | what it does |
| --- | --- |
| `style` | the album's `AuguryStyle`; empty = Ivory |
| `page` | the spread on show: 0 Major Arcana, 1 Chalices, 2 Blades, 3 Coins, 4 Staves |
| `album_size` | the whole open album, binding included, in pixels |
| `profile` | the profile `save_profile()` and `load_profile()` use when given no name |
| `autosave` | save the profile after every `record()` |
| `show_counts` | print the count on every card drawn more than once |
| `demo_fill`, `demo_seed` | fill that many cards of every spread at start (for previews; 0 = empty) |

Methods: `record(key, reversed = false, note = "", animate = true)`, `has_card(key)`, `count(key)`, `history(key)`
(`count`, `reversed`, `first`, `last`, `last_reversed` and the last 12 `readings`, each `{t, reversed, note}`, times in
Unix seconds), `collected()`, `collected_on(page)`, `completion()`, `page_of(key)`, `keys_on_page(page)`, `clear()`,
`to_dict()` / `from_dict(data)` (plain data to keep inside your own save file), `save_profile(name)`,
`load_profile(name)`, `profile_path(name)`. Signals: `card_recorded(key, first_time)`, `page_changed(page)`.
A profile name keeps only letters, digits, `-` and `_`.

## The fanned hand (AuguryHand)

The cards a player holds, on an arc; each is an `AuguryCard`, so each still flips, lifts and emits its click.

```gdscript
var hand := AuguryHand.new()
hand.style = AuguryStyle.named("neon")
add_child(hand)
hand.cards = PackedStringArray(["major:devil", "blade:1", "coin:3"])
hand.card_clicked.connect(func(i, card): print(i, card.info()["title"]))
```

Properties: `cards`, `style`, `card_height` (200), `fan_degrees` (24), `spacing` (0.62 of a card width), `face_down`
and `reversed` (card indices), `hover_lift`. Methods: `add_card(key)`, `remove_card(index)`, `get_card_nodes()`.

## Card keys

- Major arcana: `major:` + fool, magician, priestess, empress, emperor, hierophant, lovers, chariot, strength, hermit,
  wheel, justice, hanged, death, temperance, devil, tower, star, moon, sun, judgement, world.
- Minor arcana: suit `chalice`, `blade`, `coin` or `stave`, then `:` and a rank `1` (or `ace`) to `10`, or `page`,
  `knight`, `queen`, `king`. Examples: `chalice:3`, `blade:ace`, `coin:queen`.
- An empty key draws a blank card (the stock, panel and cartouche with nothing printed).
- `AuguryCorpus.keys()` lists all 78 in deck order; `AuguryCorpus.card(key)` returns the record (`cls`, `title`, `frame`,
  `suit`, `rank`, `court`, `trump`, `motif`).

## AuguryCard properties

| property | what it does |
| --- | --- |
| `card_key` | which card (above) |
| `style` | an `AuguryStyle`; empty = Ivory |
| `card_size` | size in pixels (tarot proportion is about 0.57 : 1) |
| `reversed` | illustration upside down and faded, REVERSED in the cartouche; majors take the reversed frame |
| `face_up` | face or the style's card back |
| `pixel_size` | 1 = smooth; 2 to 8 = printed that many times smaller and shown nearest-neighbour (pixel cards) |
| `caption` | a second line struck into the cartouche (a name, an owner); not shown on a reversed card |
| `hover_lift` | lift and deepen the shadow under the mouse; emit `clicked(card)` on a left click |
| `shadow` | a soft drop shadow |

Methods: `flip(to_face_up = null, seconds = 0.35)`, `get_rect()`, `info()`. Signals: `flipped(face_up)`, `clicked(card)`.

## Styles

Sixteen styles ship in `addons/augury/styles/`. A style is eight colours, one per role: `stock` (the paper), `ground`
(the panel wash), `body` (the emblem), `cut` (the cut line), `halo` (thin strokes and the suit grounds), `accent` (the
gilt), `ink` (titles) and `edge` (the card outline), plus the `hand` it is printed in.

- **The engraved hand** (1.0): ivory, midnight, ember, verdant, sanguine, frost, bone, violet.
- **Eight hands** (1.1), each with its own panel, frame, title box, card back and line:
  - `marseille` (woodcut): flat colour, a thick black outline with the fill printed slightly off register, a hatched
    ground, a banner title, a lozenge back.
  - `nouveau`: an arched panel, whiplash corners, a thick contour line, a rounded title box, a rayed back.
  - `celestial`: a starfield panel, a gilt double rule with four-point stars, a crescent and constellations on the back.
  - `botanical`: a vine border with leaves and flowers, a fine ink contour, a leaf-lattice back.
  - `ukiyoe`: a wave band and a pale sun, an ink contour, a red seal carrying the card's number, a wave-pattern back.
  - `deco`: a sunburst panel, stepped corners, gold contour on black, a diamond back.
  - `neon`: glowing tubes on black over a perspective grid.
  - `inkwash`: wash blobs, a brushed border, a soft offset wash under every shape, a red seal, an ensō back.

The card motifs are the same corpus in every style; the hand changes how they are printed. Duplicate a `.tres`, change
the colours or the `hand`, and the whole deck reprints. 78 cards x 16 styles = 1,248 faces.

## Export PNG files (for any engine)

Open `addons/augury/export/export_deck.tscn`, set `styles`, `card_pixels` (default 344 x 600), `reversed` and
`pixel_size` in the Inspector, and run the scene (F6). It writes every card face plus the back, one PNG per card, to
`user://augury_png/<style>/` and prints the folder. From code: `await AuguryExporter.export_deck(node, dir, style, size)`.
Exporting needs a window: a headless run has no renderer and saves nothing. If `node` is freed while the job runs, the job
stops with a warning and returns the number of files written so far.

## What is inside

- `addons/augury/`: `augury_card.gd` (the card node), `augury_paint.gd` (the printer), `augury_hands.gd` (the eight 1.1
  hands), `augury_corpus.gd` (the shapes: 22 major motifs, 4 suit emblems, 4 suit grounds, 10 pip arrangements, 4 court
  postures, 6 frames), `augury_style.gd`, `augury_deck.gd`, `augury_spread.gd`, `augury_hand.gd`, `augury_album.gd`,
  `augury_lettering.gd` (the lettering; no font file ships), `augury_exporter.gd`, `cards/` (78 card scenes +
  `blank.tscn`), `hands/` (8 fanned hands, one per 1.1 style), `albums/` (5 album spreads), `styles/` (16), `export/`.
- `demo/`: the demo table.

## Renderers

Everything is 2D canvas drawing (no shaders), so Forward+, Mobile and Compatibility (web) print the same cards.

## Licence

See `LICENSE.txt`: use the cards in any number of your games; do not resell or redistribute the files or exported
images as a pack or deck. The pack is AI-generated (code and drawings), and the store page says so.

Credit is appreciated, never required: "Assets: Core Systems Asset Factory, csassetfactory.com"

More packs, guides and free tools: https://csassetfactory.com/


---

## Support

Questions, a problem with this product, or a licence question? Ask in a comment on its store page, or open an issue on the release repository, and we will answer.
