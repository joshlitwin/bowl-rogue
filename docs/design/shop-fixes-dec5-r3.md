# Shop fixes, round 3: from the 5 December shop re-test

These fixes follow the evening shop re-test (`docs/playtests/2026-12-05-shop-r2/`). Josh said yes to all five. They are in the working tree on `main` (724795f) and not committed.

Changed files:
- `labs/advancing-ten-pin/index.html`
- `tools/shop-fixes-test.js`: one check changed on purpose (a bare plain pin now asks first) and 26 added. It now runs 55 checks, including 8 in headless Chrome.
- `tools/drag-pins-test.js`, `tools/pieces-lab-test.js` and `tools/level-up-test.js`: only the lines whose behaviour or text changed on purpose. A plain pin now asks Place, Sell now has a confirm, and the copy's label now reads "Copy of your Runner: levels it up."
- `tools/advancing-run-bot.js`: a comment only. Its "confirm on a plain pin" step already covers bare plain pins.
- `/tmp/ta/shop-key.md`: the answer key, outside the repo. The copy from before this round is `/tmp/ta/shop-key.before-shopfix3.md`.

## 1. Level up from your own pin
| Finding | Change |
|---|---|
| All five players tapped their own pin first to level it up. That pin's card offered only Move and Sell. The only way in was picking the shop's copy first, which took 4 to 11 tries. | When the shop has an unbought copy of a pin you own, that pin's card on the rack shows a yellow **Level up $6** button, at the end of the band row. If you can't afford it, it shows greyed. Tapping it picks the copy and opens the same L2 preview as before, with **Level up $6** to confirm. Nothing is paid before that. Pins at level 3 don't show it, and neither does the Tutorial or a build attempt, which have no levels. `copyFor()` and `pwActs()`. |
| No card said what a copy does. | A picked copy's card has a yellow line: "**Copy of your Runner: levels it up.**" Its screen-reader label says the same. |
| Ines tapped the yellow arrow over her Runner, and the tap went to the plain pin behind it. | The yellow arrows stay. A tap on an arrow now goes to the pin it is drawn over (`arwAt()`), whatever spot lies under it. |

## 2. Every pin you place asks first
| Finding | Change |
|---|---|
| A bare plain pin took the pin in one tap. Ines bought a Runner straight onto one by accident. | Every spot opens the preview. On a bare plain pin it reads "Huddle replaces a plain pin" with **Place $4**. That is one extra tap. × backs out, and a tap on another pin moves the preview there, as before. |
| The preview didn't say what happens to a level. Owen wouldn't risk his L2 Runner. | When the pin being replaced is levelled, the preview says so: "Huddle replaces Runner L2 · Keeps Quick growth, Head start. **The level goes.**" With no powers it reads "No powers to keep. The level goes." A level-1 pin gets no level line. `replInfo()`. |

## 3. Sell asks once
| Finding | Change |
|---|---|
| Sell was the only action with no confirm, and it sat right beside Move (Kai, Lorraine, Owen). | Tapping **Sell Spark +$3** turns the card's buttons into the question "**Sell Spark +$3?**". A **Sell +$3** button appears on the card's right, where Replace and Level up sit. That keeps the confirm away from where Sell was, so two quick taps in one place don't sell. The card's × backs out to the pin's Move and Sell. A tap on another pin or band drops the question too. One extra tap. |

## 4. The next price shows before you pay
| Finding | Change |
|---|---|
| Move went from $1 to $2 and Reroll from $2 to $3, and all five players saw it only after paying. | **Reroll** reads "⟳ Reroll" over "**$2** next $3" from the first visit, so the first rise can be seen before the first tap. The button is no wider than before. Showing the next price only after the first reroll wouldn't have warned anyone about the first rise. |
| | **Move:** the price on the button stays as it was. Once Move is tapped, the card that waits for the target pin reads "Move Quick growth **$1** next $2". The money is paid on the target tap, so the rise shows before it. I didn't add the next price to the Move button itself, because the pin card is already the tightest screen. |

## 5. Bug: the × on a picked shop item
| Finding | Change |
|---|---|
| Owen's shots 004 to 006: he tapped the small × on the picked Lantern's price tag, and the shop stayed dimmed. Nadia had the same. **Cause:** the callout above a power or ball card pointed down at the card's top edge. Its arrow sat over the price tag's ×, and the arrow took the tap. In Chrome at 390x700, `elementFromPoint` at the × gave the arrow. | The arrow no longer takes taps (`pointer-events:none`), and the callout now sits above the price tag rather than the card (`placeCallout`). Its arrow now points at the ×. Checked in Chrome at both sizes, for a picked power, pin and ball. |

## Checks
- **All 27 tests in HANDOFF's list pass**, including coach-test (62 checks), and so does `npm test` (errors 0). Two of them failed only on lines that changed on purpose, and I updated those lines:
  - pieces-lab-test: placing a pin now taps Place, and selling now taps the confirm.
  - level-up-test: the copy's label text.
- `drag-pins-test` (22) and `controls-test` (14) pass. `drag-pins-test`'s plain-pin check now expects Place first.
- **`node tools/shop-fixes-test.js`: 55 checks, all pass.** The new checks cover:
  - Level up from your own pin: the button, the same preview, paying only on confirm, gone once bought, absent with no copy, greyed when poor.
  - The copy's line, and a tap on the arrow (jsdom, and in Chrome).
  - The plain-pin Place confirm and its ×.
  - The level-lost line, with and without powers, and absent at level 1.
  - The sell question, its ×, a tap elsewhere dropping it, and the sale on confirm.
  - Move's and Reroll's next price.
  - The × on a picked power, pin and ball, in headless Chrome at 390x700 and 360x600.
  - Against the old file, the first new check fails.
- **Bots:**
  - The run bot (`npm run -s advancing-run-bot`) places pins on plain spots and confirms: errors 0. Its two runs bought Huddles and Crowns and reached games 9 and 10.
  - The powers bot (`npm run -s powers-bot`) had errors 0, and `npm run bot` had errs 0.
- **`tools/coach-walk.js` at 390x700 and 360x600 through game 4:**
  - Every step came, with no page errors.
  - At 360 the first shop's steps were marked passed or late, the driver timing quirk the earlier notes describe. At 390 they went pows, fit, pins, shopnext in order.
  - No duplicate power was offered, so the dupe step didn't come up. coach-test covers it.
  - No bot sells powers.
  - `boss-bot` and `ten-pin-bot` play other labs, which this round doesn't touch.
- **Screenshots, looked at, at 390x700 and 360x600.** Nothing scrolls on any of them (`/tmp/ta/r3/shots/`):
  - The shop.
  - Runner's card with Level up (each band picked), Target's card, and Level up greyed when poor.
  - The Level up preview opened from the pin.
  - The copy's card.
  - The sell question for Quick growth and for Spark.
  - Place on a bare pin, and Replace over Runner L2 and over Twin L2 with no powers.
  - The Move waiting card with its next price.
  - The picked Lantern with its × clear of the arrow.
  - Reroll before and after a reroll.
  - A boss game's Next button beside the new Reroll.
- **`tools/shop-play.js` still works.** I ran start, one tap (the Runner's card, with Level up showing) and stop.
- **Not tested:** real touch, iOS Safari, motion and sound. All taps were mouse or synthetic events.

## Open for Josh
- **Level up's place on the card.** It sits at the right end of the band row. On a pin with powers that puts it beside the power squares, though it acts on the pin. Its yellow fill sets it apart from the power buttons.
- **Reroll shows its next price from the start.** If that reads as clutter, the other choice is to show it only after the first reroll. That would leave the first rise unannounced.
- **Older than this round, not fixed:** at 360 wide a long boss name on the Next game button ("Rising tentacle") loses its last letter. The new Reroll is no wider than the old one, at 73 px against 74.
- **Left from the re-test, not in this brief:**
  - After the shop, "Rent +5" and the red crossing costs on the lane mean nothing to players who skipped the tour.
  - Which rack pins carry powers is hard to see.
  - Move's card shows the power's own Growth line, e.g. "(2 → 3)", not the target pin's.
  - A prize pin from the claw is still placed with no preview. It is free, and it isn't part of the shop.
