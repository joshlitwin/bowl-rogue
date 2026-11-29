# State of the game

Last updated 28 November 2026 (evening). Everything up to that date, in the order it happened, is in [`docs/history/STATE-to-2026-11-28.md`](history/STATE-to-2026-11-28.md).

## What the game is now
Temperance Lanes is a ten-pin roguelike on a board that never resets. Standing pins advance toward the bowler and grow in value; fallen pins come back at the back; a pin past the red line costs its value. A run is four levels of Open play, League game and Match play (a boss). Your ten pins keep their type and each holds three powers. A shop between games sells pins, powers, balls and gear. Progress carries from run to run (a starter shop that opens up, records, a boss wall).

There are three copies of the game, and they do not share code:

| Page | What it has | Size |
|---|---|---|
| `labs/advancing-ten-pin/` (the cover's Play button) | The game as of 25 November, plus per-piece numbers in the log | 243 KB |
| `labs/pieces-lab/` (what Josh plays) | The game plus ten lab pieces, game conditions, hold-only Next preview, move or sell a power, prize claw after bosses | 285 KB, about 1,270 changed statements from the game |
| `labs/dusk/` | The Pieces Lab plus the new level-1 look at 360×600; numbers above the pins or as badges by URL (`?num=`) | 308 KB, about 725 changed statements from the Pieces Lab |

Every fix now has to be made in up to three files. That is the main structural cost today, and it shapes the order of work below.

## What's working (with the evidence)
- **The advancing board.** Josh, 22 November: "Ok this is cool", then "now we're cooking" with powers. The agent playtest (23 November) named ripen-and-harvest as the hook.
- **The Pieces Lab's systems.** Josh plays the lab, not the main game. Conditions, the Next preview and move/sell came from the roguelike research (`docs/research/roguelike-depth/overview.md`) and pass `tools/pieces-lab-test.js` (all checks passed on 28 November).
- **Some pieces carry runs.** In Josh's runs, Slow, Huddle and Hothouse were in most won games. In his latest run, Crown strikes carried Cold lane.
- **The claw.** Josh likes it (28 November).
- **The Dusk direction.** Six rounds of picks ended on Retro Sun with the warm lane, real-width pins at two-thirds height, body colour for type and a patterned band per power (`docs/design/reskin/`).

## What isn't (with the evidence)
- **Three lab pieces are being passed over.** Across Josh's runs: Tap offered 12 times, bought once; Pegged pin offered 9, never bought; Drop ball offered 6, never bought. The lab's shop leans toward lab pieces, so they are being seen and refused. The bot model already flagged two as narrow: Pegged pin +26 for a hold build and −41 for harvest; Drop ball +52 for hold and −211 for harvest (`docs/design/pieces-lab/`).
- **Kingpin isn't doing its job.** It was built to pay the standing pins' value on a lone hit late in a game (up to +40). In Josh's latest run it was a ball-1 opener worth +9 in four games.
- **A run without a multiplier dies at level 3.** Latest run: lost at game 9, Pin quota, 233 of 290, no multiplier going in. Targets jump from 140 at game 6 to 200 at game 7. This is one run, so it shows where the wall is, not whether the wall is fair.
- **End screens are hard to read.** On Run over and the win card, labels are 9 px uppercase pixel type in the dim colour, the target ladder is 11 px dim numbers in dim outlines, and the win card's game pips sit at 55% opacity. Measured contrast is fine (5.4:1 to 8.6:1 for dim on the dark colours, lowest in The Computer), so the problem is size and thin pixel strokes, not colour alone.
- **The claw explains nothing.** Before a prize is tapped the only text is "Pick a prize." Nothing shows that it is free, that it never misses, or that Shake works once. The prize ends at the cabinet's door; Josh wants to see it drop into the tray.
- **The Dusk Lab is half new.** Shop and rack pins are the old art, a fallen pin is the standing pin turned on its side, and levels 2 to 4 are the old looks at 2×.
- **No sound.**
- **Not checked:** nothing has automated coverage of real touch input.

## Open decisions
Each is Josh's to make. The recommendation is first.

### 1. What graduates from the Pieces Lab into the game
- **Make the Pieces Lab the game (recommended).** Copy the lab over `labs/advancing-ten-pin/` with the game's save keys (`advten-save`, `advten-progress`), so there is one file again. Conditions, the hold-only Next preview, move/sell and the claw all come with it.
- **Port system by system into the game.** Same result, more work, and the two files drift while it happens.
- **Keep the lab separate for longer.** Costs nothing now; every later change is made twice.

Pieces, on the evidence so far:
- **Drop:** Pegged pin, Drop ball.
- **Rework:** Kingpin (no payout on ball 1, or pay a multiple instead of a flat sum, so it is a late lone-hit piece), Tap (bought once in 12 offers; the condition may be too rare or the price too high).
- **No evidence yet:** Live wood, Dead wood, Reactive ball, Wedges, Front line, Split pick. The pieces table at the end of a pasted Results log decides these. They go in switched on, and the table is read again after five more runs.

### 2. Reskin
- **Commit:** *Decide after two or three Dusk Lab runs (recommended)*; the lab was merged minutes before this was written. The tests are the lab's own: do the numbers read in a real throw, does the hall hold up at game speed. Or *commit now*; or *park it*.
- **How it lands:** *As a look inside the one game, level by level (recommended)*, with old art at 2× for levels not yet drawn, so there is no third copy of the game. Or *all four levels before anything ships*.
- **Numbers:** *Above the pins (recommended)*: it is today's behaviour, Josh said the current numbers were OK, and badges were a "maybe". Or *badges on the heads*, with or without 1s. Settle it by playing `?num=above` against `?num=badge`.
- **Level looks for After Close, The Computer, Arrival:** Josh's picks from the round-5 mockups (https://claude.ai/artifact/78mhsgXvazcPs6VFu9ynav) are still owed. Nothing can be built until they are in.
- **Fallen pins:** *A drawn lying-down pin in two angles (recommended)*, or *keep the standing pin on its side*, or *fade fallen pins out quickly*.
- **Shop and rack pins:** *Redraw in the new style in the same session as the commit (recommended)*, because what a pin looks like is how the player reads its powers, and two pin styles in one run works against that. Or *leave the old pins until all four levels are done*.

### 3. Run over and boss-won screens
- **Bigger and brighter (recommended):** no type under 12 px; values in chalk, the dim colour only for captions; pips at full opacity; the target ladder cut to the current level to make the room. Check in all four palettes at 360×600.
- **Fewer things only:** remove the ladder and records from these screens and leave the type as it is.

### 4. The claw
- **Explain on the cabinet (recommended):** the marquee says the prize is free and you pick one; the Shake button shows its one use. No tip card.
- **A first-visit tip card:** uses the tips system already in the game; more text.
- **The drop:** the prize falls down the chute, lands in a tray at the bottom of the cabinet and settles there before it goes to your rack or shelf. No alternative offered; Josh asked for this.

### 5. Sound and music
A separate session starts a standalone Sound Lab (`labs/sound/`, its own file).
- **Made in code with Web Audio (recommended):** no asset files, fits the one-file rule, and a pin's sound can scale with its value (Josh's ask of 22 November).
- **Recorded samples:** richer, but adds files to load.
Wiring sound into the game waits until the lab has graduated, so it is done once.

### 6. Balance
Josh's rule: a good plan carries a run but hits a hard moment; no plan wins every time.
- **Guarantee a route to a multiplier by level 2 (recommended):** the first claw case always holds one multiplier piece, and the shop before each boss offers one piece that answers it (from the research; not built). Targets stay.
- **Ease level 3's targets:** simpler, but it weakens the hard moment for builds that are already working.
- **Leave it and collect more runs.**

The pasted log from the game-9 loss would show whether a multiplier was offered and passed over, or never came up. Those call for different fixes.

## Plan
1. **Next session, one file (`labs/pieces-lab/`), in this order:** end-screen readability; claw explanation and the drop into the tray; drop Pegged pin and Drop ball; rework Kingpin and Tap. Then, with Josh's go-ahead, copy the lab over the game with the game's save keys and point the Pieces Lab link at it.
2. **Can run at the same time as 1, with no shared game files:**
   - Sound Lab in `labs/sound/`. It adds one line to `labs/index.html` and one row to `README.md`; do that last to avoid a conflict.
   - Balance modelling with the bots (`tools/`, `docs/` only): whole runs with and without a multiplier by level 2, and a boss-answer offer.
   - Josh, no code: two or three Dusk Lab runs with each number style; picks for levels 2 to 4; paste the latest Results log.
3. **After 1 is merged:** if the reskin is a yes, move the Dusk drawing into the game as a look, with the shop and rack pins and the fallen pins. Then one level look a session.
4. **After 3 has started:** wire sound into the game; tune balance from the logs and the model.

Not in the plan: anything that changes the throw's feel.

## Rules that stand
`CLAUDE.md` has them. In short: no scrolling at 390×700 or 360×600; minimal text; names that say what a thing is; pins advance; settle feel by building something playable; commit as Josh on a branch; ask before merging to `main`.
