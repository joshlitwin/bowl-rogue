# The eight new pins in PixelLab (24 December 2026)

Drawn from [`PROMPT.md`](PROMPT.md). One sheet, every frame kept: `raw/` as downloaded, `reduced/` at 16 colours (`tools/archive/pixellab-reduce.py`), `sprites/r2/` the shop (`-shop`) and 9x18 lane (`-l9`) sprites.

| Tool | Object id | Slots | Generations | Balance |
|---|---|---|---|---|
| `create_1_direction_object`, 48 px canvas, `view: sidescroller`, `ref/bell-48.png` as the style image | `c78e17b3-e83d-4bb9-89fa-99dfd2eaab9b` | 0-1 Red (`red-a`, `red-b`); 2-3 Prospect; 4-5 Lock-in; 6-7 String; 8-9 Push; 10 `regular-jukebox`; 11 `regular-stein`; 12 `house-checkers`; 13 `house-register`; 14 `caddie-compass`; 15 `caddie-tea` | 10 | 360 before, 350 after |

The sheet is still in review on PixelLab: no frame was promoted or dismissed.

`python3 tools/new-pins/takes.py [SHEET.png]` makes the sprites. Josh's picks (24 December) are in `docs/decisions/look-and-art.md`: Prospect ships as `prospect-b`; `tools/new-pins/refine.py` drew the next round in code. By hand, all in that file:
- **Lane sprites**: every one touched up (`LANE`), because the reduction alone turned the safes, slate, jukebox and compass to mud.
- **Safe, big dial** (`lockin-b`): both safes came back with a small knob off to one side, so this one's dial is drawn in code. `lockin-a` is as PixelLab drew it.
- **Ground shadows** taken off `prospect-a`, `string-a` and `regular-stein`.

Off the brief, left as drawn at shop size: the cash register is a slanted box and the stein has a handle, so neither keeps the pin silhouette there (on the lane they do). The checkers came out as uneven patches.
