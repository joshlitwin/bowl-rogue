# Round tutorial-check (29 December): is the first run still right?

An audit of every one of Dot's lines against the game at `4e3c39b`, and five new players on a frozen copy of it (`start phone`). Nothing in the game was changed. Mouse input through the play tool; nothing tested real touch. The players' running notes are in `reports/`; what they reported at the end is condensed here.

| Player | Games, all won | Frames left on each |
|---|---|---|
| Dana | first run 1 to 4, second run 1 to 3 | 0, 2, 5, 5; 4, 2, 5 |
| Kai | first run 1 to 4, second run 1 to 3 | 1, 2, 3, 6; 3, 5, 5 |
| Walt | first run 1 to 4, second run 1 to 3 | 4, 4, 1, 4; 3, 4, 4 |
| Rio | first run 1 to 7 | 2, 0, 2, 5, 5, 5, 4 |
| Priya | first run 1 to 7 | 5, 6, 6, 5, 6, 6, 6 |

35 games, 35 wins. On 20 December four of the five lost Game 1. They have all the time they want to aim, so this is no measure of how hard it is on a phone. All five would play again. Nobody lost, so the losing screen and its line were not seen.

## A fault
**After the guide, the later tips never come back.** The first-run flag (`FR.on`) is only turned off by "I've played before". For everyone who came in through the guide it stays on for good, so on every later run: the tips on cards (`mixOf`) never show, the tip about the limit of 32 never shows, the shop's tips never show, the lane tips show their pictures with no words, and Tips again brings none of it back. Checked in a browser on a fourth run, in the main game and in friends v32. The decision was "none in the first run", so `mixOf` should ask `frRun1()`. `tools/rules-lookup/tips-test.js` missed it because it sets the flag off by hand.

## Lines that are no longer right
| Where | She says | The game |
|---|---|---|
| First win card | "$1 for each frame you didn't need, up to $4" | $4 at the first alley only, then $5, $6, $7. Four players were paid $5 or more later. The card's own line, "at this alley", was put right on 26 December; hers was missed |
| Shop before the boss, Kickback | "it flies off hard and knocks other pins down" | Since 27 December those pins also score twice. Kickback is the pin she recommends against three of the four first bosses. All four who bought it on her word or read its card said she left out the best part |
| Gutter card against Gutter fine | "You get 0" | The same card shows −20 under it |
| First frame | "come back at the back when there's room" | With one or two down, 98% come back in the back row. With five to seven down, half do and a quarter land in the middle or nearer. Four players quoted it as wrong |
| Level up, Quick growth | "×4 each frame instead of ×3" | True, but the card under it says "not ×2" |

## What it never teaches
1. **Waiting.** All five found the plan themselves: leave a good pin to grow, take it at the line. Her lines say "Knock it down now". "Let a few grow" only comes when you're behind. Dana, Walt and Priya ignored her to win.
2. **The view from above.** Its button appears in Game 4 with no word. All five called it a big help with aiming, and all had played three games without it.
3. **Losing ends the run.** Never said. All five guessed.
4. **Gear.** None in the first run, then a glass case in the second with no word. None of the three who met it could say for sure what it is. The gear with a button on the lane has never been introduced either.
5. **A game's own rule** (Strike night, Soft line, Fresh wood, Late harvest), from Game 4. All five met them with no word from her, some after spending their money.
6. **Smaller:** the limit of 32 (only on special pins' cards); what a throw outside the green does; Reroll, and the money back on Replace; that from the second boss on the prize machine can hold gear (later runs only).

## Order and timing
- **The boss lesson can be skipped by accident.** Dana tapped Shop before it began, then met "helps against Pin quota" with no idea what that was.
- The preview button shows from about frame 3 of Game 1, a tap does nothing, and it is explained in Game 2. All five.
- "Good. Tap Pin quota when you're ready." comes after any buy, even with money left. Dana nearly left with $6.
- The gutter rule came after Dana's gutter, which came from the line sending her at a pin by the gutter.

## Broken
- From above, the magnifier's button covers the diamond when it is far right, and the diamond can't be dragged (Priya, Kai, Rio).
- With the magnifier open there is no needle bar, but THROW is live (Dana).
- "Look closer log" is in the main game's Menu (friends don't see it).
- A pair's card lists each pin's own numbers. Glass with Anchor says "up to 81" and "up to 32"; it grows ×3 and stops at 32.

## Still right
Aiming and THROW, one ball a frame, doubling, the red line, the gutter's lost frame, the strike line, all four first bosses' rules, the prize machine in the first run, levelling Slow and Quick growth, pairing. The red line line was the players' favourite, and "Watch it work" was called excellent twice.
