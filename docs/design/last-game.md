# The ancient god, first playable (24 December 2026)

Josh, 21 December: "a final boss round be something we work on where you play against an ancient god who messes with the board in different ways." Three versions from Sol's notes (`pin-ideas-2/reports/bosses-sol.md`, section 4), on `labs/last-game/`. Nothing is in the game.

| God | What it does |
|---|---|
| The red line moves | The line moves up a row after frames 4 and 7. Crossing costs nothing, but the pin comes back black for the rest of the game, and knocking a black pin down costs its value. |
| Three faces | Three bosses' rules in turn, frames 1 to 3, 4 to 6, 7 to 10. In the lab they come from short tested lists; in the game they would be bosses you beat this run. |
| Tribute | After frames 3, 6 and 9 it takes the dearest standing pin for the game, and every pin grows a step faster each time. With nothing standing it takes nothing. |

Balance bot, 12 whole games each, median points in ten frames; game 18 asks 990 on House:

| Rack | No boss | The red line moves | Three faces | Tribute |
|---|---|---|---|---|
| Slow growers | 1,937 | 1,711 | 1,865 | 1,587 |
| A bit of everything | 2,314 | 1,655 | 2,653 | 2,011 |
| Line crossers | 1,115 | 770 | 1,049 | 874 |

The red line and Tribute both cost every rack points: the red line 12, 28 and 31%, Tribute 18, 13 and 22%. The red line shuts out Line crossers (0 of 12 reach 990, 8 of 12 with no boss; Tribute 2 of 12). Three faces hardly hurts, because no rule lasts long enough to undo a plan. The bot aims better than people and doesn't plan for a boss.

Not decided: which one, its target, its name, whether it replaces the sixth boss or follows it, its art, sound and story.
