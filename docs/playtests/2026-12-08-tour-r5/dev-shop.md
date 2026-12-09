# Shop playtest r4 (the Pro shop counter): dev (Dev, 26, deckbuilder player)

(Handed back as text; `tools/shop-play.js` with the held-drag screenshot; screenshots were in /tmp/shopplay/dev/shots/ 001–060 and are not kept.)

## 0. First look (before touching anything, 002)
- **Top bar.** "120 / 115" last game's score against the target; "Won +$9" my winnings; the moon plus four monster faces are opponents or bosses on a ladder, the fox in the pink box the next one; $25 my money.
- **Shelf with prices.** Pins for sale: Runner $6, Huddle $4, Burner $4. The yellow up-arrow by Runner might mean "upgrades one you own". Catch net $5 is some gadget card, not a pin.
- **Sell box.** A drop zone: drag my stuff there for cash, like Balatro.
- **Row with rings.** Lantern $5, Bomb $5, Slow $3. Rings you put on a pin, so powers. The little yellow square on Bomb: no idea.
- **Round things.** Big $6 and Small $5 are bowling balls you swap in.
- **Big area with pins.** My rack, head pin at the front. Coloured collars or bands are its powers. The orange pin matches the shop Runner and has the same arrow.
- **Dashed circle, bottom-left.** An empty slot, maybe for a ball.
- **Small bar, bottom-right.** No idea.
- **Buttons.** New run restarts; Undo (grey) takes things back; Reroll ($2, next $3) restocks; "League game reach 135" starts game 5.

Wrong once used: the Sell box only took a ring, not a pin (042, 043); the red collars aren't powers (the Target pin's card showed only its blue ring, 029); long press does nothing, tap opens the info (003, 004); the moon is the game's rule, "Late harvest" (044); the top bar also turns into an action label while you drag (010, 014, 021); the small bar bottom-right: never found out.

## 1. How far I got
- All of tasks 1–7 and 6b. None abandoned.
- Money $25 → $6: level-up $6, Huddle $4, Big ball $6, ring moves $1 + $2, reroll $2; sold a ring +$2; Slow $3 bought then undone.
- Game 5 after 4 frames: 19 / 135 (060).

## 2. Each task
- **1. Level up:** tapped my Runner (004), tapped a ring in its card: nothing (005); the shop Runner's card said "level up your Runner (L1 → L2)" (006). Drag 1 (008/009): let go on my Runner's body, nothing, "because the dragged pin is drawn about 40pt above my thumb". Drag 2 (010/011): lower, "Level up · $6", $25 → $19, two gold pips, "Runner L2", Growth 4 → 5 (012).
- **2. Pin to the head spot:** drag 1 (014/015) "Swap", but with the pin one spot off; drag 2 (016/017) aimed well below the head: Runner became the head pin, kept its rings and pips. Free.
- **3. New pin onto a spot with a power:** 1 drag (021/022), "Replace · $4", $19 → $15; Huddle had the purple ring (023).
- **4. Sell, then move:** Sell, 1 try (024/025): ring out of Huddle's card onto Sell, "Sell · +$2". Move, 2 tries: 027/028 "Move · $1" but it landed on the Target pin, not Huddle, $1 wasted; 030/031 from Target's card, aimed lower, "Move · $2", landed on Huddle.
- **5. Ball:** Big's card "Swap it with the house ball on the lane" (032); dragged onto the dashed circle, "Buy · $6" (034/035). In game 5 "Big" was already selected and on the lane (044).
- **6. Reroll:** 1 tap (039), $8 → $6, the Small ball stayed, "$3 next $4", Undo stayed grey.
- **6b. Undo:** "Fit · $3" put Slow on Runner (036/037); Undo (038): back to $8, Slow back on the shelf.
- **7. Game 5:** +2 (047), +34 (051), +2 −6 (056), +1 −14 (060): 19.
- **Extra:** dragged a plain pin to Sell (042/043): the bar just said "Plain", Sell didn't light, the pin snapped back.

## 3. Quiz, from memory
- Q1. They stay on the spot; the new pin gets them, the old pin is gone.
- Q2. Drag it onto the other spot; they swap, free. Aim low: the pin floats above your thumb.
- Q3. Yes (Runner kept its rings and pips).
- Q4. $2 for the one I sold; always $2 or half price: don't know.
- Q5. Tap the pin, drag the ring out of its card onto another pin. $1, then $2.
- Q6. Drag the same kind of pin from the shop (it shows an arrow) onto yours, pay its price. L1 → L2, Growth 4 → 5, gold pips.
- Q7. New stock; $2, $3, $4; the Small ball stayed; can't be undone (guess).
- Q8. The new one replaces the old and you get $3 back (the card said so; not done).
- Q9. Drag it to the dashed circle; on the lane it's already selected.
- Q10. Don't know. Guess: refused.
- Q11. Pink dashed: every spot you can drop on; gold solid: the spot where it would level up (partly a guess); pink solid: the one you're over.
- Q12. Yes, Undo. One step; it went grey after reroll.
- Q13. Rings, for +$2. It refused a pin. Balls: don't know.

## 4. Top 5 problems
1. **Drops miss the spot I aim at.** The dragged item is drawn about 40pt above my thumb, and the target follows the item: the level-up drop did nothing (009), a pin swapped with the wrong pin (015), a ring moved to the wrong pin for $1 (028).
2. **Rings on my pins have no names or text.** The pin card shows coloured rings only, and tapping them does nothing (004, 005, 018, 029). I expected a tooltip, like the shop rings get (019).
3. **The ring-move price goes up with no warning:** $1, then $2, only seen mid-drag (027, 030).
4. **"Replace · $4" doesn't explain itself:** nothing says the ring carries over or that the old pin goes for nothing (021).
5. **No explanation for refusals or penalties:** selling a pin snaps back with no message (042/043); in game, red "−6" and "−14" with no explanation (056, 060).

## 5. Top 3 things that worked
1. **The top bar labels the action while you drag:** "Level up · $6", "Swap", "Replace · $4", "Sell · +$2", "Move · $1", "Buy · $6", "Fit · $3". I always knew the verb and the cost before letting go.
2. **Tap-to-read cards are clear,** especially the shop Runner's level-up line (006) and "Replaces Big ball +$3" (040).
3. **Undo refunded cleanly (038), and the bought ball was on the lane already (044).**

## 6. Words
- "Place it, or level up your Runner (L1 → L2)." (006); "Level up · $6" (010); "Runner L2 … Growth 5" (012).
- Confusing: "Fit" (036, it's just buying a ring), "Replace" (021, no mention of the ring), "Growth" (004), "house ball" (032), "Plain" as the only bar text when Sell refused a pin (042), the crossed-out "$7" on Mirror (039), the yellow square on Bomb (002), red "−6"/"−14" (056, 060).
