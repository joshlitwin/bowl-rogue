# Four god fights to compare (24 December 2026)

Josh, after beating the first version: "I should have X frames to knock down pins to charge the ball (up to a certain amount), and then the eye opens like those final throws and I can damage it, then repeat that until you take it down... And it's attacks try to stop you." and "Can you try three or four different types of boss battles for me to play and judge?" Lab: `labs/god-rounds/`.

One rule in all four: a black pin is yours, and knocking it down gets it back. Nothing you knock down costs you.

| Fight | The turn | Its attacks | You lose when |
|---|---|---|---|
| Charge and strike | Three throws charge the ball (at most 500), then one throw at the eye | Its ball halves what it hits; the line climbs every second round | Three rounds are up. Health 600 |
| Last pin standing | The same, with no limit on throws | Its ball keeps what it hits | It has all ten. Health 1000 |
| Open the eye | Glowing pins lift the lid, four open it, then two throws | Its ball on a glowing pin drops the lid a notch | Fourteen throws at the pins are up. Health 1000 |
| Rally | Its ball comes when you tap READY; meet it with yours and it goes back into the eye | The rally itself, a little faster each time | Three get past. Health 1500 |

- **Teaching**: her notebook falls in and lies open at a drawn page (`tools/god/notes.js`); the button by the money opens it again. After a loss the film `lose.js` ends on her starting a page, and that page (`after`) shows the one thing to do differently.
- Rules in `tools/god/rounds.js`, built by `build_rounds.py` on top of `labs/god-fight/`. Tests: `rounds-test.js` (Chrome), `rounds-play.js` (autopilot).
- Balance is a guess from a small number of autopilot fights. Rally has only been played by a bot that aims straight at the ball.
