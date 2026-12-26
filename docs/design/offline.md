# Offline play

In the game since 26 December 2026 (Josh, after trying the lab: "Offline play yes").

- **Main game**: `sw.js` at the root keeps the cover, the game, the fonts and the icons. Written by `node tools/offline/site.js`; its store is named from the kept files' contents, so run it again when one of them changes (`npm test` says so). The pages are kept again on every visit, and only if they are ours, so a wifi sign-in page never takes the game's place.
- **Friends**: `play/sw.js`, written by `tools/release/build.js` with each version. It keeps its own cover, game, films and fonts.
- Pages come from the network whenever there is one, checked with the site each time, so a new version shows on the next visit. The kept copy opens only with no signal, or when nothing answers in six seconds. A page that starts arriving and then dies is not rescued; the next try opens the kept one. `version.json` and `release.json` always go to the network.
- The game registers the worker (the OFFLINE block), a few seconds after loading, and for a new player only after the first throw. A lab never registers one. Tests set `TL_SWTEST`, since nothing is registered on localhost otherwise.
- The root worker covers the whole site by its place, but it only answers for the files on its list; labs and other pages pass straight through.

## Switching it off for everyone
`node tools/offline/site.js --off`, commit, push. Both workers become one that clears what was kept and removes itself, the next time a phone opens the page with a signal. Saves are not touched. It takes two visits: the first still gets the old worker. One that never answers at all may hold on until the browser is closed (tried 26 December; the one in use always answers). Leave the files in place; deleting them is slower. To switch on again, run it without `--off` and build friends again.

`node tools/offline/site-test.js` tries all of it with the server gone.

## The lab it came from
`labs/offline/` is the game with a service worker, its own saves (`advten-off-…`) and the fonts from `play/fonts/`.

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
