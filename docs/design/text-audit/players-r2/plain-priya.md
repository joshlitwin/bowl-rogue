# Priya (41, board gamer, Magic player, rules lawyer)

Read only the corpus file. I did not look at the screenshots.

## Part 1: quiz

- **Q1: 14.** 4+2+1 = 7. Target +1 makes ×2.
- **Q2: 90.** Strike +1 and Spark +1 make ×3, so 30×3. I'm assuming this isn't the game's first ball. If it is, the strike gives +3 and the answer is ×5 = 150.
- **Q3: 120.** Lane bell adds +1 more for ×4. It has no "stops at ×6", so nothing caps it.
- **Q4: 8 / 12 / 16.** Growth 2, 3 and 4. None of them reaches a limit.
- **Q5: 6.** Lantern gives +1 Growth, so Growth 3. This is a guess that "next to" means this pin is adjacent to the Lantern pin.
- **Q6: 40.** Ball 9 is at least ball 8, so this works at any level and everything counts again. ×1.
- **Q7: 20, then 30.** Burner +1 makes ×2. Adding Target makes ×3.
- **Q8: 75.** Strike +1 and Huddle +1 make ×3. Four neighbours fell, which meets "3 or more".
- **Q9: 13.** Rent gives half of 16 = 8, which beats the minimum of 5. 5+8 = 13 at ×1. Guess: Rent reads the pin's value before it grows this ball.
- **Q10: 32.** Kingpin adds +30 with no multiplier, plus its own 2 at ×1. Guess: the text never says whether the Kingpin's own value scores.
- **Q11: 120.** Strike +1 and Spark +1 make ×3. Late harvest doubles that to ×6 (step 4 says "even past ×6"). 20×6.
- **Q12: 18.** It stood two balls in which pins fell, so +2 and ×3.
- **Q13: 14.** Each 4 counts 1½ times = 6, so 6+6+2 = 14 at ×1.
- **Q14: 18.** Front line +1 and Target +1 make ×3.
- **Q15: 280, guess (could be 240).** Strike +1, Lane bell +1, Trophy +2 (8 strikes ÷ 4) and Burner +2 sum to ×7. Trophy and Burner "stop at ×6", but Strike and Lane bell "keep adding". If the capped pieces are applied first, the total tops out at ×5 and then reaches ×7 (280). If the uncapped ones go first, it's ×3, then capped at ×6 (240). The text gives no order.

## Part 2: how a ball scores, as I understand it

1. **Points:** add the fallen pins' values, then bonus points (Rent, Crowd, Echo, Bomb's 1½).
2. **Multiplier:** start at ×1 and add every +N. Some sources stop counting at ×6. The rest don't.
3. **Late harvest:** a true ×2 on the multiplier, applied after the adds.
4. **Multiply:** points × multiplier.
5. **Kingpin and Runaway:** added last, with no multiplier.

**Pin value vs multiplier.** A pin's value is a separate system. Each ball a standing pin multiplies its own value by its Growth: 2 normally, more from powers or gear. That's compounding growth on a stat, not the ball multiplier. Lane tip 4 calls Growth "triples", which makes it sound like the same arithmetic, but it's a different layer.

**Limits:**
- Pin value: 32 by default, 64 with Quick growth, 81 for Glass, 128 next to a Tall pin.
- Ball multiplier: no stated ceiling for the uncapped sources. Bosses (Low ceiling) and Open roof change the caps.

**Where I'm unsure:**
- The order of capped vs uncapped adds.
- Rounding of halves (Rent on 15, Crowd L3's 1½).
- Whether Flat rate is applied before or after Late harvest.
- Whether "counts again" doubles bonus points as well as pin values.

## Part 3: worst lines

1. **How a ball scores, step 3:** "Pieces that stop at multiplier ×6 add nothing past it. Everything else keeps adding." I think capped adds get clipped at ×6. The order between capped and uncapped adds isn't stated (see Q15). **3**
2. **Furnace:** "Each power you sell while you have it: it starts each game and comes back worth 2 more, up to 6." Is 6 a cap on its value or on the number of sales? Is that "up to 6" or "up to +6"? The sentence also has two subjects ("power", "it"). **3**
3. **Harvest bell:** "except multiplier +4 on a game's last two balls". With Overtime, are the last two balls 11 and 12? With Early close, 6 and 7? It names Lane bell, Strike night and the first-ball +3. Do Strike chain and Full front still add? **3**
4. **All distances:** "next to", "within 1½ spaces", "within 1⅓ spaces" (Bomb, Pull back). What is a space? On a triangle, are diagonal neighbours 1 away? Why do Bomb and Pull back use thirds when everything else uses halves? **2**
5. **Spark:** "Knocked down on its first ball (each game, and each time it comes back)". Is "its first ball" the ball where it first stands after coming back? If it comes back after ball 3, is ball 4 its first? **2**
6. **Encore / Echo:** "every pin that fell counts again". Does that include bonus points, Bomb's 1½, or another Echo's repeat? Do Encore and Echo stack? **2**
7. **Kingpin:** "Knock down only this pin: add the standing pins' values … with no multiplier." Does the Kingpin's own value score, and with the multiplier? If it's a Bomb carrier, does the blast break "only"? **2**
8. **Trophy and other "up to +N" without "for all":** Bumper and Sleeper say "for all Bumpers/Sleepers". Trophy, Crowd and Grudge don't. Step 6 says "Two of the same pin both count". So is the cap per pin? **2**
9. **Echo L3 / Ringer L3 / Gutter L3:** "If any do: multiplier +1" has no "Stops at ×6". Is it really uncapped while Target is capped? **2**
10. **Target:** "The ball knocks it down first". First pin the ball touches, or first pin to fall? Does it count if a Bomb knocks it down? **2**
11. **Mirror:** "After each ball, it takes the value of the best pin next to it". Before or after growth? Before or after advancing? **2**
12. **Fuse:** "doubles every standing pin, up to its limit". Whose limit: each pin's own cap, or something on the Fuse? It also crosses "free" yet still triggers. Does it score its value? **2**

Also worth noting:
- Sleeper's "each ball it was left standing" doesn't say whether that resets when the pin comes back.
- Single count's "Nothing adds points" doesn't say whether Encore's "counts again" is blocked.

**Clearest five:**
- **Plain pin:** Doubles each ball it stands, up to 32.
- **Lane bell:** Each strike gets +1 more on the multiplier.
- **Catch net:** The first crossing each game is free.
- **Overtime:** 12 balls, but crossings cost double.
- **Low ceiling:** The multiplier can't go above ×3.

## Part 4: top problems, ranked

1. **Cap ordering.** "Pieces that stop at multiplier ×6 add nothing past it. Everything else keeps adding." If capped and uncapped adds land on the same ball, which goes first? My Q15 answer swings between 240 and 280.
2. **Distance.** "next to" / "within 1½ spaces" / "within 1⅓ spaces". What is one space on this rack, and do diagonals count?
3. **Furnace.** "comes back worth 2 more, up to 6". Up to 6 what?
4. **Harvest bell.** "a game's last two balls … Lane bell, Strike night and the first-ball multiplier +3 don't add". Which balls count under Overtime or Early close, and do the other strike gear (Strike chain, Full front) still add?
5. **Spark timing.** "its first ball (each game, and each time it comes back)". Is that the first ball after it reappears, or the first ball of the game?
6. **Repeat scoring.** "counts again". Is it pin values only, or pin values plus bonuses? Do Echo and Encore stack on one ball?
7. **Kingpin.** "Knock down only this pin". Does its own value score, and does it get the multiplier?
8. **Per-pin vs shared caps.** "up to +5" on Trophy vs "up to +3 for all Sleepers". With two Trophies, is it +5 each or +5 total?
