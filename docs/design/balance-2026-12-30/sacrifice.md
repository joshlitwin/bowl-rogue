# Pins that leave for the game (31 December 2026)

Josh, 30 December, 22:56: "Rake, burner, forfeit are the only ones that remove pins and thus make strikes more likely [...] Does it still have value? Is there any upside? Should we take a fresh look at this mechanic and think about if it’s worth expanding on?" 31 December, 08:43: "Yes" to a page of sacrifice ideas, each bot tested alone and with Burner, Rake and Forfeit.

**A smaller rack is a cost, and doesn't make strikes likelier.** Regular bot, Club, 20 real racks, 80 games a size: 9 pins 9% fewer points (±8), 8 pins 14% (±10), 7 pins 23% (±11), 5 pins 47% (±15). Strikes were 3.3% of balls with 10 pins, 2.3% with 9, 2.6% with 8, 1.8% with 7. People cleared 2.9% of 10-pin lanes and 2.7% of 9-pin lanes (75 balls).

**Ideas that pay for it.** Each on the same racks and seeds, 68 to 76 games, points against the rack without any of them. "adds" is against the pins without the idea. "±" is the 95% margin, counting racks.

```
base 892
burner   +0 ±7 out 1.0
rake   -1 ±6 out 1.0
forfeit  +13 ±8 out 1.0
burner_rake_forfeit   +2 ±13 out 3.0
coach alone   +6 ±7 out 1.0
  coach with burner total  +10 ±10  adds  +10 ±6 n 72
  coach with rake total   +6 ±11  adds   +7 ±9 n 72
  coach with forfeit total  +34 ±13  adds  +20 ±8 n 72
  coach with burner_rake_forfeit total  +17 ±18  adds  +15 ±6 n 68
swan alone   -3 ±6 out 1.0
  swan with burner total   -5 ±9  adds   -5 ±6 n 72
  swan with rake total  -10 ±9  adds   -9 ±7 n 72
  swan with forfeit total   +7 ±9  adds   -7 ±6 n 72
  swan with burner_rake_forfeit total   -5 ±14  adds   -7 ±4 n 68
  handdown with burner total   +1 ±7  adds   +1 ±3 n 76
  handdown with rake total   -1 ±6  adds   +0 ±0 n 76
  handdown with forfeit total  +16 ±7  adds   +3 ±6 n 76
  handdown with burner_rake_forfeit total   +6 ±13  adds   +4 ±2 n 72
  short with burner total   +8 ±6  adds   +7 ±3 n 76
  short with rake total   +5 ±6  adds   +6 ±3 n 76
  short with forfeit total  +19 ±9  adds   +7 ±5 n 76
  short with burner_rake_forfeit total  +16 ±13  adds  +15 ±4 n 72
  reunion with burner total   +1 ±7  adds   +0 ±2 n 76
  reunion with rake total   +3 ±7  adds   +5 ±3 n 76
  reunion with forfeit total  +15 ±8  adds   +2 ±3 n 76
  reunion with burner_rake_forfeit total  +11 ±14  adds   +9 ±2 n 72
  main with burner total  +16 ±6  adds  +15 ±5 n 76
  main with rake total  +13 ±7  adds  +14 ±4 n 76
  main with forfeit total  +36 ±9  adds  +23 ±5 n 76
  main with burner_rake_forfeit total  +27 ±13  adds  +25 ±3 n 72
forfeitPcoach total  +29 ±10 n 76 out 1.0
forfeit_coach_short total  +42 ±14 n 72 out 2.0
coach_short total  +13 ±9 n 76 out 1.0
forfeit_coach_main total  +57 ±14 n 72 out 2.0
everything total  +71 ±20 n 68 out 4.0
```

- **On the page:** Coach (pin: out when it falls, then every pin that comes back is worth 1 more for each pin out), Main event (gear: the best pin a ball knocks down scores again for each pin out, up to 32), Short-handed (gear: every pin that falls scores 2 more for each pin out).
- **Dropped:** Swan song (a pin that scores 7 times its value for up to 75 extra and then leaves; 4 times was no better), Hand-me-downs (a leaving pin gives the standing pins its value, or one more growth), Reunion (the pins that left come back in frame 8 worth 8).
- `forfeitPcoach` is Coach and Forfeit in one spot, so one pin leaves and both work. `everything` is Burner, Rake, Forfeit, Coach, Main event and Short-handed together, six pieces.
- Forfeit's own levels already count pins that are out: at level 2 and 3 every pin grows a step faster for each one, up to its level. So the build has a start in the game today.
- The strongest build, Forfeit with Coach and Main event, is about where Crown with Doubles is (+51%).
- The bots don't plan a sacrifice: they don't hold a pin back or knock it down early on purpose. A person who does should get more from these.
- Prices on the page are guesses from pieces that measure about the same. They weren't tested.

The ideas are in `tools/balance-picks/sacrifice/ideas.patch` (Coach is called `mentor` there), and the runners are beside it.
