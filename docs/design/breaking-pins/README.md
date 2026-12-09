# Breaking pins (9 December)

Josh, 6 December: pins that break (back to plain) after a few games, like Fading. Model with bots first, then a lab.

## The variants
All three are in the game behind `?breaking=`; nothing changes without it. A breaking pin never levels a pin of its type and isn't refused by Already top level: dropped on its own type it replaces it (the readout says Replace). Powers on the spot stay when it goes plain. Each lab run keeps its own save (`advten-brk-<name>-save`), so the main run waits.

| Name | What | Price | Shown as |
|---|---|---|---|
| **Rental** (`rental`) | the last shop pin each shop goes back to plain after 3 games | half (at least $2) | a dashed name tag with "· 3"; card: "Half price. Plain again after 3 games."; the pin's card in the rack: "Plain again after N more games." |
| **Loaner** (`loaner`) | the last shop pin each shop comes at L2 and goes back to plain after 3 games | full | the same tag; card: "Comes at L2. Plain again after 3 games." |
| **Wear** (`wear`) | every shop pin goes back to plain after 6 falls | $1 off (at least $2) | tag "· 6"; card: "Plain again after N more falls." |

Going plain is logged (the Results log's shop line: "Runner pin is plain again (its games are up)"; on a ball: "… plain again" in the notes).

## The bot model
`tools/breaking-pins-model.sh` runs `tools/mult-balance-bot.js` (the Mult balance bots: whole runs through the real page, 6-boss runs, same seeds per variant) for three plans, 12 runs each, with the bot buying **every** breaking pin it can afford (`BRKANY=1`; it puts one on a bare plain pin when it can). `tools/breaking-pins-sum.py` summarises. Base is the game as it is.

| Plan | Variant | Won (of 12) | Reached game (mean) | Score at game 6 | at 9 | at 12 |
|---|---|---|---|---|---|---|
| strike | base | 2 | 16.1 | 162 | 287 | 508 |
| strike | rental | 1 | 14.1 | 152 | 285 | 477 |
| strike | loaner | 0 | 12.7 | 156 | 262 | 466 |
| strike | wear | 0 | 7.5 | 146 | 133 | – |
| harvest | base | 0 | 15.2 | 160 | 286 | 488 |
| harvest | rental | 0 | 12.9 | 159 | 288 | 463 |
| harvest | loaner | 0 | 13.2 | 163 | 297 | 447 |
| harvest | wear | 0 | 9.2 | 158 | 220 | 330 |
| mixed | base | 11 | 17.8 | 161 | 302 | 532 |
| mixed | rental | 10 | 17.8 | **187** | 318 | 537 |
| mixed | loaner | 2 | 14.6 | 165 | 296 | 504 |
| mixed | wear | 0 | 9.2 | 156 | 198 | 233 |

## What it says
- **Wear doesn't survive.** Pins fall in most frames, so six falls is a game or two. A build that buys them is plain again by the second level; every plan reached about half as far. A longer life (20 falls) would only make it a cheaper permanent pin.
- **Rental survives, as a trade.** Half price buys early strength (the mixed plan's game 6 score is the highest in the table: 187 against 161) and costs later, when the rentals lapse: a plan that keeps buying them reaches a little less far (strike, harvest), the mixed plan about as far. That is the shape Josh asked for (strategy changing as the run goes), and a player who doesn't want them can leave them.
- **Loaner is a trap for a bot that buys it every time**: full price for 3 games of L2 costs the money a run needs later (mixed: 2 wins against 11). A person would buy it only for a boss they can see coming, which the bots can't model. Kept in the lab for that, with the numbers as a warning.
- Limits: 12 runs a cell is noisy (one win is 8%); the bots buy breaking pins blindly, so this is the cost of buying too many, not the value of buying the right one. No bot plays around a rental's last game.

## In the lab
- Rentals: `labs/advancing-ten-pin/?breaking=rental`
- Loaners: `labs/advancing-ten-pin/?breaking=loaner`
- (`?breaking=wear` still works; it is off the labs page.)

Checks: `node tools/breaking-pins-test.js` (21). Screens: `node tools/counter-shots.js <dir> breaking,breaking-card,breaking-wear`. Real touch and iOS Safari are not tested.
