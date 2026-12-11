# Grown pins: the guided first run (11 December, evening)

Josh's answers (17:41): **locked** (each step waits until you do it), and **inside the run** (the first game of your real run, not a separate practice lane).

Built in `labs/grown-pins/index.html` (the `GS` steps and `guideStep`, after the old walkthrough's code). It replaces nothing: the first-time tips (`tutorial.md`) still teach whatever the guide doesn't.

## Who gets it
- A first-time player: no progress, no saved run, no tip ever seen. Their real first run is the guided one, on the fixed seed, and it counts toward progress.
- The cover's **Tutorial** button (`?tutorial=1&new=1`) plays it again from the start.
- `?guide=on` starts it. `?guide=off` never does. A build attempt and a driven browser (the bots) never get it unasked.
- Kept in `advten-grown-guide` (`advten-grown-tut-guide` for the Tutorial), so a reload carries on where it was. **Skip** on any box ends it.

## Locked
- One box at a time. The screen dims around one spot, and only that spot takes a touch. Everything else is behind a clear blocker with a hole cut for each lit spot.
- A drag that starts in the hole keeps going wherever the finger goes. The canvas and the counter capture the pointer.
- A read step takes no touch but its **Next** button (and Skip).
- Between boxes the game is free. A box never pops up under a finger that is still down.

## The steps
Each step waits for its moment, so a strike on ball 1, a gutter or a lost game don't break the order.

| Step | When | Words | Lit, and what moves it on |
|---|---|---|---|
| goal | Game 1, ball 1 (the "Game 1" card gives way to it) | "Score 60 in 10 frames to win." | The score bar · Next |
| aim | Then | "Drag the ring to aim." | The ring, with a ghost hand · the ring moved |
| ready | Then | "Tap READY." | READY · tapped |
| throw | Then | "Tap THROW while the needle is in the green." | The needle and THROW · the throw |
| score | The first ball that scores, once its card's count has landed. **The advance waits.** | "Each pin you knock down scores the number over it." | The score card · Next |
| strike | The first strike, as the rack comes back. **Held** with the ×2s on the pins. | "Strike! Every pin comes back worth 2." | The pins · Next |
| advance | The first advance with pins left standing. **Held** once they have moved and their numbers doubled, the ×2s showing. | "Pins left standing advance a row and double." | The pins · Next |
| redline | The first aim with a pin worth more than 1 on the red-line row | "This pin crosses the red line next frame. Knock it down, or lose its worth." ("These pins… their worth" for several) | Each such pin · Next |
| bend | Ball 2 on | "Drag the diamond to curve the ball." | The diamond, ghost hand · moved |
| start | Ball 3 on | "Drag the ball to start from another spot." | The ball, ghost hand · moved |
| strikeTell | Game 1, ball 5, if no strike has come yet | "Knock every pin down at once for a strike. They all come back worth 2." | The pins · Next |
| track | The win card, once its tally has played | "Your run is 12 games. Lose one and the run ends." | The level track · Next |
| winnext | Then | "Spend your winnings in the shop." | Shop · tapped |
| buy | The first shop | "Drag this pin onto one of yours to buy it." | A Slow pin and your rack, ghost drag · a Slow pin bought |
| level | When you can afford the second Slow pin (shop 1, or shop 2) | "Drop the same pin on it: it levels up." | That pin and your Slow pin · Slow at L2 |
| pair | The next shop you can afford it | "Drop a different pin on it: it keeps both rules." | A Quick growth pin and your Slow pin · paired |
| peek | Game 2 on, a pin with a rule standing | "Tap your Slow pin to see what it does." | That pin · its card open |
| hold | Then, ball 2 on | "Hold this to see where the pins will stand next frame." | Next · held |
| over | Run over, while the guide runs | "Start a new run. The tour picks up where it left off." | New run · tapped |

- The guide ends once every step but score, strike and strikeTell is done, or at game 7 whatever is left.
- A step whose moment went by for good (game 1's throw steps after ball 1, the win card after the shop) is dropped unseen.
- Each step done marks its first-time tip as seen (worth, strike, advance, red line, controls, the shop's buy, level and pair, "Tap a pin"), so the tip doesn't say it again.

## The stacked counter
While the guide runs, the counter is set up:
- **Until the buy:** two Slow pins ($3 each) among the five.
- **Until the level-up:** one Slow pin.
- **Until the pair:** one Quick growth pin ($4).

Game 1 pays at least $5. So the buy always fits. The level-up fits in shop 1 when you finish with a frame or more to spare ($6). Otherwise it waits for shop 2, where the pair also fits.

The pair is Slow + Quick growth: a pin that advances every second frame and triples. It shows a growth plan.

## Changed from the plan put to Josh
- **No staged small rack for the strike.** Knocked-down pins come back every frame, so the board stays near ten pins and a small rack never comes up in play; making one would mean pins that don't exist in a real game. The strike is taught when it happens (held on the ×2s), and told at ball 5 if it hasn't.
- **Ball 3's red line** comes whenever a pin worth more than 1 reaches the red-line row. That is usually ball 2, because the head pin starts one row from it.

## Around it
- The tips' lane lines stay hidden while the guide runs. Their pictures still play (the ×2s, the red-line ghost).
- The shop's tips wait until the guide is over; they then teach merge, replace and the prize.
- Game 1's pause: the advance after a ball waits while its box is up (`guideCap` in `stepAnim`).

## Tests
- **`node tools/grown-guide-test.js`**: headless Chrome, mouse input, at 390x700 and 360x600. It plays the Tutorial from the first box to the end, throwing the free balls itself, and checks:
  - every step it meets: the box is on screen, and nothing scrolls;
  - a touch outside the lit spot lands on the blocker, and one inside reaches the game (28 of 28 at each size);
  - the advance stays still while its box is up;
  - the first shop holds two Slow pins, and the drops level a Slow pin, then pair it with Quick growth;
  - no shop tip shows during the guide, and there are no page errors;
  - a reload keeps a finished guide finished, and Skip ends it and lifts the lock.
- Shots of every box go to `/tmp/grown-guide/shots/`. I looked at them.
- `grown-lab-test`, `grown-tips-test` and `npm test` still pass.
- **Not covered:** real touch input (the drags are mouse events), and a player who taps the win card's Shop before its tally has played (track and winnext are then dropped).
