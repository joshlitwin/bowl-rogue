# Pin looks quiz, 13 December

The five new players (Dana, Rio, Walt, Priya, Kai) on the seven looks in `labs/pin-looks/`. Each look: a key of all the pins looked at once, then a ten-pin rack to name (two spots hold pairs) and four pairs to name, each half separately, then ease 1 to 5. Built by `node tools/pin-looks/quiz.js` (pictures at 4x, `answers.json`), scored by `node tools/pin-looks/score.js <answers.json> <reports…>`.

Still pictures only: nothing here tested real touch, a real phone screen or motion. Round 1 broke three looks (Today's pairs had no sprites, Type badge's key had no badges, Crest pins' badges were clipped); those three were redrawn and quizzed again with a new seed and new racks (round 2). Round 2 players had already seen every look once, so its numbers may run a little high.

## Scores, all seven

| Look | Singles | Pair halves | All | Ease | Round |
|---|---|---|---|---|---|
| Type badge beside the worth | 100% | 95% | 97% | 3.0 | 2 |
| Crest pins, worth on the belly | 88% | 88% | 88% | 2.8 | 2 |
| Rule picture as the head | 88% | 83% | 85% | 3.2 | 1 |
| Named headgear on white pins | 85% | 83% | 84% | 3.8 | 1 |
| Today's materials | 100% | 72% | 83% | 2.0 | 2 |
| Pins become their objects | 100% | 60% | 76% | 4.2 | 1 |
| Role colour, rule sign | 58% | 53% | 55% | 2.0 | 1 |

Per player: `scores-round1.md`, `scores-round2.md`.

## What the players said
- **Favourites:** Named headgear (Walt, Priya), Pins become their objects (Rio, Kai), Rule picture as the head (Dana). Priya puts Crest pins level with headgear for long play.
- **Least favourite, all five:** Today's materials. The loud bodies read; the cream, grey and pale-blue ones blur together, and in a pair the top pin is only a coloured neck.
- **The badge looks read best but please least:** a symbol beside the worth (or on the head) is read in the same glance as the number, and their pairs were the easiest of the quiz. The cost is about 45 symbols to learn, and badges crowd each other in the back two rows.
- **Pins become their objects:** named at first sight (TV is Channel, dice are Doubles), but the worst pairs (60%): two objects merged into one pin don't come apart.
- **Two ideas from the players:** Dana, Rule picture as the head plus a small symbol beside the worth. Priya, headgear-style pictures (real things) inside crest-style squares.
- **Pair split:** left/right reads as well as or better than top/bottom in every look but Rule picture as the head, where top/bottom wins. Splitting the pin's own body, as Today's does, reads worst.

Reports: `reports/<name>-round1.txt` and `-round2.txt` (round 1's lines for Today's, Type badge and Crest pins are void). Quiz pictures: `quiz1/`, `quiz2/`.
