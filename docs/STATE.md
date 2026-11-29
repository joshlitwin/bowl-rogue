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
- **The Dusk backdrop.** After playing the Dusk Lab, Josh kept the skyline and sun and nothing else (`docs/design/reskin/`).

## What isn't (with the evidence)
- **Three lab pieces are rarely bought.** (Not a reason to drop them; see Josh's calls below.) Across Josh's runs: Tap offered 12 times, bought once; Pegged pin offered 9, never bought; Drop ball offered 6, never bought. The lab's shop leans toward lab pieces, so they are being seen and refused. The bot model already flagged two as narrow: Pegged pin +26 for a hold build and −41 for harvest; Drop ball +52 for hold and −211 for harvest (`docs/design/pieces-lab/`).
- **Kingpin isn't doing its job.** It was built to pay the standing pins' value on a lone hit late in a game (up to +40). In Josh's latest run it was a ball-1 opener worth +9 in four games.
- **A run without a multiplier dies at level 3.** Latest run: lost at game 9, Pin quota, 233 of 290, no multiplier going in. Targets jump from 140 at game 6 to 200 at game 7. This is one run, so it shows where the wall is, not whether the wall is fair.
- **End screens are hard to read.** On Run over and the win card, labels are 9 px uppercase pixel type in the dim colour, the target ladder is 11 px dim numbers in dim outlines, and the win card's game pips sit at 55% opacity. Measured contrast is fine (5.4:1 to 8.6:1 for dim on the dark colours, lowest in The Computer), so the problem is size and thin pixel strokes, not colour alone.
- **The claw explains nothing.** Before a prize is tapped the only text is "Pick a prize." Nothing shows that it is free, that it never misses, or that Shake works once. The prize ends at the cabinet's door; Josh wants to see it drop into the tray.
- **The Dusk Lab is half new.** Shop and rack pins are the old art, a fallen pin is the standing pin turned on its side, and levels 2 to 4 are the old looks at 2×.
- **No sound.**
- **Not checked:** nothing has automated coverage of real touch input.

## Josh's calls, 28 November (late)
- **Dusk Lab:** not better than the current design. Only the backdrop (skyline, sun) is an improvement; the lane, pins and ball are not. The redraw of the game itself stops here. `labs/dusk/` stays as a lab.
- **Level looks:** worth trying new ones, and more than four, so the path through a run isn't always the same; perhaps a set of 12 drawn per run.
- **Fonts:** rethink the choices, and remove the plain system font (`--body`, system-ui) that carries every rule and description.
- **Win cards and the Run over screen:** need to be clearer and better explained without spelling everything out. Look at how Balatro and other roguelikes do it first.
- **Pieces Lab:** can become the main game, with judgment reserved on what stays. Nothing is dropped because Josh didn't buy it; more play, and runs that set out to build a named plan, decide.
- **Balls:** among the most confusing pieces. Audit whether they make sense at all, then redraw the ones that stay.

## What the code says about the balls and the type
- Ten balls are sold, plus the free house ball. Five change how the ball hits (Big, Small, Plastic, Reactive, Drop). Five change a board rule only "with it" in hand (Rush, Brake, Toll, Sweep, Seed).
- You hold the house ball and one on a hook and swap by tap, so a rule ball's rule is on or off from throw to throw.
- Eight of the thirteen ball sprites are the house ball with a 2-pixel coloured band (`BALLS`, `bicon`, `drawBall`).
- Three fonts: Pixelify Sans (headings), Silkscreen (numbers), and the system font for all rule text. The system font was there so rules read at 11 to 12 px.

## Open decisions
Recommendation first in each.

### 1. Make the Pieces Lab the game
- **Copy it over `labs/advancing-ten-pin/` with the game's save keys, every piece switched on (recommended).** One file to work in. The Lab pieces switches stay so a piece can be turned off for a test.
- Keep both for longer.

### 2. How pieces get judged
- **Build attempts (recommended):** a lab switch that starts a run with a named kit already on the rack, so a plan can be tried without waiting on the shop. First kits: hold and bank (Pegged pin, Drop ball, Dead wood, Anchors); lone hits (Kingpin, Tap, Split pick, Small ball); strike (Live wood, Reactive ball, Crowns). The bots play the same kits for a baseline. A piece is judged on runs where it was the plan.
- Shop-only play: slower, and what gets tried depends on offers.
- Known issue either way: Kingpin pays on ball 1, when a lone hit is easy and worth +9.

### 3. Level looks
- **A pool with an arc (recommended):** keep four levels a run, each drawn from its own set of three backdrops (early evening, night, strange, stranger): 12 looks, 81 paths, and the hall still gets stranger as the run goes on. Backdrop only; the lane, pins and ball stay as they are. Start with three new backdrops in a lab to prove the cost of one.
- Twelve looks drawn freely: more variety, but the escalation (the After Close moment Josh liked on 20 November) is lost.
- Redraw the current four only.

### 4. Fonts
- **A specimen page (recommended):** the shop callout, a pin's rule, the win card and Run over, each set in four or five font pairings at 360×600, for Josh to pick from. The test for any body font: a rule reads at 12 px on a phone.
- Swap the body font for a pixel font without a trial.

### 5. Win cards and Run over
- **Short research, then three playable mockups (recommended):** how Balatro, Slay the Spire and two or three others show what just happened, what it paid and what's next; then three versions of our two screens on real run data. The earlier "bigger type" fix folds into this.
- Type-size fix only.

### 6. Balls
- **Audit, then art (recommended).** For each ball: what decision it gives, whether it has to be a ball, and what the bots and build attempts show. Working guess to test: a ball should change how it hits the pins; rules that apply "with it" read better as gear. Then each ball that stays gets its own material and look, not a band.
- Art round on all ten first.

### 7. Still open from earlier
- **Claw:** explain it on the cabinet (free, pick one, Shake once), and show the prize drop into a tray.
- **Sound:** a standalone Sound Lab, made in code with Web Audio.
- **Balance:** a route to a multiplier by level 2; a boss answer in the shop before it. Waits on the build attempts.

## Plan
1. **First, alone:** make the Pieces Lab the game (decision 1). Everything after it edits one file.
2. **In parallel, none of these touch the game file:**
   - Backdrop study: mockups for the pool, then a small lab.
   - Font specimen page.
   - End-screen research and mockups.
   - Balls audit (a doc, plus bot runs).
   - Sound Lab (`labs/sound/`).
   - Kit switch for build attempts: this one does edit the game file, so it goes straight after step 1, before the rest land.
3. **Josh:** build-attempt runs with logs pasted; picks on backdrops, fonts and end screens as each comes back.
4. **Land the picks in the game one at a time:** fonts, end screens, claw, ball changes and art, backdrops, sound. Each edits the same file.

Not in the plan: anything that changes the throw's feel.

## Rules that stand
`CLAUDE.md` has them. In short: no scrolling at 390×700 or 360×600; minimal text; names that say what a thing is; pins advance; settle feel by building something playable; commit as Josh on a branch; ask before merging to `main`.
