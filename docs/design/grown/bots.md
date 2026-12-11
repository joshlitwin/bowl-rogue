# Grown pins: bots that play the seven plans (11 December)

`tools/grown-bot.js` now plays `pins.md`'s seven build plans on purpose, so its numbers say something about the plans, not about random aim. This is the "bots playing the seven plans on purpose" step in `to-main.md`. Nothing in the game or the lab changed. The tuning ideas at the end were tried only in memory.

## What the bot does
Before each ball it:
1. Builds the candidate lines:
   - lines through each standing pin (dead centre and 9 px either side) from three starts (left edge, centre, right edge);
   - two gutter lines;
   - 24 random lines, which include curved ones.
2. Throws each candidate on a copy of the board with the page's own physics (`newSim`/`tick`), scores it (`scoreAdv`), and advances the copy with the page's own `advance()`. That way growth, crossings, Fuse, Rake, Breakaway, Channel, the strike's return worth, Forfeit and the Kingpin's spot all come from the game's own rules.
3. Values what is left, one ball ahead, under three ways of playing the next ball:
   - **front:** take the red-line row (the exposed pins that would cross);
   - **king:** a lone Kingpin hit;
   - **miss:** knock nothing down, so every pin grows (a standing Channel holds the board in place).

   A harvest is assumed to take 85% of a ripe board. Foul line (red-line row ×3), Encore, Crown, Messenger and Bomb raise that harvest. A board that reaches the target sooner is worth more.
4. Re-throws the best six candidates with the throw's own drift to either side, so a line that only works when thrown perfectly loses to one that holds up.
5. Throws the winner with today's noise (60 ms timing spread, the needle's green zone). The throw itself is the same as before.

What each plan's goal looks like to this bot, and the key move counted for it:

| Plan | What the search ends up doing | Key move counted |
|---|---|---|
| Lantern orchard | Chips edge pins or misses while the Lantern cluster grows, then one harvest through the Bomb | Bomb harvest of 15 or more |
| Kingpin bank | Lone Kingpin hits while the Anchors grow; Rent pays meanwhile | Lone Kingpin hit |
| Runners crossing | Lets runners cross with the Breakaway standing; the Runaway pays; the Fuse doubles the board | Fuse doubling, Runaway pay, or a free crossing |
| Big pin | Aims away from the Glass and the Tall's neighbours, then harvests the big pins | A pin worth 33 or more harvested |
| Short rack | Fells the Forfeit (and Burner) first, then grows ×3 | Forfeit out by ball 2 |
| Red-line row | Holds the Bench and Slow pins until the red-line row, then fells them there for the Foul line | Foul line pays |
| Seedbed | Harvests every two or three balls; strikes when the board is worth it | Landslide falls with 5 or more others, or Crown pays |

Racks: the plan kits already in the bot (`PLANS`), at three strengths:
- early (levels 1–2): one or two pieces. The orchard's has no Bomb and the red-line row's no Foul line, so their key move can't happen there;
- mid (level 3): about four pieces, with a pair;
- full (level 4): five or six pieces, pairs, some at L2.

Each game is a fixed rack with no boss, no condition and no gear. It ends at the target, or after 10 balls. Seeds are 1000 + 7919·i.

`POLICY=random` keeps the old patient bot (24 random lines a ball; points now plus growth kept) as the comparison.

## Results: four games, 12 seeds each
Read each cell as: median balls per won game (wins of 12). The comparison column is the old random-line bot under today's rules.

### Level 1, game 1 (target 60), early racks
| Plan | Balls (wins) | Random-line bot | Won in ≤3 | Won on ball 1 | Biggest ball | Key move: games (a game) |
|---|---|---|---|---|---|---|
| Plain rack | 5 (12) | 5 (12) | 0 | 0 | 33 | — |
| Lantern orchard | 5 (12) | 3 (12) | 0 | 0 | 26 | no Bomb yet |
| Kingpin bank | 4 (12) | 5 (12) | 3 | 0 | 37 | 10 (1.0) |
| Runners crossing | 4 (12) | 3 (11) | 0 | 0 | 34 | 12 (1.1) |
| Big pin | 5 (12) | 5 (12) | 0 | 0 | 32 | 0 |
| Short rack | 5 (12) | 4 (12) | 0 | 0 | 25 | 12 (1.0) |
| Red-line row | 5 (12) | 6 (12) | 0 | 0 | 29 | no Foul line yet |
| Seedbed | 3 (12) | 5 (12) | 10 | 0 | 36 | 12 (3.0) |

### Level 2, boss game 6 (target 150), early racks
| Plan | Balls (wins) | Random-line bot | Biggest ball (share of a won game) | Key move |
|---|---|---|---|---|
| Plain rack | 8 (9) | 10 (6) | 80 (29%) | — |
| Lantern orchard | 5 (12) | 7 (11) | 140 (87%) | no Bomb yet |
| Kingpin bank | 7 (11) | 9 (6) | 79 (35%) | 8 (1.2) |
| Runners crossing | 7 (12) | 8 (11) | 98 (43%) | 12 (1.8) |
| Big pin | 9 (10) | 9 (9) | 120 (44%) | 8 (0.7) |
| Short rack | 5 (12) | 7 (11) | 111 (57%) | 12 (1.0) |
| Red-line row | 7 (11) | 9 (6) | 85 (43%) | no Foul line yet |
| Seedbed | 6 (12) | 9 (9) | 83 (42%) | 12 (4.1) |

### Level 3, boss game 9 (target 285), mid racks
| Plan | Balls (wins) | Random-line bot | Biggest ball (share) | Crossings cost a game | Aimed misses a game | Key move |
|---|---|---|---|---|---|---|
| Plain rack | lost (0) | lost (0) | 104 | 41 | 2.8 | — |
| Lantern orchard | **4 (12)** | 7 (12) | 325 (**100%**) | 18 | 1.1 | 11 (0.9) |
| Kingpin bank | 7 (9) | 10 (3) | 112 (25%) | 13 | 0 | 9 (1.7) |
| Runners crossing | 9 (10) | 10 (3) | 125 (34%) | −5 (gains) | 0.9 | 12 (4.7) |
| Big pin | 5 (12) | 10 (8) | 283 (**92%**) | 8 | 0.8 | 12 (1.0) |
| Short rack | 8 (12) | 8 (11) | 172 (38%) | 10 | 1.2 | 12 (1.0) |
| Red-line row | 8 (8) | 10 (3) | 195 (47%) | 44 | 1.8 | 12 (4.0) |
| Seedbed | 7 (12) | 10 (2) | 288 (50%) | 18 | 1.8 | 12 (3.3) |

### Level 4, boss game 12 (target 480), full racks
| Plan | Balls (wins) | Random-line bot | Biggest ball (share) | Crossings cost a game | Aimed misses a game | Key move |
|---|---|---|---|---|---|---|
| Plain rack | lost (0) | lost (0) | 104 | 41 | 2.8 | — |
| Lantern orchard | **4 (12)** | 8 (12) | **546** (**107%**) | 33 | 2.9 | 12 (1.0) |
| Kingpin bank | 9 (9) | 9 (4) | 153 (26%) | 8 | 0 | 9 (1.2) |
| Runners crossing | 9 (8) | 10 (1) | 250 (41%) | −39 (gains) | 1.4 | 12 (6.6) |
| Big pin | 8 (12) | 10 (2) | 325 (54%) | 6 | 0.1 | 12 (2.3) |
| Short rack | 7 (12) | 10 (9) | 352 (49%) | 1 | 2.6 | 12 (1.0) |
| Red-line row | 10 (5) | lost (0) | 232 (41%) | 34 | 2.0 | 12 (4.8) |
| Seedbed | 9 (12) | 9 (1) | 376 (39%) | 15 | 2.2 | 12 (5.0) |

**What the tables show:**
- **No plan won on ball 1 at any level.** None won a level 3 or 4 game in three balls or fewer. Ball-1 strikes do happen (Kingpin bank's early games open with one), but they score 10.
- **Intent matters most late.** At level 4 the planning bot wins 70 of 84 plan games, against 29 for the random-line bot.
- **The Lantern orchard is the one plan that solves its games.** Eleven of twelve level-3 games are the same four balls: 1, −2, 2, then 325. Level 4: 0, −2, −32, then 546 (Bomb +130), every seed. Three balls of misses and chips grow the board (the Lanterns stack: a plain pin next to two Lanterns grows ×4, and Tall lets it reach 128), and one ball wins the game. Josh aims better than the bot, so for him this is a floor, not a ceiling.
- **Big pin at level 3** wins the same way: three small balls, then about 260 in one ball (92% of the game).
- **Kingpin bank** gets about 1.2 to 1.7 lone hits a game. The Kingpin comes back on its spot, but a lone hit on it is physically hard to repeat once pins stand around it.
- **The red-line row loses most at level 4.** It pays its Foul line four or five times a game, but its crossings cost 34 to 44 a game (Foul line triples them).
- **Level 1 is not where the planner shines.** On a 60 target the random-line bot is quicker with the orchard and the runners (3 balls against 4–5), because the one-ball look-ahead passes up quick small wins. Treat the planner's level 1–2 numbers as ceilings.

## The open risks
### The gutter loop now that every miss grows
**Without Channel, aimed misses are a tool, not a loop.** The plans aim 1 to 3 misses a game at levels 3–4, but the pins still advance and cross. To check, I compared the same plans with misses forbidden (`GUT=0`) and under the old first-miss rule (`?miss=first`). Balls (wins) at level 3 / level 4:

| Plan | Misses allowed (today) | Never aims a miss | First miss only (`?miss=first`) |
|---|---|---|---|
| Plain rack | lost / lost | — | lost / lost |
| Lantern orchard | 4 (12) / 4 (12) | 4 (12) / 5 (12) | 4 (12) / 9 (12) |
| Big pin | 5 (12) / 8 (12) | 5 (12) / 8 (12) | 5 (12) / 8 (12) |
| Seedbed | 7 (12) / 9 (12) | 7 (12) / 8 (12) | — |

Misses save the orchard about one ball at level 4. The rest is growth speed. Under `?miss=first` the bot's level-4 orchard harvested early and needed a second wave (9 balls), which is the bot's timing rather than the rule.

**With Channel, misses are a loop.** Channel went on the 9 spot (back corner). Balls (wins) at level 3 / level 4:

| Rack | No Channel | Channel L1 (first miss holds) | Channel L2 (first two) | Channel L3 (every miss) |
|---|---|---|---|---|
| Plain rack | lost / lost | 10 (2) / lost | 10 (7) / lost | **7 (11)** / lost |
| Lantern orchard | 4 (12) / 4 (12) | 4 (12) / 5 (12) | 4 (12) / 6 (12) | 4 (12) / 6 (12) |
| Growth pins (Lanterns, Quick growth, Tall, Glass) | — | — | — | 4 (12) / 5 (12) |
| Gutter and Edge pins with a Lantern | — | — | — | 6 (12) / 7 (12) |

- **A plain rack with Channel L3 wins level 3:** a strike (the pins come back worth 2), four gutter balls while the board holds and doubles to 32 a pin, then one harvest of 288. Without Channel the same rack loses 12 of 12.
- **Its ceiling is the plain limit:** ten pins at 32 is 320, so it loses at level 4. Channel never crossed a pin, so the red line is never felt.
- **With growth pins it adds nothing:** they already win in 4.
- **Gutter and Edge pins** pay 63 to 138 on a gutter ball with Channel, but take 6–7 balls. No loop.

### Head start pairs (level 4, three pairs at L3/L3; games 10 / 11 / 12, targets 340 / 425 / 480)
| Pair | Balls (wins) | Won in ≤3 |
|---|---|---|
| Glass + Head start | 5 / 7 / 6 (12, 12, 12) | 0 |
| Quick growth + Head start | 6 / 7 / 8 (12, 12, 12) | 0 |
| Head start + Lantern | 6 / 8 / 9 (12, 12, 12) | 0 |
| Runaway + Quick growth | 8 / 10 / 10 (12, 10, 9). Crossings pay 131–167 a game | 0 |
| Anchor + Tall + Rent | 7 / 8 / 9 (12, 12, 12) | 0 |

**The Head start guards hold.** Return worth stops at 8, and a pin back worth more than 1 doubles only once.

### Kingpin + Anchors (level 4, games 10 / 11 / 12)
| Rack | Balls (wins) | Lone hits a game |
|---|---|---|
| Kingpin L3 + Anchor, Anchors with Sleeper L3 and Rent L3 | 6 / 7 / 8 (12, 12, 12) | 1.0–1.3 |
| Kingpin L3, Anchors with Rent and Sleeper, Sleeper + Slow, Rent | 6 / 8 / 6 (12, 12, 12) | 1.2–2.1 |

**No loop.** The board keeps standing, but lone hits don't repeat often enough to bank. Keep "comes back on its spot".

## Against the pass bar (`economy.md` §6)
| Bar | Result |
|---|---|
| Honest plans: median 4–7 balls at levels 3–4 | **Pass:**<br>• orchard 4 / 4<br>• big pin 5 (level 3)<br>• Kingpin bank 7 (level 3)<br>• seedbed 7 (level 3)<br>• short rack 7 (level 4)<br>**Over the band:**<br>• runners 9 / 9<br>• red-line row 8 / 10<br>• short rack 8 (level 3)<br>• big pin 8 (level 4)<br>• Kingpin bank 9 (level 4)<br>• seedbed 9 (level 4) |
| Wins: at least 9 of 12 at level 3, 7 of 12 at level 4 | **Short:** red-line row (8 at level 3, 5 at level 4).<br>**Everyone else passes.** |
| No plan wins over half its level 3+ games in ≤3 balls | Pass (none in ≤3) |
| No ball-1 wins after level 1 | Pass (none at any level) |
| A plain rack loses from level 3 | **Pass, except with Channel L3:** then it wins level 3, 11 of 12 |
| Median biggest ball at most 70% of the game | **Fail:**<br>• Lantern orchard, 100% (level 3) and 107% (level 4)<br>• big pin, 92% (level 3)<br>**Everyone else** is 25–54% |
| Crossings felt in at least a third of games | Crossing cost per game averages 1–44 for every plan but runners (who gain from crossings by design). Not counted per game |

The bot is still weaker than Josh: it sees one ball ahead and aims from a short list. So "over the band" for runners, the red-line row and level-4 seedbed may be the bot, not the plan. "Too fast" (the orchard) is real, because the bot's line there is the same every seed and Josh can throw it.

## Tuning proposals (tried in memory with `PATCH=`; no game file changed)
1. **Lanterns don't stack: a pin gets Growth +1 however many Lanterns reach it.**
   - Level-4 orchard: 4 balls → 9 (12 of 12). Its biggest ball drops from 107% of the game to 47%.
   - Level-3 orchard: still 4. Its mid rack hardly overlaps two Lanterns.
   - It is aimed at the one plan that solves its game, and it matches "one of each pin counts" elsewhere.
   - The blunter cap I tried, Growth stops at 4 (`PATCH=grow4`), also slows Big pin to 9–10 balls, so I don't recommend it.
2. **Channel holds at most two misses a game, at L3 too** (`PATCH=chan2`).
   - Plain rack with Channel L3 at level 3: 11 of 12 in 7 balls → 7 of 12 in 10.
   - Holding three misses (`PATCH=chan3`) is not enough: 10 of 12 in 7.
   - The orchard is unchanged (4).
   - Alternative, not tested: a held miss grows only pins near the Channel.
3. **Foul line no longer triples what a crossing costs** (`PATCH=foulcost`).
   - Red-line row at level 3: 8 balls (8 wins) → 9 (11 wins).
   - At level 4: 10 balls (5 wins) → 9 (7 wins).
   - Crossing cost a game: 44 → 23 at level 3, 34 → 10 at level 4.
   - It meets the win bar; the ball count stays high in bot hands.
4. **Keep:** the Head start guards; Kingpin coming back on its spot; every miss growing, unless Josh's logs show gutter openers deciding games.
5. **Level-3 orchard and Big pin (one harvest is most of the game):** I have no tested fix. Josh's own logs should decide whether "three quiet balls, one huge harvest" reads as the tension he wants or as solved.

## Limits of these numbers
- **Seeds are less independent than they look:**
  - Every game starts from the same rack, and the throw noise drifts only about one throw in five.
  - So the first balls are nearly the same in every seed; in the level-3 orchard, 11 of the 12 games are identical.
- **Not tested:**
  - bosses, conditions, gear;
  - games other than the four listed;
  - whole runs that buy (no shop policy per plan yet);
  - levels 5–8;
  - real touch input.
- **The planner's settings** (one ball ahead, harvest 85%) were picked from a small grid on the level-3 orchard and Kingpin bank:
  - looking two balls ahead was no better;
  - looking ten balls ahead made every board look alike, so the bot never committed.
- **Page snapshot:** the sweeps ran on a copy of `labs/grown-pins/index.html` taken at 08:58 on 11 December, while another agent was editing the page. The only rule-side edit since then is in the Next preview, which the bot doesn't use. The level-3 orchard gives the same balls on the live page at 10:30.

## Running it
- `node tools/grown-bot.js 12`: the seven plans and a plain rack at levels 1–4. The default games are each level's first and boss games; pass `GAMES=first` or `GAMES=boss` (or game numbers) to pick. One level of eight plans takes about 2–4 minutes.
- Options:
  - `LEVELS=3`
  - `PLANS=orchard,kingbank`
  - `BALLS=1`: each game's balls (`g` an aimed miss, `X` a strike)
  - `POLICY=random`
  - `GUT=0`
  - `Q='?miss=first'`
  - `CHANNEL=3`
  - `LOOPS=1`: the loop racks at games 10–12
  - `PATCH=lantern1|grow4|chan2|chan3|chan1|foulcost`
  - `F=.85 T=1`: the planner's harvest share and look-ahead
  - `OUT=rows.json`
- The planner is `tools/grown-planner.js`, evaluated inside the page. It wraps `advance` in memory only to read what the real ball did (Fuse, Rake, Deadwood) for the key-move counts. It needs no hook in the page.
- Run one bot process at a time.
