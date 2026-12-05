# New-player read test: Tomás (22, Portuguese first language, mobile strategy player)

Read only the corpus file. I did not look at the screenshots (my task said read no other files).

## Part 1: quiz

- **Q1: 14.** Points 4+2+1 = 7. Target L1 +1 Mult, so Mult 2. 7 × 2.
- **Q2: 90** (guess). Strike +1, Spark +1, so Mult 3. 30 × 3. If "its first ball up" means ball 1 of the game, the strike gives +3 and it's 30 × 5 = 150. I can't tell which.
- **Q3: 120.** Same as Q2 plus Lane bell +1, so Mult 4. (150 → 180 if it was the game's first ball.)
- **Q4: 8 / 12 / 16.** Plain doubles (Growth 2). One Quick growth makes Growth 3, so ×3. Two make Growth 4, so ×4. None of these reach the cap.
- **Q5: 6.** Lantern gives the plain pin +1 Growth, so Growth 3. 2 × 3.
- **Q6: 40.** Encore (any level) works on ball 9. Every fallen pin counts again, so 20 + 20 = 40 points, Mult 1.
- **Q7: 20, then 30.** Burner +1, so Mult 2: 10 × 2. With Target too, Mult 3: 10 × 3. Guess: the Burner still counts on the ball it "goes out".
- **Q8: 75.** Strike +1, Huddle L1 +1 (4 neighbours is "3 or more"), so Mult 3. 25 × 3.
- **Q9: 13.** Rent ×1: half of 16 = 8 (more than the minimum 5). 5 + 8 = 13, Mult 1.
- **Q10: 32** (guess). Kingpin adds the standing 30 (under the 40 cap), no Mult. I guess its own 2 also scores as a normal fallen pin. Could be 30.
- **Q11: 120.** Strike +1, Spark +1, so Mult 3. Late harvest ×2 makes 6. 20 × 6.
- **Q12: 18.** Sleeper +2 (two balls standing while pins fell), so Mult 3. 6 × 3.
- **Q13: 14.** Bomb neighbours count 1½ times: 4 × 1.5 = 6 each, so 12. Plus 2 = 14, Mult 1.
- **Q14: 18.** Front line +1, Target +1, so Mult 3. 6 × 3.
- **Q15: 240** (guess, maybe 280). Strike +1, Lane bell +1, Trophy +2 (8 strikes ÷ 4), Burner L2 +2. That would be Mult 7. Trophy and Burner "stop at Mult 6", strike and Lane bell don't. If the capped ones can't push past 6, it's 40 × 6 = 240. If the uncapped ones are added after the cap, it's 40 × 7 = 280.

## Part 2: how scoring fits together

Points are the values of the pins that fell, plus extra points from pins and powers (Echo, Crowd, Rent, Bomb's 1½). Mult starts at 1, and every "+Mult" is added on, so it is a sum, not a product. Then points × Mult. Then Late harvest doubles the Mult. Then Kingpin and Runaway are added at the end with no Mult.

A pin's value changes by **Growth**, which multiplies: Growth 2 doubles, Growth 3 triples. That is a different thing from the ball's Mult, even though both are "times something". Pin limits are 32 by default, 64 with Quick growth, 81 for Glass and 128 next to Tall. Mult limit: pieces that say "Stops at Mult 6" stop at 6 (10 with Open roof). Strike, Lane bell, Spark, Strike chain and Crown have no stop, so I think the Mult has no real top.

Where I was unsure:
- In what order capped and uncapped Mult add up (Q15).
- Whether "first ball" means the pin's first ball or the game's.
- Whether "count again" (Echo, Encore) happens before Mult. I think it does, because the log shows "Echo +12: points, added before Mult".

## Part 3: line by line (worst 12)

1. **Stops at Mult 6** (many pins, plus "How a ball scores" step 3), rating 3. I think capped pieces can't raise the Mult above 6. Tripped on: "Pieces that stop at Mult 6 add nothing past it. Everything else keeps adding." I can't tell if "past it" means past 6 in the total, or past 6 from those pieces alone.
2. **Spark**, rating 3. I think it gives +1 Mult if knocked down on its first ball. Tripped on: "first ball up" (in the question) and "its first ball (each game, and each time it comes back)". Whose first ball? And with 2 or 3 copies it is still only "+1 Mult", so I don't know why I'd stack it.
3. **Furnace pin**, rating 3. Something about selling powers. Tripped on: "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6." I can't parse this sentence. Is 6 a value or a count?
4. **Harvest bell**, rating 3. Strikes give no Mult except +4 on the last two balls. Tripped on: "Lane bell, Strike night and the first-ball +3 Mult don't add." Does the strike's own +1 still count? "don't add" to what?
5. **Kingpin**, rating 2. Tripped on: "Knock down only this pin: add the standing pins' values … with no Mult." Does the Kingpin's own value score too?
6. **Fuse pin**, rating 2. Tripped on: "Crosses the red line free". Does "free" mean no cost? And when does it double the standing pins: when it crosses, or on the ball it is knocked down?
7. **Distances**, rating 2. Tripped on: "within 1½ spaces", "1⅓ spaces", "1⅔ spaces". What is one space? Is a diagonal neighbour 1 or 1½?
8. **Hothouse**, rating 2. Tripped on: "Pins that double get +1 Growth". Does a Growth 3 pin count as one that "doubles"? Warm start has the same problem.
9. **Shield**, rating 2. Tripped on: "Stands through 1 hit. When it does: it scores 3 times its value". So the pin stays up but scores like a fallen pin? Is that before Mult?
10. **Short strike**, rating 2. Tripped on: "every pin not on the back row". Is the back row the far one, or the one nearest me? The walkthrough says fallen pins come back "on the back row", so I think far.
11. **Live wood / Dead wood / Plastic ball "full hit" / Bolted rack "hard hit"**, rating 2. These are idioms to me. What counts as "full" or "hard"?
12. **Trophy pin**, rating 1. Tripped on: "every 4 strikes since you got it". Is that strikes this run or this game? I guessed run.

**Clearest 5:**
- **Target pin**: hit it first, get +1 Mult.
- **Slow**: it advances every 2nd ball but still grows.
- **Catch net**: the first pin to cross the line each game is free.
- **The strike tip**: +1 Mult so ×2, and +3 so ×4 on the first ball. It does the maths for me.
- **The score card line `24 × 3 + 40 = 112`**: it shows the order clearly.

## Part 4: top problems (ranked)

1. **"Pieces that stop at Mult 6 add nothing past it. Everything else keeps adding."** Does the order of adding change my Mult? Is it 6 or 7?
2. **Spark: "Knocked down on its first ball"**. Is that the pin's first ball or the game's? And why do more copies still give only +1?
3. **Furnace: "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6."** What does this pin actually do?
4. **Harvest bell: "Lane bell, Strike night and the first-ball +3 Mult don't add."** What is left of a strike's Mult on ball 1 or ball 5?
5. **Kingpin: "add the standing pins' values … with no Mult."** Does the Kingpin's own value count too?
6. **"within 1½ spaces" / "1⅓ spaces"**. What is a space? Which pins does that include?
7. **Hothouse / Warm start: "Pins that double"**. Does this apply to pins with Growth 3 or more?
8. **Fuse: "Crosses the red line free, and if pins fell that ball…"**. Does "free" mean costs nothing? And which ball is "that ball"?
