# Fix list from the 26 December audit

For the agent working on Temperance Lanes on 26 December 2026. Josh asked for this page (10:33) after reading an audit of the game's performance and phone behaviour. Work down the list in order. Each item says what is wrong, what to do, and how to know it is done.

The full audit is a Claude doc: https://claude.ai/artifact/6KbehHtYS9ViU3ySDZRGVD. You do not need it; everything you need is here.

## What Josh decided

- **In scope today:** performance fixes, phone fixes, and a better desktop experience.
- **Not in scope:** gameplay and balance changes (the red line's cost, gear, pins nobody buys). The audit raised them; they wait for his picks. Do not start them.
- **Desktop means three things:** the game centred at phone width, art filling the space around it, and keyboard and mouse play.
- **Offline play:** build it in a lab only. Do not switch it on in the game or in friends.
- **Friends release:** you may build and send a new friends version today once the checks pass. This is his say-so for today's fixes only; the usual rule returns after.

## Rules that still apply

Everything in `CLAUDE.md` holds. The ones most likely to bite today:

- Do not change the throw's feel: handles, READY and THROW, the needle, the green zone, ball speed. Keyboard and mouse play must drive the same handles and the same needle, not a second way to throw.
- No scrolling on any screen. Check at 390x700 and 360x600.
- Minimal text. Any new player-facing line is a plain full sentence with no colon.
- After any change to the game file, run `node tools/version-stamp.js`, then `npm test`.
- None of these fixes should change how a game plays out. Save `tools/game-trace.js` output before you start and compare with `sh tools/game-check.sh DIR` after each item.
- Record what you did in `docs/HANDOFF.md`, keep `docs/BOARD.md` true, and put anything that needs his eye under "Waiting on Josh" with a link he can open.

## How the numbers were measured

`tools/audit/measure.py` plays the game in headless Chrome as a 390x700 phone at triple pixel density, with the processor slowed four times, and prints per-second figures for each screen. Run it before you start and after each performance item.

```
python3 -m http.server 8765        # from the repo root
python3 tools/audit/measure.py 4   # 4 = slowed four times, 1 = full speed
```

Baseline at commit `6aefeaa`, processor slowed four times:

| Screen | Frames a second | Main thread busy | Layout passes a second |
| --- | --- | --- | --- |
| Aiming, nothing moving | 61 | 28% | 0 |
| Ball rolling | 60 | 35% | 9 |
| Win card | 61 | 29% | 63 |
| Shop, untouched | 61 | 13% | 60 |
| Prize machine | 61 | 68% | 60 |
| Magnifier on | 12 | 100% | 0 |

These came from a cloud machine with no graphics chip. They rank screens against each other; they are not an iPhone's frame rate. Nothing in the audit was tested by touch on a real phone, so say the same in your report.

Line numbers below are for `labs/first-run-guide/index.html` at `6aefeaa`. Search by function name if the file has moved.

---

## 1. Protect saves

**Why first:** it is small, and friends' progress is at risk today. Every save, unlock and record lives only in `localStorage` (through `LSX`). Safari deletes a site's script-written storage after seven days of Safari use without a visit to the site. A game added to the home screen is exempt. A friend who plays in a Safari tab and takes a week off can come back to a new player's game.

**Do:**
1. Ask the browser to keep the data. Call `navigator.storage.persist()` once, after the first real touch, where the function exists. Ignore the answer; never show an error.
2. Know whether the game is running from the home screen: `matchMedia('(display-mode: standalone)').matches || navigator.standalone`. The game checks neither today.
3. In a browser tab on a phone, show a one-time note that adding the game to the home screen keeps progress safe. Once, dismissible, never during a throw, never in a new player's first run. Josh has not seen wording; write one plain sentence and list it under "Waiting on Josh".
4. Add a save code in Settings: Copy gives the player their progress and current run as text; Paste takes one back, after one confirmation. It must refuse text that does not parse and leave the existing save untouched. Cover it with a test beside `tools/save-carry-test.js`: export, clear, import, same progress and same run.

**Done when:** the test passes, Settings still fits at 360x600 with no scrolling, and a code copied from friends (`tl-play-` keys) can be pasted into the main game (`advten-` keys) and the other way.

## 2. Keep the screen awake during the films and the god fight

**Why:** the game never requests a wake lock. The opening film runs 48 seconds and the ending 27 with no touches. An iPhone set to lock after 30 seconds dims partway through his favourite moment in the game.

**Do:** request `navigator.wakeLock.request('screen')` when a film, an arrival cutscene or the god fight begins, and release it when it ends. A lock is dropped whenever the page is hidden, so request it again on `visibilitychange` if one of those is still up. Wrap every call in try/catch; older browsers have no such function and must behave exactly as now. Do not hold a lock during ordinary play.

**Done when:** a small test shows a request at the start of the opening film and a release at its end, and `npm test` is unchanged under jsdom, where the function is missing.

## 3. The magnifier redraws everything on every frame

**Why:** this is the one screen that is actually slow: 12 frames a second with the processor slowed, and the main thread 100% busy even at full speed.

**Where:** `drawSoft` (about line 9626) and the loop just under it (about 9641). On every frame while the magnifier is open it copies the lane's pixels out with `getImageData`, runs `scale2x` twice, builds a new image, smooths it up to a canvas at up to triple pixel density, and redraws every pin tag with `measureText`.

**Do:**
1. Redraw only when the picture would differ. While aiming with no drag, no pops, no effects and the same view, the last frame is still right. A cheap key (the mode, the view rectangle, each pin's position, value and state, the ball, the three handles, whether any effect is live) compared each frame is enough. The backdrop's lights animate; decide whether the magnifier needs them live, and if it does, refresh a few times a second instead of sixty.
2. Cap that canvas at double pixel density (`Math.min(2, devicePixelRatio)`); it is 3 today.
3. Reuse the buffers. `scale2x` allocates a new `Uint32Array` on each call and `drawSoft` a new `ImageData` on each frame. Keep them and reallocate only when the size changes.

**Done when:** with the magnifier open and nothing moving, main thread busy is under 15% at full speed, and `npm run shots` shows the magnifier picture unchanged (or changed only by the density cap; if so, show Josh a before and after).

## 4. Stop the work the game does while nothing is happening

**Why:** frame rate is fine, but a phone held while its owner thinks is burning battery. His log shows a median of 6.3 seconds between balls.

**4a. The always-on loops.** These run on every frame for every player for the whole session: `frLoop` (about 1688), `tipZoomLoop` (8654), `guideLoop` (9353), the magnifier button's loop (9492) and the magnifier picture's loop (9641), beside the main `loop` (8601). A `setInterval` at about 2329 redraws the Head to head card every 120 ms whether or not that boss is on the lane.
- `frLoop` belongs to a new player's first run. Through `frKeepClear` it calls `getComputedStyle` and `getBoundingClientRect` five times a frame while aiming, for everyone, forever. Run it only while the first run or the guide is on, and move the "is the magnifier button covered" check to the moments that can change the answer (a card shown or hidden, a resize).
- `tipZoomLoop` and the magnifier button's `place()` read a rectangle every frame to notice the button moving. A `ResizeObserver`, or a check when the layout actually changes, does the same job.
- `guideLoop` toggles four class names every frame. Skip it when the guide is off, and write a class only when its value changes.
- The Head to head timer should start with that boss and stop with it.

**4b. The shop, the win card and the prize machine each force about 60 layout passes a second while idle.** The audit did not trace which line. Find it first (a Performance recording shows a repeating style and layout pair; wrapping `getBoundingClientRect` to log its callers for a second also works), then fix the cause. The usual shape is a style written and a size read in the same frame, every frame.

**4c. The lane repaints at full rate while aiming.** In `loop`, when the mode is `aim` and there is no drag, no pops, no effects, no toast fading and no stage change, draw the lane at about 15 frames a second. Input must still feel instant: any pointer event, and the needle once READY is pressed, go straight back to every frame. In the same loop, `toastEl.style.opacity` and two `classList.toggle` calls are written every frame; write them only on change.

**Done when:** `measure.py` shows layout passes at or near 0 on the shop, win card and prize machine; main thread busy while aiming is under half the baseline; the needle and the handles feel exactly as before (this one needs Josh's thumb, so list it for him); the game trace is identical.

## 5. Smaller phone fixes

Each is independent. Do them in this order and stop wherever the day runs out.

1. **Page title.** The main game's `<title>` is still "First run: the guide reveals the game · Temperance Lanes". Make it "Temperance Lanes", as friends already is.
2. **Pull to refresh.** Only the shop sets `overscroll-behavior:none`. Put it on `html` and `body` so a downward drag that starts on the score area or a sheet cannot reload the page.
3. **Touch targets.** Three buttons are well under 44 pixels: `#camBtn` (32 by 20), `#bossBtn` (30 by 26), and the ball button on the rack sheet, `.ballb` (26 by 26). Keep the drawn size and widen the touch area with padding or a pseudo-element, the way Replace was fixed on 25 December. Check that no enlarged area overlaps a neighbour.
4. **A sideways phone.** At 844 by 390 the lane is about 200 pixels wide in an empty screen. On a touch device in landscape with little height, show a card asking the player to turn the phone. This must not appear on a desktop window, which item 6 handles.
5. **Reduced motion.** Nine animations honour `prefers-reduced-motion`. The films and arrivals do not. Leave the films alone (he calls the opening perfect), but make sure Skip is reachable at once for anyone with the setting on.

## 6. Desktop: centred, framed, playable with keys and mouse

**Why:** on a wide window nothing caps the width. READY stretches across the whole screen while the lane stays narrow.

**6a. Centre the game at phone width.** Cap the game at about 480 pixels wide and centre it, for every screen: the lane, sheets, the shop, the prize machine, the win card, the films and the god fight. Some fixed-position pieces are already written against `min(100vw,480px)` (see `#k3her`), so follow that. Scale to fit the height so a tall monitor gets a bigger game, not a taller empty one. Check 1280x720, 1440x900 and 1920x1080, and that 390x700 and 360x600 are pixel-for-pixel what they were (`node tools/game-shots.js DIR` before and after, then `node tools/game-shots.js --diff DIR_A DIR_B`).

**6b. Art around the game.** Fill the space either side so the game does not sit in a black void. Josh chose "art around the game" but has not seen a design, and he settles look questions by looking. Build two or three takes he can open on his laptop and put the choice under "Waiting on Josh". Starting points that use what exists: the level's own backdrop carried out to the sides and dimmed; the neighbouring lanes continued; a plain dark wall with the alley's name. Keep it quiet: no cute art, no effect clutter, nothing that moves enough to pull the eye off the lane. It must follow the level's look as the run goes on and cost nothing while idle (see item 4).

**6c. Keyboard and mouse.**
- Mouse: the drag handles already use pointer events, so check they feel right with a mouse and fix what does not. Add hover: resting the pointer on a pin shows what a tap shows, and on a shop piece its card. Hover must never replace a tap on touch screens.
- Keyboard, while aiming: Left and Right move the selected handle, Tab or Up and Down change which handle is selected (ball, bend, aim ring) with a visible mark on it, Shift for fine steps, Space or Enter for READY and again for THROW, Escape for the way back that × gives. Hold N for the Next preview, the same hold-only rule as the button. M opens the magnifier.
- Elsewhere: Enter for the main button on a card (Next, Tap to continue, Game N), Escape to close a sheet. The shop can stay mouse-only today.
- The needle's timing with Space must be the same test as with a thumb. Do not add aim assists, key repeat that outruns a drag, or anything else that makes one input stronger than another.
- Show the keys once on a desktop, small and dismissible. Nothing about keys ever shows on a phone.

**Done when:** a whole game can be played with keys alone and with a mouse alone, the trace test still passes, and the phone screenshots are unchanged.

## 7. Offline play, in a lab only

Build `labs/offline/` as a copy of the game with a service worker and tell Josh how to try it. Do not register a service worker from the game, the cover or `play/`.

- Cache the page, the fonts and the icons. The main game loads Fugaz One and Jost from Google; the friends build already carries its own copies in `play/fonts/`, so use those.
- The danger is a player stuck on an old version. The game already checks `version.json` and offers a "New version ready" button; that flow must still work and must end with the new page actually loaded. Use network-first for the page with the cache as the fallback, a versioned cache name, and delete old caches on activate.
- Write down in the lab's notes how to switch it off for everyone if it goes wrong (a worker that unregisters itself and clears its caches), and test that path.
- Keep scope tight so one lab's worker can never control another page on the site.

**Done when:** the lab opens with the network off, a new version shows up after one reload with the network on, and the kill switch has been tried. Then it waits for Josh.

## 8. If there is time: load the films after the first ball

The page is 2.69 MB (1.16 MB as sent). The god fight (`#godart`, `#godfilms`, 414 KB) and the arrivals and visits (`#arrivals`, 403 KB) are 30% of it, and a new player downloads and parses all of it before throwing once.

The main game keeps its one-file rule. The friends release already has a build step (`tools/release/build.js`), so it could write those blocks to separate files and fetch them once game 1 is under way. This is the riskiest item on the page: the god fight can follow any win, saves made mid-film (`godopen`, `godend`) must reload, and `loadRun` runs before the later scripts (see the 24 December handoff note about the eye). Do it on a branch, prove that a reload at every film and fight screen works with a slow network, and leave it out of today's friends build unless it is clearly solid.

---

## Sending to friends

One friends build at the end of the day, not one per item.

- Include items 1 to 6 as far as they are finished and checked. Never item 7. Item 8 only if proven.
- Before building: `npm test`, `npm run first-run`, `npm run release-check`, and `measure.py` against the friends page.
- Leave out anything waiting on his eye where a wrong guess would be seen by friends: the art around the game (6b) ships only after he picks, and the home screen note (item 1, step 3) only after he has read the sentence.
- Changelog lines are short plain sentences about what a player will notice. Most of this list is invisible; say so in one line and do not list internals.
- Tell Josh what went in, what did not, and what is waiting on him, with links.

## What to tell Josh at the end

- Which items are done, with the before and after numbers from `measure.py`.
- What needs his thumb on a real phone: the throw's feel after 4c, the touch targets, the wake lock during the opening film, the sideways card.
- What needs his eye: the art takes for desktop, the home screen sentence, the offline lab.
- Anything you chose yourself, named as your choice.
