# PixelLab boss crest mascots (13 December 2026)

Stage 3 of `docs/design/pixellab/brief.md`: the 16 boss mascots in the **Object sheet** recipe, plus the Punch card redo Josh asked for in his gear log. Nothing here is in the game yet. Picks page: `labs/pixellab-mascots/`.

## What is here
- `raw/<boss key>.png`: the 32x32 mascots as PixelLab returned them (slots 0-15 of the sheet).
- `reduced/<key>.png`: the same at 8 colours at most (`python3 tools/pixellab-reduce.py raw reduced 8`); `reduced/counts.json` has the counts.
- `crest/<key>.png`: the reduced mascot with the game's die-cut felt edge (`python3 tools/pixellab-crest.py reduced crest rims.json`), 34x34. The edge follows `crRim` in `labs/grown-pins/`: every clear pixel touching the mascot becomes the boss's rim colour. `rims.json` is each boss's rim colour (`CR_RIM` through `CRPAL`), read from the game. The picks page shows these.
- `today/<key>.png`: the crest the game draws now (`bossCrest(k)` in `labs/grown-pins/`, 18x18), rendered from the game for the comparison. Several still show the old mascots (Bulldog, Shark, Owl, Crow, Moth); the new set follows the brief.
- `prompts.json`: both object ids and each slot's subject. `set.json`: what the picks page is built from (`node tools/pixellab-picks-build.js mascots`).
- The Punch card redo lives with the gear: `assets/pixellab/gear-set/redo/raw|reduced/punch-0..3.png`.

## The calls
Both `create_1_direction_object`, the brass bell (`assets/pixellab/style-test/ref/brass-bell.png`) as the one style image, so 32 px and 64 slots.
- Mascots, object `a0550265-2ec2-46df-a2b9-2ea4105bf038`. The shared description is the gear recipe turned to emblems: "Pixel art team mascot emblem for a bowling league, head and shoulders only, facing three-quarter to the left, fierce and proud like a varsity sports team logo, not cute, centred, transparent background." then the gear recipe's size, pixel, light, outline and palette lines word for word ("plus the animal's own colours"), and "No text, no letters, no frame, no badge." The felt edge is added here, not by PixelLab, as the brief says.
- Punch card redo, object `fea64109-cc61-4c35-aa09-dee03c07e1de`: the gear description word for word, four takes in slots 0-3 (corner hole, red stripe, big hole, ticket), each with one hole.

## Size in the game
The game shows a crest at 36 px (18 px art at 2x). A new crest is 34 px, so the page's shop view shows it at 1x, 34 px. To show it at 2x the crest spots would need to grow to 68 px.

## Cost
20 subscription generations (10 each). Balance 1,960 before, 1,940 after (Tier 1, 2,000 a cycle, resets 13 January 2027). The token lives only in the MCP connection.
