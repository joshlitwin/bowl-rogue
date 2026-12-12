# Sol (bosses and difficulty): 11 December
Tutorial run games 1-3 won (3, 5, 3 frames left); all-pieces run games 1-6 won (1, 4, 2, 2, 4, 5 frames left). Bot: a copy of tools/grown-bot.js that sets `run.bosses` before `startGame()` and keeps `BOSS` (the planner doesn't know the boss, so it plays like someone who ignores it); most cells 4-6 seeds: signals, not rates. Line numbers are labs/grown-pins/index.html as of 11 December, night.

## Target curve (by frames left)
- In play every close game was close from his own gutters and crossings, not the target (−12 at 180, −32 at 348; 99 points lost to crossings in 42 balls).
- Bot, plain rack: 5, 6, 6 balls in level 1; 8, 8, 10 in level 2 (won 5/6 boss games). **The level-1 boss game is no harder than game 2.**
- Steepness depends on build: the Lantern orchard wins the level 2, 3, 4 boss games in a median 5, 4, 5 balls (flat; at level 3 one ball scores 320 = 98% of the game, level 4 one ball 497 = 100%). The seedbed needs 7, 7, 9 (3, 3, 1 frames left): a good rising curve.

## Does each boss threaten a different plan? (level-3 boss game, 285; median balls orchard / seedbed)
No boss 4/7. Cold lane 9/7. Low ceiling 9/7. Flat rate 8/7. Pickpocket 8/8. Short line 8/8. Single count 7/7. Rising tentacle 9/6. Bolted rack 8/9. Shuffle 8/7. Sweep bar 4/7. Early close 4/7. Pin quota 4/7. Gutter fine 4/7. One side 4/7. Steep toll 4/8.
- They split by plan: Cold lane and Flat rate leave the seedbed's balls identical while costing the orchard 4-5 frames; Steep toll touches only the seedbed. Good.
- Six of fifteen do nothing to the fastest plan. Before level 4 bosses cost frames, not games: ~2 losses in ~160 level-3 games.
- **Level 4 (480) is a cliff**: against the orchard Cold lane won 0/5, Low ceiling 0/4; Short line held the seedbed to 2/4. Pickpocket and Cold lane start costing games at level 2 (3/4 each vs orchard).
- **Deadline bosses come too late**: Sweep bar fires after frame 6 (`sweepAt:6`, L1434), Early close ends after frame 8. The orchard harvests on ball 4, so neither changed a ball in 10 games. In play Sweep bar never fell (453). Late harvest (from frame 8) never fired either (369). Yet Sweep bar is labelled `kills:'ripen'`.

## Level 1 for a new player
- `BOSSL1` (L1452) draws from seven "milder" bosses; three do literally nothing to a plain rack (Flat rate, Cold lane, Low ceiling: identical ball lists to no boss). Rising tentacle and Pin quota add 0.4 balls.
- In play both his level-1 bosses were invisible: Pin quota never fired (every hit took 3+ pins), Flat rate never acted (304).
- Low ceiling is in the mild list but is the hardest boss at level 4. One side is mild too and was his run's final boss (207).
- Misses are free for a new player: Tutorial game 2, two gutters in five balls, won with 5 frames left (Warm start made each miss ×3). The early lesson is "gutters are fine".

## Are the rules clear?
- Boss cards good: the rule plus "Hard on …" in the top bar, shop and intro (055-058, 105).
- **Six intro pictures draw old rules**: Flat rate a struck ×2 (L4789); Low ceiling ×6 pressed to ×3 (L4813); Pickpocket best pin dropping to 1 (L4807); Gutter fine stamps −20 (L4804); Early close crosses out 3 of 10 balls = 7 (L4810); Sweep bar counts 5 balls (L4773-4775; seen at 423 above "After frame 6").
- Pin quota is the only scoring/growth boss that notes the ball ("Under 3 pins", L1833); Flat rate, Cold lane, Low ceiling, Pickpocket change numbers silently.
- Bought a Lantern right before Flat rate, which cancels exactly its +1: nothing in the shop links them.

## Spikes and flats
Spike at level 2 for a thin rack; flat from level 3 to 4 for the orchard; a boss-draw cliff at level 4. In play every boss game was as easy as or easier than the big game before it (5 then 3, 4 then 2, 4 then 5 frames left).

## Clarity outside the focus
- Aiming at an outer pin sends the ball to the gutter: four of his five accidental zero-pin balls (032, 070, 126, 180), while a ring deliberately off the lane knocked 5 (271). Red-row pins sit at the edges, so "knock it down before it crosses" asks for the riskiest shot. The game-1 gutter was thrown at −23 ms, inside the green: the line, not the timing.
- Warm start says "Growth +1 (2 → 3)" before "Growth" is taught (054). "Quick growt" clipped (094). A tip swallowed READY and THROW (063). The win card says "You hit the target early" after frame 9 of 10 (199).

## Bugs
1. The flying score box sits on the win card's title (044, 141, 199): win with a big last ball, look in the card's first second.
2. `newrun all` after the Tutorial run restarts the tutorial tips (151-153).
3. Six boss intro pictures contradict the rules (above).
4. "Quick growt" clipped at 390.

## Top five
1. Move the deadline bosses and conditions to frames fast plans reach: Sweep bar after frame 4 or 5, Late harvest from 6; re-test Early close at 7 against the seedbed.
2. Rebuild the level-1 boss pool so every boss does something to a plain rack: drop Flat rate, Cold lane, Low ceiling from `BOSSL1` (keep Low ceiling for level 3+).
3. Give silent bosses a note on the ball like Pin quota ("Flat rate: 8 → 4", "Pickpocket 32 → 16", "Ceiling 16").
4. Redraw the six stale intro pictures.
5. Spread boss pressure: try a boss target of about ×1.65 at levels 2-3, then re-run the boss matrix on all seven plans at 12 seeds.
