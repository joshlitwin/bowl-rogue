# Sound picks for the game

9 December 2026. Josh: "make educated choices on the sound lab and add that to the game too. Do a research round on music and sounds for similar kinds of games (Balatro etc) and work from that including rewarding sounds for successful actions."

**Picked by Claude from the research (`RESEARCH.md`, sections 3 to 5). Nobody has heard any of it yet.** The sandbox has no speakers; every choice below is made from the research and the measurements, not by ear. The aim was the warm, mid-century, slightly arcade end of each set, with anything cute left out.

The game's sound code is the Sound Lab's `SND` block (`labs/sound/index.html`) copied into `labs/advancing-ten-pin/index.html` between `//SND-START` and `//SND-END`, with a section at its end, "IN THE GAME", that adds what the lab did not have. The lab's own candidates are all still there, so any pick can be swapped with one word in the `SND.use` line.

## The line

```
SND.use({"release":"thud","roll":"away","impact":"crack","gutter":"clunk","advance":"setter","breakThrough":"bell","ballReturn":"rumble","power":"clack","pin":"ladder","strike":"stab","win":"vibes","bossAppear":"toll","bossBeaten":"chords","runOver":"dusk","buy":"register","sell":"coins","deny":"flat","place":"clamp","clawMove":"motor","clawGrab":"servo","clawShake":"rattle","prize":"bells","tap":"click","climb":true,"music":"hall"})
```

## The 23 Sound Lab events

"New" means none of the lab's candidates fitted the research, so a new candidate was written; it sits after the lab's own in the same event.

| # | Event | Pick | Why |
|---|---|---|---|
| 1 | Ball lands on the lane | Lane thud (`thud`) | The research's sound exactly: a low thump with a 430 Hz knock a phone can play; kept quiet (about half a pin) since it plays every ball. |
| 2 | Ball rolls down the lane | Rumble that fades (`away`) | What a bowler hears, a rumble going away; texture, not tension, so it sits low (the quietest lane sound but one). |
| 3 | Ball hits the pins | Wooden crack (`crack`) | The research names a wooden crack of 600 Hz to 2.5 kHz knocks: the real alley, and it reads on a phone speaker. |
| 4 | Gutter ball | Hollow clunk (`clunk`) | Flat, not a joke; the research and the lab agree. Plays once, as the ball drops into the channel. |
| 5 | Standing pins advance | New: Pinsetter with a warning (`setter`) | The lab's pinsetter shuffle, plus the research's one quiet low tick when a pin now stands one advance from the red line: tension without text. |
| 6 | A pin breaks through | Cracked bell (`bell`) | The research asks for a cracked bell, dry, lower and longer with the cost; the only sour sound in the set, on purpose. |
| 7 | Ball comes back | Rumble and knock (`rumble`) | Machinery under the lane, then the ball seating; once per game, as a game starts (after the boss intro on a boss game). |
| 8 | A power fires | Relay clack (`clack`) | Short, dry and mechanical, so it doesn't fight the pins' notes during the roll; the score card is where powers are paid for in sound. |
| 9 | A pin falls | New: The ladder (`ladder`) | The research's ladder: pin n of the ball plays step n of C major pentatonic from C5 (two octaves); value adds layers, not pitch (knock and mallet note; + octave; + a fifth; + bell; + three-note run; + five-note run and shimmer). The lab's sets let value change the pitch. |
| 10 | Strike | New: Rack and stabs (`stab`) | The research: the rack going over, then one chord stab per Mult step, each a step higher. It plays on the score card's Strike step, so a strike is heard as the card's biggest Mult bump instead of a separate fanfare over the count. Voicings stay inside C pentatonic. |
| 11 | Target reached | New: Vibes and organ (`vibes`) | Four vibraphone notes up (C E G C) onto a held organ chord: the research's fanfare in the alley's own band. Twice the target or more: the organ holds longer and a coin rings. |
| 12 | Boss appears | Tolling bell (`toll`) | The research's struck gong, low and bending down a semitone. The other two grind or wail. |
| 13 | Boss beaten | Crash and three chords (`chords`) | A pin crash, a run and a IV-V-I of brassy stabs: the big-band cadence, the most mid-century fanfare on offer. |
| 14 | Run over | New: Dusk (`dusk`) | The research: no fanfare on a loss, one low soft chord (Fmaj7 on electric piano, dry) while the music sinks. The lab's three all make an event of it. |
| 15 | Purchase | New: Register (`register`) | The research's buy: the piece set down (a wooden clack), the register key and a coin on its rising fourth (B5 to E6) in a metal voice. |
| 16 | A piece is sold | New: Coins into the till (`coins`) | Two to five coins by the sale's size, each a little apart in pitch, then the drawer: the research's sell. The lab's "till" counted a fixed four. |
| 17 | Can't afford it | New: Two flat notes (`flat`) | The research's recipe: two short notes falling a semitone, muffled, quiet. The lab's default was a buzzer. |
| 18 | Power placed on a pin | Ratchet and clamp (`clamp`) | Mechanical, short, with a small in-key ping; the other two rise like a power-up, which reads cute. Fitting a power also plays the coin. |
| 19 | Claw moving | Geared motor (`motor`) | The research's motor hum. |
| 20 | Claw grabs | Servo and two clicks (`servo`) | A solenoid clack and a spring, as the research has it. |
| 21 | Shake | Prizes rattle (`rattle`) | Prizes knocking in the case; the bell-tree is cute. |
| 22 | Prize drops into the tray | Bell trill and coins (`bells`) | The research's thunk and bell payout. |
| 23 | Button tap | New: Click (`click`) | The research's very short dry click with a small random pitch, low (Balatro plays its button at 0.3). Not on THROW (READY), ×, Reroll, Undo, Sell or the claw's buttons, which have their own or none. |

**Music: Walking bass and vibes (`hall`)**, 92 BPM swung, in C. The research's style for the lane (a small mid-century combo: walking bass, keys, vibraphone, brushes) at a tempo inside its 84 to 100 range. "Sparse and cool" (76) is slower than the lane range; "Upbeat shuffle" (112) is too busy for an hour.

## The sounds the lab didn't have

All written from the research's tables and recipes (sections 4.2, 4.3 and 5).

| Sound | Where it plays | What it is |
|---|---|---|
| Points tick (`SND.tick(j)`) | Each step of the score card's Points box | A small dry chip on the ball's ladder. Tick j plays the step pin j had, so the count is the cascade again, quick and small. |
| Mult bump (`SND.mult(j)`) | Each +Mult on the card | A wooden thock and a small bell an octave under the ladder, carrying on above the ticks; a ×2 gets a brighter bell at 0.7 of the level. |
| The slam (`SND.slam({score,need})`) | The boxes sliding together and the total landing | A whoosh as they slide, then click, thump and a body layer at 240 Hz. Scaled by the ball's score against what the game still needed: under a quarter, the thump; a quarter up, a C-G-C stab; the need, a coin ching and a longer tail; twice, an organ swell; five times, a second higher ching. A ball of zero or less: the thump only, lower and shorter. Measured: 0.36 s to 2.2 s long, within 2 dB in level. The music dips 7 dB under it. |
| Score bar (`SND.bar()`) | The bar starting to count to the new total | One soft register "ka-chunk"; two low falling notes when a crossing cost took the total down. |
| Run won (`SND.runWon()`) | Winning the last game | The rack, a run up the whole ladder, an organ chord held two seconds, a C6/9 stab, bells and a ching; about 3.8 s. |
| Pick up (`SND.pickUp()`) | A piece lifting off the counter | A light tick with a small random pitch. |
| Level up (`SND.levelUp(lv)`) | A shop pin (or a won prize) levelling yours | Two notes converging on a bell, then a higher bell; G5 for level 2, A5 for level 3, which adds a shimmer. |
| Reroll (`SND.reroll()`) | Reroll | A ratchet of seven slowing ticks, then a coin. |
| Undo (`SND.undo()`) | Undo | A short falling tick and swish. |
| Coin (`SND.coin()`) | Paying to fit or move a power | The register's coin alone. |

Run lost and can't afford are the lab's events with new candidates (above); game won is the lab's "Target reached" with a new candidate.

## One ladder per ball

C major pentatonic from C5 (C D E G A), capped at C7. `SND.newBall()` resets it at each throw. Pins take steps 0, 1, 2… as they fall; the card's Points ticks replay those steps from 0; the Mult bumps (and the strike) carry on from the step after the last tick, an octave down. Past the cap a note holds at the top and adds brightness. Nothing on the ladder gets a random pitch; repeated sounds that mean nothing (knocks, ticks of the lift, coins in a sale, taps) get a small one from SND's own generator, never the game's `Math.random`.

## Music in the game

`SND.band`: the hall loop with each part (bass, keys, vibes, drums, and an organ for bosses) on its own level, so the arrangement changes by screen in about 0.3 s without restarting (Balatro's way: one piece, crossfaded arrangements).

- **Lane:** the whole combo.
- **Shop** (and the win card, the prize counter, Run complete): bass, keys and brushes, no vibes, quieter.
- **Boss game:** a held organ in open fifths under bass, drums and half the vibes; keys nearly out.
- **Run over:** the music's top closes down to 250 Hz over 1.6 s as it fades out. Balatro drops its music an octave and to half speed; a synthesized band can't bend notes it has already queued, so this is the nearest simple version.
- **Against fatigue:** the vibes play every other pass; every fourth pass, the first eight bars are bass and drums alone. A pass is about 31 s; the cycle repeats about every two minutes.
- **Level:** measured 13.4 dB under a whole ball's loudest 400 ms (the research: 10 to 15 dB); the shop arrangement 16 dB under, the boss 15 dB. The music dips under the strike, the slam, the fanfares and the boss bell.

## Levels

The lab never matched loudness between candidates, so the game sets a gain per event (`SND.trim`) from offline renders (`node tools/sound-game-render.js`). Pins ×2.8 and the card's sounds up; the roll ×0.22, the advance ×0.37, the claw's motor ×0.45 and the release ×0.65 down. Loudest moments: the slam, the strike, the fanfares (about −20 to −18 dB); a ten-pin cascade −22 dB; one pin −34 dB; the shop's small sounds −50 to −46 dB. Every sound peaks under 1.0 after the limiter (highest 0.65) and keeps something above 300 Hz for a phone speaker.

## Settings and the phone

- **Menu** (Your rack, bottom left) now opens a small sheet: **Sound** On/Off, **Music** On/Off, **To the cover** (what Menu did before) and Done. Saved in `localStorage` under `advten-sound` (`{"fx":true,"music":true}`), never in the run save or the progress. Both start on.
- Sound starts on the first touch (iPhone Safari needs one). In that same tap the game asks iOS for the **ambient** audio session (iOS 17 and later) before it makes or wakes the AudioContext: the silent switch mutes the game, and a podcast or his own music keeps playing under it. The Sound Lab's "playback" setting is not used.
- Nothing plays on READY or the needle. No visuals changed except the Menu sheet.
- The bots and jsdom have no AudioContext, so every call is a no-op; headless Chrome (the screenshot and feel tools) stays silent too unless `?sound=on`.

## What can't be judged without ears

All of it as sound: whether each pick is pleasant, whether the ladder sounds musical or busy at ten pins, whether the card's ticks blur at 35 ms apart, whether the slam's layers read as bigger, whether the band is pleasant for an hour or grates, whether the levels between sounds are right on an iPhone speaker, and how the ambient session behaves on his phone. The numbers above are what could be measured.

## Sound round 2 (9 December, evening)

Josh, after playing (he had sound on): "pretty good", but he wanted more variety, different music for each level ("a three game set that would match the visuals changing"), boss music "a bit more intense", and the boss intro (the tolling bell) "does not work for me at all". Still nobody has heard any of this; levels are measured, not heard.

- **A song per level look.** `SND.band.songs` maps each look to a loop; the game calls `SND.band.setSong()` whenever the look changes (`setChrome`, `sndMusic`) and the new song comes in at the next bar, no restart. Every song keeps to the notes of C major (a mode of it), so the pins' ladder (C pentatonic) is always in tune with the band.

  | Look | Song | What it is |
  |---|---|---|
  | early evening (Rec Room, Sunset Windows, League Night) | `hall` | as before: walking bass and vibes, 92 swung |
  | The Weather Beacon | `beacon` (new) | 100, D dorian: a rolling arpeggio like a swell, bass rocking root to octave, a held horn and a bell that blinks like the beacon, low tom and shaker |
  | night (After Close, Neon Rain, The Machine Room) | `cool` | the lab's sparse and cool, 76 |
  | strange (The Computer, The Deep Tank, The Pin Field) | `chip` (new) | 104, A minor: eighth-note bass pulse, square arpeggio, a short square tune, kick, snare, hat |
  | The Palm House | `palm` (new) | 96, a bossa in F lydian: root and fifth bass, soft electric-piano chords off the beat, a vibraphone line, rim on the clave, shaker |
  | The Sinkhole | `deep` (new) | 84, E phrygian: low held bass leaning on the F above it, a dark held chord, slow mallet drips, a heartbeat drum |
  | stranger (Arrival, The Eclipse, The View From Orbit) | `orbit` (new) | 80, F lydian: soft bass, bells turning high and ringing long, a slow chorused pad |
  | The Lake Goes Out (last level of an eight-boss run) | `bright` | the lab's upbeat shuffle, 112: the finale |

  A four-boss run hears hall, cool, chip, orbit. Each song's level is matched to the hall's (13.4 dB under a ball's loudest moment), with something above 300 Hz for a phone speaker.
- **Boss games: the drive.** On top of the old boss arrangement (organ fifths, keys nearly out), a new part plays only in boss games, on whatever song the level has: a kick on every beat, the bass in driving eighths, a snare on two and four, a short stab every other bar and a noise riser into every fourth bar.
- **Boss appears: `rivals`** (the bosses are rival teams with crests): a snare roll that builds, then two brass hits, the second bigger, over a low drum and a cymbal, about 2.6 s, trimmed to sit with the boss-beaten fanfare. A second new candidate, `lights` (three heavy relay clunks with lower brass swells, then the hit), is in the game to swap in with one word (`"bossAppear":"lights"`); `toll`, `grind` and `siren` are still there too.
- **Variety.** Game won now takes four shapes up the ladder in turn (C E G C, E G C E, G A C E, C G C E), in the voice of the level's song (vibes, glass bell, mallet or square). Pins hit (`cracks`) turns through three cracks, a little deeper or brighter each time.
- Checks: `node tools/sound-game-render.js` now renders every song on the lane and in a boss game (peaks under 1, level against a ball); `sound-game-test` 39/39.
