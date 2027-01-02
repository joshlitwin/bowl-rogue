# bowl-rogue: notes for Claude

The game is called **Temperance Lanes** (chosen 22 November 2026; see `docs/design/branding/`). "bowl-rogue" is only the repo name, kept so the Pages URL doesn't change. Player-facing text uses Temperance Lanes; "Advancing" is no longer a mode name shown to players.

Read `docs/BOARD.md` first: one short page with what is waiting on Josh, what is in progress and what is next. Only the board says what is waiting on him. When he answers something, delete its line there and record the answer in `docs/decisions/` in the same commit.

Then read the file in `docs/decisions/` for the area you are working on: Josh's standing decisions, dated, in his words. They win over anything older in `docs/design/`, and his new decisions go there the same day. `docs/STATE.md` says what the game is. `docs/HANDOFF.md` holds short dated notes on recent work. Everything older is in `docs/history/`; search it when you need it, don't read it whole, and don't treat its "waiting on Josh" lines as current.

## Layout
- **The game is `labs/first-run-guide/index.html`** (since 20 December): the cover's Play opens it, it holds the guide for a new player's first run, and it keeps Grown pins' save keys (`advten-…` stored as `advten-grown-…`). The friends release `play/` is built from it.
- Settled labs are in `labs/archive/<name>/`; each old address `labs/<name>/` is a short page that opens it (Grown pins, first-run-quiet and first-run-ladder open the game). `node tools/archive-lab.js name` archives one. The Mult game (`labs/advancing-ten-pin/`) and the PixelLab host labs (`labs/host-*`) stay where they are.
- `game/index.html` is Five-Pin Run, the first game. Labs are separate single files; they do not share code.
- Each page is one self-contained HTML file: no build step, no bundler. Nothing loads from another site: the main game and the cover read their fonts from `play/fonts/`. The friends build puts the films in `films-<version>.js` and keeps the version before's.
- Inside each page the physics sits between `//SIM-START` and `//SIM-END` in flat lane units. The camera (`CAM.lane`; the view from above went on 30 December, older labs still have `CAM.top`) only projects lane units to the 180x300 canvas.

## Rules Josh has set
- Do not change the throw's feel (handles, READY/THROW, needle, green zone, ball speed) unless he asks.
- No scrolling on any screen. Check at 390x700 and 360x600.
- Minimal text. Show, do not tell. No text explaining misses.
- Never use opaque labels such as "Option 2"; names must be descriptive.
- No cute or chibi art, no effect clutter.
- Every lab keeps a Results log with a Copy button; he pastes logs back for analysis.
- Settle feel questions by building something he can play, not by describing it.
- On the advancing board, pins **advance** (never "step") toward the bowler; use "advance" in every player-facing text, log and doc.

## Testing
- `npm install`, then `npm test`: the game's fingerprint (`tools/game-trace.js`: whole runs under jsdom, repeatable) and the save carry-over check (`tools/save-carry-test.js`).
- `npm run first-run` plays the first run as a fresh phone at 390x700 and 360x600 (`tools/first-run-guide-auto.js`); `npm run release-check` checks `play/`; `npm run shots` takes the same screenshots every time (`tools/game-shots.js`, `--diff A B` compares two sets); `npm run bot` is the balance bot.
- **Players that act like people** (30 December): `tools/human-bots/`, a beginner (assumed), a regular and an expert, learned from the saved logs. Use them for how often people would win or where they get stuck; use the old planner only for the most a build can score. Its README says which to use, and how to refit when new logs come.
- For a change that must not change the game (a cleanup): save `tools/game-trace.js` output first, then `sh tools/game-check.sh DIR` after (see its header).
- Scripts for settled labs are in `tools/archive/` (they still find their files from there).
- The god fight after a league win (25 December) is `tools/god/`: `fight.js` for the rules and her words, the pictures, films and sounds beside it. Edit there, run `python3 tools/god/install.py` (it puts them in the game between markers and rebuilds the lab, so run it once more after the version stamp; `labs/god-fight-2/` from the game), then `node tools/god/flow-test.js` and `node tools/god/fight-page-test.js`. Its hooks in the game's own functions are in the game file (`godF()`, `g.k3`).
- After any change to the game file, run `node tools/version-stamp.js` before the commit: it stamps the page and `version.json` for the New version ready button, and `npm test` fails when they differ.
- The moving cover (21 December) is `assets/cover/alive.js`, inlined into `index.html` and `tools/release/cover.html`: edit it there, run `node tools/cover-sync.js`, then `node tools/cover-alive-test.js`.
- `tools/audit/measure.py` (26 December) times each screen; run it before and after anything that touches a loop. Checks from that day: `node tools/save-code-test.js`, `tools/stay-awake-test.js`, `tools/touch-targets-test.js`, `tools/desktop-test.js`, `tools/home-note-test.js`, `tools/league-retry-test.js`, `tools/claw-reload-test.js` (the prize machine after a reload).
- One line per run (26 December): `runLine` and `runSend` in the game, `runs` in `tools/league/Code.gs`; how it works is in `tools/league/README.md`. A new way for a run to end has to go through `progCommit`, or it leaves no line. `node tools/run-line-test.js` after touching any of it.
- The small picture beside a pin's rule (`swatch`): `node tools/small-picture-test.js`.
- The lane rests at 15 frames a second while you aim and nothing moves (`laneLive`). A new thing that moves on the lane by itself has to be added there or it stutters. Never write a style, class or `hidden` every frame: write it when it changes.
- On a computer the page opens itself in a frame (`TL_FRAME` outside, `TL_OUT` inside; `?frame=off` for the bare page). A link out of the game goes through `(window.TL_OUT||window).location`.
- Rules that changed since the last friends release stay old in the league until `TN_OUTFROM` is set (`tnOldRules`). `node tools/settled-picks-test.js` covers them, Quiet music, Faster scoring and the last ten runs; `node tools/backdrops-test.js` the backdrops, one file a level in `labs/first-run-guide/backdrops/`.
- Offline play (26 December): `sw.js` for the main game, `play/sw.js` for friends. `node tools/offline/site-test.js` after touching either, or a page's address, fonts or icons. `docs/design/offline.md` has the off switch. The lab it came from (`labs/offline/`) is settled.
- Gear you use on the lane (`USEG`, `useTap`, one button for all of it) and Rain check (`shopRain`): `node tools/gear-you-use/test.js`; the pictures are `tools/gear-you-use/icons.py`. A new piece of gear needs a stand-in in `GSTAND`, or a saved run that owns it is lost on opening.
- The wall of famous shots (`WALL`, `wallBall` in `resolve`, `wallGame` in `endGame`): `node tools/wall-test.js`. The league saves nothing to `advten-progress` except through `progKeep`.
- **Dot** (the mechanic, named 28 December) bowls every league night: her nights are worked out ahead by `node tools/league/dot.js` (balance planner with a careless ball now and then) and sit between `/*DOT-NIGHTS*/` markers, 29 December to 7 April. After a change to the league's pins, shops or rules run `node tools/league/dot.js --check`, and do her nights again from tomorrow (`--from`) if it names any. `node tools/league/dot-test.js`.
- Every pin needs its small icon (`tools/pin-icons/icons.py --install`, `node tools/pin-icons/test.js`). Gear in the prize machine: `node tools/gear-claw-test.js`. Balance of gear you use and every boss: `tools/gear-you-use/balance.js`. The numbers dashboard: `tools/numbers/`.
- Tips on cards when two things you own meet (`mixOf`, 29 December): `node tools/rules-lookup/tips-test.js` after changing what a pin, gear or boss does; `tools/rules-lookup/sweep.js` finds new pairs. The red line lookup page is `tools/red-line-rules/`.
- Pins that leave for the game and the pieces that pay for it (`OUTK`, `outItems`, Coach, Main event, Short-handed, 31 December), and the points Light and Heavy pins give (`lvPts`): `node tools/balance-picks/sacrifice-test.js`. A new pin stays out of the league until `TN_COACHFROM` (`NEW31`) is set. Pictures and effects: `tools/sacrifice-art/install.py` (edit `fx.js` there, not in the game).
- Who bought what in the league (`tnBought`): `node tools/league/who-bought-test.js`. A practice run's score: `node tools/league/practice-test.js`.
- Dot's guide lines and her tips after the first run (`FR_W`, `FR.told`, `frBossRead`): `node tools/dot-teaches-test.js` and `npm run first-run`. Run `python3 tools/dot-lessons/build.py` first (the copy that test and `labs/dot-lessons/` play from).
- The shop's "Leave with nothing?" (`skipAsk`, `nextLabel`): `node tools/leave-button-test.js`.
- Settings, the Guide switch, Exit tutorial and the difficulty's name: `node tools/settings-and-exit-test.js`.
- Cherry Beach on a full moon (`moonNight`, `?moon=1` or `0`): `node tools/full-moon-test.js`.
- For layout, screenshot with headless Chrome at both phone sizes and look at the result.
- Nothing here has automated coverage of real touch input; say so when reporting.

## Publishing
- Josh wants to test from URLs, not Claude artifacts. The root `index.html` is the pixel-art cover (one Play button) leading to the game: since 20 December that is `labs/first-run-guide/` (before that Grown pins; the saves stayed under `advten-grown-…`; the card shows Continue when `advten-grown-len6-save` holds a run: the game with no `?len` saves there whatever the run's length; `advten-grown-save` is an old four-boss save). The Mult game (`labs/advancing-ten-pin/`, the Pieces Lab since 29 November; `labs/pieces-lab/` only redirects there) stays at its URL as a lab, and a link to `labs/`, which lists every other mode and lab. Since 19 December the cover also links `play/` as Friends (the frozen friends release, its own `tl-play-` saves), so Josh reaches both from one link. The repo is served as-is by GitHub Pages from `main`.
- When you add a lab, add its link to `labs/index.html` and its row to `README.md`. The labs page lists only the labs for the current phase (Josh, 1 December); older labs stay at their URLs and in `README.md`. When a lab's question is settled, take its link off the labs page. When a new version becomes the one to play, point the root `index.html` card at it.
- Icons, manifest and share card live in `assets/` and are linked from the root `index.html` and the game's head (og:image uses the absolute Pages URL). Keep the save key `advten-save` as it is.
- Progress from run to run (bosses met and beaten, ball styles, lifetime totals, records) lives in its own key, `advten-progress`, never in the run save. Pieces open as bosses are beaten (`openPlan` in the game, 20 December): a new player has the first run's pins (`FR_SIMPLE`) and no gear; each boss beaten for the first time opens the next of six batches, worked out from `PINS` and `GEAR` (a new pin or gear joins a batch by itself). The bots run under jsdom, where the whole shop is open unless `?progress=on`.
- The Mult game (Advancing Ten-Pin) saves the run in `localStorage` (`advten-save`) at each ball, on the win card and in the shop. If you change what `run` or a pin holds, keep `saveRun`/`loadRun` in step and run `node tools/archive/advancing-save-test.js`. A build attempt (`?kit=`) saves under `advten-kit-save` and never touches records or the track; `node tools/archive/kit-test.js` covers it.
- Pages was switched on 21 November 2026: `main` at the root, served at https://joshlitwin.github.io/bowl-rogue/. Work on a branch only shows there once it is merged to `main`.

## Commits
- Commit as Josh: `Josh Litwin <312256629+joshlitwin@users.noreply.github.com>`. This is set in the clone's local git config; GitHub rejects his regular address.
- Merge to `main` and push when a piece is ready and its checks pass, without asking (Josh, 10 December). Use a branch for anything beyond a small fix, and tell him what went in.
- The friends release (`play/`) is the exception: build and send a new version only when he says so.

## Agents
- Saved agent definitions live in `.claude/agents/`: the five new-player playtesters (Dana, Rio, Walt, Priya, Kai), the four experts (Mara economy, Theo exploits, Ines builds, Sol bosses and difficulty) and the style artist. Use them for playtest and style rounds so the same people play every round. Subagents can't write report files: they return reports as text, and the main session saves them to `docs/playtests/<round>/reports/`.
