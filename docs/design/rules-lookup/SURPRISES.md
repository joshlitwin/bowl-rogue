# Surprising pairs

29 December 2026. Pairs where one thing stops or changes what the other does, and the cards alone don't say so. Each one was checked on random balls through the game's own rules (`tools/rules-lookup/tips-test.js`).

## Three questions for Josh
They are on the [Tip lines](https://joshlitwin.github.io/bowl-rogue/labs/tip-lines/) page, to answer there.
1. **Rush cancels extra growth.** A pin can only grow one extra time a frame, and Rush already uses that up for every pin that advances. So with Rush, these pins add no growth to pins that advance: Arrow, Split, Picket fence, Target, Survivor, Open frame, Bulldozer and Burner. A Fuse won't double those pins either. The code does this on purpose, to stop growth running away, but no card said so. Suggested: keep it.
2. **Re-spot can be worse than Rebound alone.** With both, on the strike where Re-spot goes off, Rebound does nothing. Pins also miss the doubling a strike normally gives them, so they usually come back worth less than with Rebound by itself. Suggested: look at letting the higher of the two count.

3. **Rush makes Burner weaker.** On the frame Burner goes off, a pin worth 1 that it reaches grows to 8. With Rush it only grows to 4. Suggested: let the higher count.

## What the cards now say when you own both
| You own | What happens |
|---|---|
| Rush, with a pin that gives extra growth or a Fuse | The pin adds no growth to pins that advance. Bulldozer still makes pins advance an extra row. |
| Two pins that give extra growth (not Burner) | A pin reached by both grows one extra time, not two. |
| Two of the same: Crown, Echo, Encore, Charity, Spare change, House minimum, Leadoff, Beacon, Snowball, Foul line, Parachute, Prize fund, Landslide | Only the better one counts. |
| Re-spot and Rebound | When Re-spot goes off, Rebound doesn't. |
| Any two of Seed bag, Landslide and Huddle | Pins come back at whichever is higher. |
| Piggy bank or Parachute, with Overtime or a Foul line | Crossings still cost nothing while it stands. |
| Piggy bank or Parachute, with a Catcher's mitt | The mitt isn't used up. |
| Piggy bank or Parachute, when the next boss is the Steep toll | Crossings cost you anyway. |
| Runaway, with Overtime or a Foul line | What it gains doesn't change. |

If more than one fits, the card shows only the most important.

## Left off the cards
These also came up, but the boss's own card already says it: Cold lane and Flat rate against fast growers, Low ceiling against Tall and Prize fund, Single count against bonuses, Bare rack against anything that raises a returning pin.

## Not checked
Bomb, Shield, Bolted rack, Mop bucket, One side, Shuffle, Rival ball, money, and anything that carries over from one frame or game to the next. Pins were checked at level 1.
