# Balls audit

29 November 2026. Audits the eleven balls in `labs/advancing-ten-pin/index.html` as it stands on the branch `game/pieces-lab-is-the-game`. Nothing in the game file was changed.

## The short version

- **Three of the five rule balls give no decision at all.** Toll, Sweep and Seed hit exactly as the house ball does and have no downside in the code, so there is never a reason to put them back on the hook. They are gear wearing a ball's sprite. In the bots their score is the same whether the ball is held all game or swapped in "when needed".
- **Josh's Toll swapping gained nothing.** In the run where he took the Toll ball in hand only when pins were about to cross, holding it all game would have cost him nothing. The "with it" wording made a trade appear where the code has none.
- **The two balls nobody buys at $12 are the two strongest in the bots.** Seed: +186 ± 46 points a game on the strike kit (60 games). Rush: +235 ± 43 on the hold kit (40 games), +107 ± 40 on the harvest kit (60 games). Low purchases say the offer is unclear, as Josh's method note predicted.
- **Recommendation:** a ball changes how it hits the pins and nothing else. Toll, Sweep, Seed and Rush become gear; Brake becomes a once-a-game gear action; Big, Small, Plastic, Reactive and Drop stay balls. Keep the house ball plus one on the hook for now, and settle "one ball at a time" with a playable switch.
- **Two findings outside the brief:** the shop shelf gives eight of the ten balls one slot between them (why Plastic was never there), and any bot that calls `newRun()` once per kit now plays that whole kit under one random game condition.

Files:

| File | What it is |
|---|---|
| [`labs/ball-art/index.html`](../../../labs/ball-art/index.html) | Sprite sheet: a distinct look for every ball beside today's, at real size and enlarged, on the lane and on the shelf |
| [`tools/balls-bot.js`](../../../tools/balls-bot.js) | Fixed-kit games, each ball against the house ball, with swap policies |
| [`tools/balls-facts.js`](../../../tools/balls-facts.js) | How each ball hits a fresh rack, no policy involved |
| [`tools/balls-shots.js`](../../../tools/balls-shots.js) | Screenshots and no-scroll check of the sprite sheet |
| [`bot-results.txt`](bot-results.txt) | Raw output of the main runs |

---

## 1. The eleven balls, from the code

Prices and texts are `BALLOFFERS`; mechanics are `BALLS`, the collision code in the `//SIM` block, `advance()`, `scoreAdv()` and `resolve()`. "Fresh rack" numbers are from `tools/balls-facts.js`: 432 lines (399 for Big, whose start range is narrower), each thrown once with a perfect release at the standard ten pins.

| Ball | Price | Rule text shown | What the code does | Kind |
|---|---|---|---|---|
| House ball | free | none (it has no entry and no text anywhere) | Radius 16, mass 2.2. Fresh rack: 4.69 pins a line, 6.5% of lines strike, 2.3% take exactly one pin | Baseline |
| Big ball | $6 | "Wider. Strikes more often." | Radius 20. Fresh rack: 11.5% strike, 5.22 pins a line | How it hits |
| Small ball | $5 | "Narrower. Easier to pick off one pin." | Radius 13. Fresh rack: 3.7% of lines take exactly one pin (house 2.3%); strike rate the same 6.5% | How it hits |
| Plastic ball | $6 | "Light as a pin: it stops on a full hit, so pins behind stay up." | Mass 1.0, the same as a pin. Fresh rack: 4.16 pins a line, 5.6% of lines take exactly two (house 2.3%); with Dead wood 14.1% (house 4.2%) | How it hits |
| Reactive ball | $6 | "Pins it hits fly out wide." | Each pin it hits has its velocity turned 20° outward (`TUNE.react`), and the ball itself is knocked back 1.3× as hard. Fresh rack: 3.5% strike, about half the house ball's rate | How it hits |
| Drop ball | $7 | "Pins it hits drop where they stand. Stops after four." | A pin it touches falls on the spot and touches nothing else; the ball loses a quarter of its speed each time and stops dead at the fourth. Fresh rack: never strikes, 2.20 pins a line | How it hits |
| Rush ball | $12 | "Each throw with it: standing pins advance two rows and double twice." | After a throw with it in hand, each pin's advance is doubled and its growth is applied twice. Not on a game's last ball | Board rule |
| Brake ball | $7 | "Once a game, a throw with it: standing pins double but don’t advance." | The first throw with it in hand (not the last ball) freezes every pin's advance for that ball; growth is unchanged. Then it is a house ball until the next game | Board rule |
| Toll ball | $7 | "With it, pins that cross the red line cost nothing." | Every break-through cost is 0 after a throw with it in hand | Board rule |
| Sweep ball | $7 | "With it, a strike counts even if back-row pins are left standing." | A throw with it is a strike if at least one pin fell and every pin left is on the back row (row 0). It counts as a strike for everything: multiplier, Strike chain, Home rack, Rebound | Board rule |
| Seed ball | $12 | "A strike with it brings pins back worth 2." | After a strike thrown with it, returning pins are worth at least 2. Not on the last ball | Board rule |

### Where the description and the code disagree, or leave something out

1. **Big ball is drawn smaller than it is.** The lane sprite's radius is clamped to 11 canvas pixels (`drawBall`). At the line the house ball is 10 and the Big ball should be 13; it is drawn at 11. It looks one pixel wider than the house ball and is 25% wider. In the shop and on the swap button every ball's icon is radius 9, so Big and Small are the same size as the house ball there.
2. **Brake spends itself.** It goes on the first throw with it in hand, whatever that throw did, a gutter included. If it is still in hand from the last game, it goes on ball 1. The only sign it is spent is the 2-pixel band on the lane ball turning grey; the swap button does not change.
3. **Rush: "advance two rows and double twice" is only true of a plain pin.** A pin that would not advance this ball (an Anchor, a Slow pin on its waiting ball, a wedged pin, a pin stopped behind another) still does not advance, but its growth is applied twice all the same. A Quick or Hothouse pin grows by its own factor twice (×3 twice is ×9). So pins that never advance take Rush's upside and none of its cost. See the hold kit in section 3.
4. **Seed has three quiet exceptions.** In a Fresh wood game it does nothing (every pin already returns worth 2). A Head start pin is unaffected. With Rebound, Rebound is applied afterwards and can set a returning pin back to 1.
5. **Reactive's text names no cost.** The ball is deflected harder than the house ball, and on a full rack it strikes about half as often (3.5% against 6.5% of lines; with Live wood 5.3% against 9.0%). Over whole games on the strike kit it still strikes more (section 3), so it helps on a broken rack and hurts on a full one. The text says neither.
6. **Sweep's "back row" is wider than it reads.** Returning pins fill the back row first, up to seven across (`refill`). On a fresh rack the back row is four pins, so clearing the front six is a strike: 6.7% of fresh-rack lines do that without a true strike, which doubles the house ball's strike lines. Later in a game "back row" mostly means "the pins that just came back". Also, the Sweep ball and the boss Sweep bar share a word and nothing else.
7. **A ball you own cannot be read.** In Your rack and the shop's gear strip the hook ball is a bare image with no tap (`drawGear`); gear beside it is a button with its rule. The swap button has no text, only an `aria-label`. After buying a ball I found no place in play that shows its name or rule again.
8. **Buying or winning a ball throws away the one on the hook** with no warning and no refund (`buy`, the prize counter).
9. `BALLS` still has `heavy` and `light` entries nothing sells.

### How the shelf decides what you are offered

This explains "I wanted Plastic and never saw one".

- The shelf holds two balls, kept for a level; a bought one is replaced at the next shop; the whole shelf restocks after each boss (`rollOffers`).
- With lab pieces on, `labPick` fills the first empty slot with a lab ball whenever the shelf has none. Reactive and Drop are the only lab balls, so **one of the two slots is always Reactive or Drop**, and the other eight balls share the one remaining slot.
- That is about four draws of one ball from eight in a full run. By arithmetic, not simulation: a given non-lab ball shows up in about 4 runs in 10 with everything open, and in fewer in a run that ends at level 3. Josh's counts fit: Reactive 13 and Drop 10 offers, Plastic 3, Small 1, Rush 0.

---

## 2. The decision each ball gives

"Readable" means: can the player tell, before the throw, what taking this ball will do?

| Ball | When you would take it in hand | What you give up | Readable before the throw? |
|---|---|---|---|
| House | Default | Nothing | Yes |
| Big | A full or nearly full rack, when you want the strike | Picking one pin out of a group | Yes: wider is plain. Hurt by being drawn nearly the same size as the house ball |
| Small | One pin, or a pin between two you want left standing (Kingpin, Tap, Split pick) | Pins a ball. On a fresh rack not strikes: the rate was the same | Yes |
| Plastic | The front pin of a column when the pins behind should stay (an Anchor or Rent build) | Carry: fewer pins, fewer strikes | Partly. "A full hit" is a judgment about the line; nothing on the lane shows where the ball will stop |
| Reactive | A scattered rack, where pins flung sideways reach others | On a full rack, strikes (not stated) | No. "Fly out wide" does not let you predict a board |
| Drop | Exactly the pins on the line and nothing else, up to four | Every strike | Yes, the most readable ball in the game: the pins that fall are the first four the aim line touches |
| Rush | The front two rows are empty or cheap and you want the board to ripen faster | Whatever stands on the front two rows crosses the line; pins arrive twice as fast | Yes, through the Next preview, which applies it. Looked at before 35 of 176 balls in Josh's 28 November runs |
| Brake | The ball before pins would cross, or before a harvest | Nothing but the hook. It is a button, pressed by swapping and then throwing | The effect, yes (Next preview). Whether it is still unspent: barely |
| Toll | Always | Nothing | There is nothing to read: no trade |
| Sweep | Always | Nothing | Same |
| Seed | Always | Nothing | Same |

Three things follow.

- **Toll, Sweep and Seed are always-on rules.** Their only cost is the hook itself (you cannot also hold Big), which is a choice made in the shop, not before a throw.
- **Brake is a once-a-game action, and Rush is the only rule ball with a real throw-by-throw trade.** Even Rush did not need the trade in the bots (section 3): held all game it scored as well as swapped.
- **Rush and Brake compete with a free move.** In his 28 November strike run Josh opened each game with a deliberate gutter so the board doubled. A gutter is Brake's and Rush's effect at the price of one ball.

---

## 3. Bot evidence

### What was run

`tools/balls-bot.js` plays whole games through the game's own code. Game index 3 (level 2), no boss, **game conditions off**, targets off so all ten balls are thrown, 48 sampled lines a throw, release timing spread 60 ms. Scores are points a game.

- **strike:** the strike kit from the earlier model (two Crowns, Huddle, two Sparks, a Bomb, Strike chain). Takes the best-scoring strike line if it finds one, else the best-scoring line.
- **harvest:** the harvest kit (Head start, two Quick growth, Crowd, Lantern, Hothouse). Scores a line as points, minus break-through cost, plus 1.2 × the growth of the pins left standing, plus 0.5 × the value of the pins that come back, all taken from the game's own `advance()` under the rule of the ball in hand. So it knows what Toll, Rush, Brake and Seed do to the next board.
- **hold:** the hold kit (four Anchors on the back row, two with Rent, Hothouse), same scoring. This is the hold-and-harvest line, and the Anchor build Josh wanted a Plastic ball for.
- **plain:** ten plain pins, no gear, same scoring: a ball bought in the first shop.

Hand policies:

- **always:** the ball never leaves the hand.
- **swap:** before each throw both balls are tried on the same sampled lines and the better one is taken (Brake is spent only when it gains 10 points or more).
- **due:** Toll only. Toll in hand when a pin stands on the front row, house ball otherwise: what Josh did.
- **house, twice the lines:** the control for swap rows of balls that hit differently. Two different balls give the bot twice as many outcomes to choose from, and that alone is worth +29 to +50 (see the tables). A swap row for a hit ball only shows something if it beats this row.

"± " is two standard errors of the difference from the house ball. With about ninety comparisons, four or five would cross that line by chance. Rows marked *n.s.* show no difference. The largest effects were run a second time with fresh games; both runs are pooled in the tables and each run is in `bot-results.txt` or quoted below.

### Strike kit

House ball: 357 (120 games, 4.5 strikes a game). House ball with twice the lines: 386 (30 games).

| Ball | Always in hand | Swapped | Strikes a game (always) |
|---|---|---|---|
| Big | +44 ± 22 (30 games) | +79 ± 32, with it 29% of throws | 5.6 |
| Small | −8 ± 24 *n.s.* | +35 ± 25, 10% | 4.1 |
| Plastic | +8 ± 23 *n.s.* | +64 ± 32, 26% | 4.6 |
| Reactive | +78 ± 38 | +112 ± 36, 31% | 6.2 |
| Drop | −145 ± 14 | −13 ± 21 *n.s.*, never chosen | 0.0 |
| Rush | +30 ± 24 | +19 ± 23 *n.s.*, 39% | 4.2 |
| Brake | +22 ± 23 *n.s.* | +6 ± 19 *n.s.* | 5.1 |
| Toll | +2 ± 27 *n.s.* | +15 ± 22 *n.s.*; due +12 ± 23 *n.s.* | 4.3 |
| Sweep | **+60 ± 24 (60 games)** | +35 ± 33, 15% | 6.2 |
| Seed | **+186 ± 46 (60 games)** | +212 ± 76, 45% | 4.5 |

Against the twice-the-lines control (+29), only Reactive swapped (+112) and Big swapped (+79) stand clear, and each is within noise of the same ball held all game.

### Harvest kit

House ball: 416 (120 games, break-through cost 20 a game). House ball with twice the lines: 453 (30 games).

| Ball | Always in hand | Swapped | Break-through cost a game (always) |
|---|---|---|---|
| Big | −4 ± 33 *n.s.* | +54 ± 35, 28% | 16 |
| Small | +26 ± 33 *n.s.* | +4 ± 33 *n.s.* | 17 |
| Plastic | +4 ± 29 *n.s.* | +37 ± 29, 31% | 16 |
| Reactive | +16 ± 35 *n.s.* | +65 ± 33, 38% | 11 |
| Drop | −69 ± 27 | +32 ± 35 *n.s.*, 34% | 77 |
| Rush | **+107 ± 40 (60 games)** | +117 ± 50, 70% | 100 |
| Brake | +30 ± 31 *n.s.* | +65 ± 29, 10% | 10 |
| Toll | **+32 ± 25 (60 games)** | +33 ± 30, 26%; due +26 ± 31 *n.s.* | 0 |
| Sweep | +42 ± 37 | −1 ± 31 *n.s.* | 21 |
| Seed | +78 ± 52 | +74 ± 46, 22% | 27 |

No hit-ball swap row beats the control (+37).

### Hold kit (Anchors)

House ball: 404 (60 games). House ball with twice the lines: 454 (20 games).

| Ball | Always in hand | Swapped | Break-through cost a game (always) |
|---|---|---|---|
| Big | −8 ± 37 *n.s.* | +24 ± 38 *n.s.* | 16 |
| Small | −4 ± 34 *n.s.* | +36 ± 36 *n.s.* | 21 |
| Plastic | +18 ± 34 *n.s.* | +62 ± 25, 34% | 10 |
| Reactive | −5 ± 39 *n.s.* | +25 ± 38 *n.s.* | 16 |
| Drop | −23 ± 27 *n.s.* | +47 ± 35, 42% | 42 |
| Rush | **+235 ± 43 (40 games)** | +216 ± 72, 78% | 52 |
| Brake | **+67 ± 28 (40 games)** | +36 ± 40 *n.s.*, 10% | 7 |
| Toll | +18 ± 32 *n.s.* | +10 ± 34 *n.s.*; due +1 ± 32 *n.s.* | 0 |
| Sweep | +18 ± 33 *n.s.* | +1 ± 29 *n.s.* | 10 |
| Seed | +72 ± 45 | +87 ± 61, 22% | 8 |

No hit-ball swap row beats the control (+50). Rows other than Rush, Brake and the house ball rest on 20 games each.

### Plain rack

House ball: 133 (20 games). Twice the lines: 142. Every row is 20 games.

| Ball | Always in hand | Swapped |
|---|---|---|
| Big | +13 ± 11 | +17 ± 11 |
| Small | −9 ± 11 *n.s.* | −5 ± 10 *n.s.* |
| Plastic | +7 ± 12 *n.s.* | +11 ± 11 |
| Reactive | +13 ± 12 | +15 ± 12 |
| Drop | −38 ± 13 | −1 ± 10 *n.s.*, never chosen |
| Rush | +62 ± 24 | +88 ± 16, 78% |
| Brake | −8 ± 10 *n.s.* | −1 ± 10 *n.s.* |
| Toll | +2 ± 12 *n.s.* | −2 ± 10 *n.s.*; due −1 ± 9 *n.s.* |
| Sweep | +15 ± 12 | +13 ± 11 |
| Seed | +39 ± 18 | +42 ± 16 |

### The second runs

| Row | First run | Second run |
|---|---|---|
| Strike kit, Seed always | 536 against house 366 | 550 against house 343 |
| Strike kit, Sweep always | 419 against 366 | 415 against 355 |
| Harvest kit, Rush always | 520 against 422 | 526 against 430 |
| Harvest kit, Toll always | 451 against 422 | 445 against 410 |
| Hold kit, Rush always | 655 against 410 | 622 against 408 |
| Hold kit, Brake always | 485 against 410 | 456 against 393 |

### What the numbers say

- **Toll, Sweep, Seed: the hand policy makes no difference.** Toll on the harvest kit scored 448 held all game, 449 swapped by the bot and 442 on Josh's "when due" rule. That is what the code predicts: there is nothing to trade.
- **Toll is worth about the cost it removes.** +32 on the harvest kit, where the house ball pays 20 a game at the line; nothing shown on the other three kits, where the house ball pays 11 or less. A player who lets more pins cross would gain more.
- **Seed is the strongest ball on every kit:** +186 strike, +78 harvest, +72 hold, +39 plain. On the strike kit it is half again the house ball's score.
- **Rush is the strongest ball for any plan that lets pins ripen:** +235 hold, +107 harvest, +62 plain, while paying 50 to 100 a game at the line. On the hold kit the Anchors never advance and take the double growth free.
- **Sweep is a strike piece:** +60 on the strike kit, +15 plain, nothing shown on hold.
- **Brake** is worth +67 on the hold kit simply left in hand (it fires on ball 1), and +65 on the harvest kit when the bot picks the moment. Nothing on strike or plain.
- **Reactive and Big help a strike plan** (+78, +44) and show nothing elsewhere. Reactive's result agrees with the earlier model (425 against a strike base of 342, `docs/design/pieces-lab/model/results.txt`).
- **Small and Plastic show no difference from the house ball on any kit,** held all game or swapped, once the control is taken into account. That includes Plastic on the Anchor kit.
- **Drop held all game is the one clear loser:** −145 strike, −69 harvest, −38 plain, and −23 ± 27 on the hold kit it was made for. Next to the house ball it comes back to level. The earlier model had it at +52 on a hold kit with a different scoring rule; the two do not agree, and neither is large.
- **Swapping between the house ball and a second hit ball did not pay** beyond the extra options, on any kit, with the possible exception of Big and Reactive on the strike kit.

### Where the bots cannot stand in for a person

- **They see the result of every line before they choose.** Predictability is worth nothing to them. It is the whole offer of Drop, Small and Plastic to a person who cannot simulate the throw. "No difference shown" for those three means the bots found no extra points, not that the ball is no use.
- **They look one ball ahead.** They do not set up a board over three balls, save Brake for the right moment, or plan a Rush around an empty front row.
- **The swap policy is one rule,** greedy on that one-ball look. It is not how a person swaps.
- **One fixed kit per style, one game index, no boss, no conditions, no shop, no targets.** A game normally ends when the target is reached; here all ten balls are thrown, which favours anything that grows late (Rush, Seed).
- **The lone-hits plan (Kingpin, Tap, Split pick), which is Small's plan, was not run.**
- No row says anything about whether a ball is fun, or legible.

---

## 4. The structural question

### Should a ball only change how it hits?

**For.**
- Three of five rule balls have no downside, so "with it" is a rule that is simply on. The bots confirm it: same score in every hand policy.
- "With it" asks the player to track which ball is in hand in order to know which rules apply. That is the thing Josh says he cannot tell. He acted on it once and it gained him nothing.
- A hit can be seen on the lane. A rule cannot be seen on a ball, which is why seven sprites ended up as the house ball with a coloured band: there was nothing physical to draw.
- The game already has a home for always-on rules (gear) and for a charged action (Wedges: three a game, tap a pin, then Hold). Brake is Wedges for the whole board, once.
- Five balls on a two-slot shelf means every ball turns up in a run. Ten does not.

**Against.**
- On the hook, Toll, Sweep, Seed and Rush cost a slot: you cannot hold Seed and Big together. As gear they stack with everything, and the two strongest pieces in the bots (Seed, Rush) lose their only limit. They would need a new price or a limit.
- Rush has a real throw-by-throw trade, and the swap is a cheap way to express a toggle. As gear it is always on.
- Fewer balls means the ball shelf repeats itself sooner.
- Toll as gear sits on top of Catch net (the first pin each game costs nothing, $5).

**Answer: yes.** A ball changes the hit; rules go to gear. The "against" points are balance work on four pieces, and the bots say that work is needed anyway: at $12 on the hook, Seed and Rush are already far ahead of everything else.

### Does the two-ball hook and swap earn its complexity?

**For keeping it.**
- It is built, saved and tested. Keeping it costs no code.
- Drop cannot exist without it: held all game it never strikes and loses on every kit.
- With one ball only, a ball that suits your plan can be the wrong ball for a boss, and there is no way out mid-run.
- Josh used it on purpose (the Toll run). The control was wrong about what it gave him, but he reached for it.

**Against.**
- The bots show no gain from swapping between two hit balls beyond the extra options.
- Small, Plastic, Big and Reactive lose nothing measurable held all game, so they do not need it.
- It is the source of "which ball is active".
- The game's own build kits give each plan one ball, in hand.

**Answer: keep it for now, with hit-only balls and a clear display, and put the question to a play test.** The evidence against it is bot evidence of the kind the bots are worst at (section 3, first bullet). The evidence for it is thin too: one run of Josh's, and Drop. A switch that hides the hook, so a bought ball replaces the house ball, is about 15 lines and lets Josh feel the difference on a build attempt.

### The models and what each costs

Line counts are estimates from reading the code, not from doing the work.

| Model | What changes for the player | Code |
|---|---|---|
| **Hit-only balls, hook kept (recommended)** | Five balls and the house ball; swap is "house or the special". Toll, Sweep, Seed, Rush are gear; Brake is a once-a-game gear action | About 60 to 90 lines. Four `GEAR` entries with glyphs; the `run.ball==='…'` tests in `resolve`, `preview` and `scoreAdv`'s context become `run.gear` tests (three places, plus the same line in `tools/ideas-bot.js`); five entries leave `BALLOFFERS`, `BALLS`, `GLYPH`; `TRACK` entries change kind; `loadRun` turns a saved hook of one of the five into gear; the per-piece numbers under `ball:…` keys move. A Brake button is the one new piece of interface (about 30 of those lines), modelled on Wedges' Hold. `save-test`, `progress-test`, `kit-test` rerun |
| One ball at a time | No swap button. A bought ball replaces the house ball | About 15 lines behind a switch to try it; about 30 removed if it is adopted (`swapBtn`, its listener and style, `run.hook`). Drop needs a new design or goes. Rule balls cannot stay balls under this model at all |
| Rule balls as one-shot throws | Buy a Brake throw or a Rush throw and spend it | About 100 to 150 lines: a count per ball, a way to arm one, shop stock, save changes, tests. The most new concept for the least gain: Brake already is one, and Toll, Sweep, Seed make no sense as a single throw |
| Leave it as it is, new art only | Nothing | None. The false decision on Toll, Sweep and Seed stays |

---

## 5. Verdict per ball

| Ball | Verdict | Reason | Evidence |
|---|---|---|---|
| House | Keep as is | Baseline. Give it a name and a line of text where balls are shown | n/a |
| Big | Keep, with a named change: draw it at its true size (lift the 11-pixel clamp for it; size its icon) | Clear decision, does what it says: fresh-rack strike lines 11.5% against 6.5%; strike kit +44 ± 22; plain +13 ± 11. Josh won 7 of 8 games with it | Strong on what it does. Thin on the swap |
| Small | Keep as is, on trial | Does what it says, weakly (one-pin lines 3.7% against 2.3%). No points shown on any kit, but its plan (lone hits) was not run and its value is predictability | Thin. Needs the Lone hits build attempt |
| Plastic | Keep as is, on trial; fix the shelf so it can be found | The code backs the text (two-pin lines 5.6% against 2.3%, 14.1% with Dead wood). No points shown on the Anchor kit: +18 ± 34 over 20 games. Josh asked for it and was offered it 3 times | Thin. Needs an Anchor build attempt with Plastic as the kit's ball |
| Reactive | Keep, with a named change: say what it is for and what it costs (better on a scattered rack, worse on a full one) | Strike kit +78 ± 38 and 6.2 strikes a game against 4.5; agrees with the earlier model. On a full rack it strikes half as often, which the text hides | Medium: two independent bot models agree; 30 games here |
| Drop | Keep on trial, only while the hook stays; if the game goes to one ball at a time, cut or redesign | The most readable ball. Held all game it loses on every kit (−145, −69, −38, −23 ± 27). Beside the house ball it is level, not ahead. Offered 10 times, never bought, which says nothing by itself | Medium that it is weak alone. Thin on its value to a person |
| Rush | Move to gear, and rebalance: growth should not double for a pin that did not advance | Strongest ripening piece in the bots (+235 hold, +107 harvest, +62 plain). Held all game it scores as well as swapped, so it does not need the hook. The hold-kit number is Anchors taking the upside free | Strong that it is powerful in bots (replicated). Thin on how a person plays it: Josh was never offered it |
| Brake | Move to gear as a once-a-game action (a button, as Wedges has), or fold it into Wedges | It is an action, not a ball: it spends itself on the first throw and shows it nowhere useful. Worth +67 ± 28 hold, +65 ± 29 harvest when timed | Medium on value. Strong on the interface problem (from the code) |
| Toll | Move to gear as the dearer tier of Catch net, or cut in favour of Catch net | No decision as a ball. Worth what it removes: +32 ± 25 on the harvest kit, nothing shown elsewhere. Josh's swapping gained nothing | Strong on "no decision" (code and bots agree). Medium on value |
| Sweep | Move to gear, under a name that is not the boss's (it is a pass for the back row) | No decision as a ball. A strike piece: +60 ± 24 strike kit (60 games), +15 ± 12 plain | Strong on "no decision". Medium on value |
| Seed | Move to gear, with a new price or a limit, and text that says the whole rack comes back doubled | No decision as a ball. Strongest piece on every kit (+186, +78, +72, +39). Offered 10 times at $12, never bought: the text undersells it. Overlaps Fresh wood and Rebound | Strong that it is powerful in bots (replicated). Thin on human play: never used |

Also, whatever is decided: while lab pieces lean the shop, stop `labPick` taking a ball slot every time, or the other balls stay unseen.

---

## 6. Making the ball in hand unmistakable

Today: the swap button is 78 px wide and holds two icons. The ball in hand is 36 px in a gold ring; the other is 20 px at 45% opacity. Neither has a name. Seven of the ten icons are the house ball with a 2-pixel band, and on the lane the same band is two pixels on a ball about 20 px across.

1. **Distinct sprites.** The ball on the lane is the ball in hand, and that is where the eyes are. With a look of its own for each ball this does most of the job. See `labs/ball-art/`.
2. **Show the hook as a place, not a second icon.** Draw the ball return at the edge of the approach, on the lane canvas, with the other ball sitting in it at full colour. Tap it (or the button) and the two balls trade places. Then "in hand" is the ball at the line and "on the hook" is the ball in the return, with no symbol to learn.
3. **Stop dimming the hook ball.** At 45% opacity on the dark bar a dark ball nearly disappears (the Shelf tab of the art sheet shows it). Full colour, smaller, in an outlined cradle.
4. **One word of name on the button** under the ball in hand ("Plastic"), in the pixel face. It is the only place the name would appear in play.
5. **Make an owned ball tappable** in Your rack and the gear strip, as gear is, so its rule can be read again.
6. **True sizes.** Big larger and Small smaller on the lane, on the button and on the shelf.
7. **If any rule stays tied to a ball, show the rule on the board, not on the ball:** the red line changes while Toll applies; a spent Brake is visibly spent on the button. Once rules are gear this is how gear should show too.

Not proposed: anything that touches the handles, the needle, READY/THROW or ball speed.

---

## The art sheet

`labs/ball-art/index.html`. Painted in code from a radius, the same way the game's `ballSprite` is, so each look can go straight into `buildTheme`'s table. Nothing is wired to the game.

| Ball | Look |
|---|---|
| House | Oxblood, plain gloss, three finger holes |
| Big | Black-green marble with pale veins, drawn larger |
| Small | Ivory, no pattern, drawn smaller |
| Plastic | Clear blue shell: dark rim, light pooled low, hollow core |
| Reactive | Hot pink and black resin swirl |
| Drop | Riveted iron, matte |
| Rush | Black with yellow chevrons, pointing the way pins advance |
| Brake | Quartered navy and white |
| Toll | Brass token with a raised rim and a hole |
| Sweep | Violet and lilac fan |
| Seed | Lime, speckled with dark seeds |

- **Tabs:** Lane (today above, new below, at the line and at the pins, at the game's two screen pixels a sprite pixel); Shelf (the shop cradle today and new, and the swap button with the new ball in hand and the house ball on the hook, dimmed as it is today); Large (new, twice real size). Tap a ball for a close-up at four times real size beside today's, on the lane colour and the shelf colour.
- **Checked** with headless Chrome at 390×700 and 360×600, every tab and two close-ups: no scrolling, nothing clipped. Screens: [lane](sheet-lane-390x700.png), [shelf](sheet-shelf-390x700.png), [large](sheet-large-360x600.png).
- **Changed after looking:** the lane tab clipped at both sizes with four sprites across, so today and new were stacked; Plastic was too close to Brake's navy and was lightened; Rush's chevrons were widened so yellow still reads at the pins.
- **Still weak:** at the pins (about 10 px) Sweep's fan reads as a pale wedge and Reactive as a pink and black blob. They are told apart by colour there, not by pattern. All five rule-ball looks are drawn even though the recommendation moves those rules to gear; they would become the gear's icons or be dropped.
- Real touch input was not tested.

---

## What is thin

- Every kit result is one fixed kit, one game index, no boss, no conditions, ten balls thrown regardless of target.
- Most rows are 30 games (20 on hold and plain). Effects under about 30 points on the big kits cannot be seen at that size.
- The lone-hits plan was not run, so Small has no test on its own plan.
- The swap policy is one greedy rule. "Swapping does not pay" is a statement about that rule.
- The shelf odds (about 4 runs in 10 for a given non-lab ball) are arithmetic from the code, not a simulation.
- The line counts in section 4 are estimates.

## A warning for the other bot studies

`condFor()` draws one game condition per game index per run and keeps it. A bot that calls `newRun()` once per kit and then plays every game at the same index (as `tools/ideas-bot.js` does) plays that whole kit under one random condition. My first pass had this fault: the strike kit's house-ball row came out at 455 under whatever condition it drew, against 357 with conditions off. Those rows were thrown away and every number above was run with conditions off (`run.conds={3:null}` before each game). I have not checked whether `docs/design/pieces-lab/model/results.txt` was made before conditions existed in the page it ran on.
