# Tour re-test answer key (6 December, build 994c21d)

Rebuilt from the game code on this build; the 5 December keys were lost with /tmp.

## Quiz (asked from memory, after play)
| Q | Question | Answer | Why (code) |
|---|---|---|---|
| Q1 | A frame knocks down pins worth 4, 2 and 1, and one piece adds +1 Mult. What does it score? | **14** | 7 points × Mult 2 |
| Q2 | A strike on a game's first frame, the fallen pins worth 10 in all, nothing else firing. Score? | **40** | strike on frame 1: Mult +3 instead of +1 → Mult 4 (`TUNE.freshX`) |
| Q3 | The same strike (pins worth 10) on frame 3? | **20** | Mult +1 → 2 |
| Q4 | A plain pin worth 2 is left standing for two more frames. What is it worth then? | **8** | plain pin Growth 2: doubles each frame it stands, up to 32 |
| Q5 | Spark on two different pins; both fall on their first frame in the same frame (not a strike). What is that frame's Mult? | **Mult 2** | "On two pins: only one counts each frame" |
| Q6 | Is there a top limit to Mult? | **No.** Every +Mult adds (the Mult 6 stop is gone) | `scoreAdv` m += up; boss rules Low ceiling/Flat rate aside |
| Q7 | How many frames do you get to reach the target in game 1, and what is the target? | **10 frames, 70** | game 1 goal line |

Old Q6 ("can Mult go past 6? only on a strike") is retired with the stop; scores are not comparable on Q6.

## New things to check (Josh, 6 Dec)
- **Frames:** every count of turns reads "frame" (goal line, red-line line, strike lines, frame boxes "Frame 2 · 9 pins", score bar "9 frames left", win card "5 frames · 2 strikes", "Each frame left pays $1, up to $4"). "Ball" only for the ball itself ("How a ball scores", ball names, Pin quota, gutter ball). Any "ball 1", "next ball", "balls left" a player reports is a miss.
- **Game recap (win card only):** tapping a frame opens a card: "Frame N · …", the score, points × Mult, each note, crossing costs and net, "Pins a + b + … = N". It should add up. Any tap closes; another frame opens that one. Run over has no recap (by design).
- **No "copy":** the second-piece lines read "Only your best <pin> pin counts each frame" / "On two pins: only one counts each frame" / "Twice on a pin: …". The level-up line reads "Levels up your <pin> (L1 → L2)." Any "copy" seen on screen is a miss.
- **Boxes and the top strip:** at 390x700 the game-1 goal box sits directly under the back wall's two displays; on the start still the bottom edge of the frame number and "0/70" touch the box's top border (seen in the key run). Note whether players say the box hid them.

## Known by design (don't count as bugs)
- A boss win waits 1.7 s then BEATEN 2.3 s; the tally comes in after; a tap during the tally finishes it.
- Pins come back in random spots (Josh, 19:20).
- Open play / League game / Match play names are kept.
- Real touch is not tested; the harness taps are mouse events.
