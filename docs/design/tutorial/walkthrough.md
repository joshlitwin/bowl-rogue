# The walkthrough (29 November 2026)

Josh, 21:47: "the tutorial sucks. We need a full tutorial walk through that explains the game and explains the shop." Research first, then the build:
- `docs/research/tutorial/audit.md`: what the game taught before (four visible tip lines, the throw instructions screen-reader only, the shop one line), ~40 concepts rated, gaps ranked.
- `docs/research/tutorial/roguelikes.md`: Balatro (fixed-seed tutorial inside run 1, one forced purchase, can't be replayed: the top complaint), Slay the Spire, Into the Breach, Inscryption, Ballionaire and others; a CHI 2012 study (tips shown just before a concept is needed beat a manual; blocking tutorials showed no benefit).
- `docs/research/tutorial/mobile-sports.md`: Golf Rival and Golf Clash (drag and timing needle), Marvel Snap's scripted first matches, NN/g on coach marks (one at a time, at the moment, little text), Material's gesture hints.

## What it is
Since 29 November, 22:39 it also runs for a first-time player on Play (no progress, no saved run, no tip seen): their real run, same fixed seed, key `advten-coach`, progress counts.

The cover's **Tutorial** button (`labs/advancing-ten-pin/?tutorial=1&new=1`) plays the first run with a coach: the screen dims around one thing, one short line says what it is, and it moves on when you do it (drag, tap READY, tap THROW, tap a pin, pick a power and fit it) or, for things only to look at, when you tap Next or anywhere. A ghost touch shows each drag and tap. Skip tour ends it; the Tutorial button starts it over. Saved in `advten-tut-coach`, so a reload resumes at the step it was on.

The run is fixed (`TUTSEED`, seed 12): Pin quota is level 1's boss, the plainest rule to meet first. The throw's feel is untouched: no wider green zone, no slower needle.

## The steps, in order
Ordered steps go one after another; a step whose moment has gone by is dropped unseen (logged `:late`), and if a whole screen goes by unseen (Shop tapped before the win card's steps) the coach moves on to the next screen's steps (`:missed`). Floating steps show once, whenever their moment comes.

| Step | When | Lit | Line | Moves on |
|---|---|---|---|---|
| goal | game 1, ball 1 | score bar | Score 70 to win this game. | Next |
| aim | ball 1 | aim ring (ghost drag) | Drag the ring to aim. | the ring moves |
| ready | ball 1 | READY | Tap READY. | READY |
| needle | ball 1, needle live | timing bar and THROW | Tap THROW while the needle is in the green. | the throw |
| advance | first advance (the first-time tip plays it slowly) | standing pins | Pins left standing advance a row and double in value. Fallen pins come back at the back. | back to aiming |
| score | ball 2 | score bar | Knocked-down pins score their value. Reach the target and the game ends early. | Next |
| bend | ball 2 | bend diamond (ghost drag) | Drag the diamond to curve the ball. | the bend changes, or a throw |
| peek | ball 2+ | standing pins | Tap a pin to see what it is worth. | a pin read |
| peekclose | a pin read | its card | Each pin shows its value. Tap the lane to close. | closed |
| start | ball 3+ | the ball (ghost drag) | Drag the ball to start from another spot. | the ball moves, or a throw |
| strike | ball 3+ | standing pins | Knock every pin down at once for a strike: that ball scores ×2. | Next |
| dots | ball 4+ | the game dots | A run is 12 games in four levels. The third game of each level is a boss. | Next |
| boss | ball 4+ | boss button | This level's boss. Tap it any time to read its rule. | Next |
| win | first win card, once its tally has played | pay rows | Winning pays cash. Each ball you didn't need pays $1 more. | Next |
| winnext | first win card | Shop button (ghost tap) | Spend it in the shop. | the shop |
| cash | first shop | cash | Your cash. Spend it between games. | Next |
| pows | first shop | powers | Powers go on your pins. Tap one to read it. | a power picked |
| fit | a power picked | your rack | Now tap a pin to buy it and fit it there. Each pin holds three. | bought |
| pins | first shop | pins | A new pin replaces one of yours and keeps that pin's powers. | Next |
| bosses | first shop | the four bosses | The run's four bosses. Tap one for its rule, and build for them. | Next |
| shopnext | first shop | next game | Next game when you're ready. | the lane |
| rack | game 2, ball 1 | Rack button | Your rack: every pin and power you own. Tap it any time. | Next |
| nextball | game 2, ball 2+ | Next button | Hold this to see where the pins will stand next ball. | held, or a throw |
| end | game 4, ball 1 | nothing | That's the game. Tap anything to read what it does. Good luck. | Next |
| redline (floating) | first pin on the front row, games 1-3 | the red line | A pin that passes the red line costs you its value. Knock the front row down. | Next |
| cond (floating) | the first game with a twist | its button | This game's twist. Tap to read it. | Next |
| intro (floating) | the boss card | its rule | Boss game. Its rule holds all game. | Next |
| claw (floating) | the prize counter | the cabinet | A free prize for beating the boss. Tap one, then Grab. | Grab |

While the coach runs, the first-time tips still play their lane pictures (the slowed advance, the red line's ghost) but their caption line is hidden, and the first shop's "Fit a power to a pin." line is not shown (it hid the bosses).

## Checks
- `node tools/coach-test.js`: on only in tutorial mode, the fixed run, Next and action steps, reload resumes, Skip, `&new=1` restarts, a skipped win card moves on to the shop, the shop's power-and-fit steps, line length.
- `node tools/coach-walk.js [w h]` (`OUT`, `GAMES`): plays the walkthrough in headless Chrome the way a player would (real mouse drags on the handles, READY and THROW with the needle in the green, button taps) and shoots every step. Run at 390x700 and 360x600 on 29 November: all 28 steps shown in order through game 4, nothing scrolls, no page errors.
- Not tested: real touch, iOS Safari, whether a person learns the drag and the needle from it (only Josh or real people can say).

## Not done yet (worth doing next)
- Balls, gear and Reroll aren't in a first run's shop, so they get no step; a one-beat coach mark the first time each opens on a later run would cover them.
- The audit's tip defects: `bossgo` lane previews for Pin quota, Flat rate and Cold lane; the silent `fx:` moments taking a ball's tip slot; `tools/tips-shots.js` stale.
- A one-screen picture How to Play reachable from Your rack (Balatro's top complaint was no way back to the lessons).
