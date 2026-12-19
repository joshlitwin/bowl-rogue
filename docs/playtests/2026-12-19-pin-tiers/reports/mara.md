# Mara: pin tier audit, 19 December (Grown pins, six bosses)

Josh (19 December, 08:58–08:59): "Should we reevaluate which pins are rare, uncommon and plain? For example, is Rake really that good? I never take it because it feels like low value and also frankly Rake is one of the ugliest pins and could use a new look."

No edits, no live play, no real touch. Labels: [code], [bot], [log], [reasoned]. Harness and data: /tmp/grownplay/Mara/ (pinbot.js, *.jsonl, notes.md; notes copied beside this report as mara-notes.md).

## Method
- pinbot.js loads the real page under jsdom; tools/grown-planner.js plays each throw, maximising points over 10 balls; every pin on the same seeds.
- Each pin placed at L1 on spot 4, compared with a plain pin there.
- Racks: plain (all plain, game 4, 16 seeds); mid (Lantern, Quick growth, Huddle at L1; 32 seeds for key pins, 16 for the rest; SE of a difference ≈ ±12 at 32, ±20 at 16); late (L2 Lantern, L2 Quick, Huddle+Head start, Tall, Glass, game 10, 16 seeds).
- Difficulty only multiplies targets [code]; the late rack's totals scored against the level-4 small game: House 340, Masters 585.
- Bot-blind: Fare, Holdover, Turkey, Furnace (cash, across games or run); Doubles (no non-rare bonus to repeat); Wreath and Crown (never triggered). Relay and Veteran undervalued (pay across the run). Gutter and Edge unreliable: the planner's outcome() ignores the two-frame gutter cost [code].

## Economy
Prices [code]: commons avg $4.1, uncommons $5.8, rares $8.0; a game pays $5/6/8 plus $1 per frame left. Shop odds [code, 20k shops]: a given common in 17.7% of shops, uncommon 6.1%, rare 3.1%; the prize case always holds one rare, weighted by price^1.6.

| Tier | Avg gain per game | Avg price | Points per $ |
|---|---|---|---|
| Common | +33 | $4.1 | 8.0 |
| Uncommon | +29 | $5.8 | 5.0 |
| Rare | +50 | $8.0 | 6.2 |

Uncommons are the worst buy per dollar. Josh spends to zero [log, run 22: games 2–15 started with $0–4]. Since 11 December, 8 new pins crowd the uncommon tier.

## Rake
What it does [code, advance]: when Rake falls, every standing pin goes back to the back row of its own column, as far back as fits; then Rake is out for the game. L1: pins keep their value, none grows that ball. L2: back at twice their value (up to their limit). L3: three times. The L1 card ("keeps its value") hides the cost: the whole standing board gives up one doubling to buy 2–3 frames of room.

| Rake | plain | mid | late |
|---|---|---|---|
| L1, spot 4 | +30 | +37 (4.6 points/$; 32 seeds) | +75 |
| L1, spot 8 | | +70 | |
| L1, spot 0 | | +39 | |
| L2 | | +111 | +172 |
| L3 | | +124 | +49 (noisy) |

At Masters 585, L1 Rake won 5 of 16 vs 2 of 16 for plain. Pull back ($4 common: pushes neighbours back two rows, keeps growth, every fall) measured +109 plain, +84 mid, +130 late, won 10 of 16 at Masters. Josh [log]: Rake offered in 3 shops, bought 0; in 12 prize cases, taken 0 (passed over most of any piece). Why it feels low [reasoned]: one shot then gone; L1 costs a growth step; it scores nothing itself, so the ball card never credits it; a $4 common does the job better. Josh is right about L1; L2 is a good rare.

## Every pin
Value = points per 10-ball game over plain on the mid rack; p plain rack, l late rack; b/o = Josh's bought/offered.

| Pin | Now | Value | Recommend | Why |
|---|---|---|---|---|
| Spare change | c $4 | +177, p+213, l+216 | up: rare $8 | Best of 55 by ~50%, 44 points/$; Spare change+Shield 510 in Josh's run |
| Open frame | r $7 | +129, l+206 | keep r, $9 | Best rare |
| Encore | u $8 | +107, l+168 | up: rare | Rare-level |
| Collection plate | r $8 | +96 | keep | |
| Share | r $8 | +88 | keep | |
| Pull back | c $4 | +84, p+109, l+130 | up: u $6 | Strong, value invisible (b/o 5/26) |
| Foul line | r $7 | +84, l+375 | keep r, $9 | Josh's top engine (796) |
| Forfeit | r $7 | +83, l+2 | keep | Fades late |
| Survivor | u $6 | +74 | keep, $7 | |
| Echo | u $6 | +65, l+146 | keep, $7 | |
| Kingpin | u $8 | +55 | keep | |
| Bomb | c $5 | +50 | keep | Never bought (0/25): clarity, not value |
| Glass | u $6 | +49 | keep | |
| Prize fund | r $8 | +47 | keep | |
| Mirror | u $7 | +45 | keep | |
| Slow | c $3 | +45 | keep | |
| Twin | c $4 | +43 | keep | |
| Arrow | u $6 | +43 | keep | |
| Charity | c $4 | +39 | keep | |
| Head start | u $5 | +37, p+39 | keep | |
| Fading | c $4 | +37 | keep | |
| Rake | r $8 | +37 (L2 +111) | rework | See above |
| Lucky | u $6 | +35 | $5 | |
| Quick growth | c $4 | +31 | keep | |
| Runner | c $6 | +30 | $5 | Priciest common |
| Tall | u $6 | +30 | keep | b/o 6/7 |
| Pennant | r $9 | +30 | $8 | Taken from 1 of 4 cases |
| Shield | c $4 | +28 | keep | Engine with Spare change |
| Fuse | u $6 | +22 | keep | b/o 10/12 |
| Bench | c $4 | +22 | keep | |
| Parachute | r $8 | +19, l−33 | keep | Pairs with Foul line |
| Relay | r $8 | +18, run-long | keep | Taken from 6 of 10 cases |
| Split | u $5 | +16 | keep | |
| Anchor | u $5 | +14 | keep | |
| Landslide | u $5 | +11 | keep | |
| Veteran | u $5 | +8, run-long | keep | |
| Student | c $4 | +8 | keep | b/o 14/31 |
| Kickback | c $3 | +7 | rework | b/o 0/20 |
| Target | c $5 | +5, p+63 | $4 | |
| Edge | c $4 | +5 (unreliable) | rework | b/o 0/25 |
| Crown | u $7 | ~0, never fired in 64 games | rework | b/o 1/9 |
| Duckpin | u $5 | −1 | down: c $4 | |
| Re-spot | r $9 | −2 | down: u $6 or rework | Taken from 0 of 8 cases |
| Runaway | u $7 | −7, p+14 | $5 | |
| Huddle | c $4 | −10, p+46 | keep | Two Huddles in the mid rack |
| Burner | u $4 | −24, p+1 | rework | Leaves after one use |
| Piggy bank | r $8 | −31, p+27 | down: u $6 or rework | b/o 0/4, 0 of 2 cases |
| Lantern | c $5 | −46*, p+17 | keep | *Lanterns don't stack; Josh's most-bought (20/25, 84 games) |
| Gutter | u $5 | −56 (unreliable) | rework | b/o 0/15 |
| Doubles | r $9 | blind | keep | 264 in Josh's run |
| Wreath | r $8 | blind | keep | b/o 3/3 |
| Fare | c $3 | cash | keep | |
| Holdover | u $5 | blind | keep | |
| Turkey | u $5 | blind | watch | b/o 0/8 |
| Furnace | r $8 | blind | down: u $6 | b/o 0/5, 0 of 4 cases |

## Rule changes for the weakest
1. Rake: shift levels down one. L1 = today's L2 (back at twice their value, making up the skipped doubling); L2 = three times; L3 = three times and rakes twice a game. Card: "…moves to the back row and doubles." Expected L1 like today's L2: +111 mid, +172 late, ~14 points/$ at $8 (with Collection plate, Share, Foul line). New look with it.
2. Crown: fired 0 times in 64 games; threshold 16 to 8, or count any ball knocking 7+ pins as well as a strike.
3. Gutter and Edge: while either stands, a gutter ball costs one frame (a built-in Gutter guard); re-measure after fixing the planner.
4. Piggy bank: crossings it banks cost nothing, as under Parachute.
5. Burner: stays on the rack as a pin after its first fall.

## Top five
1. Spare change to rare $8 (3.8x a plain rack's score; won 13 of 16 at Masters on the late rack vs 2 of 16 plain; ~18% of shops as a common, ~3% as a rare).
2. Rake: shift levels down one.
3. Pull back to uncommon $6; Encore to rare.
4. Re-spot, Piggy bank, Furnace down to uncommon $6.
5. Fix the bot (outcome() ignores the gutter's second frame) and add a full-run shopping bot before pricing Gutter, Edge and run-long pins.

Caveat: one pin on a fixed spot undervalues pins that need a partner (Parachute, Doubles, Tall) or depend on position.
