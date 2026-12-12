# Theo (exploit and bug hunter): 11 December
Three runs, 405 shots: tutorial run (won games 1-2, died at Pin quota, 157); `newrun all` (died game 1, 215); `newrun all` (beat Gutter fine, died game 4, 405). Two runs ended on red-line crossings. Bot copies of the page forcing conditions, extra bot plans, and probes calling the page's own `advance()` and `scoreAdv()` (all in /tmp, not kept). Line numbers are labs/grown-pins/index.html as of 11 December, night.

## Growth loops and caps
- **Warm start is the real loop** (seen in play): gutter, gutter, harvest with a Slow+Quick head pin: pins 1→3→9, head 1→4→16, 97 worth standing on frame 3 (080); game 2 won 108/75 in 4 balls (095-096). Bot, plain rack, 8 seeds, median balls per won game: game 2: none 6, Warm start 5, Warm start GUT=0 6; game 5: none 8 (7/8), Warm start 5 (8/8), Warm start GUT=0 6. Aimed gutters alone save nothing without the condition. The same opener lost run 2's game 1 (identical boards, then −8, −32 crossings).
- **Brake + a gutter is a free doubling** (115): every pin ×2, head ×3, nothing advances. Channel's held misses are capped at two (spec.md); Brake isn't counted, so Channel L2 + Brake = three held misses.
- **Re-spot skips the return cap of 8** (code L1777: `if(p.rsp){p.rb=p.v>1;continue;}` before any retW/retMax; L1768). Probe: Re-spot L2 strike on ten 16s brings back ten 16s; L3 strike on ten 32s scores 320 and returns ten 32s, twice a game. The claw offered Re-spot as its L2 prize (352); its exclusion list (Head start, Fuse, Runaway) doesn't cover it. The bot's planner never builds it (1/8 at game 7), but a player who strikes full racks can.
- **Fuse isn't in the two-growth cap**: probe, a Quick pin worth 2 with a Fuse L3 crossing on a hit reached 24 in one frame (6 without). Fuse multiplies after growth (L1755).
- **Gear at level 4**: bot, plain rack, game 10 (340): none 0/8, Headliner 1/8, **Headliner + Night shift 7/8**. Both can be owned by level 4.
- Tip jar and Punch card fine (L3911, L5559).

## The red line decides games
Seen in four games: harvesting through the middle leaves outside pins that grow and reach the red row at opposite gutters (130, 203, 379, 392); one ball can't reach both. Worst: Re-spot+Quick at 64 and Edge at 24 crossed together for −88 (392→395). One game's crossings totalled −152. Code: corner spot x=283.5 (`colX`, L1697), lane edge 300 (L1417); timing drift up to 70 units puts the ball in the gutter first. Four of five aimed shots at a red-row corner pin missed (137, 210, 238, 338). The total goes negative (−51/90 at 137, −16/100 at 395).

## Cheese
- **Edge cancels the Gutter fine boss** (bug): the fine is skipped whenever a Gutter or Edge pin is *standing* (`gutPaid=left.some(...)`, L1808/L1836; the comment says "fell on"). Probe (target 300): gutter ball −30 plain, +1 with an Edge standing, 0 with a spent Gutter pin standing.
- Pin quota doesn't stop gutters growing the board (only `kills:'snipe'`, L1438; seen 111-118).
- Undo/reload: nothing found. Undo is one step, cleared by Reroll; a thrown ball replays on reload; the claw shake is saved; undoing a bought gear restored the $9 and the cabinet (311).
- Guided run lock works but is silent: other pieces won't lift, no feedback (059). The tutorial spends $6 of $8 on two Slows (061-063).

## Clarity (seen in play)
1. The red-line tip shows one pin's worth ("−4") with three 4s on the red row (023, 174; L7194).
2. The aim line runs past the ring into the gutter; the ring reads as the contact point but isn't.
3. "Tap your Slow pin" swallowed a READY (074).
4. A dead-centre ball on a full rack hits 1-2 pins (282); nothing hints the opening needs an angle.
5. A negative total shows "−51/90" with an empty bar.

## Top five
1. Warm start once per pin, or two frames (game 5 back to about 7 balls).
2. Put red-row corner pins in reach, or cap a single crossing (e.g. 16): the split tax decided 4 of his 6 games, often −64 to −88.
3. Clamp Re-spot's return to 16 (`TUNE.retPass`), or L1 only in the claw.
4. Fix the Gutter fine check (`fell.some(p=>p.gfall)`, not a standing pin).
5. Count Brake as a held miss with Channel (two a game in all); fold Fuse into the two-growth cap.
