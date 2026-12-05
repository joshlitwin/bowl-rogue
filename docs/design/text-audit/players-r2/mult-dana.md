# New-player read test: Dana (corpus-mult)

Dana, 34. Plays match-3 and Wordle on the bus. Has never played a roguelike or deckbuilder. Skims, and gives up on anything that needs a second read. Read only the corpus file, no screenshots.

## Part 1: quiz

- **Q1: 14.** 4+2+1 = 7. Target gives +1 Mult, so ×2.
- **Q2: 90.** 30 points. The strike gives +1 and Spark gives +1, so ×3. (Guess: I took it that this isn't the game's first ball. If it is, the strike gives +3 and the score is 150. "Its first ball up" made me wonder.)
- **Q3: 120.** Same as Q2 with +1 more from Lane bell, so ×4.
- **Q4: 8, 12, 16.** Growth 2 means it doubles. One Quick growth makes Growth 3 (triples), two make Growth 4.
- **Q5: 6.** Lantern gives +1 Growth, so Growth 3 and 2 → 6. (Guess: "next to it" probably means touching.)
- **Q6: 40.** The Encore falls on ball 9, so every fallen pin counts again: 20+20. Mult stays 1. (I assumed a level-1 Encore.)
- **Q7: 20, then 30.** Burner gives +1, so ×2. With Target too it's ×3.
- **Q8: 75.** Strike +1 and Huddle +1, so ×3 on 25.
- **Q9: 13.** Rent gives half of 16 = 8 (that's more than the minimum of 5). 5+8 = 13, ×1.
- **Q10: 32.** Guess. The Kingpin's own 2, plus 30 from the standing pins with no Mult. I couldn't tell whether the Kingpin's own 2 counts.
- **Q11: 120.** Strike +1 and Spark +1 make ×3. Late harvest doubles that to ×6. 20 × 6. (I nearly mixed up Late harvest with Harvest bell.)
- **Q12: 18.** It stood 2 balls, so +2 Mult, ×3 on 6.
- **Q13: 14.** 2 + (4 × 1½) + (4 × 1½) = 2+6+6 = 14, ×1.
- **Q14: 18.** Front line +1 and Target +1, so ×3 on 6. (Guess: I took "row nearest the red line" to mean the red-line row.)
- **Q15: 240, maybe 280.** Guess. Strike +1, Lane bell +1, Trophy +2 (8 strikes ÷ 4), Burner +2. That's 1+6 = 7, but Trophy and Burner "stop at Mult 6", so I capped it at 6: 40 × 6. I don't know whether the order matters.

## Part 2: how scoring fits together

As I understand it:
1. Add up the values of the pins that fell, plus any bonus points.
2. Mult starts at 1 and each "+Mult" gets added onto it.
3. Multiply the points by that number.
4. If a "×2 Mult" thing is going (Late harvest), double the Mult first.
5. Kingpin-type payouts get added at the very end without Mult.

A pin's value is a different thing. Every ball a pin stands, its value gets multiplied by its "Growth" (2 = doubles), up to a cap (usually 32). So Growth multiplies and Mult adds, which is the opposite of how the names sound. Pin values have limits (32, 64, 81, 128). Mult stops at 6 for some pieces but not others. Open roof makes it 10 and Low ceiling makes it 3.

Where I got stuck:
- "Stops at Mult 6": does the whole Mult stop, or just that piece's bonus? Does order matter?
- Which things are "points" and which are "Mult"? I can only tell from the log-notes section, and I'd never read that far.

## Part 3: line by line (worst 12)

1. **Harvest bell (3).** I think strikes give no Mult except on the last two balls. "A strike itself adds no Mult, except +4 Mult on a game's last two balls. Lane bell, Strike night and the first-ball +3 Mult don't add." Three exceptions in two sentences. I gave up.
2. **Furnace pin (3).** No idea. "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6." What is "it" here?
3. **"Stops at Mult 6" (3, on many pins).** "Pieces that stop at Mult 6 add nothing past it. Everything else keeps adding." Is it the total that's capped, or the piece? Do strikes still go over 6?
4. **Spark (2).** Bonus if knocked down on its first ball. "on its first ball (each game, and each time it comes back)". What's a pin's "first ball"? The one right after it comes back?
5. **Distances (2).** "within 1½ spaces", "1⅓ spaces", "1⅔ spaces". I don't know what a space is. Diagonal? Same row?
6. **Kingpin (2).** "add the standing pins' values, up to 40, with no Mult". Does the Kingpin itself score?
7. **Flat rate (2).** "Mult 5 becomes 3". Half of 5 isn't 3. I worked it out (1 + half of 4) on the second try, and I don't do second tries.
8. **Fuse pin (2).** "Crosses the red line free, and if pins fell that ball, doubles every standing pin, up to its limit." Whose limit? When does it cross?
9. **Twin pin (2).** "Comes back worth half the best pin that fell on the same ball". Comes back when, and does it have to fall too?
10. **Shield (2).** "Stands through 1 hit. When it does: it scores 3 times its value". It scores while still standing? Is that points?
11. **Growth (2).** "Doubles each ball it stands (Growth 2)". "Growth" is never explained up front. The Growth 3 tip only shows up later.
12. **Single count (2).** "Nothing adds points, before or after Mult." Does Mult still work? Do Encore and Echo count as "adding"?

**Clearest 5:**
- **Lane bell:** each strike gets one more Mult.
- **Catch net:** the first pin over the line each game is free.
- **Early close:** the game ends after ball 7.
- **Big ball:** it's wider and gets more strikes.
- **The strike walkthrough line:** "+1 Mult, so the ball scores ×2". This one finally made Mult click.

## Part 4: top problems

1. **"Stops at Mult 6"** ("Stops at Mult 6. / Pieces that stop at Mult 6 add nothing past it."). Is my total Mult capped, or just this pin's bit, and in what order?
2. **"+Mult" vs "×2 Mult" vs "Growth"** ("+1 Mult, so the ball scores ×2" / "Late harvest: ×2 Mult" / "Growth 2"). Why does "+" multiply my score, while Growth multiplies the pin?
3. **Harvest bell** (quoted above). When do strikes give me Mult with this, and what do I lose?
4. **Spark's "first ball"** ("Knocked down on its first ball (each game, and each time it comes back)"). Which ball counts as first for a pin that came back?
5. **Fractional distances** ("within 1⅓ spaces"). What's a space on this rack, and what does a third of one look like?
6. **Kingpin payout** ("Knock down only this pin: add the standing pins' values ... with no Mult"). Do I get the Kingpin's own value too?
7. **Furnace** (quoted above). What does selling a power do to this pin?
8. **Points vs Mult isn't labelled on each item.** The only place that says Echo and Crowd are "points, added before Mult" is the log-notes section at the bottom. Can each item say what it is?
