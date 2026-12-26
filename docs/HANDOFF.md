# Handoff notes

Short dated notes on how and why recent work was done, newest first. What is open or waiting on Josh goes in [`BOARD.md`](BOARD.md), never here. When this page passes about 100 lines, move the oldest entries to `docs/history/`.

Notes up to 22 December 2026 are in [`history/HANDOFF-to-2026-12-22.md`](history/HANDOFF-to-2026-12-22.md).

## 25 December, evening: stacked buttons, quiet versions, the changelog (friends v24.2)
- `goAtPin` stacks the gold button over the dark one: under the pin, else over it, else beside it, never on the card or the pin. The prize machine has its own copy of this by `clawRepl`, without the beside step. `tools/replace-test.js` tries every rack spot for Replace and Swap.
- `"quiet": true` in `tools/release/changelog.json` keeps a version off the cover's note. The Changelog in Settings is added by `tools/release/build.js`, so only friends has it.
- Build with @fontsource 5.3.1; a newer one changes the font files.

## 25 December, 18:14: her visits move to the win card, Replace shows one number
- `visit(run.game+1,go)` is called by the win card's button; `arrive()` knows nothing of her any more. `visWarm` draws the next arrival's pictures ahead, from `winWarm` on every boss win card and again while she talks. On a desktop the arrival now moves 50 to 260 ms after the shop's Next; not timed on a phone.
- `netTx(cost, back)` writes every Replace price. In `judge`, a pin you can't afford to pair but can afford to replace becomes a Replace.
- Both are in friends v24.1.

## 25 December, 15:25: the mechanic's visits go in, the pins lab closes
- `tools/arrivals/visits.js` goes into the game with the arrivals (`install.py`); her pictures come from `poses.py`, shared with the lab. `node tools/arrivals/visits-test.js` plays all of them at both sizes and puts pictures in `/tmp/rev/`.
- In the lab the line about your best pin read `run.tot`, but the run keeps its top pins in `run.top`, so after the third boss she never came in a real run. The lab's button filled in a made-up pin, which hid it.
- `labs/new-pins/` and `labs/sleeper-designs/` are archived; the arrivals and start screen labs are off the labs page.

## 24 December, 21:28: start screen, sixteen arrivals, four god fights
- `tools/arrivals/`: `engine.js` is the stage, one file a scene, `build.py` puts them on top of the game, `build_start.py` lays the dark over the cover. An arrival ends on a picture of the real lane, then settles onto it.
- `tools/god/rounds.js` is four fights on one state (`g.k2`), built by `build_rounds.py` on top of `labs/god-fight/`, so run `build_fight.py` first. `k2Whole` puts back any pin that found no room on a full lane; before it, pins went missing.
- The arrivals sheet went live with its grid collapsed for about an hour because the test only counted buttons. It checks their size now.

## 24 December, 19:41: the god under the lanes, whole
- Lab only. `python3 tools/god/build_fight.py` builds it on top of `labs/last-game/`. Parts: `fight.js` rules, `scene.js` arena, `cut.js` opening (48 s), `end.js` ending (27 s), `sound.js` score, `eye.js` the eye.
- `loadRun` runs before the later scripts, so anything it can reach (the eye, through the boss icons) has to sit with `fight.js`. That broke reloads once.
- Save screens `godopen` and `godend` hold the run while a film plays. The eye keeps its own clock (`GCL`) in the save, so a reload can't change a throw.
- Kai, Sol, Theo and Rio played it and a fresh reviewer went over it. What changed because of them is in `docs/design/god-fight.md` and the commits.

## 24 December, 17:21: the ancient god, first playable
- `tools/god/build.py` puts three gods on top of `labs/new-pins/index.html`, so run `tools/new-pins/build.py` first. Rules are in `rules.js`, racks in `racks.js`. Checks: `rules-test.js`, `look.js`, `bot.js`.
- `godAct(frame)` writes the current rule onto `BOSS`. `advance` is wrapped, so a look ahead (Next, the bot) never leaves the line moved.
- `run.rs` changes as a run is played. Anything drawn from it for a whole game has to be kept on the run (`run.gf`).
- With two or three rows left, `refill` could find no spot and a pin left the game. The lab has a third, closer pass. The game's own Short line boss has four rows and wasn't checked for it.
- Unpair's picture went into the game the same afternoon: `UNPA`, 26x26.

## 24 December, afternoon: sketches for the Unpair station
- `tools/unpair-station/`: `sketch.py` draws them, `shop-shots.js` shoots each in the real shop, `build.py` makes the page. The game is untouched. The stand-in splits a pin down the middle, but a pair wears one pin's head on the other's body, so the sketches cut at the neck or show two whole pins.
- They are 26x26 like the gear (the stand-in is 24x22). Putting one in means `unpArt`, both `width:48px;height:44px` and the -24px margin on `#scUnpair img`; `swap` in `shop-shots.js` does exactly that. About the top two rows sit under the price.
- The shop redraws itself, so swapping the `<img>` from a test doesn't last.

## 24 December, 14:00: friends v21, boss looks picked
- Friends v21 is out with the saves fix, the new pins and bosses and the league changes. The thank you line in `changelog.json` can now be 110 characters. Five short lines and a long thank you is what fits at 360x600.
- `TN_NEWFROM` is 2026-12-25. On the 24th v20, v21 and the main game deal the same league.

## 24 December, 13:00: eight pins and three bosses go into the game
- `tools/new-pins/build.py` now holds only what is still in the lab (Sleeper, Messenger, Pledge, Handicap, Rotten pins) as edits on top of the game. `fx.js` is gone: it is in the game, above `toastEl`. The drawn pins and the three mascots were copied in from `art.json`; when he picks other boss designs, the `BOSSART` and `PLB` entries for `rival`, `oneway` and `climb` in the game need changing as well as `NOW` in `bosses.py`.
- `heldBack(k)`: the new pins and bosses stay out of the league until `TN_NEWFROM` (a night, '' is never) and out of a new player's first run. Checked: the league dealt the same as friends v20 on six nights, and first runs drew the same bosses and shops as before.
- `open:n` on a pin puts it in that boss's batch and leaves the other pins' batches alone. Bulldozer and Snowball open with the second boss, String and House minimum the third, Caddie and Beacon the fourth, Lock-in the fifth, Prospect the sixth. Whoever has beaten six has them all.
- Checks: `node tools/new-in-game-look.js` (cards, boss lanes, every bonus named on the score card), `node tools/new-pins/rules-test.js` (the game, then the lab), `h2h-look.js` (now on the game), `node tools/pin-demos/test.js`.
- Balance bot, 25 whole runs each: average game reached 8.1 with the new pins, 7.6 without (±.5); points a ball 29.7 and 26.9 in games 7 to 9. One pin at a time (`tools/new-pins/bot.js`, 6 games each): House minimum +100 to +155 and Beacon +100 to +219 a game sit with Spare change and Arrow; Caddie and Prospect add little to a bot that does not plan for them. `tools/grown-bot.js` stops on its kingbank plan with a pin the game no longer has; it did before this change too.

## 24 December, 11:50: saves that failed without a word
- Every ball ever bowled was kept in `advten-log`, 740 characters and up each, so about 3,500 balls filled Safari's 5 MB. After that every `setItem` threw and was swallowed: Continue opened the last save that had fitted, and `tnLeave` couldn't file a finished league. The overnight fix of 11:04 was a real fault but not hers.
- `LSX` in the game now drops the logs and retries, then keeps the value in memory. `LOGMOST` 400. `node tools/storage-full-test.js [page]`, which also shows the fault on friends v20 (`play/game/index.html`).
- Her league row was typed into the Sheet (total in game 1, version `by hand`), under her device's id, so another run from her phone that night won't post over it.

## 24 December, 11:50: the new bosses in PixelLab, Sleeper's lashes
- `assets/pixellab/new-bosses/README.md`; `tools/new-pins/bosses.py` and `bosses.json`. At 64 px one Create Object sheet gives 16 frames for 10 generations, a quarter of what the first boss cards cost.
- Forcing a second boss card open while the first still runs leaves the mascot blank. Two draw loops restart its entrance. Players can't do it; tests that jump between bosses should clear storage and use a fresh page.

## 24 December, 11:26: bonuses in order
- `NPFX.shows` is how many bonuses animate on a ball and `NPFX.gap` the seconds between them. A gap over .36 also spaces out their numbers in the tally. Settled: all in order, `shows:9,gap:.6`. This replaces the two biggest in the note below. `?shows=2&gap=.36` plays the old way.
- The score card lists every bonus whatever animates. It comes up once the count lands and stays until the next touch.

## 24 December, 11:19: animations settled, ready for the game
- `NPFX.shows` (2) is how many bonuses animate on one ball, a third of a second apart; the rest get an outline and a number. It replaces `calm`.
- Going into the game: Beacon (`red`), Prospect, Lock-in, Snowball (`regular`), String, House minimum, Caddie, Bulldozer (`push`), bosses Rival ball and One way, Doubles' sliding copy, the gold outline, and the fix that puts Doubles' number at Doubles. Not going in yet: Sleeper (`snooze`), Messenger (`action`), Pledge, Handicap, Rotten pins, Head to head. Ice and High stakes are out.
- Then: refilm Doubles' clip (it still shows dice), fix Bulldozer's 7px on the rack at 360x600 (`tools/pin-demos/test.js`), and check Prospect can only turn into pins that are in the game.

## 24 December, 11:15: the league past 5 in the morning
- `owed`, `postLate`, `mark` in the league script; `node tools/league/overnight-test.js [page]` plays both cases against the real `Code.gs`, on any build.

## 24 December, 11:04: animations, round 3
- `npMoments` in `tools/new-pins/fx.js`: with two or more bonuses on a ball only the biggest animates (`NPFX.calm`, `?calm=none` for outlines only). `npBack` moves a fallen pin's outline and number to where it now stands, so no ghosts are left.

## 24 December, 10:40: Head to head's score row, Skip, the league's past nights, Sleeper in PixelLab
- Lab: `h2hDraw` (the score row), `h2hCard` (the card), `h2hHow` (the Hares' made-up breakdown) in `tools/new-pins/build.py`; check with `tools/new-pins/h2h-look.js`.
- Game: `skipUI` and `#clawSkip` (`tools/claw-skip-test.js`). League: `strip`, `drawPast`, `pull` in the league script; `tools/league/days-test.js` runs it against a stand-in board. The Google Sheet's script didn't change: it already answers for any night. Boards two nights old are kept on the phone (`boards` in the league's store, 21 nights).
- PixelLab: `assets/pixellab/sleeper/README.md`.

## 24 December, 10:36: animations, round 2
- Red is the Beacon pin; its key in the code stays `red`. `NPFX.earn` (the gold outline) is on by default in the pins lab.
- `tallyPlan` in the game file puts Doubles' number at the pin it copied, or pushes it off to the side. `build.py` puts it at Doubles in the lab; the main game still has the old placing until the pins go in, along with the dice and Doubles' old clip.
- `keep:1` in `film.js` lets the last ball's numbers finish. Without it a clip loses any that come late.

## 24 December, 10:20: the new pins' animations and clips
- `tools/new-pins/fx.js` holds one effect for each of the eight, Doubles' sliding copy (`NPFX.copy`) and the gold outline on pins that earn a bonus (`NPFX.earn`, off unless `?earn=on`). `build.py` puts it in the pins lab only; the game file wasn't touched. Scoring effects take turns half a second apart.
- One timing change: String's thread takes a fifth of a second to reach its pin before the pull.
- `tools/pin-demos/film.js` films with Playwright where puppeteer is missing: see `tools/pin-demos/pw.js`. `Q=earn=on` adds to the page's address; `name@variant` entries are filmed only when named.
- `tools/new-pins/animations.py` builds the picks page.
- For when the pins go into the game: at 360x600 Bulldozer's message on the rack is 7px taller with its Watch button, which `tools/pin-demos/test.js` fails on. It did before this round too.

## 24 December, 10:00: Sleeper's two looks, the Red pin's signal, the rack sheet's height
- Lab: `tools/new-pins/sleeper.py` draws both looks (`snooze`, `dozing` in the art); `snz` and `snzHop` in `build.py` choose which one shows. `tools/new-pins/sleeper-look.js` checks it in Chrome.
- Game: `showRack` tries six sizes (`RFIT`) until the buttons fit. `node tools/rack-fit-test.js` checks heights from 553 to 860; run it with `npm test` after changing that sheet. Friends got it in v20.

## 24 December, 09:13: six new pins settled, round 4 for the other two
- `tools/new-pins/picked.py` writes the settled sprites to `picked.json`; `art.py` puts them over its stand-ins, then `build.py` builds the pins lab. Run them in that order after a pick.
- Push is the Bulldozer pin. Its key in the code stays `push`, so saves carry over.
- 09:38: the last two picked. Regular is the Snowball pin (key stays `regular`) and Caddie wears dungarees, so all eight are in `picked.json`.

## 24 December, 09:03: new pins, round 3
- `tools/new-pins/refine.py` draws it in code, no generations; `refine.html` is the page, with a notes box saved beside the picks. `takes.py` no longer writes the page.
- A resize doesn't redraw while a note is being typed: a phone's keyboard resizes the page and would close the box.

## 24 December, 08:55: PixelLab takes for the eight new pins
- One sheet, 10 generations (350 left). Log and what was touched by hand: `assets/pixellab/new-pins/README.md`. `tools/new-pins/takes.py` makes the sprites and the picks page; `ideas.py` no longer writes that page.
- The game file, `play/` and the rules in `tools/new-pins/build.py` weren't touched.

## 24 December, 08:55: sketches for the eight new pins
- `tools/new-pins/ideas.py` draws them in code at the real sizes and measures each against every pin in the game by colour. Dropped as look-alikes on the lane or too weak: Red with white bands (Runner), Regular as a coffee mug (Plain), House minimum as a front door.
- The game file wasn't touched. This session had no PixelLab, so no generations were spent.

## 24 December, morning: old pins on Continue, Unpair in one tap, text size on iPhone
- A run saved in the shop was drawn by the game's script before the art blocks lower in the file had run, and nothing redrew it. The PAGE-WHOLE script at the end now runs `loadRun()` again with the art in, then shows the page. `tools/continue-test.js` (in `npm test`) covers shop, win card, prize machine and lane over a slow line.
- Unpair: `unpStart` does it all; `unpHop` is the flight; `unpFull` and `unpPick` are for a rack with no plain pin.
- iPhones enlarge long lines by themselves unless a page sets `text-size-adjust`. No page did. It is now the first line of style in the game, the cover, the friends cover and the labs page. Chrome doesn't do this, so only Josh's phone can confirm it.

## 24 December, after midnight: Unpair, Sleeper, Head to head's scoreboard
- Unpair: `shopUnpair`, `unpairAt`, `halfOf` (rules) and `unpOpen`, `unpStart`, `unpPick`, `unpTap` (screens) in the game file; `tools/unpair-test.js`. The station's picture (`unpArt`) is drawn in code, a stand-in.
- Sleeper is `snooze` in the code, because `sleeper` is Survivor's key. Lab only, in `tools/new-pins/build.py`.
- Head to head: `climbNow`, `h2hDraw`. Ice and High stakes are `gone` in the lab.

## 23 December, 20:00: the play mark, and the clips tested
- The clip test and what is still weak: `docs/playtests/2026-12-23-clips/REPORT.md`.
- `tools/pin-demos/test.js` had skipped every second shop card; it now opens each one and checks the reach map too.

## 23 December, 16:00: Echo and Charity, and a preview for Josh
- `famScore` measures Echo and Charity with `spotNear`, as Relay already did. `npm test` now checks the payout against the card's reach.
- `play-preview/` is the next friends release, built with `node tools/release/build.js v17 --out play-preview --counter ''`. v17 went to `play/` at 17:45, so the folder now only sends visitors there.

## 23 December, evening: clips on the pin cards
- `tools/pin-demos/film.js [pin,pin]` films the game itself into `assets/pin-demos/<key>.mp4` (66 clips, about 5 MB in all; a phone loads one only when it is opened). Film a pin again when its rule or its look changes. `tools/pin-demos/test.js` fails when a pin on offer has no clip.
- `DEMOS`, `demoBtn` and `demoOpen` in the game file. High stakes (new pins lab) has no clip, because nothing of it shows on the lane.
- Clips show level 1; a card at a higher level says so.

## 23 December, 13:20
- In the game: Chris's three fixes, what the guide lights, limits on Crown and Shield, Furnace retired, opened pins stay open (`PROG.had`), boss cards with their own game's number, Holdover through a reload.
- `labs/new-pins/index.html` is generated: edit `tools/new-pins/build.py` and rebuild, never the page. It is the game plus edits that must each match once, so rebuild it after changing the game.
- The bot's early rack (game 7) scores oddly low, so its level 1 numbers are loose.

## 23 December, 10:00
- Pairing two of your own pins keeps what each remembers (`pinMemory`, test `tools/pair-memory-test.js`). In the game, not in the friends version.
- Chris's feedback is filed and replayed; nothing changed from it yet.
- Pin and boss ideas are on `labs/pin-ideas-2/`, waiting for Josh's picks.

## 23 December: the board
- Added `docs/BOARD.md`, made it the first thing `CLAUDE.md` points to, and moved the old handoff notes to history. The game files were not touched.

## 24 December, 23:10
- Main game: Student and Fading keep their own counts so every pin pairs (`tools/all-pairs-test.js`, in `npm test`); Shield's card; Main menu on Run over and League champions; the prize card shows what a level brings (`lvDiff` marks new words). Not in the friends version.
- Labs: start screen plays by itself; the sixteen arrivals went through a review panel; `labs/god-fight-2/` is the god fight's second round (`docs/design/god-fight-2.md`).

## 25 December, 01:10
- Friends v22, v22.1, v22.2 are out. The arrivals and the start screen are put into the game and both covers by `tools/arrivals/install.py` (run it after changing a scene; `--check` says if something is behind). Tests: `tools/arrivals/game-test.js [play]`.
- `?unlocks=1` and `?settings=1` open only that page and save no run (`PAGEQ`).
- Anything that adds something between the covers and the game must allow for the start screen: the first touch while the lights come on only finishes them.
- The god fight: `tools/god/play.js` is the players' tool; their two rounds are in `docs/playtests/2026-12-24-god/`.

## 25 December, 08:30
- A run saved on the win card over the Bulls, the Geese or the Hares was lost when reopened (`bossCrest` had no old drawing for them). Fixed in the main game; `continue-test.js` now tries all three. Friends has the fix from v22.3.
- `run.first` marks a new player's very first run: no arrivals in it.
- The god fight is one fight now, `tools/god/round2.js`; the older two versions are only in git.

## 25 December, 10:30
- The god fight is in the main game (`tools/god/`, see `CLAUDE.md`). The game file grew from 2.15 to 2.6 MB with its films, sounds and pictures.
- Black pins (`notRot`, `gfRot`) are in the game's own functions now, so `tools/new-pins/build.py` no longer adds them.
- `tools/god/play.js` starts the playtesters from the lab.

## 25 December, 13:30
- Friends v23 went out with the god fight; v23.1 has Replace and the corrected note.
- Replace beside Pair (`replPin`, `replAlt`, `#clawRepl`): same money as Sell then Place, checked for every pin by `tools/replace-test.js` (in `npm test`). Hidden while the first run's guide is asking for something.
