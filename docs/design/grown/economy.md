# The growth economy, and its exploits (10 December, late)

The economy around the pins in [`pins.md`](pins.md): base rules, targets, loops and guards, bosses, the claw and shop, and how to check it with bots. Written for a pins-only game (the Pair lab's rules) with **no Mult**.

Josh, in order:
- 22:08: "the drama in the game comes from the tension between letting pins build up and deciding when to knock them down."
- 22:14: "Growth is the game, not Mult."
- 22:16: "I think Mult was a big mistake! Let's rework back to a Growth focused game."

So a ball scores the worth of the pins it knocks down, plus what pins add. The Mult-era numbers I ran first are kept at the end as the baseline.

All bot numbers come from a scratch bot run on the Pair lab (`labs/pair-pins/`), described under "What I ran". The bots strike far less than Josh, so for him every ball count here is a ceiling: expect him to need fewer balls.

## 1. Base rules (recommended)

| Rule | Recommendation | Today (Pair lab) | Why |
|---|---|---|---|
| Score of a ball | Worth of the pins knocked down, plus what pins add (Echo, Ringer, Bomb's half, Rent, Kingpin, Shield's save, Crown, Foul line). No Mult. | Points × Mult | Josh, 22:16 |
| Strike | **Strike seeds the board:** its pins come back worth 2. | ×2 | Rewards a strike with growth, as `pins.md` recommends. Bot cost: +0.5 to 1 ball a game at levels 3–4 compared with ×2 (table 2c). Fallback switch: "Strike counts twice". With no other multiplier this only pays big on a grown board, so it is less of a loop than it was. Never both. |
| Growth | ×2 a ball a pin stands | same | One doubling per row makes the plain arc 1 → 16 over the five rows: a pin is fully grown just as it is about to cross. That is the tension. |
| Plain limit | **32** (Quick growth 64, Glass 81, Tall 128) | same | A plain pin from the back row is 16 at the line; 32 only matters for held pins (Slow, Anchor, Bench). Raising the plain limit to 64 moved no build by more than a ball (2d). The limit-raising pins are the late game, not a higher base. |
| First miss grows | **Keep** (only the game's first miss grows) | same | With no Mult, a gutter opener costs the bots 0–1 ball and "gutter, gutter" costs them 1–2 (2c). It no longer pays, so Josh's 29 November opener can stay as a choice. |
| Returning pin | Worth 1 | same | Anything that sets return worth stops at 8 (`pins.md`). Add the guard in §3.1. |
| Red line | A pin that crosses costs its worth (×1) | same | It already bites: in the sketches below single balls lose 35, 57 and 189 to crossings. Steep toll (×3) stays the boss that makes holding at the line dangerous. |
| First ball on a fresh rack | **No special rule** | `TUNE.freshX` 0 (already) | A first-ball strike scores 10 and, with seeding, leaves a board worth 2: the same board as a first-miss growth, plus 10 points. Harmless. |
| Pay | $5 / $6 / $8, plus $1 a ball left (up to $4) | same | See §5. |

## 2. The tension curve

### 2a. What a good game looks like: waves of about four balls
A plain pin needs four balls from the back row to reach 16 at the red line, and must then be harvested or it crosses. So a game runs in **waves**:
1. Balls 1–3: small hits that shape the rack (take the head pin and the front pins that would cross; leave the back rows and the growth pins standing). They score 1 to 15 each.
2. Ball 3–5: harvest the wave. This one ball is most of the game (100 to 240 for a mid-run build).
3. Then a part of a second wave: pins that came back on balls 1–3 are 4 to 8 by now, and the next harvest comes 2–3 balls later.

Bot games (points only, strike ×2, a mid-run build, net points per ball, crossings taken off):

| Build, game (target) | Ball by ball | Result |
|---|---|---|
| growth, game 7 (190) | 3 · 11 · 14 · **184** | won in 4 |
| growth, game 7 (190) | 1 · −6 · 29 · **216** | won in 4 |
| growth, game 7 (190) | 3 · 13 · −8 · 73 · 41 · **95** | won in 6 |
| growth, game 10 (340) | 5 · 11 · 9 · **90** · −35 · 66 · **194** | won in 7 (two waves) |
| growth, game 10 (340) | 3 · 13 · −8 · **−189** · 23 · 4 · 19 · **230** · 2 · 68 | lost (a miss let the grown board cross) |
| echo, game 7 (190) | 10 pins: 38 X · 13 · 1 · **176 X** | won in 4 |

Median net by ball (growth, game 7): 1, 11, 14, **184**, 120. The harvest lands on ball 4, as the arc says.

**Where the target sits:** a game should take a wave and a half to two waves of the build the player can own at that level. In points:
- a wave and a half is about 4–5 balls;
- two waves are about 7;
- for the bots' mid builds, the target should sit between their total at ball 4 and at ball 7.

Totals after each ball, playing ten balls with no target (strike ×2, median of 12):

| Build (about $) | 3 | 4 | 5 | 6 | 7 | 8 | 10 |
|---|---|---|---|---|---|---|---|
| plain rack ($0) | 31 | 42 | 53 | 72 | 94 | 127 | 166 |
| early: Glass, Quick growth, Lantern on three pins (~$15) | 19 | 100 | 122 | 143 | 164 | 192 | 283 |
| growth: Glass+Lantern, 2× Quick+Slow, Tall+Lantern, Runner+Quick (~$75) | 25 | 108 | 200 | 248 | 317 | 373 | 636 |
| echo: Echo+Lantern L3, Ringer+Quick, Huddle+Bomb, Quick+Slow (~$70) | 66 | 117 | 163 | 306 | 328 | 378 | 551 |
| Glass+Shield (L3/L3 and two L1/L1) (~$60) | 117 | 277 | 293 | 313 | 382 | 614 | 738 |
| Anchor+Rent (L3/L3 and two L1/L1) (~$50) | 61 | 107 | 147 | 203 | 296 | 350 | 574 |

### 2b. Today's targets against it
Today's targets: 60 75 90 | 100 125 150 | 190 240 285 | 340 425 510. Here are the bots' balls per won game against them, points only, strike ×2, 12 seeds, wins out of 12 in brackets:

| Build | G1 (60) | G3 (90) | G4 (100) | G6 (150) | G7 (190) | G9 (285) | G10 (340) | G12 (510) |
|---|---|---|---|---|---|---|---|---|
| plain | 5 | 7 (11) | 7 (10) | 10 (6) | 10 (2) | lost | lost | lost |
| early | 4 | 4 | 4 | 6 (11) | 8 (10) | 10 (6) | 9 (2) | lost |
| growth | 3 | 4 | 4 | 4 | 5 | 5 | 7 (10) | 8 (11) |
| echo | 3 | 3 | 4 | 5 | 5 | 7 | 7 (11) | 8 (7) |
| Glass+Shield | 3 | 3 | 3 | 4 | 4 | 4 (9) | 4 | 8 (9) |
| Anchor+Rent | 3 | 4 | 4 | 5 | 5 | 7 | 7 | 10 (7) |

**Without Mult, levels 1–4 already land in the band:**
- **Level 1:** a plain rack needs 5 to 7 balls.
- **Level 2:** a starter build needs about 4 to 6.
- **Level 3:** mid builds need 4 to 7.
- **Level 4:** they need 7 to 8 at the bots' skill. That is the top of the band, and about right for Josh, who strikes better.
- A plain rack loses from level 3, so pieces matter.

Scores did compress without stacked Mult (today's Mult builds took 1 to 6 balls on the same targets; see the baseline). But Mult only ever did much for the Mult builds: points-only growth builds sit where the targets already are. **Recommendation: keep levels 1–4 as they are and let Josh's balls-used set the trim.** If seeding is picked over ×2, the level-4 boss game (510) is where the bots fell over: Anchor+Rent won 1 of 12 against 7 of 12. If Josh also needs 9 or more balls there, drop it to 480.

### 2c. Levels 5–8 (six- and eight-boss runs) need a flatter curve
Today's bases (560, 880, 1350, 2050, so up to 3,075) were set for Mult. Points-only scores grow only as fast as limits rise. A full board at the plain limit is 10 × 32 = 320, so 3,075 in ten balls needs every pin at 64 to 128 plus counting pins again. That is a game for one build, not a curve.

Proposed: the spread within a level narrows to ×1, ×1.15, ×1.3 from level 5, and bases climb about ×1.36 a level. Every target stays above the one before it.

| Level | Proposed | Today |
|---|---|---|
| 5 | 560 645 730 | 560 700 840 |
| 6 | 760 875 990 | 880 1100 1320 |
| 7 | 1030 1185 1340 | 1350 1690 2025 |
| 8 | 1400 1610 1820 | 2050 2565 3075 |

**Not bot-tested:** the Pair lab is a four-boss run, and the scratch bot has no late builds with Tall/Deadwood/Fuse. Set these from a bot sweep of `pins.md`'s seven plans at full price before the game gets a six- or eight-boss pins-only run.

### 2d. Strike, growth limit and first miss: what moved the bots
Balls per won game (wins of 12) at games 6 / 9 / 12, patient bot:

| Variant | growth | echo | Anchor+Rent |
|---|---|---|---|
| Strike ×2 (base) | 4 / 5 / 8 (11) | 5 / 7 / 8 (7) | 5 / 7 / 10 (7) |
| Strike adds nothing | 4 / 6 (11) / 9 (8) | 4 / 7 / 9 (8) | 5 / 7 / 10 (6) |
| Strike +10 points | 4 / 6 / 9 (8) | 4 / 6 / 9 (7) | 5 / 7 / 10 (6) |
| Strike ×1.5 | 4 / 5 / 8 (9) | 4 / 6 / 9 (6) | 5 / 7 / 10 (6) |
| Strike-seeking bot, ×2 | 4 / 6 / 9 (11) | 5 / 7 / 9 (7) | 5 / 8 / 9 (4) |
| Strike-seeking bot, seeds 2 | 5 / 6 / 9 (10) | 4 / 7 / 10 (6) | 6 / 8 / 10 (1) |
| Strike-seeking bot, nothing | 6 / 7 / 10 (8) | 4 / 7 / 10 (3) | 6 / 9 / lost |
| Gutter on ball 1 | 4 / 5 / 8 (9) | 4 / 8 / 7 (6) | 5 / 7 / 8 (6) |
| Gutter on balls 1 and 2 | 5 / 7 / 9 (5) | 6 / 8 / 9 (6) | 6 / 8 / 10 (3) |
| No miss grows | 4 / 5 / 8 (9) | 5 / 6 / 8 (7) | 5 / 7 / 10 (7) |

(The strike-seeking bot takes any strike once the board is worth 40 or more, and sees 60 lines a ball.)

Raising the plain limit to 64 changed the ten-ball totals by under 10% for every build except Anchor+Rent (+64 at ball 10).

## 3. Exploits and guards

Ordered by how badly they break the game.

1. **Head start + fast growth (Glass, Quick growth): the loop.** A pin back at 16 with Growth 5 is at 80 one ball later, so three of them win a game in one or two balls.
   - **Bots:** Glass+Head start wins games 1 to 10 in a median of 1 to 2 balls and game 12 in 3 (10 to 12 of 12 in three or fewer); Quick growth+Head start is about the same. Without Mult this is the strongest thing in the game.
   - **Guard: both of these.**
     - "Return worth stops at 8" (`pins.md`).
     - **A pin that came back worth more than 1 only doubles on its first ball back.** It goes on Head start's card: "Comes back worth 8. Doubles on its first frame back."
   - **Bots with both guards:**
     - Glass+Head start: 3 / 4 / 7 balls at games 6 / 9 / 12.
     - Quick growth+Head start: 3 / 6 / 10 (8 of 12 won at game 12).
   - **One guard alone falls short:**
     - With "stops at 8" alone, Quick growth+Head start still won 9 of 12 games at game 9 in three balls or fewer.
     - With "doubles first" alone, Glass+Head start was still at 2 balls by game 6.
   - **Fallback:** Head start doesn't pair with Glass, Quick growth or Runner ("These two don't pair").
2. **Crossing for profit: Runaway on a fast grower** (Runaway+Quick growth, Runaway near a Tall, Breakaway+Deadwood).
   - A Runaway L3 crossing at 64 pays 192 for a ball that knocked nothing down, and the pin comes back to grow again.
   - **Guard:** Runaway gains its worth **up to 32** (48 at L2, 64 at L3). Crossing stays a plan, but not a one-ball game.
   - Not bot-tested: the scratch bot has no crossing plan. `mult-balance-bot.js`'s `cross`/`crossdw` plans are the place to start.
3. **The bank pin at the line: Anchor, Slow L3, Bench next to a Tall or Quick growth.**
   - A pin that never advances never risks the line. With Tall it banks 128, and with Rent it pays half its worth every ball. Kingpin + Anchors is `pins.md`'s worry.
   - Anchor+Rent at today's limits sits in the band (5 / 7 / 10 balls), so the danger is only the raised limits.
   - **Guard:** a pin that never advances keeps the plain limit (32), whatever raises it. "Never advances" wins the clash already, so this is one more line in the same rule.
4. **Growth that multiplies the whole board: Fuse L3, Forfeit L3, Pennant + Lantern + Quick growth.** ×4 on every standing pin each time it fires.
   - **Guard:** each pin's limit, and "a pin grows at most twice in a frame" (`pins.md`). Check with the bots before raising any limit.
   - Fuse's doubling should never take a pin past 32 unless the pin's own rule allows more. That is today's code: `famCap` per pin.
5. **Counting again on grown pins: Echo / Ringer / Encore / Doubles next to 81s.** Points-only makes these the new multipliers.
   - **Guard:** "one of each pin counts a ball" stays, and Echo and Ringer keep their reach (next to it, then 1½ and 2 spaces).
   - The echo build is in the band (5 / 7 / 8), so nothing more for now.
6. **Gutter play: Gutter pin, Edge, Channel.**
   - Only the first miss grows. After that a gutter advances the board without growing it, so big pins walk into the line.
   - A Gutter pin's payout repeats on every gutter ball, though: it adds the standing neighbours' worth and leaves them up.
   - **Guard:**
     - The Gutter pin pays on the game's first two gutter balls only.
     - Gutter fine stays in the boss pool.
     - Channel L3 is capped at three growing misses (`pins.md`).
   - Not bot-tested: no gutter-aiming policy in the scratch bot.
7. **Strike ×2 on a grown board (only if "Strike counts twice" is picked).**
   - Grow three balls, then strike: about 150 × 2. This is the honest version of the drama, not a loop, as long as the board needs regrowing after.
   - **Guard:** never combine counting twice with seeding. With seeding there is no strike payout to abuse.
8. **Money snowball.** A fast win pays up to $4 more, so fast builds buy faster.
   - Keep the $4 cap. Fare stays at $3 a game. Sell refunds half, so it can't loop.
   - Prize fund and Furnace hold or turn over money, but each is one rare.
   - The claw adds about 20% to a run's income (§5); fine with the guards above.
9. **Deliberate misses to stall:** dead. After the first miss a miss only advances the board, which is a pure cost. Bot evidence: "gutter, gutter" costs 1–2 balls (2d).
10. **Keeping pins one row short of the line:**
    - Only holding pins can do it, and they are covered by guard 3.
    - Pull back sends pins two rows back. Without growth it costs only position, and each one counts once a ball, so it is fine.

## 4. Bosses and conditions that read differently

| Boss / condition | Without Mult | Suggestion |
|---|---|---|
| **Flat rate** (Mult above 1 halved) | Meaningless | **Frost:** the game's first three balls grow nothing (the board advances). Hits fast starts and the "harvest on ball 4" rhythm. Or `pins.md`'s "Growth above 2 counts 1 less". |
| **Low ceiling** (Mult capped at 3) | Meaningless | "No pin grows past 16." Hits every limit raiser. |
| **Cold lane** (no pin grows faster than ×2) | Now the main counter to Glass, Quick growth and Lantern. A plain rack doesn't care. | Keep. It is the growth boss. |
| **Pickpocket** (after each ball the dearest standing pin drops to 1) | Too hard. Every ball wipes the best grown pin, so one-big-pin builds (Glass, Anchor bank, Messenger) can't play. | The dearest standing pin **halves**. Or it happens only after a ball that knocks nothing down. |
| **Sweep bar** (ball 5 sweeps the standing pins) | A deadline: harvest the first wave by ball 4. Good tension, but with waves of four it leaves one try. | Sweep on ball 6. |
| **Early close** (7 balls) | A ×1.5 boss target in 7 balls, when honest builds need 4 to 7 on small games: too hard. | 8 balls. |
| **Short line** (red line one row closer) | A plain pin tops out at 8, not 16: about half the score. Too hard. | Keep the shorter lane, but crossing costs half. Or keep it out of level 1 and 2 only (today it is already not in level 1's pool). |
| **Steep toll** (crossing ×3) | Clearer than before: the "holding is risky" boss | Keep |
| **Single count** (pins score only their worth) | Still hits Echo, Ringer, Rent, Kingpin, Bomb | Keep |
| **Pin quota** (under 3 pins scores nothing) | Hits single big-pin snipes (Glass harvest) | Keep |
| **Gutter fine** | Hits gutter plans | Keep |
| **Bolted rack, Rising tentacle, Shuffle, One side** | Physical; Shuffle can now push a big pin onto the red-line row | Keep |
| **Strike night** (+1 Mult a strike) | Meaningless | "After a strike, pins come back worth 4" (or 2 if strikes don't already seed) |
| **Late harvest** (×2 Mult from frame 8) | Meaningless | "From frame 8, pins worth 16 or more count twice". Or replace it with "Long lane: Growth +1 from frame 6". |
| **Fresh wood, Soft line, Warm start** | Already growth and red-line rules | Keep |

## 5. Prize claw and shop

**Income** (four-boss run): about $19 a level in pay, plus about $3.5 a game for balls left at 4–7 balls a game. That is roughly $29 a level, $115 a run, over 11 shops. At $4–9 a pin, and each level-up or pair costing the dropped pin's price, it buys about 18 pieces, the bots' "rich build" by game 10.

**Claw** (pins only, `pins.md` §6):
- One shake after each boss but the last: 3 in a four-boss run, each worth about $6–9. That adds about 20% to income.
- Keep its L2 prize. Keep Head start, Fuse and Runaway out of the L2 slot until the guards in §3 are in and bot-checked.
- If the claw goes into the Pair lab, re-check levels 3–4: about 10% more on those targets is the likely trim.

**Counter:**
- Five pins, all drawn by weight (`pins.md` drops the two fixed former-power slots).
- **One of the five is a type already on your rack** whenever you own any. Levelling and pairing need a second copy, and in a pins-only shop that is the main way to grow a build.

**Reroll:** keep $2, +$1 each, back to $2 next shop. Rerolls matter more when every piece is a pin and pairs want a type, so don't raise it.

**Prices:**
- Pair price = the dropped pin's price, as now.
- Level up = the pin's price again, as now.
- Head start $6 (uncommon, the loop's seed).
- Runaway $7 with the 32 cap (§3.2).
- Nothing else needs to move until Josh's log shows the shop.

## 6. Bot plan

**Plans to model:**
- `pins.md`'s seven build plans, as kits and as full runs that buy.
- plain, plus the scratch builds above (early, growth, echo, Glass+Shield, Anchor+Rent).
- The loop checks: Glass+Head start and Quick growth+Head start (both guards on, and each alone); Runaway+Quick growth; Anchor+Tall+Rent; Fuse L3 on a Runner; Gutter+Lantern with a gutter-aiming policy; Breakaway+Deadwood.
- Two policies: patient (the pair-bot's) and strike-seeking. Josh strikes far more than either.

**What to measure**, per plan and level:
- balls per won game (median), and wins;
- the share of wins in three balls or fewer, and wins on ball 1;
- net points by ball number: the wave should peak on balls 3–5;
- the biggest ball as a share of the game's total (one harvest, or two);
- what crossings cost a game;
- money per level.

**Pass bar:**
- Honest plans take a median of 4–7 balls at levels 3–4. They win at least 9 of 12 at level 3 and 7 of 12 at level 4.
- No plan wins more than half its level 3+ games in three balls or fewer, and no plan wins on ball 1 after level 1.
- A plain rack loses from level 3.
- For honest plans the median biggest ball is at most 70% of the game's total.
- Crossings cost something in at least a third of games, so the red line is felt.
- Then **Josh's own log:** late games in 4–7 balls. His measure overrides the bots.

## What I ran (10 December, 22:15–23:00)

`tools/pair-bot.js` itself wasn't changed or rerun; its late-game numbers are in `rares/pair-lab.md`. I wrote two scratch bots in `/tmp/grown/`, which are session-local:
- `gbot.js`: the Mult runs;
- `gbot2.js`: the points-only runs, with switches for the strike, the limit, Head start and the first miss.

Both are built on `pair-bot.js`: its patient policy, the same seeds (1000 + 7919·i), 24 lines a ball, 60 ms timing spread, one process at a time.
- They play single games of the Pair lab, with no boss and no condition, from a fixed rack.
- They patch the page in memory and never change the file: no Mult; strike ×2, nothing, +10, ×1.5 or seeding 2; the limit; Head start's top worth; Head start pins doubling on their first ball back; which misses grow; the "ripe" rules below.
- Commands: `NOMULT=1 STRK=x2 GAMES=0,2,3,5,6,8,9,11 BUILDS=… node /tmp/grown/gbot2.js 12 24`. `CURVE=1` plays ten balls with no target, `HEADGROW=1` and `HEADMAX=8` switch the Head start guards on, and `STRIKER=40` is the strike-seeking policy.
- If the lead wants it kept, it belongs in `tools/` as `grown-bot.js`.

### Baseline: today's Pair lab with Mult (for comparison)
Balls per won game at games 4 / 7 / 9 / 10 / 11 (targets 100 / 190 / 285 / 340 / 425), 12 seeds each:

| Build | Today | Mult pin pays only if worth 2 or more (the game's `?mult=grown`) | … only if it has grown twice |
|---|---|---|---|
| Mult pins on the front pins (Huddle+Landslide, Target+Spark, Fading+Burner, Sleeper+Pennant) | **1** / 2 / 4 / 5 / 6. All 12 game-4 wins on ball 1; ball 1 averages ×16 to ×17 | 3 / 5 / 7 / 7 / 9 | 4 / 7 / 8 / 8 / 9 |
| The same Mult pins on fast growers | 2 / 4 / 6 / 7 / 8 | 2 / 2 / 3 / 4 / 5 | 3 / 3 / 3 / 3 / 3 |
| Head start under Mult pins | **1** / 1 / 1 / 1 / 2 | **1** / 1 / 1 / 1 / 2 (Head start pins arrive "ripe") | 2 / 3 / 5 / 5 / 5 |

This matches Josh's run 40: with Mult, the first ball wins. The "worth 2" switch fixes the first ball but rewards Head start and fast growers (2 to 3 balls). That is part of why growth and not Mult is the better lever.

## Open questions for Josh
1. **Strike:** "Strike seeds the board" (pins come back worth 2; the bots need about half a ball to a ball more a game) or "Strike counts twice" (only pays big on a board you let grow)? A switch in the lab to try both?
2. **Head start:** OK with "comes back worth 8, doubles on its first frame back"? Without both halves the Head start pairs still win in 1 to 3 balls.
3. **Runaway** gains its worth up to 32 (48, 64), so crossing on purpose stays a plan but not a one-ball win?
4. **Bosses:** Pickpocket halves the best pin instead of resetting it; Early close at 8 balls; Sweep bar on ball 6; Flat rate becomes Frost (first three balls grow nothing); Low ceiling becomes "no pin grows past 16". Each is your call; Short line most of all.
5. **Targets:** keep levels 1–4 and judge from your balls used? The bots say they already sit at 4–8 balls without Mult. For six- and eight-boss runs, a flatter curve (level 8's boss 1,820, not 3,075) once the late plans are bot-tested.
6. **Counter:** always show one pin of a type you already own, so pairs and levels are reachable?
