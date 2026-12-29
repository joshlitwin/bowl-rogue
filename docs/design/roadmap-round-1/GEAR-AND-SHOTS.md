# Gear you use, and achievements: the round behind `labs/gear-and-shots-picks/`
28 December 2026. Digest of two reports. Nothing here was played, bot-tested or tried by touch. Prices and limits are guesses.

## Gear, for whoever builds it
- **One spot by the lane.** Brake's 46px button, right of THROW. With one piece it works as Brake does; with two or three it shows the last used and opens a row of pictures. At 360 wide a button each won't fit. One piece a frame. As built (28 December) there is no limit on how many you own: all four fit in the list at 360x600. Nothing is spent until the throw.
- **Tapping pins:** usable pins light up, THROW dims, a tap picks the pin instead of opening its card. Biggest unknown: whether a finger can pick a small back-row pin. Test on Josh's phone before any art.
- **Brake is off on a game's last ball.** Coin heater isn't: it grows the pins before the throw, so the last ball is its strongest use. No bot has priced that yet.
- **Trade places** ($7): bot it with Tall and Foul line first; a 16 sent to the back row can grow several more frames. The shop's rack swap already uses the words.
- **Rerack** ($6): pins keep their row and the usual spacing. Re-spot is the near neighbour.
- **Rain check** ($5): changes one entry in `run.bosses`; clears Undo and saves at once; never a boss already in the run; the first boss draws from the four milder ones.
- **Twine** ($8): the String pin's pull-down code. **Insurance** ($7): up to 48, nothing if the ball knocks nothing down. **Timeout** ($7): Early close and Short line have no natural "off". **Wedges** ($6): `wedges`, lab only; one hold stops the whole column behind it. **Coin heater** ($5). **Loaner** ($8): not Forfeit, Rake, Burner, Prospect, Lock-in or Last call. **Special order** ($6).
- Left off the page: Dead ball (take back a ball), because it softens the gutter ball Josh wanted to hurt.
- The league has no gear.

## Shots and deeds, for whoever builds them
- **Two hooks:** `resolve()` before `g.frame` moves on, and `endGame()`. On a game's last ball `st` is null, so read `fell`, `left` and `r`. Keep what is earned in `PROG` the moment it happens, as `progMark` does. Not in the Tutorial, build attempts or forced-alley runs.
- **Leaves:** slide the group so its back row is 0, try the mirror image, compare the exact spots, ignore Duckpin's small pins. The other pins come back before the next ball, so converting means every pin of the leave falls on the next ball. Keep it in `g.leave` and in the save. Call a split only when it is converted.
- **How often** (872 logged balls replayed, and 20,000 simulated first balls): 7-10 0.39% of first balls, Big four 0.21%, Greek church 0.14%, Baby split 0.77%. Bucket, washout, 5-7-10, dime store 0.03% or less, so left out.
- **Shapes** (column, row from the back): 7-10 `-3,0 3,0`; Big four `-2,1 2,1 -3,0 3,0`; Baby split `-1,2 -3,0` and its mirror; Greek church 4-6-7-9-10 or 4-6-7-8-10.
- **Strikes in a row** come through Re-spot, which puts the ten back on their spots.
- **Accidents in a first run:** hold the call until the guided run is over.
- **Late pins** (Prospect, Last call, Rake, Relay, Piggy bank): keep a deed dark until its pin has opened.
- **Test before shipping:** whether reloading mid-roll lets someone retry a shot.
- Left off: Tapped, Clothesline and Field goal (common, by accident), Three in the mitt and Twelfth frame (reward playing badly), Passed all the way down, Both halves pay, Brake then break, Nobody home.
