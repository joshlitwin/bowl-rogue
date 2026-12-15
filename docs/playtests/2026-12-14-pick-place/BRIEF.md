# Playtest round, 14 December 2026, night: moving pins in the shop and at the prize counter

The same five new players try a new way of moving pieces (`labs/pick-place/`): tap a piece, tap where it goes, tap again to do it; words on your
pins say what a drop would do (Pair, Level up, Replace); dragging still works and drops under the thumb. Josh, 21:40–21:41: the prize counter "is
still very confusing … humans will be lost and the plus symbols etc are not clear"; "The whole pin drag and drop could use another refresh."
Harness: `docs/playtests/2026-12-11-grown/HARNESS.md`, except: **do not use `start`** (your browser is already open for you). Use `newrun` once to begin: the run opens straight at the
prize counter, right after you beat the first boss, with $22 and three special pins already on your rack (`node tools/pick-place/round.js` set this up).

## What to do
1. `node /home/claude/bowl-rogue/tools/grown-play.js <YOU> newrun`. You're at the prize counter: get a prize and put it on one of your pins.
2. Go on to the shop. Spend your money as your person would. Try at least once each thing you notice you can do (buy a pin, put a pin on one of
   your special pins, move one of your own pins, buy a piece from the glass case).
3. Before every move, write in your notes what you expect it to do; after, whether it did.
4. When you leave the shop (the button to start the next game), `stop` your browser.

## Your report (300-450 words, your own voice, citing screenshot numbers)
- How did you work out how to move a piece? Did you tap, drag, or both? Was anything about it unclear?
- Before each move, could you tell what would happen? List each move: what you expected, what happened.
- The words on your pins while a piece was picked (Pair, Level up, Replace, and anything else): what did you think each meant?
- Did anything happen that you didn't expect, or that you had to Undo?
- The prize counter: was it clear what to do from start to finish?
- Your top three changes.

Say plainly that nothing you did tested real touch input.
