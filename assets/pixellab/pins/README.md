# PixelLab pin icons (13 December 2026)

Stage 4 of `docs/design/pixellab/brief.md`: the 47 pin icons in the **Object sheet** recipe, plus wider redos of the two pictures Josh marked Redo in his crest log (Mop bucket, Punch card). Nothing here is in the game yet. Picks page: `labs/pixellab-pins/`.

## What is here
- `raw/<pin key>.png`: the 32x32 icons as PixelLab returned them (slots 0-46 of the sheet).
- `reduced/<key>.png`: the same at 8 colours at most (`python3 tools/pixellab-reduce.py raw reduced 8`); `reduced/counts.json` has the counts. The picks page shows these.
- `today/<key>.png`: the pin as the game draws it on the tap card now (`D.big` in `tools/pin-looks/dirs/today.js`, 18x46, centred on a 46x46 square). Pins have no icon yet; how the icon sits on the pin is still open (brief).
- `prompts.json`: both object ids and every slot's subject. `set.json`: what the picks page is built from (`node tools/pixellab-picks-build.js pins`).
- Punch card redo, slots 47-54 of the pin sheet: `assets/pixellab/gear-set/redo2/raw|reduced/punch-0..7.png`.
- Mop bucket redo: `assets/pixellab/mascots/redo/raw|reduced|crest/tentacle-0..5.png` (crest: the felt edge in Mop bucket's rim colour, `tools/pixellab-crest.py`).

## The calls
Both `create_1_direction_object`, the brass bell (`assets/pixellab/style-test/ref/brass-bell.png`) as the one style image, so 32 px and 64 slots.
- Pins and punch card, object `c3522066-a8cc-4f97-acd2-c93545d56a84`: the gear description word for word; slots 0-46 the brief's pin pictures in table order, slots 47-54 eight punch card ideas, wider than last time since Josh redid all four without a reason (hole punch tool, coffee card, computer card, raffle stub, star card, bowling card, stack, on a clip). The page asks what was wrong with the last four.
- Mop bucket, object `7e5fd35b-1915-4ec6-a0f4-31af994b54d4`: the crest description word for word (`assets/pixellab/mascots/README.md`), six ideas (wringer bucket, mop monster, metal bucket, red bucket, mop octopus, wet floor sign).

## Cost
20 subscription generations (10 each). Balance 1,940 before, 1,920 after (Tier 1, 2,000 a cycle, resets 13 January 2027). The token lives only in the MCP connection.
