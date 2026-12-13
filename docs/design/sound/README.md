# Sound

Status, 13 December 2026: **the Sound Lab is refreshed from the game.** `labs/sound/` plays the game's own sound block, picks, trims and band (built by `python3 tools/sound-lab/refresh.py` from `labs/grown-pins/index.html`): 33 events, the game's sound first and marked, the other candidates beside it, the eight level songs in three arrangements. Josh's picks there are the next change to the game's `SND.use(...)` line. Checks: `node tools/sound-lab/test.js`.

Status, 9 December 2026: **in the game, picked by Claude from the research, not yet heard by anyone.** Josh asked for educated choices instead of listening through the lab; the picks, the reasons, the new sounds (the score card's ticks, bumps and slam, the shop's small sounds, run won), the music's arrangements and the levels are in [`PICKS.md`](PICKS.md), built from [`RESEARCH.md`](RESEARCH.md). The game's copy of the block (`labs/advancing-ten-pin/index.html`, between `//SND-START` and `//SND-END`) is this lab's block with an "IN THE GAME" section added at its end; the lab itself is unchanged and still plays only its own 73 candidates. Sound and Music switches are in the game's Menu (Your rack).

Status, 29 November 2026: **nobody has heard any of this yet.** The sounds were written and measured in a sandbox with no speakers. Everything below about how a sound "reads" is intent; the numbers are what could be checked. The page to listen on is [`labs/sound/`](../../../labs/sound/index.html) (the Sound Lab).

- Page: `labs/sound/index.html`. The sound code is the block between `//SND-START` and `//SND-END`: one object, `SND`, made by `makeSND()`. Web Audio only, no files, no libraries.
- Check: `node tools/sound-test.js` (add `--shots <dir>` for screenshots, `--json <file>` for the numbers).
- 23 events, 73 candidates (at least three for every event), three music loops.

The first Sound Lab was a board of buttons with Like / Not yet under it. Josh, after trying it: "please create a different picker for sound that lets me choose per sound." This version is that picker.

## What the page has

Four screens, none of which scrolls at 390x700 or 360x600. Mute is top right; the three level sliders (All, Effects, Music) and the line about the phone's silent switch are under every screen. Type is the game's: Fugaz One for headings and names, Jost for everything else.

- **Pick.** One game event per screen, named for what it is, with its group and position ("Scoring · 9 of 23"). Every candidate is a large button named for what it sounds like. Tapping one plays it and chooses it; tapping it again replays it. Under them:
  - for a family (a pin falling by value, a strike by multiplier, a break-through by cost) a row of steps. Tapping the candidate plays the whole ladder in order; a step button plays that one step of the candidate last tapped. He picks the family once.
  - a button that plays the candidate inside a moment ("In a seven-pin cascade", "After the roll and the hit", "After a tap"). Every other sound in the moment is his pick for that event, or the default where he has not chosen.
  - **None of these**, which opens one-tap reasons (too harsh, too soft, too long, too cute, too plain, not bowling, other, no reason), and **No sound here** for an event he would rather leave silent. Tapping No sound here again clears it.
  - Previous and Next. Nothing advances by itself.
  - on "A pin falls" only: **Climb with each pin** (each pin in a ball starts one scale step above the last).
- **All sounds.** Every event in a list, in three pages (Lane, Scoring, Shop and claw). Each row shows the current pick, "not chosen", "none of these (reason)" or "no sound", and jumps to that event. A count of how many are decided. **Play a whole ball with my picks** (ball return, release, roll, impact, ten pins, strike x3, target reached) and **Play a whole shop and claw turn with my picks** (tap, can't afford, purchase, power placed, sale, shake, claw travel, grab, prize).
- **Music.** Three loops for the early evening level, picked the same way: one of three, None of these with a reason, or No music. Tapping a loop starts it. Four part switches (Bass, Keys, Lead, Drums), Stop music, and Play a ball over it.
- **Log.** The summary on screen, **Copy**, and Clear picks and history (two taps).

Starting a sound cuts whatever effect was still ringing (`SND.cut()`), so two candidates can be compared back to back. Music is not cut.

Saved in `localStorage`: `soundlab-picker` (picks, climb, music choice, part switches, where he was), `soundlab-history` (the last 300 taps), `soundlab-levels`. Nothing touches the game's keys.

## What Copy gives

Plain text, the summary first and the tap-by-tap history after it. One line per event: the event's name, then the candidate's name, or `none of these (reason)`, or `no sound`, or `not chosen`. Then the music line, the levels, and one line that can be pasted into code. For example:

```
Temperance Lanes sound picks, 2026-11-29 22:01 UTC
19 of 23 decided, 4 none of these, 0 not chosen
LANE
Ball lands on the lane: Lane thud
Ball rolls down the lane: no sound
Ball hits the pins: Kettle drum and rim
Gutter ball: Hollow clunk
Standing pins advance: none of these (too cute)
A pin breaks through: Cracked bell
Ball comes back: Rumble and knock
A power fires: no sound
SCORING
A pin falls: Wood and chime, climbing with each pin
Strike: Arcade jackpot
Target reached: none of these (too cute)
Boss appears: Tolling bell
Boss beaten: Crash and three chords
Run over: no sound
SHOP AND CLAW
Purchase: Mallet chord
A piece is sold: Drawer and coins
Can’t afford it: none of these (too cute)
Power placed on a pin: Ratchet and clamp
Claw moving: Geared motor
Claw grabs: no sound
Shake: Bell-tree shake
Prize drops into the tray: Bell trill and coins
Button tap: none of these (too cute)
MUSIC
Early evening level: Sparse and cool (parts off: drums)
Levels: all 0.50, effects 0.50, music 0.50
SND.use({"release":"thud","roll":"off","impact":"drum","gutter":"clunk","breakThrough":"bell","ballReturn":"rumble","power":"off","pin":"wood","strike":"arcade","bossAppear":"toll","bossBeaten":"chords","runOver":"off","buy":"mallet","sell":"till","place":"clamp","clawMove":"motor","clawGrab":"off","clawShake":"bells","prize":"bells","climb":true,"music":"cool"})


HISTORY (279 taps)
HH:MM:SS Ball lands on the lane: chose and played Lane thud
HH:MM:SS Ball lands on the lane: played Lane thud in a throw
(one line per tap)
```

(The summary above is what the test's synthetic clicks produced, not a person's picks. The two history lines show the format.)

## How the picks map to `SND.use`

`SND.use(picks)` takes the object on the last summary line. Keys are event names (the `SND` function names); values are a variant name or `'off'`.

- `{pin:'wood'}`: `SND.pin(...)` plays the Wood and chime candidate from then on.
- `{gutter:'off'}`: `SND.gutter()` is a no-op.
- An event that is missing, misspelt, "none of these" or not chosen goes back to its default (the first candidate listed below), so a saved set can be applied as it is.
- `climb:true|false` is the Climb with each pin switch. `music:'hall'|'cool'|'bright'|'off'` is the loop `SND.music.start(level)` plays.
- Any single call can still name a variant: `SND.buy({variant:'coin'})`.
- `SND.variants` lists the variant names per event, `SND.defaults` the defaults, `SND.pick` what is set now.

Once the set is final, the unused variants can be deleted from the block; `def(event,{...})` only needs the ones that are left.

## Events and where they fire

Function names are in `labs/advancing-ten-pin/index.html` as of 29 November. Two events are new in this version: **A power fires** and **A piece is sold**.

| # | Event | Group | SND call | Where it fires in the game |
|---|---|---|---|---|
| 1 | Ball lands on the lane | Lane | `release()` | `throwBall()`, where `g.mode='roll'` is set |
| 2 | Ball rolls down the lane | Lane | `roll(dur,{open:true})` returns `{stop()}` | Start with the release; stop at the first pin to fall (or when `g.sim.done`) |
| 3 | Ball hits the pins | Lane | `impact(power)` | `loop()`, the first pin of a ball to get `p.popped` |
| 4 | Gutter ball | Lane | `gutter()` | `resolve()`, when `head==='Gutter'` |
| 5 | Standing pins advance | Lane | `advance(count)` | `resolve()`, where `g.step` is set, with `st.kept.length` |
| 6 | A pin breaks through | Lane | `breakThrough(cost)` | `resolve()`, in `st.broke.forEach` where the negative pop is pushed; one call with the largest cost, about 0.3 s later so it lands as the pin crosses the line |
| 7 | Ball comes back | Lane | `ballReturn()` | Suggested once per game in `startGame()`, not every ball |
| 8 | A power fires | Lane | `power()` | New. Suggested where a power's effect is put on the lane (`fxAdd`); the exact line has not been checked against the game |
| 9 | A pin falls | Scoring | `pin(value,{n})` | `loop()`, the line that does `g.pops.push({x:p.x,y:p.y,v:p.v,t:0})`; `n` is how many have fallen this ball |
| 10 | Strike | Scoring | `strike(mult)` | `resolve()`, when `r.strike`; `mult` is `r.m` |
| 11 | Target reached | Scoring | `win()` | `endGame()`, `won&&!final` with no boss |
| 12 | Boss appears | Scoring | `bossAppear()` | `showIntro()` |
| 13 | Boss beaten | Scoring | `bossBeaten()` | `endGame()`, `won&&BOSS` (and Run complete) |
| 14 | Run over | Scoring | `runOver()` | `endGame()`, not won (before `showOver()`) |
| 15 | Purchase | Shop and claw | `buy()` | `buy(o)` |
| 16 | A piece is sold | Shop and claw | `sell()` | New. `pwSell()` (it used the purchase sound before) |
| 17 | Can’t afford it | Shop and claw | `deny()` | The shop offer click handler, the `run.cash<o.cost` branch |
| 18 | Power placed on a pin | Shop and claw | `place()` | `shopTap()` in the `pending.kind==='pow'` and `'move'` branches; `clawPlace()` |
| 19 | Claw moving | Shop and claw | `clawMove()` returns `{stop()}` | `clawGrab()` starts it; `clawStep()` stops it when the phase becomes `close`, restarts at `up`, stops at `drop` |
| 20 | Claw grabs | Shop and claw | `clawGrab()` | `clawStep()`, phase `down` to `close` |
| 21 | Shake | Shop and claw | `clawShake()` | `clawShakeIt()` |
| 22 | Prize drops into the tray | Shop and claw | `prize()` | `clawStep()`, phase `drop`, when `it.door` is set |
| 23 | Button tap | Shop and claw | `tap()` | One delegated click listener for buttons that have no sound of their own |

Not covered: the READY tap and the needle. The throw's feel is not to be changed, so they have no sound until Josh asks for one.

## Candidates

For most events there is one from the real alley (wood, rumble, mechanical), one arcade (square-wave synth), and one in between or musical (a bell, a mallet, a chord). The sounds from the first lab are still here, as the default of their event or as another candidate, with two changes: "Clunk, falling tone" for the gutter is gone (it measured the same as Hollow clunk), and the break-through sounds were retuned so that each one's length rises at every step of cost.

**1. Ball lands on the lane** (`release`)

| Candidate | Variant name | What it is |
|---|---|---|
| Lane thud (default) | `thud` | Alley. A short low thump with a knock in it: the ball landing on wood. The sound from the first lab |
| Launch whoosh | `whoosh` | Arcade. A rising rush of noise with a quick square-wave slide up under it |
| Low mallet note | `mallet` | Musical. One low C on a wooden bar, with the fifth above it, quietly |

**2. Ball rolls down the lane** (`roll`)

| Candidate | Variant name | What it is |
|---|---|---|
| Rumble that builds (default) | `build` | Alley. Lane rumble that gets brighter and louder toward the pins (tension) |
| Rumble that fades | `away` | Alley. The same rumble fading down the lane, which is what a bowler hears |
| Rising synth tone | `riser` | Arcade. A two-oscillator tone that climbs nearly two octaves and trembles faster as it goes |
| Ticking over the boards | `boards` | In between. Dry wooden ticks, closer together and higher as the ball crosses the boards, over a faint rumble |

**3. Ball hits the pins** (`impact`)

| Candidate | Variant name | What it is |
|---|---|---|
| Wooden crack (default) | `crack` | Alley. The crack of the rack being hit, with the room's slap behind it |
| Arcade punch | `punch` | Arcade. A square and a saw dropping three octaves in 150 ms: a punch, with very little noise in it |
| Kettle drum and rim | `drum` | Musical. A tuned low drum (G) that rings for half a second, with a rim click on top |

**4. Gutter ball** (`gutter`)

| Candidate | Variant name | What it is |
|---|---|---|
| Hollow clunk (default) | `clunk` | Alley. A hollow clunk and the ball rolling off down the channel. Flat, not a joke sound |
| Two falling blips | `blips` | Arcade. Two square blips, the second a fifth lower |
| Two low mallet notes | `mallet` | Musical. Two low mallet notes, E then C, the second left to ring |

**5. Standing pins advance** (`advance`)

| Candidate | Variant name | What it is |
|---|---|---|
| Pinsetter shuffle (default) | `shuffle` | Alley. The pinsetter shuffling the rack forward: three clicks and a knock over a low hum. Quiet |
| Two quick blips | `synth` | Arcade. Two quick square blips, up a fourth. The quietest candidate in the set |
| Mallet step up | `mallet` | Musical. Two mallet notes, up a whole step |

**6. A pin breaks through** (`breakThrough`)

| Candidate | Variant name | What it is |
|---|---|---|
| Low thud and buzz (default) | `thud` | In between. A low thump with a buzz under it. Lower and longer as the cost grows |
| Alarm blips | `alarm` | Arcade. Falling square blips: two at a cost of 1 or 2, three at 4 or 8, four at 16 or 32, lower and slower each step |
| Cracked bell | `bell` | Musical, on purpose sour. Two bells a little out of tune with each other, no room echo. Lower and longer as the cost grows |

**7. Ball comes back** (`ballReturn`)

| Candidate | Variant name | What it is |
|---|---|---|
| Rumble and knock (default) | `rumble` | Alley. Rumble under the lane, then the ball knocking into the rack twice |
| Synth sweep and ping | `synth` | Arcade. A sweep up two octaves and two pings |
| Three bells and a mallet | `bells` | Musical. Three bells rising (C, G, C) and one mallet note on top |

**8. A power fires** (`power`)

| Candidate | Variant name | What it is |
|---|---|---|
| Spark zap (default) | `zap` | Arcade. A fast downward zap with a spark of noise |
| Struck chime | `chime` | Musical. One struck chime and a softer one above it, in the pin chimes' scale |
| Relay clack | `clack` | Alley, mechanical. Two relay clicks and a small thump |

**9. A pin falls** (`pin`)

| Candidate | Variant name | What it is |
|---|---|---|
| Wood and chime (default) | `wood` | Alley and musical. Every pin cracks like wood; a chime on top grows with the value |
| Arcade blips | `arcade` | Arcade. Square blips: one, two, three, four, then runs |
| Till bells | `till` | Musical. Metal till bells, one more per step |
| Bare pins, no notes | `pins` | Alley only. No notes at all: more pins knocking, then a thump, then the rack rattling on |

**10. Strike** (`strike`)

| Candidate | Variant name | What it is |
|---|---|---|
| Crash and chord (default) | `crash` | In between. The rack going over, then one stamped chord per multiplier step, the last held |
| Arcade jackpot | `arcade` | Arcade. The rack going over, then a run of blips with a low note per step, a trill and a held note |
| Crash and pinsetter | `rattle` | Alley only. The rack going over, pins tumbling, the pinsetter coming down once per step, the sweep |
| Crash and bell peal | `peal` | Musical. The rack going over, then one big bell per step, climbing, and a chord of bells at the end |

**11. Target reached** (`win`)

| Candidate | Variant name | What it is |
|---|---|---|
| Rising bells and chord (default) | `bells` | Musical. Four rising bells and a chord |
| Arcade fanfare | `arcade` | Arcade. A seven-note square run, a trill and a held top note |
| Pins and counter bell | `alley` | Alley. Four pins going over, then the bell on the counter, twice |

**12. Boss appears** (`bossAppear`)

| Candidate | Variant name | What it is |
|---|---|---|
| Low hit and grind (default) | `grind` | In between. A low hit and two notes a semitone apart grinding under it, with a tritone on top |
| Arcade warning | `siren` | Arcade. A two-note square warning, six times, over a low drone |
| Tolling bell | `toll` | Musical. A big low bell struck twice, the second a semitone lower |

**13. Boss beaten** (`bossBeaten`)

| Candidate | Variant name | What it is |
|---|---|---|
| Crash and three chords (default) | `chords` | In between. A pin crash, a rising run and three chords: the biggest fanfare from the first lab |
| Arcade victory run | `arcade` | Arcade. A run that speeds up, three stamped chords, a trill and a held note |
| Bells in turn, then all | `peal` | Musical. Eight bells rung in turn, then four together |

**14. Run over** (`runOver`)

| Candidate | Variant name | What it is |
|---|---|---|
| Four falling notes (default) | `lights` | Musical. Four falling notes, each darker, and a thud: the lights going down |
| Arcade power-down | `powerdown` | Arcade. A tone sliding down more than three octaves while its filter closes, ticks slowing, a thud |
| Breakers off, hum dies | `breakers` | Alley. Three breakers thrown, the hall's hum dropping with each and then sagging away |

**15. Purchase** (`buy`)

| Candidate | Variant name | What it is |
|---|---|---|
| Till drawer and bell (default) | `till` | Alley. Till drawer and bell |
| Coin blip | `coin` | Arcade. Two square notes, up a fourth |
| Mallet chord | `mallet` | Musical. A quick three-note mallet chord (C, E, G) |
| Coin in the slot | `slot` | Alley, the machine side. A coin clinking down a slot and landing in the box |

**16. A piece is sold** (`sell`)

| Candidate | Variant name | What it is |
|---|---|---|
| Drawer and coins (default) | `till` | Alley. The drawer, then four coins counted out |
| Falling coin blip | `coin` | Arcade. The coin blip turned round: down a fourth |
| Mallet notes down | `mallet` | Musical. Three mallet notes down (G, E, C) |

**17. Can’t afford it** (`deny`)

| Candidate | Variant name | What it is |
|---|---|---|
| Two low buzzes (default) | `buzz` | Arcade. Two short low buzzes |
| Knock on the counter | `knock` | Alley. Two knuckle knocks on the counter |
| One damped note | `mallet` | Musical. One damped low note with the tritone in it: a short "no" |

**18. Power placed on a pin** (`place`)

| Candidate | Variant name | What it is |
|---|---|---|
| Snap, rise and bell (default) | `snap` | In between. A snap, a short rise and one bell |
| Arcade power-up | `arcade` | Arcade. Five square notes straight up, the last held |
| Ratchet and clamp | `clamp` | Alley, mechanical. Three ratchet clicks and a clamp closing |

**19. Claw moving** (`clawMove`)

| Candidate | Variant name | What it is |
|---|---|---|
| Geared motor (default) | `motor` | Mechanical. A small geared motor, with a click as it starts and stops |
| Stepping blips | `blips` | Arcade. Square blips twelve times a second, stepping between two pitches |
| Two soft notes in turn | `pulse` | Musical. Two soft notes (C and G) taking turns |

**20. Claw grabs** (`clawGrab`)

| Candidate | Variant name | What it is |
|---|---|---|
| Servo and two clicks (default) | `servo` | Mechanical. A servo whine down and two metal clicks |
| Arcade pinch | `pinch` | Arcade. A quick square slide down two octaves and one blip |
| Metal jaws ring | `clang` | Musical. Two metal bars struck together and left to ring |

**21. Shake** (`clawShake`)

| Candidate | Variant name | What it is |
|---|---|---|
| Prizes rattle (default) | `rattle` | Mechanical. Prizes rattling in the case: nine knocks |
| Arcade jiggle | `jiggle` | Arcade. Ten square blips swapping between two notes |
| Bell-tree shake | `bells` | Musical. A bell-tree: sixteen small high bells |

**22. Prize drops into the tray** (`prize`)

| Candidate | Variant name | What it is |
|---|---|---|
| Bell trill and coins (default) | `bells` | In between. Three bounces, a bell trill with coins under it, a chord. The slot-machine moment |
| Rising payout run | `arcade` | Arcade. Three bounces, then a run that speeds up as it climbs, a held note |
| Thunk and coin pour | `coins` | Alley, the machine side. Three bounces, then 26 coins pouring into the tray. No tune |

**23. Button tap** (`tap`)

| Candidate | Variant name | What it is |
|---|---|---|
| Soft tick (default) | `tick` | Arcade. A tiny falling tick |
| Wood knock | `knock` | Alley. A knuckle on wood |
| Small bell | `bell` | Musical. One small high bell |


### The ladders

Higher must sound like more, not only higher: each step adds something. All pin chimes sit on one five-note scale (C major pentatonic), so any cascade of mixed values makes a chord, not a clash.

| Pin value | Wood and chime | Arcade blips | Till bells | Bare pins, no notes |
|---|---|---|---|---|
| 1 | The wooden crack alone | One blip | One bell | One pin knocking |
| 2 | + one soft chime | Two notes | Two bells | Two knocks and the pin's hollow body |
| 4 | + the chime's octave | Three notes | Three bells | Three knocks and a short rattle |
| 8 | + a second note a fifth up | Four notes and a low note under them | Four bells | Four knocks, a thump, a longer rattle |
| 16 | A three-note run and the room's echo | A six-note run, louder | Five bells and the till drawer | Six knocks, a bigger thump, the rack rattling on |
| 32 | A five-note run, a low thump, a high shimmer | An eight-note run, a held two-voice tone, sparkle | Six bells, the drawer, a long last bell and a bell-tree shimmer | Nine knocks, the biggest thump, the longest rattle |

- **Strike**: every candidate starts with the same rack crash. Each multiplier step above 1 then adds one chord (Crash and chord), one run of blips with a low note (Arcade jackpot), one pinsetter clunk and five more tumbling pins (Crash and pinsetter), or one bell (Crash and bell peal). The Pick screen's steps are x2, x3, x4 and x6.
- **A pin breaks through**: every candidate gets lower and longer as the cost goes 1, 2, 4, 8, 16, 32.

## Music

Three sketches for level 1, the early evening hall, all in C (the key of the pin chimes) and all with the same four parts.

| Loop | Variant | What it is |
|---|---|---|
| Walking bass and vibes (default) | `hall` | 12 bars at 92, swung. Walking bass, soft keys on the chords, a few vibraphone notes, brushes. C, Am, Dm, G / C, Am, F, G / Em, Am, Dm, G. The loop from the first lab |
| Sparse and cool | `cool` | 8 bars at 76, straight. One long bass note a bar with a pickup, electric-piano chords left to ring (Cmaj9, Am7, Fmaj7, G6 / Cmaj9, Em7, Fmaj7, G), a high bell now and then, one rim tick a bar |
| Upbeat shuffle | `bright` | 12 bars at 112, shuffled. A bouncing boogie bass, short organ stabs off the beat, a mallet riff, kick, clap and hat. C, C, F, C / F, F, C, Am / Dm, G, C, G |

Each is scheduled a bar at a time on the audio clock, and notes ring across the join, so there is no seam to hide. Big stings (strike, target reached, boss, prize, Run over) dip the music for about a second (`SND.duck`).

Plan for the other levels (unchanged, not built; `music.start(level)` takes the level but plays the chosen level 1 loop for all of them today):

| Level | Change from level 1 |
|---|---|
| After Close | Same chords, slower (about 80). Drums out. The bass becomes one long note per bar. Keys become a slow, slightly detuned pad. The lead stays but with long gaps. A faint machine hum underneath |
| The Computer | Same melody notes, no swing, about 104. Square and pulse waves only: the chords become a 16th-note arpeggio, the bass a short pulse, the drums a noise tick |
| Arrival | Half time (about 66). Bass and keys an octave lower and wider, held. The lead comes back an octave up as bells. The last four bars stay on G instead of resolving |

## Wiring SND into the game

Done on 9 December as below, with two departures: the function names are today's (the drag-and-drop shop's `drop()`/`back()`, `ringRead`'s Sell, the Reroll and Undo buttons, `tallyTick`'s steps, `gameWon`/`endGame`), and the strike plays on the score card's Strike step rather than in `resolve()`. See `PICKS.md` for where each sound fires.

1. Copy the block between `//SND-START` and `//SND-END` into `labs/advancing-ten-pin/index.html`, outside `//SIM-START`..`//SIM-END`. The sim stays silent and the bots stay deterministic.
2. Call `SND.use({...})` once with the line from Josh's pasted log.
3. Unlock on the first touch: `['touchend','click'].forEach(e=>document.addEventListener(e,()=>SND.unlock(),{capture:true,passive:true}))`. On `visibilitychange`, resume `SND.ctx` if it is not running.
4. Add the calls from the events table. The two that need state:
   - In `throwBall()`: `SND.release(); g.rollSnd=SND.roll(1.6,{open:true}); g.fellN=0;`
   - In `loop()` where a pin pops: `if(!g.fellN){g.rollSnd&&g.rollSnd.stop();SND.impact(1);} SND.pin(p.v,{n:g.fellN++});` and stop the roll when `g.sim.done` if nothing fell.
5. With no AudioContext (jsdom, the bots), before the first touch, or for an event set to `'off'`, every call is a no-op (checked by `tools/sound-test.js`). Nothing needs guarding at the call sites.
6. Keep sound settings (mute, levels) in their own `localStorage` key, not in `advten-save` or `advten-progress`.
7. `SND.cut()` silences every effect that is sounding or queued; worth calling when a screen is left.
8. The lab asks iOS for the "playback" audio session so it is heard with the silent switch on. Leave that out of the game: a game should stay quiet when the phone is on silent.

Stacking is handled inside `SND`: pin onsets are never closer than 22 ms (pins that fall in the same frame come out as a quick rattle), at most 6 pin sounds ring at once (the least valuable is cut first), and everything goes through a compressor and then a soft clip with a ceiling of 0.97.

## Measurements

From `node tools/sound-test.js` in headless Chrome, 29 November: 170 checks, all passing. Each sound was rendered through an `OfflineAudioContext` at 44.1 kHz, mono, all levels at 1. "Length" is from the first to the last sample above −40 dB of full scale, so it includes the room's echo. "Peak above 300 Hz" is the peak after a steep 300 Hz highpass: roughly what a phone speaker can reproduce.

### The page

- Loads with no page or console errors. 359 synthetic control presses threw nothing: every candidate, every step, every context button, both refusals with a reason on every event, the overview's pages, rows and two sequences, and every control on the music screen.
- 30 screens at each of 390x700 and 360x600 (all 23 events on the Pick screen, the reasons panel, the three overview pages, music, music with reasons, log): none scrolls, nothing leaves the screen, no button text is clipped, no overview row's two labels touch, the whole summary fits the log box. Smallest button: 35 px high (the tabs; the family step buttons are 36 px, overview rows 36 to 40 px, Previous and Next 44 px). Candidate buttons are 72 to 80 px high at 390x700 and 47 to 79 px at 360x600 (47 px where an event has four candidates and a step row).
- Fugaz One and Jost were loaded for the layout check and the screenshots, from local copies.
- After a reload the picks, the music choice, the part switches, the levels and the screen are the same, `SND.use` has applied them, and going back to an event shows its candidate, No sound here, or None of these with its reason.
- Copy puts the text above on the clipboard (the test replaces `navigator.clipboard.writeText` to read it): one line for each of the 23 events before the history, the music line, the levels, a `SND.use(...)` line that parses, then the history.

### Every candidate

All 73 candidates (120 renders counting each step of a family) are not silent, peak under 1.0 after the limiter, have a peak of at least 0.08 above 300 Hz, and are within tolerance of their intended length. The tolerance is 40% of the intended length (or 0.3 s if that is more), plus up to 0.35 s on the long side for the room's echo. Families are shown at their first and last step.

| Event | Candidate | Intended length (s) | Measured length (s) | Peak after limiter | Peak before limiter | Peak above 300 Hz | Spectral centroid (Hz) |
|---|---|---|---|---|---|---|---|
| Ball lands on the lane | Lane thud | 0.12 | 0.074 | 0.55 | 0.379 | 0.17 | 124 |
| Ball lands on the lane | Launch whoosh | 0.22 | 0.142 | 0.396 | 0.273 | 0.328 | 841 |
| Ball lands on the lane | Low mallet note | 0.4 | 0.669 | 0.601 | 0.415 | 0.228 | 146 |
| Ball rolls down the lane | Rumble that builds | 1.4 | 1.443 | 0.513 | 0.354 | 0.463 | 621 |
| Ball rolls down the lane | Rumble that fades | 1.4 | 1.423 | 0.472 | 0.325 | 0.333 | 627 |
| Ball rolls down the lane | Rising synth tone | 1.4 | 1.421 | 0.443 | 0.305 | 0.599 | 609 |
| Ball rolls down the lane | Ticking over the boards | 1.4 | 1.363 | 0.437 | 0.301 | 0.39 | 927 |
| Ball hits the pins | Wooden crack | 0.5 | 0.649 | 0.781 | 0.648 | 0.414 | 1252 |
| Ball hits the pins | Arcade punch | 0.5 | 0.856 | 0.775 | 0.675 | 0.76 | 605 |
| Ball hits the pins | Kettle drum and rim | 0.7 | 0.85 | 0.74 | 0.557 | 0.467 | 209 |
| Gutter ball | Hollow clunk | 0.6 | 0.43 | 0.724 | 0.537 | 0.277 | 459 |
| Gutter ball | Two falling blips | 0.34 | 0.248 | 0.385 | 0.265 | 0.353 | 403 |
| Gutter ball | Two low mallet notes | 0.9 | 0.932 | 0.525 | 0.362 | 0.147 | 146 |
| Standing pins advance | Pinsetter shuffle | 0.4 | 0.358 | 0.308 | 0.212 | 0.168 | 139 |
| Standing pins advance | Two quick blips | 0.16 | 0.101 | 0.173 | 0.119 | 0.255 | 831 |
| Standing pins advance | Mallet step up | 0.6 | 0.329 | 0.307 | 0.212 | 0.123 | 230 |
| A pin breaks through (costs 1) | Low thud and buzz | 0.2 | 0.108 | 0.769 | 0.614 | 0.257 | 215 |
| A pin breaks through (costs 32) | Low thud and buzz | 0.5 | 0.384 | 0.797 | 0.769 | 0.209 | 117 |
| A pin breaks through (costs 1) | Alarm blips | 0.23 | 0.164 | 0.663 | 0.466 | 0.277 | 470 |
| A pin breaks through (costs 32) | Alarm blips | 0.83 | 0.728 | 0.694 | 0.497 | 0.298 | 404 |
| A pin breaks through (costs 1) | Cracked bell | 0.23 | 0.126 | 0.711 | 0.517 | 0.576 | 614 |
| A pin breaks through (costs 32) | Cracked bell | 0.83 | 0.637 | 0.569 | 0.392 | 0.457 | 363 |
| Ball comes back | Rumble and knock | 1.2 | 1.442 | 0.738 | 0.556 | 0.356 | 457 |
| Ball comes back | Synth sweep and ping | 1.05 | 1.477 | 0.452 | 0.311 | 0.444 | 484 |
| Ball comes back | Three bells and a mallet | 1.25 | 1.385 | 0.368 | 0.244 | 0.325 | 335 |
| A power fires | Spark zap | 0.16 | 0.12 | 0.288 | 0.199 | 0.307 | 5562 |
| A power fires | Struck chime | 0.55 | 0.716 | 0.236 | 0.163 | 0.269 | 1607 |
| A power fires | Relay clack | 0.1 | 0.074 | 0.405 | 0.279 | 0.34 | 314 |
| A pin falls (worth 1) | Wood and chime | 0.09 | 0.43 | 0.202 | 0.139 | 0.217 | 1610 |
| A pin falls (worth 32) | Wood and chime | 1.05 | 0.95 | 0.765 | 0.606 | 0.477 | 1750 |
| A pin falls (worth 1) | Arcade blips | 0.09 | 0.433 | 0.188 | 0.13 | 0.213 | 1936 |
| A pin falls (worth 32) | Arcade blips | 1.05 | 0.795 | 0.389 | 0.268 | 0.36 | 3533 |
| A pin falls (worth 1) | Till bells | 0.09 | 0.438 | 0.203 | 0.14 | 0.256 | 2370 |
| A pin falls (worth 32) | Till bells | 1.05 | 0.959 | 0.608 | 0.42 | 0.426 | 3752 |
| A pin falls (worth 1) | Bare pins, no notes | 0.09 | 0.428 | 0.189 | 0.13 | 0.203 | 1608 |
| A pin falls (worth 32) | Bare pins, no notes | 1.05 | 0.941 | 0.732 | 0.551 | 0.434 | 654 |
| Strike (x2) | Crash and chord | 1.03 | 1.054 | 0.811 | 0.732 | 0.495 | 1383 |
| Strike (x6) | Crash and chord | 1.63 | 1.632 | 0.811 | 0.732 | 0.571 | 1198 |
| Strike (x2) | Arcade jackpot | 1.346 | 1.415 | 0.811 | 0.732 | 0.443 | 1805 |
| Strike (x6) | Arcade jackpot | 2.21 | 2.379 | 0.811 | 0.732 | 0.519 | 1581 |
| Strike (x2) | Crash and pinsetter | 1.48 | 1.668 | 0.811 | 0.732 | 0.443 | 887 |
| Strike (x6) | Crash and pinsetter | 2.28 | 2.468 | 0.811 | 0.732 | 0.443 | 515 |
| Strike (x2) | Crash and bell peal | 1.63 | 1.099 | 0.811 | 0.732 | 0.443 | 830 |
| Strike (x6) | Crash and bell peal | 2.43 | 2.619 | 0.833 | 0.914 | 0.623 | 788 |
| Target reached | Rising bells and chord | 1.25 | 1.272 | 0.653 | 0.459 | 0.391 | 641 |
| Target reached | Arcade fanfare | 1.3 | 1.614 | 0.46 | 0.317 | 0.356 | 1744 |
| Target reached | Pins and counter bell | 1.2 | 1.236 | 0.753 | 0.583 | 0.476 | 1571 |
| Boss appears | Low hit and grind | 1.6 | 1.711 | 0.813 | 0.744 | 0.577 | 191 |
| Boss appears | Arcade warning | 1.5 | 1.88 | 0.757 | 0.595 | 0.362 | 267 |
| Boss appears | Tolling bell | 2.4 | 1.912 | 0.807 | 0.716 | 0.373 | 262 |
| Boss beaten | Crash and three chords | 2.3 | 2.224 | 0.81 | 0.756 | 0.677 | 578 |
| Boss beaten | Arcade victory run | 2.379 | 2.682 | 0.689 | 0.494 | 0.385 | 932 |
| Boss beaten | Bells in turn, then all | 2.82 | 2.292 | 0.799 | 0.695 | 0.439 | 339 |
| Run over | Four falling notes | 1.7 | 1.575 | 0.752 | 0.608 | 0.234 | 135 |
| Run over | Arcade power-down | 1.6 | 1.567 | 0.693 | 0.501 | 0.348 | 314 |
| Run over | Breakers off, hum dies | 1.6 | 1.478 | 0.788 | 0.644 | 0.216 | 201 |
| Purchase | Till drawer and bell | 0.65 | 0.714 | 0.445 | 0.307 | 0.304 | 1259 |
| Purchase | Coin blip | 0.35 | 0.295 | 0.301 | 0.207 | 0.438 | 1765 |
| Purchase | Mallet chord | 0.6 | 0.78 | 0.386 | 0.266 | 0.298 | 365 |
| Purchase | Coin in the slot | 0.26 | 0.217 | 0.52 | 0.359 | 0.261 | 576 |
| A piece is sold | Drawer and coins | 0.35 | 0.499 | 0.445 | 0.307 | 0.167 | 606 |
| A piece is sold | Falling coin blip | 0.3 | 0.228 | 0.283 | 0.195 | 0.421 | 1478 |
| A piece is sold | Mallet notes down | 0.6 | 0.799 | 0.338 | 0.233 | 0.263 | 338 |
| Can’t afford it | Two low buzzes | 0.22 | 0.166 | 0.311 | 0.214 | 0.205 | 189 |
| Can’t afford it | Knock on the counter | 0.2 | 0.148 | 0.482 | 0.332 | 0.274 | 307 |
| Can’t afford it | One damped note | 0.1 | 0.055 | 0.512 | 0.353 | 0.148 | 174 |
| Power placed on a pin | Snap, rise and bell | 0.6 | 0.613 | 0.488 | 0.336 | 0.407 | 1076 |
| Power placed on a pin | Arcade power-up | 0.36 | 0.263 | 0.248 | 0.171 | 0.385 | 1572 |
| Power placed on a pin | Ratchet and clamp | 0.24 | 0.188 | 0.579 | 0.399 | 0.26 | 269 |
| Claw moving | Geared motor | 1 | 1.049 | 0.263 | 0.181 | 0.178 | 267 |
| Claw moving | Stepping blips | 1 | 1.039 | 0.146 | 0.101 | 0.205 | 717 |
| Claw moving | Two soft notes in turn | 1 | 1.035 | 0.136 | 0.094 | 0.151 | 678 |
| Claw grabs | Servo and two clicks | 0.4 | 0.345 | 0.524 | 0.361 | 0.344 | 761 |
| Claw grabs | Arcade pinch | 0.3 | 0.244 | 0.307 | 0.212 | 0.489 | 1355 |
| Claw grabs | Metal jaws ring | 0.55 | 0.673 | 0.572 | 0.394 | 0.568 | 1369 |
| Shake | Prizes rattle | 0.8 | 0.825 | 0.408 | 0.281 | 0.173 | 188 |
| Shake | Arcade jiggle | 0.62 | 0.562 | 0.227 | 0.156 | 0.333 | 819 |
| Shake | Bell-tree shake | 0.95 | 1.001 | 0.206 | 0.142 | 0.213 | 3746 |
| Prize drops into the tray | Bell trill and coins | 1.98 | 1.94 | 0.775 | 0.646 | 0.464 | 897 |
| Prize drops into the tray | Rising payout run | 1.76 | 1.643 | 0.694 | 0.501 | 0.311 | 2348 |
| Prize drops into the tray | Thunk and coin pour | 1.75 | 1.998 | 0.694 | 0.501 | 0.24 | 852 |
| Button tap | Soft tick | 0.03 | 0.014 | 0.227 | 0.156 | 0.228 | 1792 |
| Button tap | Wood knock | 0.05 | 0.022 | 0.339 | 0.234 | 0.24 | 402 |
| Button tap | Small bell | 0.16 | 0.064 | 0.145 | 0.1 | 0.159 | 2165 |

### Are the candidates of one event different?

For each pair of candidates of one event the test measures three things and calls the pair different when at least one passes:

- **Spectrum**: each sound's spectrum is summed into 30 bands a third of an octave wide and scaled to add up to 1; the measure is half the sum of the differences between the two (0 the same, 1 no overlap). Passes at **0.30** or more.
- **Envelope**: the same measure on the two loudness curves, in 10 ms steps. Passes at **0.35** or more.
- **Length**: one is **1.3** times the length of the other, or more.

A family is compared at every step and must differ at its last step and at more than half of its steps (two pin ladders share their first step on purpose: a pin worth 1 is a bare crack in both Wood and chime and Bare pins). All 81 pairs pass. The table shows a family's last step. Centroid is the ratio of the two spectral centroids, for reference; it is not part of the test.

| Event | Pair | Spectrum | Envelope | Length | Centroid | Differs on |
|---|---|---|---|---|---|---|
| Ball lands on the lane | Lane thud / Launch whoosh | 0.94 | 0.75 | x1.92 | x6.78 | spectrum, envelope, length |
| Ball lands on the lane | Lane thud / Low mallet note | 0.72 | 0.43 | x9.04 | x1.18 | spectrum, envelope, length |
| Ball lands on the lane | Launch whoosh / Low mallet note | 0.91 | 0.44 | x4.71 | x5.76 | spectrum, envelope, length |
| Ball rolls down the lane | Rumble that builds / Rumble that fades | 0.05 | 0.71 | x1.01 | x1.01 | envelope |
| Ball rolls down the lane | Rumble that builds / Rising synth tone | 0.21 | 0.37 | x1.02 | x1.02 | envelope |
| Ball rolls down the lane | Rumble that builds / Ticking over the boards | 0.52 | 0.65 | x1.06 | x1.49 | spectrum, envelope |
| Ball rolls down the lane | Rumble that fades / Rising synth tone | 0.22 | 0.65 | x1 | x1.03 | envelope |
| Ball rolls down the lane | Rumble that fades / Ticking over the boards | 0.5 | 0.8 | x1.04 | x1.48 | spectrum, envelope |
| Ball rolls down the lane | Rising synth tone / Ticking over the boards | 0.68 | 0.61 | x1.04 | x1.52 | spectrum, envelope |
| Ball hits the pins | Wooden crack / Arcade punch | 0.61 | 0.22 | x1.32 | x2.07 | spectrum, length |
| Ball hits the pins | Wooden crack / Kettle drum and rim | 0.34 | 0.54 | x1.31 | x5.99 | spectrum, envelope, length |
| Ball hits the pins | Arcade punch / Kettle drum and rim | 0.67 | 0.38 | x1.01 | x2.89 | spectrum, envelope |
| Gutter ball | Hollow clunk / Two falling blips | 0.75 | 0.75 | x1.73 | x1.14 | spectrum, envelope, length |
| Gutter ball | Hollow clunk / Two low mallet notes | 0.78 | 0.62 | x2.17 | x3.14 | spectrum, envelope, length |
| Gutter ball | Two falling blips / Two low mallet notes | 0.96 | 0.87 | x3.76 | x2.76 | spectrum, envelope, length |
| Standing pins advance | Pinsetter shuffle / Two quick blips | 0.92 | 0.88 | x3.54 | x5.98 | spectrum, envelope, length |
| Standing pins advance | Pinsetter shuffle / Mallet step up | 0.96 | 0.56 | x1.09 | x1.65 | spectrum, envelope |
| Standing pins advance | Two quick blips / Mallet step up | 0.97 | 0.81 | x3.26 | x3.61 | spectrum, envelope, length |
| A pin breaks through | Low thud and buzz / Alarm blips | 0.82 | 0.53 | x1.9 | x3.45 | spectrum, envelope, length (6 of 6 steps) |
| A pin breaks through | Low thud and buzz / Cracked bell | 0.78 | 0.23 | x1.66 | x3.1 | spectrum, length (6 of 6 steps) |
| A pin breaks through | Alarm blips / Cracked bell | 0.62 | 0.6 | x1.14 | x1.11 | spectrum, envelope (6 of 6 steps) |
| Ball comes back | Rumble and knock / Synth sweep and ping | 0.6 | 0.7 | x1.02 | x1.06 | spectrum, envelope |
| Ball comes back | Rumble and knock / Three bells and a mallet | 0.76 | 0.76 | x1.04 | x1.36 | spectrum, envelope |
| Ball comes back | Synth sweep and ping / Three bells and a mallet | 0.49 | 0.63 | x1.07 | x1.44 | spectrum, envelope |
| A power fires | Spark zap / Struck chime | 0.66 | 0.59 | x5.97 | x3.46 | spectrum, envelope, length |
| A power fires | Spark zap / Relay clack | 0.95 | 0.85 | x1.62 | x17.71 | spectrum, envelope, length |
| A power fires | Struck chime / Relay clack | 0.96 | 0.74 | x9.68 | x5.12 | spectrum, envelope, length |
| A pin falls | Wood and chime / Arcade blips | 0.69 | 0.6 | x1.19 | x2.02 | spectrum, envelope (5 of 6 steps) |
| A pin falls | Wood and chime / Till bells | 0.52 | 0.52 | x1.01 | x2.14 | spectrum, envelope (6 of 6 steps) |
| A pin falls | Wood and chime / Bare pins, no notes | 0.73 | 0.22 | x1.01 | x2.68 | spectrum (5 of 6 steps) |
| A pin falls | Arcade blips / Till bells | 0.63 | 0.4 | x1.21 | x1.06 | spectrum, envelope (6 of 6 steps) |
| A pin falls | Arcade blips / Bare pins, no notes | 0.85 | 0.64 | x1.18 | x5.4 | spectrum, envelope (5 of 6 steps) |
| A pin falls | Till bells / Bare pins, no notes | 0.78 | 0.51 | x1.02 | x5.74 | spectrum, envelope (6 of 6 steps) |
| Strike | Crash and chord / Arcade jackpot | 0.44 | 0.56 | x1.46 | x1.32 | spectrum, envelope, length (4 of 4 steps) |
| Strike | Crash and chord / Crash and pinsetter | 0.46 | 0.61 | x1.51 | x2.33 | spectrum, envelope, length (4 of 4 steps) |
| Strike | Crash and chord / Crash and bell peal | 0.59 | 0.72 | x1.6 | x1.52 | spectrum, envelope, length (4 of 4 steps) |
| Strike | Arcade jackpot / Crash and pinsetter | 0.6 | 0.65 | x1.04 | x3.07 | spectrum, envelope (4 of 4 steps) |
| Strike | Arcade jackpot / Crash and bell peal | 0.55 | 0.71 | x1.1 | x2.01 | spectrum, envelope (4 of 4 steps) |
| Strike | Crash and pinsetter / Crash and bell peal | 0.7 | 0.59 | x1.06 | x1.53 | spectrum, envelope (4 of 4 steps) |
| Target reached | Rising bells and chord / Arcade fanfare | 0.77 | 0.81 | x1.27 | x2.72 | spectrum, envelope |
| Target reached | Rising bells and chord / Pins and counter bell | 0.68 | 0.55 | x1.03 | x2.45 | spectrum, envelope |
| Target reached | Arcade fanfare / Pins and counter bell | 0.37 | 0.83 | x1.31 | x1.11 | spectrum, envelope, length |
| Boss appears | Low hit and grind / Arcade warning | 0.38 | 0.28 | x1.1 | x1.4 | spectrum |
| Boss appears | Low hit and grind / Tolling bell | 0.57 | 0.61 | x1.12 | x1.37 | spectrum, envelope |
| Boss appears | Arcade warning / Tolling bell | 0.62 | 0.58 | x1.02 | x1.02 | spectrum, envelope |
| Boss beaten | Crash and three chords / Arcade victory run | 0.58 | 0.62 | x1.21 | x1.61 | spectrum, envelope |
| Boss beaten | Crash and three chords / Bells in turn, then all | 0.33 | 0.36 | x1.03 | x1.71 | spectrum, envelope |
| Boss beaten | Arcade victory run / Bells in turn, then all | 0.64 | 0.62 | x1.17 | x2.75 | spectrum, envelope |
| Run over | Four falling notes / Arcade power-down | 0.4 | 0.6 | x1.01 | x2.33 | spectrum, envelope |
| Run over | Four falling notes / Breakers off, hum dies | 0.59 | 0.8 | x1.07 | x1.49 | spectrum, envelope |
| Run over | Arcade power-down / Breakers off, hum dies | 0.52 | 0.44 | x1.06 | x1.56 | spectrum, envelope |
| Purchase | Till drawer and bell / Coin blip | 0.95 | 0.57 | x2.42 | x1.4 | spectrum, envelope, length |
| Purchase | Till drawer and bell / Mallet chord | 0.97 | 0.49 | x1.09 | x3.45 | spectrum, envelope |
| Purchase | Till drawer and bell / Coin in the slot | 0.44 | 0.82 | x3.29 | x2.19 | spectrum, envelope, length |
| Purchase | Coin blip / Mallet chord | 0.97 | 0.46 | x2.64 | x4.84 | spectrum, envelope, length |
| Purchase | Coin blip / Coin in the slot | 0.88 | 0.82 | x1.36 | x3.06 | spectrum, envelope, length |
| Purchase | Mallet chord / Coin in the slot | 0.92 | 0.81 | x3.59 | x1.58 | spectrum, envelope, length |
| A piece is sold | Drawer and coins / Falling coin blip | 0.9 | 0.83 | x2.19 | x2.44 | spectrum, envelope, length |
| A piece is sold | Drawer and coins / Mallet notes down | 0.95 | 0.72 | x1.6 | x1.79 | spectrum, envelope, length |
| A piece is sold | Falling coin blip / Mallet notes down | 0.97 | 0.61 | x3.5 | x4.37 | spectrum, envelope, length |
| Can’t afford it | Two low buzzes / Knock on the counter | 0.79 | 0.54 | x1.12 | x1.62 | spectrum, envelope |
| Can’t afford it | Two low buzzes / One damped note | 0.45 | 0.52 | x3.02 | x1.09 | spectrum, envelope, length |
| Can’t afford it | Knock on the counter / One damped note | 0.74 | 0.5 | x2.69 | x1.76 | spectrum, envelope, length |
| Power placed on a pin | Snap, rise and bell / Arcade power-up | 0.85 | 0.63 | x2.33 | x1.46 | spectrum, envelope, length |
| Power placed on a pin | Snap, rise and bell / Ratchet and clamp | 0.71 | 0.89 | x3.26 | x4 | spectrum, envelope, length |
| Power placed on a pin | Arcade power-up / Ratchet and clamp | 0.9 | 0.7 | x1.4 | x5.84 | spectrum, envelope, length |
| Claw moving | Geared motor / Stepping blips | 0.87 | 0.47 | x1.01 | x2.69 | spectrum, envelope |
| Claw moving | Geared motor / Two soft notes in turn | 0.9 | 0.26 | x1.01 | x2.54 | spectrum |
| Claw moving | Stepping blips / Two soft notes in turn | 0.93 | 0.45 | x1 | x1.06 | spectrum, envelope |
| Claw grabs | Servo and two clicks / Arcade pinch | 0.91 | 0.9 | x1.41 | x1.78 | spectrum, envelope, length |
| Claw grabs | Servo and two clicks / Metal jaws ring | 0.68 | 0.72 | x1.95 | x1.8 | spectrum, envelope, length |
| Claw grabs | Arcade pinch / Metal jaws ring | 0.49 | 0.38 | x2.76 | x1.01 | spectrum, envelope, length |
| Shake | Prizes rattle / Arcade jiggle | 0.93 | 0.73 | x1.47 | x4.36 | spectrum, envelope, length |
| Shake | Prizes rattle / Bell-tree shake | 0.99 | 0.76 | x1.21 | x19.93 | spectrum, envelope |
| Shake | Arcade jiggle / Bell-tree shake | 0.92 | 0.71 | x1.78 | x4.57 | spectrum, envelope, length |
| Prize drops into the tray | Bell trill and coins / Rising payout run | 0.57 | 0.25 | x1.18 | x2.62 | spectrum |
| Prize drops into the tray | Bell trill and coins / Thunk and coin pour | 0.47 | 0.64 | x1.03 | x1.05 | spectrum, envelope |
| Prize drops into the tray | Rising payout run / Thunk and coin pour | 0.51 | 0.51 | x1.22 | x2.76 | spectrum, envelope |
| Button tap | Soft tick / Wood knock | 0.99 | 0.04 | x1.57 | x4.46 | spectrum, length |
| Button tap | Soft tick / Small bell | 0.98 | 0.45 | x4.57 | x1.21 | spectrum, envelope, length |
| Button tap | Wood knock / Small bell | 1 | 0.42 | x2.91 | x5.39 | spectrum, envelope, length |

Pairs that pass on one measure only, so the closest in the set:

- Ball rolls down the lane: Rumble that builds / Rumble that fades (envelope only)
- Ball rolls down the lane: Rumble that builds / Rising synth tone (envelope only)
- Ball rolls down the lane: Rumble that fades / Rising synth tone (envelope only)
- A pin falls: Wood and chime / Bare pins, no notes (spectrum only)
- Boss appears: Low hit and grind / Arcade warning (spectrum only)
- Claw moving: Geared motor / Two soft notes in turn (spectrum only)
- Prize drops into the tray: Bell trill and coins / Rising payout run (spectrum only)

The spectrum measure cannot tell a tone from noise in the same band, which is why Rising synth tone looks close to the two rumbles; they differ in kind (pitched against unpitched) in a way these numbers do not show. The two rumbles are the same sound with opposite loudness curves, kept from the first lab.

### The ladders

Energy (sum of squares after the limiter) and length rise at every step in every candidate. Each cell is energy / length.

**A pin falls, by value**

| Candidate | worth 1 | worth 2 | worth 4 | worth 8 | worth 16 | worth 32 |
|---|---|---|---|---|---|---|
| Wood and chime | 2.03 / 0.43 s | 14.42 / 0.64 s | 38.09 / 0.648 s | 90.38 / 0.738 s | 182.48 / 0.865 s | 421.85 / 0.95 s |
| Arcade blips | 2.86 / 0.433 s | 7.3 / 0.479 s | 13.93 / 0.526 s | 39.16 / 0.769 s | 84.6 / 0.778 s | 222.72 / 0.795 s |
| Till bells | 4.23 / 0.438 s | 11.75 / 0.517 s | 23.56 / 0.743 s | 37.37 / 0.747 s | 89.7 / 0.757 s | 176.83 / 0.959 s |
| Bare pins, no notes | 1.78 / 0.428 s | 9.47 / 0.643 s | 24.22 / 0.712 s | 74.18 / 0.79 s | 138.38 / 0.903 s | 221.91 / 0.941 s |

**Strike, by multiplier**

| Candidate | x2 | x3 | x4 | x6 |
|---|---|---|---|---|
| Crash and chord | 472.23 / 1.054 s | 512.55 / 1.235 s | 630.35 / 1.428 s | 765.42 / 1.632 s |
| Arcade jackpot | 383.18 / 1.415 s | 436.82 / 1.534 s | 503.27 / 1.917 s | 700.76 / 2.379 s |
| Crash and pinsetter | 530.67 / 1.668 s | 695.53 / 1.868 s | 812.39 / 2.068 s | 1117.41 / 2.468 s |
| Crash and bell peal | 615.6 / 1.099 s | 662.37 / 1.459 s | 1280.93 / 1.912 s | 2118.74 / 2.619 s |

**A pin breaks through, by cost**

| Candidate | costs 1 | costs 2 | costs 4 | costs 8 | costs 16 | costs 32 |
|---|---|---|---|---|---|---|
| Low thud and buzz | 106.13 / 0.108 s | 224.29 / 0.164 s | 363.62 / 0.228 s | 513.53 / 0.276 s | 673.88 / 0.338 s | 837.99 / 0.384 s |
| Alarm blips | 129.73 / 0.164 s | 155.14 / 0.196 s | 252.63 / 0.369 s | 304.58 / 0.422 s | 472.65 / 0.653 s | 560.52 / 0.728 s |
| Cracked bell | 44.51 / 0.126 s | 68.84 / 0.196 s | 88.91 / 0.309 s | 121.29 / 0.407 s | 164.97 / 0.518 s | 223.14 / 0.637 s |


### Stacks and sequences

| Stack | Peak after limiter | Peak before limiter | Length (s) |
|---|---|---|---|
| Seven pins over 400 ms · Wood and chime | 0.286 | 0.197 | 1.142 |
| Seven pins over 400 ms · Arcade blips | 0.289 | 0.199 | 0.931 |
| Seven pins over 400 ms · Till bells | 0.453 | 0.312 | 1.046 |
| Seven pins over 400 ms · Bare pins, no notes | 0.451 | 0.311 | 1.124 |
| Ten pins worth 32 in the same instant · Wood and chime | 0.777 | 0.629 | 1.099 |
| Ten pins worth 32 in the same instant · Arcade blips | 0.536 | 0.364 | 0.954 |
| Ten pins worth 32 in the same instant · Till bells | 0.571 | 0.394 | 1.111 |
| Ten pins worth 32 in the same instant · Bare pins, no notes | 0.785 | 0.657 | 1.171 |
| Ten 32s, strike x6, the prize and the boss fanfare all at once | 0.894 | 1.95 | 2.269 |
| A whole ball with the default set | 0.825 | 0.817 | 6.489 |
| A whole shop and claw turn with the default set | 0.778 | 0.642 | 10.051 |
| A whole ball with the second candidate of every event | 0.798 | 0.694 | 7.263 |
| A whole shop and claw turn with the second candidate of every event | 0.691 | 0.494 | 9.736 |
| A whole ball with the last candidate of every event | 0.792 | 0.676 | 7.143 |
| A whole shop and claw turn with the last candidate of every event | 0.691 | 0.494 | 10.098 |

- Voice limiting: ten pins worth 32 in the same instant carry energy 579.5 with the cap of 6 voices and 635.69 without. The 22 ms spacing does more: without it the same ten pins peak at 3.628 before the limiter, against 0.629 with it.
- The everything-at-once row is a torture case. It stays under the ceiling, but a peak near 2 squeezed under 0.9 would sound squashed. The two "with my picks" sequences do not get near that with any of the three sets tried.
- All 23 context moments render with a peak under 1.0.
- `SND.use` in sound: `'off'` renders silence, and `use({buy:'coin'})` followed by `buy()` renders the same audio as `buy({variant:'coin'})`.

### Music

| Loop | Bars, tempo | Length (s) | Repeat difference | Jump at the join / largest inside | Peak at music level 0.6 | RMS | Peak above 300 Hz | Peak with a cascade and a strike on top |
|---|---|---|---|---|---|---|---|---|
| Walking bass and vibes (`hall`) | 12 at 92, swung | 31.304 | 0.00267 | 0 / 0.0651 | 0.298 | 0.0437 | 0.106 | 0.788 |
| Sparse and cool (`cool`) | 8 at 76, straight | 25.263 | 0.00255 | 0 / 0.0223 | 0.278 | 0.0535 | 0.072 | 0.825 |
| Upbeat shuffle (`bright`) | 12 at 112, swung | 25.714 | 0.000149 | 0.0002 / 0.0445 | 0.246 | 0.0232 | 0.104 | 0.816 |

"Repeat difference" is the energy of (second pass minus third pass) over the energy of a pass, in a three-pass render; the small numbers are sub-sample timing. A pin worth 1 peaks near 0.2 and a strike near 0.8, so all three loops sit under the effects on paper.

Each part alone, peak (peak above 300 Hz):

| Loop | Bass | Keys | Lead | Drums |
|---|---|---|---|---|
| Walking bass and vibes | 0.215 (0.04) | 0.128 (0.037) | 0.066 (0.07) | 0.045 (0.045) |
| Sparse and cool | 0.164 (0.025) | 0.136 (0.067) | 0.055 (0.059) | 0.041 (0.041) |
| Upbeat shuffle | 0.157 (0.051) | 0.043 (0.05) | 0.076 (0.074) | 0.148 (0.04) |

## Known limits

- **Not heard.** Whether the crack sounds like wood, whether a bell is pleasant, whether the arcade candidates are satisfying or cheap, whether any of the three loops is any good: all unknown until Josh listens. The numbers show that candidates differ, ladders grow and nothing clips; they cannot show that anything sounds good.
- **Real touch input and iOS Safari are untested.** The presses in the test are synthetic clicks in headless Chrome.
- **Measured in Chrome, played in Safari.** The compressor is built into the browser and Safari's may behave a little differently. The soft clip after it is plain maths and holds the ceiling in any browser.
- **Candidates are not matched for loudness.** Within one event the peaks differ by up to about 2.3 times (largest spreads: Button tap (x2.3), Power placed on a pin (x2.3), Ball comes back (x2.0), Shake (x2.0), Claw moving (x1.9)), and square waves sound louder than their peak suggests. A louder candidate tends to win a comparison, so a close call is worth a second listen with that in mind.
- **Phone speaker.** Every sound has content above 300 Hz, but the low ones (lane thud, gutter clunk, the boss sounds, Run over, the bass in all three loops) will be thin on a phone and full on headphones. The bass parts peak at only 0.025 to 0.05 above 300 Hz.
- **"Different" is a low bar.** It rules out near-copies. It does not mean each event's three candidates cover the range Josh might want; "none of these" with a reason is how to say so.
- **A power fires** is placed by guess: the call site in the game has not been checked.
- **Latency** between a tap and its sound on an iPhone is not measured.
- **Silent switch.** The lab asks for the "playback" audio session (`navigator.audioSession`, recent iOS only). On older iOS the silent switch mutes the page, hence the one line of text on the page.
- **Mono.** Nothing is panned.
- **Music when the tab sleeps.** The scheduler is a timer; if Safari suspends the tab the music stops and starts again from bar 1 on return. Changing loop also starts from bar 1.
- **Sounds that use noise** differ slightly from play to play. The pitched parts are identical every time.
- **Length is measured against a fixed threshold**, so a quiet sound measures shorter than a loud one of the same shape, and the room's echo arrives in steps. The ladders' length rises are real but some are small (Wood and chime: 0.64 s to 0.648 s from a pin worth 2 to one worth 4; Till bells: 0.743 s to 0.747 s from 4 to 8).
- **CPU** is not measured on a phone. The heaviest single sounds (the prize candidates, the Boss beaten candidates) each start a hundred or more short-lived nodes over two seconds.
- **The log box does not scroll**, so only the summary shows on screen; the history is in the Copy text.
