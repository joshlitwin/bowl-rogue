# Round v26 (26 December): summary

Five new players (`start phone`) on a trial build of friends v26, plus an independent code review of offline play and a bug hunt by Theo. Mouse input through the play tool; nothing tested real touch. The clips failed at first only because the trial folder was missing `assets/`.

| Player | Games | Frames left on each win | Would play again |
|---|---|---|---|
| Kai | won 1 to 4 | 3, 4, 6, 3 | yes |
| Walt | won 1 to 4 | 4, 6, 2, 4 | yes |
| Priya | won 1 to 4 | 4, 0, 6, 5 | yes |
| Rio | won 1 to 4 | 2, 4, 5, 6 | yes |
| Dana | lost Game 2; then won 1 to 4 | 3; 4, 3, 2, 5 | yes |

**Fixed after it:** the win card's "up to $4" (it rises by alley); "come back at the back" (only when there's room; with four or more down, some come back further forward); the frame boxes show points, not pins; no gold ring on a button that does nothing at the prize machine; the prize rack redraws when the phone turns; gear you can't afford no longer says to tap it to buy.

**The review found two real faults in the trial build**, both in how the films file loads: one that never answered froze a returning player's run, and one that failed was never asked for again, which could lose the god fight. Both fixed, with tests. Also fixed: the offline store follows its files, keeps only our own pages, and a store that fails no longer blocks the page.

**Theo's bug hunt**, fixed: Undo at the prize machine after a reload hid the rack, so the prize couldn't be placed; the Place, Pair and Replace buttons stood over Your rack, Menu and New run and still worked; their touch reached the pins beside them (Walt's wrong pair); leaving twice in the opening film after a league win lost the win; prizes wore old art after a reload. All but the films faults are in v25.1 too. `tools/claw-reload-test.js` covers them. Sound: every Undo in the shop and the machine (24 cases with reloads), a run moved from v25.1 and back, and the machine's new way of painting, pixel for pixel. Not tested: moving a pin by drag then Undo.

**For Josh:** aiming (Kai, Priya, Dana: the ring on a pin and the ball past it; Walt had no trouble); Quick growth as the answer to everything (Rio, Priya) with a level 3 that adds almost nothing (Kai, Rio, Priya); the view from above cutting off the back row (Walt, Rio); the level up card's tiny picture (Walt, Priya, Dana); "Pair" offered at the prize machine before it's explained (Walt, Priya); a new level's rule (Soft line, Fresh wood) gone before it's read (Walt, Rio, Dana); clipping one pin and waiting for a 64 (Rio, Kai).
