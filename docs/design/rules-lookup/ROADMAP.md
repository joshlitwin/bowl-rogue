# Rules lookup roadmap

28 December 2026. Players can look up how two or three things combine instead of asking Josh. It needs no AI, and the game itself stays uncluttered.

On 29 December Josh moved the tips on cards ahead of the page for friends, with the surprises found first. Stages 1 to 3 are built, and friends have the tips since v32. That evening he said of the red line lookup "ya it's good", so stage 4 is next. What is waiting on him now is on [the board](../../BOARD.md).

## What stays true throughout
- The lookup is a web page. The game gets no rules screen.
- Every number comes from running the game, never from someone's memory of the rules.
- A ruling is written only where the cards don't make the answer obvious.
- Each ruling has a check, so a balance change can't quietly make it wrong.

## 1. The red line lab (built)
[Try it](https://joshlitwin.github.io/bowl-rogue/labs/red-line-rules/). It covers six pins, three pieces of gear and five kinds of game, in sets of up to three.

**Move on when** a few real questions have been answered with the link alone. If people still ask Josh, find out why before building more.

## 2. Find the surprises in the rest of the game (built)
`tools/rules-lookup/sweep.js` compares every pair of the pins, gear, bosses and game conditions it covers, 90 things in all. [What it found](SURPRISES.md) lists the ones a player should be told. It can't see what depends on pins hitting each other, on money, or on more than one frame, so those pairs are still unchecked.

**Josh decides** which surprises are intended. A rule he doesn't want gets fixed instead of explained.

## 3. One line on a card, only when it matters (built, friends v32)
If two things you own have a surprising result, the card you open gets one extra sentence. There is never more than one, and none in the first run.

**Josh decides** after playing with it whether friends get it. If it feels cluttered, trim the list or drop it.

## 4. One page for friends
- One lookup for everything, picked by picture and name. With this many pieces the picker needs a new layout to avoid scrolling.
- Each answer gets its own link, so Josh can text the exact one.
- "This didn't answer it" sends the combination to the league Sheet. In the lab it only goes to the Results log on that phone.
- It takes its rulings from the tips and the surprises already found.
- It matches the friends release, not the main game, because the two can have different rules.

**Josh decides** when friends get it, and where the link goes.

**Move on when** the Sheet shows which combinations people really look up.

## Upkeep
A new pin, gear or boss joins the lookup when it joins the game. The ruling checks and the tip checks run before every friends release.

## Left out on purpose
- **Typed questions.** They need AI, or a search that often misses.
- **A full rulebook.** The cards already hold the basic rules.
- **Pin levels.** The lab uses level 1. Add levels where a question shows they matter.
