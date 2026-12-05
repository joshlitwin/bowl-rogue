# Shop playtest (5 December)

Five new-player agents played one shop live through `tools/shop-play.js` (harness: `docs/playtests/SHOP-HARNESS.md`). The shop comes before game 5, with $25, a rack with powers, a copy of a pin on the rack, powers, a ball, gear and Reroll. Each player did seven tasks without being told how, noting what they expected before each action and what happened, then played game 5 and took a 10-question quiz from memory. Real touch was not tested.

Reports: `nadia.md` (casual), `owen.md` (Balatro), `lorraine.md` (ten-pin league bowler), `ines.md` (careful reader), `kai.md` (impatient).

## Results
| Task | How it went |
|---|---|
| Swap two pins (drag) | Easy once found: 1 drag for Owen, Kai and Ines. Nadia and Lorraine first tried "Move $1" in the pin's box, which moves a power. |
| Level up a pin | 4 to 5 taps for everyone. It clicked on the matching yellow arrows and the "L2" preview with its Level up button. The best-liked flow, though the card says "L2" both before and after paying (Kai). |
| New pin onto a pin with powers | 3 tries (Owen, Nadia). It charges at once, with no confirm, and nothing says the powers carry over. Owen's first tap opened a Replace panel; a tap on a second pin while it was open bought and placed the pin at once. |
| Sell a power | 1 tap, but "Sell +$2" doesn't say pin or power. No confirm. The amount changes with which power is picked, and that small outline is the only sign of it. |
| Move a power | 1 to 4 tries. The price rose from $1 to $2 with no notice. |
| Buy and use a ball | Easy: it's in hand straight away, with a one-tap swap on the lane. The open pin box covered the Balls row once (Lorraine). |
| Reroll | 1 tap. It sits in the Pins row but rerolls every row, and its price rose from $2 to $3 with no notice. |

**Quiz:** 39 of 50 right. The misses were nearly all on things the tasks didn't cover: Q8 (a second bought ball), 5 don't-knows; Q10 (a fourth power on a full pin), 5 don't-knows; and Kai on Q3 (moved pins keep their powers).

## Top problems
1. **"Move $1" and "Sell +$2" in a pin's box act on the selected power, not the pin** (all five). Nothing points to dragging as the way to move a pin.
2. **Replacing a pin with powers charges at once, with no preview** (all five). The Replace panel, when it shows, doesn't say the powers and level carry over. Level up does have a preview.
3. **Reroll's place and prices:** it sits in Pins but rerolls everything. Reroll and Move prices rise with no notice.
4. **Lane, after the shop:** red "−4", "−10" and "−16" dropped scores with no reason seen (Lorraine, Kai, Ines). "Rent +5" sits among the costs.
5. **The win card's count-up starts below the target** and covers the winning ball's card (Nadia, Kai, Ines, and Bev in the tutorial re-test).

## What worked
- Tap an item, then rings light every pin it can go on.
- Drag to swap pins, free, with powers kept.
- The level-up arrows and the L2 preview.
- The bought ball ready in hand.

## Game bug found while building the harness
Reroll can empty the ball shelf: `rollShelf` leaves out balls already on the shelf. With two balls open the shelf ends up empty; with three, one ball.
