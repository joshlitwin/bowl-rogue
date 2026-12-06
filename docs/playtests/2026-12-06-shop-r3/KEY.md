# Shop re-test answer key (6 December, build 994c21d)

Rebuilt by walking the shop in `tools/shop-play.js` (390x700) and from the code. The 5 December key was lost with /tmp.

## Start state (every player)
$25. Header: score 120/115, "Won +$9", the twist tile, the run's four bosses (these are random per start), cash.
Rows top to bottom (new order):
- **Balls** Big $6 at (83,140), Small $5 at (190,140); **Gear** Catch net $5 at (312,140)
- **Powers** Lantern $5 (83,240), Bomb $5 (195,240, has a "new" dot), Slow $3 (307,240)
- **Pins** Runner $6 (83,370, gold up-arrow: levels up yours), Huddle $4 (195,370), Burner $4 (307,370)
- **Rack** (shop view): headpin plain+Spark (195,565); 2 Twin (157,530); 3 plain (232,530); 4 plain (125,500); 5 Runner L1 with Quick growth + Head start (195,500); 6 plain+Rent (265,500); 7 plain (99,450); 8 plain (162,450); 9 Target (227,450); 10 plain (291,450)
- **Buttons** New run (62,640), Reroll "$2 next $3" (147,640), League game "reach 135" (280,640)

## The seven tasks: the ways that work
1. **Level up a pin.** Either (a) tap the shop Runner: card says "Levels up your Runner (L1 → L2).", your Runner gets a solid gold ring and a gold arrow, other pins a dashed pink ring; tap your Runner → L2 preview → "Level up $6"; or (b) tap your own Runner: its card already shows "Level up $6"; or (c) drag the shop Runner onto your Runner (gold outline while over it) → preview → Level up. Result: Runner L2, Growth 4 → 5 (Quick growth then 5 → 6). $6.
2. **Move a pin to the head spot.** Drag a rack pin onto the headpin: the two swap, free, powers go with each pin. ("Drag to move the pin" hint shows only where it fits.)
3. **New pin on a pin with powers.** Tap Huddle then a pin with a power, or drag Huddle onto it → preview "Huddle replaces a plain pin · Keeps Spark." → "Replace $4". Powers carry over. Replacing a levelled pin: the preview says the level goes. Nothing is charged until Replace.
4. **Sell a power, then move a power.** Tap the pin → its card shows the rule, power lines and band squares, **no Move/Sell** until a square is tapped (hint "Tap a power to move or sell it" only where it fits). Tap a square → it lights, "Move <power> $1" and "Sell <power> +$n" appear. Sell asks to confirm. Sell values = half the power's price rounded up: **Spark +$3, Quick growth +$2, Head start +$3, Rent +$2**. Move: tap Move, then the target pin; **$1, then $2, then $3** in this shop (resets each shop).
5. **Buy a ball and use it.** Tap Big/Small → card "… Swap it with the house ball on the lane." → Buy. It sits in the rack corner and is in hand on the lane at once (a swap box on the lane switches with the house ball).
6. **Reroll.** One tap: redraws pins, powers, balls and gear; rack unchanged. **$2, then $3** (+$1 each; resets each shop).
7. **Game 5, 4 frames.** Target 135 in 10 frames. Rent's "+5" and red crossing costs are expected for a drop-in player.

## Quiz (from memory)
| Q | Question | Answer |
|---|---|---|
| Q1 | Put a new pin on a spot where your pin has powers: what happens to the powers? | They stay, on the new pin (the preview says "Keeps …"). |
| Q2 | How do you move one of your pins to another spot? | Drag it onto that spot; the two swap, free. |
| Q3 | Does a pin you move keep its powers? | Yes. |
| Q4 | Selling a power gives you how much? | Half its price, rounded up (Spark $3, Quick growth $2, Head start $3, Rent $2). |
| Q5 | How do you move a power to another pin, and what does it cost? | Tap the pin, tap the power's square, Move, then the other pin. $1, then $2… (rises each move this shop). |
| Q6 | How do you level up a pin, and what changes? | Buy the same pin from the shop (gold arrow) onto yours, or tap your pin and Level up; level +1 (L1 → L2), Growth +1 for the Runner. |
| Q7 | What does Reroll do and cost? | Redraws every shop row (not your rack); $2, then $3. |
| Q8 | You own a ball and buy a second. What happens? | The new one replaces it, and you get half the old one's price back (Big → +$3). The preview says "Replaces Big ball +$3". |
| Q9 | How do you use a ball you bought? | It's already in hand on the lane; a box on the lane swaps it with the house ball. |
| Q10 | A pin has three powers. You try to add a fourth. What happens? | "All three slots are full." Nothing is bought. |
| Q11 (new) | In the shop, some of your pins get a pink dashed ring and one may get a gold solid ring. What's the difference? | Pink dashed: the picked piece can go there (replace/fit). Gold solid: that piece would level up this pin. |
| Q12 (new) | Can you put a shop pin or power on your rack without tapping twice? | Yes: drag it from the shop onto a rack pin; that opens the preview (Place/Replace/Level up, or Fit $n for a power). A drop never charges by itself. |

## New things to check (Josh, 6 Dec)
- **New order:** Balls and Gear, Powers, Pins above the rack. No scrolling.
- **Drag to place:** shop pin → rack pin opens the preview; power → rack pin opens the pin's card with the power lit and "Fit $n"; drop elsewhere cancels; on a full pin, "All three slots are full."; a ghost of the card follows the finger. Tap-then-tap still works (a power tap-then-tap buys at once).
- **Move and Sell only after tapping a power's square.** Nothing picked when a card opens.
- **Gold level-up ring** solid gold with dark edge vs dashed pink; bigger arrow on the rack pin and on the shop card.
- **"copy" wording gone:** "Levels up your Runner (L1 → L2)."; any "copy" on screen is a miss.
- **Frames:** game 5 counts frames ("Reach 135 within 10 frames", "9 frames left").

## Known by design
- A power tapped then a pin tapped buys at once (no Fit preview); only a drop shows Fit.
- Balls and gear are tap-to-buy (no drag).
- The bosses in the header differ per start (random run).
- Harness drags are touch events in Chrome, not iOS Safari.
