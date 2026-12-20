# How the work runs

- **Merge and push when ready, without asking** (10 Dec, 09:32). Commit as Josh's noreply address (see CLAUDE.md).
- **Test from URLs**, not Claude artifacts (21 Nov). Settle feel questions by building something he can play, not by describing it.
- **Every lab keeps a Results log with Copy**; he pastes logs back. The labs page lists only the current phase's labs (1 Dec).
- **Pickers**: one simple picker, not separate study pages he has to go in and out of (3 Dec).
- **Playtests**: five new players with different backgrounds and a team of expert exploit hunters and min-maxers (23 Nov), defined once in `.claude/agents/` so the same people play every round (12 Dec).
- **Subagent teams** may ideate in parallel while he plays (10 Dec).
- **Rules in files**: his decisions go into `docs/decisions/` with the date, the day he makes them (12 Dec).
- **Code cleanup** (20 Dec, 13:00, his picks on the cleanup audit page): one game, the first-run guide, with his saves carried over; Grown pins, first-run-quiet and first-run-ladder become pages that send you to it. In that game, remove the settled test switches (his picks stay as the only version), the powers and Mult code (the Mult lab keeps its own copy), the retired pieces, code nothing calls, the old coach and the old walkthrough (the bots move to the new first run first), and the lab picker and drop lab. The Results log stays. Settled labs move to `labs/archive/` and keep their URLs; scripts for settled labs move to `tools/archive/`; `npm test` checks the game played now. Notes for future sessions are updated at the end. Nothing a player can see should change.
- **Cleanup, second round** (20 Dec, 15:29, "Yes and yes"): retired pieces off the code and the track; the magnifier's look button goes, Soft pixels always.
