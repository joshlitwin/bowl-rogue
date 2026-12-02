# New pin types: pitches by family (1 December)

Josh, after his first full-run win on a wall of Anchors and a Kingpin: more pin types could make Anchors show up less, and Balatro is fun because so many jokers combine into crazy, sometimes game-breaking builds. He asked for pitches in the families the game lacks (copy, score twice, rule-benders, run scaling, sacrifice), with rarity tiers, then a bot model, then a lab.

## What the shop sells today
Eight pin types: Runner, Anchor, Glass, Huddle, Crown, Crowd, Pegged pin, Kingpin (Slow, Spark, Shield, Bomb, Rent and Fare moved to powers). Three pin offers a shop from eight types puts an Anchor in about one shop in three. Every type today either changes how a pin moves and grows (Runner, Anchor, Glass, Huddle, Pegged) or pays on one event (Crown, Crowd, Kingpin). None copies another piece, scores anything twice, changes a rule of the board, grows over the run, or asks you to give something up.

## Rarity tiers
| Tier | Shop odds per pin offer | Price | Today's types |
|---|---|---|---|
| Common | 60% | $4–5 | Runner, Huddle, Crowd |
| Uncommon | 30% | $6–7 | Glass, Pegged pin, Anchor, Crown |
| Rare | 10% | $8–9 | Kingpin |

The tier shows on the shop card (a coloured tag) and in the pin readout. Two effects: the new pins don't all arrive at once, and an Anchor drops from about one shop in three to about one in seven (one in thirteen with all fifteen new pins in the pool) without changing what an Anchor does. A rare at the prize counter stays possible. No legendary tier yet; it could come later as a prize-counter-only draw.

## The pitches
Every rule below is the player-facing text. "Next to it" means within one pin spacing, as Bomb and Lantern use it.

### Copy
| Pin | Tier | Rule | What it opens | Risk |
|---|---|---|---|---|
| **Mirror pin** | Uncommon $7 | Has your 1 pin's powers as well as its own. | Stack three powers on the 1 pin, then every Mirror carries them: two Mirrors and a 1 pin with three Quick growth is three fast-growers for one set of powers. The Blueprint build. | Strong with Spark or Lantern on the 1 pin; nothing without powers there. |
| **Twin pin** | Common $4 | Comes back worth half the best pin that fell with it. | Harvest a 32 and the Twin returns at 16, so a harvest seeds the next one. | Strikes on a ripe board make it a 16 on the back row every time. |

### Score twice
| Pin | Tier | Rule | What it opens | Risk |
|---|---|---|---|---|
| **Echo pin** | Uncommon $6 | When it falls, pins next to it that fell on the same ball score twice. | Park it beside your ripest pins and take them together. Rewards aim at one cluster rather than a strike. | Huddle gathers returns around a pin, so Huddle beside an Echo could double most balls. |
| **Encore pin** | Rare $9 | Knock it down on ball 8, 9 or 10: every pin that fell scores twice. | A late-game catch-up pin: hold the board, then one big ball. | Only matters when the game is still going (a game ends once you pass the target). |
| **Ringer pin** | Common $4 | When it falls, standing pins next to it score their value too. They stay up. | Cash ripe pins without felling them, so they keep growing. The waiting plan gets a way to score early. | With Anchors around it, a wall can be cashed every ball. |

### Rule-benders
| Pin | Tier | Rule | What it opens | Risk |
|---|---|---|---|---|
| **Sleeper pin** | Uncommon $6 | Knock down every pin but this one: it counts as a strike. | Four Fingers for strikes: a nine-pin strike, with the Sleeper still growing. Crowns, Strike chain and Lane bell all pay on it. | A Sleeper on the back corner may make strikes easy. |
| **Runaway pin** | Rare $8 | Crossing the red line, it scores its value instead of costing it. | Turns the line from a threat into a payout for one pin: let it run with Quick growth and it crosses at 32 for +32. | With Runner speed it crosses every three balls. |
| **Tall pin** | Uncommon $6 | Pins next to it can grow past 32, up to 128. | The ripen plan gets a ceiling to chase: a Slow pin beside a Tall pin keeps doubling. | 128 on one pin is a whole game's target on one ball. |

### Run scaling
| Pin | Tier | Rule | What it opens | Risk |
|---|---|---|---|---|
| **Veteran pin** | Common $5 | Each time it falls, it comes back worth 1 more, for the rest of the run, up to 16. | Buy early, it pays later. A pin you knock on purpose. | Slow to matter; may feel like nothing in level 1. |
| **Trophy pin** | Uncommon $6 | Each strike this run adds 1 to it. When it falls it scores that much on top, up to +30. | Ride the Bus for strike runs: the run remembers your strikes. | Strike runs already compound; this compounds them again. |
| **Grudge pin** | Uncommon $5 | Each pin that crosses the red line this run adds 2 to it. When it falls it scores that much on top, up to +40. | Pays the waiting plan for the pins it loses. Losing a pin stops being only a cost. | Could reward deliberate break-throughs (Rent pins cross for free). |
| **Pennant pin** | Rare $9 | Knock it down: +1×, and 1× more for each boss beaten this run. | A rare that gets better each level: ×2 in level 1, ×5 in level 4 (the × tops out at ×6). | Very strong late; needs the ×6 cap to hold. |

### Sacrifice
| Pin | Tier | Rule | What it opens | Risk |
|---|---|---|---|---|
| **Fuse pin** | Uncommon $6 | When it crosses the red line it costs nothing, and every standing pin doubles. | Let it go on purpose: a whole-board doubling for one pin. Timing when it crosses is the play. | Runner speed plus Fuse doubles the board every three balls. |
| **Burner pin** | Common $4 | The first time it falls in a game, that ball scores ×2, and it's out for the rest of the game. | Trade a pin for a ×2 and a nine-pin board, which is easier to strike and less crowded. | Out for the game means one fewer pin to grow. |
| **Furnace pin** | Rare $8 | Each power you sell adds 2 to the value it starts each game at, up to 32. | The shop sacrifice: buy cheap powers and burn them. Uses the move/sell button that's already there. | Needs a person's shopping to model; the bots can only guess its value. |

## Not pitched, and why
- A pin that counts as every type (Smeared/Pareidolia): the type rules touch too many systems (Crown on strikes, Huddle on returns, Anchor on advancing) to stay readable.
- A pin that destroys the pin next to it in the rack each shop (Ceremonial Dagger): Furnace does the same job through a button the player already knows.
- Gutter-rule pins (a missed ball doesn't advance the board): the bots never throw a deliberate miss, and Josh's gutter opener already does this at the cost of a ball.

## Next
Every pin above goes into the game behind a lab switch, and the bots play the three builds from the Pieces Lab model (strike, harvest, hold) with and without each one. What holds up goes into a lab Josh can play: `docs/design/pin-families/README.md`.
