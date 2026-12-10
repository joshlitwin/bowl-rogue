# Pieces players skip, and what to do with each

Written 10 December 2026 from `josh-piece-stats-2026-12-09.txt` (every run since 26 November) and the rules as they are in `labs/advancing-ten-pin/index.html` today. Nothing in the game was changed.

## How to read the numbers

- **The won column can't tell pieces apart.** Josh wins about 95% of the games he plays with any piece (Lantern 121 of 127, Huddle 54 of 57). No piece that was bought shows a real loss. The signals that work are the **buy rate** (bought ÷ offered) and **bought, then hardly played**.
- **Pins and powers redraw every shop; balls and gear don't.** The two balls stay on the rack for a whole level and the gear stays until the level's boss is beaten, so a ball or a piece of gear is counted once per shop it sat there. Divide their offer counts by about 2 to 3 to get real draws.
- **The lab lean inflated five pieces until 29 November** (`LABLEAN`, now off): the first pin and power slot and one ball slot were always lab pieces. That is why Untouched (103), Reactive (109), Drop (94) and Bumper (58) were offered so often.
- **Four pieces were reworked on 4 December** (Bumper, Sleeper, Gutter pin, Untouched) and Savings was new that day, so their counts cover two versions or a short time.
- **By category:** pins 25% bought, powers 25%, gear 9%, **balls 2.5%** (10 bought of 400 offers).
- **What counts as dead here:** offered 10 or more times and bought at most once. Under 10 offers is too few to judge.

## A finding outside the list: an uncommon pin is offered less often than a rare one

Pin offers draw a tier first (common 60%, uncommon 30%, rare 10%), then a pin from that tier. There are 8 common, 17 uncommon and 3 rare pins, so in one shop slot:

| Tier | Pins | Chance for any one pin |
|---|---|---|
| Common | 8 | 7.5% |
| Uncommon | 17 | 1.8% |
| Rare | 3 | 3.3% |

The data agrees: the uncommons added on 1 December were offered 3 to 13 times each (Echo 3, Sleeper 5, Tall 7, Gutter 7, Mirror 8), the three rares 9 to 12 times. So several "dead" uncommons are really unseen, and a rarity look would be showing a ladder the odds don't follow. Fix before any rarity art: draw by pin weight (common 3, uncommon 1, rare ½) instead of by tier, or move four or five uncommons down to common.

## The new rules change some verdicts

Since 10 December only a game's first miss grows the board, and each level's three games ask ×1, ×1.25 and ×1.5 of a base that climbs faster from level 3 (game 18 of a six-boss run: 1,320, was 840).
- **Worse off:** anything that paid in flat points with a cap (Crowd's +6 is now nothing), and anything built on repeated gutter balls (Gutter pin: a gutter ball its fall rides on still counts as a miss).
- **Better off:** pieces that pay late in a game (Sleeper, Encore, Harvest bell a little), because good builds should now need 6 to 8 balls late rather than 3 to 5. Big ball, since strikes matter more.

## Balls: keep the category, cut it to two

Of five balls, Big (4 bought, 39 games) and Small (5 bought, 31 games) are the only ones bought and kept. The other three are refused outright:

| Ball | Offered | Bought | Why it's skipped |
|---|---|---|---|
| Drop ($7) | 94 | 0 | Pins it hits fall on the spot; it stops at the fourth, so it never strikes. The bots lost with it on every kit held all game (−145 on strike, −69 harvest, −23 even on the hold kit it was made for). |
| Plastic ($6) | 77 | 0 | "Stops on a full hit": nothing on the lane shows where the ball will stop. The bots found no difference from the house ball on any kit, the Anchor kit included. |
| Reactive ($6) | 109 | 1 (2 games) | Its own text says it strikes less on a full rack, and Josh's best runs open with a first-ball strike. Bought once and replaced within two games. |

**Verdict: cut Drop, Plastic and Reactive. Keep Big and Small, and show one ball on the rack, not two.** Two balls of five taking two of the counter's nine slots for a whole level is why balls sit at 2.5%. With one slot the ball still gives a throw-by-throw choice (house ball or the one on the hook) and the counter gets room back.

Not recommended: dropping balls entirely. Big and Small are bought and kept, and a wider ball matters more now that the targets are steeper. If the log shows Josh rarely swaps between the house ball and the hook, the next step is to make Big and Small gear and remove the hook.

## Pins

**Bumper pin** (uncommon, $5). Offered 58, bought 1, 8 games.
Rule: only the ball can knock it down; each pin that bounces off it gives +1 Mult, up to +2.
Why it's skipped: you can't predict the bounces, so you can't plan the Mult. Because other pins can't knock it down, it stays up, advances, and costs its value at the red line. Target pin (+1 Mult, sure) and Landslide do its job more plainly.
**Verdict: cut.**

**Crowd pin** (common, $5). Offered 52, bought 1, 6 games.
Rule: left standing when pins fall: +1 point per other standing pin, up to +6.
Why it's skipped: +6 points before Mult, when one grown pin is worth 32. Under the new targets it is nothing. It also overlaps Rent (points for standing).
**Verdict: rework.** New rule: *Left standing when 1 to 3 pins fall: +1 Mult (+2 at level 2, +3 at level 3).* That gives a common Mult piece to the plan of picking off grown pins one at a time, which Kingpin and Small ball already want, and it is the opposite of Untouched (standing while 5 or more fall).

**Savings pin** (common, $4). Offered 15, bought 0.
Rule: left standing when pins fall: +$1, up to $2 a game per Savings pin.
Why it's skipped: it spends a rack slot, the scarcest thing in a run, on money, while Fare sells money as a power that doesn't take a slot. It has to stand to pay, so it advances and costs its value at the red line.
**Verdict: cut.** If a money pin is wanted later, make it interest instead: *After each game: +$1 for every $10 you hold, up to $2.*

**Gutter pin** (uncommon, $5). Offered 7, bought 0. **Not proven dead: too few offers** (uncommon odds, above).
Rule: on a gutter ball it falls, and standing pins next to it add their value.
The new rule takes away its loop: a gutter ball that only drops a Gutter pin still counts as a miss, so from the second one on the board doesn't grow. It still scores, and Gutter fine waives it.
**Verdict: keep for now.** Re-judge once the tier odds are fixed. If it's still skipped, rework it to the one miss that still grows: *A game's first gutter ball: it falls, and standing pins next to it add their value twice.*

**Sleeper pin** (uncommon, $6). Offered 5, bought 0. **Not proven dead: too few offers.**
Rule: when it falls, +1 Mult for each ball it stood through while pins fell, up to +3.
Longer games (6 to 8 balls late) are what it needs, so the new targets help it.
**Verdict: keep.**

Close but not dead: Ringer (38 offered, 4 bought, but 30 games) and Fading (3 bought, 5 games, which is by design: it turns plain after 6 falls).

## Powers

**Untouched** ($5). Offered 103, bought 6, 21 games.
Rule: left standing when 5 or more pins fall: +1 Mult (4 or more with two copies, 3 or more with three).
Why it looks dead: most of the 103 offers came from the lab lean, when Untouched was the only lab power and took the first slot in every shop. Six buys and 21 games played show it is used. It never pays on a strike, which is Josh's main plan, so it is a second-plan power. In the bots it adds +50, among the best.
**Verdict: keep-but-reprice: $5 to $4.**

**Rent** ($4). Offered 52, bought 4, 7 games, 1 sold back.
Rule: left standing while others fall: half its value in points, at least +5.
Why it's skipped: half a value before Mult is small, and the pin it sits on has to stand, so it advances and costs its value at the red line (the old Rent pin crossed free; the power doesn't). Bought and then sold or dropped: the weakest positive power in the bots (+28).
**Verdict: rework.** New rule: *Left standing while others fall: half its value in points, at least +5, and it crosses the red line free.*

Shield (59 offered, 6 bought, 14 games) is on the edge; it was rebalanced on 4 December. Keep.

## Gear

Gear sells at 9% as a category (one slot, $5 to $14), so a low count matters less here than for pins and powers.

**Harvest bell** ($7). Offered 13, bought 0.
Rule: a strike adds no Mult, except +4 Mult on a game's last two balls.
Why it's skipped: a game ends as soon as the target is reached, so a won game almost never reaches its last two balls. You give up every strike's +1 for a payoff that doesn't come.
**Verdict: rework.** New rule: *A strike on balls 1 to 3 adds no Mult; from ball 4 on, each strike adds +3.* (Grow first, strike later. The new targets make ball 4 and on a real part of a game.)

**Row sweep** ($6). Offered 13, bought 0.
Rule: knock down every pin on the red-line row (2 or more) without a strike: +1 Mult.
Why it's skipped: a precise throw for +1 Mult, and only without a strike. Close strike already pays for red-line pins.
**Verdict: cut.**

**Gap pair** ($7). Offered 10, bought 0.
Rule: knock down just two pins with a gap between them: +1 Mult.
Why it's skipped: the hardest throw in the game for +1 Mult. The reworked Crowd pin covers small hits.
**Verdict: cut.**

**Steady hands, Slow breath, Strong wrist** ($4 each). Offered 9, 5 and 7, bought 1 between them.
They help the throw, which a good player doesn't need, and they change the throw's feel.
**Verdict: cut from the shop.** If an assist is wanted, it belongs in settings or in an easier difficulty, not in the gear slot.

**Catch net** ($5). Offered 7, bought 0. Deep net does the same thing three times a game and replaces it.
**Verdict: cut** (Deep net stays).

**Rebound** ($8) and **Rush** ($12). Offered 16 and 10, never bought, but played 9 games each after being taken free from the prize counter. Josh plays them but won't pay for them.
**Verdict: keep-but-reprice:** Rebound $8 to $6, Rush $12 to $9.

Too few offers to call: Last stand (2), Overtime (1).

## All verdicts

| Piece | Kind | Offered / bought | Verdict |
|---|---|---|---|
| Drop ball | ball | 94 / 0 | Cut |
| Plastic ball | ball | 77 / 0 | Cut |
| Reactive ball | ball | 109 / 1 | Cut |
| Big ball, Small ball | ball | 50 / 4, 70 / 5 | Keep; one ball slot on the rack, not two |
| Bumper pin | pin | 58 / 1 | Cut |
| Crowd pin | pin | 52 / 1 | Rework: standing when 1 to 3 pins fall, +1 Mult |
| Savings pin | pin | 15 / 0 | Cut |
| Gutter pin | pin | 7 / 0 | Keep for now (too few offers) |
| Sleeper pin | pin | 5 / 0 | Keep (too few offers; the new targets help it) |
| Untouched | power | 103 / 6 | Keep-but-reprice, $4 |
| Rent | power | 52 / 4 | Rework: also crosses the red line free |
| Harvest bell | gear | 13 / 0 | Rework: no Mult for strikes on balls 1 to 3, +3 from ball 4 |
| Row sweep | gear | 13 / 0 | Cut |
| Gap pair | gear | 10 / 0 | Cut |
| Steady hands, Slow breath, Strong wrist | gear | 21 / 1 | Cut from the shop |
| Catch net | gear | 7 / 0 | Cut (Deep net stays) |
| Rebound, Rush | gear | 16 / 0, 10 / 0 | Keep-but-reprice, $6 and $9 |
| Tier odds | shop | | Draw by pin weight, so an uncommon isn't rarer than a rare |

Before any of this is built: the cut pieces have to come off `STARTER`/`TRACK` (`npm run progress-test`), and a saved run or rack that holds one has to load (`npm run save-test`; the retired Open roof shows how). The reworks need a bot pass against the new targets.
