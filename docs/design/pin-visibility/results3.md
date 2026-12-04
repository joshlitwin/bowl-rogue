# Pin visibility, round 2: measured results

Written by `node tools/pin-visibility/audit2.js` (do not edit by hand). Method: `round2.md` in this folder.

Types: Plain, Runner, Anchor, Glass, Huddle, Crown, Crowd, Pegged, Kingpin, Mirror, Twin, Echo, Encore, Ringer, Sleeper, Runaway, Tall, Veteran, Trophy, Grudge, Pennant, Fuse, Burner, Furnace, Gutter (25: the plain pin and the 23 sold types).

Study page "Today" against the game: 576 renders pixel-identical, 24 differ (gutter lane-rec bare, gutter lane-rec pw1, gutter lane-rec pw3, gutter lane-night bare, gutter lane-night pw1, gutter lane-night pw3, gutter lane-computer bare, gutter lane-computer pw1).

- Today: normal 18 same, 11 collide, 54 weak, 217 clear; colour-blind 38 same, 74 collide, 81 weak, 107 clear; lightness only 118 same, 102 collide, 53 weak, 27 clear; same outline on the lane 300
- Round 2: normal 0 same, 0 collide, 30 weak, 270 clear; colour-blind 5 same, 10 collide, 52 weak, 233 clear; lightness only 14 same, 27 collide, 56 weak, 203 clear; same outline on the lane 99
- Its own: normal 0 same, 0 collide, 25 weak, 275 clear; colour-blind 1 same, 11 collide, 61 weak, 227 clear; lightness only 9 same, 30 collide, 95 weak, 166 clear; same outline on the lane 300
- Own + build: normal 0 same, 0 collide, 9 weak, 291 clear; colour-blind 1 same, 8 collide, 23 weak, 268 clear; lightness only 9 same, 17 collide, 28 weak, 246 clear; same outline on the lane 99
- Family + head: normal 2 same, 3 collide, 21 weak, 274 clear; colour-blind 7 same, 11 collide, 74 weak, 208 clear; lightness only 11 same, 52 collide, 142 weak, 95 clear; same outline on the lane 300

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
| Anchor / Gutter | 10.6 collide | 3.4 same | lane-rec pw3 | 3.0 same (protan) | 2.9 same | 0 px, 0% |
| Plain / Anchor | 12.3 weak | 6.0 same | lane-night pw3 | 3.4 same (deutan) | 1.9 same | 0 px, 0% |
| Plain / Gutter | 13.2 weak | 8.0 collide | lane-night pw3 | 5.4 same (deutan) | 4.3 same | 0 px, 0% |
| Runner / Pennant | 8.3 collide | 8.3 collide | big-29 | 3.6 same (protan) | 4.5 same | 0 px, 0% |

All 300 pairs. Normal vision, weaker of bare and wearing powers: 18 same, 11 collide, 54 weak, 217 clear. Worst colour-blind simulation: 38 same, 74 collide, 81 weak, 107 clear. Lightness only: 118 same, 102 collide, 53 weak, 27 clear. Same outline on the lane: 300 pairs.

Weakest in lightness only: Mirror / Twin 0.0; Echo / Encore 0.0; Echo / Ringer 0.0; Encore / Ringer 0.0; Sleeper / Runaway 0.0; Sleeper / Tall 0.0; Runaway / Tall 0.0; Veteran / Trophy 0.0.

### Round 2

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Plain / Glass | 22.0 clear | 14.2 weak | lane-computer pw3 | 4.4 same (deutan) | 2.6 same | 0 px, 0% |
| Plain / Kingpin | 16.1 weak | 14.7 weak | lane-rec pw3 | 7.7 collide (tritan) | 0.9 same | 0 px, 0% |
| Trophy / Grudge | 15.0 weak | 21.7 clear | lane-rec | 14.1 weak (protan) | 13.7 weak | 20 px, 16% |
| Plain / Anchor | 18.5 weak | 15.3 weak | lane-rec pw3 | 10.9 collide (tritan) | 9.9 collide | 0 px, 0% |
| Trophy / Pennant | 15.8 weak | 16.9 weak | lane-rec | 14.8 weak (protan) | 14.8 weak | 20 px, 16% |
| Burner / Furnace | 16.1 weak | 16.4 weak | lane-rec | 15.6 weak (protan) | 15.4 weak | 26 px, 27% |
| Runner / Kingpin | 16.2 weak | 16.2 weak | big-16 | 6.1 collide (deutan) | 7.1 collide | 0 px, 0% |
| Fuse / Burner | 16.9 weak | 23.8 clear | lane-rec | 16.6 weak (tritan) | 16.4 weak | 16 px, 10% |
| Grudge / Pennant | 17.4 weak | 23.5 clear | lane-rec | 16.4 weak (protan) | 16.1 weak | 16 px, 10% |
| Crown / Runaway | 17.6 weak | 18.6 weak | big-21 | 14.4 weak (deutan) | 10.8 collide | 0 px, 0% |
| Plain / Echo | 29.0 clear | 17.6 weak | lane-computer pw1 | 15.0 weak (deutan) | 12.0 collide | 0 px, 0% |
| Trophy / Burner | 17.7 weak | 22.3 clear | lane-rec | 16.6 weak (tritan) | 16.7 weak | 20 px, 16% |
| Plain / Huddle | 22.1 clear | 17.7 weak | lane-arrival pw3 | 5.4 same (deutan) | 5.0 same | 0 px, 0% |
| Fuse / Furnace | 17.7 weak | 22.2 clear | lane-rec | 17.1 weak (protan) | 17.0 weak | 42 px, 35% |
| Trophy / Furnace | 18.3 weak | 21.8 clear | lane-rec | 17.6 weak (protan) | 17.4 weak | 42 px, 33% |
| Plain / Crowd | 24.1 clear | 18.4 weak | lane-night pw3 | 13.9 weak (protan) | 10.8 collide | 0 px, 0% |
| Anchor / Burner | 19.1 weak | 18.5 weak | big-16 pw3 | 17.9 weak (protan) | 15.4 weak | 0 px, 0% |
| Pennant / Fuse | 19.2 weak | 18.8 weak | big-21 pw1 | 17.3 weak (protan) | 8.3 collide | 0 px, 0% |
| Pegged / Runaway | 18.9 weak | 18.8 weak | big-21 pw1 | 14.0 weak (protan) | 12.1 weak | 0 px, 0% |
| Crowd / Runaway | 18.8 weak | 18.9 weak | big-21 | 15.9 weak (tritan) | 13.7 weak | 0 px, 0% |

All 300 pairs. Normal vision, weaker of bare and wearing powers: 0 same, 0 collide, 30 weak, 270 clear. Worst colour-blind simulation: 5 same, 10 collide, 52 weak, 233 clear. Lightness only: 14 same, 27 collide, 56 weak, 203 clear. Same outline on the lane: 99 pairs.

Weakest in lightness only: Anchor / Crowd 0.9; Plain / Kingpin 0.9; Runner / Huddle 1.8; Crowd / Pegged 2.2; Plain / Glass 2.6; Glass / Kingpin 3.1; Anchor / Pegged 3.3; Glass / Huddle 3.6.

### Its own

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Plain / Veteran | 15.4 weak | 13.2 weak | lane-rec pw3 | 12.9 weak (deutan) | 9.6 collide | 0 px, 0% |
| Ringer / Veteran | 13.9 weak | 13.8 weak | big-29 pw1 | 12.9 weak (deutan) | 12.0 weak | 0 px, 0% |
| Anchor / Gutter | 13.9 weak | 14.2 weak | lane-rec | 13.9 weak (protan) | 13.7 weak | 0 px, 0% |
| Plain / Glass | 22.0 clear | 14.2 weak | lane-computer pw3 | 4.4 same (deutan) | 2.6 same | 0 px, 0% |
| Plain / Echo | 18.3 weak | 14.5 weak | lane-night pw3 | 8.2 collide (deutan) | 3.7 same | 0 px, 0% |
| Sleeper / Gutter | 14.8 weak | 15.1 weak | lane-rec | 14.6 weak (protan) | 13.3 weak | 0 px, 0% |
| Plain / Runner | 17.3 weak | 14.8 weak | lane-rec pw3 | 10.7 collide (deutan) | 4.3 same | 0 px, 0% |
| Plain / Gutter | 18.9 weak | 15.2 weak | lane-arrival pw3 | 14.2 weak (protan) | 14.2 weak | 0 px, 0% |
| Ringer / Furnace | 15.3 weak | 15.2 weak | lane-rec pw1 | 10.5 collide (tritan) | 7.5 collide | 0 px, 0% |
| Runner / Veteran | 15.3 weak | 15.6 weak | lane-rec | 13.5 weak (deutan) | 9.6 collide | 0 px, 0% |
| Veteran / Furnace | 16.2 weak | 17.2 weak | big-21 | 11.3 collide (deutan) | 11.5 collide | 0 px, 0% |
| Anchor / Sleeper | 16.9 weak | 16.9 weak | big-21 pw3 | 16.9 weak (protan) | 10.7 collide | 0 px, 0% |
| Anchor / Burner | 17.9 weak | 17.1 weak | big-16 pw1 | 17.0 weak (protan) | 11.0 collide | 0 px, 0% |
| Runner / Ringer | 17.1 weak | 17.3 weak | big-29 | 13.9 weak (protan) | 11.7 collide | 0 px, 0% |
| Huddle / Encore | 18.3 weak | 17.7 weak | big-36 pw1 | 17.2 weak (protan) | 13.7 weak | 0 px, 0% |
| Plain / Sleeper | 22.0 clear | 18.0 weak | lane-night pw3 | 15.6 weak (protan) | 15.1 weak | 0 px, 0% |
| Plain / Runaway | 20.4 clear | 18.3 weak | lane-rec pw1 | 9.1 collide (tritan) | 0.9 same | 0 px, 0% |
| Runner / Furnace | 18.3 weak | 18.8 weak | big-21 | 16.0 weak (deutan) | 12.5 weak | 0 px, 0% |
| Runaway / Veteran | 19.6 weak | 18.6 weak | lane-rec pw3 | 13.7 weak (deutan) | 11.2 collide | 0 px, 0% |
| Anchor / Twin | 19.4 weak | 19.0 weak | big-21 pw3 | 18.5 weak (tritan) | 17.2 weak | 0 px, 0% |

All 300 pairs. Normal vision, weaker of bare and wearing powers: 0 same, 0 collide, 25 weak, 275 clear. Worst colour-blind simulation: 1 same, 11 collide, 61 weak, 227 clear. Lightness only: 9 same, 30 collide, 95 weak, 166 clear. Same outline on the lane: 300 pairs.

Weakest in lightness only: Plain / Runaway 0.9; Plain / Glass 2.6; Plain / Echo 3.7; Glass / Runaway 4.2; Runner / Glass 4.3; Plain / Runner 4.3; Echo / Runaway 4.3; Glass / Echo 5.1.

### Own + build

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Sleeper / Gutter | 13.9 weak | 13.9 weak | big-16 | 13.5 weak (tritan) | 12.1 weak | 0 px, 0% |
| Plain / Glass | 22.0 clear | 14.2 weak | lane-computer pw3 | 4.4 same (deutan) | 2.6 same | 0 px, 0% |
| Plain / Echo | 18.3 weak | 14.5 weak | lane-night pw3 | 8.2 collide (deutan) | 3.7 same | 0 px, 0% |
| Plain / Runner | 17.3 weak | 14.8 weak | lane-rec pw3 | 10.7 collide (deutan) | 4.3 same | 0 px, 0% |
| Anchor / Burner | 17.9 weak | 17.1 weak | big-16 pw1 | 17.0 weak (protan) | 11.0 collide | 0 px, 0% |
| Veteran / Furnace | 17.3 weak | 17.7 weak | big-21 | 11.8 collide (deutan) | 11.2 collide | 0 px, 0% |
| Plain / Runaway | 20.4 clear | 18.3 weak | lane-rec pw1 | 9.1 collide (tritan) | 0.9 same | 0 px, 0% |
| Plain / Huddle | 23.9 clear | 19.8 weak | lane-arrival pw3 | 9.6 collide (deutan) | 9.9 collide | 0 px, 0% |
| Plain / Anchor | 22.5 clear | 19.8 weak | lane-arrival pw3 | 18.8 weak (tritan) | 18.2 weak | 0 px, 0% |
| Anchor / Pegged | 21.4 clear | 20.1 clear | big-21 pw1 | 14.3 weak (protan) | 14.3 weak | 0 px, 0% |
| Plain / Crowd | 25.4 clear | 20.1 clear | lane-night pw3 | 17.2 weak (protan) | 9.9 collide | 0 px, 0% |
| Anchor / Crowd | 20.9 clear | 20.3 clear | lane-rec pw3 | 18.4 weak (deutan) | 15.6 weak | 0 px, 0% |
| Anchor / Crown | 21.3 clear | 20.6 clear | lane-rec pw3 | 18.0 weak (tritan) | 6.7 collide | 0 px, 0% |
| Ringer / Trophy | 22.2 clear | 21.3 clear | lane-rec pw3 | 20.8 clear (deutan) | 20.5 clear | 0 px, 0% |
| Twin / Gutter | 21.3 clear | 23.8 clear | big-16 | 20.9 clear (deutan) | 21.0 clear | 0 px, 0% |
| Pegged / Burner | 23.4 clear | 21.7 clear | big-21 pw1 | 17.8 weak (protan) | 14.5 weak | 0 px, 0% |
| Glass / Crowd | 22.0 clear | 22.5 clear | lane-rec | 15.8 weak (deutan) | 9.6 collide | 0 px, 0% |
| Glass / Echo | 22.3 clear | 23.2 clear | big-21 | 7.0 collide (protan) | 5.1 same | 0 px, 0% |
| Anchor / Kingpin | 22.9 clear | 22.5 clear | big-29 pw1 | 21.8 clear (deutan) | 21.3 clear | 0 px, 0% |
| Anchor / Echo | 24.4 clear | 23.6 clear | lane-rec pw3 | 20.7 clear (deutan) | 20.6 clear | 0 px, 0% |

All 300 pairs. Normal vision, weaker of bare and wearing powers: 0 same, 0 collide, 9 weak, 291 clear. Worst colour-blind simulation: 1 same, 8 collide, 23 weak, 268 clear. Lightness only: 9 same, 17 collide, 28 weak, 246 clear. Same outline on the lane: 99 pairs.

Weakest in lightness only: Plain / Runaway 0.9; Plain / Glass 2.6; Plain / Echo 3.7; Glass / Runaway 4.2; Runner / Glass 4.3; Plain / Runner 4.3; Echo / Runaway 4.3; Glass / Echo 5.1.

### Family + head

| Pair | Bare | Wearing powers | Weakest view | Colour-blind (worst kind) | Lightness only | Outline differs (lane, big 21) |
|---|---|---|---|---|---|---|
| Runaway / Tall | 5.0 same | 4.8 same | big-16 pw1 | 3.9 same (protan) | 2.8 same | 0 px, 0% |
| Veteran / Trophy | 5.1 same | 4.9 same | big-16 pw1 | 4.2 same (deutan) | 3.0 same | 0 px, 0% |
| Echo / Gutter | 9.0 collide | 8.3 collide | big-16 pw1 | 4.9 same (deutan) | 3.7 same | 0 px, 0% |
| Fuse / Furnace | 10.6 collide | 11.4 collide | lane-rec | 4.7 same (deutan) | 3.3 same | 0 px, 0% |
| Echo / Encore | 11.6 collide | 12.3 weak | lane-rec | 5.8 same (deutan) | 5.2 same | 0 px, 0% |
| Encore / Gutter | 13.1 weak | 13.3 weak | lane-rec | 5.8 same (deutan) | 5.8 same | 0 px, 0% |
| Burner / Furnace | 13.5 weak | 13.6 weak | big-16 | 12.1 weak (protan) | 11.1 collide | 0 px, 0% |
| Fuse / Burner | 13.9 weak | 13.5 weak | big-16 pw1 | 8.2 collide (protan) | 8.0 collide | 0 px, 0% |
| Plain / Glass | 22.0 clear | 14.2 weak | lane-computer pw3 | 4.4 same (deutan) | 2.6 same | 0 px, 0% |
| Plain / Runner | 17.3 weak | 14.8 weak | lane-rec pw3 | 10.7 collide (deutan) | 4.3 same | 0 px, 0% |
| Echo / Ringer | 16.1 weak | 15.6 weak | big-16 pw1 | 14.2 weak (tritan) | 5.7 same | 0 px, 0% |
| Ringer / Gutter | 16.9 weak | 15.6 weak | big-16 pw1 | 16.0 weak (tritan) | 4.2 same | 0 px, 0% |
| Anchor / Burner | 17.9 weak | 17.1 weak | big-16 pw1 | 17.0 weak (protan) | 11.0 collide | 0 px, 0% |
| Mirror / Twin | 21.1 clear | 17.4 weak | big-16 pw1 | 17.1 weak (tritan) | 16.5 weak | 0 px, 0% |
| Plain / Gutter | 27.0 clear | 17.6 weak | lane-computer pw1 | 14.8 weak (deutan) | 11.7 collide | 0 px, 0% |
| Plain / Echo | 26.7 clear | 17.8 weak | lane-computer pw1 | 13.1 weak (deutan) | 10.9 collide | 0 px, 0% |
| Anchor / Twin | 18.1 weak | 18.0 weak | big-36 pw3 | 17.8 weak (tritan) | 16.5 weak | 0 px, 0% |
| Anchor / Mirror | 18.9 weak | 18.4 weak | big-29 pw3 | 18.4 weak (protan) | 17.2 weak | 0 px, 0% |
| Anchor / Furnace | 19.8 weak | 18.6 weak | big-16 pw1 | 18.3 weak (protan) | 11.9 collide | 0 px, 0% |
| Veteran / Furnace | 19.1 weak | 18.9 weak | big-16 pw1 | 16.9 weak (protan) | 13.7 weak | 0 px, 0% |

All 300 pairs. Normal vision, weaker of bare and wearing powers: 2 same, 3 collide, 21 weak, 274 clear. Worst colour-blind simulation: 7 same, 11 collide, 74 weak, 208 clear. Lightness only: 11 same, 52 collide, 142 weak, 95 clear. Same outline on the lane: 300 pairs.

Weakest in lightness only: Plain / Glass 2.6; Runaway / Tall 2.8; Veteran / Trophy 3.0; Fuse / Furnace 3.3; Echo / Gutter 3.7; Ringer / Gutter 4.2; Runner / Glass 4.3; Plain / Runner 4.3.

## Family siblings

The 16 pairs inside a family (Today: all "same" once a power is on). Weakest of normal vision, worst colour-blind, lightness only; outline pixels that differ on the lane.

| Pair | Today | Round 2 | Its own | Own + build | Family + head |
|---|---|---|---|---|---|
| Mirror / Twin | 0.0 / 0.0 / 0.0 / 0px | 34.2 / 34.3 / 31.2 / 42px | 38.8 / 38.8 / 38.7 / 0px | 37.1 / 36.2 / 36.3 / 42px | 17.4 / 17.1 / 16.5 / 0px |
| Echo / Encore | 0.0 / 0.0 / 0.0 / 0px | 31.8 / 29.7 / 28.6 / 16px | 22.3 / 13.9 / 13.7 / 0px | 33.7 / 31.9 / 31.0 / 16px | 11.6 / 5.8 / 5.2 / 0px |
| Echo / Ringer | 0.0 / 0.0 / 0.0 / 0px | 30.9 / 25.3 / 26.0 / 20px | 30.3 / 24.6 / 14.0 / 0px | 30.7 / 29.1 / 27.9 / 20px | 15.6 / 14.2 / 5.7 / 0px |
| Encore / Ringer | 0.0 / 0.0 / 0.0 / 0px | 31.9 / 27.2 / 27.8 / 20px | 39.3 / 20.4 / 17.6 / 0px | 32.7 / 28.2 / 27.4 / 20px | 21.7 / 10.1 / 6.5 / 0px |
| Sleeper / Runaway | 0.0 / 0.0 / 0.0 / 0px | 27.2 / 27.7 / 23.5 / 26px | 46.3 / 25.5 / 16.8 / 0px | 40.4 / 33.3 / 27.5 / 26px | 28.1 / 14.7 / 9.4 / 0px |
| Sleeper / Tall | 0.0 / 0.0 / 0.0 / 0px | 28.3 / 28.3 / 23.5 / 42px | 46.6 / 19.3 / 18.5 / 0px | 37.6 / 35.9 / 28.5 / 42px | 24.2 / 9.8 / 6.6 / 0px |
| Runaway / Tall | 0.0 / 0.0 / 0.0 / 0px | 24.3 / 23.7 / 20.6 / 16px | 25.4 / 24.5 / 24.8 / 0px | 34.0 / 32.5 / 31.7 / 16px | 4.8 / 3.9 / 2.8 / 0px |
| Veteran / Trophy | 0.0 / 0.0 / 0.0 / 0px | 19.6 / 18.4 / 18.6 / 42px | 22.1 / 21.3 / 21.5 / 0px | 33.9 / 32.2 / 31.9 / 42px | 4.9 / 4.2 / 3.0 / 0px |
| Veteran / Grudge | 0.0 / 0.0 / 0.0 / 0px | 19.0 / 17.8 / 17.8 / 26px | 34.0 / 32.6 / 32.4 / 0px | 36.0 / 33.6 / 33.2 / 26px | 19.2 / 17.0 / 16.6 / 0px |
| Veteran / Pennant | 0.0 / 0.0 / 0.0 / 0px | 21.3 / 20.1 / 20.3 / 42px | 42.6 / 38.5 / 21.0 / 0px | 35.7 / 34.7 / 31.3 / 42px | 25.6 / 24.0 / 13.2 / 0px |
| Trophy / Grudge | 0.0 / 0.0 / 0.0 / 0px | 15.0 / 14.1 / 13.7 / 20px | 35.3 / 32.6 / 33.0 / 0px | 36.2 / 34.0 / 34.4 / 20px | 21.8 / 19.1 / 18.5 / 0px |
| Trophy / Pennant | 0.0 / 0.0 / 0.0 / 0px | 15.8 / 14.8 / 14.8 / 20px | 48.5 / 39.8 / 20.7 / 0px | 41.3 / 34.4 / 29.2 / 20px | 28.8 / 22.3 / 15.3 / 0px |
| Grudge / Pennant | 0.0 / 0.0 / 0.0 / 0px | 17.4 / 16.4 / 16.1 / 16px | 40.9 / 42.9 / 18.7 / 0px | 34.7 / 35.0 / 23.8 / 16px | 23.1 / 24.9 / 9.2 / 0px |
| Fuse / Burner | 0.0 / 0.0 / 0.0 / 0px | 16.9 / 16.6 / 16.4 / 16px | 27.6 / 18.4 / 15.5 / 0px | 23.7 / 18.7 / 17.3 / 16px | 13.5 / 8.2 / 8.0 / 0px |
| Fuse / Furnace | 0.0 / 0.0 / 0.0 / 0px | 17.7 / 17.1 / 17.0 / 42px | 32.6 / 30.3 / 31.1 / 0px | 33.0 / 31.4 / 31.7 / 42px | 10.6 / 4.7 / 3.3 / 0px |
| Burner / Furnace | 0.0 / 0.0 / 0.0 / 0px | 16.1 / 15.6 / 15.4 / 26px | 26.4 / 24.4 / 24.1 / 0px | 29.6 / 29.4 / 28.4 / 26px | 13.5 / 12.1 / 11.1 / 0px |
| Encore / Gutter | 29.3 / 8.9 / 6.0 / 0px | 34.5 / 30.8 / 30.5 / 42px | 25.1 / 21.2 / 20.5 / 0px | 35.0 / 32.7 / 31.0 / 42px | 13.1 / 5.8 / 5.8 / 0px |
| Echo / Gutter | 31.5 / 8.9 / 6.0 / 0px | 31.7 / 29.4 / 28.3 / 26px | 20.9 / 16.7 / 16.1 / 0px | 31.6 / 30.5 / 29.5 / 26px | 8.3 / 4.9 / 3.7 / 0px |
| Ringer / Gutter | 31.5 / 8.9 / 6.0 / 0px | 33.9 / 30.2 / 29.6 / 42px | 32.1 / 31.9 / 13.5 / 0px | 34.0 / 33.1 / 30.1 / 42px | 15.6 / 16.0 / 4.2 / 0px |

