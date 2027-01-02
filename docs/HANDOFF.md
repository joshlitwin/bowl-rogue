# Handoff notes

Short dated notes on how and why recent work was done, newest first. What is open or waiting on Josh goes in [`BOARD.md`](BOARD.md), never here. When this page passes about 100 lines, move the oldest entries to `docs/history/`.

Notes up to 22 December 2026 are in [`history/HANDOFF-to-2026-12-22.md`](history/HANDOFF-to-2026-12-22.md). The older ones since then are in [`history/HANDOFF-23-to-25-December-2026.md`](history/HANDOFF-23-to-25-December-2026.md).

## 2 January, morning: friends v36
- Both quiet animations and the shop button. No rule or league change, so Dot's nights stand.

## 1 January, late: the shop's "Leave with nothing?" and a quiet Main event
- The question stuck once asked: `render()` left the label alone while `skipAsk` was on, and only `show()` cleared it. So it stayed while her line taught pairing, and after a pair was bought. Any touch outside the button now takes it back, and so does buying. Friends v35 still has it.
- Main event is out of `FXSHOW`; `fxConduct` leaves it out of what makes a ball crowded.

## 31 December, near midnight: friends v35
- Coach, Main event, Short-handed and the rising points for Light and Heavy pins. `TN_COACHFROM` is 2 January 2027, not the 1st: it went out around midnight, and a phone still on v34 would have dealt another shop on the 1st. Dot's 96 nights from the 2nd were played again (middle of all 100 about 1,131). She never buys Coach; it is on sale on 13 of January's 30 nights from then.
- `dot.js --out` writes the nights before `--from` too. Merge each part by its own range, or the old nights overwrite the new ones (`--check` caught it).
- `build.js` drops the films of every version but the one in `play/release.json`. Building the same version twice therefore loses the last release's films: put `play/` back with `git checkout -- play && git clean -fdq play` before a second build.
- `held-gear-test.js` says the league deals differently: meant from 2 January. 31 December and 1 January deal the same in both.

## 31 December, 09:43: friends v34
- `TN_PICKSFROM` is 1 January 2027, so the league has the balance picks and Gary's two fixes from that night. Dot's nights from 1 January were played again (middle of all 100 about 1,108); none has a Re-spot or Turkey. A friend who hasn't reloaded by then still plays the old rules that night.
- Two at once with `--from` and `--out` took nine and a half minutes for 97 nights.
- The build knew one link to the cover and ten `localStorage` uses. Exit tutorial added a second link (it would have sent friends to the main game's cover) and the guide's restart one more use, on the guide's own key. Both are in `build.js` now.
- `held-gear-test.js` says the league deals differently from the version before: that is meant from 1 January. 31 December deals the same in both.

## 31 December: Gary's two finds, Target with Shield and the Fare limit
- `targetHit` picks the Targets the ball hit first, for the growth and for the darts. A Shield that holds clears `by`, so `tick` marks the pin `first` before that.
- `fareCap(n)` is two fares at level `n`, or at the best Fare in the rack (`fareLv`) with no `n`. Both changes wait in the league on `picksOld`.
- `node tools/target-shield-test.js` rolls real balls at both; `tools/settled-picks-test.js` has the Fare numbers and the league's.

## 30 December, late: Dot plays by the players' rule in game 2
- The shop after game 1 draws game 2's own rule (`condFor`) while the game number is still 0; `dot.js` drew it after the number moved on, so she had another rule than everyone else on 73 nights of 100 (Late harvest on 30 December, worth 190; players had Soft line). `dot.js` now draws it where the shop does. Her nights from 1 January were played again (middle of all 100 about 1,119); 29 to 31 December are as they were.
- A night played with the new script keeps that rule as `c`, and `--check` compares it with the players' rule.
- A night can come out a few points different in game 3 depending on which nights the script played before it (11 February: 302 to 330). Same rule, same buys; the cause wasn't looked for.
- The friends release still has the old nights until the next one is built.

## 30 December, night: Settings, Exit tutorial, difficulty
- `GD.wait` means the guide starts with the next new run (`guideArm`, then `guideFresh` in `guideLoop`); `GD.again` marks such a replay, so it doesn't use the Tutorial's fixed seed or stop the late lines. A phone with no guide gets a first-run record with everything shown and `r1:0`, so `frRun1()` is false.
- `setChrome` keeps `?settings=1` on the usual colours. `diffSay` gives the difficulty's words. `tutExit` leaves the Tutorial: the run stays as Continue once a ball is bowled, and is cleared before that.
- "I’ve played before" on the welcome is now only in a real first run; in the Tutorial the link is Exit tutorial and changes nothing else.
- `node tools/settings-and-exit-test.js` covers all of it.

## 30 December, 15:23: friends v33
- Dropping Cold lane reshuffles the league's bosses, so 33 nights from 31 December on have another boss than v32 deals. A friend who hasn't reloaded by then plays a different boss that night. Dot's nights from 31 December were played again (middle about 1,075, as before). `dot.js --check` looks only at shelves and would not have said so: after a change to which bosses come, do her nights again.
- `dot.js` for 98 nights takes over ten minutes. Four at once with `--from` and `--out`, then merged, took seven and a half.
- The release check's Tutorial line expected a bare link to drop a saved run. Since 29 December only the cover's button does, after asking; the check now taps it. The build needs the two fonts in `/tmp/gamefonts` (its error says how).

## 30 December, afternoon: one view
- The view from above is out: `CAM.top`, `topFit`, the button, its guide step and the god fight's switch back to the lane. `T.cam` stays and is always `lane`, so the logs keep their column. The small `lane?a:b` choices in the drawing code are left; their second halves never run.
- The old choice (`pinrun-cam`) is ignored, not deleted: older labs on the same site still read it.
- Beating the god the first time earns its famous shot again. The line was only in the game, so the install on 29 December wiped it; it is in `tools/god/fight.js` now. Run `node tools/wall-test.js` after an install.
- `tools/god/install.py` re-encodes the god's pictures on a machine with another Pillow. If only `K3POSE` changed, put the old line back.

## 30 December: Dot after the first run
- `FR.on` stays on for good for anyone who came in by the guide. Ask `frRun1()` for "is this the first run". `FR.told` marks, once, what the guide taught, so later tips don't repeat it.
- The waiting line (`peek2`) shows only for pins that cross on the frame after next: no Slow, Anchor, Shield, Runner or pairs with them, no gear, none at their limit.
- `FR_LATER` lists the lines that outlive the guide (`guideLater`, `guideUp`), and `frOld` stops them after five runs. A new late lesson goes in `GS`, in `FR_LATER`, and out of `GNEED`.
- The cover's Tutorial shares the run's save (it asks before dropping one). To play a lesson without touching a run, use `labs/dot-lessons-play/?from=start|rule|second|use`.
- `{/}` in one of Dot's lines is a small gap between two parts (`frMark`). Level up and pair light only the two pins they talk about (`lv.el`, `pr.el`).
- `frBossRead` makes a tap on Shop read on through the boss lines. `node tools/dot-teaches-test.js` covers all of it.

## 29 December, night: Cold lane out, new looks
- `coldOut` holds Cold lane back through `heldBack`. `tools/gear-you-use/balance.js` takes `PAGE` and `BEAR` now, so it can test a changed copy of the game.
- `tools/last-round/ship.py key=look …` puts a pick in PINART or PLG. Refilm a pin's card clip after (`tools/pin-demos/film.js`) under a new name, since friends' older builds read the same folder: Piggy bank's is `dwood-2.mp4`, Fare's `toll-3.mp4`. Encore, Twin, Kingpin, Spare change (round 2) and Open frame (round 3) are `encore-2.mp4` and so on. Twin's small icon is still the cherries and Open frame's a window.

## 29 December, evening: two rules, tips for friends, v32
- `gv` lets Burner's extra growths (`xg2`) go past Rush. In `advance`, a pin with `rsp` now runs through the same return rules as any other and takes the higher. The old Re-spot and Burner are kept in the league before `TN_RESPOTFROM`; Dot's nights were not redone (one has a Re-spot, 22 January).
- Watch it work covered the "Tap your … to level it up" line on about thirty pins' shop cards; the card now leaves room under it.
- Failing before this work too: one check in `tools/wall-test.js` (the god first time, not on the second try).

## 29 December: safety fixes
- `?new=1` with a run under way opens that run with the Menu asking (`TL_ASKNEW`, the small script at the top of the game). The covers' New run and Tutorial ask, then leave `tl-new-ok` in sessionStorage, which the game uses up. `node tools/new-link-test.js`, and `DIR=<a release build> node tools/new-link-test.js release`.
- The friends build rewrites the line under Share my runs (`tools/release/build.js`). It is as long as the 360x600 Settings can hold.
- `tools/league/who-bought-test.js` failed here because it still counted five rows on the board, from before Dot was on it. The sheet never scrolled. Put right that evening.

## 29 December, morning: tips on cards
- `mixOf` in the game picks the one line, `withMix` puts it on the card (shop, rack view, lane, prize machine). Nothing is saved and no rule changed (the game trace is the same).
- `tools/rules-lookup/sweep.js` looks for pairs where one thing stops, flips or multiplies the other. `tips-test.js` proves each line on random balls and checks the cards at both sizes. It takes `GAME=play/game/index.html` once friends have the tips.
- On random racks a card carries a tip 1 to 11% of the time, more as the rack fills.
- The sweep can't see what depends on pins hitting each other (Bomb, Shield, Kickback's knock), money, or more than one frame.

## 29 December, morning: Gary's notes
- The league's practice score was drawn over when the board loaded; `prac` keeps it until the next practice starts. In friends v31, with what changed a crossing's price (`why` from `advance`, kept on the frame as `cw`).
- His log is in `docs/playtests/friends/`. `tools/numbers/build.py` reads it from there, so the dashboard's log file has his v29 runs.

## 28 December, night: the red line lookup
- `tools/red-line-rules/engine.js` runs the game's own `advance()` for every set of up to three things (359), in the main game and the friends release. `rulings.js` holds the sentences, each with a check on the game's result. `build.js` writes the page, so edit `template.html`, not the page.
- After a change to a crossing's cost, run `build.js`, then `test.js`. A wrong ruling stops the build. A result the cards don't add up to, with no ruling, fails the test.
- It covers level 1 pins and a pin worth 20. Levels, growth and scoring aren't in it.

## 28 December, night: v29, icons, the claw, numbers
- **v29** went to friends without the four new pieces of gear. **v30**, the same night, has them, plus Unpair's bench gone, the 22 icons, the prize machine's gear, points in the run line and Your run with the bosses. The build deletes older `films-v*.js` when two versions go out in a day: bring them back with `git checkout`.
- **The claw's jump:** `clawStep` stops the claw by `it.h`, the old drawing's height. `clawDraw` now sets `it.h` from what it draws.
- **Points for every pin and pair** ride in the run line's "pins kept" column after ` | points: `, so the Sheet's script did not change.
- **The numbers dashboard** (https://claude.ai/artifact/3QFzqDsKHDwB7hvhr4Pw5U) reads the league Sheet live, plus two fixed files made by `tools/numbers/build.py`. Its page is `tools/numbers/page.html`.

## 28 December, evening: gear you use, the wall, Dot
- **Gear:** `g.use` holds the piece that is on with the board as it was, so the button can put it back; the throw spends it (`useSpend`). The board itself moves, so Next, the log and the save need nothing special. Prices are guesses: no bot has played with them.
- **The wall:** 26 deeds in `WALL`. A leave is kept in `g.leave` as rack places. `PROG.towns` lists the alleys where a boss was beaten.
- **Dot in the league:** friends' eighteen real nights so far have a middle of 1,133; hers is 1,073, a tenth under 755 and a tenth over 1,541. She has no number, never wins a night and isn't sent to the Sheet. The main game only until the next friends release. When a league pin gets a new first night, her nights after it need doing again.
- **Fixed on the way:** a league night at Cherry Beach did not keep its wallpaper, because the league saves no progress. It goes through `progKeep` now.

## 28 December, 20:00: the five-pin lane
- `labs/five-pin-lane/` is the game with five plain pins and its own saves (`advten-five-…`); `resolve` hands over to `fpDone`. Real spacing is 104 lane units (18 inches). A sweep of 1,160 straight and bent lines cleared all five on 5% at real spacing and 15% at two thirds of it.

## 28 December, 19:00: Cherry Beach on a full moon, and who bought what
- `moonNight` and `moonOff` in the game: the three nights around a full moon by the phone's clock, a night lasting to 5 in the morning. Only the fifth alley of a six-boss run changes (`levelStages`), it is kept in the run (`run.lv`), and the bots never see it. `PROG.lake` opens the wallpaper; `?moon=1`. `node tools/full-moon-test.js`.
- League: `tnBought` and `tnShelf` keep each shop's buys and shelf; the buys go in the `build` that is posted (`b`), so the Sheet's script is unchanged. The shelves stay on the phone. Friends on v28 send no buys. `node tools/league/who-bought-test.js`. An open build now hides your score, the line above it and the note, because a long one ran off a 360x600 screen.

## 28 December, 13:30: friends v28
- The same game as `main`, no league change. A new release's films file is named by its version; the one before stays.

## 28 December, 09:05: gear in the prize machine, and the boss throwdown
- `gearPrizes` in the game, called first by `rollPrizes`; run.game 5 and 11 are the second and fourth boss. `node tools/gear-machine-test.js`. A reopened page used to crash on Overkill or Gutter guard in the machine and lose the run (their pictures, `PLG`, come in after `loadRun`); every piece is tested over a reload now.
- `labs/boss-throwdown/` is built from the game by `python3 tools/boss-throwdown/install.py` (run it again after the game changes), tested by `tools/boss-throwdown/test.js`. It jumps run.game 2, 5, … 17 and wraps; `run.td0` counts. No prize machine in it, own saves, sends nothing to the league Sheet.
- Gary's log: `docs/playtests/friends/2026-12-28-gary.md`.

## 27 December, 23:55: sketches for keeping going, and for gear
- `labs/next-picks/`. The prize machine already takes `kind:'gear'` (it held gear until 11 December), so gear there is mostly `rollPrizes`. The strip of bosses overflows past six, so a run that goes on should start a new row.
- Points in a whole game at game 18, no boss, 16 games (`tools/next-picks/far.js`), middle game: a won run's rack 2,107; the same with every pin at level 3 2,283; and four gear 2,794. `tools/tournament/evolve.js` at $260 reached 3,061 on average before I stopped it at round 4 of 7. From House's 990, 10% a game passes 2,107 at game 26 and 3,061 at game 30.
- The league Sheet's runs tab on 27 December: four finished runs, two phones, gear shown 75 times with rerolls, two pieces bought (Overtime, Last stand).

## 27 December, 22:00: friends v27
- Built from 757f5e3. `TN_27FROM` and `TN_OUTFROM` are 2026-12-28: the league of the 27th deals the same shops, bosses and cards in v26, v27 and the main game; from the 28th v27 and main deal the new ones. A phone still on v26 that night would deal the old shops.
- A v26 run in progress, with Kickback, Fare, Lock-in, Edge, Gutter and Bench in the rack, opened the same in v27.
- The next pieces need their own first night: add a new set and date, don't move these.
- `play/game/backdrops/` is new: the release's own copy of each level's picture.

## 27 December, 21:00: Kickback, the wallpapers page
- Kickback's new pay is in `scoreAdv` (`KICKX`, `KICKCAP`), off in the league through `tnOldRules`. Clip `kick-2.mp4`; the old one stays for the league. Check: `node tools/backlog-pins/kick-test.js`.
- `wallpapers-page` is merged. The link then moved from the main menus to the Unlocks page (Josh). It shows only when Unlocks is opened from the main menu, so it never takes a player out of a run. The branch could not be deleted from this session (GitHub answered 403); Josh was told.

## 27 December, 19:30: Leadoff and Early bird too
- `open:3` and `open:4`, with their clips. All seven pieces are in, and their labs are off the labs page (still at their addresses).

## 27 December, evening: five of the seven pieces are in the game
- Picket fence, Captain, Banner, Last call and Overkill, put in once by `tools/backlog-pins/install.py`. The game file is now the source; `rules.py`, `fx.js` and `build.py` made the lab and won't run on the game again. Leadoff and Early bird are in the file with `gone:1`.
- They open with the second boss (Captain), third (Picket fence), fourth (Overkill), fifth (Banner) and sixth (Last call). `open:n` now works on gear too. Nothing else changed batch.
- `heldBack` keeps all of them out of a new player's first run, and out of the league until `TN_27FROM` is set. Banner and Last call are in `TN_OUT`: they can't do anything in the league. Six nights dealt the same before and after.
- What a game opens with (Banner, Early bird, and Lock-in too) has `open:1` on its effect and waits until the boss's card, the arrival and the shop are gone. Lock-in's used to play behind the boss's card.
- A separate review before the push found that Early bird and the Early close boss share the key `early`, so holding the pin back changed the league's bosses on some nights. `heldBack(k,1)` is for bosses. 120 nights and 200 runs of bosses now come out the same as before.
- Last call pays under every boss, and in Head to head against the Hares' final score (`climbAt(99)`): Josh, 19:15, overruling Claude's first version.
- The train waits for the ball's other bonuses, and the end of the game waits for the train (`nbWait`). Check: `node tools/backlog-pins/game-test.js`.

## 27 December, late afternoon: the seven new pieces' animations
- `tools/backlog-pins/fx.js`: one effect each, added over the game's `fxMoments` and `pinPose`. `build.py` puts it in the pieces' lab with the picked looks (`pixellab_picked.py`, run after `art.py`) and Overkill's gauge on the pay card. The game file isn't touched.
- Clips: `tools/pin-demos/film.js picket,captain,leadoff,early,banner,lastcall` and `tools/backlog-pins/film-pay.js`. Page: `animations.py`; checks: `animations-test.js` and the lab's `test.js`.
- For when they go in the game: Leadoff and Last call aren't in `npMoments`' list of bonuses that take turns, so on a ball with several they play at once with the first.

## 27 December, afternoon: the seven new pieces in PixelLab
- Two sheets, 20 generations, 200 left until 13 January. What was drawn by hand afterwards is in `assets/pixellab/backlog-pins/README.md`.
- Frames can be read exactly from the review window without downloading: `tools/backlog-pins/readshot.py`.

## 27 December, morning: the eight backlog pieces' lab
- `labs/backlog-pins/`, from `tools/backlog-pins/build.py`; `node tools/backlog-pins/test.js` checks every rule. The bot plays the same rules through `page.py`.
- A new gear needs an icon in `gicon` itself, not only in the PixelLab pictures: a saved shop is drawn before those load, and a gear with no drawn icon stopped the save from loading and lost the run. The lab lends Overkill the Tip jar's for that moment; it needs its own before it goes in the game.

## 27 December, after midnight: the bot tests and the Counter pin lab
- `tools/backlog-tests/` patches a copy of the page in memory; results in `docs/design/bot-tests-2026-12-26.md`. Set `PLAN.gut=false` in any bot test of whole games with `tools/tournament/engine.js`: the planner otherwise aims two or three gutters a game, so older whole-game tables made with it may carry that too.
- `labs/counter-pin/` is built from the game by `tools/counter-lab/build.py`; `node tools/counter-lab/test.js` checks it. The mark is `g.cmk`, a rack item, so it follows the pin when it comes back. The crest, The Magpies and the card's picture are stand-ins.

## 26 December, late: the settled small ones, and Lock-in
- **When the next friends release is built:** set `TN_OUTFROM` in the game file to the first league night after it. Until then the league keeps Edge, Gutter, Bench, the old Fare and the old Lock-in (`tnOldRules`), so main and friends deal the same night. `tools/release/build.js` warns while it is empty.
- Retired pins are `gone:1` in `PINS`; a run that holds one keeps it, and a saved shop swaps an unbought one for another of its tier.
- Fare: `farePay` and `fareCap`. The coin over a Fare on the lane used to show $1 more than it paid; fixed with it.
- Faster scoring is `quick()`: `qd` in `loop` is the clock for everything after the ball stops, and `egPlay` for the win and run-over cards. Never the needle, the ball or the last game.
- Last ten runs: `histAdd` from `progCommit`, key `advten-history`, in the save code and in Reset progress. A run left before Game 1 is won isn't kept; one left in the shop says the next game.
- Backdrops: `labs/first-run-guide/backdrops/`, one file a level, named with its contents; `BDNEED` asks for one, `lk.here` says it is drawn. After changing one, rename it to match, then `node tools/offline/site.js`.
- New clips `toll-2.mp4` and `lockin-2.mp4`: friends v26 plays its clips from the same folder, so the old two stay until it is rebuilt.
- Tests: `tools/settled-picks-test.js`, `tools/backdrops-test.js`. `tools/rack-fit-test.js` fails on pair cards at 553 high, before this change too.
- Lock-in in the bot, three 32s set up on purpose: the next game gains 115, where it was 87 at level 1 and 118 at level 3.

## 26 December, 21:50: friends v26
- Built from f38463f. A v25.1 player with a run in progress, three bosses beaten and records opened the same in v26, at the real address with a stand-in Sheet.
- `tools/release/films-later-test.js` needs the build's folder: `node tools/release/films-later-test.js play`. Without it the page is empty and it says run is not defined.

## 26 December, night: the view from above, and the small picture on cards
- `topFit` (called by `fit`): the view from above starts below whatever the bar cuts off, in steps of 13 rows, and draws the lane's length that much shorter. On a tall phone nothing is cut and it is as it was. `CAM.top.id` changes with the step because the floor's kept pictures are named by it.
- From above the magnifier stands past the red line, and so does its ✕ while it is open. In that view a touch on the aim ring now takes the ring; before, it took the bend diamond. The normal view's handles are untouched.
- `frKeepClear` skips a card that has faded (opacity 0): the game's opening card stays in place unseen and kept the magnifier hidden.
- `swatch` draws the whole pin, in the same 16px of the line as the old patch, so no card grew.
- `tools/top-view-test.js` covers all of it at five sizes. A fresh reviewer read the change; its three points are fixed.
- The league's script was redeployed as version 2 from Josh's Mac at 20:17. The board still answers and an empty list of runs is accepted.

## 26 December, night: one line per run
- `runLine` (called by `progCommit`) and `runSend` in the game, `runs` in `tools/league/Code.gs`, how it works in `tools/league/README.md`. It uses the league's Sheet and address, so there is one script to keep. The old script answers these posts with an error and writes nothing, so the game could go out first.
- `run.ps` counts a run's own offers and purchases beside `PROG.ps`; shop Undo restores it with the rest of the run. A run already going at the update has none and leaves no line.
- A save code loaded on a second phone part way through a run gives two lines for that run, under two phone numbers.
- In Settings, Save code and Reset progress now sit side by side, or the friends build ran past a 360x600 screen.
- The friends build's checks need the fonts at 5.3.1 (the build says so). At 6.0.0 `tools/offline/site-test.js` fails on the friends half with a NetworkError.

## 26 December, evening: the v26 round and the backlog picks
- The prize machine paints only when its picture changes (`restKey` in the machine's own script; 58% to 21% busy at a slowed processor). A new thing that moves there at rest has to be added to the key.
- The friends build's films are now `films-<version>.js`, asked for after load, tried again when they fail or hang; `TL_NEEDFILMS` is what a film waits on (`gfWait` in `tools/god/fight.js`).
- `sw.js` is named from the files it keeps: run `node tools/offline/site.js` when one changes (`npm test` checks).
- Round: `docs/playtests/2026-12-26-v26/`. Next round, tell each player to keep scripts in their own folder, and link `assets/` beside the frozen build or the clips fail.

## 26 December, evening: offline play and films later, for the next friends version
- `tools/offline/site.js` and `site-sw.js`. Page requests use `cache: no-cache`: the site lets a browser reuse a page for ten minutes, and that older copy could overwrite the newer kept one.
- The friends build now splits the films out unless `--films-whole`. While `films.js` is still arriving the game loop waits (`TL_HOLD`), or the end of the god fight asks for a film that isn't there.
- The league page asked for a night again at once after a failure, 5,754 times in eight seconds. `pull` waits 15 seconds and doubles.

## 26 December: the audit's fix list (friends v25)
Worked down `docs/design/audit-2026-12-26/FIX-LIST.md`. The game trace is identical to before (whole runs, both difficulties).
- **Layout, 60 times a second.** Three writes that never changed anything: `hidden` on the magnifier's button and picture, and `tallyDone` setting the score card's number on every frame once the card had gone. The last one caused it on the win card, the shop and the prize machine.
- **The lane rests** (`laneLive`, `LANEREST`): 15 paints a second while you aim and nothing moves. `stir` goes back to every frame for 400 ms after any touch or key.
- **The magnifier** (`drawSoft`): every frame while something moves, else four times a second and only if the lane's pixels, the view or a tag changed. Twice the density at most; the tag icons keep the size they had at three times.
- **Loops.** `frLoop` asks whether a card covers the magnifier's button only when a card, a line or the button changes (`frLook`). `tipZoomLoop` is a call now (`zoomMoved`). The Head to head timer is `h2hRun`, started by `startGame`.
- **Save code** (`SAVECODE`): keys carry the game's own names, so a code works between the game and friends. League nights already bowled on a phone are never undone by a code. An unfinished league run is not in it.
- **`navigator.storage.persist()`** is not asked in Firefox, which stops the player with a question.
- **Desktop.** The page opens itself in an iframe at a phone's shape and scales that, so no layout code had to learn about a wide window. Outside is `TL_FRAME`, inside sees it as `TL_OUT`. The address outside follows the one inside (`history.replaceState` is wrapped), or a reload would start a new run again from `?new=1`. Headless Chrome has no mouse unless told: see the `--blink-settings` line in `tools/desktop-test.js`.
- `document.activeElement.matches(':focus-visible')` turns true on a key press after a mouse click, so it can't tell a tabbed button from a clicked one. That made Space press the last clicked button; `TABBED` replaces it.
- A fresh reviewer read the change; its six points are fixed and in `tools/desktop-test.js`. The frame, keys and a throw also ran in WebKitGTK 2.52. Not tried: Firefox, real Safari, any phone.
- **Films after the first ball** (the list's last item) works as a build option on the branch `films-later`: `node tools/release/build.js vN --films-later`. A new player's page goes from 1.18 to 0.80 MB as sent. `tools/release/films-later-test.js` reloads at every film and fight screen with the file three seconds late. Not in friends v25.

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
