# Mult walkthrough: fixes after the new-player playtest (5 December 2026)

These fixes follow the five-player playtest of the Mult walkthrough (`docs/playtests/2026-12-05-mult-tutorial/`). The walkthrough as built before them is in `mult-update.md`. Everything here is in the working tree on `main` (9749427) and is not committed. Changed files: `labs/advancing-ten-pin/index.html`, `tools/coach-test.js`, `tools/coach-walk.js`, `tools/text-audit-dump.js`, and `docs/design/text-audit/corpus-built.md`, which was regenerated and now also lists How a ball scores.

## 1. "How a ball scores" overload
- **The sheet shows only what the player can run into.** It now has three items:
  1. **Points**: the values of the pins that fell, plus points that pins and powers add.
  2. **× Mult**: starts at 1. A strike is +1 Mult: ×2. On a game's first ball, +3 Mult: ×4.
  3. Every +Mult adds on: a strike and +1 Mult make ×3.
- **Two more rules appear once they can happen** (`howItems()`):
  - "Mult stops at 6. Only a strike, and +Mult that needs a strike, go past it." This appears once the rack holds two different +Mult pieces that stop at 6, or Open roof (then it says 10), or the stop has already held a ball back.
  - "Two pins of a kind, or a power on two pins, add to a ball once." and "Twice on a pin, a power changes as its card says." These appear once the rack holds two of anything.
  - A Tutorial run never shows the stop. The Open roof and Late harvest lines are gone.
- **One phrase for adding Mult, "+N Mult".** Every "+N more Mult" became "+N Mult": Strike night, Lane bell, Strike chain, Close strike, and Crown at every level. The first-ball wording "+2 more for ball 1" became "+2 Mult for ball 1".
- **The one-of-each rule can no longer be read as "two Sparks give +2".** The rule was checked against `scoreAdv`: one Spark counts per ball (`sparkLive` widens its window per copy), `bestOf` takes one of each kind, and Rent copies on one pin add more. The same words are now used everywhere the rule appears:
  - How a ball scores (the two items above).
  - The shop's second-copy line: "Two Sparks on two pins add to a ball once. Twice on a pin, it changes as its card says." For pins: "Two Crown pins add to a ball once: the one that adds most."
  - The power cards' own "Twice on a pin: …" lines, which were not changed.
- **The stop and "adds on" lines match the sheet.** The Mult 6 shop line, the stop lane tip and the "Mult adds up" lane tip now use the same wording as How a ball scores.

## 2. The X×4 box went unexplained in game 1
- **Game 1's first line now explains the box.** It reads "Reach 70 in up to 10 balls to win. A strike (every pin down) on ball 1 scores ×4." It lights the score bar and ball 1's box together. No read box was added. The number comes from the box, so it reads ×5 when the box does. "One each" was dropped: Bev and Sam both asked "one each of what?".
- **Ball 1's box is tappable whenever it shows X×N.** Its card adds up the number, for example "X×4 / A first-ball strike: +1 Mult, +2 Mult for ball 1, so ×4." With Strike night it reads "…, +1 Mult for the twist, so ×5." This is the old game-2 line, now in `freshLine()`.
- **Game 2's first-ball step is gone.** It added nothing that game 1 and the box card don't now say, and it was the second read box in a row on game 2's first ball, after the twist step.

## 3. Lines the screen didn't back up
- **Boxes count pins, the card counts points.**
  - The card line no longer says "The card shows each ball's sum", which read as the boxes. It now reads "The ball's score: points × Mult. Tap here for how a ball scores." and lights the card.
  - A thrown ball's box, when tapped, shows that ball's score card headed "Ball 3 · 5 pins".
  - To make that possible, each ball now also stores its points, score, cost and sweep (`f.pt`, `f.sc`, `f.cs`, `f.sw`). An older save shows the card without the points × Mult row.
  - A box not yet thrown says "Each box is one ball: the pins it knocks down, or X for a strike."
- **"Tap almost anything" is now true for the three things players tried.**
  - The frame boxes respond, as above.
  - The score bar shows "26 / 70 · Reach 70 to win. 6 balls left."
  - The twist tile did nothing because of a bug, now fixed. `#condBtn{display:grid}` overrode the `hidden` attribute. A game with no twist therefore showed an empty tile, and after a lost run it showed the last run's twist (Sam's Strike night tile beside X×4). Tapping it did nothing because there was no twist. A hidden tile is now invisible and its slot stays, so the bar doesn't jump.
- **The score card waits for the next touch.** It used to fade after 1.5 to 2.2 s.
  - Any touch elsewhere, a drag that starts on the card, READY, or a sheet puts it away.
  - A tap on it opens How a ball scores for as long as it shows.
  - The card no longer takes touches itself. A tap on it is read from the lane's own touch: it starts and ends on the card within 0.6 s without moving more than 8 px. So a drag on the bend band under the card still moves the handle.
  - Its place on the lane is unchanged, and so are the throw and the aim handle.

## 4. Coach steps swallowing taps
- **Every step lets taps through.**
  - Read-and-Next steps used to cover the screen, so the tap that moved them on was lost. That is how Theo's first Shop tap went.
  - Now a tap outside the caption moves the step on and also reaches what it touched.
  - READY tapped through a lane read box readies the ball, and the box steps aside for the needle.
- **No step pops up under a finger.** A new step waits while a finger is down and for 0.25 s after a touch. That covers Theo's X×4 tap, which came as the twist step appeared, and that box now also answers the tap.
- **A card the player opened stays clear until it is closed.** This covers a pin card, a shop offer's card, How a ball scores, a rule card and the ball card, for up to 12 s. Sam's Runner tap landed on the bosses caption, which appeared over the Runner offer 2.6 s after he opened Anchor.
- **The bosses step moved.** It is now in the second shop, the one before the first boss.

## 5. Two read boxes in a row after ball 1
- **The board's loop is one box on ball 2:** "Pins you miss advance a row and double, each ball. Past the red line, one costs you its value." It lights the pins and the red line together.
- **The old red-line and scoring boxes are gone.**
  - What a red number means is now taught when one is on the lane, lit on that pin: "A red number crosses the red line next ball, unless you knock it down." In the walks this came on ball 2, after the bend.
  - The scoring box ("Knock pins down to score their value…") was dropped. The card, the goal line and the win card ("Target reached, so the game ends here") say the same.
- **No two read-and-Next boxes can come back to back.** A read box that is due right after another one closed waits for the next ball or screen. An action step in between counts as a break. The tour was also checked step by step:
  - The first shop had pins, then bosses. Bosses moved to the second shop.
  - Game 2's first ball had the twist, then the first-ball step. The first-ball step is gone.
  - Game 2's rack step can be followed by the Growth step on the same ball. Growth now waits for the next ball.

## 6. Smaller findings
- **The strike line came after a ball that wasn't a strike (Theo).**
  - Cause: the step fired at ball 4's aim whether or not there had been a strike. With none, it lit the pins and read as a comment on ball 3.
  - Now the strike step shows only for a strike in balls 1 to 3, on its box. With no strike by ball 4, the card step carries it: "The ball's score: points × Mult. A strike is +1 Mult, so ×2. Tap here for how a ball scores." The card on screen shows "× 1 Mult", which backs the line up.
  - If ball 4's card is itself a strike, the line is "That X: a strike, +1 Mult, so ×2. …".
- **The win card made the boss game read as two games.** When the next game is the boss game, the Next box names it by its boss ("Next · One side · 90"). The boss box is labelled "Boss", not "Boss next".
- **"Spark ×2" read as double power.**
  - The pin card now reads "Spark, twice:" ("three times" for three copies), in the words of the power's own "Twice on a pin" line.
  - The power card's pin list reads "pin 1 twice".
  - The Your rack chips still show icon ×count; those are owned counts.
- **Quick growth read "worth 1" a ball later (Bev).** This was not a display lag; the numbers were right. The Growth step had pointed at a Quick growth pin that had just been knocked down and come back worth 1. It now picks only a pin that has stood at least one ball, so its grown value shows.
- **"Beat 90" accepted exactly 90.** Every "beat N" now reads "reach N": the game-start card, the twist card, the boss card and intro, and the shop's Next button.

## Checks
- **`node tools/coach-test.js`: 62 checks, all pass.** It was 48. New checks:
  - The goal line and its lit box.
  - The one-box loop, then an action.
  - The red-number step, once.
  - No strike line without a strike, with the card saying it instead.
  - Bosses in the second shop.
  - No read box straight after another.
  - The Growth step skips a pin that has just come back.
  - The box cards, the held card, a touch putting the card away, and the score bar.
- **All 27 tests in HANDOFF's list pass.** `npm test` gives errors 0, `npm run bot` errs 0, and `npm run -s advancing-run-bot` errors 0.
- **`tools/coach-walk.js` ran four games at a time.**
  - It ran six times at 390x700 and 360x600, picking Spark or Quick growth, and once with DUPE.
  - Every step came in order, nothing scrolled, and there were no page errors.
  - Stills I looked at, at both sizes: goal, advance, red number, strike, card and How a ball scores, track, pows, fit, pins, cond, bosses, rack.
  - The walk driver now waits a moment before playing on, because steps no longer appear under a finger.
  - In one 390 walk the first shop's steps were skipped (`pows:passed`). It did not happen in two reruns or in a direct check, and looks like the driver's own timing.
- **Steps the walk couldn't reach were shot from set-up states at both sizes:** the no-strike card, the second-Spark line, the Mult 6 line and the Growth line.
- **The new taps were shot at both sizes:** the X×4 box card, an unthrown box, a thrown box's card with its ball and pins, the score bar card, the card still up 6 s after a real throw, the card tapped into How a ball scores, the full six-item sheet, the "Spark, twice" pin card, game 2's twist tile and its card, and the win card before a boss. None scrolls. At 360x600 the second-Spark line covers part of the Spark card's last line, as the old line did.
- **Pass-through, checked in Chrome:**
  - Tapping the X×4 box during the goal step moves the tour on and opens the box card.
  - Tapping Shop during the track step opens the shop, and the shop's steps follow.
  - Tapping READY during the twist step readies the ball and clears the box.
- **`tools/tut-play.js` still works.** start, a tap, a drag, READY, throw, wait and stop all ran, and the shots looked right.
- **Not tested:** real touch, iOS Safari, motion and sound. All taps were mouse events through Chrome or synthetic events in jsdom.

## Open for Josh
- **The Mult 6 stop and one-of-each wait until they can happen.** A player who wants every rule up front won't see them early (Theo might).
- **Two lines left the tour:** "Fallen pins come back at the back, worth 1" (the advance shows it) and the scoring box.
- **Boss intro.** The second shop's bosses line and the boss intro line ("Boss game: this rule holds all game.") come one after the other, with the Next game tap between them. Theo skipped the tour at the intro line. It could go.
- **Older than this change:** on load, the coach's first frame logs a caught `TypeError` (reading `game`) once. It is harmless.
