# The god fight (25 December 2026)

Josh's plan (07:21 and 07:25, in his words in `docs/decisions/bosses-and-difficulty.md`). Lab: `labs/god-fight-2/`. The two versions of 24 December are in git (`08de6cc`).

**How it goes**
- Ten frames. Everything you score drains its meter. Empty, its eye opens, your standing pins leap into the ball, and you have one free throw at the eye. It costs no frame, and your pins come back after it.
- The gold or the ball of the eye is a hit. The meter refills, bigger (90, 150, 220). The third hit puts it down. Three small eyes beside the meter shut as you hit it.
- A miss gives back half a meter (Claude's choice).
- Emptied on the tenth frame, the free throw is still yours.
- Ten frames gone: she tells you not to quit, and you have one more try with its wounds kept (Claude's choice) and a full meter. A second loss is a loss, with the film.

**Its attacks**, one to a set (Josh's word for one meter), after every throw, so it doesn't change while you learn it (Claude's reading of "the attacks change too often")
| Meter | Attack |
|---|---|
| First | It stares at your best pin and takes it, unless you hit it. A taken pin is black: knock it down and it is yours again |
| Second | Two stones come up in front of the line for two throws, then two more |
| Third | Its ball rolls down the red strip and halves what it hits |

It doesn't attack when its meter is empty. The climbing line and the breath are out. The black pins it has stay on the lane during the free throw, in the way.

**The mechanic** makes an entrance before the first throw, weirdly excited, and that stays (Josh, 09:17). In the fight she says what she sees, a few words, only when something is new (`K3SAY`). The notebook is out (Josh, 09:17); its drawings stay in `notebook-art/`.

**The charged ball** glows from the moment the pins go in until it lands (`k3Glow`).

**Parts**: rules `tools/god/round2.js`, attack pictures `attacks.js`, build `build_round2.py`, `round2-test.js` (Chrome, whole wins and losses, reloads), `round2-bot.js`, `play.js` for the playtesters.

**Balance bot**, 12 fights a rack with a shaky hand (200 ms): wins 36% on the first try, 83% by the second; the eye throw hits about 95%, so the frames are the hard part. The meters were set from real throws by Kai, Priya and Josh (about 20 for the first two, then 60 to 80). No new players on this version yet.

**Josh's fight** (09:17): 3, 41, 100 (eye), 187 (eye), 13, 52, 118, 23, 39 (eye). Won on frame 10 of the first try.
