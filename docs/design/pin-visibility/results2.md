# Pin visibility, round 2: measured results

Written by `node tools/pin-visibility/audit2.js` (do not edit by hand). Method: `round2.md` in this folder.

Types: Plain, Runner, Anchor, Glass, Huddle, Crown, Crowd, Pegged, Kingpin, Mirror, Twin, Echo, Encore, Ringer, Sleeper, Runaway, Tall, Veteran, Trophy, Grudge, Pennant, Fuse, Burner, Furnace (24: the plain pin and the 23 sold types).

Study page "Today" against the game: 576 renders pixel-identical, 0 differ.

- Today: normal 17 same, 9 collide, 47 weak, 203 clear; colour-blind 34 same, 67 collide, 78 weak, 97 clear; lightness only 102 same, 99 collide, 49 weak, 26 clear; same outline on the lane 276
- Shapes: normal 0 same, 0 collide, 1 weak, 275 clear; colour-blind 0 same, 0 collide, 4 weak, 272 clear; lightness only 0 same, 0 collide, 8 weak, 268 clear; same outline on the lane 1
- Suits: normal 0 same, 0 collide, 22 weak, 254 clear; colour-blind 5 same, 11 collide, 35 weak, 225 clear; lightness only 13 same, 29 collide, 54 weak, 180 clear; same outline on the lane 52
- Materials: normal 0 same, 0 collide, 32 weak, 244 clear; colour-blind 5 same, 11 collide, 51 weak, 209 clear; lightness only 15 same, 26 collide, 50 weak, 185 clear; same outline on the lane 95

### Today

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Mirror / Twin | 12.4 weak | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Echo / Encore | 12.6 weak | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Echo / Ringer | 7.1 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Encore / Ringer | 7.5 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Sleeper / Runaway | 7.2 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Sleeper / Tall | 3.5 same | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Runaway / Tall | 7.5 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Veteran / Trophy | 12.6 weak | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Veteran / Grudge | 7.1 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Veteran / Pennant | 12.4 weak | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Trophy / Grudge | 7.5 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Trophy / Pennant | 3.5 same | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Grudge / Pennant | 7.2 collide | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Fuse / Burner | 12.6 weak | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Fuse / Furnace | 3.5 same | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Burner / Furnace | 12.4 weak | 0.0 same | lane-rec pw1 | 0.0 same (protan) | 0.0 same | 0 px, 0% |
| Plain / Anchor | 12.3 weak | 6.0 same | lane-night pw3 | 3.4 same (deutan) | 1.9 same | 0 px, 0% |
| Runner / Pennant | 8.3 collide | 8.3 collide | big-29 | 3.6 same (protan) | 4.5 same | 0 px, 0% |
| Runner / Veteran | 17.9 weak | 8.3 collide | lane-rec pw1 | 3.6 same (protan) | 4.5 same | 0 px, 0% |
| Runner / Trophy | 9.1 collide | 8.3 collide | lane-rec pw1 | 3.6 same (protan) | 4.5 same | 0 px, 0% |

All 276 pairs. Normal vision, weaker of bare and wearing powers: 17 same, 9 collide, 47 weak, 203 clear. Worst colour-blind simulation: 34 same, 67 collide, 78 weak, 97 clear. Lightness only: 102 same, 99 collide, 49 weak, 26 clear. Same outline on the lane: 276 pairs.

Weakest in lightness only: Mirror / Twin 0.0; Echo / Encore 0.0; Echo / Ringer 0.0; Encore / Ringer 0.0; Sleeper / Runaway 0.0; Sleeper / Tall 0.0; Runaway / Tall 0.0; Veteran / Trophy 0.0.

### Shapes

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Plain / Glass | 26.7 clear | 19.9 weak | lane-computer pw1 | 15.9 weak (deutan) | 13.5 weak | 2 px, 6% |
| Plain / Pegged | 22.7 clear | 23.6 clear | lane-night | 21.2 clear (protan) | 19.6 weak | 10 px, 9% |
| Glass / Mirror | 23.1 clear | 26.6 clear | lane-rec | 18.5 weak (deutan) | 18.2 weak | 8 px, 8% |
| Ringer / Trophy | 23.2 clear | 24.2 clear | lane-rec | 20.0 clear (deutan) | 19.7 weak | 14 px, 17% |
| Plain / Runner | 25.3 clear | 24.2 clear | lane-rec pw1 | 22.2 clear (deutan) | 21.6 clear | 8 px, 3% |
| Twin / Veteran | 27.3 clear | 28.8 clear | lane-rec | 22.6 clear (deutan) | 22.3 clear | 10 px, 10% |
| Pegged / Sleeper | 27.4 clear | 28.3 clear | lane-night | 27.2 clear (deutan) | 23.7 clear | 26 px, 24% |
| Plain / Crowd | 27.7 clear | 27.4 clear | lane-night pw1 | 23.2 clear (deutan) | 21.3 clear | 16 px, 14% |
| Plain / Sleeper | 27.4 clear | 29.0 clear | lane-night | 27.2 clear (deutan) | 25.4 clear | 26 px, 22% |
| Plain / Anchor | 28.0 clear | 29.6 clear | lane-rec | 26.3 clear (deutan) | 26.0 clear | 12 px, 11% |
| Runaway / Furnace | 29.4 clear | 28.1 clear | lane-rec pw3 | 27.4 clear (protan) | 24.6 clear | 33 px, 32% |
| Runner / Burner | 28.3 clear | 30.0 clear | lane-rec | 26.9 clear (tritan) | 26.7 clear | 8 px, 9% |
| Tall / Furnace | 28.4 clear | 29.5 clear | lane-rec | 26.2 clear (protan) | 26.5 clear | 63 px, 50% |
| Anchor / Sleeper | 28.5 clear | 29.1 clear | lane-rec | 28.4 clear (tritan) | 24.9 clear | 30 px, 22% |
| Crown / Runaway | 28.5 clear | 28.8 clear | big-16 | 28.5 clear (protan) | 26.5 clear | 19 px, 14% |
| Runner / Anchor | 28.6 clear | 31.0 clear | lane-rec | 27.8 clear (protan) | 27.1 clear | 20 px, 14% |
| Kingpin / Grudge | 28.6 clear | 28.6 clear | big-36 | 27.3 clear (tritan) | 27.1 clear | 22 px, 17% |
| Fuse / Furnace | 28.6 clear | 29.8 clear | lane-rec | 25.2 clear (protan) | 27.3 clear | 51 px, 40% |
| Crowd / Pegged | 28.6 clear | 30.8 clear | lane-night | 27.1 clear (deutan) | 24.1 clear | 18 px, 19% |
| Sleeper / Runaway | 28.6 clear | 28.7 clear | lane-night | 28.5 clear (deutan) | 25.2 clear | 35 px, 28% |

All 276 pairs. Normal vision, weaker of bare and wearing powers: 0 same, 0 collide, 1 weak, 275 clear. Worst colour-blind simulation: 0 same, 0 collide, 4 weak, 272 clear. Lightness only: 0 same, 0 collide, 8 weak, 268 clear. Same outline on the lane: 1 pairs.

Weakest in lightness only: Plain / Glass 13.5; Glass / Pegged 13.8; Pegged / Mirror 14.7; Sleeper / Veteran 16.6; Crown / Pegged 17.0; Glass / Mirror 18.2; Plain / Pegged 19.6; Ringer / Trophy 19.7.

### Suits

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Veteran / Burner | 12.0 weak | 13.2 weak | lane-arrival | 11.7 collide (tritan) | 8.5 collide | 12 px, 7% |
| Echo / Veteran | 12.2 weak | 14.2 weak | lane-arrival | 11.8 collide (tritan) | 8.6 collide | 8 px, 7% |
| Plain / Glass | 22.0 clear | 14.2 weak | lane-computer pw3 | 4.4 same (deutan) | 2.6 same | 0 px, 0% |
| Plain / Kingpin | 16.1 weak | 14.7 weak | lane-rec pw3 | 7.7 collide (tritan) | 0.9 same | 0 px, 0% |
| Echo / Burner | 15.1 weak | 16.1 weak | lane-rec | 15.5 weak (protan) | 12.4 weak | 8 px, 5% |
| Plain / Anchor | 18.5 weak | 15.3 weak | lane-rec pw3 | 10.9 collide (tritan) | 9.9 collide | 0 px, 0% |
| Twin / Burner | 15.5 weak | 16.3 weak | lane-rec | 15.9 weak (deutan) | 13.2 weak | 8 px, 1% |
| Runner / Kingpin | 16.2 weak | 16.2 weak | big-16 | 6.1 collide (deutan) | 7.1 collide | 0 px, 0% |
| Ringer / Grudge | 16.3 weak | 19.1 weak | lane-rec | 11.6 collide (protan) | 12.7 weak | 8 px, 7% |
| Twin / Echo | 17.5 weak | 18.4 weak | lane-rec | 17.8 weak (deutan) | 15.4 weak | 12 px, 6% |
| Twin / Veteran | 17.5 weak | 18.4 weak | lane-rec | 17.8 weak (deutan) | 15.4 weak | 12 px, 8% |
| Plain / Huddle | 22.1 clear | 17.7 weak | lane-arrival pw3 | 5.4 same (deutan) | 5.0 same | 0 px, 0% |
| Crown / Echo | 18.3 weak | 17.9 weak | lane-night pw3 | 14.7 weak (tritan) | 10.7 collide | 18 px, 15% |
| Crown / Burner | 18.6 weak | 18.3 weak | lane-night pw3 | 15.0 weak (tritan) | 10.4 collide | 14 px, 11% |
| Crown / Veteran | 18.8 weak | 18.4 weak | lane-night pw3 | 14.7 weak (tritan) | 7.2 collide | 10 px, 11% |
| Plain / Crowd | 24.1 clear | 18.4 weak | lane-night pw3 | 13.9 weak (protan) | 10.8 collide | 0 px, 0% |
| Crown / Pegged | 19.8 weak | 19.1 weak | big-16 pw1 | 18.5 weak (tritan) | 18.4 weak | 0 px, 0% |
| Runner / Trophy | 19.2 weak | 22.4 clear | lane-rec | 17.7 weak (protan) | 16.7 weak | 10 px, 11% |
| Kingpin / Tall | 19.2 weak | 20.3 clear | big-29 | 18.3 weak (protan) | 18.0 weak | 8 px, 3% |
| Runaway / Grudge | 19.3 weak | 21.4 clear | lane-rec | 14.5 weak (protan) | 16.2 weak | 18 px, 11% |

All 276 pairs. Normal vision, weaker of bare and wearing powers: 0 same, 0 collide, 22 weak, 254 clear. Worst colour-blind simulation: 5 same, 11 collide, 35 weak, 225 clear. Lightness only: 13 same, 29 collide, 54 weak, 180 clear. Same outline on the lane: 52 pairs.

Weakest in lightness only: Anchor / Crowd 0.9; Plain / Kingpin 0.9; Runner / Huddle 1.8; Crowd / Pegged 2.2; Plain / Glass 2.6; Glass / Kingpin 3.1; Anchor / Pegged 3.3; Glass / Huddle 3.6.

### Materials

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Plain / Glass | 22.0 clear | 14.2 weak | lane-computer pw3 | 4.4 same (deutan) | 2.6 same | 0 px, 0% |
| Plain / Kingpin | 16.1 weak | 14.7 weak | lane-rec pw3 | 7.7 collide (tritan) | 0.9 same | 0 px, 0% |
| Trophy / Grudge | 15.0 weak | 21.7 clear | lane-rec | 14.1 weak (protan) | 13.7 weak | 20 px, 16% |
| Plain / Anchor | 18.5 weak | 15.3 weak | lane-rec pw3 | 10.9 collide (tritan) | 9.9 collide | 0 px, 0% |
| Burner / Furnace | 15.4 weak | 15.6 weak | lane-rec | 15.2 weak (deutan) | 15.0 weak | 26 px, 27% |
| Trophy / Pennant | 15.8 weak | 16.9 weak | lane-rec | 14.8 weak (protan) | 14.8 weak | 20 px, 16% |
| Runner / Kingpin | 16.2 weak | 16.2 weak | big-16 | 6.1 collide (deutan) | 7.1 collide | 0 px, 0% |
| Fuse / Burner | 16.9 weak | 23.8 clear | lane-rec | 16.6 weak (tritan) | 16.4 weak | 16 px, 10% |
| Fuse / Furnace | 17.2 weak | 21.6 clear | lane-rec | 17.0 weak (deutan) | 16.7 weak | 42 px, 35% |
| Grudge / Pennant | 17.4 weak | 23.5 clear | lane-rec | 16.4 weak (protan) | 16.1 weak | 16 px, 10% |
| Anchor / Burner | 17.9 weak | 17.5 weak | big-16 pw3 | 17.1 weak (deutan) | 16.9 weak | 0 px, 0% |
| Crown / Runaway | 17.6 weak | 18.6 weak | big-21 | 14.4 weak (deutan) | 10.8 collide | 0 px, 0% |
| Plain / Echo | 29.0 clear | 17.6 weak | lane-computer pw1 | 15.0 weak (deutan) | 12.0 collide | 0 px, 0% |
| Trophy / Fuse | 17.6 weak | 18.2 weak | lane-rec | 16.5 weak (tritan) | 16.2 weak | 20 px, 16% |
| Plain / Huddle | 22.1 clear | 17.7 weak | lane-arrival pw3 | 5.4 same (deutan) | 5.0 same | 0 px, 0% |
| Trophy / Burner | 18.3 weak | 23.6 clear | lane-rec | 17.1 weak (tritan) | 17.1 weak | 20 px, 16% |
| Veteran / Furnace | 18.6 weak | 18.3 weak | big-16 pw1 | 16.6 weak (protan) | 6.4 collide | 0 px, 0% |
| Grudge / Furnace | 18.4 weak | 18.4 weak | lane-rec pw3 | 17.1 weak (tritan) | 16.6 weak | 26 px, 27% |
| Plain / Crowd | 24.1 clear | 18.4 weak | lane-night pw3 | 13.9 weak (protan) | 10.8 collide | 0 px, 0% |
| Trophy / Furnace | 18.5 weak | 22.3 clear | lane-rec | 17.8 weak (tritan) | 17.7 weak | 42 px, 33% |

All 276 pairs. Normal vision, weaker of bare and wearing powers: 0 same, 0 collide, 32 weak, 244 clear. Worst colour-blind simulation: 5 same, 11 collide, 51 weak, 209 clear. Lightness only: 15 same, 26 collide, 50 weak, 185 clear. Same outline on the lane: 95 pairs.

Weakest in lightness only: Anchor / Crowd 0.9; Plain / Kingpin 0.9; Crown / Burner 1.6; Runner / Huddle 1.8; Crowd / Pegged 2.2; Plain / Glass 2.6; Glass / Kingpin 3.1; Anchor / Pegged 3.3.

## Family siblings

The 16 pairs inside a family (Today: all "same" once a power is on). Weakest of normal vision, worst colour-blind, lightness only; outline pixels that differ on the lane.

| Pair | Today | Shapes | Suits | Materials |
|---|---|---|---|---|
| Mirror / Twin | 0.0 / 0.0 / 0.0 / 0px | 32.4 / 29.9 / 29.2 / 21px | 42.5 / 40.8 / 39.9 / 0px | 34.2 / 34.3 / 31.2 / 42px |
| Echo / Encore | 0.0 / 0.0 / 0.0 / 0px | 34.9 / 32.8 / 31.4 / 22px | 42.3 / 34.2 / 25.6 / 0px | 31.8 / 29.7 / 28.6 / 16px |
| Echo / Ringer | 0.0 / 0.0 / 0.0 / 0px | 36.7 / 34.0 / 33.5 / 32px | 30.1 / 24.5 / 8.5 / 0px | 30.9 / 25.3 / 26.0 / 20px |
| Encore / Ringer | 0.0 / 0.0 / 0.0 / 0px | 34.3 / 32.7 / 31.3 / 26px | 33.2 / 15.7 / 16.6 / 0px | 31.9 / 27.2 / 27.8 / 20px |
| Sleeper / Runaway | 0.0 / 0.0 / 0.0 / 0px | 28.6 / 28.5 / 25.2 / 35px | 39.6 / 32.3 / 28.9 / 0px | 27.2 / 27.7 / 23.5 / 26px |
| Sleeper / Tall | 0.0 / 0.0 / 0.0 / 0px | 28.7 / 28.5 / 25.3 / 51px | 26.2 / 21.2 / 11.5 / 0px | 28.3 / 28.3 / 23.5 / 42px |
| Runaway / Tall | 0.0 / 0.0 / 0.0 / 0px | 28.7 / 28.5 / 25.3 / 44px | 34.3 / 15.8 / 17.0 / 0px | 24.3 / 23.7 / 20.6 / 16px |
| Veteran / Trophy | 0.0 / 0.0 / 0.0 / 0px | 30.6 / 29.3 / 28.9 / 39px | 43.4 / 34.7 / 26.4 / 0px | 19.6 / 18.4 / 18.6 / 42px |
| Veteran / Grudge | 0.0 / 0.0 / 0.0 / 0px | 30.2 / 29.3 / 28.8 / 35px | 30.7 / 25.5 / 8.8 / 0px | 19.0 / 17.8 / 17.8 / 26px |
| Veteran / Pennant | 0.0 / 0.0 / 0.0 / 0px | 33.1 / 32.1 / 31.8 / 44px | 41.3 / 39.6 / 38.9 / 0px | 21.3 / 20.1 / 20.3 / 42px |
| Trophy / Grudge | 0.0 / 0.0 / 0.0 / 0px | 32.8 / 31.6 / 31.2 / 30px | 34.3 / 15.8 / 17.0 / 0px | 15.0 / 14.1 / 13.7 / 20px |
| Trophy / Pennant | 0.0 / 0.0 / 0.0 / 0px | 31.6 / 30.1 / 30.0 / 33px | 26.3 / 21.2 / 11.8 / 0px | 15.8 / 14.8 / 14.8 / 20px |
| Grudge / Pennant | 0.0 / 0.0 / 0.0 / 0px | 31.6 / 30.6 / 30.2 / 31px | 39.6 / 32.3 / 28.9 / 0px | 17.4 / 16.4 / 16.1 / 16px |
| Fuse / Burner | 0.0 / 0.0 / 0.0 / 0px | 31.6 / 29.3 / 30.2 / 23px | 43.6 / 34.5 / 26.4 / 0px | 16.9 / 16.6 / 16.4 / 16px |
| Fuse / Furnace | 0.0 / 0.0 / 0.0 / 0px | 28.6 / 25.2 / 27.3 / 51px | 26.2 / 21.2 / 11.3 / 0px | 17.2 / 17.0 / 16.7 / 42px |
| Burner / Furnace | 0.0 / 0.0 / 0.0 / 0px | 29.7 / 27.7 / 27.7 / 32px | 41.0 / 39.3 / 38.5 / 0px | 15.4 / 15.2 / 15.0 / 26px |

