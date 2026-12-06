# Shop feel, round 3: brief for the team (6 December 2026)

## Josh's verdict on rounds 1 and 2
Both shop drag prototypes are "super janky and feel awful".
- Round 1: `git show c77647e` (pro-shop counter, spring follow, magnet, Springy / Tight feel).
- Round 2: `labs/shop-feel/index.html`, built from `tools/shop-feel/lab.tpl.html` (the `/*ART*/` slot is filled with `tools/shop-feel/art-lab.json`). Takes: Card rows, Open shelves, Counter tray.

His complaints, in his words where possible:
- Motion is too floaty or laggy, with swinging and tilting.
- It's hard to tell where a piece lands. Maybe the piece should be a bit see-through while dragged.
- The shop doesn't feel like our game.
- Pieces are too small to read.
- Animation is weird and blocky, and the pins render off.

What he likes and wants kept: the drop labels **Place / Replace / Level up**, each with its price, plus **Swap, Fit, Move, Sell**.

Background he gave earlier: he moved pins by accident a lot when moving was a tap, so moving is a drag. After Ultrapool (a bar counter, balls loose on a tray with price tags, a Sell box, the rack on paper below) he wanted a more stylized shop "with items that move dynamically and without their card background travelling with them". He wants the shop eventually reskinned per alley look ("let's make this a fun place to bowl"), brighter and more fun.

## Hard rules (from CLAUDE.md)
- **No one edits the game file** (`labs/advancing-ten-pin/index.html`, `game/`). Each builder writes only inside its own folder under `labs/`.
- No scrolling at 390x700 and 360x600. Minimal text; show, don't tell. No cute or chibi art, no effect clutter.
- The game's own art: `tools/shop-feel/art-lab.json` has the pin sprites with power bands baked in (`pin["<kind>|<powers>"] = [dataURL, w, h]`, `big` variants, `band`, `ball`, `gear`, `meta` with names, costs and rule text). Draw at **whole-number pixel scales only**, `image-rendering: pixelated`, positions snapped to whole device pixels at rest.
- The game's colours and fonts: Fugaz One (headings), Jost (numbers and rules); the palette in the `:root` of `tools/shop-feel/lab.tpl.html` is the game's.
- Never opaque labels ("Option 2"); names say what they are. Use "advance" never "step" for pins.
- Every page: **Pick** and **Not this** with a one-tap reason picker, and a Results log with **Copy**.
- One self-contained HTML file, no build step; Google Fonts the only external load.

## Files
- Research and spec: `docs/design/shop-feel-r3/RESEARCH.md`
- Builds: `labs/shop-feel-<direction-slug>/index.html` (one per builder)
- Review: `docs/design/shop-feel-r3/REVIEW.md`
- Sandbox can't reach Google Fonts: for screenshots, `npm i @fontsource/fugaz-one @fontsource/jost` in a temp folder and inject (see `tools/gamefonts-shots.js`). Puppeteer: `/opt/npm-tools/node_modules/puppeteer`, Chrome at `/usr/bin/google-chrome`.
