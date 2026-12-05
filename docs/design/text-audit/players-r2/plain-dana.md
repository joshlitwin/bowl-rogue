# Plain read: Dana (34, bus-ride match-3 and Wordle player, never played a roguelike)

Read from the corpus text only. I didn't open the screenshots because my task said to read only the corpus file.

## Part 1: quiz

- **Q1: 14.** 4+2+1 = 7. Target hit first gives multiplier +1, so ×2.
- **Q2: 90.** Strike +1 and Spark +1 make ×3, and 30 × 3 = 90. *Guess:* I took "first ball up" to mean the pin's first ball, not the game's first ball. If it was the game's first ball, the strike gives +3, so ×5 = 150.
- **Q3: 120.** Lane bell adds +1 more, so ×4.
- **Q4: 8, 12, 16.** Plain pins double. One Quick growth makes Growth 3 (triples) and two make Growth 4. I only understood that from the lane tip about Growth 3.
- **Q5: 6.** Lantern gives +1 Growth, so it triples instead of doubling.
- **Q6: 40.** Ball 9 counts as "ball 8 or later" at any level, so every fallen pin counts again: 20 × 2, multiplier ×1.
- **Q7: 20, then 30.** Burner +1 makes ×2. Adding Target +1 makes ×3.
- **Q8: 75.** Strike +1 and Huddle +1 make ×3. The four neighbours that fell are more than the 3 it needs.
- **Q9: 13.** 5 points, plus Rent's half of 16 (8 is more than the minimum of 5).
- **Q10: 32 (guess).** The Kingpin's own 2 at ×1, plus 30 with no multiplier. I'm not sure its own 2 counts.
- **Q11: 120.** Strike +1 and Spark +1 make ×3, and Late harvest's ×2 makes ×6. 20 × 6 = 120. I had to check twice that Late harvest isn't Harvest bell.
- **Q12: 18.** It was left standing twice, so +2, ×3.
- **Q13: 14.** The Bomb pin's 2, plus two pins at 4 × 1½ = 6 each.
- **Q14: 18.** Front line +1 and Target +1 make ×3. *Guess:* I assumed "the row nearest the red line" is what the text calls the "red-line row".
- **Q15: 240 (guess).** Strike +1, Lane bell +1, Trophy +2 (8 strikes ÷ 4), Burner +2. That's ×7, but Trophy and Burner "stop at ×6", so I said ×6 and 40 × 6 = 240. It could be ×7 = 280 if the strike and bell count after the cap. The text doesn't say which order.

## Part 2: how scoring fits together

Add up the values of the fallen pins, plus any bonus points. Start the multiplier at ×1 and add every "+1", "+2" and so on onto it. Multiply. Late harvest then doubles it. The Kingpin's extra is added at the very end.

A pin's value is a separate thing. Each ball it stands, it multiplies by its Growth (×2 normally, more with Quick growth or Lantern), with a ceiling of 32, 64, 81 or 128 depending on the pin. So pins *multiply* their value, while the ball multiplier *adds up*. Both are called growing or multiplying, and that's confusing.

Limits: many pieces "stop at ×6" unless you have Open roof (×10). Strikes, Lane bell and Strike chain seem uncapped. Late harvest goes past ×6.

Where I'm unsure: the order once the cap kicks in, whether "+ points" happen before the multiplier (the log notes say yes, which helped), and what a "piece" is.

## Part 3: line by line (worst 12)

1. **How a ball scores, step 3.** "Pieces that stop at multiplier ×6 add nothing past it. Everything else keeps adding." I think capped things fill up to 6 first. I can't tell what order they go in or what a "piece" is. **3**
2. **Harvest bell.** "A strike itself adds nothing to the multiplier, except multiplier +4 on a game's last two balls. Lane bell, Strike night and the first-ball multiplier +3 don't add." I'd read this as strikes being worth nothing, and I don't know why I'd buy it. The name is also nearly Late harvest. **3**
3. **Furnace pin.** "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6." I can't parse the sentence. Worth 2 more than what? Up to 6 what? **3**
4. **Distances (Bomb, Pull back, Lantern, Mirror, etc.).** "within 1⅓ spaces", "within 1½ spaces", "within 1⅔ spaces". What's a space? Why does Bomb use thirds while Lantern uses halves? **3**
5. **Growth (Plain pin, Quick growth).** "Doubles each ball it stands (Growth 2)" and "+1 Growth". I first read +1 Growth as +1 point. The lane tip fixes it, but only after I already have the pin. **2**
6. **Shield.** "Stands through 1 hit. When it does: it scores 3 times its value". It doesn't fall, but it scores? Does it stay up? **2**
7. **Huddle.** "Fallen pins come back around it." Come back where, and when? **2**
8. **Kingpin.** "add the standing pins' values, up to 40, with no multiplier." Does the Kingpin's own value score too? **2**
9. **Spark.** "Knocked down on its first ball (each game, and each time it comes back)". Is "its first ball" the ball it shows up on? **2**
10. **Fuse.** "doubles every standing pin, up to its limit." Whose limit, the Fuse's or each pin's? **2**
11. **Crown / Front line.** "the red-line row or the one behind it". Is the red-line row the row touching the line? Which way is "behind"? **2**
12. **Echo vs Ringer.** "fallen pins next to it count again" vs "standing pins next to it add their value too. They stay up." Each one makes sense alone, but together I'd mix them up. **1**

**Clearest 5:**
- Strike tip: a strike is ×2, and on the first ball ×4.
- Red line: a pin that crosses costs you its value, and a red number means it crosses next ball.
- Lane bell: each strike gets one more multiplier.
- Early close: the game ends after ball 7.
- Target pin: hit it first and get multiplier +1.

## Part 4: top problems

1. **"Pieces that stop at multiplier ×6 add nothing past it. Everything else keeps adding."** In what order do capped and uncapped things add? What's a "piece"?
2. **"A strike itself adds nothing to the multiplier, except multiplier +4 on a game's last two balls..."** Is this good or bad for me, and how is it different from Late harvest?
3. **"Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6."** What does this pin actually do?
4. **"within 1⅓ spaces" / "within 1½ spaces"** How far is that on the rack I'm looking at?
5. **"Growth 2" / "+1 Growth"** Is Growth a number I add, or a multiplier on the pin's value? Is it the same as "multiplier +1"?
6. **"Stands through 1 hit. When it does: it scores 3 times its value"** Does a pin that stays up score?
7. **"On a game's first ball: multiplier +3"** versus Spark's "its first ball". Which "first ball" does each line mean?
8. **"Knock down only this pin: add the standing pins' values"** Does the Kingpin also score its own value?
