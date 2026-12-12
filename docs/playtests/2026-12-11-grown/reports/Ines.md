# Ines (build theorist): 11 December
Tutorial run through game 3; `newrun all` through game 6 (both bosses beaten). Bot in 8-seed jobs, one at a time, with a copy adding single-piece racks (page and planner unchanged). Labels: [play] seen in play, [code], [bot], [reason]. Line numbers are labs/grown-pins/index.html as of 11 December, night.

## Builds and strategy
**The split: pieces that must stay standing vs pieces happy to fall.** After every ball `refill()` (L1709) puts each fallen pin in a random free column, back row first [code]. So shop placement matters only for ball 1 of each game; after that a must-stand piece is a pin in a random spot the ball keeps hitting. Her Slow L2 on the back corner was knocked on balls 1 and 4 of game 2; Slow+Quick and Rent knocked most balls of game 3 [play]. Rent paid +5 for all of game 3 and +6 for run 2's game 5 [play]. Corner pins fall last, get refilled last, onto the front: Fare+Fading came back on row 2 three times running [play][reason].

The bot simulates every candidate line with the page's physics, so it keeps them standing. Game 4 (100), plain rack 7 balls [bot]: Rent on corner 6 (fell 1.4 a game, paid 4.5 times); Slow L2+Quick 6; Fading 7 (= plain; wears out in ~1.5 games); Head start+Twin 6; Legacy 5. "So the bot can keep Rent standing and I couldn't": must-stand pieces look stronger in bot tables than by hand [reason].

**Pieces that like to fall made her run**: Head start, Twin, Legacy, Veteran, Fare. Game 3 (Flat rate): Head start 4→8→16→32 won with a 56 ball from 23/90 on ball 7 [play]. With Hothouse, Head start+Twin 4→12→32 in two balls: a 52 ball; later 76 and 127 [play]. Bot, her exact rack: game 4 in 4 balls, game 9 (285) in 7, 8/8 [bot].

**How many strategies really differ** (bot, level-3 boss 285, median balls, wins, biggest ball's share): orchard 4, 8/8, 98%; big pin 5, 8/8, 92%; seedbed 7, 8/8, 46%; short rack 8, 8/8, 38%; red-line row 8, 5/8, crossings −55 a game; Kingpin bank 9, 6/8; runners 10, 7/8. Level-4 boss (480): **orchard 5 balls, 100% share, all 8 seeds the same line: three aimed misses then one strike (`g0 · g-2 · g-18 · X497`)**; GUT=0 6 balls (91%); ?miss=first 7 (87%). Big pin 8, short rack 7, seedbed 9, Kingpin bank 9 (6/8). About four plans: one-harvest growth (solved), return-worth (seedbed, her stack), short rack, position plans (slow, still lose, and depend on things staying put, which refill takes away by hand).

**Does the growth tension drive decisions?** Partly. Real: two ripe pins about to cross on opposite sides, three 32s on the red-line row at once; a missed edge pin −16 twice [play]. Fake: with nothing near the line a deliberate gutter is free growth (board ~83 → ~190 standing; ~40 → 78) at zero risk; the orchard bot plays exactly this [play][bot]. The question becomes "how many free misses until it's ripe?", not "what should I knock down now?"

**Does the run push strategy change?** Early (1-3): random counter, mostly commons; won by plain aim in 6-8 balls. Bosses push back on single habits (Pin quota punishes chipping, a 2-pin ball +0; Flat rate slows speed pins; Sweep bar punishes holding past frame 6). Conditions mostly reward holding. Mid-run, the claw decides the build (Rake, then Legacy). Late run (7-12) not reached.

**Strong:** Head start (L2 back worth 6, 7 with Legacy), Twin, Legacy, Hothouse (plain rack 3/8 at game 9 vs 0 [bot]), Fare ($2 a game).
**Dead or confusing:** Fading (no gain in the bot, wore out in 1.5 games); Doubles (repeats only points rules; offered as the claw's L2 prize with none); Kickback (taken as the claw's L2 slot; weakest of the three); Fuse (doubled three 32s onto the red-line row at once; she could take one; score went down 90→75).

## Clarity
- "The number over it" while 1s show no number (001, 007).
- Frame boxes count pins, the ball card shows points, side by side for the same ball: 5 vs 6 (015).
- The tutorial makes you buy Slow before showing what it does; the Buy readout is just "Buy · $3" while pair and level-up readouts show rule text (042 vs 044, 095).
- Nothing shows what return-worth pieces earned; the recap lists only points pins, so Legacy, Twin, Head start can't be judged.
- Fading wearing out only noticed by its growth dropping (263).
- "Quick growt" label clipped at 390 wide (092).
- A lane card didn't close on a tap at the lane edge (053).

## Bugs
1. **Shop header leaves out Fare's pay**: "Won +$9" when the card paid $11 (241, 297). `earn` (L3911) excludes `run.tips`; the header prints `p.earn` (L5157). Repro: own Fare, knock it on the red-line row, win, look at the shop header.
2. **Limit text wrong on never-advancing pins**: Slow L3 + Quick's level-up readout says "can grow to 64" (153), but `famCap` (L1653) sets a never-advancing pin back to 32. Same for Anchor/Bench with Quick, Sleeper L2/L3, Tall.
3. **Head start card stale line**: "Doubles on its first frame back" (L2687), but that guard is only on with `?rb=on` (L1682). In play it doubled every frame.
4. Recap header mid-count "17 / 90" while the ball boxes summed to 97; settled later (142 vs 143). Minor.
5. Possibly: the level-2 gear was the same piece as level 1 (Hothouse, 297); `labPick` (L4646) can repeat.

## Top five
1. Make a miss cost something when the board is far from the line (a miss advances two rows, or grows only the last two rows). Test in the bot against GUT=0 (6) and ?miss=first (7). Expected: orchard and big pin to 6-7 balls; "take or wait" matters again.
2. Bring special pins back to their shop spot when free, else the back row: makes Slow, Rent, Bench, Anchor playable by hand and placement a real choice.
3. Fix the wrong cards: never-advancing limits, Head start line, the Won header, rule text on the plain Buy readout.
4. Rework dead pieces: Fading (don't count front-row falls, or more uses); Doubles (repeat return-worth or growth effects, or keep it out of the claw with no points pin); keep physics-only pins like Kickback out of the claw's L2 slot.
5. Show what every piece earned in the recap, including return worth ("Twin +6 on return"), Fare's dollars, Fuse's doubling and its crossings.
