# PixelLab backdrops (13 December 2026)

Stage 2 of the backdrop round: all 16 level backdrops, each drawn both ways from the style test (`../backdrop-test/README.md`), one picture per level. Josh, after the style test: "Both for each level, one picture per level." Nothing here is in the game. Picks page: `labs/pixellab-backdrops/`.

## What was drawn
- 14 levels new, two takes each. Sunset Windows and Neon Rain are the style test's takes, copied in (his picks there: Sunset Pro Flash Yes, Neon Rain Pro Yes).
- **Glass looks** (a window with posts and sill): 180x40, rows 3-39 fill the glass (rows 11-47 of the wall).
- **Wall looks** (no window: The Rec Room, The Machine Room, The Computer, The Eclipse): 180x52, the whole wall above the pit mouth (rows 0-51).
- Each level shows game 1. One picture per level: the game's own code would draw the changes over a level's three games (the sun lower, the rain heavier) on top of it, as it does today. That code is not written.

## Recipes
- **Pro Flash, one style picture**: `create_image_pro_flash`, the bell, Hothouse and Tip jar side by side (`../backdrop-test/ref/style-strip.png`) as its style image; outline, detail and shading copied, colours from the words. 6 generations.
- **Pro, three labelled references**: `create_image_pro`, the same three as labelled references, "art style only". One candidate. 10 generations.
Every description ends with the same style words (hard pixel edges, chunky, flat colours, no dithering, top-left light, the warm palette). `subjects.json` has each level's words; `prompts.json` has them with every job id.

## Files
- `raw/<level>-<flash|pro>.png` as PixelLab returned them; `reduced/` at 16 colours at most (`tools/pixellab-reduce.py raw reduced 16`, `counts.json`).
- `inplace/`: `node tools/pixellab-backdrop-shots.js backdrops` puts each reduced take into the game's own wall (Grown pins at 390x700, `?stage=` and `?looks=`): `-wall.png` the back wall at 180x68, `-screen.png` the phone screen, `-lane.png` the lane's top the picks page shows. Today's frame, lamps and score boards are replayed over a glass take; over a wall take only the pit mouth is. A take's moving parts are off (today's are drawn for today's picture).
- `set.json` (made by `make-set.py`): what the picks page and the shots are built from.

## Cost
224 subscription generations (14 x 6 + 14 x 10). Balance 1,858 before, 1,634 after (Tier 1, resets 13 January 2027). The PixelLab token lives only in the MCP connection; nothing in this repo holds it.
