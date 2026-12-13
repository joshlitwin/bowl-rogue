# PixelLab gear set (13 December 2026)

Stage 2 of `docs/design/pixellab/brief.md`: all 15 gear in the **Object sheet** recipe Josh picked from the style test (`assets/pixellab/style-test/README.md`). Nothing here is in the game yet. Picks page: `labs/pixellab-gear-set/`.

## What is here
- `raw/<key>.png`: the 32x32 frames as PixelLab returned them (slots 0-14 of the sheet).
- `reduced/<key>.png`: the same at 8 colours at most (`python3 tools/pixellab-reduce.py raw reduced 8`); `reduced/counts.json` has each frame's count before and after. The picks page shows these.
- `prompts.json`: the tool, object id, shared description and each slot's subject. `set.json`: what the picks page is built from (`node tools/pixellab-picks-build.js gear-set`).

## The call
One `create_1_direction_object`, object `2a4d4e02-2480-4f64-b8a3-03abde249f0d`, the brass bell (`assets/pixellab/style-test/ref/brass-bell.png`) as the one style image, so a 32 px canvas and 64 slots. The shared description is the style test's, word for word. Subjects from the brief's gear table, in slots 0-14; Overtime is described as Josh asked, "a chunky silver stopwatch with a thick rim and its hand past twelve". Slots 15-63 are filler the tool draws from the description (bowling things); not kept.

Overtime's card also shows the style test's Pro Flash stopwatch (`assets/pixellab/style-test/reduced/overtime-flash.png`), kept as a stand-in at Josh's request.

## Cost
10 subscription generations. Balance 1,970 before, 1,960 after (Tier 1, 2,000 a cycle, resets 13 January 2027). The token lives only in the MCP connection.
