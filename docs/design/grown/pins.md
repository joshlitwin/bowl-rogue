# Growth pins: reworking every pin for a growth game (10 December, late)

Josh, 22:08: rework the pins around "the tension between letting pins build up and deciding when to knock them down", then build a pins-only game on it. 22:14: "Growth is the game, not Mult." 22:16: "I think Mult was a big mistake! Let's rework back to a Growth focused game. And we can change the way points are called out and scored after each frame."

So this plan has **no Mult**. A ball scores the worth of the pins it knocks down, plus what pins add. Each piece changes growth or harvests grown pins. This is a design only: nothing was built or bot-tested. Pin rules are from `labs/pair-pins/index.html` (`PINS`, `POWERS`) and `labs/advancing-ten-pin/index.html` (the 12 rares, Bench, Rookie, Edge).

## 1. The principle

**A pin's worth is earned by standing, and the score is the worth you knock down.** Every piece changes one of seven things:
- how fast pins grow
- which pins grow
- how far they can grow (the limit)
- what a returning pin is worth
- where pins stand and move
- how grown pins survive the red line
- how well you harvest them

A first-ball strike knocks down ten pins worth 1. The big ball is the one that harvests a board you let grow.

**"Grown" means worth**: the number already drawn over every pin on the lane. No new text is needed.
- **Worth, not rows advanced.** Rows have no label. Slow, Anchor and Bench pins hardly advance at all. The head-pin spot starts three rows in, so a pin there would count as grown before the first ball (the leak Crown had). For a plain pin, worth and rows agree anyway: 1 on the back row, 16 on the red-line row four balls later. A pin is fully grown just as it is about to cross. That is the moment of tension Josh described.
- **Worth, not balls stood.** Balls stood isn't visible, and it would need a counter on every pin.
- **Worth is also the points.** A grown pin is worth more in score and in what other pins do with it, so there is one number to watch.

**Rules that hold for the whole game** (each pin's card states its own numbers, so a player never reads these as rules):
- **Return worth stops at 8.** This covers any rule that sets what a returning pin is worth without the pin having grown: Head start, Huddle, Landslide, Veteran, Rookie, Legacy, Furnace and the strike. Rules that pass on worth a pin actually grew (Twin, Breakaway) go up to 16. Where two apply, the higher one counts and Legacy's +N adds on top, never past the stop.
- **A pin grows at most twice in a frame.** "Grows once more" (Target, Burner, Sleeper, Open frame, Spark's old job) adds one extra growth however many rules ask for it. Fuse's ×2/×3/×4 is separate and still stops at the pin's limit.
- **Unchanged:** only a game's first miss grows the board, a pin that crosses costs its worth, and the plain limit is 32.

**The strike without Mult.** Choose one (the first is recommended):
- **Strike seeds the board (recommended):** after a strike, the ten pins come back worth 2, not 1. It is a growth reward. It is worth most mid-game, when you need to regrow, and least on ball 1. A first-ball strike scores 10 and seeds a board that was going to be worth 2 after one ball anyway.
- **Strike counts the biggest pin twice:** the most valuable pin that fell scores again. This rewards a strike on a grown board only.
- **Strike counts every pin twice:** today's ×2 under another name. Not recommended, because it is Mult.

## 2. Every pin

Tiers: c common, u uncommon, r rare. L2 and L3 follow the game's pattern: a bigger number, or a reach of "next to it", then "within 1½ spaces", then "within 2 spaces". Prices are today's unless marked.

Growth roles:
- **Speed:** how fast it grows
- **Which:** which pins grow
- **Limit:** how far it can grow
- **Return:** what a returning pin is worth
- **Place:** where pins stand and move
- **Red line:** surviving the line
- **Harvest:** scoring grown pins

### The ten former powers

| Pin | Tier, price | Verdict | Rule at L1 (the card) | L2 / L3 | Role |
|---|---|---|---|---|---|
| Lantern | c $5 | Keep | While it stands, pins next to it get Growth +1. | Within 1½ / 2 spaces | Which, speed |
| Quick growth | c $4 | Keep | Growth +1 (2 → 3), and it can grow to 64. | Growth +2 / +3 | Speed, limit |
| Head start | **u** $5 | Rework (was 4/8/16, common) | Comes back worth 4, not 1, each game and each time it's set back up. | Worth 6 / 8 | Return. This was the loop's seed, so its top level is now 8 |
| Slow | c $3 | Keep | Advances only every 2nd frame. Still grows every frame. | Every 3rd / never | Place |
| Spark | — | **Merge into Target** | (Its "hit it early" job moves to Target, as growth.) | — | — |
| Fare | c $3 | Keep | Knocked down on the red-line row: +$1. All Fares together: up to $3 a game. | $2 / $3 | Harvest (a pin that grew) |
| Bomb | c $5 | Keep | When it falls, pins next to it fall too and count 1½ times their value. | Within 1½ / 2 spaces | Harvest |
| Shield | c $4 | Rework (the +1 Mult goes) | Stands through 1 hit. When it does, it scores 3 times its value. Refills each game and when it comes back. | 2 / 3 hits | Red line, harvest |
| Rent | c $4 | Rework (adds crossing free, as `dead-pieces.md` suggested) | Left standing while others fall: half its value in points, at least +5. Crosses the red line free. | All its value / 1½ times | Red line, harvest |
| Pull back | c $4 | Keep | When it falls, standing pins next to it go back two rows. | Within 1½ / 2 spaces | Place (lets grown pins keep growing) |

### The Pair lab's pins

| Pin | Tier, price | Verdict | Rule at L1 (the card) | L2 / L3 | Role |
|---|---|---|---|---|---|
| Plain | — | Keep | Doubles each frame it's left standing (Growth 2), up to 32. | — | The base |
| Runner | c $6 | Keep | Advances two rows a frame. Growth 4, up to 32. | Growth 5 / 6 | Speed, place |
| Anchor | u $5 | Keep | Never advances. Growth 2, up to 32. | Growth 3 / 4 | Place |
| Glass | u $6 | Keep | Growth 3, up to 81. Falls if any pin touches it. | Growth 4 / 5 | Speed, limit |
| Huddle | c $4 | **Rework** (Mult out) | Fallen pins come back around it, worth 2. | Worth 3 / 4 | Return, place (a cluster for Bomb and Echo) |
| Crown | u $7 | **Rework** (Mult out) | On a strike, if it's worth 16 or more, it scores 3 times its value. | 4 / 5 times | Harvest (strike a grown board) |
| Bumper | — | **Cut** (offered 58, bought 1; already cut in the game) | — | — | — |
| Kingpin | u $8 | **Rework** (higher limit; comes back on its spot) | Knock down only this pin: standing pins add their value too, up to +60. They stay up, and it comes back on its spot. | Up to +120 / +200 | Harvest without resetting the board |
| Mirror | u $7 | Keep | After each frame, it takes the value of the best pin next to it, if higher. Other Mirrors don't count. | Within 1½ / 2 spaces | Which |
| Twin | c $4 | Rework (limit) | Comes back worth half the best pin that fell with it, up to 8. | Up to 12 / 16 | Return (passes on grown worth) |
| Echo | u $6 | Rework (the L3 +1 Mult goes) | When it falls, fallen pins next to it count again. | Within 1½ / 2 spaces | Harvest |
| Encore | u **$8** | Rework (earlier frames: games now last longer) | Knocked down on frame 7 or later: every pin that fell counts again. | Frame 6 / 5 | Harvest |
| Ringer | c $4 | Rework (the L3 +1 Mult goes) | When it falls, standing pins next to it add their value too. They stay up. | Within 1½ / 2 spaces | Harvest without resetting |
| Sleeper | u $6 | **Rework** (Mult out) | Left standing when pins fall: it grows once more. Up to 32. | Up to 64 / 128 | Speed, limit (patience) |
| Runaway | **u $7** (was r $8) | Keep | When it crosses the red line, you gain its value instead of losing it. | Twice / three times its value | Red line |
| Tall | u $6 | Keep | While it stands, pins next to it can grow past 32, up to 128. | Within 1½ / 2 spaces | Limit |
| Veteran | u $5 | Rework (limit) | Each time it falls, it comes back worth 1 more for the rest of the run, up to 6. | Up to 7 / 8 | Return (run) |
| Trophy | — | **Cut** (Mult for strikes, the thing we're moving away from) | — | — | — |
| Grudge | — | **Merge into Deadwood** (a pin fed by crossings) | — | — | — |
| Pennant | r $9 | **Rework** (Mult out) | Pins next to it get Growth +1 for each boss beaten this run, up to +3. | Within 1½ / 2 spaces | Which, speed (a Lantern that grows over the run) |
| Fuse | u $6 | Keep | Crosses the red line free, and if pins fell that frame, doubles every standing pin, up to its limit. | Triples / quadruples | Speed (whole board) |
| Burner | u $4 | **Rework** (Mult out) | The first time it falls in a game, standing pins within 1½ spaces grow once more. Then it's out for the game. | Within 2 spaces / every standing pin | Speed, once a game |
| Gutter | u $5 | Rework (the L3 +1 Mult goes) | On a gutter ball, it falls and standing pins next to it add their value. | Within 1½ / 2 spaces | Harvest |
| Target | c $5 | **Rework** (Mult out; takes Spark's job) | The ball knocks it down first: standing pins next to it grow once more. | Within 1½ / 2 spaces | Speed (aim) |
| Landslide | u $5 | **Rework** (Mult out) | When it falls with 5 or more other pins, they all come back worth 2. | Worth 3 / 4 | Return (after a harvest) |
| Fading | c $4 | **Rework** (Mult out) | Growth 4, up to 32. After 6 falls it's a plain pin. | Growth 5 / 6 (levelling refreshes its falls, as now) | Speed (cheap, wears out) |
| Furnace | r $8 | Rework (limit) | Starts each game and comes back worth 1. Each pin you sell while you own it adds 2, up to 6. | Up to 7 / 8 | Return (selling) |
| Crowd, Savings | — | Cut (already out of the Pair lab) | — | — | — |

### The 12 rares

| Pin | Tier, price | Verdict | Rule at L1 (the card) | L2 / L3 | Role |
|---|---|---|---|---|---|
| Breakaway | r $8 | **Rework** (Mult out) | While it stands, pins that cross the red line cost nothing and come back worth half what they crossed at, up to 8. | Up to 12 / 16 | Red line, return |
| Prize fund | r $8 | **Rework** (Mult out) | While it stands, every pin can grow 8 past its limit for every $5 you have, up to +32. | Up to +48 / +64 | Limit (money) |
| Forfeit | r $7 | **Rework** (Mult out) | When it falls, it's out for the game. From then on, every pin gets Growth +1 for each pin out for the game, up to +1. | Up to +2 / +3 | Speed (the short rack) |
| Doubles | r $9 | Keep (it now copies points) | When it falls, the best other pin rule that paid this frame pays again. Not rare pins. | Best 2 / best 3 | Harvest |
| Channel | r $7 | **Rework** (Mult out) | While it stands, a game's second miss grows the board too. | Third / fourth miss too | Speed (misses) |
| Deadwood | r $8 | Keep (takes Grudge's place) | While it stands, each pin that crosses the red line adds its value to this one, up to 128. | Twice / three times its value | Limit, red line |
| Re-spot | r $9 | Rework (levels) | Once a game, after a strike it falls in, pins come back where they stood, worth half what they fell at. | Worth what they fell at / twice a game | Harvest twice |
| Legacy | r $8 | Rework (limit 3, was 4) | When it falls, pins that fall next to it come back worth 1 more for the rest of the run, up to 3. | Within 1½ / 2 spaces | Return (run) |
| Messenger | r $8 | Keep | Pins it knocks down score its value, if that's more than theirs. Up to 3 a frame. | Up to 4 / 5 | Harvest (one big pin) |
| Foul line | r $7 | Keep | While it stands, pins knocked down on the red-line row score three times. Pins that cross cost three times. | Four / five times | Red line, harvest |
| Open frame | r $7 | **Rework** (Mult out) | Each frame that isn't a strike, standing pins next to it grow once more. | Within 1½ / 2 spaces | Speed (no strikes) |
| Rake | r $8 | Keep | When it falls, every standing pin goes back to the back row, keeping its value. Then it's out for the game. | Worth twice / three times its value | Place |

### Bench, Rookie, Edge, and the game's two powers

| Pin | Tier, price | Verdict | Rule at L1 (the card) | L2 / L3 | Role |
|---|---|---|---|---|---|
| Bench | c $4 | Keep | Doesn't advance in a game's first three frames. | Four / five | Place |
| Rookie | c $4 | Rework (limit) | Each time it falls, it comes back worth 1 more, for the rest of the game, up to 6. | Up to 7 / 8 | Return (game) |
| Edge | c $4 | Keep | On a gutter ball, it falls and scores its own value. | Twice / three times | Harvest |
| Pocket (rare power in the game) | — | **Cut** | Without Mult, "counts as a strike" means little. Kingpin now does its job, rewarding a lone hit. | — | — |
| Kickback (common power in the game) | c $3 | Keep as a pin | When it falls, it flies off harder and knocks pins down more easily. | (physics; levels as now) | Harvest |

### Where each Mult pin went

| Pin | Became |
|---|---|
| Huddle | Return worth |
| Landslide | Return worth |
| Breakaway | Return worth |
| Target (with Spark) | Extra growth |
| Burner | Extra growth |
| Sleeper | Extra growth |
| Open frame | Extra growth |
| Fading | Speed |
| Forfeit | Speed |
| Pennant | Speed |
| Prize fund | Limit |
| Crown | Harvest |
| Shield, Echo, Ringer, Gutter | Lose only their Mult add |
| Trophy, Bumper, Pocket | Cut |
| Grudge | Merged into Deadwood |

**No Mult pin survives.** A vestige isn't worth keeping: every one we had was either a ball-1 switch or a count shown on a card, and the growth versions use the same counts. What is left of a multiplier is in harvest pins that score a pin's value more than once (Bomb ×1½, Foul line ×3, Crown ×3, Shield ×3, Echo, Encore). Each of these scales with worth, so it pays only on grown pins.

## 3. Build plans (growth alone)

Starting worths are rough: back-row pins start at 1, and the head-pin spot is three rows in.

**1. Lantern orchard** (Lantern, Quick growth, Huddle, Bomb; Tall later)
- **Ball 1:** take the plain pins on the edges and leave the Lantern's cluster. Its neighbours grow at Growth 3, so the cluster goes 3, then 9, then 27.
- **Ball 2:** another edge ball. Fallen pins come back worth 2, around the Huddle and inside the Lantern's reach.
- **Ball 3:** the cluster is at 9 to 27. Throw into the Bomb: the blast counts 1½ times.
- **Ball 4 on:** regrow from worth 2.
- With Tall, the cluster can go past 32. Late game: harvests of 150 to 300.
- **Not a first-ball strike:** that harvests ten 1s and wastes the Lantern's two balls.

**2. Kingpin bank** (Kingpin, Anchor ×2, Rent, Sleeper; Slow)
- Never strike. Anchors and the Sleeper stay put and grow (Sleeper twice a frame while pins fall around it).
- Each ball is a lone hit on the Kingpin, which adds the standing worth (up to 60/120/200). The board stays up, and the Kingpin comes back on its spot.
- Between lone hits, take plain pins before they cross; Rent pays while it stands.
- **Not a first-ball strike:** a strike resets the bank. Ball 1's lone hit pays 9. Ball 4's pays the limit.

**3. Runners crossing** (Runner, Fuse, Runaway, Breakaway; Deadwood)
- Runners reach 16 on the red-line row in two balls, then cross. With Breakaway standing, they cross free and come back worth 8.
- The Runaway pays you its value.
- When the Fuse crosses with pins down that frame, it doubles every standing pin. Harvest on the next ball.
- Deadwood eats every crossing and becomes the 128 pin you finish on.
- **Not a first-ball strike:** a strike fells the runners before they cross, and crossing is where the value comes from.

**4. Big pin** (Tall, Glass, Sleeper, Mirror; Messenger or Echo)
- Grow one or two pins past 32 next to the Tall: Glass at Growth 3 to 81, a Sleeper to 64/128, and a Mirror copying the biggest.
- Aim away from the Glass for two or three balls, since any touch fells it.
- Cash with a Messenger: pins it knocks score its value, up to 3. Or knock the big pin into an Echo.
- **Not a first-ball strike:** the plan is one pin you protect. A strike harvests it at 1.

**5. Short rack** (Forfeit, Burner, Rake, Encore; Bench)
- **Ball 1:** fell the Forfeit and the Burner. Both are out for the game. The rack is eight pins with Growth +1 (plain ×3), and the Burner's neighbours grew once more.
- **Balls 2 to 4:** the board grows ×3 a frame.
- **Ball 4 or 5:** the Rake pulls everything back to the back row with its worth, so it can keep growing.
- **Frame 7:** Encore counts the harvest twice.
- **Not a first-ball strike:** ball 1 is for making the rack short.

**6. Red-line row** (Foul line, Slow, Bench, Pull back; Fare)
- Hold pins on the red-line row: Bench pins don't advance for three frames, and Slow pins advance every second frame. They arrive at 8 to 16.
- Knock them down there for three times their worth (Foul line), plus $ from the Fare. Pull back saves the ones you aren't ready for.
- **Not a first-ball strike:** nothing is on the red-line row yet.

**7. Seedbed: harvest often** (Huddle, Landslide, Legacy, Veteran; Crown)
- This is the strike plan done the growth way. Harvest big balls every two or three frames.
- Pins come back worth 2 to 4: a strike seeds 2, Landslide 2 to 4, Legacy +1 to +3, Veteran up to 6. Regrowth takes two balls, not four.
- A Crown worth 16 at the strike scores three times.
- **Not a first-ball strike:** the seeds come from harvests. The first harvest worth having is ball 3.

## 4. Pairs

**Strong under growth.** One pin carrying both halves does more than two pins apart.
- **Lantern + Tall:** neighbours grow faster and higher. The strongest growth pair, and the one to watch late.
- **Quick growth + Glass:** Growth up to 8 (Glass L3 5 + Quick L3 3), limit 81. Fragility is its cost.
- **Sleeper + Anchor:** never advances, grows twice a frame, to 128. A safe big pin.
- **Runner + Fuse** (Crossing engine): crosses every two or three balls and doubles the board each time. It was the best game-1 pair in the Pair lab bot (+80), and is now the main payoff of plan 3.
- **Anchor + Rent:** a standing bank that pays each ball.
- **Huddle + Bomb** (Cluster bomb): gathers pins worth 2, then blows them up.
- **Glass + Shield** (Safety glass): a fast grower that survives one touch.
- **Target + Lantern:** hit it first, and its neighbours grow at Growth 3 twice.
- **Breakaway + Deadwood:** free crossings that feed a 128 pin.

**Where growth turns exponential, and what caps it.** Growth halves add into one Growth number (2 + Quick + Lanterns + Pennant), and worth multiplies by it every frame. Only the limits (32/64/81/128) stop it.

| Risk | What it does | What caps it |
|---|---|---|
| Head start + Glass, Head start + Quick growth | The Pair lab's solved loops: a pin back at 16 with Growth 5 is at 81 one frame later | Head start's top level is 8, and return worth stops at 8. From 8 at Growth 5 it's 40 → 81: one ball slower. If the bots still flag it, Head start doesn't pair with a speed half (Glass, Quick growth, Fading, Runner), using the existing "These two don't pair" readout |
| Extra growth stacking (Target, Burner, Sleeper, Open frame) on a Growth 8 pin | Each extra growth is ×8 | A pin grows at most twice in a frame |
| Forfeit L3 | Every pin +3 Growth: plain pins at ×5 | Limits; you lose three pins for the game to get it |
| Pennant L3 + Lantern + Quick growth | Growth 9; with a Tall, 128 in three balls | Tall's reach; Pennant needs three bosses beaten |
| Prize fund | Every pin can grow to 96 | Holding $25 means not buying; the Prize fund must stand |
| Fuse L3 on a Runner | ×4 the board every two or three balls | Limits; the Fuse comes back worth 1 and has to grow again |
| Re-spot L3 | Three harvests of one grown board | L1 brings pins back at half; three times was cut to twice |
| Kingpin + Anchors | The board never resets, and every ball's lone hit pays | Kingpin's limit (60/120/200). It is the loop to check first if the Kingpin comes back on its spot |
| Channel L3 | Revives the gutter loop (every miss growing was the solved loop on 9 December) | At most three misses grow, and each costs a ball |

**Clash rules.** Mostly unchanged: "never advances" wins; Growth is the higher half's, with Quick, Lantern and Pennant adding on top; the limit is the higher half's; a pair falls as easily as its more fragile half. New:
- **Return worth:** the higher half's, with Legacy adding on top. It stops at 8 (16 for Twin and Breakaway).
- **Extra growth:** a pair grows at most twice a frame, even when both halves ask for it.
- **Out for the game:** a Burner, Forfeit or Rake half takes the whole pin out for the game. That's the pair's cost, and its card says "Then it's out for the game".
- **Counting pins that don't pair:** Veteran, Fading, Furnace, and now Rookie, which keeps a count. Trophy and Grudge are gone.

## 5. Rarity

Shop weights as in the game (common 3, uncommon 1, rare ½ each). Drop the Pair lab's two fixed former-power slots: all five counter pins are drawn by weight.
- **Common (18):** Lantern, Quick growth, Slow, Fare, Bomb, Shield, Rent, Pull back, Runner, Huddle, Twin, Ringer, Target, Fading, Bench, Rookie, Edge, Kickback.
  - These are the building blocks. Each changes one number on one pin or its neighbours, and any plan can use them.
- **Uncommon (16):** Head start, Anchor, Glass, Crown, Kingpin, Mirror, Echo, Encore, Sleeper, Runaway, Tall, Veteran, Fuse, Burner, Gutter, Landslide.
  - Each bends one board rule (never advances, a limit past 32, crossing for gain, the whole board growing) or harvests in a special way.
  - Head start moves up from common because it is the loop's seed. Runaway moves down from rare because it is one pin's crossing, not a plan.
- **Rare (14):** Pennant, Furnace, Breakaway, Prize fund, Forfeit, Doubles, Channel, Deadwood, Re-spot, Legacy, Messenger, Foul line, Open frame, Rake.
  - Each sets a plan:
    - Breakaway, Deadwood: cross on purpose
    - Forfeit, Rake: a short rack
    - Prize fund, Furnace: the shop (hold money, sell pins)
    - Open frame: never strike
    - Foul line: harvest on the red-line row
    - Pennant, Legacy: the run's growth
    - Messenger: one big pin
    - Re-spot: harvest twice
    - Doubles: copy a harvest
    - Channel: misses that grow

## 6. The prize claw, pins only

Five pins tumble into the case after each boss but the last. No balls, no gear.
- **What's in the case:** drawn from the open pins with rares weighted up (the game already favours dearer pieces), at least one rare, and one prize at L2 (shown with its pips).
- **Placing a prize:** it goes on a rack pin with the shop's drop readouts, for free:
  - on a plain pin: Buy
  - on the same rule: Level up, adding its levels, up to 3
  - on a one-rule pin of another type: Pair
  - on a pair: Replace pair
- An L2 prize dropped on that rule at L1 takes it to L3. This is the cheap way to a top level, and why the L2 prize is worth taking.
- Shake once, as now. A prize can't be kept for later: no new storage, and no scrolling.

## 7. Calling out a ball's score

Today the popup reads "points × Mult = score". With no Mult, show the pins adding up, and no words.
1. **Each fallen pin's worth** lifts off where it fell as its number, then flies into one total over the lane. Big pins first and larger, so a 32 reads louder than a 1.
2. **What pins add** (a Bomb's half, Echo, Ringer, Kingpin, Foul line, Rent) pops over the pin that added it, in that pin's material colour, and joins the total.
3. **The total** lands in the frame's box on the score card. No formula.
4. **After the advance, what grew:** each standing pin's label rolls up (8 → 16). A pin that grew once more ticks twice. A crossing shows its worth in red at the line, taken off.
5. **A strike** keeps its X. If "strike seeds the board" is picked, the returning pins land showing 2.

Its job is to show that the big number came from the pins you let grow. Check at 390x700 and 360x600, and make sure the total never covers the lane's labels.

## 8. Risks, and what the bots should test

- **Targets without Mult.** Today's targets (60 … 510 for four levels; 3,075 at level 8) were set with Mult. Re-fit them to Josh's measure (balls used of ten; 6 to 8 late for a good build), per plan, with the `smart` policy valuing standing worth. Longer runs likely need limit raisers (Tall, Glass, Quick growth, Sleeper, Prize fund) to keep up. Flat targets won't.
- **The strike:** run all three versions (seeds the board, biggest pin twice, every pin twice), comparing balls used and how often a strike is the best line.
- **The solved-loop check** (`tools/pair-bot.js late`, rich build) for each pair under "Where growth turns exponential" above. Flag any pair that wins over half its late games in three balls or fewer.
- **Kingpin coming back on its spot,** with Anchors. If it loops, drop the "comes back on its spot" part and keep the higher limit.
- **Channel L3 and Edge/Gutter:** the gutter loop.
- **The seven plans as bot kits,** to check they stay distinct: balls per game and each plan's biggest ball.
- **Bosses and gear built against Mult** stop working: Flat rate, Low ceiling, Lane bell, Strike chain, Harvest bell, Close strike, Full front. They need growth versions. For example, Low ceiling: "No pin grows past 16"; Flat rate: "Growth above 2 counts 1 less".
- **Saves:** a run holding a cut pin (Trophy, Bumper, Grudge, Pocket) has to load (`gone:1`, as the game does).
- **Not testable by bot:** whether the new score callout reads well, real touch, and Josh's feel for whether growth alone is enough drama.

## Open questions for Josh
1. **Strike:** seeds the board (worth 2), counts the biggest pin twice, or counts every pin twice?
2. **Spark into Target:** Spark's look goes. Or should Spark stay as a second "hit it early" growth pin?
3. **Kingpin coming back on its spot,** so a lone-hit plan can repeat?
4. **Huddle** carried many of your runs with Mult. Is "fallen pins come back around it, worth 2" still the Huddle you want?
5. **Cuts:** Trophy and Bumper cut, Grudge merged into Deadwood, Pocket cut. Kickback comes over as a common pin.
6. **Return worth stops at 8:** is that a number you're happy to see on cards (Head start, Veteran, Rookie and Furnace top out at 8)?
