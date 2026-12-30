# Bots that play like people (29 and 30 December 2026)

Josh, 29 December: "the bots are much worse than humans at playing (and seem to play differently). I'd love to create a skill or framework for them to play more like how humans play (across a range of skill levels)." 30 December: no beginner logs yet, so "let's assume for now".

## Which player for which question

| Question | Player |
|---|---|
| Is this boss, pin or price fair for people who know the game? | `regular` |
| Will a new player hit a wall here? | `beginner`, and say it is assumed |
| Does this stay a challenge for someone very good? | `expert`, and say it is partly assumed |
| What is the most points a build can make? Is there an exploit? | the old planner (`tools/tournament/`, `tools/gear-you-use/balance.js`) |

The old planner bowls better than people and with other habits: straight lines, misses on purpose. Its boss tests also use racks about half as strong as people's. Don't use it to say how often people would win.

## Commands
```
node tools/human-bots/player.js runs regular 40 /tmp/L-regular.jsonl 100          whole runs, about 20 s each; QS='&diff=2' for Club, 3 Open
node tools/human-bots/player.js racks regular OUT.jsonl RACKS.json 3              one game for each rack; PAGE=copy.html for a changed game
python3 tools/human-bots/bossracks.py balls.json RACKS.json sweep tools/human-bots/gn.json        the racks people brought, against one boss (or mix)
python3 tools/human-bots/bosstable.py OUT.jsonl …                                 share won
DIFF=2 python3 tools/human-bots/levels.py /tmp/hb/balls.json L-regular.jsonl      whole runs beside people's at the same difficulty
```
Compare a change with the same racks and seeds with and without it, and give the margin. `gn.json` maps gear names to keys and lists the bosses under `bosses`.

A balance round (30 December, [results](../../docs/design/balance-2026-12-30/README.md)): `balance.js` tries every boss, game rule, pin and piece of gear on given racks with and without it, `balancetable.py` compares them on the same racks and seeds, `runtable.py` sums up whole runs by difficulty. A piece that does nothing in one game must read exactly 0; if it doesn't, the comparison isn't paired.

## Where the behaviour comes from
- **Throwing** (`policy.js`, `weights.json`, fitted by `fit.py`): what makes a person pick one line over the others, from 1,629 logged balls (Gary 800, Josh 488, Adam 341). On runs left out of the fit, the person's real line ranks above 93% of the others.
- **Shopping** (`shop.js`, `shop-weights.json`, fitted by `shopfit.py`): 480 choices in 169 shop visits, replayed through the game's own shop (162 end on the exact rack in the log). On runs left out, the first guess is the person's exact move 57% of the time.
- **Skill** (`levels.json`): how careful each choice is, how much it knows about which pins are good, and how much it sets up later balls.

The beginner follows Josh's description: weak at buying pins with a plan, at pairing, and at setting up balls. It ignores which pins are good, pairs and levels less, and throws for the points in front of it.

## How close it is
Share of games won once reached. People's numbers are small samples.

| | 1-3 | 4-6 | 7-9 | 10-12 | 13-15 | 16-18 | Beats all six |
|---|---|---|---|---|---|---|---|
| People, Club (101 games) | 100% | 92% | 94% | 93% | 89% | 83% | about 19%, worked out |
| Regular, Club (36 runs) | 99% | 95% | 96% | 96% | 90% | 85% | 25% |
| People, Open (46 games) | 100% | 100% | 83% | 100% | 80% | 100% | about 25%, worked out |
| Regular, Open (30 runs) | 98% | 94% | 91% | 82% | 68% | 80% | 3% |
| Beginner, House (40 runs) | 87% | 74% | 85% | 79% | 50% | - | 0% |
| Expert, House (40 runs) | 100% | 97% | 97% | 98% | 99% | 98% | 72% |

Club was used to set how careful the regular is; Open was not. On Open it falls behind people late in a run. Racks match people's on Club: game 9, 7.7 special pins, 2.7 pairs, 12.6 levels (people 8.2, 3.3, 15.0).

## On past league nights (30 December)
Josh: "Can any of them playing on the real set beat our human scores?" Every bot bowled the eight nights from 22 to 29 December 20 times each, with that night's money and shelves, on the friends release people had (`league.js`, `leaguetable.py`). All 21 builds people posted fit the rebuilt shelves. People: 22 scores by four players.

| | Middle score | Beats a given person | Tops the night | Last game, bowled with the person's own rack |
|---|---|---|---|---|
| People | 1,110 | | | 434 |
| Beginner | 474 | 2% | 0% | 268 |
| Regular | 872 | 24% | 2% | 449 |
| Expert | 994 | 38% | 12% | 516 |
| Old planner, with the regular's shopping | 1,179 | 52% | 32% | 569 |

- Given a person's rack, the regular bowls the last game as well as they did. With its own rack it scores 341. So its league shopping is the gap: 0.9 pairs a rack against people's 2.6, for about the same money.
- The shopping was learned in the main game, not the league. Some of the throwing was learned from logs that include a few of these league games.

### With shopping learned from the league (30 December, "Sure try it")
`leagueshop.js` works out which of the night's three shops each pin in a posted rack came from (20 of 21 racks, about 270 choices). `leaguefit.py` starts from the main game's shopping and moves toward them. Each night below was played with weights that never saw that night. Same nights, 20 tries each.

| | Middle score | Beats a given person | Tops the night | Mean night, against the main game's shopping |
|---|---|---|---|---|
| People | 1,110 | | | |
| Beginner | 481 | 2% | 0% | +14 |
| Regular | 966 | 40% | 8% | +114, better on 7 of 8 |
| Expert | 1,178 | 62% | 28% | +174, better on 8 of 8 |
| Old planner, with the regular's shopping | 1,242 | 69% | 49% | +122, better on 7 of 8 |

Racks now have 2.2 pairs (people 2.6, before 0.9). `league.js` uses `shop-weights-league.json`, fitted on all eight nights, so to test on one of those nights again, pass `SHOPW=` with that night left out. The main game's shopping is unchanged. The people whose racks it learned from are the ones it is measured against, on other nights.

To refit with new nights: `leagueshop.js` for each night, then `python3 tools/human-bots/leaguefit.py DIR`.

## Limits
- Three people, all fairly good, and nearly all the Open games are Gary's. No beginner is in the logs.
- It knocks down more pins a ball than people (5.5 against 4.8 on Club) and carries more gear.
- It doesn't move pins to better spots, sell or unpair, and puts a new pin on any plain spot.
- Gear used by hand (Brake, Trade places) is never used. The whole shop is open, unlike a real first run.

## When new logs arrive
Save them in `docs/playtests/friends/` or `josh/`, add the person's name to `prep.py`, then:
```
mkdir -p /tmp/hb; python3 tools/human-bots/prep.py
(cd /tmp/hb; R=…/tools/human-bots; node $R/feat.js 0 2 f0.json; node $R/feat.js 1 2 f1.json; python3 $R/fit.py; cp w.json $R/weights.json)
node tools/human-bots/shoplog.js /tmp/hb/balls.json /tmp/hb/shops.json; python3 tools/human-bots/shopfit.py /tmp/hb/shops.json tools/human-bots/shop-weights.json
```
Then run `levels.py` again. With logs from new players, fit the beginner to them and drop the assumption.

The first study (29 December) is `an.py`, `play.js` and `cmp.py`: with people's own racks the planner won 97% of 192 games and the people 93%.
