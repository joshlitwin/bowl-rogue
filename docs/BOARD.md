# Board
Updated 29 December 2026, 09:00. Only what is true now. Finished lines are deleted.

## Waiting on Josh
- **What Gary and Adam make of the red line lookup** (he is sharing it, 29 Dec). [The page](https://joshlitwin.github.io/bowl-rogue/labs/red-line-rules/). The question is whether it answers a rules question faster than asking Josh does. Until they have tried it: it stays a lab, and the [rest of the roadmap](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/rules-lookup/ROADMAP.md) waits.
- **Tip lines, and three rules behind them** (asked 29 Dec). [Weigh in on each one](https://joshlitwin.github.io/bowl-rogue/labs/tip-lines/), then paste the picks back. Suggested: keep the limit of two growths a frame, stop Rush making Burner weaker, and let the higher of Re-spot and Rebound count. Until he answers: today's lines and rules stay.
- **The tips on cards, for friends** (asked 29 Dec). They are in [the main game](https://joshlitwin.github.io/bowl-rogue/labs/first-run-guide/). Suggested: play a run with them first. Until he answers: friends v31 stays without them.

## In progress

## Next
- **In the next friends release, whichever chat builds it** (Josh, 29 Dec: "leave it somewhere that it goes through on the next publish"). The safety fixes are in the game, the friends cover and `tools/release/build.js`, so a normal build carries them. Friends v31 doesn't have them. When building:
  - add this line to the version's What's new: "The Tutorial button now asks before it drops a run you have going."
  - after the build, run `node tools/new-link-test.js release`. It must pass on `play/`.
  - then delete this item.

## For later
- The league before any public link or an itch copy (parked, 29 Dec): the 200 scores a night limit and the scores lost past it, made-up scores and rude names, junk builds, an off switch, and keeping copies of the game off the friends' board.
- Timeout, as gear (Maybe, 28 Dec).
- Rematch a boss (Maybe, 28 Dec): it has to read as fun and not another life.
- A current in Bremner Alley (Maybe, 28 Dec): as an optional hard mode setting.
- One game that never ends, after the last game (Maybe, 28 Dec).
- Boss rules that add up above Legend (Maybe, 26 Dec).
- The Quick growth price and gear, once friends' runs have come in to the league Sheet's runs tab (from v26 on).
- Dot's league nights run out after 7 April 2027. Before then, or when the league's pins change, run `node tools/league/dot.js` again.
