# Copy round 3: How a run works

Copywriter, 18 December 2026. Josh, 08:16, after scrolling the marketing page: "the marketing does look good although we need to add some information about how the runs work like you're trying to beat progressively larger scores and beat bosses at different lanes all of that stuff." Picks page data: [`round-3.json`](round-3.json). ★ = my pick. Character counts include spaces.

Where it goes: a new block on the marketing page (`joshlitwin.github.io/temperance-lanes/`), below How it plays and above the second Play button. What's fixed around it: the dateline, "A bowling roguelike.", and How it plays (Rule, risk, rack). The shop is already in How it plays ("Between games, buy special pins and place them on your rack."), so most takes leave it out.

**Reasons Josh can tap on a No** (same as round 2): Too clever · Too plain · Sounds like an ad · Doesn't say what the game is · Too long · Not my voice · Wrong for a bowling alley · Too much history

## The facts (checked in `labs/grown-pins/index.html` and the friends release `play/game/index.html`)
- A game is 10 frames (`FRAMES=10`) to reach a target. The top bar's label is "Game N of 18"; a game's toast reads "Game 2 · reach 75".
- A level is three games; the third is the boss. Each level is an alley named for a Toronto place (16 of them: Harbord Lanes, Beacon Lanes, Queen Street Alley, Lower Bay Lanes and so on). Its boss is the team that are champions there: the boss card names the team, then "Champions of [alley]", then the rule, large (e.g. "A ball scores only if it knocks down 3 or more pins.").
- Targets rise every game. House, six bosses: 60 75 90 · 100 125 165 · 190 240 315 · 340 425 480 · 560 645 730 · 760 875 990. Level 1 is the same at every difficulty.
- A run is 4, 6 or 8 bosses (12, 18 or 24 games), picked on the New run sheet; 6 is the default.
- Lose a game and the run is over (the card says "Run over"). Win them all and the card says "League champions".
- After each boss you beat, the Prize machine (a claw machine): three prizes, you pick one, free. Then the shop.
- Five difficulties on the New run sheet: House, Club, Open, Masters, Legend. All open.

None of the takes has a visible heading, to match How it plays (which has only an aria-label). If the page needs headings to read as a page about the game, that's the site builder's call; "How a run works" is the aria-label either way.

---

| Take | Shape | Text | Chars | Trade-off |
|---|---|---|---|---|
| **Three lines, like How it plays** | Three captions under three stills from the game, the same pattern as Rule, risk, rack | *Ten frames to reach the target. Each game asks for more.* / *Every third game is against the alley's champions, who change one rule.* / *Six alleys to a run. Lose a game and the run is over.* | 56 / 71 / 53 | Matches the block above, which you picked. Stills: a lane with the "Game 2 · reach 75" toast; the champions card ("Champions of …" and the rule); the Run over card with its struck-through pip. Needs three new captures. "Six" is the default, not the only length. |
| **Game, game, champions** | A numbered list of one level, then one line | *1. Game 1: ten frames to reach 60.* / *2. Game 2: reach 75.* / *3. Game 3: the alley's champions, with their own rule. Reach 90.* / then: *Then the next alley, and higher targets. Lose a game and the run is over.* | 31 / 17 / 61 / 73 | The real numbers make "larger scores" concrete without saying it. Shows one level and tells the rest. Reads like instructions more than the block above does. |
| **★ The run strip** | Picture first: the game's own pips for a whole six-alley run, one or two lines under it | *Two games, then the alley's champions. Lose any game and the run is over.* | 73 | Shows rising targets, six alleys and six crests at once; the text only names what the circle is. Needs a new drawing from the game's assets (spec below). |
| **League season** | The run as a bowling league's season, plain | *A run is a league season. Six alleys, three games at each. The third is against the alley's champions. Lose a game and the season is over.* | 138 | Leans on the game's own end card, "League champions". "Season" isn't a word the game uses. Four sentences: the most prose of any take. |
| **One sentence** | Everything in one breath | *Each game asks for a higher score, every third game is against an alley's champions, and one loss ends the run.* | 111 | Least layout, nothing to build. Leaves out alleys as places, the claw and the length. A long sentence under three short captions. |
| **Small table** | The facts as labelled rows, like the back of a score sheet | *Game: ten frames to reach a target* / *Targets: higher every game, 60 at game 1 to 990 at game 18* / *Every third game: the alley's champions, with a rule of their own* / *After the champions: one free prize from the claw machine* / *A run: six alleys (or four, or eight)* / *Lose a game: the run is over* / *Difficulty: House, Club, Open, Masters, Legend* | 7 rows | The only take with the claw, the lengths and the difficulties, and it lifts straight into the press kit. The most text on the page. You said No to the difficulty names as the pitch; here they're a row, not a line. |

Why my pick: you asked to see the scores climb and the bosses at different lanes. The strip shows both with the game's own marks, the way the loops above show the pins advancing, and leaves one line of text. If it reads as too busy once drawn, Game, game, champions is the plainer fallback.

---

## The run strip: what to draw
For the site builder. Everything here is the game's own; nothing new is designed.

- **What it shows:** one six-alley run on House, before Game 1: every game a pip, every boss's crest showing from the start (as the in-game top bar shows them).
- **Phone (390 and 360 wide):** one row per level, six rows, in play order, top to bottom. On each row: the alley's name on the left (Jost 500, chalk), three pips on the right. Under each pip, its target in small dim type.
- **Pips**, as the end cards draw them (`.eg .lvls`): 20 × 20 px, 2 px border in the dim colour; games are squares with 3 px corners, the boss is a circle with the champions' crest inside at 16 px (the game's `bossIcon`, nearest-neighbour). 3 px between a level's pips. Game 1's pip ringed (the game's "now": chalk border plus the accent ring); all the others empty.
- **Targets, House, six bosses:** 60 75 90 / 100 125 165 / 190 240 315 / 340 425 480 / 560 645 730 / 760 875 990.
- **Alleys and crests: from one real run**, not mixed by hand. Start a six-boss House run with a fixed seed and copy its `run.looks` (as alley names) and `run.bosses` (as crests). A possible draw by the code's pools: Harbord Lanes, Beacon Lanes, Queen Street Alley, Liberty Lanes, Lower Bay Lanes, Tower Lanes (level 1 is one of Harbord, Riverdale or College Lanes; level 2 is Beacon Lanes; and so on).
- **Desktop:** the same rows at 2×, or one line of six levels with each alley's name under its three pips.
- **Text:** the one line under the strip. No legend: the line names the circle.
- **Accessibility:** `role="img"`, `aria-label="A six-alley run: two games, then the alley's champions, at each alley. Targets rise from 60 to 990."`
- Static. No animation, no glow.

---

## Couldn't verify
- That one lost game always ends the run in every case (no extra life from a piece). I found the Run over card on a loss and nothing that saves a run, but didn't read every piece's rule.
- The champions card text quoted here is from the live game and the release (`Champions of '`); I didn't see it on a phone.
- "Who change one rule": most bosses change a rule; the Night Crew put a mop bucket and a wet floor sign on the lane instead. The game calls both "the rule".
- The example alley draw is possible by the code's pools; take the real one from a seed before drawing.
- The champions' team names were fixed on 18 December (Roosters, Grizzlies and others); no take names a team, so none depends on which build friends have.
