# Rule-changing rares: pitches (10 December)

Josh (9 December, 20:39): he wants run-changing pieces that force a new strategy, like Balatro's jokers, and more distinct strategies (Kingpin, runners crossing for points). This is item 4 on the agreed order ("rule-changing rares"), after the gutter-loop fix and before the rarity look.

Three designers pitched without seeing each other's sets, each in their own voice. Their pitches are below as written. The merge, the starters and the shortlist come after them.

## What the pitches start from

- **Three rares today:** Runaway (crossing the line pays instead of costs), Pennant (+Mult per boss beaten), Furnace (selling powers raises its value). Shop odds for pins are 60% common, 30% uncommon, 10% rare.
- **Strategies that exist:** first-ball strike Mult stacking; the Anchor wall plus Kingpin (knock only the Kingpin while the rest grow, then harvest); Veteran, Echo and Grudge; a gutter build (Gutter pin); "let them cross" with Runaway, Runner and Fuse (under-supported); selling with Furnace (thin).
- **Rules every pitch has to live with:** one of each pin and power counts per ball; Mult has no stop; only a game's first miss grows the board (10 December); pins cap at 32 (64 with Quick growth, 81 Glass, 128 beside a Tall pin); bosses can cap Mult at 3 (Low ceiling), halve it (Flat rate), or tax a plan (Steep toll, Gutter fine, Pickpocket, Single count, Early close).
- **Josh's own numbers** (`josh-piece-stats-2026-12-09.txt`): the pieces he buys are ones that work in any rack (Lantern 40 bought, Quick growth 30, Head start 26, Twin 17). The narrow pieces get offered and passed over: Bumper bought 1 of 58, Crowd 1 of 52, Untouched 6 of 103, Runner 9 of 50. Echo was bought 2 of 3, Pennant 6 of 11, Tall 7 of 7, Fuse 7 of 10: when a rule-changer shows up, he takes it. Savings, Gutter pin, Sleeper and Harvest bell were never bought.

What that says for a rare: it has to be worth reorganising the rack around, and a player has to read in one line what it changes.

---

## Designer A: the scorekeeper

*Voice: numbers first. Every pitch names the line in `scoreAdv` it touches and the number that stops it.*

The strike build and the hold build both get their Mult from one place: strikes. I'm changing what earns Mult, and what a strike is.

### A1. Pocket (rare power, $8)
- **Rule:** "Knock down only this pin: it counts as a strike. Three times a game."
- **Strategy:** pivots the Anchor wall and Kingpin into strike Mult. Put Pocket on the Kingpin: one lone hit pays the standing pins' value (Kingpin) and the strike's Mult on top of it, and the board stays up and keeps growing. That's the Kingpin Josh wanted and never got: STATE says it ended up as a +9 opener on ball 1.
- **Combos:** Kingpin, Anchor, Slow, Lane bell, Strike chain, Trophy (counts strikes), Strike night, Crown (only if the Pocket pin is a Crown on the red-line rows).
- **How it breaks:** Kingpin L3 (cap 80) × strike Mult 2 + Lane bell + Strike chain, three balls a game, with a wall that never gets knocked down. Lone hits on the front pin are easy.
- **Cap:** three a game (pips, like Seed). A Pocket strike gets no first-frame bonus (no ×4 on ball 1), and Home rack, Seed and Rebound don't fire (nothing was cleared). Low ceiling and Pin quota (a ball under 3 pins scores nothing) both stop it cold.
- **Hook:** the `strike` const in `scoreAdv`: `|| fell.length===1 && pc(fell[0],'pocket') && ctx.pocketLeft>0`; pass `ctx.strike=false` into `advance()` for a Pocket strike so the refill gear doesn't fire; `g.pocket` counter in `resolve`, reset per game. Add `pocket` to `POWERS`, `PWCODE` and `TRACK`.

### A2. No-tap (rare gear, $10)
- **Rule:** "Knock down every pin but one: it counts as a strike. Replaces Short strike."
- **Strategy:** the strike build gets to keep one pin. Leave an Anchor or a Glass pin standing on every strike so it grows all game, then take it with a real strike at the end. Josh asked for this himself on 2 December ("a strike with fewer than ten pins should count"). Nine-pin no-tap is a real league format.
- **Combos:** Anchor, Glass, Tall (the pin left standing reaches 128), Lantern on the kept pin, Lane bell, Strike chain, Crown, Trophy, Burner.
- **How it breaks:** Josh already strikes 3 to 5 balls a game late. With a pin to spare, nearly every ball becomes a strike and Strike chain runs to +3 every ball.
- **Cap:** at least 5 pins must fall; a no-tap strike gets no first-frame bonus; Home rack and Seed only fire on a full clear. One Side and Bolted rack still punish it.
- **Hook:** the `strike` const in `scoreAdv`: `|| gear.notap && left.length===1 && fell.length>=5`; a `strikeFull` flag for the first-frame bonus and the refill gear in `advance()`. Mutually exclusive with `backrow`, like Light and Heavy pins.

### A3. Open frame pin (rare, $7)
- **Rule:** "When it falls: +1 Mult for each frame this game that wasn't a strike, up to +5. A strike sets it back to 0."
- **Strategy:** a Mult engine for builds that don't strike. STATE: "a run without a multiplier dies at level 3", and the hold build gets its Mult from strikes it doesn't want to throw. Now not striking is the plan.
- **Combos:** Anchor, Kingpin, Ringer, Rent, Heavy pins (fewer accidental strikes), Slow, Untouched, Gap pair, Row sweep.
- **How it breaks:** from frame 6 on, any ball that knocks it down is +5, and it comes back to be hit again.
- **Cap:** +5; a strike resets it, so a strike now costs you something. Low ceiling and Flat rate trim it.
- **Hook:** `g.open` counted in `resolve` (non-strike balls), cleared on a strike; read in `famMult`.

### A4. Prize fund pin (rare, $8) — new strategy: the bank
- **Rule:** "When it falls: +1 Mult for every $5 you have, up to +5."
- **Strategy:** new. Hoard cash instead of spending it. Every buy now costs Mult, so the shop becomes a real trade-off, which Josh asked for back on 21 November. Savings, Fare and finishing early ($1 a ball left) were thin because cash only bought pieces. Now cash scores.
- **Combos:** Savings pin, Fare, finishing in few frames, Furnace and Trade-in (selling raises cash), the prize counter (free pieces to sell).
- **How it breaks:** $25 in the bank is +5 on every ball that knocks it down, in every game.
- **Cap:** +5; one Prize fund counts. The bank builds slowly, so it's weak in level 1, which is the Balatro shape Josh wants (early pieces build the base, later ones multiply).
- **Hook:** `famMult`: `m += Math.min(5, Math.floor(run.cash/5))` when it falls.

### A5. Breakaway pin (rare, $8)
- **Rule:** "While it stands, pins that cross the red line cost nothing, and each one adds +1 Mult to your next frame, up to +4."
- **Strategy:** "let them cross" gets a hub. Crossing stops being a cost and becomes a Mult battery: let the Runners go, then cash the battery on a big ball.
- **Combos:** Runner, Rush, Grudge (counts every crossing), Runaway (still gains its value), Fuse (doubles the board as it goes), Slow ×3 on the Breakaway itself (it never advances, so it never crosses), Catch net and Deep net become spare.
- **How it breaks:** Rush plus five Runners: four crossings a ball, +4 every frame, no cost.
- **Cap:** +4 banked; the bank is spent on the next frame whatever it scores; a crossed pin still comes back worth 1 (it gives up its growth); Steep toll still charges (bosses win over pieces). If the Breakaway itself crosses, it costs as usual.
- **Hook:** `advance()` costs: zero when a kept pin is a Breakaway; `g.bank += broke.length` after `famBroke`; `scoreAdv` adds `ctx.bank` to `up`; cleared after the next ball.

### A6. Gallery pin (rare, $8)
- **Rule:** "While it stands, everything that pays for pins left standing pays twice."
- **Strategy:** the hold build's harvest stops depending on a strike. Rent, Crowd, Shield saves, Savings, Untouched and the Kingpin's payout (the standing pins' value) all double.
- **Combos:** Kingpin, Rent, Crowd, Untouched, Savings, Shield, Anchor, Ringer.
- **How it breaks:** Kingpin L3 at 80 becomes 160, every lone hit.
- **Cap:** Kingpin's limit doubles but stops there; Savings still stops at its $ a game; Single count wipes it.
- **Hook:** a `gal` factor in `scoreAdv` applied to the Rent, Crowd, Shield and Kingpin (`o.king`) blocks and the Savings count.

### A7. Forfeit pin (rare, $7) — new strategy: the short rack
- **Rule:** "When it falls, it's out for the game. From then on, each frame: +1 Mult for every pin out for the game, up to +4."
- **Strategy:** new. Play with fewer pins. A board of six is easier to strike and easier to read, and pays Mult every ball. The Burner (already "out for the game") becomes the start of a plan instead of a one-off.
- **Combos:** Burner, Rake (also out for the game), Sit-out pin (the starter below), Home rack (a smaller full triangle), Lane bell, Strike chain, Landslide does worse (needs 6 to fall).
- **How it breaks:** five Burners plus Forfeit: a four-pin board, strikes every ball, +4 standing Mult.
- **Cap:** +4. Fewer pins means fewer points before Mult, which is the price. Pin quota (fewer than 3 down scores nothing) is the boss that tests it.
- **Hook:** add Forfeit to `g.burnt` in `famAfter`, as Burner; `scoreAdv` adds `Math.min(4, g.burnt.size)` to `up` once the Forfeit is out.

### A8. Trade-in pin (rare, $7)
- **Rule:** "When it falls: +1 Mult for each piece you've sold since your last boss, up to +6."
- **Strategy:** selling gets a payoff that isn't Furnace's slow value. Buy cheap, sell, and the Mult goes up each shop. Balatro's Campfire.
- **Combos:** Furnace, cheap powers (Slow $3, Fare $3), Reroll, the prize counter (sell the prize), Receipt (the starter below), Prize fund (pulls the other way: selling for cash vs keeping it).
- **How it breaks:** six sales in the shop before a boss game = +6 every ball of the boss.
- **Cap:** +6, back to 0 after each boss. Each sale loses money (half price back), so the Mult costs cash.
- **Hook:** `famSold()` already runs on every sale: add `run.soldLv++`; clear it where the boss win is paid; read in `famMult`.

### A9. Handicap pin (rare) — cut by me before the merge
- "When it falls: +1 Mult for every 20% you're behind the target." Behind compared to what? Behind needs a pace line the game doesn't show. Unreadable in one line. Dropped.

---

## Designer B: the deck builder

*Voice: Balatro lineage. Which joker is this, what does it copy or retrigger, and where's the moment you look at your rack and see a new run.*

The pieces Josh buys are the ones that are good anywhere. A rare should be good *only if* you rebuild around it, and then very good.

### B1. Doubles pin (rare, $9) — the retrigger
- **Rule:** "When it falls, the best other pin rule that paid this frame pays again. Not rare pins."
- **Strategy:** score twice, aimed. Fall with a Huddle hub for its Mult twice, with an Echo for three counts, with a Ringer for the standing pins twice. Doubles makes "one of each pin counts" the thing you play around.
- **Combos:** Huddle, Echo, Ringer, Target, Landslide, Fading, Crowd, Bomb (a blast's bonus), Veteran.
- **How it breaks:** Pennant +3 → +6 every game; Trophy +6 → +12.
- **Cap:** never repeats a rare (Pennant, Furnace, Runaway, these rares); one Doubles counts; Single count shuts it off.
- **Hook:** in `scoreAdv` after `paid` and `xs` are built: pick the biggest entry whose source pin is common or uncommon and fell this ball; add its `n` again to `pts` or `up`. The lane already draws from `paid`, so the repeat can show as a second pop.

### B2. Stand-in pin (rare, $9) — the copy
- **Rule:** "Each game, it plays as a copy of your highest-level pin. Both count."
- **Strategy:** level one pin to L3, and the Stand-in is a second one, breaking "one of each counts" for that type. Two Huddle hubs, two Crowns, two Kingpins.
- **Combos:** anything levelled: Huddle, Crown, Echo, Ringer, Kingpin, Target, Twin, Veteran.
- **How it breaks:** copying a levelled Crown: two +3s on every red-line strike.
- **Cap:** never copies a rare; ties go to the dearer pin; its card shows "Now: Huddle L3", so it's never a guess.
- **Hook:** the largest of the set. At game start set `item.as={t,lv}`; rules that read `p.item.t` need a `typeOf(it)`; `bestOf` for that type sums the top two instead of taking one. Or, cheaper: swap the item's `t` and `lv` at game start and restore at game end, with `saveRun` writing the original.

### B3. Understudy pin (rare, $8) — copying powers
- **Rule:** "Has the powers of the pin next to it with the most powers, as well as its own."
- **Strategy:** put three Lanterns, three Quick growths or three Head starts on one pin, then stand an Understudy beside it: two copies for one set of powers. This was the Mirror pitch of 1 December, built then as a value copy instead.
- **Combos:** Lantern, Quick growth, Slow, Shield, Bomb, Pull back, Huddle (gathers pins around it).
- **How it breaks:** borrowing three Quick growths (Growth 5) on top of its own three: Growth 8, at 64 in two frames.
- **Cap:** borrows only while they stand next to each other; Spark and Untouched still count once a ball.
- **Hook:** a per-ball `p.borrow` map set at the start of each ball from the board; `pc(p,k)` adds it. Every rule reads powers through `pc`, so one change covers them all.

### B4. Legacy pin (rare, $8) — the rack-wide Veteran
- **Rule:** "Pins that fall next to it come back worth 1 more for the rest of the run, up to 4."
- **Strategy:** Veteran's rule spreads over the rack. The Veteran, Echo and Grudge run stops being three pins and becomes the whole rack climbing. Hit the cluster around it every time.
- **Combos:** Huddle (gathers returns around it), Echo, Twin, Veteran (stacks to its own cap), Bomb.
- **How it breaks:** by level 3 every pin comes back at 4: a strike is 40 before Mult.
- **Cap:** 4 (one Head start's worth); only pins within one pin spacing; a pin with Head start keeps the higher of the two.
- **Hook:** `famAfter`: for each fell pin within `famReach` of a fell Legacy, `item.base=Math.min(4,(item.base||1)+1)`; `startV(item)` uses `Math.max(startV, item.base)`. `item.base` must go through `saveRun`/`loadRun` (`npm run save-test`).

### B5. Deadwood pin (rare, $8) — the sacrifice that feeds one pin
- **Rule:** "Each pin that crosses the red line adds its value to this one, up to 128."
- **Strategy:** new branch: one giant pin. Feed it the pins you let cross, then knock it down on the biggest Mult you can find. "Let them cross" turns from a cost into a transfer.
- **Combos:** Breakaway (crossings free and Mult banked), Runner, Rush, Slow ×3 or Shield on the Deadwood itself, Pocket on it (one lone hit, a 128-pin strike), Tall, Echo next to it.
- **How it breaks:** a 128 pin × a stacked Mult is a whole late target on one ball.
- **Cap:** 128; crossings still cost unless something else waives them, so you pay points now for value later; Pickpocket drops it to 1 after each ball (the boss already aimed at "one big pin").
- **Hook:** `advance()` after `broke` is known: each kept Deadwood `v=Math.min(128, v+sum(broke.v))`; `famCap` 128 for it.

### B6. Channel pin (rare, $7) — misses that pay
- **Rule:** "While it stands, each gutter ball adds +2 Mult to your next frame that knocks pins down, up to +6."
- **Strategy:** the gutter build after the 10 December rule. A miss no longer grows the board (after the first), so a gutter is now a frame spent for Mult: Balatro's discard-for-power. The trade is clear: frames for Mult.
- **Combos:** Gutter pin (its gutter ball scores and charges the battery), Edge pin (the starter below), Overtime (12 frames, more to spend), Lane bell, Encore.
- **How it breaks:** the gutter loop comes back as gutter, gutter, gutter, strike at +6.
- **Cap:** +6; a ball at most three gutters' worth; Gutter fine charges each miss; Early close takes three frames away. The bot's loop plan is the test (`docs/design/difficulty/`).
- **Hook:** `resolve`: on a ball with nothing down and `ctx.gutter`, `g.chan=Math.min(6,g.chan+2)` if a Channel stands; `scoreAdv` adds `ctx.chan` to `up` when `fell.length`, then clears it.

### B7. Re-spot pin (rare, $9)
- **Rule:** "Once a game, after a strike it falls in, pins come back where they stood, worth what they fell at."
- **Strategy:** a strike that doesn't reset. Ripen the board, strike it, and the same board is back for a second strike. The catch: it's back where it stood, which means at the red line, so you have to strike again or lose them.
- **Combos:** Anchor wall, Lantern, Hothouse, Crown (pins on the red-line rows), Close strike, Lane bell, Strike chain (a 2nd strike in a row).
- **How it breaks:** two strikes on a ripe board in a row: 300+ points twice.
- **Cap:** once a game; the pins don't grow on the frame they come back; Re-spot beats Home rack and Rebound when both would fire.
- **Hook:** `advance()`: when `strike` and a fell Re-spot and `!ctx.respotUsed`: `fresh=fell.map(p=>mkPin(p.c,p.k,p.v,p.item))`, skipping `refill`; flag in `g`.

### B8. Heirloom (rare power, $6)
- **Rule:** "Sell the pin this is on: its other powers move to a pin you pick, and that pin goes up a level."
- **Strategy:** selling as building. Selling a pin is a way to level another without waiting for a copy in the shop.
- **Combos:** Furnace, Trade-in, any pin type you want levelled, cheap common pins as Heirloom carriers.
- **How it breaks:** a fast route to L3 on a rare.
- **Cap:** no level for rares; the power itself is spent.
- **Hook:** the sell handler on a pin card; a pick step (drop the rings on a pin, as moving a power works now).

### B9. Wild pin (rare) — cut by me before the merge
- "Counts as every pin type." Already turned down on 1 December: type rules touch growth, advance, returns and scoring at once. Still true.

---

## Designer C: the league bowler

*Voice: what happens on a real lane, Saturday night league. A rule should feel like bowling, not like a spreadsheet.*

Real bowling has two balls a frame, spares, splits, the tenth frame and the rake. The game has a lane that keeps coming at you. I'm bringing the rest of the alley in.

### C1. Spare marks (rare gear, $9) — new strategy: spares
- **Rule:** "Knock down every pin your last frame left standing: a spare. +1 Mult for each, up to +4."
- **Strategy:** new. A two-ball rhythm. Frame one takes a big chunk and leaves a few; frame two picks up the leave for Mult. The leave is marked on the lane (a faint ring), so it's never a guess. Pins that came back at the back aren't part of the leave.
- **Combos:** Landslide (a big first ball), Bomb, Pull back (bunches the leave), Gap pair (a split pickup), Echo, Target, Pickup pin (the starter below).
- **How it breaks:** a leave of four, picked up every other frame: +4 on half the balls.
- **Cap:** +4; needs a leave of 2 or more; a strike that clears it isn't a spare (it's a strike); Shuffle moves the leave around.
- **Hook:** `resolve`: store `g.leave` (items left standing after each ball); next ball, if every leave item is in `fell` and `!strike`, `up += Math.min(4, leave.size)`. Lane marker in the draw code.

### C2. Fill ball (rare gear, $9)
- **Rule:** "A strike on your last frame gives you one more. Up to two more a game."
- **Strategy:** the tenth frame. Build all game to one finish: hold the board, strike it on frame 10, and keep going. A losing game can be saved late, and Josh judges games by frames left, so this makes a close game possible.
- **Combos:** Encore (late frames count again), Harvest bell (+4 on the last two frames), Late harvest, Sleeper, Anchor, Overtime.
- **How it breaks:** Harvest bell + Encore on three last balls.
- **Cap:** two extra a game; Early close ends the game after frame 7 and the fill never comes.
- **Hook:** `ballsLeftMax()` adds `g.fill`; `resolve` sets `g.fill++` on a strike on the last ball while `g.fill<2`.

### C3. Clean sweep pin (rare, $8)
- **Rule:** "Once a game, when it falls, every standing pin falls too. It doesn't count as a strike."
- **Strategy:** the Anchor wall's cash-out. Today the wall needs a perfect strike to harvest; now you pick the frame. Grow everything, then take it all.
- **Combos:** Anchor, Tall, Lantern, Hothouse, Echo, Encore (frame 8+: everything counts again), Landslide (+Mult with 5 or more).
- **How it breaks:** Encore plus Clean sweep on frame 8, with a wall at 32: 640 points before Mult.
- **Cap:** once a game and never a strike (no strike Mult, no refill gear); Sweep bar and Early close spoil the timing.
- **Hook:** `resolve`, before `scoreAdv`: if a Clean sweep fell and `!g.swept`, set `down=true` on every standing pin and pass `ctx.noStrike`.

### C4. Rake pin (rare, $8) — reverse advance
- **Rule:** "When it falls, every standing pin goes back to the back row, keeping its value. Then it's out for the game."
- **Strategy:** the board goes back the other way. The ripen plan gets a second run at the lane: pins reach their caps (64 with Quick growth, 81 Glass, 128 by a Tall pin) without crossing.
- **Combos:** Tall, Glass, Quick growth, Lantern, Hothouse (pays again as they come up), Kingpin, Clean sweep, Forfeit (it's out for the game too).
- **How it breaks:** every pin at its cap by frame 8.
- **Cap:** once a game (it's out); pins raked back don't grow that frame; Sweep bar does the opposite (resets values), and Cold lane caps growth.
- **Hook:** `advance()` already has Pull back (`pulled`, `TUNE.pullRows`): a fell Rake pulls every standing pin with rows = `LK()`; add it to `g.burnt` like a Burner.

### C5. Messenger pin (rare, $8) — new strategy: pin action
- **Rule:** "Pins it knocks down score its value, if that's more than theirs. Up to 3 a frame."
- **Strategy:** new. Pin action. Ripen one pin and fire it into the others. Light pins and the Bumper pin finally have a payoff. (A messenger is the pin that flies across the deck and takes out a corner pin.)
- **Combos:** Light pins, Bumper pin, Quick growth or Head start on the Messenger, Lantern beside it, Glass (falls to any touch), Bomb.
- **How it breaks:** a 64 Messenger knocking 3 pins: 192 extra.
- **Cap:** 3 pins a frame; Heavy pins and Bolted rack make it miss.
- **Hook:** in `stepSim` where a pin fells a pin (`p.by='pin'`), also record `p.byPin=q`; in `scoreAdv` raise each such pin's `v` to the Messenger's before `pts` is summed (up to 3).

### C6. Foul line pin (rare, $7)
- **Rule:** "While it stands, pins knocked down on the red-line row score three times. Pins that cross cost three times."
- **Strategy:** the red line as the payout. Hold pins right on the line, then take them there. Every frame you wait is a bigger bet.
- **Combos:** Last stand (waits on the line), Hothouse, Crown, Close strike, Fare, Slow, Catch net and Deep net (to cover a slip).
- **How it breaks:** Last stand plus Hothouse: a full red-line row at 32 each, ×3.
- **Cap:** the ×3 cost on a slip; Steep toll makes it ×9 (that's the boss doing its job); one Foul line counts.
- **Hook:** `scoreAdv`: pins with `k===LK()` in `fell` add `2*v` more; `advance()` costs ×3 while one stands.

### C7. Ball return pin (rare) — moved down to a common in the merge
- "Crossing the red line, it costs nothing and comes back worth half." Too small to be a rare; it's the starter for the crossing plan (below).

### C8. Brooklyn pin (rare) — cut by me before the merge
- "A ball that crosses to the wrong side still counts its strike Mult." Reads as a change to the throw, and the throw's feel is off limits.

---

## The merge

### What changed in the merge
- **Kept 22 rares.** A9 (Handicap), B9 (Wild) and C8 (Brooklyn) cut by their own designers. C7 (Ball return) moved down to a common starter.
- **Stand-in and Understudy both copy.** Both are kept: one copies a pin's type, the other its powers, and they make different racks. Model one at a time.
- **Breakaway and Deadwood both work on crossings.** Both kept: Breakaway makes crossing cheap and banks Mult, Deadwood turns crossings into one big pin. Together they are the full "let them cross" build.
- **Pocket and No-tap both change what a strike is.** Both kept: Pocket is a lone hit (the Kingpin plan), No-tap is nine down (the strike plan).
- **Gear or power instead of a pin**, where a pin's position would only get in the way: Pocket and Heirloom are powers (they belong *on* a pin, the Kingpin especially), No-tap, Fill ball and Spare marks are gear (rules for the whole lane). The other 17 are pins.
- **Bosses beat pieces.** Where a rare waives a cost or raises Mult, the boss rule still applies (Steep toll, Low ceiling, Flat rate, Single count). Josh's balance direction: no plan wins every time.

### The rares by strategy

| Strategy | Rares | Bosses that test it |
|---|---|---|
| First-ball strike Mult | No-tap, Fill ball, Re-spot | Bolted rack, One side, Low ceiling |
| Anchor wall + Kingpin | Pocket (power), Clean sweep, Gallery, Open frame, Rake | Pickpocket, Pin quota, Sweep bar, Single count |
| Veteran, Echo, Grudge (run scaling, score twice) | Legacy, Doubles, Stand-in, Understudy | Single count, Shuffle |
| Gutter | Channel | Gutter fine, Early close |
| Let them cross | Breakaway, Deadwood, Foul line | Steep toll, Short line |
| Selling, Furnace | Trade-in, Heirloom (power) | (none aimed: it's a shop plan) |
| **New: the bank** | Prize fund | Flat rate, Low ceiling |
| **New: spares** | Spare marks | Shuffle, Pin quota |
| **New: the short rack** | Forfeit | Pin quota |
| **New: pin action** | Messenger | Heavy pins (gear), Bolted rack |
| **New: one big pin** (a branch of crossing) | Deadwood, Rake | Pickpocket, Cold lane |

All 22 in one list, by type and price:
- **Pins (17):** Open frame $7, Prize fund $8, Breakaway $8, Gallery $8, Forfeit $7, Trade-in $7, Doubles $9, Stand-in $9, Understudy $8, Legacy $8, Deadwood $8, Channel $7, Re-spot $9, Clean sweep $8, Rake $8, Messenger $8, Foul line $7.
- **Powers (2):** Pocket $8, Heirloom $6.
- **Gear (3):** No-tap $10, Fill ball $9, Spare marks $9.

### Common starters: one per strategy

A starter is cheap, common and good in level 1, and it points at the rare without needing it. Where an existing common already does the job, that's the starter.

| Strategy | Starter (common) | Rule | Why it starts the plan |
|---|---|---|---|
| First-ball strike Mult | **Leadoff pin** (new, $4) | "Knocked down on a game's first frame: +1 Mult. +2 if that frame is a strike." | Pays for the strike opener from game 1, before Lane bell or Crowns show up. |
| Anchor wall + Kingpin | **Bench pin** (new, $4) | "Doesn't advance in a game's first three frames." | An Anchor for the first part of the game only: teaches "hold some pins back" at common odds. |
| Veteran, Echo, Grudge | **Rookie pin** (new, $4) | "Each time it falls, it comes back worth 1 more, for the rest of the game, up to 6." | A Veteran that resets each game: the scaling idea, small enough for a common. |
| Gutter | **Edge pin** (new, $4) | "On a gutter ball, it falls and scores its own value." | Makes the game's first miss (the only one that grows the board) worth a point and introduces the Gutter pin's idea. |
| Let them cross | **Ball return pin** (from C7, $5) | "Crossing the red line, it costs nothing and comes back worth half." | One pin you can let go on purpose; Runner on it is the first taste of the crossing plan. |
| Selling, Furnace | **Receipt** (new common power, $2) | "Sells for what you paid." | Selling stops losing money on one piece, so buying to sell is something a new player tries. |
| The bank | **Savings pin** (existing common) | (as today) | Already the cash-from-standing pin. Josh has never bought it: a Prize fund in the shop gives it a reason. |
| Spares | **Pickup pin** (new, $4) | "Left standing by one frame and knocked down by the next: +1 Mult." | The two-ball rhythm on one pin. |
| The short rack | **Sit-out pin** (new, $4) | "Sits out a game's first three frames, then comes back at the back worth 4." | A seven-pin board for the first frames; easier opening strikes. Burner (uncommon) is the next piece. |
| Pin action | **Kickback** (common power; it's in the code as `kick`, not offered now) | "When this pin falls, it flies off harder." | Makes pin-on-pin knocks a choice; Light pins is the gear that follows. |
| One big pin | **Tall pin** (existing, uncommon) or Quick growth | (as today) | No new common needed: the big pin already starts with Tall and Quick growth. |

Rule for every new piece above: add it to `STARTER` or `TRACK` (`npm run progress-test` checks every piece is in one of them).

---

## The shortlist: the ten to model first

Ranked by how much a run changes when the piece shows up, against what it costs to build and whether the bots can play it. Several are a few lines in `scoreAdv` or `advance()`.

1. **Pocket** (rare power: a lone hit on this pin counts as a strike, three a game). Turns the Kingpin into the plan it was meant to be and joins the two strongest plans (hold and strike) in one piece. One line in the strike check. The bots already have a lone-hit kit (`?kit=lone`).
2. **Breakaway pin** (while it stands, crossings cost nothing and bank +1 Mult each, up to +4). "Let them cross" is the strategy Josh named as under-supported; this is its hub. One change to the costs in `advance()`. Bot: a Runner + Rush plan.
3. **No-tap** (rare gear: all but one pin down counts as a strike). Josh's own idea from 2 December. A strike build that keeps one ripening pin is a new shape of the plan he plays most. One line in the strike check.
4. **Clean sweep pin** (once a game, everything standing falls with it, not a strike). The Anchor wall can cash out when it chooses, so the wall doesn't need a perfect strike. A few lines in `resolve`. Bot: the wall plan.
5. **Prize fund pin** (+1 Mult per $5 held, up to +5). A new strategy for one line in `famMult`, and it makes every shop a real choice (spend or bank). The bots need a "hoard" shopping rule, which is simple.
6. **Forfeit pin** (out for the game when it falls; +1 Mult a frame per pin out, up to +4). A new strategy on top of the Burner's existing out-for-the-game set. A few lines. Bot: a Burner rack.
7. **Doubles pin** (the best other common or uncommon rule that paid pays again). The Balatro retrigger moment for the Echo, Huddle and Ringer runs; the lane already draws `paid`, so the second pop is cheap.
8. **Channel pin** (each gutter ball banks +2 Mult for the next hit, up to +6). The gutter build after the 10 December miss rule, and the test of whether that rule holds: the loop plan bot from `docs/design/difficulty/` can play it straight away.
9. **Spare marks** (rare gear: pick up the last frame's leave for +1 Mult each, up to +4). The strongest of the new strategies on bowling feel, but more to build (store the leave, mark it on the lane) and the bots need a "pick up the leave" aim. Josh can judge it before the bots can.
10. **Deadwood pin** (each crossing adds its value to this pin, up to 128). Pairs with Breakaway into a full crossing build and opens the one-big-pin plan. A few lines in `advance()`.

Next in line: **Rake** (reverse advance; reuses Pull back's code), **Open frame** (Mult for the hold build, but Pocket does that job more interestingly), **Re-spot**, **Fill ball**. Last: **Stand-in** (biggest code change), **Heirloom** and **Trade-in** (shop behaviour the bots can't model; Josh has to play them).

What the model should report for each: win rate and balls used per won game by level (Josh's measure, `docs/design/difficulty/README.md`), for the plan built around the rare against the same plan without it, on the same seeds; plus whether any plan with the rare finishes level 6 in three balls or fewer (the sign of a solved loop).
