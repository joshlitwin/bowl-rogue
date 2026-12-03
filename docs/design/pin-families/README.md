# Pin families lab (1 December)

Josh, after his first full-run win on Anchors and a Kingpin: more pin types could make Anchors show up less, and Balatro is fun because so many jokers combine into crazy, sometimes game-breaking builds. He asked for new pin types in the families the game lacks, with rarity tiers, a bot model, then a lab to play.

- **Pitches:** `pitches.md` (fifteen pins in five families, and the tiers).
- **Play it:** `labs/advancing-ten-pin/?pins=new` (labs page, under New pins). Its own saved run (`advten-fam-save`), no records or track progress, the whole shop open. The game without `?pins=new` is unchanged: no new pins, no tiers.
- **Checks:** `node tools/pin-families-test.js` (31 checks: every pin against its text, tier odds, the lab's switches, nothing new in the normal game). Screens: `node tools/pin-families-shots.js` at 390x700 and 360x600 (shop, a picked rare, a Mirror's readout, all fifteen on the lane); nothing scrolls or clips. Real touch input isn't covered.

## In the lab
- **Tiers.** Each pin offer draws a tier first: common 60%, uncommon 30%, rare 10%. A gem on the shop card (grey, blue, pink) and the tier's name beside the pin's name in its readout. Today's types got tiers too: Runner, Huddle, Crowd common; Glass, Pegged pin, Anchor, Crown uncommon; Kingpin rare. With 23 types in the pool, an Anchor is in about one shop in thirteen (one in three before), without any change to what an Anchor does.
- **Looks.** One body colour per family (copy teal, score twice lime, rule-benders navy, run scaling bronze, sacrifice ember); the neck band (white, black, gold or red) tells the pins of a family apart. Powers still draw over the neck.
- **Readouts.** A Mirror lists what it's copying now; Veteran, Trophy, Grudge and Furnace show their count so far.
- **Toasts** name each trigger (Echo +12, Encore +30, Ringer +16, Sleeper, Runaway +16, Fuse, Trophy +4, Grudge +6, Pennant +3×, Burner ×2). Ringer ticks the pins it scored; Echo blinks the pins it scored twice. The others have no lane effect yet.

| Pin | Family | Tier | Rule (as in the game) |
|---|---|---|---|
| Mirror pin | Copy | Uncommon $7 | Has your 1 pin's powers as well as its own. |
| Twin pin | Copy | Common $4 | Comes back worth half the best pin that fell with it, up to 16. |
| Echo pin | Score twice | Uncommon $6 | When it falls, pins next to it that fell on the same ball score twice. |
| Encore pin | Score twice | Rare $9 | Knock it down on ball 8, 9 or 10: every pin that fell scores twice. |
| Ringer pin | Score twice | Common $4 | When it falls, standing pins next to it score their value too. They stay up. |
| Sleeper pin | Rule-bender | Uncommon $6 | Knock down every pin but this one: it counts as a strike. |
| Runaway pin | Rule-bender | Rare $8 | Crossing the red line, it scores its value instead of costing it. |
| Tall pin | Rule-bender | Uncommon $6 | Pins next to it can grow past 32, up to 128. |
| Veteran pin | Run scaling | Common $5 | Each time it falls, it comes back worth 1 more, for the rest of the run, up to 6. |
| Trophy pin | Run scaling | Uncommon $6 | Each strike this run adds 1 to it. When it falls it scores that much on top, up to +6. |
| Grudge pin | Run scaling | Uncommon $5 | Each pin that crosses the red line this run adds 1 to it. When it falls it scores that much on top, up to +8. |
| Pennant pin | Run scaling | Rare $9 | The first time it falls in a game: +1× for each boss beaten this run (from 2 December; was +2× and 1× more a boss). |
| Fuse pin | Sacrifice | Uncommon $6 | When it crosses the red line it costs nothing, and every standing pin doubles. |
| Burner pin | Sacrifice | Common $4 | The first time it falls in a game, that ball scores ×2, and it's out for the rest of the game. |
| Furnace pin | Sacrifice | Rare $8 | Each power you sell adds 2 to the value it starts each game and comes back at, up to 6. |

- **Rarity looks** (2 December, after card games such as NBA 2K MyTEAM's gem tiers, where each tier is a material and the top ones move): common is the plain card; uncommon a blue enamel frame with a blue gem; rare a gold frame that glows, a light sweeping across it, a twinkle, its name in gold. The readout's tier tag matches (rare's shimmers). Only in the lab.

Caps live in `TUNE` (`vetCap`, `trophyCap`, `grudgeCap`, `furnaceCap`, `penBase`), so a retune is one number.

## The bot model
Same method as the Pieces Lab (`docs/design/pieces-lab/README.md`): `tools/ideas-bot.js` plays the strike, harvest and hold builds with and without one new pin, 36 games a kit, 40 sampled lines a ball, 60 ms timing spread, targets off, on a game-4 board with no boss and (new here) no game condition, so every kit plays under the same rules. Scaling pins start their count again every 12 games, so their mean is over a run's worth of games. Kits: `model/kits.js`; raw tables: `model/results-round1.txt` to `round3.txt`. With 36 games, differences under about 40 points are noise.

Baselines: strike about 382, harvest 378 to 398, hold 306 to 330.

**Round 1, every pitch as written.** The run-scaling pins broke the model: Trophy (+30 cap) took the strike build from 382 to 1,265, Veteran (to 16) to 957, Furnace (8 sold, to 32) to 953, and Pennant (+1× every time it fell, plus bosses) took harvest from 379 to 852 at level 2 and 1,038 at level 4. They fell on most balls and each fall paid. Grudge (+2 a crossing, to +40) was +257 on harvest. Everything else landed in a normal range.

**Round 2, scaling retuned.** Pennant to once a game; lower caps. Pennant now does little for the bots (−0 to +60): they don't save it for a big ball. The flat-value pins were still +230 to +360 on the strike build.

**Round 3, the lab's values, with a yardstick.** A plain pin with three Head starts (a pin that always comes back worth 8, buildable today) is +245 on the strike build. That build multiplies every pin's value by ×4 to ×6 on most balls, so any pin that comes back worth more is big there. At the lab's caps the new pins sit below the yardstick: Veteran +144, Trophy +175, Furnace (4 sold) +175, Grudge +92. On harvest and hold: Veteran +79 and +64; Pennant at +2× +49 and +65.

| Pin | Strike | Harvest | Hold | Read |
|---|---|---|---|---|
| Mirror | +8 | −4 | −4 | Alone it copies whatever is on the 1 pin, which in these kits is little. As a plan it's the strongest thing here: 1 pin with Quick growth ×2 and Lantern, plus two Mirrors, harvest 441 → 615 (+174). On Sparks it adds nothing (two Sparks a ball already count). |
| Twin | −6 | +54 | +30 | A harvest piece. |
| Echo | +88 | +68 | +1 | Strong and broad; fires 4 to 8 times a game. Echo beside a Huddle was no better (+52). |
| Encore | +80 | +112 | +57 | A rare that pays every plan. Fewer late balls in a real game (a game ends at its target), so less in play. |
| Ringer | −10 | +31 | +11 | Small. Beside a wall of Anchors, no better (−12). |
| Sleeper | +10 | +30 | −1 | The bots met a nine-pin strike 0.4 times a game; they don't aim for it. A person aiming for it should do better (as with Kingpin). |
| Runaway | −26 | +35 | −16 | The bots' plans never let a pin cross on purpose (0.1 times a game). Untested as a plan. |
| Tall | −6 | +28 | −1 | Needs a pin to grow past 32 beside it: with a Slow, Quick growth pin next to it, harvest +96. |
| Veteran | +144 | +79 | +64 | At cap 6. |
| Trophy | +175 | | | At +6. Harvest and hold at the round-2 cap (+10): +36 and +80. |
| Grudge | +92 | | | At +8. Round 2 (+12): harvest +40, hold +22. |
| Pennant | | +49 | +65 | At +2× once a game, level 2. A person who saves it for the big ball should get more. |
| Fuse | −15 | +43 | −9 | Like Runaway, the bots never let it cross on purpose. |
| Burner | −22 | +38 | 0 | A real trade: a nine-pin board helps harvest, costs strikes a pin. |
| Furnace | +175 | +37 | +66 | With four powers sold (round 2 cap 8 for harvest and hold). The cost of selling powers isn't in the model. |

All fifteen are in the lab. None hurt a plan by more than noise, and none is above what the game already allows (the Head start yardstick) at its tuned values. Four are untested as plans because the bots can't play them on purpose (Sleeper, Runaway, Fuse, and Pennant's timing); those are the ones to try by hand.

## Combo search (2 December)
Every pair of the fifteen on the strike and harvest builds: no pair is more than the sum of its parts once confirmed at 36 games. The flat-value pins (Trophy, Furnace, Veteran, Encore, Grudge) simply add on the strike build, two of them about doubling it. Trophy alone came in at the Head start yardstick. Josh's own combos (Kingpin opener, crossings for Grudge, Home rack repeats) are outside what the bots play. Write-up: `combos.md`.

## Not covered
- Whole runs with shopping: the model plays fixed kits. Whether tiers spread Anchors out in practice, and whether the new pins change which runs win, needs Josh's runs (the log's kit column says "New pins").
- The cost of selling powers for a Furnace, and Mirror's cost in powers on the 1 pin.
- Lane effects for Twin, Encore, Sleeper, Runaway, Tall, Fuse, Burner and the scaling pins (toasts only).

## After Josh's first lab run (2 December)
Run 12 won all twelve games with no Anchors: Pennant, Burner and Crown made the first ball of each game a ×4 to ×6 strike (174 a game from game 10), and Encore won games 11 and 12 late (a gutter let a Fuse cross and double the board, then Encore and Late harvest scored 372). Five games were won by 11 points or fewer. Ringer, Trophy and Twin were weak, as the model said; Mirror was offered five times and never bought. Echo, Sleeper, Tall, Grudge, Runaway and Furnace were never offered (the odds are right: any one uncommon is in about one shop in ten).
Changes: Pennant to +1× a boss beaten (it reached the ×6 cap alone, so nothing else counted on that ball); the rarity looks above. A strike on a board with a Burner out (nine pins) counts, as it should (`pin-families-test`).
