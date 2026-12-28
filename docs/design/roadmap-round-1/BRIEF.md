# Roadmap ideas, round 1 (28 December 2026)

Josh, 15:01: "anything else that was on our roadmap or can we put our sub agent innovation teams? I'm thinking about some potential roadmap ideas that I can weigh in on". He will mark each idea Yes, Maybe or No. This round feeds that page. Nobody builds anything.

## The game
Temperance Lanes, a ten-pin bowling roguelike in a phone browser, portrait. The board never resets: standing pins advance and grow in value, fallen pins go to the back, a pin past the red line costs its value. 18 games, a boss every third game, six alleys in Toronto. Shop between games: 60 or so pins, about 16 gear, pairing, levels to 3, Sell, Unpair. A prize machine (claw) after each boss; the second and fourth are all gear. A win leads to a fight with the god under the lanes. Difficulties: House, Club, Open, Legend. Ball looks and pieces unlock by beating bosses. A mechanic (no name) guides the first run and visits after some bosses. A nightly league: everyone gets the same shops, three games, ranked. Offline play, save code, last ten runs, wallpapers.
Code: `labs/first-run-guide/index.html` (one file, 9,800 lines; grep, don't read whole). Decisions, in his words: `docs/decisions/`. Research on Balatro, Slay the Spire and skill roguelikes: `docs/research/roguelike-depth/`. Friends' logs: `docs/playtests/friends/`.

## What friends do (league Sheet and logs, to 28 December, 15:00)
- **League:** four people have ever posted. Two to four a night, seven nights. One friend posted six nights of seven, and has no main run in the runs tab.
- **Main runs since v26:** ten, from two phones: 1 win, 7 losses, 2 left after Game 1. Some players may have sharing off or an old version, so this is a floor.
- **One friend** won on Club, moved to Open the same night and lost four there: 185 of 190, 143 of 190, 185 of 190 (all the second boss), then game 14, 953 of 1060. Twice he lost by 5.
- **Gear** is rarely bought (6 of 207 offers, one player), though another friend had four pieces in one run.
- **Josh** wins ordinary games nearly always; losses come at bosses.
Small samples. Don't state more than they show.

## Settled: don't pitch these again
- Boss throwdown and chat stickers: dropped 28 December. The run going on after game 18, and no-shop endless: No. One game that never ends: Maybe, already parked. Boss rules that add up above Legend: Maybe, parked.
- A stretch goal or more doubt in ordinary games: No ("You already get money for finishing early"). Red line costing more: dropped. Counter pin boss: No.
- Left out for good: Ditch, Line judge, Hand-off, Sandbag, Guard, Mentor, Hot streak, Called shot, Powder keg, Scratch, Matched set, Wood, Crosswind, Clean-up, Candlepin, One more frame. Retired: Edge, Bench, Gutter. Out: Ice, High stakes.
- Gear as one of three prizes, or two machines: No.
Search `docs/decisions/` for your idea's subject before you send it. If it touches an earlier No, drop it, or say exactly what is different.

## What he likes
Show, don't tell; minimal text. No scrolling. No cute or chibi, no clutter. Nothing that changes the feel of the throw. Descriptive names. He'd rather be "a bit on the crazy / busy side than a bit on the boring side". He'd rather have fewer ideas than weak ones. He works evenings with Claude, no budget, no server beyond a Google Sheet. Players are friends and family for now.

## Each idea
- **Name** (what it is, in two to five plain words)
- **What a player sees or does** (two or three sentences, concrete enough to sketch)
- **Why** (the evidence above, a log, the research, or "a hunch", said honestly)
- **Size**: an evening, a few evenings, or a week or more; and what it touches
- **What could go wrong**
- **Cheapest way to try it**
