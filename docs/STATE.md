# State of the game

Picking this up in a new session? [`docs/BOARD.md`](BOARD.md) says what is waiting on Josh, in progress and next. The "Open decisions" and plan further down this page are from late November and early December, kept as history.

Last updated 8 December 2026 (the shop is now the Pro shop counter, below). Before that, 4 December (evening: the pin and power refresh). Before that, 3 December (late evening). Before that, 28 November. Everything up to that date, in the order it happened, is in [`docs/history/STATE-to-2026-11-28.md`](history/STATE-to-2026-11-28.md).

## What the game is now
**26 December: a computer, and saves.** On a computer the game sits in the middle at a phone's shape and plays with keys or a mouse. Settings has a save code that carries progress and the run between phones, and between the game and friends. The magnifier, the shop and the lane do far less work while nothing happens. `docs/HANDOFF.md`, 26 December.

**27 December: seven new pieces.** Picket fence (`picket`), Captain, Leadoff, Early bird (`early`, a key the Early close boss has too), Banner and Last call (`lastcall`) pins, and the Overkill gear. Rules in `docs/design/backlog-pins/`.

**24 December: eight new pins and three new bosses.** Beacon (`red`), Prospect, Lock-in, Snowball (`regular`), String, House minimum, Caddie, Bulldozer (`push`), 54 pins in all; Rival ball, One way, Head to head (`climb`). Pins that earn a bonus wear a gold outline, and several bonuses on a ball play one after another. The league has them from the night of 25 December (`TN_NEWFROM`); a new player's first run doesn't meet them (`heldBack`). Sleeper, Messenger, Pledge, Handicap and Rotten pins are out (25 December); their lab is in `labs/archive/new-pins/`.

**25 December: the mechanic's visits.** After the first, third and fifth boss she says one line about your own run as you leave the win card, before the prize machine and the shop. Not in a new player's first run or the league. `tools/arrivals/visits.js`.

**20 December: the game is `labs/first-run-guide/`** (the cover's Play), with the guide for a new player's first run and Grown pins' saves. Settled labs are in `labs/archive/`. See `docs/history/HANDOFF-to-2026-12-22.md` (20 December, afternoon) for the cleanup. What follows below is older.

**Since 8 December the shop is the Pro shop counter** (from `labs/shop-final/`; Josh: "This will do, let's build it in"; plan and his answers in `docs/design/shop-final/PORT.md`). The shop is a place: the level's own backdrop through a dimmed window, a trophy per boss beaten this run, pins standing on the counter, the gear in a small case, powers as bare rings in a dish, balls on a house rack, the Sell chute at the counter's end; your rack below with your ball and a small gear shelf. Drag a piece onto where it goes: one readout in the top bar says what the drop does first (Place, Replace, `Replace L2` when a level would go, Level up in gold, Top level, Fit, Full, Move, Sell, Swap, Buy, `Replace · $6 +$3` for a ball with its refund); faint landing rings show where it can go; the drop buys at once and one Undo takes it back (no confirms). A tap opens a piece's card; a rack pin's card holds its powers as rings to drag to another pin or the chute. Bosses and the next game's twist stay in the top bar after Won, hidden only while a piece is held. A first-time player's counter has no ball rack, gear case or Reroll. The walkthrough's first shop is one drag step ("Drag a power onto one of your pins."). The save format did not change. Feel harness with the game adapter: 20/20 at 390x700 and 360x600.

Temperance Lanes is a ten-pin roguelike on a board that never resets. Standing pins advance toward the bowler and grow in value; fallen pins come back at the back; a pin past the red line costs its value. A run is four levels of Open play, League game and Match play (a boss). Your ten pins keep their type and each holds three powers. A shop between games sells pins, powers, balls and gear. Progress carries from run to run (a starter shop that opens up, records, a boss wall).

**Since 3 December the Pin families are the main game.** Every main-game run sells the fifteen new pins (offers drawn by tier) and starts on the New run sheet (difficulty, ball, Start). Since 18 December, 16:34 every run is six bosses (18 games); the sheet offers no length (`?len=4`/`8` still plays those for labs and tests). The new pins are open from the first shop; the other pieces still open along the track. Records are kept per run length (four bosses keeps the old ones). The walkthrough and build attempts stay classic. `?pins=new` still opens the old lab and its own saves.

Since 29 November the Pieces Lab is the game (merged to main that day):

| Page | What it is |
|---|---|
| `labs/advancing-ten-pin/` (the cover's Play button) | The game: the advancing run plus the ten lab pieces (all on, each with a switch), game conditions, the hold-only Next preview, move or sell a power, the prize counter. `?kit=hold`, `?kit=lone`, `?kit=strike` start a build attempt |
| `labs/pieces-lab/` | Redirects to the game |
| `labs/advancing-ten-pin-v2/` | The game as it was on 25 November, with its own keys |
| `labs/dusk/` | The Dusk Lab, a separate copy; only its backdrop is being kept |

What changed in the move:
- On first load the game takes over the Pieces Lab's saved run, log, piece switches and per-piece numbers, once. What the game held before is kept under `advten-before-lab-*`. All pieces is left on, as it was in the lab.
- The ten lab pieces sit last on the shop track, so a first-time player still gets the starter shop. With All pieces on they are in every shop.
- The All pieces switch moved into the Lab pieces sheet (Your rack, Lab pieces), above the ten.
- Build attempts: a kit run has its own save (`advten-kit-save`), fills the log's new `kit` column, and leaves records and the shop track alone. Links are on the labs page and the cover.
- Fixed: a comma in the prize counter's shop line shifted every later log column (conditions and Next looks were misfiled on those rows); the claw's loop threw if the run changed under it.
- Checked: `tools/kit-test.js` (new), `pieces-lab-test`, `progress-test`, `save-test`, `tips-test`, the run bot; a run saved by the old game opens in the new one; screens at 360x600 and 390x700. Real touch input has no automated coverage.

## Josh's runs of 28 November (log pasted 29 November)
Four runs, 176 balls.
- **Run 4, a strike run:** lost at game 9 to Rising tentacle, 250 of 290. From game 2 on, every game opened with a deliberate gutter so the board doubled, then a strike on ball 2. Strikes were 64% of the run's points. Game 8 was four strikes on one unchanged line (Home rack with Fresh wood): 285 points in five balls.
- **Run 2, a growing run:** lost at game 9 to Pin quota, 233 of 290. Strikes were 22% of its points. It did have a multiplier (a Crown, strikes x3).
- Both long runs cleared game 8 (target 250) with room and died at game 9 (290) to a boss aimed at their plan. That is the hard moment Josh asked for; whether 290 is winnable for a good plan is still open.
- **The shop lean crowds the shop:** Tap was in all 20 shops, a lab ball in all 20, Pegged pin in 16, Kingpin in 13; Spark was offered in 5. Offer counts for lab pieces mostly measure the lean.
- **Kingpin** paid +9 on ball 1 in three games of run 2 and never again.
- **Next preview:** looked at before 35 of 176 balls.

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

## 4 December, evening: pin and power refresh
- **Reworked pins:** Bumper pin (was Pegged: +1× a pin that bounces off it, up to +2×), Huddle (+1× a neighbour that fell with it, up to +2×), Sleeper (+1× a hit ball it stood, up to +3×; no longer a strike), Mirror (matches its best neighbour's value), Gutter pin (falls on a gutter ball; neighbours score their full value), Fuse (doubles only after a hit).
- **Powers:** Shield (a save scores the pin's value), Untouched (was Tap: standing while 5+ fall, +1×), Rent (half the pin's value, at least +4 a copy), Bomb (blasted pins score twice), Head start 4/8/16, Quick growth to 64, and the new Pull back.
- **New:** Target, Landslide, Fading and Savings pins; Trophy reworked (+1× per 4 strikes); Open roof gear (×10 ceiling).
- **Bot (one copy, against a plain rack):** Untouched +50, Quick +39, Head start +57, Bomb +68, Rent +24 to +37, Pull back +22, Shield −15. Huddle as a pin +176: too strong. Full table: `docs/design/pin-power-refresh/built.md`.
- **Fixed:** a Runaway paying past the target after the check gave another ball (Josh's 262 of 250).
- **Balance (late):** Huddle pays +1× once 3 pins next to it fall with it (was up to +2×, +176 in the bot, now +68); Bomb's blast scores half again (+35); Pull back sends pins back two rows (+28); a Shield save adds +1× and scores three times the pin's value (+34); Rent at least +5 a copy (+28). Head start stays at +56.

## 3 December, late evening
- Bosses: **eighteen** in the pool since 24 December (Rival ball, Bulls; One way, Geese; Head to head, Hares), before that fifteen (eight new: Gutter fine, Pickpocket, Early close, Low ceiling, Steep toll, Single count, Shuffle, One side), each a felt patch team crest. `docs/design/boss-pool/`.
- Pins: every sold type is made of its own material (Josh's pick from `labs/pin-looks-3/`, one build); a bare typed pin has no neck band.
- UI: felt patch crests everywhere a boss shows; the boss band fades; the ball buttons hide while the needle is live.
- Gear: **Home rack is once a game** (4 December, Josh: a perfect throw after a reset repeated strikes: run 18 three in a row, run 13 five). The first strike of a game sets the triangle; later strikes refill as usual. One pip on its gear button.
- Pins (4 December): Burner, Veteran, Kingpin and Encore are uncommon, Trophy common, Crowd $5. A level-3 Echo, Ringer or Gutter pin that pays gives the ball +1×.

## New pin types (1 December)
Fifteen new pins in five families (copy, score twice, rule-benders, run scaling, sacrifice) with rarity tiers, in the Pin families lab (`labs/advancing-ten-pin/?pins=new`). Pitches, the bot model and the tuned values: `docs/design/pin-families/`. The main game is unchanged until Josh picks (rarity looks and the Pennant change are lab-only). For every run since 2 December: the last ball scores on the lane before the card, boss games are lit red with the boss named on the lane, and beating a boss gets its own moment.

## Longer run and which pin is which (2 December, evening)
Both in the Pin families lab only. Six or eight bosses (`?pins=new&len=6|8`): the four-level targets, then about 10% a level to 1,300. Four ways to keep track of pins (`labs/pin-memory/`, `?memo=`), picked on that page. Details: `docs/design/longer-run/`.

## The five studies (29 November), waiting on Josh's picks
Each is a page under `labs/` (linked from the labs page under "Studies to pick from") with notes beside it. None changed the game file.
- **Backdrops** (`labs/backdrops/`, `docs/design/backdrops/`): five new backdrops by level slot beside today's four. A backdrop is about a sixth of the screen and costs 28 to 43 lines. Open: is that enough change; which to keep; three slots still undrawn; whether a look may bring its own lane colours; The Eclipse removes the neighbouring lanes.
- **Fonts** (`labs/fonts/`, `docs/design/fonts/`): six pairings. The study's pick: Jersey 15 for everything with rules at 13 px; second, Jersey 15 with Atkinson Hyperlegible Next for rules. Fonts were never loaded from Google in testing. Pixelify Sans's 5 reads as S at label sizes.
- **End screens** (`labs/end-screens/`, `docs/research/end-screens/`): Counting tally, Big number, Build recap. The study's pick: Build recap, with the tally's stepping cash chip, and Big number kept for a boss beaten. Adopting it means saving per-ball results in the run. Also found: The Computer and Arrival use one colour for a win and a loss.
- **Balls** (`docs/design/balls-audit/`, `labs/ball-art/`): Toll, Sweep and Seed hit exactly like the house ball and have no downside, so "with it" offers no real choice; the study recommends a ball only ever changes how it hits, with Rush, Brake, Toll, Sweep and Seed moved to gear. In bots (fixed kits, no boss, no conditions, 20 to 60 games a row) Seed and Rush are the two strongest balls; Drop held all game is a loss on three of four kits; Small and Plastic show no difference. With lab pieces on, one of the two ball slots always goes to Reactive or Drop, so the other eight balls share one slot. Nine places where a ball's text and its code disagree are listed in the audit. A caution for all bot work: a bot that starts one run per kit plays that whole kit under one random game condition.
- **Sound** (`labs/sound/`, `docs/design/sound/`): rebuilt on 29 November as a per-sound picker at Josh's request: 23 events with three or four candidates each, three music loops, a Copy log with one line per event, all in one `SND` object with `SND.use(picks)`. Measured (no clipping, rising ladders, seamless loops) but not yet heard by anyone.

## Round two and the end screens (29 November, afternoon)
- **End screens are in the game.** Josh's picks: Counting tally for a game won and a boss beaten, with a Game recap button (the ball-by-ball sheet and the pieces whose triggers fired); Build recap for Run over. The Run over target ladder gave way to twelve level pips. `node tools/endgame-test.js`.
- **Backdrops round two** (`labs/backdrops/`): Josh found the new wide scenes far better than today's looks, so all twelve slots are now wide scenes. The study rates The Computer, Arrival and After Close below the rest. Open: his picks; whether the redrawn four replace today's looks.
- **Fonts round two** (`labs/fonts/`): none of round one worked for him. Ten pairings in different directions, with Not this and a reason. The study's top three: Alley sign (Bungee, Barlow), Bricolage Grotesque for everything, Overhead monitor (Bitcount Single, Share Tech).
- **Ball art round two** (`labs/ball-art/`, `docs/design/ball-art/`): he wanted balls that read as spheres at higher density. Every ball is a lit sphere with its pattern on the surface, in three densities; the study recommends double density.
- **Balls audit:** Josh agrees with it. To build: Rush, Brake, Toll, Sweep and Seed move to gear; the nine text and code mismatches; the shelf's lab-ball slot.
- **Powers audit** (`docs/design/powers-audit/`, `node tools/powers-test.js`, 149 tests, 18 failing until fixed): Josh asked that every pin power work and be obvious each time it acts. Bugs: a Shield never survives the ball; Huddle does almost nothing; a Bomb knocks down a Pegged pin; a lab multiplier can lower a ball (the x6 cap). Five text mismatches. Most powers show nothing when they act; the audit proposes one effect each.
- **Josh's picks (29 November, 12:40):** font Mid-century sign (Fugaz One headings, Jost numbers and rules), now in the game, cover and labs list (`node tools/gamefonts-shots.js`); the lane canvas keeps its drawn 3x5 digits, and the cover keeps Silkscreen for one line inside its pixel art. Backdrops: ten of twelve kept (not The Lake Mural or The Fairground); he asked for a third look for levels 1 and 2, and round three offers The Streetcar Stop or League Night, and First Snow or The Arcade. Ball art: game pixels, shaded sphere.
- **Merging:** Josh said to merge each piece as it is ready (29 November, 13:00).
- **Power fixes and effects are in the game (29 November):** Shield survives the ball (a hit is a ball: one shield per ball, three Shields last three balls); a Bomb no longer fells a Pegged pin; Huddle gathers returning pins on any row; a lab multiplier never lowers a ball; a Rent pin never grows; the Fare toast shows what was paid; cards count a pin's type with its same-named power. Every type and power draws its own effect on the lane each time it acts (`node tools/powers-test.js` 149 of 149, `node tools/powersfx-test.js`, `node tools/powersfx-shots.js`). Open: the score toast covers the back two rows while their effects play (`?toast=low` moves it); in bot runs working Shields score lower; Spark on a Spark pin still adds nothing.
- **Ball changes and ball art are in the game (29 November):** six balls that only change how they hit (house, Big, Small, Plastic, Reactive, Drop); Rush, Brake, Deep net (was Toll), Back row pass (was Sweep) and Seed are gear; Brake is a once-a-game button; replacing a hooked ball asks first; the shelf draws evenly; every ball is a shaded sphere that turns as it rolls (`node tools/ballsgame-test.js`). Wherever this file or the audit says eleven balls, that was before this change. Open: Seed is far ahead of everything in the bots; Rush with Deep net removes Rush's cost.
- **Josh's run of 29 November (run 6):** reached game 12 and lost to Flat rate, 407 of 480, on three Crowns, five Huddles, Live wood, Rebound and Full front: gutter on ball 1, strike on ball 2 at x4 or x5. Played before the Huddle fix.
- **Backdrops settled (29 November, 18:29):** League Night for level 1 and The Machine Room for level 2 complete the twelve; the full list is in `docs/history/HANDOFF-to-2026-12-22.md`. Josh also wants the score toast lower on the lane.
- **Not yet picked by Josh:** the sounds (`labs/sound/`).

## Plan
1. **Josh:** play the game with the new end screens; pick on backdrops, fonts and ball art; try the Sound Lab; a run on each build attempt, logs pasted.
2. **Next on the game file, one at a time:** power fixes and effects (from the powers audit); then the ball changes; then fonts, ball art, backdrops, the claw and sound as each is picked.
3. **Open:** whether the shop keeps leaning toward lab pieces; whether 290 at game 9 is winnable for a good plan; whether fixing Shield and Huddle to match their text needs a balance pass.

Not in the plan: anything that changes the throw's feel.

## Rules that stand
`CLAUDE.md` has them. In short: no scrolling at 390×700 or 360×600; minimal text; names that say what a thing is; pins advance; settle feel by building something playable; commit as Josh on a branch; ask before merging to `main`.
