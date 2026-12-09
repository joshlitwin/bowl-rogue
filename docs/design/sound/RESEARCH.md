# Sound and music for Temperance Lanes: research round

9 December 2026. Written for Josh and for whoever builds the sound into the game.

## How to read this

Each claim carries one of four tags:

- **[Code]**: read in the game's own code. For Balatro this is a public, reverse-engineered copy of its Lua source (links in Sources). The version of the game it comes from is not stated. I read what the code does; I did not hear the sound files, so the files' contents are unknown.
- **[Doc]**: stated in an interview, article, talk write-up or paper.
- **[Inferred]**: my reading of the evidence, not stated anywhere.
- **[Rec]**: a recommendation for Temperance Lanes.

What is thin: no composer interview with LouisF (Luis Clemente) about how the Balatro music was made turned up. Nothing documented about reward sounds was found for Peglin, Ultrapool, Luck be a Landlord, Slay the Spire or Inscryption beyond reviews, so those get one line each or none.

## What already exists in the repo

The Sound Lab (`labs/sound/index.html`, notes in `docs/design/sound/README.md`) already has 23 events with 3 to 4 synthesized candidates each, a C major pentatonic pin ladder, a strike that adds a step per Mult, a "breaks through" sound that gets lower and longer with cost, music ducking, a compressor and soft clip, voice stealing for pins, and three music loops (hall 92 BPM swung, cool 76 BPM, bright 112 BPM). Nobody has heard it yet.

Missing from the lab, compared with the event list in this brief: **Points box tick, Mult bump, the slam, score bar count, pick up a piece, level up a pin, reroll, Undo, run won** (Boss beaten partly covers it), and any change of music by screen (shop, boss) or by result (run over). These are the scoring card's sounds, which in Balatro carry most of the reward. Section 4 covers them.

---

## 1. Balatro

### 1.1 What is documented in public

- The flame effect when a hand beats the blind was built in one night; LocalThunk called it the most productive night of their life. Flames start small around the score boxes and grow, and the numbers shake. The article has nothing from the developer on sound. [Doc: GamesRadar]
- A critic's description of the scoring: a crisp click per card's chips, an ascending ring for multiplier effects that rises in pitch and speed, ending on a "clink" like a jackpot. Calls the main theme a looping, essentially single track with guitar and sharp keyboard. This is one listener's impression, not the developer's. [Doc: AV Club]
- LouisF is a freelance musician LocalThunk hired through Fiverr; he was contacted in March 2023, and the soundtrack was the only money LocalThunk planned to spend on development. A Financial Times review praised its lo-fi music and irreverent sound effects. Wikipedia says nothing about how the scoring sounds were made. [Doc: Wikipedia]
- The soundtrack release has five tracks, all exactly 4:01: Main Theme, Shop Theme, Tarot Pack Theme, Planet Pack Theme, Boss Blind Theme, composed by Luis Clemente (LouisF). [Doc: VGMdb]
- The main theme is in 7/4 and the music changes by menu. [Doc: TV Tropes; Ludomusicology 2025 abstract, which calls the score continuous, uninterrupted, ambient and easy-listening, and studies it as part of the game's "gambling imagery" dispute with PEGI]
- In the shop, instruments are high-passed; when opening a planet pack, pads fill out and leads drop back. This comes from a commenter on an OverClocked ReMix page, not from the composer. [Doc, weak: OCR comments]
- A design blog says each card plays a rising scale note (C, D, E, F, G), multipliers add a "ka-ching" and a bass drop marks the threshold. It cites no source for any of this and the code below does not support the "scale" claim. Treat it as unverified. [Doc, unsourced: blakecrosley.com]

### 1.2 The scoring sequence, from the code

All [Code], from `card_eval_status_text`, `G.FUNCS.evaluate_play`, `play_sound`, `modulate_sound` and the sound thread.

| Step | Sound file | Pitch | Volume | Timing |
|---|---|---|---|---|
| Hand name shown (if it changed) | `button` | 1 | 0.4 | 0.3 s pause before |
| Each card's chips | `chips1` | ladder (below) | 1.0 | about 0.75 s per event at game speed 1 |
| Each +Mult | `multhit1` | ladder | 1.0 | about 0.81 s |
| Each xMult | `multhit2` | ladder | **0.7** | about 0.81 s |
| Each Joker message (other) | `generic1` | ladder | 1.0 | about 0.94 s |
| Edition (foil etc.) | `foil2` | ladder | **0.3** | |
| Money from a card | `coin3` | ladder | 1.0 | |
| Debuffed card | `cancel` | | | red text |
| Hand total appears (chips x mult, boxes cleared) | `button` | **0.9** | **0.6** | 0.4 s after last event |
| Total goes into the round score | `chips2` | 1 | 1 | 0.8 s later; the round score eases up over 0.5 s with no ticking |

Every event also "juices" the card (a scale wobble) and adds to a room jiggle. The sound is one part of a stack: popup text in the event's colour, card wobble, screen jiggle, sound.

**The pitch ladder.** Every scoring event in a hand shares one counter. It starts at 0.3 and goes up 0.08 per event; the sound plays at pitch `0.8 + 0.2 x counter`. So the first event plays at 0.86 and each one after is 1.6% higher, which is about a quarter of a semitone. It is a slow, continuous glide, not a musical scale:

| Event number in the hand | 1 | 6 | 11 | 21 | 31 | 41 |
|---|---|---|---|---|---|---|
| Pitch | 0.86 | 0.94 | 1.02 | 1.18 | 1.34 | 1.50 |
| Semitones above the first | 0 | 1.5 | 3.0 | 5.5 | 7.7 | 9.6 |

The ladder resets each hand. A short hand barely moves; a big Joker chain climbs most of an octave. Because the climb is tied to the number of events, the pitch itself tells you the hand is getting long.

**It speeds up.** While a hand is scoring, an accelerator grows by 0.2 x game speed per second. Once it passes 2 (10 s at speed 1, 5 s at speed 2), everything runs faster by the excess, up to 14 times faster. Long chains compress instead of dragging. The sounds keep their pitch; only the gaps shrink. [Code: `Game:update`]

**The fire and the organ.** Once the hand's score reaches the blind's requirement, the flames get an intensity of `log5(hand score) - 2` (so 125 gives 1, 3,125 gives 3, a million gives about 6.6). Three looping fire sounds follow it, each smoothed over roughly a second:

- `ambientFire2` (pitch 1.05) fades in as soon as there are flames and is at full (0.9) by intensity 3.
- `ambientFire1` (pitch 1.1) only enters above intensity 3 and reaches 0.8 at intensity 10.
- `ambientFire3` follows the *growth* of the flames, a whoosh while they are rising.

Separately, a looping **organ** (`ambientOrgan1`, pitch 0.7) fades in by how far the hand overshoots: level `0.1 x log5(score / requirement)`, capped at 0.4. Five times the requirement gives 0.1, 25 times 0.2, 625 times the cap. Its level is tied to the music volume setting, so it is treated as part of the music. [Code: `modulate_sound`, `G.FUNCS.flame_handler`]

So the "big win" in Balatro is not a louder hit. It is a sustained bed (fire, then organ) that grows on a log scale with the size of the overshoot, under the same short hits as always.

### 1.3 The music, from the code

[Code: `modulate_sound`, `RESTART_MUSIC`, `SET_SFX`]

- All five music files start **at the same moment** and loop together. Only one is audible at a time; the others play at zero volume. On a change of screen the wanted track fades up and the rest fade down with a time constant of about a third of a second. Since all five are the same length and start together, a change keeps the bar and beat. It is one piece in five arrangements, with crossfades between them.
- Which arrangement: booster pack (tarot/spectral/buffoon) uses track 2, planet (celestial) pack track 3, shop track 4, boss blind track 5, everything else track 1.
- Music plays at **pitch 0.7** and volume 0.6. In LÖVE, pitch also sets playback speed, so the files play at 70% speed and a fourth-plus lower than they were rendered. Whether the released soundtrack is already slowed is unknown. [Inferred: it would explain the unhurried feel]
- **Game over**: the music's pitch glides to half (one octave down, half speed) over about a second. Sound effects are not affected. It is the classic tape-stop drag, done with one number.
- Music and effects have separate volume settings, plus a master.

### 1.4 Shop, money and UI sounds, from the code

[Code]

| Event | Sound | Pitch | Volume |
|---|---|---|---|
| Hover a card | `paper1` | random 0.9-1.1 | 0.35 |
| Any UI button | `button` | 1 | 0.3 |
| Buy | `card1`, plus `coin1` from the money change | 1 | 1 |
| Sell | `coin2` (0.2 s after the tap) | 1 | 1 |
| Reroll shop | `coin2` + `other1` | 1 | 1 |
| Any money change | `coin1` | 1 | 1 |
| Cash-out row per dollar | `coin3` | random 0.9-1.1 | 0.7, or 0.5 above $20 |
| Cash-out total | `coin6` | 1 | 1 |
| Glass card breaks | one of `glass1`-`glass6` + `generic1` | random 0.9-1.1 | 0.5 |
| Boss warning tick | `chips1` | random 0.55-0.65 | **0.12** |
| Unlock | `foil1` 0.7 + `gong` pitch 1.4 at **0.15** | | |
| Run won | `win` | | |

The cash-out counts dollars one at a time: 0.18 s apart for up to 9, 0.08 s for 10-20, 0.05 s above 20, and a single line (no per-dollar ticks) above $60. So the tick rate goes up with the amount and very large amounts skip the count. Each dollar also adds to a vibration counter (0.4 per coin, 1 for the cash-out) for controllers and phones. [Code]

Text that pops in letter by letter plays `paper1` per letter, at pitch 0.45-0.5 plus a ramp of 0.3 across the word: a tiny rising ladder on every title. [Code: `engine/text.lua`]

### 1.5 How Balatro avoids fatigue

From the code above [Code], summarised:

1. **Random pitch of +/-10%** on sounds that repeat without meaning (hover, coins, glass, paper). Never on the ladder.
2. **Low volumes for frequent sounds**: button 0.3, hover 0.35, boss tick 0.12, edition shimmer 0.3, xMult 0.7. The loud sounds are the rare ones.
3. **The ladder resets every hand**, so the top of the climb is only reached by big hands.
4. **Long sequences accelerate** instead of the player waiting.
5. **Counts skip** when they get large (cash-out above $60).
6. **Big outcomes add a sustained layer** (fire, organ) rather than louder hits.
7. **Music never restarts** between screens; arrangements crossfade in time, so there is no repeated intro and no seam.
8. **The music is one long piece** (4 minutes, played slowed), in 7/4, described as continuous and easy-listening.

---

## 2. Other games, briefly

**Peggle and Peggle 2 / Peggle Blast.** [Doc: Audiogang, PC Gamer]
- Peg hits are a melody instrument: each hit in a shot plays the next note of an ascending scale that fits the harmony of the music phrase playing at that moment. Key and scale change with the phrase, even mid-shot. A new shot starts the scale again.
- Peggle Blast generated the notes at run time from a key and a scale pattern (48 key and scale pairs). Five samples covered the whole regular peg range by transposition; orange pegs had four more of their own.
- Peggle 2: the choir "ahh" for a free ball and the timpani roll before the winning peg are tuned to the music underneath. The music moves through 7 sections in a level, then a Fever ending or a lose sting; it drops to an ambient section when the player is idle. Low-frequency content was kept for Fever and power moments.
- Peggle 1: the peg-hit sound was borrowed from another PopCap game then in development. As the ball nears the last orange peg the camera zooms in on it; clearing that peg plays "Ode to Joy" with the "Extreme Fever" message (Ode to Joy began as a placeholder). Five scoring bins with different values then open at the bottom; clearing every peg sets all bins to their top value ("Ultra Extreme Fever"). Wikipedia does not mention a rising peg pitch or a drum roll for the original game. [Doc: Wikipedia]
- "Extreme Fever" was named after pachinko, where "Fever!" plays when a ball lands in a certain slot. The team wanted it as dramatic as possible; without it, the game was enjoyable but less exciting.
- Takeaway: a ladder in key with the music can run for dozens of steps without clashing, because every step is a consonant note.

**Peglin.** Inherits the Peggle model. Nothing documented about its audio was found.

**Super Mario series.** [Doc: Game Audio Lookout] The coin is two notes, B then a higher E (a rising fourth), likened to a cash register and to the coin counter going up. From Galaxy on, effects take their notes from the key of the music, and in Odyssey some follow its tempo and chord changes.

**Vampire Survivors.** [Doc: TheXboxHub, second-hand] The chest sequence pauses the game, plays a jingle, cycles possible rewards and runs a gold counter, for a few seconds. Luca Galante based it on a chest jingle from a slot game he had worked near, then made his own more over-the-top version. No detail on how its sound escalates.

**Dicey Dungeons.** [Doc: Cliqist] Chipzel suggested the game-show setting because the game is about luck of the draw; early sound ideas came from old gambling machines (blackjack against a computer), with digital and classic synth textures and exaggerated effects, and an imagined house band.

**Ballionaire.** [Doc: review] Nearly every bounce and trigger has its own sound (pinball dings, boings); after a while you can tell what is happening by ear. The visuals escalate in chains; the review does not say the audio does.

**Ultrapool.** [Doc: review] The payoff is numbers popping as several modifiers fire at once; nothing on sound.

**Luck be a Landlord.** [Doc: Bandcamp] Eight original tracks of 4-5 minutes plus remixes in different styles. Nothing documented on its spin or coin sounds.

**Wii Sports / Nintendo Switch Sports.** [Doc: Nintendo "Ask the Developer"] Earlier games had no music during matches, to keep tension. Switch Sports added music from speakers near each court, mixed so it does not cover the motion sounds. A big cheering crowd was rejected as uncomfortable for casual players; the setting is a relaxed gym-like space.

**Real bowling alleys.** [Doc: NPR] Pros say string pinsetters changed the sound of a strike; the clatter of pins is central to how bowling is remembered.

**Pinball.** [Doc: GameDev.net] Each objective series gets its own sound profile so players hear their progress; escalate a motif step by step and end the series with a fanfare. In noisy rooms the highest and lowest frequencies are lost, so the core of each sound must sit in the middle.

**Slot machines.** [Doc: University of Waterloo, Dixon et al.] Playing celebratory sounds on payouts smaller than the stake ("losses disguised as wins") made players overestimate their wins and misremember outcomes; sound-on made the errors more common. For Temperance Lanes this is a reason to keep reward sounds honest: no win-flavoured sound on a ball that lost points overall.

**Slay the Spire, Inscryption.** Nothing documented about their reward sounds was found. Clark Aboud's Slay the Spire score is described as orchestral colour mixed with synths. [Doc: Ocean Drive]

---

## 3. Principles

1. **Ladder the repeats, randomise the rest.** A sound that marks progress (pins, ticks, mult) climbs; a sound that repeats without meaning (taps, pickups, coins in a payout) gets a small random pitch (+/-5-10%) and a low level. Never randomise a ladder note: it must stay in tune. [Code: Balatro; Doc: pitch-shifting article]
2. **Put ladders in key.** Peggle and Mario tie effect notes to the music's key so long runs stay consonant. Balatro instead uses a slow quarter-semitone glide that never forms a tune. For Temperance Lanes, with few events per ball (10 pins, a few Mult notes), audible steps in C major pentatonic are better than Balatro's glide, which only becomes audible after 10 or more events. [Rec]
3. **One ladder per ball.** Points ticks and Mult bumps share one rising counter for the whole card, as Balatro's chips, mult and Joker events share one. The card is then heard as one rising line, and the final height says how big the ball was. Reset each ball. Cap at about two octaves; past the cap, hold the top note and add brightness or a layer instead of going higher. [Rec]
4. **Tick rhythm.** Count-up ticks should be fast and even, with gaps that shrink as the count gets longer, and big counts should skip. Balatro's payout: 0.18 s per tick for small, 0.05 s for large, no ticks past a limit. Balatro's scoring: slow (0.75 s per event), then accelerates after about 10 s. [Code] A phone game played ball after ball needs faster: about 60-90 ms per Points tick (11-16 per second), 150-250 ms per Mult bump, a whole card in about 1.5-2.5 s, and never more than about 4 s. [Rec]
5. **The landing is a different sound from the ticks.** In Balatro the total landing uses a different file at a lower pitch (0.9) and lower volume (0.6), then the transfer has its own sound. Make the slam lower, wider and shorter-attacked than anything before it, with a brief dip in the music so it reads. [Code; Rec]
6. **Big wins add layers and length, not volume.** Balatro scales the fire and the organ by a logarithm of the overshoot, as a sustained bed under the normal hits. Do the same: size buckets by the ball's score against what the game still needs, each bucket adding one layer and some tail. [Code; Rec]
7. **Negative events sound different in kind.** Lower, drier (no room echo), descending or dissonant, shorter attack, never a coin or chime. Bigger loss: lower and longer, not louder. Never a fanfare on a net loss. [Doc: Waterloo; Rec]
8. **Shop sounds are small.** Hover and tap at roughly a third of the level of scoring sounds; money sounds keep the same family (coins, register) so buying and selling read as money. "Can't afford" is short and low, not a buzzer. [Code: Balatro levels; Rec]
9. **Music: one piece, several arrangements, never restarted.** Start every arrangement together and crossfade within a third of a second when the screen changes (lane, shop, boss, claw). Slow and drop the music on a loss. [Code: Balatro] The web.dev Web Audio games article recommends the same structure: mixes of equal length played together, with gains moved by game state and equal-power crossfades between them. It also suggests fading a short loop out if the player stays in one place a long time, pausing audio when the tab is hidden (Page Visibility API), a master gain kept low for the worst case plus a compressor as the last node, and slight random playback-rate and timing shifts on repeated sounds. The article dates from 2012 and some of its API names are obsolete. [Doc: web.dev]
10. **Loop length and fatigue.** Repeating a loop 3-5 times in one stretch of play is where it starts to grate; past 5 is the worst case. Remedies: mute the melody on alternate passes, reorder sections, leave a stretch of silence after about three passes, shuffle variants. A synthesized loop can vary per bar at no cost. [Doc: Game Developer]
11. **Phone speakers.** Measured phones start losing bass from about 220 Hz (Android) and 400 Hz (iPhone 7 Plus), and all roll off from about 1 kHz downwards; 4-5 kHz needs care to avoid harshness. Every low sound needs a layer between 200 Hz and 1 kHz (a harmonic or a click) so it is heard on the phone; the low part is for headphones. [Doc: Audiokinetic]
12. **Loudness on phones.** Phones apply their own gain control: content louder than about -12 LKFS does not sound louder, and about -16 LKFS was near the most any tested phone could reach. Target about -16 LKFS for the mix, peaks at or below -3 to -1.5 dBFS. Loud and short is fine; loud and long is fatiguing. [Doc: Audiokinetic]
13. **Mix music under effects, and duck.** Music roughly 10-15 dB under the scoring sounds; duck it 4-8 dB for the slam, the strike and stings (attack 20-50 ms, release 300-800 ms). Separate music and effects volume settings, as Balatro has. [Rec; Code for the separate settings]
14. **iPhone specifics.** Audio can only start from a user gesture (create or resume the AudioContext in a tap). [Doc: MDN] With the silent switch on, Web Audio is silent while `<audio>` and `<video>` elements still play. WebKit closed the bug report as "configuration changed", not with a code fix. Since iOS 17, `navigator.audioSession.type = "playback"` keeps Web Audio playing with the switch on; the default ("ambient") is why it goes silent. The older workaround, a silent looping `<audio>` element, costs performance and puts lock-screen media controls up for the silent file, so avoid it. The bug thread does not say whether the type must be set before the AudioContext is created or resumed, or whether a gesture is needed. [Doc: WebKit bug 237322] [Inferred] Setting it first thing, before creating the AudioContext and in the same first tap, is the safest order. Test on the phone. Trade-off: "playback" is exclusive and pauses other playback audio (a podcast, his music); "ambient" mixes with it. [Doc: MDN] The lab currently asks for "playback". Worth a deliberate choice; many people expect a phone game to obey the switch and play under their own music.

---

## 4. Recommendations for Temperance Lanes

All [Rec]. Key: C major pentatonic (C D E G A), as in the lab. "Step" means one note of that scale. Lengths are to where the sound is effectively gone. "Lab" says whether the Sound Lab already has the event.

### 4.1 Lane

| Event | What it sounds like | Length | Pitch | Escalation | Lab |
|---|---|---|---|---|---|
| Ball release | Soft heavy thud of a ball set down on maple: low sine thump plus a 300-600 Hz knock so the phone hears it | 120-200 ms | Fixed, +/-3% random | None. Plays every ball, keep it quiet (about 0.4 of a pin) | yes |
| Roll | Rolling rumble: noise lowpassed around 300-600 Hz with a slow wobble (4-8 Hz), fading as the ball goes away | the roll; stop at first pin | Very slight rise as it speeds up | None. Low level; it is texture | yes |
| Impact | Wooden crack of ball into the rack: short knocks at 600 Hz-2.5 kHz over a broadband click | 60-150 ms | Fixed | Louder and with more knocks by impact power | yes |
| Gutter | Hollow clunk into the channel, then a dull roll-off | 400-700 ms | Fixed, low | None. Flat, not a joke sound (as the lab already says) | yes |
| Pins advance | Pinsetter shuffle: two or three dull mechanical clacks | 200-350 ms | Drops one step per row nearer the red line | When the front row is one row from the line, add a single quiet low tick: tension without text | yes (no row escalation) |
| A pin breaks through | Cracked bell or two clashing low notes, dry (no room) | 300 ms for cost 1 up to 1.2 s for 32 | Descending; lower with cost | Lower and longer with cost; never louder than the slam | yes |
| Ball return | Air whoosh up the return then a clack as it seats | 500-800 ms | Fixed | None. Once per game, not every ball | yes |
| A power fires | Short pop in one of three timbres by effect: adds Points = the Points tick timbre; adds Mult = the Mult timbre; other = neutral wooden blip | 80-200 ms | Takes the next step on the ball's ladder | It is an event on the ladder, like a Balatro Joker message | yes (one sound) |

### 4.2 Scoring

| Event | What it sounds like | Length | Pitch | Escalation | Lab |
|---|---|---|---|---|---|
| A pin falls | Wooden knock (random +/-5% on the knock only) plus a pitched mallet note | 100-250 ms | Pin n of this ball plays step n from C5 (523 Hz): C5 D5 E5 G5 A5 C6 D6 E6 G6 A6 for ten pins | Value adds layers, not pitch: 1 knock+note; 2 +octave; 4 +fifth; 8 +short room; 16 three-note run; 32 run plus shimmer (as the lab's "wood" ladder). Cap 6 voices; steal the lowest value | yes |
| Strike | Rack crash (all knocks at once, noise burst) then one stab per Mult step, each a step higher | 0.6 s for x2, up to 1.5 s for x6 | Climbing per Mult step | Steps add on; duck music 4-6 dB | yes |
| Points box tick | Small dry "chip": 6-10 ms noise tick at 3-5 kHz plus a 15-25 ms sine/triangle blip | 20-40 ms each, 60-90 ms apart | Each tick one step up the ball's ladder, starting where the pins ended or at C5 | Gaps shrink as the count grows: 90 ms for a few pins, 60 ms for ten, at most about 1 s for the whole Points count; values above a set size count in chunks | **no** |
| Mult bump | Rounder, lower "thock" plus a short bell (FM ratio 3.5), the Mult colour in sound | 120-200 ms, 150-250 ms apart | Continues the same ladder, one step per bump | A strike's bump uses the bigger strike stab; xMult (if any) gets a brighter bell at 0.7 of the level, as Balatro sets xMult at 0.7 | **no** |
| The slam (total lands) | Rising whoosh as the boxes slide (120-250 ms), then on contact: click + low thump + body layer at 150-300 Hz + chord stab | 250 ms (small) to 1.5 s (huge), plus the whoosh | Thump drops 120 to 45 Hz; chord on C (C-G-C) | By ball score against what the game still needs: under 25% thump only; 25-99% + chord; reaches the target + coin "ching" and longer tail; 2x or more + organ swell for 1-2 s; 5x or more + a second higher ching. Always duck music 6-8 dB for 0.4-0.6 s. If the ball's total is negative or zero: thump only, lower, no chord | **no** |
| Score bar count | One soft register "ka-chunk" at the start, then silent easing (Balatro has no ticks here) | 150-250 ms | Fixed | If the bar crosses the target during the count, play "Game won" at that moment. If the total went down (breaks through), a low two-note fall instead | **no** |
| Game won (target reached) | Short fanfare: four ladder notes up (C E G C) on vibraphone/bell, a held chord | 1.0-1.5 s | Fixed key | Size by overshoot, same buckets as the slam, adding the organ chord on big overshoots | yes |
| Boss appears | A low struck gong or organ chord on a darker voicing (C minor-ish over C bass), music crossfades to the boss arrangement | 1.5-2.5 s | Low; a slow downward bend | None | yes |
| Boss beaten | The boss chord resolving to C major, the game-won fanfare a fifth higher, organ swell | 2-3 s | Resolves upward | None | yes |
| Run over (lost) | No sting needed beyond a low soft chord: the music itself slows to half speed and drops an octave over 1.5 s, then fades | 2-3 s | Glides down an octave | None | yes (sting only; no music slowdown) |
| Run won | The whole band: full music arrangement, organ, the fanfare at its biggest; let it ring | 3-5 s, then music continues | Fixed key | None | **no** (Boss beaten covers part) |

### 4.3 Shop, claw and UI

| Event | What it sounds like | Length | Pitch | Escalation | Lab |
|---|---|---|---|---|---|
| Pick up a piece | Light lift: a short paper/plastic tick | 30-60 ms | Random +/-8% | None. Level about a third of a pin | **no** |
| Drop / buy | The piece set on the rack (wooden clack) plus a register key and a small coin | 150-300 ms | Fixed coin interval (B5 to E6) | None | yes |
| Level up a pin | Two notes converging (one from above, one from below) onto a bell, then a higher bell | 300-500 ms | The final bell's step goes up with the new level (level 2 = G5, level 3 = A5, level 4 = C6...) | Higher levels add a shimmer | **no** |
| Place a power | Snap/click plus a small in-key chime | 120-250 ms | Fixed | None | yes |
| Sell | Coins into the till: two or three coin clinks, then a drawer chunk | 250-450 ms | Random +/-10% per coin | More coins for higher sale price (cap 5) | yes |
| Can't afford | Two short low notes falling a semitone, muffled (square through a 1.2 kHz lowpass) | 120-180 ms | Fixed | None. Quiet. No buzzer | yes |
| Reroll | A ratchet or wheel: 5-8 ticks that slow down, then a coin | 300-450 ms | Ticks fixed, coin fixed | None | **no** |
| Undo | The pick-up sound reversed in feel: a short descending tick-swoosh | 60-120 ms | Falls | None | **no** |
| Claw move | Motor hum: sawtooth 80-120 Hz through a bandpass at 300-800 Hz, slight wobble | while moving | Rises a little while moving, falls at stop | None | yes |
| Claw grab | Solenoid clack and a short spring | 100-200 ms | Fixed | None | yes |
| Claw shake | Prizes rattling: 6-12 random plastic knocks over 300-500 ms | 300-500 ms | Random per knock | None | yes |
| Prize | A thunk into the tray, then the payout: a short in-key bell run (5-8 notes) | 1-2 s | Climbing | Better prize, longer run | yes |
| Button tap | Very short dry click | 15-30 ms | Random +/-5% | None. Low level (Balatro: 0.3) | yes |

### 4.4 Music

- **Structure.** One piece per level, written as three or four arrangements that start together and crossfade (about 0.3 s) when the screen changes: **lane** (full band), **shop** (same harmony, drums out or brushes only, lead out, keys high-passed), **boss** (same tempo, darker voicing and a held organ under it), **claw/prize** (shop arrangement plus a mallet line). Never restart between screens. This copies Balatro's mechanism directly and costs little in synthesis: one scheduler, part switches per screen. [Rec; Code for Balatro]
- **Style.** Mid-century bowling alley: a small jazz combo or lounge band. Vibraphone or electric piano, upright-style walking or two-feel bass, brushed snare and ride, and a **Hammond-style organ** held back for big moments (the alley organ is also Balatro's "organ swell" in another costume). No choir, no orchestra, no EDM drums. Balatro's hypnotic quality comes from an odd meter and an unhurried, continuous loop; a **5/4 ostinato** (the meter of late-1950s cool jazz) gives the same circling feel in a mid-century idiom. Write an original figure; do not copy any standard.
- **Tempo.** 84-100 BPM for the lane (the lab's "hall" at 92 swung sits in this range); 70-80 for the shop or "After Close"-type levels. Balatro's music also plays slowed (70% speed).
- **Loop length.** 16-24 bars, about 45-75 s. Vary per pass: the melody plays on alternate passes; each bar picks one of two or three variants; every third or fourth pass drops to bass and drums only for 8 bars. This keeps a 10-minute run from hearing the same 60 s ten times.
- **Per level.** Keep the same key (C) so the pin ladder fits every level. Change the arrangement and tempo, not the key: Rec Room = the hall combo; After Close = slower, sparse, electric piano left to ring; The Computer = the same tune on a cheap organ and square-wave arpeggio; Arrival = brighter, fuller, organ and vibes together. One piece for every level (Balatro's approach) is also defensible and much cheaper; decide by playing both.
- **Level.** Music sits about 10-15 dB under the pins and the slam. Duck 4-8 dB on the slam, strike, boss and win stings.
- **Run over.** Glide the music's tempo and pitch down to half over about 1.5 s, then fade (Balatro's game-over effect). With synthesized music this is a global rate multiplier read by the scheduler and the oscillators.

---

## 5. Synthesis recipes (plain Web Audio)

All [Rec] unless marked. Frequencies assume the ladder base C5 = 523.25 Hz; step n of C major pentatonic is `523.25 x 2^(s/12)` with s from `[0,2,4,7,9,12,14,16,19,21]`. Use exponential gain ramps to 0.0001, never to 0.

**1. Ladder pluck (pin note, Points tick, Mult bump)**
- Main: `triangle` or `sine` at the step frequency. Attack 1-3 ms, exponential decay 80-180 ms (ticks 20-40 ms).
- Mallet partial: `sine` at 4x the note, gain 0.2-0.3 of the main, decay 30-60 ms (vibraphone-like).
- Transient: noise through a bandpass at 2-4 kHz, Q 1-2, 8-15 ms.
- Brightness rising with the step: lowpass on the sum, cutoff from 2 kHz at step 0 to 6 kHz at the top.
- Mult bump variant: the same, one octave lower, plus an FM bell (below) with ratio 3.5, index 1.5, decay 150 ms.

**2. Coin / ching**
- Two notes: B5 (988 Hz) for 50-80 ms, then E6 (1319 Hz) decaying over 200-400 ms. This is the Mario coin interval, a rising fourth. [Doc: Game Audio Lookout]
- Voice: `square` through a lowpass at 5-6 kHz for an arcade coin, or an FM bell (carrier at the note, modulator ratio 1.41 or 2.76, index 1-2) for metal.
- For reference, the sfxr "pickup/coin" preset is a sawtooth with no attack, short sustain, decay, a punch, and half the time a jump up in pitch: from its code that jump is 4% to 48% higher, after about 40-115 ms. [Code: jsfxr]
- Register "ching": add noise high-passed at 5 kHz for 15-25 ms, and a bell at 2-3 kHz ringing 300-600 ms.

**3. The slam with a low thump**
- Whoosh before contact: white noise through a bandpass whose frequency sweeps 300 Hz to 3 kHz over 120-250 ms, gain rising, cut at contact.
- Click: noise 5-10 ms through a lowpass at 3-5 kHz.
- Thump: `sine` starting at 110-130 Hz, exponential pitch fall to 40-50 Hz over 80-150 ms, gain decay 200-400 ms.
- Phone body (needed): the thump also sent through a `WaveShaperNode` (soft tanh curve, drive 3-6), or a `triangle` at 180-260 Hz with the same envelope, so harmonics land at 200-800 Hz where the phone speaker works.
- Chord stab (medium and up): three `sawtooth`s at C4, G4, C5 through one lowpass, cutoff from 3 kHz down to 600 Hz over 300 ms, Q about 1, decay 300-600 ms.
- Organ swell (big): additive `sine`s at 0.5, 1, 1.5, 2, 3 and 4 times C4 (Hammond drawbar ratios), relative gains about 0.6, 1, 0.5, 0.6, 0.3, 0.2; attack 150-400 ms, hold 0.5-1.5 s, release 400-800 ms; tremolo by an LFO at 6-7 Hz on the gain, depth 10-20%.
- Duck: music bus gain to 0.4-0.6 with `setTargetAtTime(..., t, 0.02)`, back to 1 with a time constant of 0.15-0.25 s.

**4. Chime (target reached, level up, prize run)**
- Two-operator FM: carrier `sine` at the note; modulator `sine` at 3.5x (small bell) or 1.4x (metallic) or 4x (vibraphone bar); modulation index 2-5 at onset falling to near 0 over the decay (modulator gain = index x modulator frequency).
- Decay 0.6-1.5 s. Arpeggiate 3-5 ladder notes 60-90 ms apart.
- A short room: a `DelayNode` at 120-250 ms with feedback 0.2-0.3 through a lowpass at 3 kHz, wet at 15-25%. Keep negative sounds dry.

**5. Can't afford**
- Two `square` notes falling a semitone (for example E4 then D#4), 60 ms and 90 ms, through a lowpass at 1-1.5 kHz, gain about half a pin.

**6. Fire / overshoot bed (optional, Balatro's flames in sound)**
- Noise through a bandpass at 800 Hz-2 kHz, Q 0.7, with a slow random wobble on the gain (an LFO at 0.5-2 Hz plus a second at 7-11 Hz), level following `log5(score / needed)` with about 1 s of smoothing. Use only if the visuals also burn; otherwise the organ swell does the same job in the alley's own voice.

**Practical rules for every recipe**
- Schedule on `AudioContext.currentTime` (the lab's `{at}`), not timers, so ticks land evenly.
- Cap simultaneous pin voices (the lab uses a cap and steals the least valuable) and skip a duplicate sound started within 30 ms of the same one. [Doc: Cozy Space Survivors devlog uses a 0.03 s window]
- Random pitch only on non-ladder sounds: +/-5-10%.
- Master: compressor, then a soft clip ceiling (the lab has both), aiming at about -16 LKFS on the phone.
- Crossfade arrangements with equal-power curves (gain `cos`/`sin` of the fade position), not linear ramps, so the level does not sag midway. Suspend the context when the page is hidden and resume it on return. [Doc: web.dev]
- First tap: set `navigator.audioSession.type` (if the browser has it), then create or resume the AudioContext, all in the same handler. [Inferred from MDN and the WebKit thread; check on the phone]

---

## Sources

Balatro code (public reverse-engineered copy; repository: https://github.com/balatro-src/balatro-src-reverse-engineering)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/functions/misc_functions.lua (`play_sound`, `modulate_sound`)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/engine/sound_manager.lua (music crossfade, pitch 0.7, restart)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/functions/common_events.lua (`card_eval_status_text`, cash-out, `ease_dollars`)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/functions/state_events.lua (`evaluate_play`, pitch counter, hand total)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/functions/button_callbacks.lua (flames, reroll, buy)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/game.lua (acceleration)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/card.lua (hover, sell)
- https://github.com/balatro-src/balatro-src-reverse-engineering/blob/main/engine/text.lua (letter pop-in ladder)

Balatro articles
- https://www.gamesradar.com/games/roguelike/after-winning-big-at-the-game-awards-and-taking-hours-of-our-time-in-2024-balatro-creator-reveals-their-most-productive-night-resulted-in-one-of-the-games-most-satisfying-features
- https://www.avclub.com/balatro-hones-the-art-of-making-numbers-go-up
- https://vgmdb.net/album/137028
- https://www.ludomusicology.org/ludo2025/ludo-2025-programme-and-schedule/easy-listening-and-the-musical-imagery-of-gambling-in-balatro-2024/
- https://www.tvtropes.org/pmwiki/pmwiki.php/VideoGame/Balatro
- https://ocremix.org/remix/OCR04683
- https://steamcommunity.com/app/2379780/discussions/0/7336985412174320681
- https://rogueliker.com/balatro-interview/ (no audio content; checked)
- https://blakecrosley.com/guides/design/balatro (unsourced audio claims; not relied on)

Other games
- https://www.audiogang.org/?p=3084 (Peggle Blast peg hits and music system)
- https://www.audiogang.org/peggle2-sonic-joy/ (Peggle 2)
- https://www.pcgamer.com/the-making-of-peggle/2/
- https://medium.com/game-audio-lookout/musical-sound-effects-in-the-super-mario-series-b14872fb2d94
- https://www.thexboxhub.com/the-treasure-chest-trick-behind-vampire-survivors/
- https://cliqist.com/2019/07/08/chipzel-captures-the-sound-of-a-90s-game-show-in-dicey-dungeons/
- https://www.vegasslotsonline.com/news/2024/12/30/ballionaire-review-colorful-pachinko-roguelike-is-an-autobonking-delight/
- https://www.pocketgamer.com/ultrapool/demo-hands-on/
- https://vincentcolavita.bandcamp.com/album/luck-be-a-landlord-official-video-game-soundtrack
- https://nintendo.com/my/interview/as8s/03.html
- https://www.npr.org/transcripts/1149135745
- https://gamedev.net/blogs/entry/2274208-how-to-compose-and-design-audio-for-pinball-machines
- https://oceandrive.studio/2021/05/17/composers-log-1-inside-the-mind-of-clark-aboud/

Principles, mixing, phones, Web Audio
- https://uwaterloo.ca/news/what-does-winning-sound-you
- https://gamedeveloper.com/audio/the-power-of-pitch-shifting
- https://gamedeveloper.com/audio/rethinking-the-audio-loop-in-games
- https://research.tue.nl/en/publications/that-sounds-juicy-exploring-juicy-audio-effects-in-video-games/
- https://simonschreibt.itch.io/cozy-space-survivors/devlog/634575/update-61-sound-regulation-loot-magnet
- https://audiokinetic.com/en/blog/loudness-and-frequency-response-on-popular-smart-phones
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- https://developer.mozilla.org/docs/Web/API/AudioSession/type
- https://bugs.webkit.org/show_bug.cgi?id=237322 (Web Audio muted by the silent switch)
- https://lists.webkit.org/pipermail/webkit-unassigned/2024-September/1186593.html
- https://web.dev/articles/webaudio-games
- https://github.com/chr15m/jsfxr/blob/master/sfxr.js (sfxr presets)

Encyclopedia
- https://en.wikipedia.org/wiki/Balatro_(video_game)
- https://en.wikipedia.org/wiki/Peggle
