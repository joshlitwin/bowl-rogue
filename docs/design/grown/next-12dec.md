# Work queue from the 11 December playtest (Josh's picks, 12 December, 10:11)

Decisions are in `docs/decisions/` (dated 12 Dec). Reports: `docs/playtests/2026-12-11-grown/reports/`. Summary page Josh read: Claude artifact "Temperance Lanes: playtest round, 11 December".

Order (merge and push each as it's ready; every "try" gets a URL switch back to today's behaviour and a line in the labs page's Grown pins row):

1. **Bugs and wrong texts** (no decision needed): Gutter fine waived by a *standing* Edge/Gutter pin (index.html ~L1808/L1836, should be fell); Re-spot skips the return cap (~L1777: clamp to `TUNE.retPass` 16); Fuse outside the two-growths cap (~L1755); Brake not counted with Channel's two held misses (~L3084); shop header "Won +$" leaves out `run.tips` (~L3911/L5157); "can grow to 64" on never-advancing pins (famCap ~L1653); Head start card's stale "first frame back" line (~L2687); six boss intro pictures with Mult-era rules (~L4773-4813); silent bosses get a note on the ball like Pin quota (~L1833); Deep net's "Replaces Catch net"; flying score box over the win card title; red-line tip shows one pin's cost when several cross (~L7194); negative total shown with an empty bar; a missed tutorial step comes back every ball; `newrun` after the Tutorial restarts tips; "Quick growt" clipped at 390; win card rows skip Tip jar in `?win=ticket|open` (~L3635); claw L2 slot offers dead picks (Kickback; Doubles with no points pin). Line numbers are from 11 Dec night and will have moved.
2. **Aim line**: draw the ball's real path and width through the pins (`?aim=old` keeps today's). Display only.
3. **Tutorial fixes**, then re-run the five new players (`.claude/agents/playtester-*`).
4. **Ball breakdown + points in frame boxes** (`?tally=old`).
5. **Misses advance the board two rows** (`?miss=grow` keeps today's). Bot-test with and without Warm start; Josh is open to dropping Warm start.
6. **Special pins return to their own spot if free, else the back row** (`?return=random`).
7. **Difficulty**: boss target ×1.65 at levels 2–3; level-1 boss pool where every boss bites (drop Flat rate, Cold lane, Low ceiling from `BOSSL1`); Sweep bar after frame 4–5, Late harvest from 6. Re-run Sol's boss matrix (bot with `run.bosses` set) on all plans at 12 seeds, with items 5 and 6 in.
8. **Economy**: level 1's cabinet offers two gear, buy one. Bot-test the frames-left cap rising by level ($4/$5/$6/$7) with expert-mara.
9. **Style round two** (`.claude/agents/style-artist`): three variations each of Vector arcade, Art deco, Cel-shaded comic, plus the shop and a second level's alley in each; add to `labs/style-lookbook/` as a second round.
10. Then the full playtest round again (all nine agents), and a new summary page with tappable picks.

## Status, 12 December, 13:10
Items 1-9 built and merged (see `docs/HANDOFF.md`, 12 December). Tutorial re-test: `docs/playtests/2026-12-12-tutorial/`. Bots: `bots-12dec.md` (boss matrix, misses) and Mara's cap report in the re-test reports. Item 10 (the full nine-agent round) not run. Summary with picks: Claude artifact "Temperance Lanes: round of 12 December".
