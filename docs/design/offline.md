# Offline play (a lab, 26 December 2026)

Josh, 26 December: build it in a lab only. `labs/offline/` is the game with a service worker, its own saves (`advten-off-…`) and the fonts from `play/fonts/`. The game, the cover and `play/` register nothing.

## Trying it
1. Open https://joshlitwin.github.io/bowl-rogue/labs/offline/ with a signal and wait for "The game is on this phone now." (once per phone, a few seconds after the page).
2. Turn on airplane mode, close the page and open it again. The run is where it was.
3. To try it from the home screen, add the lab to the home screen, open it from there once with a signal, then go to airplane mode. The home screen keeps its own copy.

## How it works
- The page comes from the network whenever there is one. The kept copy opens only when there is no signal, or none that answers within six seconds. So a new version is there after one reload, and New version ready still ends on the new page.
- `version.json` always goes to the network. Fonts and icons come from the kept copy.
- Each version keeps its own store, named with the page's build, and clears the older ones.
- The worker sits in `labs/offline/` and can control nothing outside it.

## Switching it off for everyone
1. `node tools/offline/build.js --off`, commit, push. The page stops registering, and `sw.js` becomes a worker whose only job is to clear what was kept and remove itself.
2. A phone picks that up the next time it opens the page with a signal. A phone that never comes back online keeps the old copy until it does.
3. Leave `sw.js` in place for good. Deleting the file is the slower way out, since a browser may keep the old worker for a while when the file is missing.

`node tools/offline/test.js` tries all of this, the switch included, in headless Chrome with the server gone. It was not tried on an iPhone.

## Before it goes into the game
- Rebuild the lab after any change to the game (`node tools/offline/build.js`). In the friends release the same file would sit in `play/game/` and the cover would need its own.
- Safari clears a site's kept copy along with its saves after seven days of use without a visit, unless the game is on the home screen.
