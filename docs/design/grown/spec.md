# Grown pins: what to build (10 December, night)

Josh, 22:14–22:16: "Growth is the game, not Mult… I think Mult was a big mistake! Let's rework back to a Growth focused game. And we can change the way points are called out and scored after each frame." He asked for a pins-only (pair mode) version of the game built on these rules.

This file reconciles `pins.md` (every pin reworked) and `economy.md` (base rules, targets, exploits). Where they gave Josh a choice and he hasn't answered, the pick below is the default and the other is behind a URL switch. Every pick is listed at the end so he can overrule it.

## Where it lives
`labs/grown-pins/`, a copy of `labs/pair-pins/` (pins only, pairing, the dressed win card, the drag chips). Its own storage keys (`advten-grown-…`); never reads or writes the game's or the Pair lab's saves, progress or log. Four bosses by default, `?len=6` / `?len=8`. Every piece open. Its own Results log with a Copy button.

## Base rules (economy.md)
- **No Mult anywhere.** A ball scores the worth of the pins it knocks down, plus what pins add. Remove Mult from the score, the notes, the cards, the tour and tips text, the log (keep a `mult` column only if it is always 1; better drop it).
- **Strike seeds the board:** after a strike, the pins come back worth 2. `?strike=twice` instead counts every pin twice (today's ×2) and pins come back worth 1. Never both.
- Growth ×2 a ball; plain limit 32 (Quick growth 64, Glass 81, Tall 128 as in pins.md); a game's first miss grows the board, later misses don't; no first-ball rule.
- **Return worth stops at 8** (Twin and Breakaway, which pass on worth a pin really grew: 16).
- **A pin that came back worth more than 1 only doubles on its first ball back** (the Head start guard; both guards together).
- A pin that never advances (Anchor, Slow at L3, Bench while it holds) keeps the plain limit of 32.
- Runaway's gain stops at 32 / 48 / 64.
- Gutter pin pays only on a game's first two gutter balls.
- A pin that crosses the red line costs its worth.

## Pins (pins.md)
Build every row of `pins.md` with its verdict: keep, rework (the new L1 rule and what L2/L3 change), cut, merge. Defaults on its open questions: Spark merges into Target; Kingpin comes back on its spot; Huddle: fallen pins come back around it worth 2; Trophy, Bumper, Pocket, Crowd, Savings cut; Grudge merges into Deadwood; Kickback a common pin. Port the 12 rares and Bench, Rookie, Edge from `labs/advancing-ten-pin/` in their reworked form. Rarity as in pins.md (each piece drawn by its own weight: common 3, uncommon 1, rare ½). The two caps in pins.md hold everywhere (return worth 8; at most two growths a frame).

## Shop and claw
- Five pins on the counter (no former-power slots), one of them always a type already on the rack when there is one, so levels and pairs are reachable. Reroll $2, +$1. Balls (Big, Small) and gear as in the game after tonight's cuts, minus any gear that only adds Mult (Lane bell, Strike chain, Harvest bell, Close strike: cut, or the growth version if economy.md gives one).
- **Prize claw, pins only** (Josh, 21:39): after each boss beaten (not the last), five pins, at least one rare and one at L2, take one free, placed with the shop's drop readouts (it can level or pair). Keep Head start, Fuse and Runaway out of the L2 slot.

## Bosses and conditions (economy.md)
Mult bosses and conditions go or get their growth versions (Flat rate, Low ceiling, Strike night, Late harvest). Pickpocket halves the best pin; Early close is 8 balls; Short line's crossings cost half; Sweep bar comes on ball 6.

## Targets
Levels 1–4 as today (if the bots show the level-4 boss game at 510 is out of reach with seeding, 480). Levels 5–8 on the flatter curve in economy.md.

## The score after a ball
No formula. The fallen pins' worths fly into one total; what a pin adds pops over that pin; growth shows as the worth labels rolling up. Minimal text, show don't tell.

## Picks Josh can overrule
1. Strike seeds the board (switch: `?strike=twice`). **Josh, 11 December 07:36: "The strike doubling pins is brilliant because it disincentivizes the gutter ball without being overpowered" — kept.** 07:37 he wondered whether a strike should double every pin instead, or bring pins back at their last value: `?strike=double` (each returning pin comes back at twice what it would: plain 2, Head start 8, Twin and Huddle's neighbours 4; up to 16) is there to compare. Last value is not built: a strike would keep the whole grown board, so the next ball could harvest it again (a loop), and half the last value is what Rebound gear already does. 08:20: "maybe the compromise is worth twice their base value" — that is `?strike=double`, now the default; `?strike=seed` brings back plain worth 2.
2. Spark merged into Target.
3. Kingpin comes back on its spot.
4. Huddle: fallen pins come back around it worth 2.
5. Cuts and merges as above.
6. Return worth stops at 8, and a returned pin worth more than 1 doubles only once.
7. Runaway's gain stops at 32 / 48 / 64.
8. Boss changes (Short line most of all).
9. Levels 1–4 targets kept; flatter curve for longer runs.
10. One counter pin is always a type you own.


## Josh's picks, 11 December, 12:12 (labs/grown-picks/)
- Kept: every miss grows; Spark folded into Target; Huddle; the cuts; Runaway's cap; the boss changes; targets for now (judge from his runs); Legacy worth 3; both control lines; the strike tip; shop tip in the top bar; the dark Paid plaque.
- Channel holds two misses a game at most, at every level. He asked whether it should be uncommon or rare: now uncommon at $6 (capped, it's a tool rather than a run-maker). L3 has no job yet: extra growth on held misses made the bots' gutter loop worse (plain rack 12 of 12 at level 3 in 6 balls, against 7 of 12 in 10 with the cap alone).
- Lanterns don't stack: a pin gets Growth +1 however many Lanterns reach it; more Lanterns cover more pins (`?lantern=stack` for the old rule).
- Kingpin comes back at the back like other pins ("don't want it to be too easy; keep an eye on it"; `?kingpin=spot` for the old rule).
- The counter is all five random (`?owned=on` keeps one type you own).
- Shop tips: every verb that applies, one after another, from the first shop (`?shoptips=one` for one a visit).
- The Pair lab is off the labs page (still at its URL).
- Asked to talk more: Foul line's triple crossing cost, and the two return limits (worth 8 at most; ×2 at most on its first growth back).
- Chooser answers (12:22): Foul line keeps the triple crossing cost. Return limits: keep the cap of 8, drop the ×2 limit on a returned pin's first growth (`?rb=on` brings it back); bots: Head start loops still take 6–10 balls at level 4, none in ≤3. Channel L3 gets a different job: on a held miss, pins on the red-line row go back a row if the spot is free (bots: plain rack with it, 7 of 12 at level 3 in 10 balls, no worse than the cap alone).
