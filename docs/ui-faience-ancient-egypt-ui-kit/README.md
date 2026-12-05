# Faience: Ancient Egypt UI Kit — Documentation

_Core Systems Asset Factory (CSAF). This page is the free, public documentation for this product — no purchase required to read it._


**Product:** Faience: Ancient Egypt UI Kit  
**Engine:** Cross-engine UI/GUI kits generated from ONE theme spec by Kernel/ui/uikit_gen.js: pixel (hard pixels, palette-closed) and HD (SVG via headless Chrome) atlases + per-cell PNGs + atlas.json, exported as a Godot 4 Theme + self-screenshotting demo, Unity .meta spriteBorder + USS, Unreal margin CSV, GameMaker nine-slice JSON, RPG Maker MZ 192x192 Window.png and a Ren'Py gui/ set; PROVEN by Wings/UIKits/Tools/uikit_gate.js (stretch test at five sizes with zero edge drift, native redraw match, the widget x state matrix counted, contrast >= 4.5:1, a headless Godot screenshot the agent then LOOKS at). See Wings/UIKits/CLAUDE.md.  
**Store page:** https://csaf.itch.io/faience-ancient-egypt-ui-kit  
**Docs published:** 2026-12-05


---

# Faience: Ancient Egypt UI Kit

An ancient Egypt UI kit: every heavy frame is a temple doorway, a cavetto cornice with a gold lip and a lapis gorge over a gold torus roll, with bands of lapis and turquoise inlay round a gold wire down the sides and along the sill, holding a sandstone panel with umber text. Finished PNG atlases with 9-slice margins, rendered from one specification into every format below. No hieroglyphic inscription appears anywhere in the kit: the cartouche holds your player's name in the kit's own Latin typeface.

- **87 distinct widgets, 166 widget-state images** per mode (a widget is one element, for example the stage pyramid; a
  widget-state image is that element in one state or one animation frame, for example the stage pyramid cleared).
- **The frame is a temple doorway:** the cornice (a gold lip, a lapis gorge whose ends step back like the real moulding, a gold
  torus roll), the torus roll down both sides, inlay rows of lapis, a gold wire and turquoise, and the same rows along the
  sill, mitred at the corners with a gold stud, round the sandstone panel, on the window, the dialogue box and the portrait frame (`dialogue_box` margins 12 / 12 / 12 / 10,
  left / top / right / bottom). Every cornice end, binding, mitre and shadow sits inside the corner squares of the 9-slice, so a
  frame stretches to any size and the doorway stays exactly as drawn.
- **The Faience set (29 widgets):**
  - `cartouche_plate` (64 x 21, stretches in WIDTH): a name plate as a cartouche, a double gold ring with round ends
    and the tie bar at the right end. `cartouche_button` (64 x 20, normal, hover, pressed, disabled, stretches in WIDTH): a lapis
    cartouche with a gold ring for a main-menu button; the caption is your text.
  - `collar_frame` + `collar_fill` (72 x 12 each, stretch in WIDTH): an HP gauge as a broad collar, a winged scarab
    at the left end and a lotus bud at the right; the fill is the three inlay rows alone, the same size, to lay over the frame and crop
    (in Godot: the `CollarBar` ProgressBar variation).
  - `stage_pyramid` (27 x 22), 5 states: locked, open, hover, current, cleared: a pyramid for a Nile-map
    stage select (locked carries a padlock, current a gold outline, cleared a gold capstone); the number is your text, drawn by the
    engine on the faces.
  - `papyrus_frame` (32 x 32, 9-slice): a papyrus sheet between two reed rolls. `stela_frame` (41 x 57,
    stretches in HEIGHT): a round-topped stela with a gold keyline on a stepped plinth. `lotus_divider` (49 x 10, stretches
    in WIDTH): a gold and turquoise line with a lotus bud at each end.
  - Pattern TILES `zigzag_tile` (16 x 16), `rosette_tile` (16 x 16), `block_tile` (16 x 16), `feather_tile` (16 x 16): Nile water zigzags, a faience rosette, dressed sandstone
    blocks and overlapping feather scales; each repeats seamlessly (they are tiles, not 9-slices).
  - `winged_sun` (48 x 14): a gold and carnelian disc between spread lapis and turquoise wings, a header ornament
    to place over a window title. `oil_lamp` (15 x 16, 3 frames): a clay lamp whose flame flickers.
    `scarab_slot` (24 x 24, normal, hover, selected, disabled): an inventory slot in a gold rim. `scarab_coin` (10 x 10)
    and `ring_coin` (9 x 9).
  - 8 object pictures (16 x 16), one object each: `glyph_ankh`, `glyph_eye`, `glyph_scarab`, `glyph_lotus`, `glyph_feather`, `glyph_pyramid`, `glyph_khopesh`, `glyph_jar`.
  - 4 amulet gems in gold bezels (11 x 11): `gem_lapis`, `gem_turquoise`, `gem_carnelian`, `gem_gold`.
- **The full widget set:** panels and frames, buttons, checkboxes, radios, toggles, slider, tabs, text field, dropdown,
  dialogue box with name plate, tooltip, HP / MP / XP / stamina / boss bars, inventory slot, scrollbar, cursors, hearts,
  star, coin.
- **42 of the widgets are 9-slice**: stretch them and the corners stay crisp. Every 9-slice was rendered stretched and tiled at five
  sizes and compared with the widget drawn natively at that size: 0 pixels of edge drift. The fixed pieces are single images (draw
  them at their size, or scale them by whole numbers in pixel mode).
- Every text colour was measured against the fill it sits on: at least 4.5:1 contrast.
- **Pixel mode AND HD mode.** Pixel: hard pixels, every pixel a theme colour (the dark overlay panel uses a translucent colour declared in `theme.json`). HD: the same design at 3x with anti-aliased edges.
- A pixel typeface drawn by the same generator (printable ASCII), used by the Godot themes and the demo.

## Using the Faience set

**Godot 4:** a stage pyramid is a Button with the type variation `StagePyramid` (normal = open, hover, pressed = current, disabled =
locked) or `PyramidHover` / `PyramidCurrent` / `PyramidCleared` / `PyramidLocked`; give it the stage number as its text and a minimum
size of 27 x 22 in pixel mode (81 x 66 in HD). `CartoucheButton` is a Button variation (minimum size 64 x 20,
192 x 60 in HD); `CartouchePlate` is a PanelContainer variation with `CartoucheLabel` for its text. `CollarBar` is a ProgressBar
variation (background = the collar, fill = the inlay). `PapyrusFrame`, `StelaFrame` and `LotusDivider` are PanelContainer variations. Every
fixed piece and every frame is a theme icon of type `UiKit`: `th.get_icon("winged_sun", "UiKit")`, `th.get_icon("oil_lamp_frame2", "UiKit")`.
The demo (`godot/demo/demo.gd`, functions `_faience` and `_faience_taste`) is the worked example: it builds the stage pyramids, the
cartouche buttons and plate, the collar bar, the lotus divider and the icons. `PapyrusFrame` and `StelaFrame` are in both themes but not on
the demo screen.

**Other engines** (files for these; see "What was run" below): every stretching piece is a 9-slice with the margins in `atlas.json` and the
engine files listed below; the tiles, pictures, gems, icons and animation frames are plain sprites. No game logic ships for any engine.

## What is in the folder

| Folder | What |
| --- | --- |
| `theme.json` | the one specification every file was generated from (colours, the doorway frames, the Faience set) |
| `pixel/` | `atlas.png` + `atlas.json` (every widget, state, region, 9-slice margin and text colour), `sprites/` one PNG per widget-state with a Unity `.meta` beside it |
| `hd/` | the same at 3x |
| `godot/` | a runnable Godot 4 project: themes (`uikit/faience/pixel/theme_pixel.tres`, `uikit/faience/hd/theme_hd.tres`), the typeface, and a demo scene |
| `unity/` | UI Toolkit stylesheets (`.uss`) with 9-slice values (for example `.uikit-panel-window`) |
| `unreal/` | `brush_margins.csv`: Draw As Box margins in pixels and as 0..1 fractions |
| `gamemaker/` | `nineslice.json`: nine-slice values for every sprite |
| `rpgmaker_mz/` | `img/system/Window.png`: a standard 192x192 MZ windowskin with the doorway frame |
| `renpy/` | `game/gui/` images under the default Ren'Py 1080p names + `gui_values.rpy.txt` |

## What was run, and in which engine

The files for every engine are generated from the same atlas and checked against it. They were RUN in these engines:

- **Godot 4.7.2**: the demo project in `godot/` was run windowed and screenshotted.

For the other engines the files are provided and checked for consistency with `atlas.json` (same regions, same 9-slice
margins); they have not been opened in that engine by us, so treat the steps above and below as the documented way to
import them.

## Engine notes

## Godot 4 (Faience: Ancient Egypt UI Kit)

The `godot/` folder is a complete Godot 4 project. Open `godot/project.godot` to see every widget running before you copy
anything: the demo builds the same screen twice, once with the pixel theme and once with the HD theme.

1. Copy `godot/uikit/faience/` into your project (keep the folder; the themes point at
   `res://uikit/faience/<mode>/atlas.png`). If you move it, open each `.tres` in a text editor and change that path.
2. Assign a theme: select your root Control, set **Theme** to `uikit/faience/pixel/theme_pixel.tres` (pixel art games)
   or `uikit/faience/hd/theme_hd.tres` (high-resolution games). Every child control inherits it.
3. **Pixel theme only:** set Project Settings > Rendering > Textures > Canvas Textures > Default Texture Filter to
   **Nearest**, or the pixel art will blur. Use an integer stretch (Project Settings > Display > Window > Stretch:
   mode `canvas_items` or `viewport`, scale mode `integer`).
4. Styled out of the box: Button, OptionButton, CheckBox, CheckButton (toggle), LineEdit, ProgressBar, HSlider,
   VScrollBar, TabContainer / TabBar, PanelContainer, Panel, PopupMenu, tooltips, Label colours.
5. Extra looks are **theme type variations**. Set a control's **Theme Type Variation** to one of:
   `PrimaryButton`, `DangerButton`, `SquareButton`, `KeyCap`, `CloseButton`, `ArrowLeftButton`, `ArrowRightButton`
   (Button) · `HpBar`, `MpBar`, `XpBar`, `StaminaBar`, `BossBar` (ProgressBar) · `DialogueBox`, `NamePlate`,
   `InsetPanel`, `HeaderPanel`, `TitleBar`, `CardPanel`, `DarkPanel`, `PopupFrame`, `PortraitFrame`, `MinimapFrame`,
   `ThinFrame`, `InventorySlot`, `TooltipFrame` (PanelContainer) · `NamePlateLabel`, `HeaderLabel`, `DialogueLabel`,
   `CardLabel`, `TooltipText` (Label).
6. Every panel is a 9-slice (`StyleBoxTexture` with texture margins), so it can be any size. Bars, tracks, the title bar
   and the dropdown stretch horizontally only: keep their height at the native height listed in `pixel/atlas.json`.
   **ProgressBar: untick Show Percentage.** Godot shows it by default, and the percentage label is taller than the
   kit's bars (8 px pixel, 24 px HD), so the bar grows and the fill overhangs its frame. Put a Label beside the bar
   instead, as the demo does (`HP 72/100`).
7. Cursors, hearts, the coin, the star, the notice badge and the dialogue advance arrow are **theme icons** of the type
   `UiKit`: `get_theme_icon("heart_full", "UiKit")` from any themed control, or `theme.get_icon("icon_coin", "UiKit")`.
   The advance arrow has two frames, `advance_arrow_frame0` and `advance_arrow_frame1`. The single files are also in
   `pixel/sprites/` and `hd/sprites/`.
8. **Typeface.** Both themes set the kit's own pixel typeface as the default font: a ready-made `FontFile` resource
   in `godot/uikit/faience/font/` (`faience_pixel.tres` at size 11, `faience_hd.tres` at size 33, the
   same face at 3x). It needs no import step. Keep the theme's default font size (11 pixel, 33 HD): a bitmap face is
   drawn crisp at its own size. Covers printable ASCII (letters, digits, punctuation); to use your own font instead,
   set **Default Font** on the theme.

## Unity (Faience: Ancient Egypt UI Kit)

1. Copy `pixel/sprites/` (pixel art projects) or `hd/sprites/` (high-resolution projects) into your `Assets/` folder,
   **with the `.meta` files next to the PNGs**. The metas import each file as a Sprite (2D and UI) with its 9-slice
   border already set (`spriteBorder`), Point filtering for pixel art, Bilinear for HD, and no mipmaps.
2. If your project already used those file names, Unity may assign new GUIDs; the borders are also listed in
   `unreal/brush_margins.csv` (pixel values, left/top/right/bottom) so you can type them into the Sprite Editor's
   Border fields.
3. **uGUI (Canvas):** put the sprite on an **Image** and set **Image Type: Sliced**. For buttons, set the Button's
   Transition to **Sprite Swap** and use the `__hover`, `__pressed` and `__disabled` files of the same widget.
4. **UI Toolkit:** copy `unity/uikit_pixel.uss` (or `uikit_hd.uss`) next to the sprite folder you copied, keeping the
   relative path `../pixel/sprites/` (or `../hd/sprites/`), add it to your UXML's style sheets and use the classes
   `uikit-button`, `uikit-button-primary`, `uikit-button-danger`, `uikit-panel-window`, `uikit-dialogue-box`,
   `uikit-nameplate`, `uikit-text-field` and others listed in the file. The `-unity-slice-*` values are the 9-slice.
5. Pixel art: set **Pixels Per Unit** to match your game (the metas use 16 for pixel, 100 for HD) and set the Canvas
   Scaler to an integer scale factor so pixels stay square.
6. Bars, tracks, the title bar and the dropdown are horizontal-only slices: keep their native height.

## Unreal Engine 5 (Faience: Ancient Egypt UI Kit)

1. Drag the PNGs from `hd/sprites/` (or `pixel/sprites/`) into the Content Browser. For pixel art, open each texture
   (or select them all and use **Asset Actions > Bulk Edit via Property Matrix**) and set **Filter: Nearest**,
   **Texture Group: UI**, **Mip Gen Settings: NoMipmaps**, **Compression: UserInterface2D (RGBA)**.
2. In a UMG widget, set an Image's or Border's brush to the texture, **Draw As: Box**, and type the **Margin** values
   from `unreal/brush_margins.csv`: the columns `margin_left` .. `margin_bottom` are already the 0..1 fractions UMG
   expects (pixel values are in the `_px` columns).
3. Buttons: set the Button's Style Normal / Hovered / Pressed / Disabled brushes to the `__normal`, `__hover`,
   `__pressed` and `__disabled` textures of one widget, each Draw As Box with the same margins.
4. Progress bars: Background Image = `bar_frame`, Fill Image = `bar_hp_fill` (or mp, xp, stamina, boss), both Draw As
   Box with their margins; keep the native height.
5. Text colours that pass a 4.5:1 contrast check against each fill are in `hd/atlas.json` (`textColor` per state).

## GameMaker (Faience: Ancient Egypt UI Kit)

1. Create a sprite per file you want (Resources > Create Sprite > Import) from `pixel/sprites/` or `hd/sprites/`.
   `gamemaker/nineslice.json` lists a suggested sprite name, the file, its size and its nine-slice values for every
   cell.
2. Nine-slice: open the sprite, click **Nine Slice**, tick **Enabled** and enter Left / Top / Right / Bottom from
   `nineslice.json`. Leave the guides on **Stretch** (the edges are built so Stretch and Repeat give the same pixels).
3. Draw at any size with `draw_sprite_stretched(spr_..., 0, x, y, w, h);` the corners stay crisp.
4. Pixel art: in Game Options, untick **Interpolate colours between pixels**, and keep the camera at an integer scale.
5. Button states: the `_normal`, `_hover`, `_pressed` and `_disabled` files of one widget can be frames 0-3 of a single
   sprite (import them in that order) so `image_index` picks the state.
6. Text colours that pass a 4.5:1 contrast check against each fill are in `pixel/atlas.json` (`textColor`).

## RPG Maker MZ (Faience: Ancient Egypt UI Kit)

No plugin needed.

1. Copy `rpgmaker_mz/img/system/Window.png` into your project's `img/system/` folder, replacing the existing
   `Window.png` (keep a backup of the old one). It is a standard 192x192 MZ windowskin: window back, frame with scroll
   arrows, selection cursor, the four-frame "next page" sign and the 32 text colours.
2. Text colours follow MZ's numbering (`\C[n]` in messages): 0 normal text, 16 system, 17 crisis, 18 death,
   19 gauge back, 20-21 HP gauge, 22-23 MP gauge, 24 power up, 25 power down, 28-29 TP gauge.
3. For other UI (HP bars, hearts, portrait frames, buttons in custom scenes), the single files in `pixel/sprites/` are
   ready to load with `ImageManager.loadBitmap`, and `pixel/atlas.json` lists every 9-slice margin.
4. Window opacity and tone are still controlled by MZ's database (System 1 > Window Color) and the window's
   `backOpacity`.
5. MZ draws window text with a dark outline by default (`ColorManager.outlineColor()`, `rgba(0, 0, 0, 0.6)` in MZ's
   own `rmmz_managers.js`). On a light window back the letters therefore look heavier than on a dark one. If you want
   thinner letters on a light skin, use your message plugin's outline option or a small plugin of your own that
   overrides `ColorManager.outlineColor`. This kit ships no plugin.

## Ren'Py (Faience: Ancient Egypt UI Kit)

Made for the default Ren'Py 8 GUI at 1920x1080.

1. Back up your project's `game/gui/` folder, then copy the contents of `renpy/game/gui/` over it. The file names are
   the ones the default GUI template already uses (`textbox.png`, `namebox.png`, `frame.png`, `button/`, `slider/`,
   `scrollbar/`, `bar/`), so no screen code changes are needed for them.
2. Open `renpy/gui_values.rpy.txt`. For each line, find the line with the same name in your `game/gui.rpy` and
   replace it (Ren'Py refuses a variable defined twice, so paste over, never add). These set the text colours and the
   9-slice `Borders(...)` for each framed image.
3. `textbox.png` is drawn at 1860x270 for a 1080p game; if your game is 1280x720, resize it to 1240x180 with nearest
   neighbour or use `hd/sprites/dialogue_box__normal.png` with `Frame(...)` and the borders from `hd/atlas.json`.
4. Delete the `.rpyc` files or use **Force Recompile** in the launcher after replacing `gui.rpy` values.


---

## Support

Questions or a problem with this product? Open an issue on the release repository and we will answer.
