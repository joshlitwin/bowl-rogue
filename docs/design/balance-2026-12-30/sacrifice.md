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

## Is 2 points enough? (31 December, afternoon)

Josh: "Is 2 more meaningful at all?" and "Is 2 points meaningful?" In the saved games, the pins that fall are worth about 3 each in games 1 to 6 (796 balls), 10 in games 7 to 12 (517) and 26 in games 13 to 18 (303). The same racks as above, split into games 6 to 10 (early) and 13 to 18 (late), about 76 games each. "rising" is 2 in the first level and 1 more each level. Short-handed is measured against the same pins without it.

```
short 2 with burner early +10 ±8 points 50 base 500 | short 2 with burner late +7 ±2 points 84 base 1284 | short 2 with burner all +7 ±3 points 66 base 892 | 
short 3 with burner early +19 ±11 points 95 base 500 | short 3 with burner late +7 ±4 points 93 base 1284 | short 3 with burner all +11 ±4 points 94 base 892 | 
short 4 with burner early +25 ±9 points 125 base 500 | short 4 with burner late +7 ±5 points 88 base 1284 | short 4 with burner all +12 ±4 points 107 base 892 | 
short 2 rising with burner early +21 ±10 points 106 base 500 | short 2 rising with burner late +10 ±7 points 128 base 1284 | short 2 rising with burner all +13 ±6 points 116 base 892 | 
short 2 with forfeit early +16 ±10 points 82 base 500 | short 2 with forfeit late +3 ±5 points 34 base 1284 | short 2 with forfeit all +7 ±5 points 59 base 892 | 
short 3 with forfeit early +23 ±12 points 113 base 500 | short 3 with forfeit late +5 ±5 points 66 base 1284 | short 3 with forfeit all +10 ±5 points 91 base 892 | 
short 4 with forfeit early +28 ±12 points 140 base 500 | short 4 with forfeit late +9 ±5 points 114 base 1284 | short 4 with forfeit all +14 ±5 points 128 base 892 | 
short 2 rising with forfeit early +28 ±10 points 140 base 500 | short 2 rising with forfeit late +12 ±8 points 154 base 1284 | short 2 rising with forfeit all +16 ±6 points 147 base 892 | 
coach_L2 early +52 ±19 points 261 base 500 | coach_L2 late +7 ±11 points 84 base 1284 | coach_L2 all +20 ±10 points 177 base 892 | 
coach_L3 early +72 ±18 points 360 base 500 | coach_L3 late +18 ±12 points 228 base 1284 | coach_L3 all +33 ±10 points 298 base 892 | 
forfeit+coach early +45 ±15 points 226 base 500 | forfeit+coach late +9 ±10 points 115 base 1284 | forfeit+coach all +20 ±8 points 177 base 892 | 
forfeit+coach_L2 early +78 ±18 points 392 base 500 | forfeit+coach_L2 late +17 ±13 points 213 base 1284 | forfeit+coach_L2 all +35 ±11 points 313 base 892 | 
forfeit+coach_L3 early +114 ±25 points 571 base 500 | forfeit+coach_L3 late +20 ±11 points 254 base 1284 | forfeit+coach_L3 all +48 ±13 points 430 base 892 | 
Heavy pins, no points early +4 ±11 points 21 base 500 | hv0 late +2 ±7 points 20 base 1284 | hv0 all +2 ±6 points 21 base 892 | 
Heavy pins, flat 2 early +17 ±10 points 87 base 500 | hv2 late +9 ±7 points 118 base 1284 | hv2 all +11 ±6 points 102 base 892 | 
Heavy pins, 2 rising early +22 ±10 points 108 base 500 | hvL late +12 ±7 points 154 base 1284 | hvL all +15 ±6 points 131 base 892 | 
Light pins, flat 2 early +12 ±11 points 62 base 500 | lv2 late +2 ±6 points 28 base 1284 | lv2 all +5 ±5 points 45 base 892 | 
Light pins, 2 rising early +30 ±15 points 149 base 500 | lvL late +8 ±5 points 100 base 1284 | lvL all +14 ±6 points 125 base 892 | 
```

A flat 3 or 4 mostly makes the early games stronger. Rising is steadier late, so that is what went in. The Coach rows are its levels 2 and 3 (`coach_L2`, `coach_L3`): a level 3 Coach with Forfeit is the strongest pair measured so far, and takes three Coach pins to build. These trials ran before returning pins were held to 16 with Coach, which only matters with Rebound or many pins out.
