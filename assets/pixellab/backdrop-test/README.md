# PixelLab backdrops, style test (13 December 2026)

Stage 1 of the backdrop round: two levels, Sunset Windows and Neon Rain, each drawn two ways, to choose the recipe for all 16 level backdrops. Nothing here is in the game. Picks page: `labs/pixellab-backdrop-test/`.

## Size and shape
The game's back wall is the lane canvas's rows 0-67 (180 wide). The glass is rows 11-47, 180x37, with the window posts, sill, lamps and score boards drawn over it (`LOOKS` in `labs/grown-pins/index.html`). Each take was drawn at 180x40 (both PixelLab tools want multiples of 4) and rows 3-39 fill the glass.

## Style images
`ref/brass-bell.png` (Josh's bell) and two picked gear icons, `ref/hothouse.png` and `ref/jar.png` (from `assets/pixellab/gear-set/reduced/`). `ref/style-strip.png` is the three side by side, 104x32.

## The two recipes
- **Pro Flash, one style picture**: `create_image_pro_flash`, 180x40, background on, the style strip as its one style image (outline, detail and shading copied; palette from the words). **6 generations** a backdrop. All 16: 96.
- **Pro, three labelled references**: `create_image_pro`, 180x40, background on, the bell, Hothouse and Tip jar as three `reference_images`, each labelled "art style only". One candidate at this size. **10 generations** a backdrop. All 16: 160.

Each backdrop changes over a level's three games (the sun sets, the rain gets heavier). This test drew only game 1; the full set would need a picture per game, or the game's own code drawing the changes over one picture, which is a later question.

## Files
- `raw/<level>-<recipe>.png`: 180x40 as PixelLab returned them.
- `reduced/`: the same at 16 colours at most (`tools/pixellab-reduce.py raw reduced 16`; `counts.json` has before and after). A scene needs more colours than a 32 px icon, so 16, not 8.
- `inplace/`: made by `node tools/pixellab-backdrop-shots.js backdrop-test` from the reduced frames: the game (Grown pins at 390x700) with today's wall and with each take patched into the glass. `-wall.png` is the back wall at 180x68, `-screen.png` the whole phone screen, `-lane.png` the lane's top as the picks page shows it. The take's moving parts are off (today's raindrops and train are drawn for today's picture).
- `prompts.json`: every prompt, tool, size and job id. `set.json`: what the picks page and the in-place shots are built from.

## Cost
32 subscription generations (2 x 6 + 2 x 10). Balance before: 1,890 of 2,000 (Tier 1, resets 13 January 2027). The PixelLab token lives only in the MCP connection; nothing in this repo holds it.
