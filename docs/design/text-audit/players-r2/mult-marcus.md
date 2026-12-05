# Read test: Marcus (Balatro / StS / Luck be a Landlord, new to Temperance Lanes)

Read only corpus-mult.md. I did not open the screenshots because my task said to read no other files.

## Part 1: quiz

- **Q1: 14.** 7 points × (1 + Target 1) = ×2. I read "knocks it down first" as "first pin the ball hits".
- **Q2: 90.** 30 × (1 + strike 1 + Spark 1) = ×3. I assumed this isn't the game's first ball. If it were, the strike gives +3 and the answer is 30 × 5 = 150. "First ball up" doesn't say which.
- **Q3: 120.** Lane bell adds +1, so ×4.
- **Q4: 8 / 12 / 16.** Growth 2 doubles, Growth 3 triples, Growth 4 quadruples. The Growth tip confirmed that Growth multiplies the value; it doesn't add to it.
- **Q5: 6.** Lantern makes it Growth 3. I assumed "next to" means adjacent.
- **Q6: 40.** Every fallen pin counts again, so 20 becomes 40 at ×1. I assumed level 1 (works from ball 8). The quiz didn't give the level, but ball 9 qualifies at every level anyway.
- **Q7: 20, and 30 with Target.** Burner +1 makes ×2. Adding Target makes ×3.
- **Q8: 75.** 25 × (1 + strike 1 + Huddle 1).
- **Q9: 13.** Rent gives half of 16 = 8 (the minimum is 5), plus the 5 from fallen pins, at ×1.
- **Q10: 32.** 2 × 1, plus 30 with no Mult. Guess: I'm counting the Kingpin's own 2 as normal points.
- **Q11: 120.** Strike +1 and Spark +1 make Mult 3. Late harvest ×2 makes 6. 20 × 6 = 120.
- **Q12: 18.** 6 × (1 + 2 Sleeper) = ×3.
- **Q13: 14.** 2 + (4 × 1.5) × 2 = 14, at ×1.
- **Q14: 18.** 6 × (1 + Front line 1 + Target 1). Guess: I took "the row nearest the red line" to be the "red-line row".
- **Q15: 280 (guess; the other reading gives 240).** Strike +1, Lane bell +1, Trophy +2 (8 strikes ÷ 4), Burner +2: 1 + 6 = 7. Trophy and Burner stop at 6 and strike and bell don't. If the capped pieces are added first (reaching 5) and the bell and strike go on top, the total is 7. If they're added last, it's capped at 6. Card line 3 suggests the uncapped pieces keep going, so I picked 7. The text never says what order they're added in.

## Part 2: how scoring fits together

The ball's points are the fallen pins' values plus any flat points (Crowd, Rent, Echo and so on). That total is multiplied by Mult. Mult starts at 1, and every "+Mult" adds to it, the way Balatro's +Mult does. The lane writes it as "×3", which for a few seconds made me think things were multiplying. Then Late harvest's "×2 Mult" doubles Mult itself, even past 6. That's the only true ×Mult I found, and the log confirms it ("the one real ×2"). After that, no-Mult payouts are added: Kingpin and Runaway.

A pin's value is a separate engine. Each ball it stands, it multiplies by its Growth (2 = doubles, 3 = triples). "+1 Growth" raises that per-ball multiplier. Growth compounds across balls, but it isn't the ball's Mult. It's closer to Landlord's symbols growing.

Limits:
- Pin values usually stop at 32. Quick growth raises that to 64, Glass to 81 and Tall to 128.
- Most Mult pieces stop at 6. Open roof raises that to 10, and Low ceiling cuts it to 3.
- Strike, Lane bell and Strike night have no cap.

Unsure:
- the order in which capped and uncapped Mult are added
- whether "count again" retriggers Mult effects or only points
- whether the Kingpin's own value scores
- what "first" means for Spark and Target.

## Part 3: line by line (worst 12)

1. **Card step 3: "Pieces that stop at Mult 6 add nothing past it. Everything else keeps adding."** I think capped pieces fill Mult up to 6 and uncapped pieces go above it. The order isn't stated, and the order changes the answer (see Q15). **3**
2. **Echo / Encore: "count again".** I'd expect a Balatro-style retrigger: a Target or Burner that fell would fire its Mult a second time. The log shows "Echo +12" as points only. Does that mean values only? **3**
3. **Furnace: "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6."** Worth 2 more per power sold, stacking? Up to 6 total, or 6 powers? I can't parse who "it" is. **3**
4. **Harvest bell: "A strike itself adds no Mult, except +4 Mult on a game's last two balls. Lane bell, Strike night and the first-ball +3 Mult don't add."** "Last two balls" is unclear when Overtime gives 12 balls or Early close ends at 7. It's also too easy to mix up with Late harvest. **2**
5. **Spark: "Knocked down on its first ball (each game, and each time it comes back)".** Is that the pin's first ball on the lane, or the game's ball 1? "At most two Sparks count per ball" after a stacking table also made me wonder whether 3 copies count as 3 Sparks. **2**
6. **Target: "The ball knocks it down first".** Does that mean first contact, or first to fall? If the ball clips another pin that then hits the Target first, does it still count? **2**
7. **Kingpin: "add the standing pins' values, up to 40, with no Mult."** Does the Kingpin's own value also score at ×1? Is 40 a cap on the payout? I think so. **2**
8. **Hothouse / Warm start: "Pins that double get +1 Growth".** Does that mean only Growth-2 pins? A Runner at Growth 4 doesn't "double". **2**
9. **Fuse: "Crosses the red line free … doubles every standing pin, up to its limit."** Does it trigger when the Fuse crosses? Is "its limit" each pin's own cap? **2**
10. **Distances: "within 1½ spaces", "1⅓", "1⅔".** I can't picture a space on a ten-pin triangle, or why Bomb uses thirds while Mirror uses halves. **2**
11. **Single count: "Nothing adds points, before or after Mult."** Does Mult still apply to the fallen values? I'd guess yes. **2**
12. **Huddle: "Fallen pins come back around it."** It's a placement effect bolted onto a Mult pin. Around it how? Does that override "come back on the back row"? **2**

Clearest five:
- The strike tip: "+1 Mult, so the ball scores ×2. On a game's first ball: +3 Mult, ×4" teaches additive Mult with numbers.
- The Growth tip: "Growth 3: a pin's value triples" settles that Growth multiplies the value.
- Flat rate: "Mult 2 becomes 1.5, Mult 5 becomes 3" works because it gives examples.
- Rent: "half its value in points, at least +5" is exact, with a minimum.
- The log legend: "Late harvest ×2 Mult: the one real ×2 on Mult" is the single most useful line for a Balatro player.

## Part 4: top problems

1. **The order of capped and uncapped Mult.** "Pieces that stop at Mult 6 add nothing past it. Everything else keeps adding." If a strike puts me at 3 first, can Trophy and Burner still add a full +4?
2. **What "count again" repeats.** "every pin that fell counts again" (Encore). Values only, or the pins' Mult triggers too?
3. **The lane shows "×3" for additive Mult.** "with the start of 1 they sum to the ×N on the lane." The ×N label sets off my Balatro ×Mult reflex. Is anything other than Late harvest a real ×?
4. **Furnace.** "it starts each game and comes back worth 2 more, up to 6." What exactly grows, and per what?
5. **Spark timing.** "Knocked down on its first ball." Does that mean the pin's first ball or the game's?
6. **Kingpin's own value.** "add the standing pins' values … with no Mult." Does the Kingpin itself score?
7. **Harvest bell vs Late harvest.** Same word, opposite feel: one removes strike Mult, the other doubles Mult. And which balls are "the last two" under Overtime or Early close?
8. **"Pins that double" (Hothouse, Warm start).** Is that a Growth-2 filter, or just "pins that grow"?
