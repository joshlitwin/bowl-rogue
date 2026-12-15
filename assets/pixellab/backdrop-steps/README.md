# Backdrops over a level's three games (14 December 2026)

Josh, 20:26: the 16 picked PixelLab backdrops go into the game with this ship, and (asked how games 2 and 3 should be made) "PixelLab edits".
Each level's backdrop today tells a small story over its three games; the picked picture is game 1. Game 2 and game 3 are to be PixelLab
edits of that picture (same framing, same style, same palette family; only what the story changes), so a level stays one place that changes.

`picks.json`: for each look id, `region` (`glass`: 180x40, rows 3-39 fill the window, rows 11-47 of the wall; `wall`: 180x52, the whole wall
above the pit mouth), `g1` (the picked picture) and `g2`/`g3` (null until drawn). The game uses g1 for any game whose picture is missing.
Put the edits at `assets/pixellab/backdrop-steps/<id>-g2.png` and `-g3.png`, the same size as g1, reduced to 16 colours
(`python3 tools/pixellab-reduce.py`), fill in `picks.json`, then `node tools/ship/build.js` puts them in the game.

## What changes, level by level (from today's drawn backdrops)
| id | level | game 2 | game 3 |
|---|---|---|---|
| lounge | The Rec Room | the lamps on the left are out | the lamps on the right are out too; MATCH PLAY is lit |
| sunset | Sunset Windows | the sun lower behind the city, more windows lit, the sky deeper | the sun almost gone, night sky, most windows lit, a few stars |
| league | League Night | the outer lanes of the far hall are dark | only two lanes lit |
| lot | After Close | the cars are leaving, some lamps out | the lot empty, the lamps out, the roadside sign has lost its L |
| rain | Neon Rain | heavier rain, fewer windows lit, the signs still on | rain in sheets, very few windows lit, the signs still on |
| machine | The Machine Room | pins backing up at the top of the belt and on the floor | everything stopped in the dark, more pins where they fell |
| crt | The Computer | the ball on the plain is nearer | the ball very near and the picture tearing |
| tank | The Deep Tank | the fish have left, weed only | something huge looks back through the glass (an eye) |
| field | The Pin Field | the pins out in the fog have advanced, nearer | the pins much nearer, almost at the glass |
| town | Arrival | the underside of something huge through the cloud | it is the whole sky |
| eclipse | The Eclipse | the sun half covered, darker, more stars | total: a black disc with a ring of light, night |
| orbit | The View From Orbit | the world behind, smaller | the world a dot, and a different one in view |
| beacon | The Weather Beacon | storm coming off the lake, the beacon red | the cloud opens in a ring round the tower, the beacon a colour it was never built for |
| palm | The Palm House | its panes burst, leaves flat against our glass | our window all leaves, one huge bloom pressed to it |
| sinkhole | The Sinkhole | the road fallen in, a lamp leaning over the edge, shopfronts lit from below | the hole the width of the street, light straight up into the cloud, the lamp gone |
| lake | The Lake Goes Out | the water dropped, boats on shining mud, the breakwater standing out | the lakebed to the horizon under the moon, the last water pouring into a round black hole far out |

## Drawn (14 December)
All 32 made with `edit_image_pro_flash` (text edit, the picture's own size, 6 generations each), every description starting "Keep the picture exactly as it is: same framing… Change only this:" then the table's change. Game 2 is an edit of game 1 (the picked picture as in `picks.json`); game 3 is an edit of game 2 after its reduction to 16 colours, so the changes build up. All reduced with `python3 tools/pixellab-reduce.py raw . 16` (`counts.json`). `steps.png` shows all three games of every level side by side.
- Five first tries were too faint and were redone with stronger words and seed 7: Arrival g2 (no ship), The Rec Room g2 (lamps barely changed), The Weather Beacon g2 (beacon not red), The Palm House g2 (no leaves on the glass), The Lake Goes Out g3 (no hole). The first tries are in `alt/` (`*-first.png`).
- Two lines in the table name text the pictures don't have (the pictures are drawn without letters): The Rec Room g3's MATCH PLAY is a red neon sign with no letters above the menu board; After Close g3's sign "lost its L" is the pink neon half dark.
- `raw/` holds the edits as PixelLab returned them; `jobs.txt` every job id (`-g2b`/`-g3b` are the redos used).
- 37 edits, 222 generations; balance 1,170 before, 948 after.
