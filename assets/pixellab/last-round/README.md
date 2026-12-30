# The last PixelLab round (29 December 2026)

From [`PROMPT.md`](PROMPT.md), in Josh's Chrome on pixellab.ai. Balance 190 before, 160 after all three sheets, by the form's own totals.

| Sheet | Id in the frames' addresses | Style image | Generations |
|---|---|---|---|
| Pins, 48 px, 16 frames | `5baffa46-9acf-43ac-bd11-509a24e8a453` | `../new-pins/ref/bell-48.png` | 10 |
| Gear, 32 px, 64 frames | `6822b36d-14c2-4d1b-88c4-f871248c45f8` | `../gear-set/reduced/brake.png` | 10 |
| Round 2 pins, 48 px, 16 frames | `7be2f203-880b-4849-9701-42524f7fe1cf` | `../new-pins/ref/bell-48.png` | 10 |

The gear sheet asked for four ideas a piece, four slots each, not the one idea a piece in `PROMPT.md`. Both sheets are still in review there. Kept from the gear: slots 0, 6, 8, 12 (trade), 16, 20, 24, 30 (rerack), 32, 36, 40, 44 (heater), 49, 52, 56, 60 (rain).

- `raw/`: exact, read with `tools/backlog-pins/readshot.py` (`STEP=7`) from the zoom tool's PNG, which has no JPEG noise. `reduced/`: 16 colours. `today/`: the game's art that day.
- `sprites/r2/`: shop and 9x18 lane sprites, the lane ones redrawn by hand (`LANE` in `tools/last-round/looks.py`).
- Past the pin's outline at shop size: the coin purse, the streetcar, the open window's shutters, both plates, the cherries' leaf and the open door.
- Round 2: the ice pop lost the pin's shape and the cash register went plain brown on the lane, so neither is on the page. By hand: the glow between both pairs of curtains and a richer purple (`red()`), and the lane crowns, which take the head's outline too (`CROWN`).
