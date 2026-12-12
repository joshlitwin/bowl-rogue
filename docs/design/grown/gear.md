# Grown pins: the gear cabinet and the gear and ball refresh (11 December, evening)

Josh, 11 December, 19:06 (from a shop screenshot): could the gear sit in a cabinet, maybe behind glass that opens on touch, instead of on the shelf with the balls? And the gear and balls need a refresh: "they are kinda weak now".

## The cabinet
- The gear offer stands in its own glass-fronted cabinet at the right end of the counter front: dark wood, a crown on top, little feet, lit from inside, the price on the crown and the name under it. The ball rail holds only the two balls.
- Touch the gear and the glass door swings open on its left hinge (four steps, 140 ms). Drag it out as before; it shuts about a third of a second after you let go, if the gear is still inside. A bought piece leaves the case empty and dim.
- A first-time player's counter has no cabinet, as before (no gear until it opens).
- Shots: `node tools/grown-lab-shots.js shop drag-gear gear-press cab-headline cab-night cab-jar cab-punch`. Mouse events, not real touch.

## What the bots said about the old gear
Single games at game 8 (level 3, target 240), the planning bot of `tools/grown-bot.js`, 6 or 8 seeds, each piece owned alone (`GEAR=k` or `BALL=k`, new on the bot tonight). Wins, then median balls per won game. The orchard plan wins in 4 whatever it owns, so it says nothing here. Overtime's two extra frames never show: the bot stops at 10 balls.

| owned | plain rack | orchard | Kingpin bank | big pin |
|---|---|---|---|---|
| nothing | 0/8 | 8/8, 4 | 8/8, 9 | 8/8, 4 |
| **Headliner (new)** | **5/6, 9** | 6/6, 4 | 6/6, 7 | 6/6, 4 |
| **Night shift (new)** | 3/6, 10 | 6/6, 4 | 6/6, 10 | 6/6, 4 |
| Last stand | **7/8, 9** | 8/8, 4 | 8/8, 7 | 8/8, 4 |
| Hothouse | 2/6, 10 | 6/6, 4 | 6/6, 7 | 6/6, 4 |
| Rebound | 3/6, 10 | 6/6, 5 | 6/6, 9 | 6/6, 4 |
| Rush | 1/6, 9 | 6/6, 4 | 6/6, 10 | 5/6, 7 |
| Deep net | 0/6 | 6/6, 4 | 5/6, 10 | 6/6, 4 |
| Short strike | 0/6 | 6/6, 4 | 6/6, 7 | 6/6, 4 |
| Light pins | 0/6 | 6/6, 4 | 5/6, 8 | 6/6, 4 |
| Overtime | 0/8 | 8/8, 4 | 7/8, 9 | 8/8, 4 |
| Big ball | 0/6 | 6/6, 4 | 6/6, 10 | 6/6, 6 |
| Small ball | 0/6 | 6/6, 4 | 6/6, 8 | 6/6, 4 |
| **Seed ball (new)** | **4/6, 9** | 6/6, 4 | 6/6, 8 | 6/6, 4 |
| Heavy ball (tried, not kept) | 0/6 | 6/6, 4 | 6/6, 7 | 6/6, 4 |

Only Last stand moved the plain rack; most gear did next to nothing, which is the "weak" Josh felt. High ceiling (a plain limit of 64) was tried first and changed nothing at level 3 or at game 11: a plain pin is 16 at the line, so only held pins ever reach 32.

## What changed
New gear:
- **Headliner** $9: the best pin each ball knocks down counts twice. The harvest payoff the gear never had; the strongest new piece in the bots.
- **Night shift** $8: from frame 6 on, every pin gets Growth +1 (2 → 3). A late-game ramp that asks you to hold and harvest late.
- **Tip jar** $6: after each game you win, +$1 for every $5 you have, up to $4. Shown as its own row on the win card.
- **Punch card** $5: your first reroll in each shop is free (then $2, $3 …). The Reroll button reads "Free".

New ball:
- **Seed ball** $7: pins it hits come back worth 2. A husk-brown ball flecked with green.

Cut (still load in a save, never offered): **Home rack**, **Seed** (gear) and **Short strike**, the strike gear that the growth game left behind (Rebound stays as the strike's gear). Heavy ball was built and dropped the same evening.

Prices: Brake $6 (was 7), Deep net $7 (9), Rush $10 (12), Light pins $6 (7).

Kept as they were: Last stand, Hothouse, Rebound, Overtime, Wedges, Heavy pins, Big ball, Small ball.

The new pieces go last on the progress track. `node tools/grown-lab-test.js` checks Headliner, Night shift, Punch card and the cuts.

## For Josh to judge in play
- Whether the four new gear and the Seed ball feel like real choices, and whether Headliner is too strong (it is the clearest single upgrade in the table).
- Whether to cut more of the quiet ones (Deep net, Light pins, Overtime) so the strong pieces turn up more often.
- The new pieces' art (a gold star, a blue moon, a jar of coins, a punch card) is first pass.

## Tests
- `node tools/grown-lab-test.js`: all passing, with the new checks.
- `node tools/grown-guide-test.js` fails at 360x600 both before and after the cabinet (4 failures on the pre-cabinet commit, 1 after; different steps each run), so it is flaky there, not broken by this change. At 390x700 it passes.

## 21:03: no balls, one gear a level
Josh: "Maybe we get rid of other balls, and then shops have one piece of gear for every three game set and once you buy it, it's sold out until the next three game set."
- **No balls in the shop.** You throw the house ball all run. `?balls=1` brings the ball rail back. A save holding a bought ball gets its price back on load; a Seed ball becomes the Seed bag.
- **The Seed ball's rule is now gear: Seed bag** $7, "Pins the ball hits come back worth 2." It was the one ball that changed games in the bots, so it stays as gear. (A sack of seed with a sprout, in the cabinet.)
- **One piece of gear a level.** It is drawn at the level's first shop and stays in the cabinet through that level's shops; Reroll leaves it alone. Buy it and the cabinet stands empty with "Sold out" under it until the next level (after the boss). An unbought piece is replaced at the next level.
- With no balls, the cabinet stands in the middle of the counter front; a won claw pin's prize platform stays on the left.
- `node tools/grown-lab-test.js` checks no balls, the one-a-level gear (same piece next shop and after a reroll, sold out once bought, new after the boss) and the save refund.
