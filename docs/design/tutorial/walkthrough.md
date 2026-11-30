# The walkthrough (29 November 2026)

Josh, 21:47: "the tutorial sucks. We need a full tutorial walk through that explains the game and explains the shop." Research first, then the build:
- `docs/research/tutorial/audit.md`: what the game taught before (four visible tip lines, the throw instructions screen-reader only, the shop one line), ~40 concepts rated, gaps ranked.
- `docs/research/tutorial/roguelikes.md`: Balatro (fixed-seed tutorial inside run 1, one forced purchase, can't be replayed: the top complaint), Slay the Spire, Into the Breach, Inscryption, Ballionaire and others; a CHI 2012 study (tips shown just before a concept is needed beat a manual; blocking tutorials showed no benefit).
- `docs/research/tutorial/mobile-sports.md`: Golf Rival and Golf Clash (drag and timing needle), Marvel Snap's scripted first matches, NN/g on coach marks (one at a time, at the moment, little text), Material's gesture hints.

## What it is
Since 29 November, 22:39 it also runs for a first-time player on Play (no progress, no saved run, no tip seen): their real run, same fixed seed, key `advten-coach`, progress counts.

The cover's **Tutorial** button (`labs/advancing-ten-pin/?tutorial=1&new=1`) plays the first run with a coach: the screen dims around one thing, one short line says what it is, and it moves on when you do it (drag, tap READY, tap THROW, tap a pin, pick a power and fit it) or, for things only to look at, when you tap Next or anywhere. A ghost touch shows each drag and tap. Skip tour ends it; the Tutorial button starts it over. Saved in `advten-tut-coach`, so a reload resumes at the step it was on.

The run is fixed (`TUTSEED`, seed 12): Pin quota is level 1's boss, the plainest rule to meet first. The throw's feel is untouched: no wider green zone, no slower needle.

## The steps, in order (revised 29 November late, after the walkthrough playtest: `docs/playtests/2026-11-29-walkthrough.md`)
Ordered steps go one after another; a step whose moment has gone by is dropped unseen (`:late`), and if a whole screen goes by unseen the coach moves on to the next screen's steps (`:missed`). Floating steps show once, whenever their moment comes. A read-it step (tapit) lets the tap through to what it points at, so the card opens, and that tap moves the tour on; Next is there too.

| Step | When | Lit | Line | Moves on |
|---|---|---|---|---|
| goal | game 1, ball 1 | score bar | Reach 70 to win this game. You get up to 10 balls, one each. | Next |
| aim | ball 1 | aim ring (ghost drag) | Drag the ring to aim. | the ring moves |
| ready | ball 1 | READY | Tap READY. | READY |
| needle | ball 1, needle live | timing bar and THROW | Tap THROW while the needle is in the green. | the throw |
| advance | the first advance (played slowly), held | standing pins | Pins you miss stay up. Each ball they advance a row and double. Fallen pins come back at the back. | Next |
| redline | ball 2 | the red line | A pin that crosses the red line costs you its value. A red number crosses next ball. | Next |
| score | ball 2 | score bar | Knock pins down to score their value. Reach the target and the game ends early. | Next |
| bend | ball 2+ | bend diamond (ghost drag) | Drag the diamond to curve the ball. | the bend changes, or a throw |
| peek | ball 3+ | standing pins | Tap a pin to read it. You can tap almost anything to read it. | a pin read |
| peekclose | a pin read | its card | The three empty boxes hold powers, bought in the shop. Tap the lane to close. | closed |
| start | ball 3+ | the ball (ghost drag) | Drag the ball to start from another spot. | the ball moves, or a throw |
| strike | ball 4+ | standing pins | Knock every pin down at once for a strike: that ball scores ×2. | Next |
| track | first win card, after its tally | the level track | A run is 12 games. Every third is a boss. Lose a game and the run is over. | Next |
| winnext | first win card | Shop button (ghost tap) | Spend your winnings in the shop. | the shop |
| pows | first shop | powers | Powers go on your pins. Tap one to read it. | a power picked |
| fit | a power picked | your rack | Tap one of your pins to buy the power and fit it there. Each pin holds three. | bought |
| pins | first shop | pins | A new pin replaces one of yours and keeps its powers. Tap one to read it. | a pin tapped (tapit), or Next |
| bosses | first shop | the four bosses | The run's four bosses. Tap one to see its rule and what it's hard on. | a boss tapped (tapit), or Next |
| shopnext | first shop | next game | Next game when you're ready. | the lane |
| cond | game 2 (after the start card) | the twist button | Most games have a twist. Tap it any time to read it again. | tapped (tapit), or Next |
| rack | game 2 | Rack button | Your rack: every pin and power you own. | tapped (tapit), or Next |
| nextball | game 2, ball 2+ | Next button | Hold this to see where the pins will stand next ball. | held, or a throw |
| end | game 4 (after the start card) | nothing | That's the tour. Tap anything to read what it does. Good luck. | Next |
| intro (floating) | the boss card | its rule | Boss game: this rule holds all game. | Next |
| claw (floating) | the prize counter | the cabinet | A free prize. Tap one, then Grab. Shake swaps all three, once. | Grab |
| over (floating, last) | Run over | New run | Lose a game and the run ends. Start a new run from here. | Next; the tour ends |

While the coach runs, the first-time tips still play their lane pictures (the slowed advance, the red line's ghost) but their caption line is hidden, and the first shop's "Fit a power to a pin." line is not shown (it hid the bosses).

## Checks
- `node tools/coach-test.js`: on only in tutorial mode, the fixed run, Next and action steps, reload resumes, Skip, `&new=1` restarts, a skipped win card moves on to the shop, the shop's power-and-fit steps, line length.
- `node tools/coach-walk.js [w h]` (`OUT`, `GAMES`): plays the walkthrough in headless Chrome the way a player would (real mouse drags on the handles, READY and THROW with the needle in the green, button taps) and shoots every step. Run at 390x700 and 360x600 on 29 November: all steps shown in order through game 4 (25 after the revision), nothing scrolls, no page errors.
- Not tested: real touch, iOS Safari, whether a person learns the drag and the needle from it (only Josh or real people can say).

## Not done yet (worth doing next)
- Balls, gear and Reroll aren't in a first run's shop, so they get no step; a one-beat coach mark the first time each opens on a later run would cover them.
- The audit's tip defects: `bossgo` lane previews for Pin quota, Flat rate and Cold lane; the silent `fx:` moments taking a ball's tip slot; `tools/tips-shots.js` stale.
- A one-screen picture How to Play reachable from Your rack (Balatro's top complaint was no way back to the lessons).
