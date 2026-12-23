# Pin ideas, round 2: the shared brief (23 December 2026)

Josh, 00:29: "our next stage will be to start iterating on the next series of pins to add to the game. Let us put some subagent teams on looking at our backlog of ideas, coming up with new ideas, doing fresh research on other games and mechanics, thinking about pins that could interact in interesting ways with our existing pins, thinking about pins with meaningful tradeoffs (powerful upside and downside), pins that might change how you play a run, etc.!"

## The game in one minute
Temperance Lanes is a bowling roguelike for phones. A run is 18 games: six levels of two games and a boss. A game is 10 frames, one ball a frame (gutter balls cost two frames). You have a rack of ten spots; between games you buy special pins for $3 to $9 and put them on your spots. A game is won when your score reaches the target (60 in game 1, 990 in game 18 at House; 2,275 at Legend).
- **Growth is the game.** Every pin starts at 1 and doubles each frame it is left standing, up to 32. Each frame every standing pin advances one row toward the bowler. A pin past the red line costs you its value. A fallen pin scores what it is worth and comes back at the back, in a random free spot, worth 1 (a strike: 2). Coming back is capped at 8.
- **The drama:** letting pins build up against deciding when to knock them down.
- The aim line shows the ball's real path and the first pin it touches. Then a needle sets how straight it goes. People do not hit exactly what they aim for.
- A pin can hold two rules at most: two different pins of yours **pair** into one, two of the same **level up** (levels 1 to 3). A pair cannot be taken apart today.
- "Next to", "near" and "a wide ring" are the three reaches. The special pins, gear and bosses are in `ROSTER.md`. The backlog is in `BACKLOG.md`.
- The strongest known combinations, and what was reined in: `docs/playtests/2026-12-21-tournament/README.md`. Foul line, Tall, Last stand, Burner with Forfeit, Encore and Doubles carry the best builds.

## What Josh likes, and his standing rules
- "I am all in on adding these new pins to the game… having them makes it less likely to always have the same opportunities each run so you need to be much more nimble and creative."
- No plan should win every time. Bosses should threaten plans.
- Do not change the throw, make the lane harder, or ask for new controls. A pin works by itself: no buttons, no targeting step during play.
- Minimal text: the whole rule in one or two short plain sentences, true to the letter. No colons in player text. Pins **advance**, never "step".
- Two copies of a pin merge into a level, so never "for each copy". Count kinds, plain pins or special pins.
- No multiplier economy ("Growth is the game, not Mult"). One rule should not multiply the whole ball without a cap.
- It must show itself on the lane: a player should see it happen. No cute art, no effect clutter.
- Turned down before: everything under No in `BACKLOG.md`, copying another pin's rule (Stand-in), Heirloom (sell to upgrade), Fresh oil.

## What every idea needs
1. **Name** (one or two words, bowling or alley flavour where it fits) and **rarity** (common, uncommon, rare) with a price.
2. **The rule** as the player's card would say it at level 1, and what levels 2 and 3 change.
3. **How it changes your play**: the decision it creates, on the ball, in the shop or across the run.
4. **Up side and down side.** If there is no down side, say why that is fine.
5. **Two or three interactions** with pins, gear or bosses that exist today, named, saying what happens.
6. **What could go wrong**: the exploit, the dead case, the confusion, or the boss that kills it.
7. **Where it came from**, with a link if it came from another game. Never invent a source. Say when a mechanic is from memory and not checked.
8. **What the player sees** on the lane, in one line.
9. **How hard to build**: small (a hook that exists), medium, or large (new physics or new state).

## How to work
- Quality over count: 8 to 12 ideas you would defend, then rank them. Mark your top three and your boldest. Say which you threw away and why.
- Say plainly what you checked (read in the code, measured, looked up) and what is only reasoned.
- Read only what you need. Do not read the game file whole (its lines are enormous): use grep with `cut`. The game is `labs/first-run-guide/index.html`.
- Change nothing in the repository. Scratch work goes in `/tmp/pins2/<your team>/`. There are only two processor cores and several teams are working at once, so no bot runs over two minutes unless your task says so.
- Your final message is your whole report, in Markdown. The main session saves it.
