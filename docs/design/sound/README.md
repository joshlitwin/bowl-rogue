# Sound

Status, 29 November 2026: **nobody has heard any of this yet.** The sounds were written and measured in a sandbox with no speakers. Everything below about how a sound "reads" is intent; the numbers are what could be checked. The page to listen on is [`labs/sound/`](../../../labs/sound/index.html) (the Sound Lab). The game itself still has no sound.

- Page: `labs/sound/index.html`. The sound code is the block between `//SND-START` and `//SND-END`: one object, `SND`, made by `makeSND()`. Web Audio only, no files, no libraries.
- Check: `node tools/sound-test.js` (add `--shots <dir>` for screenshots, `--json <file>` for the numbers).

## What the page has

Five tabs, no scrolling at 390x700 or 360x600: Lane, Scoring, Shop and claw, Music, Log. Under every tab: the last sound played with **Like** and **Not yet** buttons, **Play a whole ball**, and three sliders (All, Effects, Music). Mute is top right.

- Tapping a variant name picks it and plays it, so two variants compare in two taps.
- **Like / Not yet** writes a line to the Log tab. **Copy** there copies the picks, the levels, every verdict and how often each sound was played. Paste that back.
- Picks, levels and the log are kept in `localStorage` under `soundlab-*`. Nothing touches the game's keys.

## Events, where they fire, and what each sound is for

Function names are in `labs/advancing-ten-pin/index.html` as of 29 November.

| Event | SND call | Where it fires in the game | Intent |
|---|---|---|---|
| Ball release | `release()` | `throwBall()`, where `g.mode='roll'` is set | The ball landing on the lane: a short thud with a knock in it. Every ball, so it is small |
| Ball roll | `roll(dur)` returns `{stop()}` | Start with the release; stop at the first pin to fall (or when `g.sim.done`) | The rumble of the lane. Two variants |
| Ball hits pins | `impact(power)` | `loop()`, the first pin of a ball to get `p.popped` | The crack of the rack being hit, with the room's slap behind it |
| A pin falls and scores | `pin(value,{n})` | `loop()`, the line that does `g.pops.push({x:p.x,y:p.y,v:p.v,t:0})`; `n` is how many have fallen this ball | The reward. A ladder over 1, 2, 4, 8, 16, 32. Three variants |
| Strike | `strike(mult)` | `resolve()`, when `r.strike`; `mult` is `r.m` | The whole rack going over, then one stamped chord per multiplier step. Two variants |
| Gutter | `gutter()` | `resolve()`, when `head==='Gutter'` | A hollow clunk and the ball rolling off down the channel. Flat, not a joke sound. Two variants |
| Pins advance | `advance(count)` | `resolve()`, where `g.step` is set, with `st.kept.length` | The pinsetter shuffling the rack forward. Quiet: it plays every ball |
| Break-through | `breakThrough(cost)` | `resolve()`, in `st.broke.forEach` where the negative pop is pushed; one call with the largest cost, about 0.3 s later so it lands as the pin crosses the line | The one unpleasant sound. Lower and longer as the cost grows. Two variants |
| Target reached | `win()` | `endGame()`, `won&&!final` with no boss | Four rising notes and a chord |
| Boss appears | `bossAppear()` | `showIntro()` | A low hit and two notes a semitone apart grinding under it |
| Boss beaten | `bossBeaten()` | `endGame()`, `won&&BOSS` (and Run complete) | The biggest fanfare in the game, three chords |
| Run over | `runOver()` | `endGame()`, not won (before `showOver()`) | Four falling notes, each darker, and a thud: the lights going down |
| Purchase | `buy()` | `buy(o)`; also `pwSell()` | Till drawer and bell. Two variants |
| Can't afford | `deny()` | The shop offer click handler, the `run.cash<o.cost` branch | Two short low knocks |
| Power placed | `place()` | `shopTap()` in the `pending.kind==='pow'` and `'move'` branches; `clawPlace()` | A snap, a short rise and one bell |
| Claw moving | `clawMove()` returns `{stop()}` | `clawGrab()` starts it; `clawStep()` stops it when the phase becomes `close`, restarts at `up`, stops at `drop` | A small geared motor |
| Claw grab | `clawGrab()` | `clawStep()`, phase `down` to `close` | A servo whine down and two metal clicks |
| Shake | `clawShake()` | `clawShakeIt()` | Prizes rattling |
| Prize drops into the tray | `prize()` | `clawStep()`, phase `drop`, when `it.door` is set | Three bounces, then the payout. This is the slot-machine moment. Two variants |
| Ball return | `ballReturn()` | Suggested once per game in `startGame()`, not every ball | Rumble under the lane and the ball knocking into the rack |
| Button tap | `tap()` | One delegated click listener for buttons that have no sound of their own | A tick |
| Music | `music.start(level)`, `music.stop()` | `startGame()`; `level` is `Math.floor(run.game/3)` | See below |

Not covered yet: a sound for a power firing on the lane (the `fx:` moments), the READY tap and the needle. The throw's feel is not to be changed, so the needle has no sound until Josh asks for one.

## The pin ladder

Higher value must sound like more, not only higher. Each step **adds a layer** as well as rising:

| Value | Wood and chime | Arcade blips | Till bells |
|---|---|---|---|
| 1 | The wooden crack alone | One blip | One bell |
| 2 | + one soft chime | Two notes | Two bells |
| 4 | + the chime's octave | Three notes | Three bells |
| 8 | + a second note a fifth up | Four notes and a low note under them | Four bells |
| 16 | A three-note run and the room's echo | A six-note run, louder | Five bells and the till drawer |
| 32 | A five-note run, a low thump, a high shimmer | An eight-note run, a held two-voice tone, sparkle | Six bells, the drawer, a long last bell and a bell-tree shimmer |

All chime notes sit on one five-note scale (C major pentatonic), so any cascade of mixed values makes a chord, not a clash. With **Climb with each pin** on, each pin in a ball starts one scale step above the last (up to four steps), so a long cascade rises as it goes. Value still shows in how much is layered on.

## Variants and my picks

These picks are made on paper. They are the defaults the page opens with.

| Choice | Variants | Pick | Why |
|---|---|---|---|
| Pin falls | Wood and chime / Arcade blips / Till bells | **Wood and chime** | It keeps the alley in the sound (every pin cracks) and puts the arcade reward on top. If the chime is lost on a phone speaker, Arcade blips is the fallback |
| Climb with each pin | On / Off | **On** | A cascade that rises is the cheapest way to make a big ball feel bigger |
| Ball roll | Builds to the pins / Fades down the lane | **Builds to the pins** | Fading is what a bowler hears; building is tension before the hit, which suits the "ripen and harvest" wait |
| Strike | Crash and chord / Arcade jackpot | **Crash and chord** | The crash is the bowling moment; the stamped chords count the multiplier. Arcade jackpot is brighter and longer |
| Gutter | Hollow clunk / Clunk, falling tone | **Hollow clunk** | Players sometimes gutter on purpose (run 4 of 28 November); a falling "you failed" tone would nag |
| Break-through | Low thud and buzz / Alarm blips | **Low thud and buzz** | Reads as a hit taken. Alarm blips is clearer on a small speaker but closer to a UI error |
| Purchase | Till bell / Coin blip | **Till bell** | Matches the hall. Coin blip matches Arcade blips if that wins |
| Prize drops | Bell trill and coins / Rising payout run | **Bell trill and coins** | The slot-machine reference Josh asked for |

## Music

Level 1 is built: a 12-bar loop, 31.304 s at 92 beats a minute, swung. Walking bass, soft keys on the chords, a few vibraphone notes, brushes. Chords: C, Am, Dm, G / C, Am, F, G / Em, Am, Dm, G. It is in the same key as the pin chimes, so scoring sounds land in tune with it. The Music tab can switch each part off to hear the others.

It is scheduled a bar at a time on the audio clock, and notes ring across the join, so there is no seam to hide. Big stings (strike, target reached, boss, prize, Run over) dip the music for about a second (`SND.duck`).

Plan for the other levels. Only level 1 exists; `music.start(level)` takes the level but plays level 1 for all of them today.

| Level | Change from level 1 |
|---|---|
| Early evening hall | As built: 92, swung, bass, keys, vibraphone, brushes |
| After Close | Same chords, slower (about 80). Brushes out. The bass becomes one long note per bar. Keys become a slow, slightly detuned pad that opens and closes. The vibraphone line stays but with long gaps. A faint machine hum underneath. Emptier, the hall with the lights off |
| The Computer | Same melody notes, no swing, about 104. Square and pulse waves only: the chords become a 16th-note arpeggio, the bass a short pulse, the brushes a noise tick. Every fourth pass drops a few notes at random. The loop should feel counted, not played |
| Arrival | Half time (about 66). Bass and keys an octave lower and wider, held. The vibraphone melody comes back an octave up as bells with the room's echo turned up. The last four bars stay on G instead of resolving, so it never quite lands |

Boss games could add one part on top of the level's loop (a low repeated note) instead of a new piece. Not built.

## Wiring SND into the game

1. Copy the block between `//SND-START` and `//SND-END` into `labs/advancing-ten-pin/index.html`, outside `//SIM-START`..`//SIM-END`. The sim stays silent and the bots stay deterministic.
2. Unlock on the first touch: `['touchend','click'].forEach(e=>document.addEventListener(e,()=>SND.unlock(),{capture:true,passive:true}))`. On `visibilitychange`, resume `SND.ctx` if it is not running.
3. Add the calls from the events table. The two that need state:
   - In `throwBall()`: `SND.release(); g.rollSnd=SND.roll(1.6,{open:true}); g.fellN=0;`
   - In `loop()` where a pin pops: `if(!g.fellN){g.rollSnd&&g.rollSnd.stop();SND.impact(1);} SND.pin(p.v,{n:g.fellN++});` and stop the roll when `g.sim.done` if nothing fell.
4. With no AudioContext (jsdom, the bots) or before the first touch, every call is a no-op (checked by `tools/sound-test.js`). Nothing needs guarding at the call sites.
5. Keep sound settings (mute, levels) in their own `localStorage` key, not in `advten-save` or `advten-progress`.
6. Set the choices once: `Object.assign(SND.pick,{pin:'wood',climb:true,...})` with whatever Josh picks, then the unused variants can be deleted.
7. The lab asks iOS for the "playback" audio session so it is heard with the silent switch on. Leave that out of the game: a game should stay quiet when the phone is on silent.

Stacking is handled inside `SND`: pin onsets are never closer than 22 ms (pins that fall in the same frame come out as a quick rattle), at most 6 pin sounds ring at once (the least valuable is cut first), and everything goes through a compressor and then a soft clip with a ceiling of 0.97.

## Measurements

From `node tools/sound-test.js` in headless Chrome, 29 November. Each sound was rendered through an `OfflineAudioContext` at 44.1 kHz, mono, all levels at 1. "Length" is from the first to the last sample above −40 dB of full scale, so it includes the room's echo. "Peak above 300 Hz" is the peak after a steep 300 Hz highpass: roughly what a phone speaker can reproduce. The test fails any sound under 0.08 there.

- The page loads with no errors. 96 control presses (every button on every tab, each variant) threw nothing.
- No scrolling and no clipped button text on any tab at 390x700 and 360x600. Smallest spare height: 18 px (the log tab fills its space by design).
- Every sound is audible (not silent), under 1.0 after the limiter, and within tolerance of its nominal length.

| Sound | Nominal length (s) | Measured length (s) | Peak after limiter | Peak before limiter | Peak above 300 Hz |
|---|---|---|---|---|---|
| Ball release | 0.12 | 0.074 | 0.55 | 0.379 | 0.17 |
| Ball roll · Builds to the pins | 1.4 | 1.435 | 0.513 | 0.354 | 0.463 |
| Ball roll · Fades down the lane | 1.4 | 1.415 | 0.472 | 0.325 | 0.333 |
| Ball hits pins | 0.5 | 0.649 | 0.781 | 0.648 | 0.414 |
| Ball return | 1.2 | 1.442 | 0.738 | 0.556 | 0.356 |
| Gutter · Hollow clunk | 0.6 | 0.43 | 0.724 | 0.537 | 0.277 |
| Gutter · Clunk, falling tone | 0.6 | 0.43 | 0.724 | 0.537 | 0.277 |
| Pins advance (6) | 0.4 | 0.358 | 0.308 | 0.212 | 0.168 |
| Break-through costs 2 · Low thud and buzz | 0.31 | 0.215 | 0.803 | 0.717 | 0.325 |
| Break-through costs 16 · Low thud and buzz | 0.58 | 0.31 | 0.812 | 0.806 | 0.291 |
| Break-through costs 2 · Alarm blips | 0.25 | 0.216 | 0.731 | 0.545 | 0.344 |
| Break-through costs 16 · Alarm blips | 0.35 | 0.239 | 0.731 | 0.545 | 0.344 |
| Button tap | 0.03 | 0.014 | 0.227 | 0.156 | 0.228 |
| Strike x2 · Crash and chord | 1.03 | 1.064 | 0.811 | 0.732 | 0.495 |
| Strike x4 · Crash and chord | 1.33 | 1.359 | 0.811 | 0.732 | 0.533 |
| Strike x2 · Arcade jackpot | 1.346 | 1.402 | 0.811 | 0.732 | 0.443 |
| Strike x4 · Arcade jackpot | 1.778 | 1.826 | 0.811 | 0.732 | 0.443 |
| Target reached | 1.25 | 1.272 | 0.653 | 0.459 | 0.391 |
| Boss appears | 1.6 | 1.711 | 0.813 | 0.744 | 0.577 |
| Boss beaten | 2.3 | 2.269 | 0.81 | 0.756 | 0.675 |
| Run over | 1.7 | 1.575 | 0.752 | 0.599 | 0.234 |
| Purchase · Till bell | 0.65 | 0.717 | 0.445 | 0.307 | 0.304 |
| Purchase · Coin blip | 0.35 | 0.295 | 0.301 | 0.207 | 0.438 |
| Can’t afford | 0.22 | 0.166 | 0.311 | 0.214 | 0.205 |
| Power placed | 0.6 | 0.619 | 0.488 | 0.336 | 0.407 |
| Claw moving (1 s) | 1 | 1.05 | 0.263 | 0.181 | 0.178 |
| Claw grab | 0.4 | 0.345 | 0.524 | 0.361 | 0.344 |
| Shake | 0.8 | 0.825 | 0.408 | 0.281 | 0.173 |
| Prize drops · Bell trill and coins | 1.98 | 1.94 | 0.775 | 0.635 | 0.464 |
| Prize drops · Rising payout run | 1.76 | 1.643 | 0.694 | 0.501 | 0.311 |

### The ladder

Energy and length rise at every step in all three variants. Peak level and brightness (centroid) do not rise at every step, and are not meant to: the crack alone is bright, and the chime under it is lower.

**Wood and chime**

| Pin value | Energy (sum of squares) | Length (s) | Peak | Peak above 300 Hz | Spectral centroid (Hz) |
|---|---|---|---|---|---|
| 1 | 2.03 | 0.43 | 0.202 | 0.217 | 1610 |
| 2 | 14.42 | 0.64 | 0.266 | 0.253 | 789 |
| 4 | 38.09 | 0.648 | 0.325 | 0.339 | 808 |
| 8 | 87.63 | 0.702 | 0.355 | 0.411 | 990 |
| 16 | 179.9 | 0.819 | 0.414 | 0.449 | 1209 |
| 32 | 421.85 | 0.95 | 0.765 | 0.477 | 1754 |

**Arcade blips**

| Pin value | Energy (sum of squares) | Length (s) | Peak | Peak above 300 Hz | Spectral centroid (Hz) |
|---|---|---|---|---|---|
| 1 | 2.86 | 0.43 | 0.188 | 0.213 | 1934 |
| 2 | 7.3 | 0.476 | 0.202 | 0.246 | 1498 |
| 4 | 13.88 | 0.527 | 0.195 | 0.265 | 1596 |
| 8 | 39.16 | 0.769 | 0.349 | 0.268 | 1160 |
| 16 | 84.45 | 0.78 | 0.327 | 0.397 | 1754 |
| 32 | 223.08 | 0.812 | 0.389 | 0.36 | 3534 |

**Till bells**

| Pin value | Energy (sum of squares) | Length (s) | Peak | Peak above 300 Hz | Spectral centroid (Hz) |
|---|---|---|---|---|---|
| 1 | 4.23 | 0.438 | 0.203 | 0.256 | 2371 |
| 2 | 11.63 | 0.519 | 0.209 | 0.254 | 2040 |
| 4 | 23.35 | 0.645 | 0.288 | 0.321 | 1930 |
| 8 | 37.21 | 0.747 | 0.32 | 0.267 | 2478 |
| 16 | 89.7 | 0.757 | 0.592 | 0.449 | 1684 |
| 32 | 176.83 | 0.959 | 0.608 | 0.426 | 3753 |

### Stacks

| Stack | Peak after limiter | Peak before limiter | Length (s) |
|---|---|---|---|
| Seven pins over 400 ms · Wood and chime | 0.286 | 0.197 | 1.142 |
| Seven pins over 400 ms · Arcade blips | 0.289 | 0.199 | 0.965 |
| Seven pins over 400 ms · Till bells | 0.46 | 0.317 | 1.049 |
| Ten pins worth 32 in the same instant · Wood and chime | 0.777 | 0.629 | 1.099 |
| Ten pins worth 32 in the same instant · Arcade blips | 0.528 | 0.364 | 0.956 |
| Ten 32s, strike x6 and the prize all at once | 0.894 | 1.95 | 2.269 |
| A whole ball · Wood and chime pins, crash strike | 0.816 | 0.796 | 3.615 |
| A whole ball · Arcade blips pins, arcade strike | 0.816 | 0.796 | 3.896 |

- Voice limiting: ten pins worth 32 in the same instant carry energy 579.5 with the cap of 6 voices and 632.1 without. The 22 ms spacing does more: without it the same ten pins peak at 3.628 before the limiter, against 0.629 with it.
- The everything-at-once row is a torture case. It stays under the ceiling, but a peak of 1.95 squeezed to 0.894 would sound squashed. A whole ball does not get near that.
- Strike ×4 against ×2: Crash and chord carries about 30% more energy (464 to 601) and runs 0.3 s longer; Arcade jackpot runs 0.4 s longer but carries only a little more energy (355 to 368).

### Music

- Loop length 31.304 s (12 bars at 92).
- The second and third passes of a three-pass render are the same audio (difference 0.00267 of the signal's energy, which is sub-sample timing). No step at the join (sample-to-sample jump 0; the largest inside the loop is 0.0651).
- At the default music level (0.6): peak 0.298, RMS 0.0437, peak above 300 Hz 0.106. A pin worth 1 peaks near 0.2, a strike near 0.8, so the music sits under the effects on paper.
- Music with a seven-pin cascade and a ×3 strike on top: peak 0.788.

A bug the measurements caught: a note's gain sat at 1 until its start time, so a noise source that began one sample early clicked at full level. A whole-ball render peaked at 1.7 because of it. Gains now rest at 0.

## Known limits

- **Not heard.** Whether the crack sounds like wood, whether the chime is pleasant, whether the ladder feels more rewarding and whether the music is any good are all unknown until Josh listens. The numbers show that the ladder grows and nothing clips; they cannot show that it sounds good.
- **Measured in Chrome, played in Safari.** The compressor is built into the browser and Safari's may behave a little differently. The soft clip after it is plain maths and holds the ceiling in any browser.
- **Phone speaker.** Every sound has content above 300 Hz, but the low thumps (release, gutter, boss, Run over) will be thin on a phone and full on headphones. Worth trying both.
- **Latency** between a tap and its sound on an iPhone is not measured.
- **Silent switch.** The lab asks for the "playback" audio session (`navigator.audioSession`, recent iOS only). On older iOS the silent switch mutes the page, hence the one line of text on the page.
- **Mono.** Nothing is panned. Panning a pin by its x position is a small change later.
- **Music when the tab sleeps.** The scheduler is a timer; if Safari suspends the tab the music stops and starts again from bar 1 on return.
- **Sounds that use noise** (roll, impact, shake, the click on each crack) differ slightly from play to play. The pitched parts are identical every time.
- **Arcade blips** grows less clearly than the other two: its lengths at 8, 16 and 32 are within 0.05 s of each other.
- **CPU** is not measured on a phone. The design is light (short-lived oscillators, one shared noise buffer, no reverb convolution, one delay loop), and the heaviest single sound (Prize drops, Bell trill and coins) starts about 150 small nodes over two seconds.
- **Fonts.** The screenshots were taken with no network, so they show the fallback font, not Pixelify Sans and Silkscreen.
- **Real touch input** has no automated coverage; the button presses in the test are synthetic clicks.
