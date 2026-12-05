# Marcus (Balatro / StS / Luck be a Landlord, new to this game)

Read from the corpus text only. I did not open the screenshots.

## Part 1: quiz

- **Q1: 14.** 4+2+1 = 7 points. Target +1 makes ×2.
- **Q2: 90.** Strike +1 and Spark +1 on ×1 give ×3, and 30 × 3 = 90. If that was also the game's first ball, the strike gives +3, so ×5 = 150. The question doesn't say.
- **Q3: 120.** Lane bell adds +1, so ×4.
- **Q4: 8 / 12 / 16.** Growth 2 doubles it. One Quick growth makes Growth 3, two make Growth 4.
- **Q5: 6.** Lantern gives +1 Growth, so Growth 3. Guess: "next to" includes this pin.
- **Q6: 40.** Ball 9 counts for Encore at any level, so the 20 counts twice. The multiplier stays ×1.
- **Q7: 20, then 30.** Burner +1 makes ×2. Adding Target makes ×3.
- **Q8: 75.** Strike +1 and Huddle +1 make ×3 (four fallen neighbours is at least 3).
- **Q9: 13.** 5 plus Rent (half of 16 is 8, which beats the minimum of 5) = 13, at ×1.
- **Q10: 32.** The Kingpin's own 2 at ×1, plus 30 added with no multiplier. Guess: the Kingpin's own value still scores.
- **Q11: 120.** Strike +1 and Spark +1 make ×3. Late harvest doubles it to ×6, and 20 × 6 = 120.
- **Q12: 18.** The Sleeper stood through two balls where pins fell, so +2 and ×3, and 6 × 3 = 18.
- **Q13: 14.** The Bomb pin's 2, plus 4 × 1½ twice = 2 + 6 + 6, at ×1.
- **Q14: 18.** Front line +1 and Target +1 make ×3. Guess: "the row nearest the red line" means "the red-line row".
- **Q15: 280, or 240.** Strike +1, Lane bell +1, Trophy +2 (8 strikes / 4) and Burner +2 sum to ×7. But Trophy and Burner "stop at ×6". If the capped pieces count last, I'd get ×6 = 240. My guess is ×7, because of "Everything else keeps adding".

## Part 2: how scoring fits together

Points come first: the values of the fallen pins plus flat adds (Crowd, Rent, Echo, Shield, Bomb's 1½). Then comes the ball multiplier. It starts at ×1, and every "multiplier +N" adds to it. That makes it Balatro's +Mult, not ×Mult. Strike, Target, Burner and the rest all just sum. Some pieces stop adding at ×6. Strike, Lane bell and similar pieces don't. After that, one real ×2 (Late harvest) can go past ×6. Kingpin and Runaway get added at the end with no multiplier.

Pin value is a different thing. Growth multiplies a standing pin's value every ball (Growth 2 is ×2 per ball), up to a cap of 32, 64, 81 or 128. That part is the real exponential ×Mult, and it lives on the pins, not on the ball. Confusingly, "+1 Growth" is additive to the per-ball factor. So the word "doubles" means pin value, and "multiplier" means the ball. Fuse "doubles every standing pin" is a value effect, not a multiplier effect.

Limits on the multiplier: ×6 for capped pieces (×10 with Open roof). I see no limit for uncapped ones except bosses (Low ceiling ×3, Flat rate).

Unsure about:
- the order in which capped and uncapped adds are counted
- whether step 4's "Then multiplier ×2" always happens. It reads like a fixed step.
- how Late harvest interacts with Low ceiling or Flat rate
- whether Encore re-counts flat adds or only pin values

## Part 3: line by line (worst 12)

1. **How a ball scores, step 3**: "Pieces that stop at multiplier ×6 add nothing past it. Everything else keeps adding." I think capped adds can't push past 6, but the order isn't given. Does a strike counted after a capped piece go to 7? **3**
2. **How a ball scores, step 4**: "Then multiplier ×2, even past ×6." Taken on its own, this step reads as if every ball gets doubled. Only the log note tells me it's Late harvest. **3**
3. **Furnace pin**: "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6." I think each sold power raises its base value by 2. The sentence doesn't parse: what is "it", and is the cap 6 total or 6 sells? **3**
4. **Harvest bell**: "Lane bell, Strike night and the first-ball multiplier +3 don't add." What about Strike chain, Full front and Crown? Does the +4 replace the strike's +1 or come on top of it? **2**
5. **Distances**: "next to", "within 1½ spaces", "1⅓ spaces", "1⅔ spaces". Bomb and Pull back use thirds and everything else uses halves. I can't picture a third of a space on a pin triangle. **2**
6. **Red-line row**: Crown says "the red-line row or the one behind it", and Front line says "red-line row (2 or more)". Is it the row about to cross or the row sitting on the line? "A red number crosses next ball" hints at the first. **2**
7. **Fuse pin**: "doubles every standing pin, up to its limit." Whose limit, the Fuse's or each pin's own cap? And "Crosses the red line free" means it costs nothing, I think. **2**
8. **Encore pin**: "every pin that fell counts again." Is that pin values only, or Rent, Crowd and Bomb's 1½ too? Does it stack with Echo? **2**
9. **Sleeper pin**: "for each ball it was left standing when pins fell." Counted since when: this game, or since it came back? Do the balls have to be in a row? **2**
10. **Hothouse / Warm start**: "Pins that double get +1 Growth." Does "pins that double" mean Growth 2 pins only, or any pin that grows? **2**
11. **Kingpin**: "Knock down only this pin: add the standing pins' values." Does the Kingpin's own value also score at ×1? **1**
12. **Shield**: "Stands through 1 hit... scores 3 times its value." Hit by the ball only, or by flying pins too? Is that 3× added to points, before the multiplier? The log says yes. **1**

**Clearest 5**
- Lane bell: every strike adds one more to the multiplier.
- Late harvest: from ball 8, the whole multiplier doubles.
- Steep toll: crossing pins cost triple.
- The score card line `24 × 3 + 40 = 112` shows points, multiplier and the flat add at a glance.
- Lane tip: "Every multiplier +N adds on: a strike and one more multiplier +1 make ×3" told me right away this is +Mult, not ×Mult.

## Part 4: top problems

1. **"Pieces that stop at multiplier ×6 add nothing past it. Everything else keeps adding."** In what order are they counted? Can a strike take me to ×7 after Burner has filled me to ×6?
2. **"4. Then multiplier ×2, even past ×6."** Does every ball get this, or only Late harvest? The help list should name it.
3. **Furnace: "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6."** What exactly gets +2, and is the 6 a value cap or a count?
4. **"within 1⅓ spaces" vs "within 1½ spaces"**: are these two different ranges? Which pins do they reach on the triangle?
5. **Harvest bell: "A strike itself adds nothing … except multiplier +4 on a game's last two balls."** Do Strike chain and Full front still add? On ball 10, is it +4 or +5?
6. **"red-line row"**: is it the row on the line or the row about to cross? Front line, Crown, Fare and Hothouse all depend on it.
7. **Encore "counts again" / Echo "count again"**: does that repeat flat adds and Bomb's 1½, and do the two stack?
8. **"Doubles" and "multiplier" both mean multiplying.** Growth is the real exponent and lives on pins. "Multiplier +1" is additive. Coming from Balatro, I first read "Fuse doubles every standing pin" as a ×2 Mult. A line saying "pin value grows; the ball multiplier adds" would fix it.
