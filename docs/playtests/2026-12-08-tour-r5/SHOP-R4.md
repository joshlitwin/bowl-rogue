# Shop re-test on the Pro shop counter (8 December, evening)

Two returning players who had "never worked out the shop" (`tools/shop-play.js`, the counter fixture: shop before game 5, $25), with the new held-drag screenshot (`NNN-drag-held.png`). Prompt: `docs/playtests/2026-12-08-prompts/shop-player.md` (round 3's tasks plus "buy something, then take it back", a first-look section written before touching anything, and Q12–Q13 on Undo and Sell). Reports: `nell-shop.md` (casual), `dev-shop.md` (Slay the Spire, Balatro, Backpack Hero). Real touch wasn't tested.

## Josh's question: does the counter need labels (balls, powers, pins, gear, Sell)?
From the first look, before touching anything, both named correctly: the pins for sale, the rings as powers you put on a pin (both guessed it), the balls, the Sell box as a drop zone, the bottom buttons (Undo, Reroll, Next). Neither knew:
- **the gear shelf** (the short bar at the rack's bottom right; "no idea", both; Nell tapped it, nothing happened, 036). It was empty in the fixture.
- **the ball spot** (the dashed oval; both guessed "maybe a ball slot"). The ball card's "Swap it with the house ball on the lane" confused both, as no house ball shows in the shop.
- **Catch net** (Dev: "some gadget card, not a pin"); Nell never opened it.
- **what Sell takes** (Dev expected pins too; a pin dragged there just snapped back with "Plain" in the bar).

So the four sections read without labels; the empty ball spot and the empty gear shelf don't, and Sell's limits aren't shown.

## Tasks
Both did every task (level up, pin to the head spot, new pin onto a powered spot, sell and move a power, buy and use a ball, reroll, buy and undo, game 5). Tries: level up 4 (Nell), 2 (Dev); everything else 1–2.

## What went wrong
1. **Drops miss the spot under the thumb (both, top problem).** The held piece is drawn about 40 px above the finger and the drop follows the piece. Level up dropped on the pin's body: nothing, twice; a Runner placed on a back spot by mistake ($6, undone); a swap with the wrong pin; a power moved to the wrong pin ($1 lost). Both learned to "aim low" and then got every drop right. With the held screenshot they could read the label before letting go, and that's how they recovered.
2. **A rack pin's card shows its powers as bare rings** (both): no name, no rule, and tapping a ring does nothing, so they couldn't tell what they were selling or moving. The shop's rings have cards; owned ones don't.
3. **Silent refusals:** a pin dragged to Sell snaps back (bar says only "Plain"); a level-up drop on the body does nothing with no message.
4. **Move's price rises ($1, then $2) with no warning until mid-drag** (Dev). **"Replace" doesn't say the powers carry over** (Dev). **Reroll greys out Undo with no warning** (Nell).
5. **Small:** the yellow "unread" square on a new power (both asked); "Fit" for buying a ring (Dev); long press does nothing (Dev expected a tooltip).

## What worked
- **The top bar's readout while holding** ("Place · $6", "Level up · $6", "Swap", "Replace · $4", "Sell · +$2", "Move · $1", "Buy · $6", "Fit · $3", "Replace · $5 +$3"): both called it the thing that taught them the shop.
- **Undo**: full refunds, used by both.
- The shop Runner's card line "Place it, or level up your Runner (L1 → L2)", and the gold ring for Level up.
- The bought ball was on the lane, already chosen, in game 5.

## Quiz
Both right on Q1 (powers carry over), Q2 (drag, free swap), Q5 (drag the ring out of the card; $1 then $2), Q6 (same kind levels up, L1 → L2), Q7, Q8, Q9, Q12 (Undo, one step). Q10 (a fourth power) 0/2. Q4 (sell = half price) neither sure. Q13: both said powers; Dev saw it refuse a pin.
