# The walkthrough after the Mult build (5 December 2026)

Josh, 13:05: "Update the tutorial with all important new rules etc (like first strike 4x etc) and then run a new player test through it." This is the first half: the walkthrough (`COACH` in `labs/advancing-ten-pin/index.html`, run in `?tutorial=1&new=1`) and its lane tips now teach the Mult rules, each at the moment it happens. The new-player test is next, through `tools/tut-play.js`.

Working-tree edits on `main` (08e6ee8), not committed: the game, `tools/coach-test.js`, `tools/coach-walk.js`, `tools/tut-play.js`, `docs/design/text-audit/corpus-built.md` (regenerated, walkthrough section), and this file.

## Rules taught, checked against the code first

| Rule | In the code | Where the walkthrough teaches it |
|---|---|---|
| A ball scores points × Mult; Mult starts at 1 | `scoreAdv`: `m=1`, score = `pts*m` | strike step (game 1, ball 4), card step |
| A strike is +1 Mult (×2) | `m=ADV.STRIKEX` (2), note `Strike +1 Mult` | strike step, at the player's own strike if there was one |
| A strike on a game's first ball is ×4 | `TUNE.freshX` (+2), note `First ball +2 Mult`; ball 1's box shows `X×4` (×5 with Strike night) | game 2's first ball, pointing at that box; or game 1's strike step if the player struck on ball 1 |
| Every +Mult adds on | `up` added to `m` | the fit step when the power bought is a +Mult power; the first-ball sum (+1, +2, so ×4) |
| Only strikes and what strikes add go past Mult 6 | `up` held to `top` (6, 10 with Open roof); strike, first ball, Lane bell, Strike night, Chain, Close strike, Crown are added to `m` before it | a later shop, when you pick a second kind of +Mult piece; a lane tip after the tour; How a ball scores |
| One of each pin and power adds to a ball | `bestOf` for Rent, Shield, Bomb, Crown, Crowd, Echo, Ringer, Gutter, Bumper, Sleeper, Trophy; one Spark; Huddle, Landslide, Fading, Encore, Pennant, Burner, Fuse, Target were already one | a later shop, when you pick a second copy (only for those pieces: Quick growth, Head start, Slow, Lantern, Fare and Pull back are not a ball's score, so two copies on two pins both work and nothing is said) |
| Growth: standing pins double (Growth 2); Growth pieces raise it | `growthOf` = 2 + levels + Quick growth + Lantern; Warm start makes Growth-2 pins 3 for balls 1-3; Hothouse; Cold lane caps at 2 | the pin card step (game 1, ball 3); a pin with more Growth standing |
| The score card and How a ball scores | `#toast`, `scoreHelp()` | card step (or card2 in game 2) |

What a first-run Tutorial player meets in three games and the first shop, from the code: the starter shop only (pins Runner, Anchor, Crown; powers Quick growth, Head start, Spark, Rent, Slow); game 2's twist is Warm start or Strike night (it varies with the run's random stream, which the shops draw from); game 3 is the Pin quota boss. Nothing else from the Mult build reaches them: the renamed gear, Kingpin, Harvest bell, Bomb and Pull back reach are not in the starter shop.

**The Mult 6 stop cannot happen in the Tutorial.** With starter pieces the only +Mult piece under the stop is one Spark, so nothing lifts Mult past 2 except strikes, and the shop step for it needs two kinds of +Mult piece. In the Tutorial it is taught only by How a ball scores (rule 3), which the card step opens. The shop step can fire on a first-time player's real coached run (family pins are open there: Target, Fading, Huddle and others), and the lane tip fires later, after the tour.

## Every step: old line, new line, when it fires, why

Unchanged steps are listed so the order reads whole. Lines are at most 20 words (coach-test checks every variant, with every piece name in it).

| Step | When it fires | Old line | New line | Why |
|---|---|---|---|---|
| goal | game 1, ball 1 | Reach 70 to win this game. You get up to 10 balls, one each. | unchanged | |
| aim, ready, needle | ball 1 | (the throw in three moves) | unchanged | throw's feel untouched |
| advance, redline, score | ball 2, held until Next | (the board's loop) | unchanged | 29 November fix kept: taught together on ball 2 |
| bend | ball 2+ | Drag the diamond to curve the ball. | unchanged | |
| peek | ball 3+ | Tap a pin to read it. You can tap almost anything to read it. | unchanged | |
| peekclose | a pin read on game 1 | The three empty boxes hold powers, bought in the shop. Tap the lane to close. | **Growth 2: it doubles each ball. The three boxes hold powers from the shop. Tap the lane to close.** (old line if the pin read is not Growth 2) | The card it points at already says "(Growth 2)". This ties the word to doubling before the first shop (Runner "Growth 4", Quick growth "Growth +1 (2 → 3)") and game 2's Warm start ("Growth +1 (2 → 3)"). |
| start | ball 3+ | Drag the ball to start from another spot. | unchanged | |
| strike | game 1, ball 4+, held until Next | A strike (every pin down): +1 Mult, so the ball scores ×2. On a game’s first ball: +3 Mult, ×4. | Three lines by what happened. No strike yet (lit: the pins): **A strike (every pin down) is +1 Mult. Mult starts at 1, so the ball scores ×2.** A strike on ball 2 or 3 (lit: that ball's X box): **That X is a strike, every pin down: +1 Mult. Mult starts at 1, so it scored ×2.** A strike on ball 1 (lit: its box): **That X: a strike on a game’s first ball. +1 Mult, +2 more for ball 1, so ×4.** | Teaches at the player's own strike where there was one. The first-ball clause moved to game 2's first ball, where it can change the throw; it stays here only when ball 1 was the strike (then game 2's step is skipped). |
| card | game 1, the first score card of a ball thrown after the strike step; holds the card until tapped | The card shows each ball’s sum: points × Mult. Tap it to see how a ball scores. | Unchanged when the card has no notes. With notes: **The card: points × Mult, and under them, what added. Tap it to see how a ball scores.** If game 1 is won before such a card, the step is dropped (`card:late`) and comes back as card2. | It used to take the card of the ball before (still up at ball 4's aim), so strike and card came back to back, two read boxes in a row. And a game won on ball 4 left the coach stuck on the card step, so the win card's **track** step (run structure, "lose a game and the run is over") was skipped (`track:missed`, seen in a 360x600 walk). |
| track, winnext | first win card | (run structure on the level track; Spend your winnings in the shop.) | unchanged | |
| pows | first shop | Powers go on your pins. Tap one to read it. | unchanged | |
| fit | first shop, a power picked | Tap one of your pins to buy the power and fit it there. Each pin holds three. | Unchanged for most powers. For a +Mult power (Spark, Shield, Untouched): **Tap a pin to buy Spark there. +Mult adds on: a strike and +1 Mult make ×3.** | The first shop with a power: the Spark card says "+1 Mult" and this is where adding on matters. Kept to two lines at 360 wide so the power's card above stays readable (a three-line version covered its last line). |
| pins, bosses, shopnext | first shop | (unchanged) | unchanged | |
| cond | game 2, ball 1, after the game-start card | Most games have a twist. Tap it any time to read it again. | unchanged | |
| **fresh** (new) | game 2, ball 1, after cond; lit: ball 1's box (`X×4`) | | **A strike on a game’s first ball: +1 Mult, +2 more for ball 1, so ×4. Its box shows it.** Built from what the box adds up: with Strike night, **…+1 Mult, +2 more for ball 1, +1 for the twist, so ×5.** (Lane bell and Harvest bell handled the same way; past 20 words it falls back to "…scores more: ×N, as its box shows.") Skipped if game 1's strike step already said it. | Josh's example. The box shows ×4 only before ball 1 is thrown, so this is the moment; game 2 is the first first ball after the player can aim. |
| nextball | game 2, ball 2 | Hold this to see where the pins will stand next ball. | unchanged | |
| **card2** (new) | game 2, ball 2+, a score card; only if game 1's card step was dropped | | the card step's lines | So a fast winner still meets the card and How a ball scores. |
| rack | was game 2, ball 1 (after cond) | Your rack: every pin and power you own. | same line, now **game 2, ball 3** | With fresh added, ball 1 would have had three read boxes in a row (the impatient player skipped at the second). Now ball 1 has two. |
| **growth** (new, floating) | the first time a standing pin's own Growth is above 2, from ball 2 of game 2 on, and not while a rule bends Growth (Cold lane, Warm start's first three balls, Hothouse); lit: that pin; tap it to read it | | **This pin has Growth 3: its value triples each ball it stands, not doubles.** (Growth 4+: **This pin has Growth 4: each ball it stands, its value becomes 4 times as much.**) | Growth pieces raising Growth, shown on the pin that has it (a Quick growth pin, a Runner). During Warm start every pin grows faster, so the line would mislead; and a Quick growth pin is really Growth 4 then. |
| **dupe** (new, floating) | a later shop: you pick a second copy of a piece only one of counts (Spark, Rent, Shield, Bomb, Untouched; Crown and the other one-of-each pins) | | Power: **Only one Spark adds to a ball: the one that adds most. Copies on one pin still count.** Pin: **Only one Crown pin adds to a ball: the one that adds most.** (With levels on, in a first-timer's real run: **…, the one adding most. Put it on yours to level it up.**) | Taught in the shop, where the second copy is bought, before choosing which pin it goes on. |
| **mult6** (new, floating) | a later shop: you pick a +Mult piece that stops at 6 (Spark, Shield, Untouched; Huddle, Bumper, Sleeper, Trophy, Pennant, Burner, Target, Landslide, Fading) while you own a different one | | **Every +Mult adds on, up to Mult 6. Only strikes, and what strikes add, go past 6.** (10 with Open roof) | The moment a player starts stacking Mult. Crown is not one of these (it adds on a strike, so it goes past 6). |
| intro, claw, over, end | (boss card, prize counter, Run over, game 4) | | unchanged | |

The floating steps show only when no ordered step is up, so in the first shop (its own steps are up) dupe and mult6 wait for a later shop, and growth waits for game 2, ball 2 or later. Each shows once.

## Lane tips
Under the walkthrough a tip's line is hidden (`body.coaching .tipline{display:none}`) but the tip was still marked seen, so the Mult and Growth tips were spent unseen during the tour. Now:
- **Mult adds up** and **Growth** wait until the walkthrough is over. A coach step that teaches the same thing marks the tip seen (the +Mult fit line and the first-ball step mark Mult adds up; the growth step marks Growth), so nothing is said twice.
- **Growth** also waits for a ball where no rule bends Growth (Cold lane, Warm start's first three balls, Hothouse). Before, on Cold lane it could tell a Quick growth pin it triples when the boss holds it at 2.
- **The Mult stop** (new): the first ball where a piece was held back by the stop (`Cap: Mult 6` on the card), after the tour: "Mult stops at 6. Only strikes, and what strikes add, go past it."
- Strike, red line, advance and Tap a pin: unchanged.

## Not regressed (29 November playtest)
- Advance, double and the red line still together on ball 2, held until Next.
- Steps that point at something to read let the tap through: card and card2 (the card opens How a ball scores), growth (the pin's card opens), rack, cond, pins, bosses.
- Run structure stays on the win card. No money-only steps. Every line 20 words or fewer.
- Read boxes in a row: at most three (advance, redline, score, as before). Game 2's ball 1 has two (cond, fresh); strike and card are no longer back to back.
- Nothing scrolls at 360x600 or 390x700. "Advance", never "step", in player text. No text about misses.
- "+1 Mult", "Growth 2" and "Mult 6" in coach lines never break across a line end (no-break space).

## The live harness (`tools/tut-play.js`)
It worked end to end (`start`, Next, a drag, READY, `throw`, `wait`, `stop`), but its screenshots showed the walkthrough's highlight in the wrong place: between calls headless Chrome lays the page out at its own window size (500 wide; the 390 viewport only lasts while a call is connected), and the screenshot was taken right after the size was set back, before the highlight moved. The game before this change does the same. Fixed: after setting the 390x700 viewport the harness waits 350 ms before acting and shooting. Checked with a throwaway player: the highlight sits on the aim ring with the ghost hand, and the throw and the advance step come out right.

## Checks
- `node tools/coach-test.js`: 48 checks (was 25), all pass. New: each strike line and its box; the card step waits for a ball after the strike step and says what notes are; a ball-1 strike is remembered and game 2's first-ball step skipped; game 2's order (cond, fresh on the box showing X×4, nextball, rack on ball 3); no growth line in Warm start's first balls, then "Growth 3" on the pin from ball 4; a second Spark in a later shop; the Mult 6 stop for a Huddle while owning a Spark, not for a Crown; game 1 won right after the strike step keeps the track step and brings card2 in game 2; the first-ball line adds up to the box with Strike night, Harvest bell and Lane bell, within 20 words; the stop tip after the tour; every variant line with every piece name within 20 words.
- All 27 tests in HANDOFF's list pass, `npm test` (errors 0), `npm run bot` (errs 0).
- `tools/coach-walk.js` at 390x700 and 360x600, four games each, several runs (one picking Spark, one Quick growth, one trying a second copy in shop 2): every step in order, nothing scrolls, no page errors. One 360x600 run won game 1 on ball 4 and took the card2 path. Stills looked at for peekclose, strike (no strike, strike on ball 2), card, fit, cond, fresh (×4 and ×5 with Strike night), card2, growth, rack, track. The walk driver can now pick a power (`PICK=spark`), try a second copy (`DUPE=1`), wait out game 2's start card, and handles card2, dupe and mult6.
- Steps the walk could not reach on its own were shot from set-up states at both sizes and looked at: the ball-1 strike line, a card with notes, the +Mult fit line, dupe, mult6, growth. None scrolls; the coach box never covers what it points at.
- Not tested: real touch, iOS Safari, motion, sound. A first-time player's real coached run (family pins open, levels on) was checked only in jsdom, not walked.

## Open for Josh
- **The Mult 6 stop in the Tutorial** is said only in How a ball scores, because a starter-shop run can't reach it. If he wants it said on the lane, the only honest moment is a ball where Crown or a first-ball strike pushes past 6, which a Tutorial run won't see either.
- **One of each after the tour**: the shop says it only during the walkthrough (shops 2 and 3). A player who skipped the tour, or buys a second copy later, sees it only in How a ball scores. A one-line note on the power's card when you already own it would cover everyone; not built (outside the walkthrough).
- **The Tutorial's game 2 twist isn't fixed** (Warm start or Strike night, depending on what the shops drew). The first-ball line adapts (×4 or ×5). If the playtest needs identical runs, the shops would need their own random stream.
- Seen while testing, older than this change: the coach's first frame runs before the run exists and logs a caught `TypeError` once on load (harmless).
