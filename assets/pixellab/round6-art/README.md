# Round 6 art: Arrow again, the Mop bucket on the lane, Duckpin's little pins (17 December 2026)

After round 5 (Arrow: No to both takes), Josh asked what else still needed PixelLab: Arrow, Duckpin's little pins (7x11, drawn in code) and the
Mop bucket on the lane (13x21, drawn in code by the style artist). "Let's do all of those." Nothing here is in the game yet: Josh picks on
`labs/round6-art/` (built by `tools/pin-facelift/build-r6.js`, screenshots `tools/pin-facelift/shots-r6.js`).

## Calls
Balance 798 generations before, 778 after (Tier 1, resets 13 January 2027). The token lives only in the MCP connection.

| Tool | Object id | Recipe | Slots | Generations |
|---|---|---|---|---|
| `create_1_direction_object` | `2577cbb8-3619-4f9d-af37-cf20502494a2` | pin facelift round 2 (padded bell, 48 px, sidescroller, sheets e/f's pin description), the same as round 5 | Arrow, eight ideas twice each, away from the up arrows Josh turned down: birch with an archery arrow (0-1), slate with a red arrow (2-3), cream with a red column of arrowheads (4-5), mustard with green fletching (6-7), forest green with a gold arrowhead (8-9), burnt orange with a cream arrow (10-11), copper with an etched arrow (12-13), pale pink with a crimson arrow (14-15) | 10 |
| `create_1_direction_object` | `ecd9df7f-0292-4a1d-9e48-f41571c017af` | gear set's Object sheet (brass bell, 32 px, `gear-set/prompts.json`'s description word for word) | 0-1 yellow wringer mop bucket on casters (as the boss intro's bucket, no face); 2-3 grey steel bucket with a mop (as today's); 4-5 yellow bucket with the mop head over the rim; 6-7 a short sky blue little pin; 8 a short cream little pin with a red band. 9-63 filler, not kept | 10 |

## Files
- `raw/`: `q-00`..`q-15` (Arrow), `h-00`..`h-08` (buckets, little pins). `reduced/`: Arrow at 16 colours, the rest at 8 (`tools/pixellab-reduce.py`).
- On the picks page: Arrow q-00, q-03, q-04, q-06, q-08, q-14 (one of each idea that came out cleanly; 10-13 read as Kickback and Messenger); buckets h-00, h-03
  (with water), h-04; little pins h-06, h-08 and one shrunk from the Duckpin pick (round 5 p-12).
- `data.json` (`tools/pin-facelift/r6-data.py`): buckets at 21 tall and little pins squashed to 7x11 (today's sizes), each averaged down and put back into its
  own colours; each Arrow take's two nearest pins by colour. Arrow's sprites come from `round2.py` (`R6`, alternatives `arrow~q-NN`).
- Lane-size buckets and little pins are a shrink, not hand-drawn: they show only on their Choose pages, not in a Mop bucket game or after a Duckpin falls.

## Shipped (17 December, 16:07 log)
Arrow q-08 (forest green, gold arrowhead; `round2.py` `PICKED`, so `newpins.py` draws nothing now and `extra.json` is empty), the Mop bucket h-00 (yellow,
wringer; 16x21, its shadow follows the width) and the little pins h-06 (sky blue, 7x11), by `tools/pin-facelift/r6-ship.py`. Not marked: the rest.
`round2.py` drops the other Arrow alternatives, so don't rebuild `labs/round6-art/`; it stays as built.
