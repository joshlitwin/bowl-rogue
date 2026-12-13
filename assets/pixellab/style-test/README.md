# PixelLab style test (13 December 2026)

Stage 1 of `docs/design/pixellab/brief.md`: four gear pieces Josh had said Yes to in the trial (Overtime, Hothouse, Tip jar, Seed bag), drawn two ways in the brass-bell style, to choose the recipe for the 15 gear. Nothing here is in the game. Picks page: `labs/pixellab-style-test/`.

## What is here
- `ref/brass-bell.png`: Josh's bell (PixelLab object `f1019fb2-6c80-4946-8aa5-24c2d3bedd35`, 32x32, five colours: #2a160e, #c98f52, #d83a2a, #f3e2b8, #ffd866), fetched from his account. The style image for both recipes.
- `raw/<key>-sheet.png`, `raw/<key>-flash.png`: the 32x32 frames as PixelLab returned them.
- `reduced/`: the same frames at 8 colours at most, made by `tools/pixellab-reduce.py raw reduced 8` (hard alpha; the two closest colours merged until 8 are left, so accents like the red hand and the green leaf survive; median cut lost them). `reduced/counts.json` has each frame's colour count before and after. The picks page shows these.
- `prompts.json`: every prompt, tool, job and object id. `set.json`: what the picks page is built from.

## The two recipes
- **Object sheet**: `create_1_direction_object`, the bell as the one style image (so a 32 px canvas and 64 slots), the shared description below, the four subjects as `item_descriptions` in slots 0-3. One call, **10 generations**, all four pieces; slots 4-63 are bowling filler the tool draws from the description (balls, pins, trophies), not used. The bell itself was made with this tool on the website. For 15 gear it would again be one call, 10 generations.
- **Pro Flash**: `create_image_pro_flash`, 32x32, the bell as style image (URL), one call per piece, **5 generations each** (20 for the four). For 15 gear: 75.

Shared wording (Josh's bell prompt as far as his screenshots show it, with the bell's own colours filled in): "Pixel art game item for a bowling alley game … true pixel art: hard pixel edges, no anti-aliasing, no blur, no gradients, no dithering noise. Style: bold, chunky object read at a glance, like a well-made 16-bit item icon. Slightly three-quarter view, lit from the top left, one darker outline (#2a160e) all the way round. Palette, 6 to 8 colours only: dark brown outline #2a160e, cream #f3e2b8, warm gold #ffd866, tan #c98f52, red #d83a2a, plus the object's own colours. No text, no numbers."

## Cost
30 subscription generations (10 + 4 x 5). Balance before: 2,000 of 2,000 this cycle (Tier 1, resets 13 January 2027). The PixelLab token is in the MCP connection only; nothing in this repo holds it.
