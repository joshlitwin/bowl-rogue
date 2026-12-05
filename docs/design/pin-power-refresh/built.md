# Pin and power refresh: what was built (4 December, evening)

Josh's picks from `shortlist.md`, built into the game (`labs/advancing-ten-pin/index.html`) and merged to `main` in three pieces, plus one bug fix. Checks: `node tools/refresh-test.js` (42), screenshots `node tools/refresh-shots.js` (both phone sizes, no scrolling or clipping found). Real touch, iOS Safari, motion and sound are not covered.

## What is in the game
| Piece | Rule as shown | Notes |
|---|---|---|
| Bumper pin (key `peg`, was Pegged) | Only the ball knocks it down. Each pin that bounces off it: +1×, up to +2×. | L2 +3×, L3 +4×. A pin counts once a ball. No longer grows faster at levels. |
| Huddle pin | Pins return around it. When it falls: +1× for each pin next to it that fell too, up to +2×. | L2 +3×, L3 +4×; returning pins no longer gain value at levels. Neighbours are measured between the spots pins stood on. |
| Sleeper pin | When it falls: +1× for each ball it stood, up to +3×. Gutter balls don't count. | No longer a strike rule. The count (`wk`) rides with the save. |
| Mirror pin | After each ball, it matches the best pin next to it, if that's more. | Copies no powers. Other Mirrors don't count. |
| Gutter pin | Gutter ball: it falls, and the standing pins next to it score their full value. | It comes back at the back worth 1. |
| Fuse pin | Crossing costs nothing; after a ball that knocked pins down, it also doubles every standing pin. | |
| Shield | Stands through one hit, and scores its value anyway. | |
| Untouched (key `tap`, was Tap) | Left standing while 5 or more pins fall: that ball +1×. | Twice: 4. Three times: 3. Two count a ball. $5. |
| Rent | While it stands, each ball that knocks pins down: +half its value, **at least +4** a copy. | Two Rent pins pay a ball. $4. The floor is not in Josh's pick (see below). |
| Bomb | Pins its blast fells score twice. | |
| Head start | 4, 8, 16. $5. | |
| Quick growth | A pin carrying it grows up to 64. | |
| Pull back (new, $4, log letter u) | When it falls, standing pins next to it go back a row. | Wider with more copies. Two chevrons on the lane. Last on the shop track. |
| Target pin (common $5) | Hit it first with the ball: that ball +1×. | |
| Landslide pin (uncommon $5) | When it falls with 5 or more other pins: that ball +1×. | |
| Fading pin (common $4) | When it falls: that ball +1×. After 6 falls it's a plain pin. | Its card counts the falls left. |
| Savings pin (common $4) | Each ball that knocks pins down while it stands: +$1, up to $2 a game. | Its own $2, apart from Fare's $3. Saved with the game. |
| Trophy pin (uncommon $6) | When it falls: +1× for every 4 strikes this run, up to +5×. | No points on top any more. |
| Open roof (rare gear $10) | Pins and powers that add to a ball's × can take it to ×10, not ×6. | Offered in about a third of the shops that could offer it. Last on the track. |

Each new pin has its own material (archery target, granite scree, chalk, piggy-bank ceramic). All multipliers still add (no ×× layer, Josh 19:13).

**Bug fixed (Josh, 19:47):** a Runaway pin crossing the line paid after the game checked the target, so 262 of 250 still gave another ball. The game now ends on that ball.

## Bot values (`node tools/power-value-bot.js 48 30`: game 1, no boss, the power on the 5 pin, against a plain rack)
Noise between runs is about ±10; within a run each line's ± is the paired spread.

| Power | One copy | Target +30 to +50 |
|---|---|---|
| Untouched | +50 to +53 | in |
| Quick growth | +39 | in |
| Head start | +57 | a little over |
| Bomb | +68 | over |
| Rent (with the +4 floor) | +24 (other runs +30, +37) | about the bottom; half value alone was about +6 |
| Pull back | +22 | under |
| Shield | −15 | under |
| Spark, Lantern | +70, +74 | (as before) |
| Slow (not changed) | +19 | under |

Partners: Shield with a Lantern on the same pin +75 (Lantern alone +74, so the Shield adds little); Rent on an Anchor +50; Quick growth on an Anchor +69; Bomb with a Lantern +200.

Shield variants tried in the bot (TUNE switches left in the code, off): scoring twice its value, crossing the line free, a save counting toward a strike. Each alone moved it 5 to 10; all three together about +11 to +18. None reached +30.

Pins in the same bot (one game, so run-long pins show little): Huddle +176, Landslide +98, Bumper +79, Sleeper +77, Fading +72, Target +28, Mirror +19, Savings +7 (money is not counted), Gutter +6.

## Open for Josh
- **Huddle is far too strong** at +176 (a common $4 pin): it gathers pins round itself and then pays for them falling together. The shortlist's simpler version ("falls with 3 pins next to it: +1×") would roughly halve it.
- Shield, Pull back, Bomb and Head start are outside the band; numbers to try are above.

## Balance fixes (4 December, late; Josh: "make any balance fixes")
Bot runs of 48 to 96 games, one copy on the 5 pin against a plain rack. Switches are in `TUNE`.

| Piece | Before | Now | Bot before → now |
|---|---|---|---|
| Huddle | +1× per neighbour that fell with it, up to +2× | Falls with 3 pins next to it: that ball +1× (L2 +2×, L3 +3×) | +176 → +68 |
| Bomb | blasted pins score twice | blasted pins score half again | +68 → +35 |
| Pull back | back a row | back two rows | +22 → +28 |
| Shield | a save scores the pin's value | a save: that ball +1×, and it scores three times its value | −15 → +34 |
| Rent | at least +4 a copy | at least +5 a copy | +24 → +28 |

Head start stays at 4/8/16: +56, a little over, and the numbers are Josh's. Untouched +48, Quick growth +46.

Pins with no target that the bot puts low (it doesn't aim for gutters and counts no money): Gutter +6, Savings +7, Mirror +19, Target +28. Not changed.
