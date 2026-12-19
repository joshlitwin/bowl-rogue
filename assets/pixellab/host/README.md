# PixelLab: the first-run host (19 December 2026)

The pinsetter mechanic who keeps notes on the pins (Josh's picks, `labs/host-picks/` round 2), as a 64x64 bust for the first-run guide. Nothing here is in the game: Josh picks on `labs/host-art/`. The brief is `PROMPT.md`.

## Calls
Balance 778 generations before, 768 after (Tier 1, resets 13 January 2027).

| Tool | Object id | Takes | Generations | Balance after |
|---|---|---|---|---|
| `create_1_direction_object` | `15319c0c-15ef-4d30-8a86-b51295b81e9a` | 16 | 10 | 768 |

Style image: the brass bell (`../style-test/ref/brass-bell.png`) centred on a 64 px transparent canvas, view `sidescroller`. One shared description (a bust of a grown woman in her forties, realistic adult proportions, small plain eyes, a knowing sideways look, open ruled notebook, pencil; the bell's outline, light and palette plus faded blue; not cute, not chibi, not anime) and sixteen `item_descriptions`, four tries at each of four looks:

| Frames | Look | On the page |
|---|---|---|
| 00-03 | Red work cap, blue coveralls, ear defenders | 00 |
| 04-07 | Red bandana, work shirt with rolled sleeves | 06 |
| 08-11 | Work cap, pencil raised or writing | 09 |
| 12-15 | Flat cap, work shirt, notebook up or close | 15 |

The other twelve are on the page as small pictures he can ask for. The sheet is still in review on the PixelLab account; every frame is saved here.

## Files
- `raw/host-00.png`..`host-15.png`: the frames as PixelLab returned them, 29 to 31 colours.
- `reduced/`: 24 colours at most, and the near-black outline PixelLab drew made #2a160e (`tools/host-art/prep.py`). That is more colours than the gear's 8; at 16 the grey hair turned green. `counts.json` has the counts.

## Notes
- The guide had no portrait slot when this was drawn, so the size is the brief's fallback (64 px). The page stands her on the guide box's left end at 2x (128 CSS px).
- Frame 00 has no hand on the notebook. The tape measure came out only on 05 and 14.
