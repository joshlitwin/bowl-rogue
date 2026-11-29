# Handoff: picking up Temperance Lanes

Written 29 November 2026, about 17:10 Toronto time, for a new session that has none of the earlier conversation. Read `CLAUDE.md` (Josh's rules) and `docs/STATE.md` (what the game is, the studies, the picks) first; this file is only what those do not say: how the work is being run, what is in flight, and what comes next.

## How Josh wants the work run
- He plays on an iPhone from the live site, https://joshlitwin.github.io/bowl-rogue/ (GitHub Pages from `main`; a merge is live a minute or two later). The cover's Play button is the game (`labs/advancing-ten-pin/index.html`); the Labs link lists the study pages and build attempts.
- **Merging:** on 29 November he said "merge as ready". Each finished piece goes to `main` once its tests pass and the screens have been looked at, and he is told what went in. Before that the rule was to ask each time; if in doubt, ask.
- Commit as Josh (`CLAUDE.md` has the identity). Commit messages end with a `Co-Authored-By` line for the model.
- He wants short updates, named options (never "Option 2"), links straight to the page to open, and things he can tap and paste back. Study pages have Pick buttons and a log with Copy for that reason.
- He settles taste by looking, not by description. When he rejects a round he often gives no reason; build the next round wider and add a one-tap reason picker ("Not this: too plain, wrong for a bowling alley…").
- Checks before saying something works: the jsdom tests, then headless Chrome screenshots at 360x600 and 390x700 that are actually looked at. Say plainly what was not tested (real touch, iOS Safari, motion, sound).

## How the session has been working
- One orchestrating session with background agents. Only ONE agent at a time edits the game file; study pages under `labs/<name>/` can be built in parallel because they only touch their own folder.
- The game file is one very large HTML file with very long lines. Read it in pieces (`grep -o` with context, small scripts), never whole.
- Branch `studies/nov-29` has been kept identical to `main`; nothing else is pending on any branch except the work-in-progress snapshot below.
- The sandbox cannot reach Google Fonts. For screenshots, install the fonts locally (`npm i @fontsource/fugaz-one @fontsource/jost` in a temp folder) and inject them; `tools/gamefonts-shots.js` shows how. Puppeteer was at `/opt/npm-tools/node_modules/puppeteer`.

## Tests to run after any change to the game
`node tools/<name>.js` for each of: `kit-test`, `pieces-lab-test`, `progress-test`, `advancing-tips-test`, `advancing-save-test`, `peek-test`, `tab-lock-test`, `replay-test`, `endgame-test`, `cover-newrun-test`, `powers-test` (149 checks), `powersfx-test`. Also `npm run -s advancing-run-bot` (slow). Screenshot scripts: `gamefonts-shots`, `endgame-shots`, `powersfx-shots`, `pieces-lab-shots`.

## In flight when this was written
Two agents were mid-task. Their unfinished files were saved to the branch **`wip/in-flight-2026-11-29`** (a snapshot, possibly broken; do not merge it as it is). If that branch is newer than `main` for these files, finish from it; otherwise the work was completed and merged, and `docs/STATE.md` will say so.

1. **Ball changes and ball art, in the game file.** Spec: `docs/design/balls-audit/README.md` (Josh: "ball audit looks good and I agree") and `docs/design/ball-art/README.md`.
   - A ball only changes how it hits. Big, Small, Plastic, Reactive, Drop and the house ball stay balls. Rush, Brake, Toll, Sweep and Seed become gear, each with a new name, exact one-line rule, icon, price and a place on the unlock track (`progress-test` requires every piece in `STARTER` or `TRACK` once). Brake becomes a once-a-game action or folds into Wedges; Toll becomes a dearer Catch net or is cut; Sweep must not share the Sweep bar boss's name; Rush must not double-grow pins that never advance.
   - Fix the nine text and code mismatches the audit lists (Big drawn at true size, Reactive's cost in its text, an owned ball readable again, buying a ball must ask before replacing the hooked one, and so on).
   - Both ball-shelf slots draw fairly from all open balls (one used to go to Reactive or Drop every time). Leave the shop's lean for pins, powers and gear; Josh said to leave it for now.
   - Old saves holding a moved ball must convert to the matching gear; per-piece counts in `advten-progress` carry over to the new ids.
   - Art: Josh picked "Game pixels, shaded sphere" from `labs/ball-art/index.html`: copy that painter into the game for every ball, at every size. The five moved pieces get gear icons.
   - New files expected: `tools/ballsgame-test.js`, `tools/ballsgame-shots.js`, `tools/ballsgame-bot.js`.
2. **Sound Lab, per-sound picker (`labs/sound/index.html`).** Josh: "create a different picker for sound that lets me choose per sound." One game event per screen with at least three clearly different named candidates (one from the real alley, one arcade, one in between), "None of these" with a reason, "No sound here", an overview that plays a whole ball with his picks, three music loop sketches, and a Copy log with one line per event. Fonts on that page move to Fugaz One and Jost. Everything stays in one `SND` object between `//SND-START` and `//SND-END`, with `SND.use(picks)`. Nobody has heard any of these sounds; only Josh can judge them.

## Waiting on Josh
- **Backdrops:** pick one of three for the last level 2 look on `labs/backdrops/` (The Machine Room, The Late Feature, The Storm Line). Kept so far: level 1 The Rec Room, Sunset Windows, League Night; level 2 After Close, Neon Rain; level 3 The Computer, The Deep Tank, The Pin Field; level 4 Arrival, The Eclipse, The View From Orbit. Dropped: The Lake Mural, The Fairground, The Streetcar Stop, First Snow, The Arcade ("not interesting enough": he wants a scene with an idea and a turn across the level's three games).
- **Score toast:** it covers the back two rows for about 1.5 s, hiding power effects there. `?toast=low` moves it down the lane; he has been asked which he prefers.
- **Sound picks,** once the picker is live.
- **Build attempts:** a run on each kit (`?kit=hold`, `?kit=lone`, `?kit=strike`) with the Results log pasted back, to judge lab pieces on runs where they were the plan. He objected to dropping pieces because he had not bought them.
- Small ones he has not answered: whether the shop's prompt headings should be Jost like the tips (they are Fugaz); whether one leftover pixel-font line on the cover is fine; whether the redrawn Rec Room, After Close, The Computer and Arrival fully replace today's looks (assumed yes, since he picked them).

## Next on the game file, in order
1. Finish and merge the ball changes and art (above).
2. **Backdrops into the game** once level 2's third is picked: twelve wide scenes, each level of a run draws one of its three, chosen at run start and stored in the run (`saveRun`/`loadRun`, `advancing-save-test`); each has three game-to-game states. The drawing code is in `labs/backdrops/index.html`; it plugs into `THEME.wall`, `hallBg`/`hallPaint`, `hallLive`, `dispL`/`dispR`. Not yet built for the new scenes: the top-down camera's strip, the lights-down transition between levels, a check under the game's floor steps. The Storm Line has a full-wall white flash every few seconds: think about flash sensitivity before shipping it.
3. **The claw:** explain it on the cabinet (free, pick one, Shake once) and show the prize drop into a tray before it goes to the rack. Josh asked for both on 28 November.
4. **Sound into the game** from his picks: the `SND` object and the call sites listed in `docs/design/sound/README.md`.
5. **Balance, after more runs:** both of his long runs open every game with a deliberate gutter and then strike on ball 2; Home rack with Fresh wood let him repeat one line for four strikes; Shield and Huddle only started working on 29 November, so earlier evidence about them is void; whether 290 at game 9 and 480 at game 12 are winnable for a good plan; whether the shop should keep leaning toward lab pieces (Tap sat in every shop).

## Known loose ends
- `tools/tips-shots.js` has a screen that waited on the old first-time power pop; not updated.
- `tools/pieces-lab-shots.js` `claw-placed` and one `progress-shots` scenario fail intermittently on random setup, not on the game.
- Screenshots and PNGs are gitignored, so READMEs that link stills have dead links.
- `labs/dusk/` is a retired copy of the game with its own storage keys; leave it.

## Prompt to paste into a new session
> You're picking up Temperance Lanes, my bowling roguelike (repo joshlitwin/bowl-rogue, live at https://joshlitwin.github.io/bowl-rogue/). Read CLAUDE.md, then docs/HANDOFF.md, then docs/STATE.md. Check whether branch wip/in-flight-2026-11-29 holds unfinished work that main does not, and tell me where things stand and what you will do next before changing anything. Merge to main as each piece is ready and tell me what went in.
