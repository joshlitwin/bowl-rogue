# End screens: how other games show a round won and a run lost

29 November 2026. Written for Josh's call of 28 November: the win card and the Run over screen "need to be clearer and better explained without being obvious and overly explicit."

The lab that goes with this study is [`labs/end-screens/index.html`](../../../labs/end-screens/index.html) (three versions of both screens, with the run of 28 November on them). The earlier study in [`docs/research/roguelike-depth/`](../roguelike-depth/overview.md) covers what Balatro and Slay the Spire do during play; this one covers only what they show when a round or a run ends.

How far to trust this: I read wikis, developer interviews and design write-ups. I could not watch the games, so anything about exact position, colour or timing that a source did not state is left out. Each game has a short "not confirmed" line.

## Balatro

**A round won, and what it paid.** The round stops the moment the score requirement is met, and a cash-out screen takes over. It lists where the money came from as separate lines: a fixed reward for the kind of blind, a dollar for each hand not used, money from any Jokers that pay at the end of a round, and interest on what you are holding ([Balatro Wiki, Gameplay loop](https://balatrowiki.org/w/Gameplay_loop); [Balatro Wiki, End of round](https://balatrowiki.org/w/End_of_round)). The fixed reward is $3, $4 or $5 for the small, big and boss blind; unused discards pay nothing ([game-mechanics notes, shop economy](https://saschb2b.github.io/game-mechanics/games/balatro/shop-economy)).

**What is animated.** The big animation belongs to the hand, before the cash-out: each card and Joker takes its turn adding to the total, and the numbers tick up while the sound climbs ([GMTK, Balatro's "cursed" design problem](https://gmtk.substack.com/p/balatros-cursed-design-problem)). When a hand is worth more than the round needs, the score boxes catch fire, from a flicker to a blaze that shakes the digits; the developer built that effect in one night ([GamesRadar](https://www.gamesradar.com/games/roguelike/after-winning-big-at-the-game-awards-and-taking-hours-of-our-time-in-2024-balatro-creator-reveals-their-most-productive-night-resulted-in-one-of-the-games-most-satisfying-features)).

**A run lost.** A Game Over screen with two ways out: a new run or the main menu ([Balatro Wiki, Gameplay loop](https://balatrowiki.org/w/Gameplay_loop)). The jester mascot stands beside the results and makes a pun at your expense; after a win the pun is kinder ([TV Tropes](https://www.tvtropes.org/pmwiki/pmwiki.php/VideoGame/Balatro)).

**What to do next.** One button on the cash-out screen, and it leads to the shop ([Balatro Wiki, Gameplay loop](https://balatrowiki.org/w/Gameplay_loop)).

**What is left out.** The game never tells you beforehand what a hand will score; you watch it add up ([GMTK](https://gmtk.substack.com/p/balatros-cursed-design-problem)). The cash-out has no sentence explaining interest or the unused-hand dollar. Each is a line with an amount, seen every round.

**How it teaches.** By itemising. A player who sees "hands left" pay a dollar each, round after round, learns that finishing early is worth money without being told. The fire teaches "you beat it with room to spare" with no words at all; the developer's own first reaction on seeing fire was confusion, and it made sense once the hand's worth was compared with the requirement ([GamesRadar](https://www.gamesradar.com/games/roguelike/after-winning-big-at-the-game-awards-and-taking-hours-of-our-time-in-2024-balatro-creator-reveals-their-most-productive-night-resulted-in-one-of-the-games-most-satisfying-features)).

*Not confirmed:* the order of the cash-out lines, how they animate, and which stats the Game Over screen lists.

## Slay the Spire

**A fight won, and what it paid.** No score screen. The reward is the next decision: a card reward offers three cards, you take one or skip ([Slay the Spire Wiki, Card Rewards](https://slay-the-spire.fandom.com/wiki/Card_Rewards)).

**A run lost (or won).** The run is scored from its stats, and the score goes toward opening new cards and relics for that character ([wiki.gg, Score](https://slaythespire.wiki.gg/wiki/Score)). The score is a list of named lines: floors climbed, enemies slain, elites and bosses killed, then bonuses with names of their own for things like beating a boss without taking damage, a deck with no duplicates, or a very large deck ([wiki.gg, Score](https://slaythespire.wiki.gg/wiki/Score)). Players describe watching the score build up at the end of a run, and note that the list of past runs keeps the total but not the breakdown ([Steam discussion](https://steamcommunity.com/app/646570/discussions/0/1694914736014793667)).

**What to do next.** The score feeds the unlocks, so a lost run still moves something forward ([wiki.gg, Score](https://slaythespire.wiki.gg/wiki/Score)).

**The sequel's change.** Slay the Spire 2 added badges at the end of a run: short notes on what was particular to this run, such as a boss beaten without losing health, or gold you forgot to spend. The studio's stated aim was to make runs feel distinct ([PC Gamer](https://www.pcgamer.com/uk/games/card-games/slay-the-spire-2-adds-end-of-run-badges-to-let-you-know-what-was-unique-about-each-adventure-in-latest-beta-patch/)). Its daily run shows floor reached, badge count and time as separate figures instead of one number to decode ([SpireBuilds guide](https://www.spirebuilds.com/guides/slay-the-spire-2-daily-run-scoring-badges-guide)).

**How it teaches.** The named bonus lines are a quiet list of things worth trying. A player who sees a line for a no-duplicates deck has been told that such a deck is a plan, without a tutorial saying so.

*Not confirmed:* the layout of the death screen and how the unlock progress is drawn.

## Peggle (an arcade score game)

**A level won.** When the last target peg is hit, the camera goes to an extreme close-up in slow motion and Beethoven's Ninth plays at full volume ([TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/Peggle)). The designers said they set out to make that moment as dramatic as they could, and took its name from the "fever" sequence of pachinko machines ([PC Gamer, The Making of Peggle](https://www.pcgamer.com/the-making-of-peggle/2/)).

**How it teaches.** The celebration is out of all proportion to the act, and it is the same every time. The size of the response is the message: this was the point of the level.

*Not confirmed:* the score tally that follows and what a failed level shows.

## Hades (a run lost, with no screen at all)

Death sends you back to the hub, where the characters have new lines about what just happened in the run: a new area reached, a particular boss ([game-mechanics notes, death as narrative](https://saschb2b.github.io/game-mechanics/games/hades/death-as-narrative)). Supergiant's stated early goal was to take the pain out of dying and restarting, so that the moment of death is not the moment a player quits ([Game Developer](https://www.gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death)).

**The lesson for a loss screen.** The first thing after a loss is something gained and somewhere to go, not a verdict.

*Not confirmed:* whether any run summary is shown on the way back.

## Principles for Temperance Lanes

1. **Itemise the pay; do not explain it.** One line or one row of coins per source. A dollar per ball left, shown as four coins and a fifth ball that stays a ball, replaces the sentence the win card shows today.
2. **Put the moment in the number, not the frame.** The score landing (a count, a slam, strikes popping in) is the celebration. Everything else on the card can be still.
3. **Show the margin.** Over the target and by how much, or short and by how much, as one bar with the target as a notch. Balatro's fire and a hatched gap say the same thing from either side.
4. **Name what did it.** A win should point at the pieces that scored (the Crown, the condition, the gear). A loss should point at what stopped it and what the rack was. This is what lets a player tell a weak build from a bad bounce.
5. **A loss shows something gained before it shows the way out.** A new best, lit, comes before New run. If nothing was gained, show how far the run got.
6. **One next step.** One main button, named for where it goes (Shop, Prize counter, New run), with the next target and boss already visible beside it.
7. **Nothing important in small dim type.** Labels at 12 px or more in the heading face at full strength; hierarchy from size and position, not from dimming. A loss needs its own colour in the two halls where the go colour and the accent are the same green.
8. **Keep it short and skippable.** Under about three seconds, and one tap ends it. A win card is seen eleven times in a full run.

## The three versions in the lab

Open [`labs/end-screens/index.html`](../../../labs/end-screens/index.html). Tabs along the top switch version and keep the screen; the arrows walk all nine screens; the four round swatches switch the level colours (the dotted one is the level that game was really played in); Replay runs the animation again; a tap on the card skips to its end; Pick marks your choice and Log has the Copy button.

| Version | Game won | Run over |
|---|---|---|
| **Counting tally** | The score counts up along a bar and passes the target notch into gold. Then one line per thing that paid, coin by coin, then the total, and the cash chip steps up a dollar at a time. | The same bar stops short and the gap is hatched. Then what stopped it, the twelve targets with the lost one marked, and three records. |
| **Big number** | The score slams in at once with the margin beside it. Three tiles say why (strikes, balls used, the condition or boss). One line pays. | The score, the gap, three tiles (the boss, the strike, the other nine balls), the run as twelve pips, records. |
| **Build recap** | The ten balls as a score sheet: strikes pop in one at a time with their points and the score climbs with them; balls not used turn into coins. Under it, the pieces that did the work. | The bar split by where the points came from (the strike, the other nine balls, the gap), what stopped it, the rack as it stood (tap a piece for what it does), records. |

Stills at 360x600: [Counting tally, game won](screens/v0-s0-360x600.png) · [boss beaten](screens/v0-s1-360x600.png) · [Run over](screens/v0-s2-360x600.png) · [Big number, game won](screens/v1-s0-360x600.png) · [boss beaten](screens/v1-s1-360x600.png) · [Run over](screens/v1-s2-360x600.png) · [Build recap, game won](screens/v2-s0-360x600.png) · [boss beaten](screens/v2-s1-360x600.png) · [Run over](screens/v2-s2-360x600.png)

### What is real on the screens

- From the run of 28 November: 285 of 250 in five balls with strikes of 105, 60, 60, 60 at x3 with a Crown, under Fresh wood; Sweep bar beaten 158 of 140 in seven balls with four strikes; lost to Rising tentacle 250 of 290 after ten balls, one strike for 108; the rack and kit at the end.
- From the game's code: pay ($5, $6, $8, plus $1 a ball left up to $4), the twelve targets, names, rules and art (pulled out by `tools/end-screens-icons.js`).
- **Stand-ins, because they were not in the brief:** the cash in the chip, the run total, the two "best" figures, and Best ball shown as a new best (to show how a new best looks). Games 6 and 9 came without ball-by-ball scores, so the Build recap shows their balls as played, with no marks. In the game every ball would have its mark and points.
- Left off Run over on purpose: the Pro shop tray of newly opened pieces. With All pieces on, as it was for this run, the game hides it.

## Recommendation

**Build recap, with the cash chip stepping up as it does in Counting tally.** Reasons:

- It is the only one that answers "why". The score sheet shows which balls made the score, and the unused balls turning into coins teaches the early-finish pay with no sentence. On Run over, the split bar shows at a glance that one strike made 108 and nine balls made 142, which is the whole story of that loss.
- It is the bowling idiom. Ten boxes with an X in them need no label.
- It is the most arcade of the three in motion: four strikes landing one after another with the score jumping each time is the score pop Josh likes, repeated.
- Counting tally explains the pay best but says nothing about the play, and it is the slowest. Big number is the fastest and the loudest but leans on two small lines of text to explain the pay, which is telling, not showing.

What I would borrow: the slam from Big number for a boss beaten only, so a boss win feels bigger than an ordinary one.

Open questions the lab cannot settle: whether the strike-by-strike reveal still feels good on a ten-ball grind (the lab shortens the gap between balls so the sheet never takes more than about two seconds), and whether "the pieces that did the work" can be chosen well by rule.

## What would change in the game file to adopt it

All in `labs/advancing-ten-pin/index.html`.

1. **Markup.** In `#win`, replace the `winPanel` canvas, `winPay`, `winNote` and `winTrack` with the score line, the ten-box sheet, the pieces row and the pay row; keep `winAhead` and `winNext`. In `#over`, replace `overTrack`, `overMsg` and `overRec` with the split bar, the "Stopped by" tile and the record line; keep the rack (`overMap`, `overGear`) at a lower height, and `overProg`.
2. **Styles.** Add the lab's `.sline`, `.meter`, `.frames`/`.fr`, `.did`, `.paybar`, `.lb` and `.dg` rules. Remove the 9 px labels (`.wpay small`, `.wgo small`, `.wboss small`, `.orec small`), the 11 px ladder (`.track span`) and the 55% pips (`.wtrack .pip`). Add a `--short` colour to each `body[data-stage]` block: in The Computer and The Arrival `--go` and `--accent` are the same colour, so a loss cannot be told from a win by colour today.
3. **Data for the sheet.** `endGame()` builds `run.pay` (`t`, `target`, `base`, `extra`, `left`). Add the game's balls to it: points, strike or not, and multiplier for each, read from `g.frames` or from the `LOG` rows of this game (`score`, `mult`, `result`). Put the same list on `run.end` for Run over.
4. **Saving.** The win card is redrawn from the save (`saveRun('win')`), so the new list has to go through `saveRun`/`loadRun`; run `npm run save-test`.
5. **`showWin()`.** Draw from that list with the lab's `frames()` and timeline (`at`, `countTo`, `play`), honour the game's `still` flag and reduced motion, and end the animation on a tap. Name the button "Prize counter" after a boss, since that is where it goes.
6. **The pieces row.** New bookkeeping. `resolve()` already gathers `r.notes` for each ball (what applied to the score). Count those over the game and show the top two or three, plus the game's condition. If that proves unreliable, ship the sheet without the row first.
7. **`showOver()` / `overProg()`.** The split bar needs strike points against other points, which is one sum over the same list. Records keep their logic; only the markup changes.
8. **Tips and tests.** `tipsWin()` hangs its tip on `.wpay .balls`; point it at the unused boxes. The `earlyend` note can go. These tools read the old ids and need a pass: `tools/advancing-tips-test.js`, `tools/progress-test.js`, `tools/flow.js`, `tools/combined-flow.js`. Then `npm test`, `npm run bot`, and screenshots at 390x700 and 360x600.

## What was checked

- `node tools/end-screens-shots.js`: 90 views (3 versions x 3 screens x 2 phone sizes x 5 palette settings), each at the end of its animation. Checks: the page does not scroll, the card is not clipped, nothing sticks out of the card, no row's parts overlap, no text under 12 px. All 90 pass. I looked at the stills for all nine screens at 360x600 and a sample at 390x700 and in each palette.
- Mid-animation frames were captured and looked at for four screens, and the count-ups, reveals, Replay, the palette switch, a piece tap, the boss tap, Pick, the Log sheet and Copy were driven with simulated taps. No script errors.
- Fonts: Google Fonts is blocked in the sandbox. The checks ran with local copies of Pixelify Sans (Medium only, so bold was synthesised) and Silkscreen, and I also looked at two screens in the fallback fonts. Real bold Pixelify on a phone may sit a pixel or two wider than what I saw.
- Not checked: a real phone, real touch, and the look of the page with the fonts as Google serves them.
