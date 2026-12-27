# Eight backlog pieces: the rules round, 27 December 2026

**Settled 27 December, 09:13:** "All but baker". The other seven keep the rules below. Next is their look: `labs/backlog-pin-designs/`, round 1 drawn by `tools/backlog-pins/designs.py`, round 2 in PixelLab (`assets/pixellab/backlog-pins/`).

**In the game since 27 December, evening:** all but Leadoff and Early bird, which wait for a second look at their animations.

Josh said yes to these on 26 December, 18:09, each needing a design round. This round settles the rules, in a lab he can play: `labs/backlog-pins/`. The looks are stand-ins; the design and animation rounds come after his picks. The game is unchanged.

Levels 1, 2 and 3 are written 1 / 2 / 3. **Changed** marks a rule that differs from the card he said yes to.

| Piece | Rule in the lab | Changed |
|---|---|---|
| Picket fence, uncommon $7 | While two or more other pins stand in its row, every pin in that row grows one extra time each frame. Level 2 needs one other pin; level 3 also grows the row behind. | $7, was $6 |
| Baker, uncommon $6 | When it falls, it scores its value again for each different kind of special pin that fell with it, up to 64 / 96 / 128 extra. | |
| Captain, uncommon $6 | While it stands, plain pins grow ×3 / ×4 / ×5 a frame. | |
| Leadoff, uncommon $6 | While it stands, the first pin the ball touches scores three times, up to 12 / 18 / 24 extra. | Limit was about 20 at level 1 |
| Early bird, uncommon $6 | Each game won with 3 or more frames left makes it start and come back worth 2 / 3 / 4 more, up to 16. | Limit was 8 |
| Banner, rare $8 | It starts and comes back worth 3 / 4 / 5 more for each boss beaten this run, up to 16. Bosses beaten before you bought it count. | Was 2 more, up to 8 |
| Last call, rare $8 | If your last ball leaves you short, every standing pin scores three times its value. Then it turns plain (level 3 drops to 2, 2 to 1). Works whether it is up or down. | Scored their value once |
| Overkill, gear $6 | Every 10 points past the target pays $1, up to $3. | Was every 25 |

## Why the changes
- **Early bird and Banner past 8.** Return worth has stopped at 8 since 10 December. Under that limit Banner scored the same as Head start in games 5 and 17 and a little more in game 11 (+94 against +81), and costs $3 more. This breaks the 8 rule for these two pins only, so it is his call.
- **Last call.** Scoring the board once won 2 to 4 more games in 60. Three times, up or down, won 15 to 23 more. In the logs, 2 of 8 finished losses would have been saved by the first version and 3 of 8 by this one, going by the board before the last ball.
- **Overkill.** Over 90 ordinary wins in Josh's and Adam's logs, $1 for every 25 pays $0.88 a game and $1 for every 10 pays $1.74. The bot stops just past the target, so it can't judge this one.
- **Leadoff.** At 28 extra it led every other pin late in the run.

## Points one pin adds in the bot
Ten-frame games, 32 seeds. The pin is level 1 in game 5, level 2 in game 11, level 3 in game 17. ± is about 6 to 18.

| Pin | Game 5 (230) | Game 11 (337) | Game 17 (432) |
|---|---|---|---|
| Picket fence | +106 | +119 | +132 |
| Leadoff | +93 | +108 | +146 |
| Captain | +61 | +96 | +91 |
| Banner | +41 | +98 | +107 |
| Early bird, after 1, 4 and 8 quick wins | +27 | +98 | +107 |
| Baker | +29 | +70 | +63 |
| *Beacon* | +89 | +114 | +131 |
| *Spare change* | +85 | +113 | +133 |
| *Arrow* | +16 | +110 | +143 |
| *House minimum* | +52 | +71 | +68 |
| *Head start* | +41 | +81 | +64 |

The bot aims better than a person, never misses on purpose and doesn't plan for Baker or Last call. Leadoff is the one most likely to look stronger here than in his hands. No pairs were tested, nor any of the pieces in the league.

Full tables: `pins.txt` (Leadoff there is at 12, 20 and 28), `last-call.txt`. Not handled yet: Last call does nothing in Head to head or the god fight.

## Files
`tools/backlog-pins/`: `rules.py` (the rules, as edits on the game), `art.py` (stand-in looks), `build.py` (the lab), `test.js`, `page.py` and `bot.js`.
