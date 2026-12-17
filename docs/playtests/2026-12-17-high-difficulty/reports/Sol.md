# Sol (bosses and difficulty), 17 December: Masters, 6 bosses

Played Masters with `newrun all 4` and 6 bosses on the frozen copy (`/tmp/round-diff/index.html`). Attempt 1 lost game 1 (his aim script left the bend handle at ±90; his scripting, not the game). Attempt 2 beat 3 bosses and lost game 11, 616 against 730, after all 10 frames. Nothing tested real touch input. Tags: [play] seen in play, [code] read in code (lines of the frozen copy), [bot] measured with a copy of the bot, [reasoned].

## Run log (attempt 2)
| Game | Target | Boss or condition | Score | Won on | Frames left |
|---|---|---|---|---|---|
| 1 | 60 | – | 62 | ball 6 | 4 |
| 2 | 75 | Soft line | 86 | ball 5 | 5 |
| 3 | 90 | Gutter fine (boss) | 144 | frame 8 | 2 |
| 4 | 125 | Strike night | 150 | ball 6 | 4 |
| 5 | 155 | Soft line | 155 | ball 6 | 4 |
| 6 | 205 | Pickpocket (boss) | 228 | frame 8 | 2 |
| 7 | 280 | Soft line | 334 | ball 9 | 1 |
| 8 | 355 | Fresh wood | 375 | ball 8 | 2 |
| 9 | 465 | Flat rate (boss) | 481 | last ball | 0 |
| 10 | 585 | Fresh wood | 636 | ball 8 | 2 |
| 11 | 730 | Strike night | 616, lost by 114 | – | – |

- Final rack: Forfeit L2 (head pin), Echo L2, Lantern L3, Anchor, Parachute, Collection plate, Quick growth, Foul line, Target, Prize fund. Gear: Last stand, Gutter guard, Night shift.
- Game 11 was within reach: one ball scored 259 but lost 144 at the red line (a 48 Quick pin crossed while Foul line stood, ×3 cost). Without it, 760 against 730.
- Engines: Night shift (frame 6 on) + Forfeit out on ball 1 + Lantern took the board to 32s by ball 4; Foul line's front row ×3 added +64 to +128 a ball from game 9.

## Can game 18 be reached? [bot]
The bot aims far better than a person: on his exact game-11 rack it won games 11 and 12 6/6 (uncapped median 1,648) where he scored 616–636. Treat bot numbers as an upper bound, roughly 1.3–2.5× a strong human. 6–8 seeds a cell: signals, not rates.

Targets at game 18: House 990, Club 1,385, Open 1,780, Masters 2,180, Legend 2,575 (Masters asks 825 at game 12, 1,430 at game 15).

| Build (bot median, uncapped, no boss) | Median single game |
|---|---|
| Any saved plan rack, no gear (5–6 special pins) | 391–851 |
| Six L3/L3 pairs, no gear | 726–1,096; best 1,360 |
| L3 Kingpin + Anchor/Rent pairs | 1,334 (Rent no longer offered: can't be built) |
| Mid rack (Encore L3+Lantern L2, Echo L2+Quick, Tall L2, Glass L2, Lantern L2) + Night shift, Hothouse, Last stand | 1,198 (max 1,328) |
| … + Headliner | 1,549 at g15 (5/6 vs 1,430); 1,811 at g18 (1/6 vs 2,180) |
| … + all five scoring gear (Overtime, Night shift, Hothouse, Headliner, Last stand) | 2,224 (3/6 vs Masters) |
| Encore-led L3/L3 rack + Night shift, Hothouse, Last stand | g12 1,352; g15 1,462; g18 2,343 (6/6 vs Masters) |
| Same + all five gear | 2,651, best 3,042 (6/6 vs Legend) |

Gear is the multiplier: the Encore-led rack goes 726 (no gear) → 1,262 (Night shift) → 2,343 (Night shift, Hothouse, Last stand).

The last boss decides game 18 (Encore-led rack + three growth gear, Masters game 18): Steep toll 6/6 (2,352), Pickpocket 2/6, Flat rate 1/6, Early close 1/6, Short line 0/6 (1,107), Low ceiling 0/6 (1,093), Single count 0/6 (850), Cold lane 0/6 (369). Cold lane would sink it even on House.

Money [play/reasoned]: about $9.70 a game, about $170 by game 18; the Encore-led L3/L3 rack costs about $200 and the five gear about $40, and the shop must offer them.

Which difficulties can be won at game 18: House yes; Club yes with a mid rack + four gear (or full rack + three) and a mild last boss (Josh's 1,328 matches mid rack + three gear); Open a coin flip, lost against Cold lane, Low ceiling, Single count, Short line; Masters possible but rare ($200 of L3 pairs, three growth gear, a mild last boss); Legend out of reach for a human at this income.

## Where it stops being fair
- Through game 11 on Masters: fair and close (every game won by 0–5 frames).
- Level 5 (game 13, 1,100 on Masters) is the build check: a mid rack with three gear medians 1,198.
- Level 6 is decided by the boss draw (`pickBosses` draws the last boss from the whole pool): four of eight bosses give the strongest buildable rack 0/6.

## One change
On Open, Masters and Legend, keep the four growth-cancelling bosses (Cold lane, Low ceiling, Single count, Short line) out of levels 5–6; keep the ones that make a plan harder without cancelling it (Steep toll, Pickpocket, Flat rate, Early close). Best Masters build: 11/48 over the eight bosses vs 6/6 with none; expected about 10/24 on the remaining four. Re-test at 12 seeds before deciding.

## Clarity problems seen in play
1. Gutter fine: the card says "a tenth of the target" but at target 90 it took 20 (the code takes at least 20); the ball card listed "Gutter fine −20" twice for a −20 total.
2. Foul line's ×3 crossing cost isn't labelled: a 48 pin cost −144, the card said only "red line −144".
3. Strike night's icon looks like the Forfeit pin (both an X).
4. Moving only the aim ring curves the ball (the bend handle stays put). Throw feel: noted, not proposed.

Notes, bot copy and outputs: `/tmp/grownplay/Sol/` (notes.md, bot.js, job1–8.txt, shots/).
