# Shop and walkthrough fixes from the 5 December playtests

These fixes follow the new-player shop test (`docs/playtests/2026-12-05-shop/`) and the Mult walkthrough re-test (`docs/playtests/2026-12-05-mult-tutorial-r2/`). Josh said yes to all six. They are in the working tree on `main` (551c0ae) and not committed.

Changed files:
- `labs/advancing-ten-pin/index.html`
- `tools/level-up-test.js`, `tools/powersfx-test.js` and `tools/coach-test.js`: only the lines whose text changed on purpose.
- `tools/shop-fixes-test.js`: new, 29 checks.
- `tools/advancing-run-bot.js`, `tools/boss-bot.js` and `tools/ten-pin-bot.js`: a plain pin that carries powers now asks before it is replaced. These bots used to drop a pin straight onto such a pin, so they now tap Replace in that one case. Everything else they do is unchanged, and they still don't buy levels.
- `/tmp/ta/shop-key.md`: the answer key, outside the repo. The copy from before is `/tmp/ta/shop-key.before-shopfix.md`.

`docs/playtests/SHOP-HARNESS.md` needed no change. It doesn't describe the shop.

## 1. Replacing a pin: a preview, then Replace $N
| Finding | Change |
|---|---|
| Replacing a pin that has powers charged at once, with no preview (all five players). | Placing a new pin on a pin that isn't bare opens a preview on that pin. "Bare" means plain with no powers. The pin is outlined on the rack. The preview reads "Huddle replaces Runner L2" and "Keeps Quick growth, Head start." (or "No powers to keep."), and draws the new pin wearing the kept bands. The button is **Replace $4**. Nothing is paid until it is tapped. × backs out. |
| With the Replace panel open, a tap on a second pin bought and placed at once (Owen). That pin was plain and carried Rent. Such pins never asked. | A plain pin that carries powers now asks too. While a preview is open, a tap on another pin moves the preview there and never buys. On a bare plain pin it reads "Huddle replaces a plain pin" with **Place $4**. Tapping the same pin again closes the preview. |
| One extra tap at most. | A bare plain pin with no preview open still takes the pin in one tap, as Josh set on 3 December. Every other spot takes one more tap: Replace. |
| Level up had the preview but its button showed no price. | The button reads **Level up $6**, so it matches Replace. |

`replInfo()` builds the preview. The Replace and Level up previews now sit on the rack, pointing at their pin, instead of at the offer card.

## 2. Power actions name the power
| Finding | Change |
|---|---|
| "Move $1" and "Sell +$2" read as acting on the pin (all five). | The buttons read **Move Quick growth $1** and **Sell Quick growth +$2**, using the name of the picked power. |
| The picked power was shown only by a small outline. | The picked band has a yellow frame and fill, and the other bands dim. The power's line in the card turns yellow, e.g. "**Quick growth:** Growth +1…". |
| Hide the buttons with no power picked or no powers. | A pin with no powers shows no buttons, as before. A pin with powers still picks its first power when tapped, which was Josh's call on 3 December, so the buttons always name a power. I kept that call rather than hiding the buttons until a band is tapped. |
| Nothing said how to move a pin. | A small grey "Drag to move the pin" shows in a pin's card. It appears only where it fits on a line already there: beside Sell, or as the only extra line under a pin with no powers. If it would take a line of its own beside buttons, it is left out. At 360 wide that happens with long power names such as Quick growth. |

With long power names the two buttons sit on two lines, which is one line taller than before. The card still clears the rack at both sizes.

## 3. Reroll
| Finding | Change |
|---|---|
| Reroll sat in the Pins row but rerolls every row. | It moved to the bottom row, between New run and the Next game button. That reads as an action on the whole shop, as in Balatro, and the three pin cards now get the full row. To make room, the Next game button shows two lines: the game (with the boss's sign on a boss game), then "reach 135 ▶". |
| Its price rose with no notice. | The button reads **⟳ Reroll $2**, then $3 and so on. Move's price shows on its button (item 2). |
| Reroll emptied the ball shelf. `rollShelf` left out the balls already on it, so with two balls open the shelf ended empty and with three it kept one. | It takes balls that weren't on the shelf first, then the ones it showed, so the shelf stays full. When enough balls are open the draws are unchanged. |

The callout's "narrow beside Reroll" placement no longer comes into play. It is left in place and does no harm.

## 4. Win card
| Finding | Change |
|---|---|
| The count-up started at 0, so for a moment it read as a loss (Nadia, Kai, Ines, Bev). | It counts from the target up to the score (115 → 120 beside "Target 115"). The bar starts filled to the target's notch, then fills the rest. The Game recap still climbs ball by ball from 0, because that is its point. |
| WON covered the winning ball's score card at once, so how the ball scored went unseen (Nadia, Ines, Mara). | A winning ball's card now shows for 1.2 s (`WONCARD`), then WON for 1.3 s as before, then the card. A touch during the 1.2 s moves on to WON, and a tap on WON skips to the card as before. A boss win shows the card, waits 0.5 s, then shows its Beaten moment. A loss is unchanged. Bots and driven browsers still end at once. The 2 December change, the last ball scoring on the lane, still holds. |

## 5. Walkthrough: second copies
| Finding | Change |
|---|---|
| Mara bought a second Spark in shop 1 and the second-copy line never came. | **Why:** the line is a floating step, and floating steps only showed when no ordered step was due. In the first shop "Next game when you're ready" is due the whole time, so the line could never show there. Also, right after a step that let a tap through, the coach goes quiet for up to 12 s while a card is open, and a picked offer counts as an open card. **Fix:** the step is marked `urgent`. When its moment comes it steps in front of whatever step is up, in any shop including the first, even during the quiet. Once the copy is placed or put back, the step it replaced comes back. |
| "Two Sparks on two pins add to a ball once" read two ways (Theo), and seemed to clash with Head start on two pins both counting. | The line now reads "Sparks on two pins: only one adds to each ball. Twice on one pin, it gets stronger: see its card." For pins: "Crown pins: only one adds to each ball, the one that adds most." How a ball scores now says "Two pins of a kind, or a power on two pins: only one adds to each ball, the one that adds most." It adds "A power that changes its own pin (its Growth, its value) works on every pin it's on. Twice on one pin, a power gets stronger." That scopes the rule to what adds to a ball. |
| Spark's "Twice on a pin: within 2 balls. Three times: 3." meant nothing to three players. | It now reads "Twice on one pin: still +1 Mult, but its first 2 balls count. Three times: its first 3." |

## 6. Walkthrough: the strike lines and the re-test's smaller findings
| Finding | Change |
|---|---|
| "A strike on ball 1 scores ×4" and the later "A strike is +1 Mult, so ×2" read as two rules (Mara, Bev, Theo). | The later lines build on game 1's line, and each is 20 words or fewer. |
| | Strike step: "That X is a strike: +1 Mult. Mult starts at 1, so ×2. On ball 1, +2 more: ×4." |
| | Card step with no strike yet: "Points × Mult. A strike: +1 Mult, ×2. On ball 1, +2 more: ×4. Tap for how a ball scores." |
| | Card step on a strike: "That X: a strike, +1 Mult: ×2 (×4 on ball 1). Points × Mult. Tap for how a ball scores." |
| | How a ball scores now says "+2 more: ×4", where it said "+3 Mult: ×4". |
| The frame boxes still read as points. | A ball's count now has a small grey pin beside it ("7▮"). A strike stays "X". There is no new text. |
| Spark's "first ball it faces" fired on later balls when the pin came back (Mara). | Spark now reads "Knocked down on its first ball: +1 Mult. Each game, and each time it comes back, it has a new first ball." With more copies: "…within its first N balls… its N balls start again." The retired Spark pin's text matches. |
| "Rent +5" printed where the crossing costs go (Sam). | On the score card, what added sits right under points × Mult, e.g. "Spark +1 Mult  Rent +5". What the ball cost (−4) is on its own line under the rule. |

## Checks
- **All 27 tests in HANDOFF's list pass**, including coach-test (62 checks) and powers-test. So do `drag-pins-test`, `controls-test`, `npm test`, `npm run bot` (errs 0) and `npm run -s advancing-run-bot` (errors 0).
- **One flaky test, older than this work.** `gear-stays-test` fails its first check about one run in five, both before and after these changes: 6 of 25 runs before, 4 of 25 after. A rare gear only makes the next shop's draw 35% of the time, so it can drop off its hook. It is not caused by this work. It is left for later.
- **Tests updated where the text changed on purpose:**
  - level-up-test: the buttons now read "Level up $6" and "Replace $4".
  - powersfx-test: Spark's new line.
  - coach-test: the new second-copy line.
- **`node tools/shop-fixes-test.js`: 29 checks, all pass.** Run against the file as it was before, its Replace and first-shop checks fail. It covers:
  - The Replace preview. Nothing is charged before Replace, the powers are kept, a second pin tap only moves the preview, a plain pin with Rent asks, and × backs out.
  - Move and Sell named, the picked band and line lit, and Move's rising price.
  - Reroll's place and its price.
  - The reroll shelf with two and with three balls open, six rerolls each.
  - The win card counting from the target.
  - The winning ball's card before WON, and a touch moving on.
  - The dupe step in shop 1, with "Next game" up and the coach quiet, coming back to "Next game" after it.
  - The strike and Spark lines.
  - The score card's rows and the pin mark on the boxes.
- **Screenshots, looked at, at 360x600 and 390x700.** Nothing scrolls at either size.
  - The Replace preview: Runner with two powers, the plain pin with Rent, a bare pin, and Level up.
  - Pin cards with a power picked: Quick growth, Spark, Rent, Twin with no powers, and a plain pin.
  - Reroll beside Next game, on a league game and on a boss game.
  - The flow after a real winning throw in Chrome: card, then WON, then the win card.
  - The dupe step in the tutorial's first shop, and after it.
  - The strike step and the card step.
  - Boxes and score cards.
  - How a ball scores with all six items.
- **`tools/coach-walk.js` ran at 390x700 and 360x600 through game 4**, with Spark picked and DUPE.
  - Every step came in order, the dupe step included, with no scrolling and no page errors.
  - In one 390 walk the first shop's steps were skipped (`pows:passed`), the driver timing quirk the 5 December notes already describe. A rerun at 390 went pows, fit, pins, shopnext in order.
- **`tools/shop-play.js` and `tools/tut-play.js` still work.** For each I ran start, one tap and stop, and the screenshots looked right.
- **Not tested:** real touch, iOS Safari, motion and sound. All taps were mouse or synthetic events. The 1.2 s card before WON has not been seen by a person: Josh asked on 3 December for less waiting after a win, so judge it in hand.

## Open for Josh
- **Is Reroll in the right place?** It is beside Next game. A tap on it by mistake costs $2. Josh hasn't seen it.
- **Kai's Level up confusion was not touched.** The preview's title says "Runner L2", and so does the pin afterwards. It could read "L1 → L2".
- **Left from the re-test, not in this brief:**
  - Late harvest's "×2 Mult".
  - A ball under the Pin quota shows no "+0" card.
  - "Drag the ring to aim" read as "aim at this pin".
  - Other powers can't be read while a shop step shows.
