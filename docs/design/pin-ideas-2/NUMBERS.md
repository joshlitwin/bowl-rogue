# The new pins in the bot (23 December 2026)

Whole ten-frame games on the same seeds with and without each pin, 16 seeds (12 for the changed numbers), `tools/new-pins/bot.js`. Points a game added at level 1 (game 7), level 2 (game 13) and level 3 (game 16). The racks without it score 89, 289 and 359. The bot plans a few balls ahead, throws with the usual timing noise, and doesn't plan around a new rule. Differences under about 40 are noise, and the game 7 rack scores oddly low, so read that column loosely. Nothing here was played by hand.

| Pin | As picked | What it says | In the lab |
|---|---|---|---|
| Red pin, $7 | +171, +192, +263 | Too strong: beats Arrow (+108, +115, +167) and nears Foul line, a $9 rare (+131, +235, +336) | 3, 4, 5 times its value, up to 40, 60, 80 extra: +92, +130, +186 |
| Regular, $6 | +162 after 12 falls; +264, +276, +374 at its limits of 25, 35, 50 | Too strong late | Limits of 15, 20, 25: +235, +181, +120 |
| House minimum, $4 common | +149, +107, +139 | Too strong for a $4 common; about level with Arrow | Same rule, uncommon, $6 |
| Messenger, $8 | +90, +122, +140 at up to 30, 50, 75 | Fair for a rare, big beside Bomb (681 a game) | Up to 20, 35, 50: +79, +126, +126 |
| Handicap, $8 | +50, +15, +46 | Weak: mostly the head start itself | 20, 25, 30% of the target: +57, +46, +78 |
| Ice, $5 | +123, +42, +90 | Fair | As picked |
| Push, $4 | +135, +25, +87 | Fair | As picked |
| String, $6 | +64, +64, +55 | Fair. 18 strikes in 32 games, where the same racks had none | As picked |
| Pledge, $8 | +42, +92, +11 after three quiet shops | Fair alone. With Shield after six quiet shops 651 a game, where the rack alone has 340 | As picked |
| Prospect, $6 | +6, +18, +8 | Weak in one game. Its rare pays in later games, which this doesn't measure | As picked |
| Caddie, $6 | +8, +18, +5 | Weak. Paired with Tall it added nothing here (289 against 317), where the ideas round measured +129 | As picked |
| Lock-in, $8 | nothing in the game it is in | Next game +65 at level 1 and +101 at level 3 when set up on purpose (three big pins). The ideas round had +8 and +37 when played honestly | As picked |
| High stakes, $6 | no points | A money choice the bot can't judge | As picked |

## The bosses

Points a game against each, on racks for game 12 (276 with no boss) and game 15 (350), 12 seeds. For scale: Pin quota 193 and 302, Pickpocket 210 and 294, Steep toll 216 and 273.

- **One way**: 205 and 273. As hard as Steep toll.
- **Rotten pins**: 274 and 361. Barely touches the bot, which aims well. Five black pins came to 204 and 360; double cost made no difference.
- **Rival ball**: 263 and 387. Barely touches the bot, which sees the strip and clears it first. Its best ball drops (162 to 116). Every second frame made no difference.
- **Head to head** ("Their score climbs"): the other team finishes on 1.25 times the usual target, because a boss like Steep toll takes about a fifth of a game's points and this one takes none. They have one bad frame a game. This number is worked out, not measured.

## Sleeper (24 December)

`node tools/new-pins/bot.js 0 1 16 snooze`, 16 seeds. Points a game added at levels 1, 2 and 3: Sleeper -11, +51, +85. Beside it: Fading +18, +61, +39; Glass +20, +74, +7; Runner +66, +56, +15; Arrow +108, +115, +167. Anything under about 40 is noise.

- Level 3 builds on the late rack (359 alone): with Slow +39, with Anchor +39, with Tall +107, with Runaway +109 (Fading with Runaway +74), beside Charity +131, three Sleepers +262 (620 a game). None is out of line with the strongest builds already in the game.
- With Anchor it stops at 32, like everything Anchor holds, so it can't sit at 64 waiting to wake.
- The bot plans only a few balls ahead, so it may undersell a pin about timing.
