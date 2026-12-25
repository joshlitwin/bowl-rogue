# The god fight, round two (24 December 2026)

Josh played the four versions in `labs/god-rounds/` and found them "more confusing than the original". So this goes back to the first fight. Lab: `labs/god-fight-2/`.

**What holds in both**
- Ten ordinary frames and one bar. Everything you score hurts it. No charge meter, no rounds.
- The eye opens in a different spot each time and does not move, so where you hit it is a choice, made the way you aim any throw. No timing beyond the usual needle.
- A black pin never costs you. It is yours: knock it down, it scores, and you get it back.
- One attack a throw, drawn on the lane before you throw. The first time each one shows up, one sentence says what it does.
- The throws at the eye are outlined in red in the row of frames from the start.

**Three throws at the eye** (health 1400): seven throws, then your standing pins go into your ball for the last three. Hurt it all the way down early and the eye opens early; it still takes one hit to finish it.
**The eye behind the pins** (health 1000): the eye opens on throws 3, 6, 9 and 10, behind the pins. A ball that reaches it counts three times in the middle, twice round it. It can go down on any throw.

**The mechanic** (Josh, 24 December, 22:50) stands under your ball while you aim and says one short line a throw, a second one after it when there is news, and ducks when you press READY. Her words are `K3SAY` in `round2.js`. No page to read first: her notebook opens once, on throw 3 or throw 7, as it matters. A pin the god stares at is safe once your ball touches it. The score at the eye is the plain sum, 57 × 2, with 30 and 15 as the least for a hit.

**Its attacks**
| Attack | What happens after your throw |
|---|---|
| The great ball | Rolls down the red strip and halves what it hits |
| The line climbs | The red line moves up a row, for good |
| Standing stones | Two stones come up in front of the line and stop your ball for two throws |
| The stare | Your best pin goes black at half its worth, unless you knocked it down |
| The breath | Every pin slides two rows, and grows for both |

**Parts**: rules `tools/god/round2.js`, attack pictures `attacks.js`, notebook `notebook.js` (baked from `notebook-art/`; its scripts have paths under /tmp), build `build_round2.py`, `round2-test.js` (Chrome), `round2-bot.js`. The losing film stops before its old notepad, and her new page follows.

**Balance bot**, 8 fights a rack: three throws at the eye, medians 3197, 3674, 2461; the eye behind the pins, 2014, 2644, 1223. It nearly always hits the middle, so a person will score far less. Health is a guess until Josh plays. No phone, touch or sound tested; the new attacks borrow old sounds.
