# Handoff: picking up Temperance Lanes

Written 29 November 2026 and last updated about 18:35 Toronto time, for a new session that has none of the earlier conversation. Read `CLAUDE.md` (Josh's rules) and `docs/STATE.md` (what the game is, the studies, the picks) first; this file is only what those do not say: how the work is being run, what is in flight, and what comes next.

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

## In flight
Nothing. Everything built so far is merged to `main`. The branch `wip/in-flight-2026-11-29` on GitHub is a stale snapshot from 17:10 that could not be deleted from this session; ignore it (Josh can delete it). The last two pieces to land on 29 November:
1. **Ball changes and ball art, in the game.** A ball only changes how it hits: the house ball, Big, Small, Plastic, Reactive and Drop. Rush, Brake, Deep net (was the Toll ball), Back row pass (was the Sweep ball) and Seed are gear. Brake is a once-a-game button beside Next. Replacing a hooked ball asks first and pays back half its price. Both shelf slots draw evenly from the open balls. Old saves and per-piece counts convert. Every ball is a shaded sphere whose pattern turns as it rolls. `node tools/ballsgame-test.js` (97 checks), `tools/ballsgame-shots.js`, `tools/ballsgame-bot.js`. `tools/balls-bot.js` from the audit only runs on the page as it was before the move.
2. **Sound Lab, per-sound picker (`labs/sound/index.html`).** 23 events, 73 candidates, three music loops, a Copy log ending in a `SND.use({...})` line. Nobody has heard any of it; only Josh can judge. Loudness is not matched between candidates, so the louder one tends to win a comparison.

## Decided by Josh at 18:29 on 29 November, not yet built
- **Backdrops are settled: twelve looks.** Level 1 The Rec Room, Sunset Windows, League Night. Level 2 After Close, Neon Rain, The Machine Room. Level 3 The Computer, The Deep Tank, The Pin Field. Level 4 Arrival, The Eclipse, The View From Orbit. Dropped: The Lake Mural, The Fairground, The Streetcar Stop, First Snow, The Arcade, The Late Feature, The Storm Line.
- **Score toast lower on the lane: yes.** Make what `?toast=low` does the default (the card sits on the open lane below the red line so it no longer covers the back two rows while power effects play). Check it against the bend handle, which it sits over while it shows.

## Four ball decisions Josh handed to the next session
He said: "four decisions tell the next chat to pick it up". Put these to him again, briefly, with a recommendation each, and build what he picks:
1. **Seed is far too strong in the bots** at $14 with no limit: +248 points a game on a strike kit, +462 with the Reactive ball. A limit of two strikes a game brings it to about +57, level with Back row pass, at the cost of a counter to show and a longer rule. The last session recommended the limit.
2. **Rush with Deep net** removes Rush's only cost (+200 on a harvest kit). Leave it, cap Deep net at a number of pins, or price it up.
3. **Names:** Deep net (was the Toll ball) and Back row pass (was the Sweep ball) were the builder's. Keep or rename.
4. **Refund:** a replaced ball pays back half its price. Keep, or pay nothing.
Numbers are from `tools/ballsgame-bot.js`: 40 games a row, fixed kits, no boss, no conditions.

## Waiting on Josh
- **Sound picks:** the pasted log from `labs/sound/`.
- **Build attempts:** a run on each kit (`?kit=hold`, `?kit=lone`, `?kit=strike`) with the Results log pasted back, to judge lab pieces on runs where they were the plan. He objected to dropping pieces because he had not bought them. Runs before 29 November's fixes say nothing about Shield or Huddle.
- Small ones he has not answered: whether the shop's prompt headings should be Jost like the tips (they are Fugaz; he said the fonts look good); whether one leftover pixel-font line on the cover is fine.

## Next on the game file, in order
0. **The score toast lower by default** (small; above).
1. **Backdrops into the game**, now that all twelve are picked: twelve wide scenes, each level of a run draws one of its three, chosen at run start and stored in the run (`saveRun`/`loadRun`, `advancing-save-test`); each has three game-to-game states. The drawing code is in `labs/backdrops/index.html`; it plugs into `THEME.wall`, `hallBg`/`hallPaint`, `hallLive`, `dispL`/`dispR`. Not yet built for the new scenes: the top-down camera's strip, the lights-down transition between levels, a check under the game's floor steps.
2. **The claw:** explain it on the cabinet (free, pick one, Shake once) and show the prize drop into a tray before it goes to the rack. Josh asked for both on 28 November.
3. **Sound into the game** from his picks: the `SND` object and the call sites listed in `docs/design/sound/README.md`.
4. **Balance, after more runs:** both of his long runs open every game with a deliberate gutter and then strike on ball 2; Home rack with Fresh wood let him repeat one line for four strikes; Shield and Huddle only started working on 29 November, so earlier evidence about them is void; whether 290 at game 9 and 480 at game 12 are winnable for a good plan; whether the shop should keep leaning toward lab pieces (Tap sat in every shop).

## Known loose ends
- `tools/tips-shots.js` has a screen that waited on the old first-time power pop; not updated.
- `tools/pieces-lab-shots.js` `claw-placed` and one `progress-shots` scenario fail intermittently on random setup, not on the game.
- Screenshots and PNGs are gitignored, so READMEs that link stills have dead links.
- `labs/dusk/` is a retired copy of the game with its own storage keys; leave it.

## Prompt to paste into a new session
> You're picking up Temperance Lanes, my bowling roguelike (repo joshlitwin/bowl-rogue, live at https://joshlitwin.github.io/bowl-rogue/). Read CLAUDE.md, then docs/HANDOFF.md, then docs/STATE.md. Tell me where things stand and what you will do next before changing anything. Merge to main as each piece is ready and tell me what went in.
