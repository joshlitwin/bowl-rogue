# Shop re-test after the fixes (5 December, evening)

The same five kinds of player as the afternoon round, as fresh agents, ran the same seven tasks and quiz on the fixed shop (uncommitted working tree after `docs/design/shop-fixes-dec5.md`). Harness: `tools/shop-play.js`. Real touch was not tested. Reports: `nadia2.md`, `owen2.md`, `lorraine2.md`, `ines2.md`, `kai2.md`.

## Better than the afternoon
- **Replacing a pin:** every player read the preview correctly before paying ("Huddle replaces a plain pin · Keeps Spark", "Replace $4"), and it told the truth.
- **Power actions:** with the power named ("Move Head start $1", "Sell Spark +$3"), nobody mistook Move or Sell for acting on the pin.
- **Moving a pin:** the drag swap was found in 1 to 2 tries. Lorraine found it from the "Drag to move the pin" hint.
- **Unchanged:** the ball is in hand straight away, and Reroll took one tap. Quiz: Q8 and Q10 are still "don't know" for all five, since the tasks don't reach them.

## Still wrong
1. **Level up is hard to start** (all five: 4, 4, 4, 9 and 11 tries). Tapping your own pin offers only Move and Sell; the way in is picking the shop copy first. No card says what levelling up is or that a copy does it.
2. **A bare plain pin is replaced in one tap**, with no preview (by design in the fix round). Ines aimed at the level-up arrow and bought the Runner straight into the spot beside it, replacing a pin she'd never read. No undo.
3. **Sell is the only action with no confirm** (Kai, Lorraine, Owen), and it sits right beside Move.
4. **Rising prices still surprise:** Move goes from $1 to $2 and Reroll from $2 to $3, and players only see it after paying (all five).
5. **The replace preview doesn't say the level goes** when it replaces a levelled pin (Owen wouldn't risk his L2 Runner).
6. **The × on a picked shop item didn't cancel it** (Owen, screenshots 004–006): the shop stayed dimmed until he tapped the item again. A bug.
7. **Lane, after the shop:** "Rent +5" on every ball, and the red crossing costs, meant nothing to players who hadn't taken the tour (all five). This is expected for a game-5 drop-in, but nothing reminds them.

## Not a regression
Four players scored below zero in game 5, knocking about one pin a ball. The same happened in the afternoon round on the old build: Owen was at 6/135 after four balls. On the same seeds, the old and new game files score alike in a jsdom check (`/tmp/ta/g5check.js`). The agents were throwing down the middle of a rack that had already advanced.
