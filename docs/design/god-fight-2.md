# The god fight (25 December 2026)

Josh's plan (07:21 and 07:25, in his words in `docs/decisions/bosses-and-difficulty.md`). It is in the game after any league win, at any difficulty (not the nightly league). `labs/god-fight-2/` goes straight to it. The two versions of 24 December are in git (`08de6cc`).

**How it goes**
- Ten frames. Everything you score drains its meter. Empty, its eye opens, your standing pins leap into the ball, and you have one free throw at the eye. It costs no frame, and your pins come back after it.
- The gold or the ball of the eye is a hit. The meter refills, bigger (90, 200, 220; the second was 150 until Josh emptied it with his first throw in both his fights). The third hit puts it down. Three small eyes beside the meter shut as you hit it.
- A miss gives back half a meter (Claude's choice).
- Emptied on the tenth frame, the free throw is still yours.
- Ten frames gone: she tells you not to quit, and you have one more try with its wounds kept (Claude's choice) and a full meter. A second loss is a loss, with the film.

**Its attacks**, one to a set (Josh's word for one meter), after every throw, so it doesn't change while you learn it (Claude's reading of "the attacks change too often")
| Meter | Attack |
|---|---|
| First | It stares at your best pin and takes it, unless you hit it. A taken pin is black: knock it down and it is yours again |
| Second | "Something's moving under there!", and two stones shoot up before you throw. They block three throws, then two more come |
| Third | Its ball rolls down the red strip and halves what it hits |

It doesn't attack when its meter is empty. The climbing line and the breath are out. The black pins it has are off the lane during the free throw and back after it.

**The mechanic** makes an entrance before the first throw, weirdly excited, and that stays (Josh, 09:17). In the fight she says what she sees, a few words, only when something is new (`K3SAY`). The notebook is out (Josh, 09:17); its drawings stay in `notebook-art/`.

**The charged ball** glows from the moment the pins go in until it lands (`k3Glow`).

**In the game**: it plays in game 18's place (`run.god19`). The league's own end, run total and top pins wait in the run and come back for the end card, so nothing in the fight counts for records. Closing the game anywhere in it, the cover says Continue and it picks up there; closed during the cutscene, the cutscene plays again. Beaten, the card says The god sleeps, with its eye as a seventh face. Lost, it says League champions as ever, with one line about the god. The hints stay in the cutscenes: it is on no list of bosses.

**Parts**: `tools/god/fight.js` (rules, her words, saving), `scene.js`, `attacks.js`, `cut.js`, `end.js`, `lose.js`, `sound.js`; `install.py` puts them in the game and builds the lab; `flow-test.js [game|play]` (the way in and out), `fight-page-test.js` (the fight), `bot.js`, `play.js` for the playtesters. Everything older is in `tools/archive/god/`; those builds no longer run on today's game.

**Balance bot**, 14 fights a rack with a shaky hand (200 ms): 26% win on the first try, 81% by the second. Line crossers is the hard rack (none on the first try). The eye throw hits about 95%. No new players on this version yet.

**Josh's fights** in the lab: won on frame 10 (09:17) and frame 8 (09:37), both first try, six for six at the eye.
