# Round: can the top difficulties be beaten? (17 December 2026)

Josh, 12:26 and 12:28, after losing a Club run 57 short on game 18 of 18: "I wonder if those higher levels are even possible!!!" ... "yes let's try the expert testers just to see".

**The page:** a frozen copy of Grown pins (the game the cover's Play opens) at `/tmp/round-diff/index.html`; `tools/grown-play.js` plays it (`/tmp/tutplay/page.txt` points there). Use `newrun all 4` for Masters or `newrun all 5` for Legend (the whole shop open, as Josh plays it: the unlock track doesn't gate anything on this page), then pick **6 bosses** on the New run sheet. Nothing you do touches real touch input; say so.

**The targets** (6 bosses, 18 games; each difficulty multiplies a game's target by 1 + step × floor(game/3), steps 0 / .08 / .16 / .24 / .32): game 18 needs 990 on House, 1,385 on Club, 1,780 on Open, 2,180 on Masters, 2,575 on Legend. Josh's best single game ever is 1,328 (game 18 on Club, lost by 57). His winning House runs ended +179 and +27.

**What we want to know:**
1. Play one real run on your difficulty as far as you can, building to win. Log each game: target, score, frames left (or how short).
2. Then use the code and the bots (`npm run bot`, `tools/grown-bot.js`, a scripted run of your own if you like) to answer: **is game 18 on this difficulty reachable at all**, and with what build? Give the highest single-game scores you can show are possible at games 12, 15 and 18, and with which pins, gear and levels. Evidence over opinion: numbers from runs or from the scoring code.
3. Where does the difficulty stop being fair (the game where a strong build stops keeping up), and what one change would you make, if any?

Return your report as text (you can't write the report file); the main session saves it to `docs/playtests/2026-12-17-high-difficulty/reports/<Name>.md`.
