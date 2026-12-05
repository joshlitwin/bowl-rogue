# Text audit: built into the game (5 December)

Josh's picks (5 December, 10:03): the **"+1 Mult"** notation, the **design fixes** (with a balance retest), and the **gear renames**. Built into `labs/advancing-ten-pin/index.html` on the branch `docs/text-audit` as working-tree edits; **nothing is committed**. The built text, as the game shows it now: `corpus-built.md` (`node tools/text-audit-dump.js`).

## What a player sees now

**Score card** (after each ball): the ball's total, and under it the sum `24 × 3` labelled *points* and *Mult*, then the notes. Tap the card while it shows and **How a ball scores** opens over the lane (closed by the next touch on the lane or the throw):

1. **Points**: the values of the pins that fell, plus points that pins and powers add.
2. **× Mult**: starts at 1. Every +Mult adds on: a strike and +1 Mult make ×3.
3. Mult stops at 6. Only strikes go past it: a strike and each “more Mult” can take it higher. Open roof raises the stop to 10.
4. Late harvest then doubles Mult, even past 6.
5. One of each pin and each power adds to a ball: the one that adds most. Levels and copies on one pin still count.

The old step 5 ("+ no Mult: Kingpin's payout") is gone with the Kingpin change, and the old step 6 ("two of the same pin both count") is replaced by the one-of-each rule. These two rules are said only here; the cards no longer carry "Stops at Mult 6", "Only one X counts per ball" or "At most two X count".

**Walkthrough:** a new **card** step after **strike** waits for a ball's score card on game 1 (ball 4 or later), holds the card up, says "The card shows each ball’s sum: points × Mult. Tap it to see how a ball scores." and moves on when the card is tapped (the help card opens). The **strike** line is now "A strike (every pin down): +1 Mult, so the ball scores ×2. On a game’s first ball: +3 Mult, ×4." and **advance** "Missed pins stay up, advance a row each ball and double. Fallen pins come back at the back, worth 1." (both cut to 20 words for the walkthrough's own length check; the corpus lines were 22 and 23).

**Lane tips:** the strike tip uses the same line; the red-line tip reads "A pin that crosses the red line costs you its value."; two new ones: **Mult adds up** (the first ball where two or more things add to Mult: "Mult starts at 1. Every +Mult adds on: a strike and one more +1 Mult make ×3.") and **Growth** (the first time a standing pin's Growth is above 2: "Growth 3: a pin’s value triples each ball it stands. Growth 4: 4 times as much.").

**Growth modifiers** show their effect: Quick growth "Growth +1 (2 → 3), and it can grow to 64, not 32."; Lantern "…get Growth +1 (2 → 3)."; Hothouse and Warm start "…pins that double get Growth +1 (2 → 3)…". On a pin (the rack, a pin's card) Quick growth uses that pin's own Growth and limit: a level-2 Runner with two reads "Growth +2 (5 → 7)", and on a Glass pin the 64 clause is left out (Glass already goes to 81). The plain pin says "(Growth 2)"; levelled pins say "Growth 4", "Growth 5" etc.

**Text source:** `merged/corpus-mult.md`, then edited for the design changes: the per-card stop and one-of-each clauses dropped (Huddle, Crown, Crowd, Bumper, Encore, Sleeper, Trophy, Pennant, Fuse, Burner, Target, Landslide, Fading, Spark, Shield, Rent, Untouched, Front line/Row sweep, Split pick/Gap pair), Harvest bell's second sentence dropped, Kingpin rewritten ("Knock down only this pin: standing pins add their value too, up to +40. They stay up."), Bomb and Pull back "within 1½ / 2 spaces", Open roof "Raises the Mult 6 stop to 10.", Gutter fine without its "even a Gutter pin's gutter ball", Single count "Only fallen pins’ own values score. Nothing adds points." Crown says "+1 more Mult" (like the other strike adds) so "each “more Mult”" in step 3 names every piece that goes past 6. The six retired pin types (old saves only) got the same wording as their powers.

**Log notes** (the score card and the Results log's triggers column) use the same words: `Strike +1 Mult`, `Lane bell +1 Mult`, `Strike night +1 Mult`, `First ball +2 Mult`, `Harvest bell +4 Mult`, `Strike chain +2 Mult`, `Close strike +3 Mult`, `Crown +1 Mult`, `Spark +1 Mult`, `Shield +1 Mult`, `Target +1 Mult`, `Burner +1 Mult`, `Row sweep +1 Mult`, `Gap pair +1 Mult`, `Echo L3 +1 Mult`, `Cap: Mult 6` (a piece was held back by the stop), `Late harvest ×2 Mult`, `Flat rate: Mult above 1 halved`, `Low ceiling: Mult 3`, `Fading: now plain`; points stay `Echo +12`, `Kingpin +22`. The old `Burner ×2`, `Front line ×2`, `Clean pick ×3` and the rest are now `+N Mult` (they always were adds). The Game recap reads both the new notes and the old ones in saved games. The Results log header says what changed and the new gear names next to their keys.

Other lines: the rack sheet's default line reads "Strike +1 Mult" (was "Strike ×2"); ball 1's box shows the real first-ball strike (×4, or ×3 with Harvest bell, more with Lane bell or Strike night); a Trophy's count reads "Now +2 Mult (9 strikes)"; the Lab pieces list's one-liners use Mult and the new names.

## Rules changed (Josh's design fixes)

| Change | Before | Now |
|---|---|---|
| **Mult 6 stop** | Spark, Shield's +1 and the level-3 Echo/Ringer/Gutter +1 went past 6 | They add under the stop with every other piece. Only a strike and what strikes add (strike, first ball, Lane bell, Strike night, Strike chain, Close strike, Crown, Harvest bell's +4) go past 6. Open roof: 10. A capped piece never lowers a strike that was already higher. |
| **One of each** | Crown and Spark two count; Rent and Untouched two count; Bumper and Sleeper share the best limit; Trophy, Grudge, Echo, Ringer, Gutter, Shield points, Bomb blasts and Crowd (first found) each added | One of each pin and each power adds to a ball's score: the one that adds most (a tie goes to the higher level). Levels and copies on one pin still count (a level-2 Crown +2, Rent twice on a pin all its value). Money (Fare, Savings), growth (Lantern) and crossings (Runaway) are not a ball's score and are unchanged. Already one: Huddle, Landslide, Fading, Encore, Pennant, Burner, Fuse, Target. |
| **Harvest bell** | Cancelled Lane bell, Strike night and the first-ball bonus | Its ×1 / ×5 is the strike's base; Lane bell, Strike night and the first-ball +2 add on top (first-ball strike with Harvest bell: ×3) |
| **Bomb, Pull back reach** | 1, 1⅓, 1⅔ spaces (75, 100, 125) | 1, 1½, 2 spaces (75, 112.5, 150), the table every pin uses (`REACHU`) |
| **Kingpin** | Payout added after Mult, never multiplied | Ordinary points before Mult (a Spark on it, Late harvest etc. multiply it); Single count still removes it; Under quota still zeroes it |
| **Runaway** | Its crossing gain is the reverse of a red-line cost, applied to the board after the ball | Unchanged: it is not a ball's flat payout like Kingpin's was but the crossing cost turned round, and crossing costs are never multiplied. The card already says "you gain its value instead of losing it". |
| **Crowd, Crown** (code-order bugs) | Crowd paid from the first Crowd found; Crown took the first two found | The one that adds most / the highest level |
| **Huddle** (found while checking) | Paid the highest level of any Huddle that fell, even one without 3 beside it | The highest level among the Huddles that had 3 or more beside them fall |
| **Shield after a strike** (code-order bug) | A Shield's +1 was wiped when the same ball also counted as a strike (Short strike) | Added after the strike sets Mult |
| **Gutter fine** | Charged a gutter ball a Gutter pin fell on | No fine when a Gutter pin fell on the gutter ball (paid or not: it knocked a pin down, so "a ball that knocks nothing down" stays true) |
| **Spark on the lane** | Two Spark bursts drawn a ball | One |

Not changed (not in Josh's list): Hothouse and Warm start still don't stack (design problem 5 in `merged/changes.md`); the Growth +1 text reads true because both say "pins that double".

## Gear renamed (names only)

| Key (saves, progress, logs: unchanged) | Was | Now |
|---|---|---|
| `frontline` | Front line | **Row sweep** |
| `front` | Full front | **Close strike** |
| `split` | Split pick | **Gap pair** |
| `deadwood` | Dead wood | **Heavy pins** |
| `livewood` | Live wood | **Light pins** |

Nothing in saves is converted; the gear's art is unchanged. Older lab pages (`labs/gear-art-*`, `labs/dusk`, `labs/end-screens`, `labs/advancing-ten-pin-v1`) and the history docs keep the old names.

## Balance retest

Outputs: `/tmp/ta/balance-before/` (recorded before the game was touched, plus a copy of the repo as it was, `/tmp/ta/repo-before/`, so the old game could be run again) and `/tmp/ta/balance-after/`.

**How to read it.** `node tools/power-value-bot.js 48 30` (one game, no boss, one copy on the 5 pin against a plain rack) is not repeatable: the game's own random stream (`run.rs`) is seeded from `Math.random`, so the same command on the same game moves pieces by ±15 to ±25 between runs (on this game, unchanged pieces such as Quick growth ×3 pins moved +90 → +117). Both runs were made as the brief asked, and the bot got a switch, `SEEDRS=1`, that also seeds the game's stream per game; with it, the plain rack scores the same on both versions (172 and 172 on 6 games), so **the table uses the seeded runs**: both versions, the same 54 sets, 48 games, 30 lines. After the first ball that scores differently, a game can take another path, so differences of about ±10 are still noise. The bot also got 20 stacking sets (two of a piece on two pins, levelled pieces), recorded before too.

### Changed pieces (seeded, value added to one game; band +30 to +50)

| Set | Before | After | Why it moved |
|---|---|---|---|
| Spark, one copy | +69 | +69 | (unchanged: one Spark never passed 6 in a game-1 rack) |
| Two Sparks on two pins | +139 | **+92** | one Spark counts |
| Untouched, one / two on two pins | +44 / +89 | +44 / **+71** | one counts |
| Rent, one / two on two pins | +34 / +66 | +34 / **+42** | one counts |
| Shield, one / two on two pins | +38 / +66 | +38 / +76 | one Shield's points count; the rise is path noise |
| Crown, one / two / one at level 2 | +17 / +32 / +38 | +17 / +26 / +38 | one counts, highest level |
| Bumper, one / two | +63 / +118 | +63 / +113 | one counts |
| Sleeper, one / two | +77 / +101 | +77 / +117 | one counts (rise is path noise) |
| Crowd, one / two | +34 / +44 | +34 / +44 | |
| Echo, one / two / level 3 | +32 / +43 / +215 | +32 / +40 / +215 | |
| Ringer, one / two / level 3 | +6 / +9 / +165 | +6 / +7 / +165 | |
| Bomb, one / three on a pin / two on two pins | +27 / +74 / +56 | +27 / **+80** / +48 | wider reach at 3; one blast counts |
| Pull back, one / two on two pins | +22 / +35 | +22 / +35 | reach of 2 and 3 copies grew (not measured alone) |
| Kingpin, one / level 3 | +9 / +10 | +9 / +10 | |
| **Kingpin with a Spark on it** | +79 | **+106** | its payout is now multiplied |
| Kingpin, Spark on the 10 pin | +73 | +73 | |
| Shield + Spark on one pin | +38 | +38 | |
| Every other set (Quick growth, Head start, Lantern, Slow, Glass, Huddle, Landslide, Fading, Target, Burner…) | | same | not touched by the changes |

**Band:** no single copy moved, so nothing entered or left the +30 to +50 band because of this build. Outside the band before and after (not caused by it): Spark +69, Lantern +66, Head start +58, Huddle +68, Sleeper +77, Landslide +79, Fading +56, Bumper +63 above; Bomb +27, Pull back +22, Crown +17, Target +13, Kingpin +9, Ringer +6 below (one game, so run-long pins show near 0). No piece collapsed below +15 through this build, so nothing was retuned.

The unseeded runs (the brief's command, before 48 min, after 49 min) agree: the only move outside their noise is Kingpin with a Spark, +91 → +130.

### Runs by plan (`tools/advancing-run-bot.js 20 60 <plan> 60`: 20 runs a plan, 60 sampled lines a ball, as a stand-in for a person)

| Plan | Before | After |
|---|---|---|
| strike (Crown, Spark, Bomb, Huddle; Strike chain, Home rack, Close strike) | 0 of 20 won, mean game reached 9.5 | 0 of 20, 9.2 |
| ripen (Slow, Runner, Glass, Shield, Anchor, Fare; Hothouse, Last stand, Catch net) | 1 of 20, 8.6 | 0 of 20, 8.3 |
| harvest (Crowd, Crown, Rent; Harvest bell, Rebound, Close strike) | 0 of 20, 8.1 | 0 of 20, **9.0** |
| wall (Anchor, Kingpin; Quick growth, Head start, Lantern) | 2 of 20, 9.9 | 3 of 20, 9.7 |

The mean game reached moves about ±0.4 by chance; only the harvest plan moved more than that (Harvest bell no longer cancels Lane bell, Strike night and the first ball). `npm run -s advancing-run-bot` (strike, every line, 2 runs): before won 1, lost game 10; after lost game 9 (Early close) and game 12 (Pickpocket). Two runs with different bosses each time say little.

### Proposals for Josh (not built)
- **Kingpin with a Spark on it, +106**: the payout is now worth multiplying. If that is too much, Kingpin's cap (40/60/80) is the number to turn.
- **Echo and Ringer at level 3 (+215, +165)** are far above the band, before and after; the +1 Mult was not the cause (the same with it under the stop). It is the 2-space reach counting most of the rack again.
- **Two Sparks on two pins (+92)** is still well above two single Sparks' worth of band; one Spark alone is +69.

## Tests

All 27 tests in HANDOFF's list pass (`refresh-test` among them), and `npm test` (flow: errors 0); `npm run bot` (the five-pin game) runs clean. `gear-stays-test` failed once in eleven runs (its shop draw is random; four runs on the old game passed too) and passed every other time.

Tests changed **only where the rule changed on purpose**:
- `powers-test.js` (148 checks): two/three Crowns ×3 not ×4; Rent one counts (+5, +8, +20); Sparks one counts (×2); Untouched one counts; Crowns with Sparks ×4; Kingpin's payout multiplied (18, not 10); Flat rate with two Crowns ×2; the Mult 6 stop now built from a Spark, an Untouched, Row sweep and level-3 Huddle and Target (one of each); Bomb ×2/×3 reach (a pin 104 or 138 away now falls) and its "within" text.
- `powersfx-test.js`: Bomb drawn to 112.5 / 150; one Spark burst; one Rent number; one Crown, ×3; the Rent/Fare/Spark card wording.
- `refresh-test.js`: Bumper and Shield notes and Bumper text in Mult; the stop test rebuilt for one of each.
- `level-up-test.js`: Crown and Sleeper notes; the first-ball strike note, and with Harvest bell it now adds (×3).
- `boss-pool-test.js`: Low ceiling with a level-2 Crown (two Crowns no longer make ×4); its note `Low ceiling: Mult 3`.
- `gutter-pin-test.js`: "add their value" (was "full value").
- `fixes-r3-test.js`: the strike notes' new words.
- `coach-walk.js` (driver, not a test): taps the score card at the new **card** step and shoots it.
- `power-value-bot.js`: the stacking sets and `SEEDRS`.

`node tools/text-audit-dump.js` runs; its output is `corpus-built.md`.

## Screens looked at (360x600 and 390x700, the game's fonts, `tools/gamefonts-shots.js` check: no scroll, nothing outside its box, no ellipsis)

Shop callouts for Huddle, Furnace, Kingpin, Shield, Spark, Quick growth, Harvest bell, Close strike; a level-2 Runner with Quick growth ×2 and Rent in the rack ("Growth +2 (5 → 7)"); the score card on a strike with five strike adds and a crossing cost, and on a non-strike ball held at Mult 6 (`Cap: Mult 6`); the three long lane tips; the rack; the Game recap with a piece open; the walkthrough's strike and card steps and How a ball scores (from `coach-walk.js`: at 390x700 the whole tour runs, at 360x600 through game 1; the card step taps through at both). All pass the check, with one exception that is **not new**: a pin with a rule of its own and three different powers (Fuse level 3 with Shield, Spark and Quick growth) makes the rack sheet scroll at 360x600 (621 > 552) and pushes New run and Done off screen; the old text does exactly the same (also 621 > 552). Shots: `/tmp/ta/shots/`, `/tmp/ta/coachwalk-360/`, `/tmp/ta/coachwalk-390/`.

**Not tested:** real touch, iOS Safari, motion and sound. Nothing here covers a real finger on the score card: it is tappable for the 1.5 s it shows after a ball (it sits just under the aim handle, so a drag that starts on it in that time opens the help card instead of aiming).

## For Josh to decide
- **Where else How a ball scores opens.** Today only from the score card while it shows (and the walkthrough holds it up once). The total or the rack sheet's "Strike +1 Mult" line could open it too, any time.
- **Lane pops** still show the ball's `x7` on a pin that adds; `merged/decisions.md` §6 suggested `+1 Mult` at each pin. Not built: the pixel text would be four times as wide on a 180-pixel lane.
- **Runaway's gain** stays outside Mult and outside one of each (it is a crossing, like the red-line cost). Two Runaways crossing on one ball both gain.
- **"The one that adds most"** decides ties by level. An L1 Echo that echoes 20 beats an L3 that echoes 18, so the L3's +1 Mult doesn't come; rare, but it is a rule a player might not guess.
- **Gutter fine** is skipped whenever a Gutter pin falls on the gutter ball, even one that adds nothing (the brief said "paid on"; "fell on" keeps the boss's line true as written).
- **Hothouse and Warm start** still don't stack (not in the picks).
- **The rack sheet overflow** above (old, not from this build).
- Commit: everything is a working-tree edit on `docs/text-audit` (game, tests, bot, `built.md`, `corpus-built.md`). `docs/HANDOFF.md` and `docs/STATE.md` were not updated.
