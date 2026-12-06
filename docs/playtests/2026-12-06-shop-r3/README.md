# Shop re-test on the round 5 build (5–6 December, late)

The same five kinds of player as `2026-12-05-shop-r2/`, as fresh agents, ran the same seven tasks on `main` at `994c21d`: the new row order (Balls and Gear, Powers, Pins above the rack), drag to place, Move and Sell only after tapping a power, the gold level-up ring, and frames. Harness: `tools/shop-play.js`. Real touch wasn't tested; the drags are Chrome touch events. Reports: `nadia3.md`, `owen3.md`, `lorraine3.md`, `ines3.md`, `kai3.md`. Answer key: `KEY.md`.

The quiz gained Q11 (the pink and gold rings) and Q12 (other ways to place).

## Tasks
| Task | r2 | This round |
|---|---|---|
| Level up | 4, 4, 4, 9, 11 tries | **2–3 for all five**, none lost |
| Move a pin to the head spot | 1–2 | 1 for four players; Lorraine 3 (two taps first) |
| New pin onto a pin with powers | the preview read right | the same, all five: "Keeps Spark, Head start." |
| Sell, then move a power | Sell had no confirm | clean for all five; Sell's confirm is liked |
| Buy and use a ball | in hand at once | the same, but the card's "Swap it with the house ball on the lane" left four unsure they'd used it |
| Reroll | 1 tap | 1 tap; "next $" read by all |

## Quiz (Q1–Q10 as before; Q11–Q12 new)
- **Q1–Q10: 45/50.** Lorraine 8, Kai 9, Ines 9, Owen 9, Nadia 10. In r2, Q8 and Q10 were don't-knows for all five.
  - Q8 (second ball): 3/5. Kai, Nadia and Ines read "Replaces … +$3" on the card.
  - Q10 (fourth power): 2/5. Nadia and Owen tried it and read "All three slots are full."
- **Q11 rings:** 3/5 clearly right (Lorraine, Kai, Ines). Nadia and Owen were half right.
- **Q12 drag to place:** 2/5 (Nadia and Owen). Both found it by dragging a power unprompted and got "Fit $n". Nobody dragged a shop pin; Lorraine, Kai and Ines only tapped.

## The new things
- **New row order:** no one mentioned it, and no one hunted for a row. No scrolling seen.
- **Move and Sell only after tapping a power:** worked for all five. Buttons named the power ("Move Rent $1", "Sell Spark +$3"), and nobody read them as acting on the pin.
- **Gold ring:** "Levels up your Runner (L1 → L2)" with the gold ring "told me straight away which of my pins the card was for" (Lorraine). Three of five can explain gold against pink.
- **Drag to place:** works where tried (Nadia and Owen: power → pin, then Fit; full pin → "All three slots are full."). It wasn't discovered by the three who prefer tapping. **Still needs your iPhone check.**
- **"Copy" is gone:** every quoted level-up line reads "Levels up your Runner (L1 → L2)." Kai said "the shop copy" in his quiz, his own word.

## Still wrong
1. **Level up from your own pin looks like it charged when it didn't** (Nadia, Owen; Lorraine, Kai and Ines noticed the L2 label). Tapping "Level up $6" on your pin opens a preview card already labelled **L2**, with the same "Level up $6" button in a new place. A second tap pays. Nadia and Owen thought the first tap had failed. After paying, the card still reads L2 (Kai). Checked: `owen3/shots/002` → `003`. The fix needs a clear before/after (L1 → L2, Growth 4 → 5) and a different label on the preview's button.
2. **Levelling from your pin uses up the shop's pin without saying so** (Nadia, Owen: "SOLD" appeared). Owen: Target had no Level up and nothing said why.
3. **The drag hint for moving a pin is crowded out.** A pin card with powers now shows "Tap a power to move or sell it" and not "Drag to move the pin" (checked: `lorraine3/shots/016`). Lorraine tapped twice before finding the hint inside a power's box. Ines saw it missing from powered pins.
4. **Confirms are uneven:** Level up, Sell, Replace and Fit ask; Move power, Reroll and the pin drag don't (Owen, Kai, Ines, Nadia). Nobody made a mistake from it.
5. **The ball card's "Swap it with the house ball on the lane"** reads as a step to do, but the bought ball is already in hand (Lorraine, Kai, Ines, Owen).
6. **An open rack card covers the Pins row**, so a tap on a shop pin does nothing until it's closed (Nadia, Ines).
7. **Level up never says what a level does** (Ines, Nadia); only the preview's numbers show it.
8. **Unexplained marks:** the blue tier diamond on some shop pins (Lorraine, Kai, Ines). "COMMON" and "Fit" were new words to Owen and Nadia.
9. **Lane, after the shop:** the red crossing costs meant nothing to all five, the same as r2. This is expected for a game-5 drop-in, and their game 5 scores (2–34 after 4 frames) match r2's.
