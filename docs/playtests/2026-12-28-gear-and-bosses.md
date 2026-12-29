# The new gear and the bosses, tested (28 December 2026)

A planning bot (`tools/gear-you-use/balance.js`), not people. It throws better than most players, plays four fixed racks, and uses each piece on a set frame. Gains are a share of the game's target.

After it (Josh, 28 December, 23:04): Rerack went to $4, Coin heater to $7, and Cold lane stayed. The prices below are the ones tested.

## Gear
96 games a line, levels 2, 4 and 6. Without gear the bot reaches the target in 31% of games.

| Piece | Price | Best frame tried | Gain | Reaches the target |
|---|---|---|---|---|
| Coin heater | $5, then $3, $6, $9 a use | 3 | +37% (±4) | 54% |
| Trade places | $7 | 7 | +13% (±2) | 36% |
| Rerack | $6 | 7 | +6% (±3) | 35% |
| Brake (in the game now) | $6 | 4 | +24% (±4) | 45% |
| Headliner (in the game now) | $9 | every frame | +66% (±5) | 68% |

- With a clumsier throw (72 games a line): Coin heater +14%, Trade places +11%, Brake +6%, Rerack 0%.
- Coin heater never made a game worse at frame 10 and is strongest early in a run. Its rising price is what holds it back.
- Rerack helped 54 games and hurt 39. Using it twice a game was not tested: that setting never fired.
- Rain check can't be scored in one game. The boss table shows what it is for: each rack has bosses it beats most of the time and one or two it never beats.
- Headliner is far ahead of every other piece.

## Bosses
Games 9 and 15. Share won, by rack. Head to head is left out: it has no fixed target, so the test can't tell who won.

| Boss | Games | Won | Growth rack | Neighbours rack | Red line rack |
|---|---|---|---|---|---|
| Single count | 96 | 12% | 42% | 8% | 0% |
| Rival ball | 96 | 15% | 17% | 38% | 4% |
| Low ceiling | 96 | 21% | 0% | 67% | 17% |
| **Cold lane** | 96 | 23% | **0%** | **75%** | 17% |
| Flat rate | 96 | 29% | 33% | 67% | 17% |

Real runs (league Sheet and pasted logs, 73 boss games): Cold lane was lost 2 of 8. Pickpocket was lost 3 of 5, Early close 2 of 2.
