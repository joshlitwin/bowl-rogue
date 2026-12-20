# PixelLab: the first-run host (19 December 2026)

The pinsetter mechanic who keeps notes on the pins (Josh's picks, `labs/host-picks/` round 2), as a 64x64 bust for the first-run guide. Picked on `labs/host-art/`: frame 10, mustard cap, writing a note. She is in the first-run guide, not in Grown pins. The brief is `PROMPT.md`.

## Calls
Balance 778 generations before, 768 after the portraits and 758 after the poses (Tier 1, resets 13 January 2027).

| Tool | Object id | Takes | Generations | Balance after |
|---|---|---|---|---|
| `create_1_direction_object` | `15319c0c-15ef-4d30-8a86-b51295b81e9a` | 16 | 10 | 768 |
| `create_1_direction_object` | `78acb6a5-3afd-49a2-8c55-d8515d4a29d4` (poses) | 16 | 10 | 758 |
| `create_1_direction_object` | `ead8384c-9371-4352-91a1-6d7ec941c6a6` (script) | 16 | 10 | 748 |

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
- Until 20 December the guide's slot was `FR_HOST`: the whole sprite at 96 px on the goal screen, a head square at 40 px in the tip boxes and the gutter card. Now `FR_PIC` and `FR_FACE` hold a picture a line, and the boxes show the whole sprite at 64 px without its empty edges. Head squares, 40 sprite pixels a side so they draw at exactly 1x: 00 `[9,6,40]`, 06 `[10,4,40]`, 09 `[17,7,40]`, 15 `[9,8,40]` (`tools/host-art/heads.json`).
- 64 px at 96 CSS px is 1.5x, so the goal screen is exact on 2x screens and slightly uneven on 1x and 3x ones.
- The picks page shows real screenshots of the guide with each portrait in that slot (`tools/host-art/shots.js`).
- Frame 00 has no hand on the notebook. The tape measure came out only on 05 and 14.

## Poses
`poses/raw/` and `poses/reduced/`, `pose-00`..`pose-15`: the picked portrait (reduced) as the only style image, one shared "the exact same woman as the reference" description and one prop or mood an item. Names and the guide line each could go with are in `tools/host-art/poses.json`. Picks page: `labs/host-poses/`; none is in the guide. Every pose but 14 (cap off) keeps her head in the same place, so the guide's head square works for all of them.

Pose 14 came back with a bare shoulder where the shirt should be. `tools/host-art/prep.py` paints the sleeve and collar in the shirt's own greens; `raw/` keeps the frame as it came.

## Script
`script/raw/` and `script/reduced/`, `line-00`..`line-15` (20 December): faces for the final first-run lines, drawn the same way as the poses (the picked portrait as the only style image) with "a kind, warm, welcoming" woman in the shared description. Josh: "avoid grimaces and snarls etc unless it's absolutely appropriate... She's a kind person, not a grouch". Moments, lines and names are in `tools/host-art/lines.json`. Picks page: `labs/host-lines/`. The picked ones are in the guide (20 December): `FR_PIC` says which picture goes with which line, and `tools/host-art/install.py` embeds them.

00, 02 and 08 came back with gritted teeth or a glum mouth; `prep.py` gives them a smile from frames 09 and 14.
It also cleans a stray sliver off 13 and a white edge off 07.
