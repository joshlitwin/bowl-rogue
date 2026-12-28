# Roadmap ideas, round 1: all sixteen, and what happened to each
28 December 2026. Four teams (builds, bosses, league, world) read the brief, the decisions and the code. They played nothing and ran no bot in the game. This is a digest of their reports. Eleven ideas went to Josh in `labs/roadmap-picks/`. Sizes are guesses.

## On the page
- **Rematch a boss** (bosses). Save one copy of the run as each boss game starts, overwritten each time. Pays nothing: no money, unlocks, records, trophy or second line in the runs tab. New run stays the main button. Try first as a lab with three racks that just missed. Precedents: the god's second try, the league's Practice.
- **They kept your pin** (world, joined with the bosses team's "The boss that beat you comes back"). One pin held at a time; one try, then it's gone; only BOSSL1 teams can be first, so a harder one comes second; losses in ordinary games take nothing; not in the league. `histAdd` saves the boss but not the top pin; `pickBosses` has no memory. The smaller version is the boss coming back without the pin (an evening or two).
- **Start with a rare pin** (builds). Same three until a run beats its first boss, so nobody restarts for a favourite. Bot-check the strong rares. "Not a starter pack" (16 Dec) was about the matched Orchard set.
- **Pick your next boss** (builds). All pairs show from the start, so "all of a run's bosses show" (29 Nov) holds. The bot should measure how much dodging helps.
- **Gear you use on the lane** (builds). `wedges` is in `GEAR`, labs only; Josh turned down its two icons (13 Dec), not its rule. A tap on a pin already opens its card, so swapping needs a button. Try Wedges first; if it gets forgotten, drop both.
- **A current in Bremner Alley** (world). Moves pins between throws, never the ball or the lane (the oil surfaces broke aiming). The Next preview has to show the drift. Takes the twist's place in ordinary games. Also pitched: Junction sets a pin back in its own column; Bluffs lifts the best pin to the back row.
- **A wall of famous shots** (bosses). Called the first time only. Count the patterns in the ball logs before building.
- **See who bought what** (league). Purchases can ride in the league's `build` field with no script change, but it is cut at 900 characters, so test the size. Hidden until you have bowled, like builds. Undo must take the purchase back out. Save the shelf too.
- **The mechanic bowls every night** (league). Nights worked out ahead and shipped as a table. `tools/grown-bot.js` has no league mode. She never counts as a friend's win, and says nothing (no tips in the league, 22 Dec).
- **Cherry Beach on a full moon** (world). `LVST` never reaches `lake` in a six-boss run. Next full moons: 22 January and 21 February 2027 (UTC). Not in the league.
- **The five-pin lane out back** (world). Try only the lane first, ten goes in a row. Five-pin values (scoring) was a No; this is a separate place.

## Left off
- **Bring one winning pin up**: the god gives back a pin that starts your runs one difficulty higher. Overlaps Start with a rare pin; worth another look if that is a Yes.
- **Gold bases for winning pins**: changes what you collect and not how a run plays, and could be confused with the rarity plates.
- **A friend's pin in your shop**: bends the rule that pins open by beating bosses.
- **A friend's score beside yours**: the first person each night has nobody to pick, so it only makes sense after the mechanic bowls.
- (The boss that beat you comes back is inside They kept your pin.)

## The teams' own rejects
Order a pin at the counter (people would order the same one every run), a different last boss for each difficulty (three new bosses, weeks), a weekly season (rewards turning up), a friend's lost pin in your shop (needs names in the runs tab).
