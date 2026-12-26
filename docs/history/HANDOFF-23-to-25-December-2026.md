# Handoff notes moved off docs/HANDOFF.md on 26 December 2026

Newest first, as they were.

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
