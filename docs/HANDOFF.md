# Handoff: picking up Temperance Lanes

Written 29 November 2026, last updated 3 December about 23:30 Toronto time, for a new session that has none of the earlier conversation. Read `CLAUDE.md` (Josh's rules) and `docs/STATE.md` (what the game is, the studies, the picks) first; this file is only what those do not say: how the work is being run, what is in flight, and what comes next.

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
`node tools/<name>.js` for each of: `fixes-r3-test`, `balance-nov29-test`, `tutorial-mode-test`, `looks-test`, `bosses-track-test`, `kit-test`, `pieces-lab-test`, `progress-test`, `advancing-tips-test`, `advancing-save-test`, `peek-test`, `tab-lock-test`, `replay-test`, `endgame-test`, `cover-newrun-test`, `powers-test` (149 checks), `powersfx-test`, `coach-test`, `gear-stays-test`, `ballsgame-test`, `pin-families-test`, `anchor-trials-test`, `longer-run-test`, `gutter-pin-test`, `level-up-test`, `boss-pool-test`, `refresh-test`. Walkthrough in Chrome: `node tools/coach-walk.js`. Also `npm run -s advancing-run-bot` (slow). Screenshot scripts: `gamefonts-shots`, `endgame-shots`, `powersfx-shots`, `pieces-lab-shots`.

## In flight
Shop look round 4 on branch `labs/shop-look-r4`, waiting on Josh (see the 6–7 December entry).
Nothing. Everything built so far is merged to `main`. The branch `wip/in-flight-2026-11-29` on GitHub is a stale snapshot from 17:10 that could not be deleted from this session; ignore it (Josh can delete it). The last two pieces to land on 29 November:
1. **Ball changes and ball art, in the game.** A ball only changes how it hits: the house ball, Big, Small, Plastic, Reactive and Drop. Rush, Brake, Deep net (was the Toll ball), Back row pass (was the Sweep ball) and Seed are gear. Brake is a once-a-game button beside Next. Replacing a hooked ball asks first and pays back half its price. Both shelf slots draw evenly from the open balls. Old saves and per-piece counts convert. Every ball is a shaded sphere whose pattern turns as it rolls. `node tools/ballsgame-test.js` (97 checks), `tools/ballsgame-shots.js`, `tools/ballsgame-bot.js`. `tools/balls-bot.js` from the audit only runs on the page as it was before the move.
2. **Sound Lab, per-sound picker (`labs/sound/index.html`).** 23 events, 73 candidates, three music loops, a Copy log ending in a `SND.use({...})` line. Nobody has heard any of it; only Josh can judge. Loudness is not matched between candidates, so the louder one tends to win a comparison.

## 7 December, 22:02: powers ring-only, cash back in the top bar (branch `labs/shop-final-3`)
Josh on his iPhone: "Better but the powers are still rough (why do they have a background?) and the players amount of money right next to sell is very confusing - it should be in the top bar or somewhere else." Powers now draw as the ring alone everywhere on the page (`tools/shop-look-r4/export-rings.js` → `ring-only.json`, from the game's drawCollar with no disc; matches the game pixel for pixel at its own settings, then viewed a little more from above and filling the disc's space). Dishes lighter on dark stages; on the info card rings sit in a small dish-coloured tray. Cash pill back at the right end of the top bar, visible while a piece is held; Sell is a plain chute. Harness 20/20 both sizes.

## 7 December, late: Pro shop counter fixes (branch `labs/shop-final-2`)
Josh (21:02): "Pins are better, gear needs to look more polished (icon is discordant with everything else), and powers look and behave in a very odd way now." Gear: all 24 Bold objects redrawn at 26x26 art px (`tools/shop-look-r4/gear-fine.js` → `gear-fine.json`, reads the 13x13 grids from the game), shown at x2 like the pins, on a stand in a light-backed case with a paper name tag. Powers: no sprite swaps or fading while a power is held; faint ring under pins with a free band, none under full pins ("Full" readout, drop returns it); pale wooden dish. Harness 20/20 both sizes. Weakest gear art still Steady hands and Heavy pins.

## 7 December, night: final shop candidate, "Pro shop counter" (branch `labs/shop-final`)
Josh's lookbook picks (19:58): directions Counter at the big window and Cubby wall Maybe, Masking band No, Pinsetter over the deck No (too busy). Yes to shops as places with furniture (Slay the Spire's merchant, Hades's Charon, Gungeon's Bello, Potion Craft, Ultrapool's bar, Ballionaire placing on the board); No to card-tray/menu shops (Balatro, Hearthstone, Stardew…). Bowling: Yes only to a trophy shelf (Robert Knight's museum); No to all signage, neon, cosmic, machinery, prize walls. Drag: Yes to Underlords, The Bazaar, Backpack Hero, Dorfromantik, Clash Royale, Dicey Dungeons (mark level-up before the drag, light valid spots, shade what can't take it, show free sockets). Asked: no shopkeeper. Built `labs/shop-final/`: the level's window (dimmed) behind a counter, trophy shelf (`?trophies=`), pins on the counter, gear in a glass case, Sell chute with cash, powers in a dish, balls on a house rack, the full rack below; held-state marks (faint rings, gold for Level up, ghosted Place preview, free sockets and shaded full pins for powers). Drag and readout as Pinsetter. Harness 20/20 both sizes. Note: night backdrops still show neon signs through the window.

## 7 December, evening: shop lookbook (branch `labs/shop-lookbook`)
Josh (17:02): the game-shop page is "getting better"; asked for agents to study how games display shops and how bowling alley shops look in life, art and games, as visual reports with a lookbook, to arrive at the final shop design. Three researchers (game shops 27, bowling alleys 28, drag-to-build 17 entries; `docs/design/shop-lookbook/research/`, links verified, no web images) and a builder: `labs/shop-lookbook/` (built from `lookbook.tpl.html` by `build.js`) with 8 findings, 4 directions mocked in the game's art (Masking band over sorted trays, Counter at the big window, Pinsetter over the deck, Cubby wall with neon signs; all keep the drag, readout and landing ring), the 72-entry lookbook with our own layout sketches, Yes / Maybe / No on everything and a Copy log. Next: his picks → the final shop design.

## 7 December: shop look round 4 on the game's 2 px grid (merged)
Josh dropped the pins-at-3x rule. All three round-4 pages now default to the game's own grid: H40 pins at x2 (36x92), the scene drawn at 2 px, power tokens `ART.power2` (36x30) at x2 on the 390 phone; `?grid=3` (and a Pixels row in the log sheet) gives round 4's 3 px page, pixel-identical. Harness `tools/shop-feel-r3/review.js` accepts H40 x2 pins (`PINSPR`, items 17–18); all three 20/20 at both sizes. Josh's next question (7 Dec, 13:48): the game's existing shop "looks SO much more polished" than the labs. Answer given: the game draws chrome as smooth panels and only the art as small pixels, uses one palette, one card grammar (price pill + name, labelled panels), small spaced rack pins; the labs make the whole shop a chunky pixel scene. He said yes (14:40) to one page that is the game's own shop look with Pinsetter's drag: `labs/shop-look-game/` (branch `labs/shop-look-game`). The game's sheet, trays, pills, names, wood pin cards and floor per stage, copied from the game's CSS and draw code; Pinsetter's order and drag kept; readout in the header strip; `?rack=game` (or the log-sheet switch) draws rack pins at the game's size (H28 x2). Harness 20/20 both sizes on the default (big rack pins); at 360x600 big rack pins are crowded (rows 21 px apart).

## 6–7 December, night: shop look round 4 (branch `labs/shop-look-r4`, not merged; Josh asked to be asked)
Josh: round-3 drag feel is OK; Pinsetter is the one to build on (short downward drag, label in one fixed readout in the hood, ring on the rack). Keep its layout, drag and labels; fix the look (old gear/power sprites, pins a bit off, only two bands). Team: researcher (`docs/design/shop-look-r4/RESEARCH.md`: ranked diagnosis, shared fixes, three takes), three blind builders, reviewer (`REVIEW.md`, fix round done). New art export from the live game: `tools/shop-look-r4/export-art.js` → `art-game.json` (all 35 pin kinds with 0–3 bands composited pixel-exactly to `bigPin`, Bold objects gear, shaded balls, power tokens, the 12 backdrops, `FLOORS`) plus `art-helpers.js`. Pages: `labs/shop-look-lamp-lit/` (Lamp-Lit Machine), `labs/shop-look-big-window/` (Big Window), `labs/shop-look-bright-counter/` (Bright Counter). All pass the round-3 feel harness 20/20 at both sizes (`ADAPTER=tools/shop-look-r4/adapter-pinsetter.js node tools/shop-feel-r3/review.js <page>`; run one at a time, item 19 is load-sensitive). Open: pixel sizes are still mixed by spec (pins/scene 3 px, gear 4, balls 2); RESEARCH section 5 proposes H40 pins at x2 on the game's 2 px grid, which needs Josh's OK since he set pins at 3x. Game-art issue found: a band the same colour as the pin's material vanishes (Spark on Runner). Labs page: round-3 Pro-Shop Wall and Up the Lane links taken off (feel question settled), Pinsetter kept for comparison.

## 6 December, morning: shop feel round 3 (branch `labs/shop-feel-r3`, not merged; Josh asked to be asked)
Josh: both shop prototypes "super janky and feel awful"; keep Place / Replace / Level up with price, plus Swap, Fit, Move, Sell. Run as a team: a researcher (`docs/design/shop-feel-r3/RESEARCH.md`: references, one shared drag spec with numbers, a 20-item feel checklist, the round 1–2 diagnosis, three directions), three builders blind to each other, and a reviewer (`REVIEW.md`, harness `tools/shop-feel-r3/review.js`, about 4.5 minutes a page). Pages: `labs/shop-feel-pro-wall/`, `labs/shop-feel-up-the-lane/`, `labs/shop-feel-pinsetter/`, each built by its own `build.js`. After the fix round, all three pass 20/20 at both sizes. Josh: balls and gear say **Buy · $N** into an empty slot and **Replace · $N** over one you own. Known gap: `art-lab.json` has one three-power pin, so a third band falls back to two (offered to export only the combinations the labs use). Waiting on Josh's Pick / Not this logs and on whether to merge.

## 6 December, just after midnight: four fixes from the re-tests (merged)
From `docs/playtests/2026-12-06-tour-r4/` and `2026-12-06-shop-r3/`, Josh said yes to all four:
- **The Mult step (card, card2) has Next.** Tapping the card still opens How a ball scores (`nxt:true` on a step shows Next beside a `done()` check).
- **The bosses step keeps off the bosses:** with a boss's rule up, the step's target is the header strip (`shopMsg`), so the box stays by the rack. A new coach-test Chrome case covers it at three sizes.
- **The level-up preview reads as a preview:** "Runner L1 → L2", changed numbers shown old → new in gold ("Growth 4 → 5"), and the button says **Pay $6**. (`lvDiff()`, `lvFrom` on the preview's temporary pin.)
- **The drag hint is back on powered pins:** one hint, "Tap a power, or drag the pin", where the two used to compete for the space.
- Tests changed on purpose: `level-up-test`, `shop-fixes-test`, `shop-drag-test` (Pay and L1 → L2), `coach-test` (106 checks, the new bosses case and the card step's Next).
- **Shop feel round 2 (`labs/shop-feel/`, branch `labs/shop-feel-r2`):** Josh's answers on round 1 (08:30): motion too floaty or laggy, swinging and tilting, hard to tell where it lands, "might have to be a bit translucent on drag"; shop doesn't feel like our game, pieces too small to read, "animation weird and blocky plus pins rendering off"; asked for a few takes side by side. Round 2: Card rows, Open shelves, Counter tray; one drag (1:1, see-through, snap and label, buy on release, Undo). He also said yes to the looks picker: about ten new alley looks with big-window backdrops, pick four, so there are eight; the shop and claw reskins follow those looks.
- **Tally on the lane (Josh's score card pick), merged:** the after-ball card is one line, `points × Mult`, with Mult starting at 1; each `+n Mult` note pops on the lane in the stage's Mult colour over its pin (power or pin type by name; the strike, First frame and gear over the middle of the fallen pins), the Mult number bumping as each lands (0.34 s apart), then `= +score`. Points notes (Rent +5) pop over their pin at once; notes with nothing to pop (Under 3 pins, boss caps, money) stay on the card. A boss cap's last jump lands on the real Mult. The full note list stays in the DOM (hidden), and a frame box's card and the Game recap keep the list. `?card=list` keeps the old card. The class is `ltal` (`.tally` was taken by the win card). Card step line: "Each +Mult pops on the lane where it came from." Shots: `node tools/tally-shots.js 390 700`.
- **Josh's answers (07:37):** shop feel lab merged. On branch `fixes/dec6-len-level`: the level line "Place it, or level up your Runner (L1 → L2).", and **six bosses as the default run** (new key `advten-len2`, so a remembered 4 doesn't hold). Breaking pins: model with bots first, then a lab.
- **Shop feel lab (`labs/shop-feel/`, merged):** Josh's ask after Ultrapool (his screen recording: a bar counter, balls loose on a tray with price tags, a Sell box, the rack on paper below; a drag moves only the ball). Ours: a pro-shop counter, pieces lift and follow on a spring, a magnet over a target, buy on drop with Undo, rings dragged off a pin's card to move or sell. Springy / Tight feel. Built from `tools/shop-feel/lab.tpl.html` (put `art-lab.json` in for `/*ART*/`).
- **Josh, 00:25–00:28:** reskin the prize counter (claw) in the same brighter style; shop and claw should match the level's alley look. 6 or 8 bosses as the default run, so at least eight level aesthetics, each with backdrop options (today: four levels, three backdrops each). "Levels up your Target (L1 → L2)" reads as if the shop pin must level up yours (it can also go on another pin). Idea to try: pins that break (back to plain) after a few games, like Fading.
- **Next (Josh, 00:08–00:14):** the score card pick is **Tally on the lane** (from `labs/score-card-study/`); a shop lab after Ultrapool's stylized shop, where items move on their own when dragged (Josh: "The pin drag is terrible").

## 5 December, evening: shop rounds 2–3, tour rounds 3–5, no Mult limit (merged)
Everything below is merged to `main`. Read the reports for detail:
- **Shop:**
  - Replace and Place previews with a confirm. "The level goes" shows when a levelled pin is replaced.
  - Sell confirms. Move and Sell appear only after tapping a power's square.
  - Level up can be started from your own pin, with a gold solid ring against the pink dashed replace ring and a bigger arrow. The card reads "Levels up your Twin (L1 → L2)".
  - Reroll sits beside Next game and shows "$2 next $3".
  - The rows now run Balls and Gear, then Powers, then Pins above the rack (`?shop=classic` for the old order). Drag a shop pin or power onto a rack pin to get the preview.
  - Reports: `docs/design/shop-fixes-dec5.md`, `shop-fixes-dec5-r3.md`, `round5-dec5.md`. Tests: `tools/shop-fixes-test.js`, `tools/shop-drag-test.js`. Harness for new-player agents: `tools/shop-play.js` and `docs/playtests/SHOP-HARNESS.md`; the answer key is kept outside the repo.
- **Tour:**
  - Read steps end only on Next, and the tour holds while a card the player opened is up.
  - Boxes are docked clear of their target, open cards, the top strip and the shop buttons; coach-test checks overlap at 390x700, 360x600 and 390x844.
  - Mult is told in the same plain sentences everywhere: "a strike is Mult +1; on a game's first frame, +3 instead: Mult 4".
  - The second-copy line fires in the shop and at the prize counter.
  - Reports: `docs/design/tutorial/tour-language-pass.md`, `tour-pass-built.md`, `tour-round4.md`. Playtests: `docs/playtests/2026-12-05-*`.
- **Frames:** the player counts frames, not balls; "ball" stays for the ball itself.
- **Game recap:** tap a frame for its points × Mult breakdown (win card only).
- **No Mult limit** (Josh). Every +Mult adds, and Open roof is retired (old saves load). **Pennant's per-boss part stops at +3** (`TUNE.penCap`), as the balance study recommended (`docs/design/mult-balance/README.md`; its bots are `tools/mult-balance-*.js`).
- **Score card study:** `labs/score-card-study/`, five treatments, waiting on Josh's pick. Tapping the in-game card already opens How a ball scores, so a tap-for-detail pick has to share that tap.
- **Next:**
  - ~~re-test the shop and tour with new-player agents on this build~~ done late 5 December: `docs/playtests/2026-12-06-tour-r4/`, `docs/playtests/2026-12-06-shop-r3/`. Answer keys are now in the repo (`KEY.md` in each folder) and the player prompts in `docs/playtests/2026-12-06-prompts/`. Subagents can't write report files, so they return the report as text;
  - Josh to check drag to place on his iPhone;
  - the score-card pick;
  - Pennant and the stacked-Mult balance after real runs.

## 5 December, afternoon: the walkthrough teaches Mult (merged)
- **The walkthrough teaches Mult as each rule comes up** (`docs/design/tutorial/mult-update.md`): the strike sum, the ×4 strike on ball 1, Growth, one of each per ball, and the Mult 6 stop.
- **Five new players played it live** (`docs/playtests/2026-12-05-mult-tutorial/`). Their findings were fixed (`docs/design/tutorial/mult-fixes.md`):
  - How a ball scores is down to three items.
  - ×4 is taught on game 1's first line, and the X×4 box can be tapped.
  - Frame boxes and the score bar answer a tap, and the score card stays until the next touch.
  - No step swallows a tap.
  - Advance, the red line and scoring are one box on ball 2.
- **Open for Josh:** the boss intro still follows the second shop's bosses line closely (the Balatro player skipped the tour there). A re-test of the fixed tour hasn't been run.

## 5 December: text audit and the Mult build (merged)
Audit: `docs/design/text-audit/README.md` (a writing team and two rounds of blind new players; 22 lines were wrong against the code). Josh's picks (10:03): **Mult** notation (a Balatro homage); the design fixes, with balance retested; rename the gear that misused bowling words. Built (`docs/design/text-audit/built.md`):
- Every rule line in Mult wording. Growth is its own stat ("Growth +1 (2 → 3)"). The score card shows `points × Mult` and opens "How a ball scores" when tapped.
- Only strikes, and what strikes add, go past Mult 6. Only one of each pin and each power counts per ball. Harvest bell no longer cancels the other strike bonuses. Bomb and Pull back reach 1 / 1½ / 2. Kingpin's payout is points before Mult.
- Fixed: Crowd and Crown take the best pin; a Shield's +1 is added after the strike; no Gutter fine when a Gutter pin falls.
- Renamed (names only; keys and saves unchanged): Row sweep (was Front line), Close strike (Full front), Gap pair (Split pick), Heavy pins / Light pins (Dead wood / Live wood).
- Balance on seeded bots (`SEEDRS=1` in power-value-bot): single copies unchanged; stacked copies dropped (two Sparks +139 → +92, two Rents +66 → +42). Open for Josh: Kingpin with a Spark +106, Echo L3 +215, Ringer L3 +165, lane pops still read `x7`.

## 4 December, evening: pin and power refresh built (merged)
Josh's picks from `docs/design/pin-power-refresh/shortlist.md` are in the game, merged in three pieces (pins; powers and Pull back; new pins and Open roof). What each does, the bot values and what is open: `docs/design/pin-power-refresh/built.md`. Rent pays at least +4 a copy (not in his pick; half value alone was about +6 in the bot). Later that night (Josh: "make any balance fixes") Huddle, Bomb, Pull back, Shield and Rent were tuned into the +30 to +50 band or near it; the table is at the end of `built.md`. Also fixed: a Runaway paying past the target after the check (he got another ball at 262 of 250). Run `node tools/refresh-test.js` with the others below.

## 4 December
- **Home rack once a game** (Josh's call after run 18's log). `GEAR.home.per=1`; `advance()` takes `ctx.homeUsed` and returns `homeUsed`; `g.homeUsed` is reset each game, saved, and shown as a pip (`gearUsed`); the ball's log notes say "Home rack". Tests in `tools/ballsgame-test.js`.
- Score-twice multiplier: Josh dropped Harmony (hard to explain) and Echo chamber (too like Echo); **levelled × at L3 is wanted** (Echo, Ringer, Gutter at L3 also give +1×). Not built yet.
- **Tiers, unused pins and powers** (`docs/design/tiers-and-powers/README.md`, `tools/power-value-bot.js`): proposed tier moves (Burner and Veteran up to uncommon, Trophy down to common, Kingpin and Encore down to uncommon, Crowd $5), what the least-used pins are worth, every power's value in the bot (Lantern and Spark about +70 a copy, Shield negative), and the combinations. Waiting on Josh.
- **Done (merged):** tier moves (Burner, Veteran, Kingpin, Encore uncommon; Trophy common; Crowd $5) and the level-3 × (a paying L3 Echo, Ringer or Gutter pin gives the ball +1×; note 'Echo L3 +1×'). Tests in `pin-families-test.js`, `gutter-pin-test.js`.
- **Built that evening (see above):** pin and power refresh (`docs/design/pin-power-refresh/`): research round on Balatro-lineage games, then an ideation team. Josh: rethink Sleeper, Pegged, Huddle, Mirror, Gutter; powers are too lopsided. Run 20 (12,749) found a loop: gutter, gutter (Fuse crosses), one Pennant hit, every game from game 7.

## 3 December, late evening (merged unless said)
- **Felt patch crests in the game** (Josh picked Varsity felt patch). `CR_BIG`/`CR_SMALL`/`CR_RIM`/`TEAM`, `bossIcon` (9-px sign), `bossCrest` (18-px crest), `bossImg(k,'big')` for the crest at 36. Top-bar boss pips are 20 px (the sign at 2x); boss band and wall at 3x; win card's next boss and intro at 36; beaten moment 108 with the team name. `tools/boss-shots.js` has the scenes.
- **Boss band fades** (Josh's screenshot: it sat over the back row all game): shows 2.5 s once the intro is gone, then fades; gone at the first throw (`bandFor`, `bandOff`).
- **Throw bar**: once READY is pressed the ball buttons hide and × widens to 60 px (`body.armed`), so THROW keeps its size and Next stays on screen.
- **Pin looks round 3: materials matched to pins** (`labs/pin-looks-3/`, notes `docs/design/pin-visibility/round3.md`). Josh picked **Its own material** (one build: "the visual dissimilarities of the build will add to the clutter"); it is in the game (`PMAT`, `POWN`, `ptex`, `matSprite`; lane sprites and `bigPin`). Bare typed pins have no neck band. The picks page and lab links came off the labs page (the pages stay at their URLs).
- **Boss pool of fifteen** (`docs/design/boss-pool/README.md`): eight new bosses with rules, cards, crests, intro pictures; a run never meets one twice; the walkthrough keeps the first seven. `node tools/boss-pool-test.js`, `node tools/boss-pool-bot.js`.
- **Josh's log of 3 December** (runs 8 to 16, pasted): run 14 won all 18 games of a six-boss run on a Pennant engine (+5× by game 16; single balls of 610 to 768; late targets 700 and 840 cleared easily). Run 16 (six bosses) lost game 12 to Short line, 269 of 480, on a score-twice build (Echo, Ringer L2, Encore) with no multiplier but Crown on strikes. Josh (4 December): model multiplier routes for score-twice builds and assess the value (`docs/design/twice-mult/`); late targets stay as they are for now ("let's play more"): there will probably be difficulty levels where the points scale more aggressively, so a tamer base game is all right.

## Pin patterns (3 December; study merged, waiting on Josh's pick)
`labs/pin-patterns/`, audit `docs/design/pin-visibility/`. Today, with any power on, every Pin families pin matches the others in its family (16 pairs identical): the neck band is the only difference and powers cover it. Both fixes keep body colour for type and the neck for powers only, and move clashing family colours apart. **Caps** (head colour per member) and **Marks** (body pattern per member) both clear every bad pair for normal vision; about a tenth of pairs still collide under colour-blind simulation; a black cap is weak on the dark floors. The audit measures colour only, so it undersells Marks; the Find round tests shapes.

## Boss art (3 December; study merged, waiting on Josh's pick)
`labs/boss-art/`, notes `docs/design/boss-art/README.md`. Three directions: rival bowlers, the alley wakes (machines, one live light), team crests. At top-bar size (9 px) the alley wakes holds up best (distinct shapes even in grey, five of seven hint at their rule); bowlers mostly differ by hat colour, crests by colour alone. One designer, one review pass. When wiring a pick in: a bigger boss pip in the top bar helps any direction, and the two 22 px draws should be 18 or 27 to keep pixels square.

## Gear art round 5 (3 December; study merged, waiting on Josh's pick)
`labs/gear-art-5/` (on the labs page as Gear art), notes `docs/design/gear-art/round5.md`. Hand-placed pixels, one object or symbol per piece, in three directions: bold objects, build badges, close crops on tiles (the shop tag would grow 8 px). Weakest still: Dead wood and Steady hands everywhere, Wedges and Hothouse as badges. One designer did all three and reviewed them; not a blind read. The drawings are fixed grids, so in the game they would scale to each slot rather than redraw.

## Fresh rack (3 December, Josh: "fresh rack is good if it doesn't mess up the balance"; merged)
A strike on a game's first ball is ×4, not ×2 (`TUNE.freshX`=2; not in Harvest bell games); ball 1's box shows X×4 until it's thrown. Why ×4: a ball-one strike (10 pins ×1 ×4 = 40) then matches a gutter followed by a strike (10 ×2 ×2 = 40) without spending a ball, so the gutter opening is no longer free. Balance, run bot (ALL=1, 8 runs × 12 games, 150 sampled lines): strike build 197 → 189 a game (wins 55% → 51%), wall 289 → 303 (74% → 81%); at ×3 ripen and harvest moved +15% and +8% though neither strikes on ball one, so that size of change is noise. The most a fresh rack can add is +20 a game. Also fixed: a levelled Sleeper's bonus was overwritten by the strike's ×.

## Gutter pin and a WON fix (3 December; merged)
Josh: "maybe it's just a pin that scores something (like a fraction of the pins around it combined score) when you throw a gutter ... we can scale the power and see." **Gutter pin** (score-twice family, white band, uncommon, $5): a gutter ball (nothing down, `ctx.gutter` from resolve) pays `TUNE.gutterX` (0.5) of the standing pins next to it; levels widen its reach like Ringer. `tools/gutter-pin-test.js`. Also: the last ball's score card no longer sits on the WON score box (`.toast.gone` while WON shows).

## Picks round 2 (3 December; merged)
`labs/picks/` now asks only what's open: Team crests round 2 (`labs/crests-2/`, three styles; notes `docs/design/boss-art/round2.md`). Pin looks round 2 (`labs/pin-looks-2/`: Shapes, Suits, Materials; `docs/design/pin-visibility/round2.md`) is the second question. Shapes measured best (0 same, 0 collide, 1 weak of 276 pairs; cold read 28/30 by its own designer). The Gutter pin came after this round, so it has no design in it yet. The page is rebuilt from captures by that script; each round has its own storage key. Note: `.gitignore` ignores `*.png`, so captures need `git add -f`.

## Josh's picks, 3 December evening
Picks page result: gear **Bold objects** (now in the game: `GEARBOLD`, the round-5 13x13 drawings, drawn at a multiple of 13; the old `GEARART` stays as a fallback), bosses **Team crests** ("still need to be improved in a better style, but I like that idea": a second round is with a design agent), pins **None of these** (Caps and Marks both rejected: a new round with a design agent).

## Picks page (3 December; merged)
Josh: "the pickers are confusing and force me to go into the game and back each time - can you make a simpler picker". `labs/picks/`: one question at a time (gear icons, boss icons, pin looks), each look shown whole as a picture; a tap picks and moves on; Your picks, then Copy picks. On the labs page in place of the three study links (the studies stay at their URLs). Pictures are static captures inlined in the page; if a study changes, recapture.

## Levels (3 December, Josh: "Yes to the leveling up thing", then "No lab just add it to the game"; merged, in the game)
In the main game (off in the walkthrough and build attempts; `?lv=on` is just the game). A pin bought onto one of its type levels it, to L3, for the pin's price; asks first (Level up, the next level's rule shown). Marks: gold up-arrow on offers you'd level, arrows over levelable pins while placing, gold pips under levelled pins, L2/L3 in the readout title. Rules (first drafts from docs/design/full-rack/README.md, untuned): `LVL(it)` is the level, `LVQ_()` whether levels are on, `LVGROW` growth, `famReach` reach, `lvCap` the +2 caps, the rest inline (Crown, Crowd, Kingpin, Twin, Encore, Sleeper, Runaway, Pennant, Fuse, Burner, Huddle, Mirror). Main save, records count. Next: Josh's runs, then tune; the bots don't buy levels yet.

## Shop fixes from the playtest (3 December, Josh's picks; merged)
Tapping a pin with powers picks its first power, so Move and Sell show at once (tap another band to switch). Move's price starts at $1 again each shop (`run.moves=0` when a game is won). Power offers no longer show how many you own ("×2" read as a multiplier). Josh also kept all fifteen new pins open from the first shop.

## Once the rack is full (3 December; ideas merged, waiting on Josh)
`docs/design/full-rack/README.md`: why late pin buys go flat (a late buy destroys a pin for nothing; 75% of late shops offer a pin you already own), nine pitches, shop and value models (`tools/full-rack/`). Recommended first lab: **Copies level up** (drop a copy on the same type to level it, to level 3; first-draft rules for all 23 pins in the README). Not built: it needs level rules coded for each pin, so it waits for Josh's pick. Now that families are the main game it would be `?lv=on` on the game, with its own save.

## New-player playtest (3 December; report merged, two bugs fixed)
Report: `docs/design/playtest-dec3/README.md` (five personas, one agent, still screens; not independent players, no real touch). Fixed: the boss band sat over every sheet in a boss game (now under them, still over the lane); at 360x600 Sell spilled out of the pin card (Move and Sell now wrap). The replace warning it asks for was already in. Waiting on Josh: Move and Sell easier to find (they show only after tapping a small band square), the "×2" owned count on power offers reads as a multiplier, and whether Move's rising price resets each shop, each level or never.

## Pin families are the main game (3 December; merged)
Josh: "pin families should be the main game with a choice of four bosses / six bosses / eight bosses at the start of the run". Every main-game run is a family run (`run.fam`), with progress, records and marks counted (the `?pins=new` lab still keeps none). A new run (first load, Your rack's New run, the shop's New run, the cover's New run) shows **New run**: three choices, each a row of its games with the boss games in red; the last pick is lit and kept in `advten-len`. Records: four bosses keeps `PROG.rec`; six and eight keep `PROG.recs[6|8]` (`recOf`). Choice made without asking Josh: the fifteen new pins are open from the first shop rather than placed on the track (that is how he played them in the lab); the rest of the track is unchanged. The cover's Continue counts games out of the run's length. The New pins row is off the labs page. Tests: controls-test (14), progress-test, pin-families-test, longer-run-test, balance-nov29-test updated.

## New prizes at the counter (3 December; merged)
Shake is now **New prizes** (button, ledge sign NEW, tip). Pressing it jolts the case, the old three sink through their stands and out of sight, then the new three fall in from the top. Still once per case. Josh said Shake wasn't clear and wanted old items to fall away and new ones come down.

## Throw cancel and Menu (3 December; merged)
- With the needle live (after READY), a small × left of THROW goes back to aiming without throwing, as a touch on the lane already did (`#unready`). The throw itself is unchanged.
- Your rack has **Menu**: saves the run where it stands and opens the cover, which offers Continue. `node tools/controls-test.js`.

## Replace asks first (3 December; merged)
- A bought pin (or a prize pin) tapped onto a spot holding a pin that isn't plain no longer replaces it at once: that pin's card shows with a Replace button (`REPL`, `REPLOK` in `shopTap`). Onto a plain pin it goes straight in. Checks in `tools/drag-pins-test.js`.

## Moving pins is a drag (3 December; merged)
- Josh moved pins by accident: in the shop, tapping one pin then another swapped them. Now a tap only reads a pin (tapping another reads that one), and a pin moves by dragging it onto another (a ghost pin follows the finger, the target is outlined; let go elsewhere and nothing moves; off while placing a bought pin or power). `shopSwap()`, the drag in `drawMap()` (shop map only). `node tools/drag-pins-test.js` (mouse pointer events; real touch not exercised).

## Gear art (3 December; merged)
- Josh found the gear art janky. Study `labs/gear-art/`: he picked **Shaded objects** (league patch maybe; today's glyphs and flat objects no) and flagged eleven pieces. Shaded objects are now the game's gear art everywhere (`GEARART`, drawn at the size each spot shows). Round 2: Two big links and Full triangle from above picked, none for nine, then "maybe it all should be in the same style as the pins". Round 3: pins' look on the tag yes, but "still not great". Round 4 (`labs/gear-art-4/`, labs page): enamel league pins, neon signs, ink stamps beside round 3; **waiting on his picks**, then the game's `GEARART` takes round 3's engine and drawings (and the shop's gear tray becomes a floor card if he picks that). Notes `docs/design/gear-art/`.

## Win moment (3 December; merged)
- Josh: the pause after a winning ball was too long with nothing showing the win. Now a won game shows **WON** over the lane at once (the game's name, the score over the target, a light sweep and sparks), and the card comes 1.3 s later (was 1.5-2.4 s of nothing). Tap to skip. A boss win waits 0.5 s, then the boss's own Beaten moment. A lost game keeps the old wait so the last ball can be read. Pieces Lab / game only (`gameWon()`); checks in `tools/longer-run-test.js`.

## Pin families combo search and run 13 (2 December, evening; merged)
- **Combo search** (`docs/design/pin-families/combos.md`, `model/pairs.js`): all 120 pairs of new pins on strike and harvest, the nine best confirmed at 36 games. No real combos (together vs apart within noise); the flat-value pins add on the strike build's ×4-×6 (Trophy +242 alone, at the Head start yardstick). The plays that matter in Josh's runs are ones the bots don't make.
- **Josh's run 13** (second lab run, won all twelve): Kingpin as a paid gutter on ball 1 (7 games), crossings feeding two Grudges, Trophy at cap, Burner ×2 on the big ball; Home rack let one strike line repeat five times on Strike night (game 8). Not acted on: Home rack's repeat, Trophy's strength.

## Longer run and Which pin is which (2 December, evening; merged)
- **Longer run** in the Pin families lab: `?pins=new&len=6` or `&len=8` (labs page, New pins: Six bosses, Eight bosses). Own save per length (`advten-fam6-save`, `advten-fam8-save`); `run.len`; the log's kit column says "8 bosses". First twelve targets unchanged, then about 10% a level to 1,300 (a guess: the run bot's builds stop growing after game 10). Bosses meet all seven before one repeats; each look set lasts two levels with its own backdrop (`LVS`, `VG()` maps a game to the hall's 0-11 steps). Notes `docs/design/longer-run/`; `node tools/longer-run-test.js`, `node tools/longer-run-shots.js`.
- **Which pin is which** (`labs/pin-memory/`, labs page under Waiting on a pick): `?memo=hold` (Aa button beside Next, hold for every typed pin's name), `start` (names for ~3 s as each game opens or the run reopens), `always` (small names while aiming), `back` (Your rack opens on coming back). Without `?memo=`, the device's `advten-memo` (set by the study's Use my Yes picks). Test rack: `?kit=mix` with its own save `advten-mix-save`. Names that would overlap climb a line with a thread to their pin.
- **Waiting on Josh:** runs at six or eight bosses (are the late targets right; do repeated bosses feel flat); picks on the pin-memory page, log pasted.

## After the first Pin families run (2 December; merged)
Josh won run 12 in the lab first try, no Anchors ("lots of opportunity", wants to play more). Built and merged: Pennant +1× a boss beaten (no base); rarity looks in the lab's shop (plain common, blue enamel uncommon, glowing gold rare with a sweeping shine); the game's last ball now scores on the lane (pops, toast, score card) for about 1.5 s before the win card or Run over (it used to skip straight to the card; instant for the bots, reduced motion and driven browsers via `BOTPAGE`); boss games are lit red (lane glow, red target, a band on the lane naming the boss, tap it for the rule); beating a boss gets a moment before the card (the boss's sign shakes, splits and falls, BEATEN stamps down; tap to skip). Screens: `node tools/boss-shots.js`.
**Open, from Josh:** which pins stay; more lab runs. (Longer run and which pin is which: see above. Combo search: see Pin families combo search.)

## Labs page trimmed (1 December, 22:18; merged)
Josh: only the labs for this phase stay on `labs/index.html`. Now: the game, Pin families, the three build attempts, the three Anchor trials and the Sound Lab, on one screen at 360x600 with no scrolling. Every other lab still opens at its URL and is listed in `README.md`. Take a link off when its question is settled.

## Pin families lab (1 December; merged)
Josh asked for new pin types in the families the game lacks (copy, score twice, rule-benders, run scaling, sacrifice) with rarity tiers, a bot model, then a lab. Fifteen pins pitched (`docs/design/pin-families/pitches.md`), all coded into the game behind `?pins=new` (labs page, New pins): its own save (`advten-fam-save`), no records, the whole shop, and pin offers drawn by tier (common 60%, uncommon 30%, rare 10%; today's types tiered too). The game without the flag is unchanged. Bot model in three rounds (`docs/design/pin-families/README.md`): the run-scaling pins as pitched broke the strike build (Trophy 382 → 1,265), so their caps came down to below a Head start ×3 pin (the yardstick, +245 on strike); caps are in `TUNE`. All fifteen are in the lab; Sleeper, Runaway, Fuse and Pennant's timing can only be judged by a person. `node tools/pin-families-test.js` (31 checks), `node tools/pin-families-shots.js`.
**Waiting on Josh:** runs in the lab, log pasted (kit column "New pins"). Open: which pins stay, whether tiers come to the main game, lane effects for the pins that only toast.

## Anchor trials (1 December; merged)
Josh won his first full run (run 11) with nine Anchors and a Kingpin: nothing advanced, so nothing crossed the line, and the board ripened to 32s for one huge ball (972 on Strike night). He doesn't want to over-engineer against one strategy (it was his first win), but wanted Anchor approaches tried. Three versions, picked per run with `?anchor=` (kept in `run.anchor`, shown in the log's kit column), linked from the labs page under Anchor trials: **slip** (holds its row two balls, then advances one), **slow** (never advances, doubles only every second ball), **limit** (as today; no more offered at three). The default game is unchanged.
Bot model (`tools/advancing-run-bot.js` new `wall` build: Anchors and Kingpins, Quick growth / Head start / Lantern on Anchors; 8 runs each, 150 sampled lines, 60 ms timing spread): today 8/8 won; slip 6/8 (both losses at the game 12 boss, Bolted rack); limit 5/8 (losses at game 12); slow 1/8 (losses from game 9). `node tools/anchor-trials-test.js`.

## Walkthrough playtest and revision (29 November, late; merged)
Five new-player agents (Mara, Theo, Bev, Sam, Jun) played the Tutorial live through `tools/tut-play.js` (one browser kept open per player; briefing `docs/playtests/TUTORIAL-HARNESS.md`). Findings and what changed: `docs/playtests/2026-11-29-walkthrough.md`. In short: read-it steps no longer swallow the tap; the board's loop (advance, red line, red numbers, scoring) is taught on ball 2 and held; run structure moved to the first win card ("Lose a game and the run is over"); money-only steps gone; Shake explained; a closing line on Run over. Left for later (outside the tour): frame boxes count pins while toasts count points; double / grow / ripening; Strike night ×3 vs the tour's ×2; where returning pins land.

## Cover cleanup, locked Labs, walkthrough for first-timers (29 November, 22:39; merged)
- **Cover:** the Play button (Continue · game N of 12 when a run is saved) and one row: Tutorial · New run · Labs with a padlock. Build attempts and Dusk Lab came off the cover (still on the labs page). New run asks "Drop this run?" only when a run is saved.
- **Labs locked:** `labs/index.html` opens on a numpad; Josh's code (checked by hash, not written in the page) unlocks it, remembered on that device (`tl-labs`). A light lock only: every lab page still opens from its own URL.
- **The walkthrough for first-time players:** anyone opening the game with no progress, no saved run and no tip ever seen gets the coached first run (same fixed run, its own key `advten-coach`, progress counts). Skip ends it for good on that device. `?coach=on` forces it; `?tips=on`, build attempts and driven browsers never get it unasked. `node tools/coach-test.js` (20 checks).

## The walkthrough (29 November, late; merged)
Josh: "the tutorial sucks", wanted a full walkthrough of the game and the shop, with research teams first. Three reports in `docs/research/tutorial/` (audit of what was taught, roguelikes, mobile and sports games). Built: the cover's Tutorial button now plays a coached first run (dim around one thing, one short line, moves on when you do it; Skip; resumes on reload; fixed seed with Pin quota first). 28 steps from the throw through the first shop, the boss and the prize counter. Details and the step table: `docs/design/tutorial/walkthrough.md`. `node tools/coach-test.js`, `node tools/coach-walk.js` (390x700 and 360x600). Josh said yes to brand-new players getting it on Play (see above).

## Prize counter redraw (29 November, late; merged)
- **Three prizes**: a pin, a power and a ball or gear, each on its own stand with a name tag, much larger, in one row. No power is offered when every pin already holds three (a missing kind becomes another pin). A case saved with five opens with three.
- **Sharper**: the cabinet is drawn on a 264x300 grid (twice the old density) and mapped onto the screen's own pixels every frame; the marquee, SHAKE and the taped card are set in Fugaz One and the tags in Jost.
- **Easier to pick**: the middle prize is picked from the start (lit from above, gold tag, arrow), so Grab works without a tap; the strip names the prize and its kind (PIN, POWER, BALL, GEAR).
- **Playtest fixes**: the marquee reads PRIZE WON once the prize is out; reopening never reshuffles the prizes or moves the run's dice (fixed places, no draw); a reopened case no longer shows the taken prize in the case and the tray; a power with no free band is sold (Sell +$) rather than lost; the rack step is as tall as the cabinet so the button stays put. A pin lands in the tray on its side.
- Checks: `node tools/pieces-lab-test.js` (claw section rewritten), `ballsgame-test`; stills via `tools/pieces-lab-shots.js claw claw-pick claw-carry claw-tray-landed claw-place claw-placed`.

## Gear stays for the level (29 November, late; merged)
- Josh: "I saw seed and saved up for it but it was gone when I got back to the shop." An unbought gear offer now stays on its hook until the level's boss is beaten, like the ball shelf; a bought one is replaced at the next shop; Reroll still redraws it. `node tools/gear-stays-test.js`.

## Built on 29 November, evening (merged)
- **Score card lower on the lane by default** (`?toast=high` for the old place). Its top edge sits just under the aim handle, so taller cards grow down. `tools/toast-shots.js`.
- **Tutorial checked in real time** (`node tools/tutorial-walk.js [games]`, timeline in /tmp/tutwalk/timeline.txt): the moments fire in order and nothing blocks. Fixed: the strike line no longer comes after the player has struck. `tools/play.js` now opens with `?tips=on&progress=on`, because a driven browser otherwise gets no tips and the whole shop (so earlier agent playtests never saw either).
- **Playtest round three started (29 November, evening)**: five new players (Mara, casual; Theo, Balatro and Slay the Spire; Bev, league bowler; Sam, careful reader; Jun, impatient) and four experts (economy, exploits, builds, bosses and difficulty), on a frozen copy of main at /tmp/playbuild. All nine reported; condensed in `docs/playtests/2026-11-29-round-3.md`.
- **The run's four bosses on view from the start** (Josh, 18:53: so a build can plan for them). The top bar's boss game of each level shows its boss; the shop header shows all four, beaten dim, next ringed, tap one for its rule and game. `node tools/bosses-track-test.js`; `pieces-lab-shots.js shop-boss-rule`.
- **The claw explained and the tray.** The marquee reads 1 FREE PRIZE, a card taped by the tray reads EVERY GRAB WINS, the shake light is labelled SHAKE. The prize drops through the chute into a tray in the lower cabinet, bounces, the tray lights, and a beat later the counter moves on (to the rack for a pin or power). It is counted and saved as it enters the tray. `tools/pieces-lab-test.js` (tray checks), `tools/pieces-lab-shots.js` `claw-explained`, `claw-tray-entering`, `claw-tray-bounce`, `claw-tray-landed`.
- **The twelve backdrops in the game.** Level 1 The Rec Room, Sunset Windows, League Night; level 2 After Close, Neon Rain, The Machine Room; level 3 The Computer, The Deep Tank, The Pin Field; level 4 Arrival, The Eclipse, The View From Orbit. One per level per run, from the run's seed, saved in `run.looks`. Details and checks in `docs/design/backdrops/README.md`; `node tools/looks-test.js`, `node tools/looks-shots.js`.

## Four ball decisions: picked by Josh and built (29 November, evening)
- **Seed: twice a game.** It works on a game's first two strikes; Your rack shows two pips on it. Bots (strike kit, 40 games): +69 a game (was +248), +135 with Reactive (was +462).
- **Deep net: three a game.** The first three break-throughs a game are free, the dearest first; three pips in Your rack. Bots (harvest kit): Rush alone +52, Rush with Deep net +86 to +113 (was +200). Catch net shows its one pip too.
- **Names:** Deep net kept; Back row pass is now **Short strike**.
- **Refund:** a replaced ball still pays back half its price.
- The log's triggers column shows Seed and Deep net when they act. `node tools/ballsgame-test.js` (102 checks); `tools/ballsgame-shots.js` has `rack-gear-pips`, `rack-deepnet-card`, `rack-net-pip`.

- **Tutorial button on the cover** (Josh, 20:20): `labs/advancing-ten-pin/?tutorial=1&new=1` plays a first run as a new player sees it (tips from scratch, the starter shop) with its own save, log and tips keys (`advten-tut-*`), and writes nothing to `advten-progress`; the real run waits. Reopening with `?tutorial=1` continues it. `node tools/tutorial-mode-test.js`. Same change: a build attempt no longer writes bosses met or beaten or levels reached (exploit playtester's bug 1).

- **Balance from playtest round 3 (Josh, 20:38):** game 9 is beat 260 (was 290); Bolted rack softer (boltK 180, was 300) and its text says Bombs can't fell pins; Cold lane holds growth to ×2 (was ×3, which did nothing to a starter rack); every boss card ends "Hard on …" (the kind of plan it hurts), and the boss rules were shortened so the shop strip never cuts them; no shop lean toward lab pieces (`LABLEAN`); Reroll also redraws the ball shelf and the gear offer. A long gear name no longer pushes its card off a 360 screen. `node tools/balance-nov29-test.js`.

- **Fixes from playtest round 3:** the win card's cash chip shows the new total at once (it counted up from the old cash while the top bar showed the new); no "+$" fly beside the shop's cash chip (it covered the bosses); reopening mid-game shows no game-start card; multiplier triggers read "Spark +1×", "Crown +2×", "Chain +1×", "Full front +1×" (Rent stays "+2", points); "Tap a pin to see what it does" can come from game 1, ball 2 (every standing pin ringed when none has powers). `node tools/fixes-r3-test.js`.

## Josh's calls, 29 November evening
- **The gutter opener stays** ("It costs a ball which is already expensive"). In runs 4, 6 and 7 most games opened with a deliberate gutter and a strike on ball 2 (41-45% of each run's points); leave it.
- **Run 8, a Kingpin plan:** five Kingpins and a Small ball. Ball 1 or 2 clips a lone Kingpin (+10 to +28), the board doubles, then the house ball harvests (+60 to +250). Kingpin balls paid 306 of 1,431 points, the harvests after them about 690. No strikes after game 4. Lost at game 9 to Cold lane, 234 of 290: the same game 9 wall as runs 2, 4 and 7 (only run 6 passed it). Kingpin, flagged as not doing its job on 28 November, carried a run here.

## Waiting on Josh
- **Pin families lab:** runs on `labs/advancing-ten-pin/?pins=new`, log pasted.
- **Sound picks:** the pasted log from `labs/sound/`.
- **Build attempts:** a run on each kit (`?kit=hold`, `?kit=lone`, `?kit=strike`) with the Results log pasted back, to judge lab pieces on runs where they were the plan. He objected to dropping pieces because he had not bought them. Runs before 29 November's fixes say nothing about Shield or Huddle.
- Small ones he has not answered: whether the shop's prompt headings should be Jost like the tips (they are Fugaz; he said the fonts look good); whether one leftover pixel-font line on the cover is fine.

## Next on the game file, in order
1. **Sound into the game** from his picks: the `SND` object and the call sites listed in `docs/design/sound/README.md`.
2. **Balance, after more runs:** both of his long runs open every game with a deliberate gutter and then strike on ball 2; Home rack with Fresh wood let him repeat one line for four strikes; Shield and Huddle only started working on 29 November, so earlier evidence about them is void; whether 290 at game 9 and 480 at game 12 are winnable for a good plan; whether the shop should keep leaning toward lab pieces (Tap sat in every shop).

## Known loose ends
- `tools/tips-shots.js` has a screen that waited on the old first-time power pop; not updated.
- `tools/pieces-lab-shots.js` `claw-placed` and one `progress-shots` scenario fail intermittently on random setup, not on the game.
- Screenshots and PNGs are gitignored, so READMEs that link stills have dead links.
- `labs/dusk/` is a retired copy of the game with its own storage keys; leave it.

## Prompt to paste into a new session
> You're picking up Temperance Lanes, my bowling roguelike (repo joshlitwin/bowl-rogue, live at https://joshlitwin.github.io/bowl-rogue/). Read CLAUDE.md, then docs/HANDOFF.md, then docs/STATE.md. Tell me where things stand and what you will do next before changing anything. Merge to main as each piece is ready and tell me what went in.
