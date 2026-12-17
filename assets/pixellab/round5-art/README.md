# Round 5 art: Gutter guard and the eight new pins (17 December 2026)

The brief is `PROMPT.md`. Josh's picks (17 December, 14:01) are in the game: p-00, p-02, p-04, p-09, p-10, p-12, p-14, Gutter guard g-00 and the sign g-10
(`tools/pin-facelift/r5-ship.py` writes those two into `labs/grown-pins/index.html`). Arrow: No to both, so it keeps its stand-in. Picks page `labs/round5-art/` (built by `tools/pin-facelift/build-r5.js`,
screenshots `tools/pin-facelift/shots-r5.js`).

## Calls
Balance 818 generations before, 798 after (Tier 1, resets 13 January 2027). The token lives only in the MCP connection.

| Tool | Object id | Recipe | Slots | Generations |
|---|---|---|---|---|
| `create_1_direction_object` | `21cb5bc2-25ce-413f-b6c5-2b965839c8ba` | gear set's Object sheet: brass bell style image, 32 px, `prompts.json`'s shared description word for word | 0-1 padded red bumper rail along a piece of lane; 2-3 curved rubber gutter bumper with a ball resting on it; 4-5 cream padded bumper laid over a gutter; 6-7 red and cream striped bumper pad; 8-9 yellow wet floor sign with a slipping figure (9 came out with lettering); 10 plain wet floor sign with a red stripe. 11-63 filler, not kept | 10 |
| `create_1_direction_object` | `dcf0d90c-84dd-43c0-b37c-1ac6e1e9f972` | pin facelift round 2: padded bell style image, 48 px, `view: sidescroller`, the pin description of sheets e and f (one bold colour, one big mark, never a bottle, no cork) | two ideas per pin, each made of its thing: 0-1 Holdover (ice blue snowflake; navy with a gold hourglass), 2-3 Spare change (lime with a gold coin; cream with a lime band and coin), 4-5 Wreath (holly green with a red bow; white marble with a laurel wreath), 6-7 Arrow (black with a yellow arrow; cobalt with a white arrow), 8-9 Split (hot pink with a white bolt; lavender with a dark crack), 10-11 Collection plate (crimson velvet; teal velvet; a brass plate), 12-13 Duckpin (sky blue; coral; three little pins), 14-15 Turkey (brown with a tail fan, which pokes out past the pin; red-orange with three X strike marks) | 10 |

## Files
- `raw/`: frames as PixelLab returned them: `p-00`..`p-15` (pins), `g-00`..`g-10` (gear and signs).
- `reduced/`: pins at 16 colours, gear at 8 (`tools/pixellab-reduce.py`); `counts.json` has each frame's count before and after.
- Kept for the picks page: all sixteen pins; Gutter guard g-00, g-03, g-04, g-07 (the four ideas; their twins g-01, g-02, g-05, g-06 are near copies); signs g-08 and g-10.
- `gear.json`, `near.json`: written by `tools/pin-facelift/r5-gear.py` (Gutter guard in the game's gear format; the signs at lane size, 16 tall; each pin
  take's two nearest existing pins by colour, shown beside it). The pin sprites come from `tools/pin-facelift/round2.py` (`R5`, alternatives `<type>~p-NN`).

## Shipping his picks
Pins: add `<type>: 'p-NN'` to `PICKED` in `round2.py` (its source is `round5-art/p-NN` through `R5`; `PICK[t]` must point at `round5-art/p-NN`), take the type
out of `newpins.py`'s `PINS` and `extra.json`, then `round2.py`, `ship-data.py`, `ship.js`. Gutter guard: `gear.json`'s `guard.<g-NN>` into `ART.gear.guard`
in `labs/grown-pins/index.html`. The sign: the lane-size take into `signSpr()`. Then the tests in `PROMPT.md`.
