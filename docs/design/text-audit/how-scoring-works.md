# How scoring actually works (ground truth from the code, 5 December)

Read from `scoreAdv`, `famScore`, `pinMult`, `famMult`, `oddScore` and `advance` in `labs/advancing-ten-pin/index.html`. This is what the rule text has to describe; the text in `corpus.md` is what players read now.

## A ball's score
`ball score = (points + bonus points) × the ball's multiplier, + flat points`

- **Points**: the sum of the values of the pins that fell this ball. Each pin shows its value above it on the lane.
- **Bonus points** (added before the multiplier, so they get multiplied too): Echo (fallen neighbours' values again), Encore (every fallen pin's value again), Ringer (standing neighbours' values), Grudge, Rent, Crowd, Bomb's "half again" on blasted pins, Shield's save (3× the pin's value), Gutter pin.
- **Flat points** (added after the multiplier, never multiplied): Kingpin's payout; a Runaway crossing; boss Gutter fine (−20). Pins crossing the red line cost their value on the board score (not this ball's ×).
- **The ball's multiplier** starts at ×1.
  - A strike sets it to ×2 (Lane bell ×3, Strike night condition +1, Harvest bell ×1 / ×5 on the last two balls). A strike on a game's first ball adds +2 more (Fresh rack: ×4).
  - Everything written "+1×", "+2×" etc. **adds** to it. Multipliers never multiply each other: Spark +1 on a strike (×2) gives ×3, not ×4. Two +1× pins on a non-strike ball: ×3.
  - Pins and powers whose text says "that ball scores ×2" (Spark, Burner L1, Front line, Split pick, Seven-ten) actually **add +1** (×1 → ×2). On a strike Spark gives ×3, which the Spark text says; with Lane bell it would give ×4, which no text says. Burner L2 "×3" is +2.
  - Strike chain: adds +1, +2, +3 for strikes in a row (×2, ×3, ×4, ×5 shown).
  - Crown: +1 per Crown (level counts as more Crowns) on a strike, if it stood on the front two rows.
  - Ceiling: the "lab" pins and powers (Bumper, Huddle, Sleeper, Target, Landslide, Fading, Trophy, Pennant, Burner, Untouched, gear Front line, Split pick…) can only lift the ball to ×6 (×10 with Open roof gear). Strike, Spark, Crown, Chain, Fresh rack and Full front are not capped. No text in the game mentions the ×6 ceiling except Open roof.
  - The only true doubling of the whole multiplier: Late harvest condition (balls 8–10: the multiplier ×2). Bosses: Flat rate halves the part above ×1; Low ceiling caps at ×3; Pin quota zeroes a ball under 3 pins; Single count removes bonus points.

## A pin's value (a different "×")
- Pins that fall come back at the back row worth 1 (Head start: 4, 8, 16).
- Each ball a pin stands, it **grows**: its value doubles (×2), up to 32. "Grows ×3" means its value triples each ball. Quick growth, Lantern, Hothouse, Warm start, Runner, Anchor levels and Glass change this growth rate. Caps: 32 normally, 64 with Quick growth or Slow, 81 Glass, 128 next to a Tall pin.
- Each ball, standing pins advance one row toward the bowler (Runner two, Anchor none, Slow every other ball). A pin that crosses the red line costs its value.

## So the symbol × means three different things in the text today
1. A pin's growth per ball ("grows ×3", "doubles", "×2 becomes ×3" on Lantern).
2. The ball's multiplier as a level ("a strike is ×3", "that ball scores ×2").
3. An addition to the ball's multiplier ("+1×").
And "scores twice" means "its points count again" (bonus points), not the multiplier.
