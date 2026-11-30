# How mobile and sports games teach controls and layered systems

Research for the Temperance Lanes walkthrough. Web research, November 29, 2026. All claims are paraphrased from the linked pages. Where I found nothing solid on a game, I say so rather than describe it from memory. Anything labelled "Proposal" is my own suggestion for Temperance Lanes. No source tested it.

---

## Bottom line

The games that teach well have a few habits in common:

- They narrow what the player can touch on the first try.
- They show the action with motion, not sentences.
- They let the first attempt succeed.
- They introduce each extra system at the moment it first matters, not before.

Marvel Snap shows how far this can go. Its first match has one location and one card with its ability hidden. Energy appears only in the second battle. The central Snap mechanic waits a few hours, and it is taught through bot matches scripted to put the player in a winning spot ([Deconstructor of Fun](https://www.deconstructoroffun.com/blog/2023/5/23/marvel-snap-the-definitive-deconstruction)).

The UX research points the same way:

- Upfront "deck of cards" tutorials did not improve task success, and readers rated the tasks harder ([NN/g, mobile tutorials](https://www.nngroup.com/articles/mobile-tutorials/)).
- Coach marks work when they are one at a time, in context, and use very little text ([NN/g, instructional overlays](https://www.nngroup.com/articles/mobile-instructional-overlay/)).

For Temperance Lanes, that means a short, hands-on first game with locked parts that unlock one by one. The shop tour should be three or four spotlight stops ending in a real purchase. Everything else (powers, bosses, the claw machine) gets its own short lesson the first time it appears.

---

## 1. What the games do

### Bowling

- **Bowling Crew.** The getting-started material I found is a text guide on the developer's site, not an interactive tutorial.
  - The throw has three parts: drag to place the ball, use arrows to rotate it, then pull back and swipe forward. Swipe length and speed set loft and power. An off-centre hook arrow adds spin.
  - There is a 20-second limit per ball.
  - Varied pin layouts are held back until the third alley, so the classic ten-pin rack is all a newcomer sees at first ([Bowling Crew guide](https://bowlingcrew.com/blogs/entry/24-getting-started-guide)).
  - *Lesson:* hold back the unusual board until the basic throw is learned.
- **Pocket Bowling (Ketchapp)** is a stand-in, because I found no usable source on Bowling King's onboarding. A reviewer said its starter tutorial taught the basic swipe but did not show curved swipes, so players had to discover curves on their own ([LevelWinner](https://www.levelwinner.com/?p=14316)).
  - *Lesson:* if bend is a core control, the tutorial must actually demonstrate it.
- **Bowling King, My Bowling 3D, Galaxy Bowling, Bowling Clash:** no reliable source found on how they onboard. Left blank on purpose.

### Golf

- **Golf Rival.** Its shot is the closest match to the Temperance Lanes throw: drag back for power, then release on a moving timing needle.
  - The game signals the sweet spot with feedback: side bars sparkle when the pull is right. Pulling further adds power but speeds up the needle.
  - A mistimed release curves toward the side where the needle stopped.
  - Complexity is staged: wind arrives at stage 2 and terrain penalties at stage 3, and there is an in-game wind tutorial ([TouchTapPlay guide](https://www.touchtapplay.com/golf-rivals-wind-and-shot-guide-tips-cheats-strategy/)).
  - *Lessons:* show success on the control itself, make the risk/reward of the timer visible, and add one complicating system per stage.
- **Golf Clash.** A 2018 UX review describes almost no upfront teaching of the advanced systems.
  - Wind, ball types, clubs and gear are learned by trial and error.
  - A lot of learning happens by watching the opponent's shot from nearly the same camera angle.
  - Release timing produces quality labels such as "Perfect."
  - The reviewer warned that the UI could get crowded as features were added ([Game Developer UX review](https://www.gamedeveloper.com/design/ux-review-golfclash-s-swing-to-success-)).
  - *Lessons:* a named result on the timing needle teaches what good looks like. A replay of a skilled shot can teach without words.
- **What the Golf? (Triband).** The developers aimed for a physics game that is easy to control and kept holes short and relaxed. Slow motion while aiming was introduced in one level (soccer), then reused everywhere ([Game Developer Q&A](https://www.gamedeveloper.com/design/-i-what-the-golf-i-is-going-on-in-this-q-a)). They also describe repeating a pattern until players expect it, then breaking it ([Road to the IGF](https://www.gamedeveloper.com/business/road-to-the-igf-triband-s-i-what-the-golf-i-)). I found no source on its teaching method beyond this.
- **Desert Golfing.** The creator interview covers the art direction and the absence of menus and restarts, but not teaching ([Game Developer interview](https://www.gamedeveloper.com/design/7-questions-for-i-desert-golfing-i-creator-justin-smith)). Nothing citable on its no-tutorial approach.

### Pool (8 Ball Pool)

- The guide I found describes the aim aids rather than a tutorial:
  - two projected lines, one for the object ball and one for the cue ball;
  - a draggable dot on a cue-ball icon for spin;
  - cheap practice games against the computer.
- Rules are staged by table tier. Calling the pocket for the 8-ball only applies at higher stakes ([Pocket Gamer](https://www.pocketgamer.com/8-ball-pool/8-ball-pool-your-quick-start-guide-to-potting-like-a-pro)).
- *Lesson:* project the outcome so aiming teaches itself, and hold back stricter rules until later tiers.

### Aim and release (Angry Birds)

- Scott Rogers' analysis credits Angry Birds' approachability to limiting options. Players don't manage reloading or bird order, and firing is limited to roughly a 60-degree arc ([Swipe This preview, O'Reilly](https://www.oreilly.com/library/view/swipe-this-the/9781119940531/26_9781119940531-pp12.ef.html)).
- I found no citable source on its first-level tutorial image or trajectory trail, so I'm not describing them.

### Card battlers: scripted matches and unlocks as you go

- **Marvel Snap**, from the Deconstructor of Fun teardown ([link](https://www.deconstructoroffun.com/blog/2023/5/23/marvel-snap-the-definitive-deconstruction)):
  - **First match:** scripted, Nick Fury vs. Doctor Doom, with one location. The player's single card (Spider-Man) has its ability hidden.
  - **Win condition:** taught as two more locations appear.
  - **Energy:** introduced in the next battle.
  - **Upgrade loop:** introduced right after the first card reward.
  - **Snap:** taught hours later in bot matches scripted to feel random, starting from a winning position.
  - **Retreat:** taught in a later match the player is meant to lose.
  - **Starter track:** a free-only Recruit Season comes before the paid pass.
- The GameSpot review notes the early bot matches are presented like real opponents ([GameSpot](https://www.gamespot.com/reviews/marvel-snap-review-mccgu/1900-6417991/)).
- Second Dinner's GDC talk describes ordering card unlocks so synergies teach themselves:
  - "Ongoing" cards arrive first, then a card that boosts all of them.
  - "On reveal" cards arrive first, then a card that re-triggers them.
  - They fixed new players' empty first turns through card design, giving Quicksilver a guaranteed opening-hand slot, rather than adding a new rule ([Mobilegamer.biz](https://mobilegamer.biz/second-dinner-reveals-the-secrets-of-marvel-snaps-onboarding-and-card-design/)).
- **Clash Royale** uses five short tutorials: more guidance early, then challenges that ask the player to apply it ([Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/)).
  - Supercell games put bots in matchmaking so new players can practise without penalty. Early losses drive players away ([Naavik, matchmaking](https://naavik.co/digest/guide-to-matchmaking/)).
  - Early unlocks come fast: 24 of 42 launch cards by the second arena ([Game Developer deconstruction](https://www.gamedeveloper.com/design/clash-royale---deconstructing-supercell-s-next-billion-dollar-game)).
  - A 2016 review called the tutorial slow-paced but polished ([PocketGamer.biz](https://www.pocketgamer.biz/ftue-clash-royale/)).

### Puzzle games that teach through level design

- **Two Dots:**
  - A short free-play stretch comes before level 1.
  - Squares are introduced around level 3, though players can find them earlier ([Medium teardown](https://medium.com/welcome-aboard/analysing-on-boarding-experience-of-a-gaming-app-two-dots-936c9eef7de2)).
  - Its first boost item waits until level 10, and then the game points to the shop ([Apple](https://developer.apple.com/app-store/onboarding-for-games/)).
- **Plants vs. Zombies**, through a design write-up:
  - Narrow the play space and teach in small steps (pick up the seed packet, then drag it to the grass).
  - Flash the target instead of writing about it.
  - Keep on-screen text to about eight words.
  - Move advanced concepts to the store, where invested players are browsing anyway ([UX Collective](https://uxdesign.cc/lessons-in-onboarding-from-plants-vs-zombies-d936d58c10c)).
- **Threes:** Asher Vollmer's GDC 2014 talk covers teaching new mechanics without talking down to players, priming, and helping players internalize rules through play ([Game Developer](https://gamedeveloper.com/design/video-i-threes-i-creator-shares-tips-on-making-great-game-tutorials)). GMTK cites Threes for teaching with small puzzles instead of step lists ([GMTK transcript](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt)).

### Roguelikes

- **Balatro:**
  - LocalThunk calls the approach an "extended low-calorie tutorial." Individual Jokers serve as lessons; the Four Fingers Joker was where demo players got the hook.
  - He felt one card-order lesson arrived too early to stick ([Game Developer](https://gamedeveloper.com/design/balatro-creator-unveils-a-few-slick-signposting-strategies)).
  - An Italian feature credits its success to immediacy: a couple of lines of text and you're in a run ([SpazioGames](https://www.spaziogames.it/speciali/balatro-ci-insegna-importanza-immediatezza)).
- **Slay the Spire:** an analysis notes the same risk-versus-reward choice appears on almost every screen, which makes it learnable. Act 1 is framed as the lesson and Act 2 as the test. Unlocks add variety rather than power ([design-tensions analysis](https://saschb2b.github.io/game-mechanics/games/slay-the-spire/design-tensions)). I found no source specific to the mobile version's onboarding.
- **Archero:** the design teardown credits its one-thumb rule (move, or stand still to fire) and readable enemy warning lines. It does not describe a tutorial ([Game Developer](https://gamedeveloper.com/design/finding-the-fun-archero-part-1---gameplay)).

---

## 2. What the best-practice writing says

| Topic | Finding | Source |
|---|---|---|
| Forced vs optional | Offer a skip. Let players replay tutorials and keep a reference section. Example: Carcassonne asks "Go ahead" or "Later." | [Apple](https://developer.apple.com/app-store/onboarding-for-games/) |
| | Players who skipped did no worse than readers. Upfront tutorials lowered ease ratings. | [NN/g](https://www.nngroup.com/articles/mobile-tutorials/) |
| | Familiar genres can drop players straight into play. Complex games benefit from guiding the tricky parts. | [GameAnalytics](https://gameanalytics.com/blog/tips-for-a-great-first-time-user-experience-ftue-in-f2p-games) |
| Coach marks / spotlights | One interaction per tip, shown when the player reaches it. Visual plus very short text. Make tips look different from the real UI so players don't tap the annotation. Long chains make an app seem harder than it is. | [NN/g overlays](https://www.nngroup.com/articles/mobile-instructional-overlay/) |
| | Help should be dismissable and recallable. Prefer "pull" help (triggered by what the player is doing) over "push" help (launch-time tours). | [NN/g](https://www.nngroup.com/articles/onboarding-tutorials/) |
| | Spotlight the target and dim the rest (Hello Kitty Cafe). Keep the cue up until the step is done. | [Roblox docs](https://create.roblox.com/docs/production/game-design/onboarding-techniques) |
| | Arrows, especially hand-drawn ones, directed attention best in one study. Put text next to what it describes. Leave white space around the prompt. | [Game Developer, selective attention](https://www.gamedeveloper.com/design/why-do-players-turn-a-blind-eye-tutorial-design-and-selective-attention-) |
| Ghost-hand gestures | Animated "hint motion" on sample UI. Show only to players who haven't done the gesture: at most two prompts in the first session and two more in later sessions. The taught gesture should be the only way to dismiss the hint. | [Material Design](https://m1.material.io/growth-communications/gesture-education.html) |
| | Flipboard animates a swipe hint and shows a text prompt only if the user hasn't swiped. | [Smashing](https://www.smashingmagazine.com/2014/04/rethinking-mobile-tutorials-which-patterns-really-work/) |
| | Assume players won't discover a gesture on their own. Test it. | [Game Developer, gestures](https://gamedeveloper.com/design/using-gestures-in-mobile-game-design) |
| Timed hints | Fire a hint only after most testers have finished the step (example: most act within 10 s, hint at 11 s). Show it once, and only to stragglers. | [Roblox docs](https://create.roblox.com/docs/production/game-design/onboarding-techniques) |
| One thing at a time | Short one-step instructions. Build each objective on the last, but also show a full action sequence, not just isolated actions. | [Apple](https://developer.apple.com/app-store/onboarding-for-games/) |
| | Nintendo's four-step stage model: introduce a mechanic, develop it, twist it, then drop it. | [MCV/GMTK](https://www.mcvuk.com/development/video-nintendos-level-design-secrets-in-four-steps) |
| | Introduce, practise safely, combine, then test under pressure (Inside). | [Game Developer](https://www.gamedeveloper.com/design/inside-teaching-through-level-design) |
| Show, don't tell | Testers still didn't understand weapons after three sentences. A short animation was "a thousand times" better. Animated tooltips were Into the Breach's most valued UI decision. | [Game Developer, Into the Breach](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-) |
| | Most players won't read the text. Zachtronics replaced its text tutorial with experimentation zones. | [PC Gamer](https://www.pcgamer.com/how-developers-build-the-tutorials-you-skip) |
| | GMTK: fewer words, consistent terms, an interface revealed gradually (Mini Metro), learn by doing. | [GMTK transcript](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt) |
| Hodent: attention and memory | Attention is a spotlight, so don't teach during intense moments. Without reinforcement much is forgotten within a day, so keep key information visible instead of memorized. Test icons with real players. | [Hodent, Game Developer](https://gamedeveloper.com/business/understanding-the-success-of-fortnite-a-ux-psychology-perspective) |
| | Her five-step plan: list what players must learn, rank it, schedule it, teach why, watch and adjust. | [Acagamic](https://acagamic.com/blog/2023/game-onboarding-plan/) |
| Deferring systems | Fortnite players ignored the "weak point" mechanic. Moving it out of the early game and making it an unlockable skill reward got most players using it. | [Hodent](https://gamedeveloper.com/business/understanding-the-success-of-fortnite-a-ux-psychology-perspective) |
| | Introduce extras (events, leaderboards, purchases) after normal play, explained in context. | [Apple](https://developer.apple.com/app-store/onboarding-for-games/) |
| | Contextual tutorials fire on natural triggers (Squishmallows: combining is taught when you first hold two identical ones). | [Roblox docs](https://create.roblox.com/docs/production/game-design/onboarding-techniques) |
| Fail-safe / rigged first tries | Peggle's first half-dozen levels get extra luck so learners aren't frustrated. Caution: players who sense the luck is managed lose the joy of getting lucky. | [Game Developer, Peggle](https://gamedeveloper.com/design/how-and-why-game-devs-manipulate-luck-in-games-like-i-peggle-i-) |
| | Marvel Snap's scripted wins and planned loss (see section 1). Safe practice spaces: Breath of the Wild shrines. | [UX Collective](https://uxdesign.cc/games-ux-building-the-right-onboarding-experience-a6e99cf4aaea) |
| | Early reward: give currency for a meaningful first upgrade so players feel successful and learn the shop. | [GameAnalytics](https://gameanalytics.com/blog/tips-for-a-great-first-time-user-experience-ftue-in-f2p-games) |
| Recap / glossary / replay | Tooltips, a glossary, and replayable tutorial sections. | [GMTK](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt) |
| | "How to Play" button (Super Fowlst). | [Apple](https://developer.apple.com/app-store/onboarding-for-games/) |
| | Recaps for returning players. | [UX Collective](https://uxdesign.cc/games-ux-building-the-right-onboarding-experience-a6e99cf4aaea) |
| | If a system is confusing, a tooltip won't fix it. Fix the system. | [UX Collective](https://uxdesign.cc/games-ux-building-the-right-onboarding-experience-a6e99cf4aaea) |
| Measuring drop-off | Funnel every step and find the steepest drops. Track skippers separately from quitters. 70–80% completion is called healthy. One hidden loading step caused most churn, and fixing it raised day-1 retention 10%. | [Game Developer, tutorial optimization](https://gamedeveloper.com/business/how-to-optimize-the-tutorial-for-your-game) |
| | Common causes of drop-off: difficulty spikes, pacing, unclear steps, too much at once, weak feedback. | [devtodev](https://devtodev.com/resources/articles/game-onboarding-uncover-bottlenecks-with-devtodev) |
| | Players should see the game's value within 2–3 minutes. | [GameAnalytics](https://gameanalytics.com/blog/tips-for-a-great-first-time-user-experience-ftue-in-f2p-games) |
| | Compare day-1 to day-7 retention. | [Apple](https://developer.apple.com/app-store/onboarding-for-games/) |

---

## 3. Deliverables

### (1) Twelve patterns for a portrait browser game with tap/drag input and no scrolling

1. **Lock everything but the lesson.** On throw 1 only the end handle is live. The start and bend handles sit at good defaults, greyed out, and unlock one per ball. *Sources:* Marvel Snap's single location and ability-less first card ([DoF](https://www.deconstructoroffun.com/blog/2023/5/23/marvel-snap-the-definitive-deconstruction)); Angry Birds' limited options ([Rogers](https://www.oreilly.com/library/view/swipe-this-the/9781119940531/26_9781119940531-pp12.ef.html)); gradual interface reveal ([GMTK](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt)).
2. **Ghost hand on the real handle.** A looping translucent finger drags the actual handle along the intended path. It stops the moment the player touches it, and performing the drag is the only way to clear it. If the player stalls, it can come back once, after most players would have acted. *Sources:* [Material](https://m1.material.io/growth-communications/gesture-education.html), [Roblox timed hints](https://create.roblox.com/docs/production/game-design/onboarding-techniques), [Flipboard via Smashing](https://www.smashingmagazine.com/2014/04/rethinking-mobile-tutorials-which-patterns-really-work/).
3. **Captions of eight words or fewer, next to the thing.** One short line in a hand-drawn style that clearly isn't a button, placed beside its target. Never a paragraph. *Sources:* [PvZ](https://uxdesign.cc/lessons-in-onboarding-from-plants-vs-zombies-d936d58c10c), [NN/g overlays](https://www.nngroup.com/articles/mobile-instructional-overlay/), [selective attention](https://www.gamedeveloper.com/design/why-do-players-turn-a-blind-eye-tutorial-design-and-selective-attention-).
4. **Show consequences with animation, not text.** After ball 1, play the advance in slow motion: standing pins advance toward the line, a value tag ticks up, fallen pins drop in at the back. Explain powers with a short demo animation in the tooltip. *Sources:* [Into the Breach](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-), What the Golf's slow motion ([Game Developer](https://www.gamedeveloper.com/design/-i-what-the-golf-i-is-going-on-in-this-q-a)).
5. **First throws can't go badly.** Proposal: during the tutorial balls, widen the green zone, slow the needle, and pick a rack where any on-lane throw drops pins. Keep the help small and end it before real scoring. *Sources:* [Peggle](https://gamedeveloper.com/design/how-and-why-game-devs-manipulate-luck-in-games-like-i-peggle-i-), [Snap scripted wins](https://www.deconstructoroffun.com/blog/2023/5/23/marvel-snap-the-definitive-deconstruction), [Naavik on early losses](https://naavik.co/digest/guide-to-matchmaking/).
6. **Name the timing result on the needle.** Flash a quality word or colour on release so "good" is visible without explanation. Make the meter itself show the sweet spot. *Sources:* Golf Clash ([Game Developer](https://www.gamedeveloper.com/design/ux-review-golfclash-s-swing-to-success-)), Golf Rival's sparkle ([TouchTapPlay](https://www.touchtapplay.com/golf-rivals-wind-and-shot-guide-tips-cheats-strategy/)).
7. **Teach each system on its first trigger.** The red line gets its lesson the first time a pin enters the last row. Each pin power is introduced the first time that pin appears. Bosses get a one-screen preview before the first boss. The claw machine gets one ghost-hand tap the first time it is offered. *Sources:* [Roblox contextual](https://create.roblox.com/docs/production/game-design/onboarding-techniques), [NN/g pull revelations](https://www.nngroup.com/articles/onboarding-tutorials/), [Apple](https://developer.apple.com/app-store/onboarding-for-games/).
8. **Unlock in an order that teaches synergy.** Offer single-power pins before pins with two or three powers. Offer a shop item that boosts a power only after the player has seen that power. *Sources:* [Second Dinner GDC](https://mobilegamer.biz/second-dinner-reveals-the-secrets-of-marvel-snaps-onboarding-and-card-design/), Fortnite's weak point ([Hodent](https://gamedeveloper.com/business/understanding-the-success-of-fortnite-a-ux-psychology-perspective)).
9. **One complication per game.** Proposal: game 1 has plain pins, game 2 adds pin types, game 3 adds powers, and a boss comes after that. This mirrors Golf Rival adding wind at stage 2 and terrain at stage 3 ([TouchTapPlay](https://www.touchtapplay.com/golf-rivals-wind-and-shot-guide-tips-cheats-strategy/)), Clash Royale's five tutorials ([Apple](https://developer.apple.com/app-store/onboarding-for-games/)), and the four-step introduce/develop/twist/drop model ([MCV/GMTK](https://www.mcvuk.com/development/video-nintendos-level-design-secrets-in-four-steps)).
10. **End the shop tour with a purchase you're given.** Grant enough coin for one meaningful item and have the tour end on buying it. *Sources:* [GameAnalytics](https://gameanalytics.com/blog/tips-for-a-great-first-time-user-experience-ftue-in-f2p-games), [Apple, Two Dots booster at level 10](https://developer.apple.com/app-store/onboarding-for-games/).
11. **Skip, replay, and a reference screen.** First launch asks "Show me" or "I know bowling." A persistent "?" opens a single non-scrolling screen of labelled icons (a glossary of pin types, powers and the red line) plus "Replay walkthrough." *Sources:* [Apple](https://developer.apple.com/app-store/onboarding-for-games/), [GMTK](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt), [NN/g recallable help](https://www.nngroup.com/articles/onboarding-tutorials/).
12. **Instrument every step.** Log events like `tut_step_n_shown` and `tut_step_n_done`, plus `skip`, with timestamps. Look for the steepest drop and the slowest step, and keep skippers separate from quitters. *Sources:* [Game Developer](https://gamedeveloper.com/business/how-to-optimize-the-tutorial-for-your-game), [devtodev](https://devtodev.com/resources/articles/game-onboarding-uncover-bottlenecks-with-devtodev). In a browser game without analytics, localStorage plus a playtest export is enough.

### (2) Teaching the drag-and-timing throw in under 30 seconds

Proposal. The time per step is an estimate to check in playtests. The pieces come from the sources above.

1. **0–6 s, aim.** Only the end handle is live, with the ghost hand dragging it toward the head pin. Caption: "Drag to aim." When the player's finger lifts on the lane, the hand disappears.
2. **6–12 s, throw.** The READY/THROW button pulses, with the ghost hand tapping it once. The needle runs slowly and the green zone is wide (pattern 5). On release the needle names the result (pattern 6). The rack is set so the ball drops pins. Show a strike or a big hit at full celebration.
3. **12–18 s, the board moves.** No input; about 4 seconds of slow-motion animation. Standing pins advance toward the bowler with a value tag ticking up, and fallen pins pop in at the back. Caption: "Pins advance. Value grows." Play no text about the red line yet.
4. **18–26 s, ball 2: bend.** The bend handle unlocks with a glow, and the ghost hand curves it once. The green zone narrows to normal. The player throws.
5. **Ball 3: start point.** It unlocks the same way. No timer pressure on any of the first three balls.
6. **Red line, later.** It is taught when a pin first enters the last row. Flash the line, then show a short preview of what crossing costs, in about four words.

What makes it fast: one new control per ball, the gesture performed on the real handle (no separate practice screen), the outcome shown as motion, and success built in so the first memory is a hit. Snap's withheld ability and later energy ([DoF](https://www.deconstructoroffun.com/blog/2023/5/23/marvel-snap-the-definitive-deconstruction)) and Bowling Crew's three-part throw, which is taught mainly through a text guide ([guide](https://bowlingcrew.com/blogs/entry/24-getting-started-guide)), show the two ends of the range.

### (3) Spotlight walkthrough of a dense shop on a 360x600 phone

Proposal, built on [NN/g overlays](https://www.nngroup.com/articles/mobile-instructional-overlay/), [NN/g push vs pull](https://www.nngroup.com/articles/onboarding-tutorials/), [Roblox highlight](https://create.roblox.com/docs/production/game-design/onboarding-techniques), [Material](https://m1.material.io/growth-communications/gesture-education.html), [PvZ](https://uxdesign.cc/lessons-in-onboarding-from-plants-vs-zombies-d936d58c10c) and [selective attention](https://www.gamedeveloper.com/design/why-do-players-turn-a-blind-eye-tutorial-design-and-selective-attention-).

- **Three or four stops, no more.** Suggested stops:
  1. your coins;
  2. one item card (what it does, shown with a mini animation);
  3. the buy action;
  4. "Next game" / leave.
- **Everything else is taught later.** Rerolls, selling and rarity get their own one-tip lesson the first time they become usable.
- **Overlay:** dim the whole screen to about 70% black, with a rounded cut-out around one element. The cut-out element stays live, and tapping it (doing the real thing) advances the tour. Tapping on the dimmed area does nothing, except a small "Skip tour" in a corner.
- **Caption placement:** put the caption in the half of the screen away from the cut-out (bottom band if the spotlight is in the top half, and the reverse), with a hand-drawn arrow pointing to the cut-out. At 360 px wide, keep it to one line of eight words or fewer at a readable size. It must never cover the spotlit element. Nothing scrolls.
- **Distinct style:** use a handwritten font or chalk outline for annotations so they don't look like shop buttons.
- **Progress dots** (e.g. ●●○○) so the tour feels short. This is my suggestion, not from a source.
- **The last stop is a real purchase** with granted coin (pattern 10). The tour ends because the player did something, not because they tapped "Next."
- **Recallable:** a "?" on the shop replays the tour. Item tooltips persist on long-press, so nothing has to be memorized ([Hodent](https://gamedeveloper.com/business/understanding-the-success-of-fortnite-a-ux-psychology-perspective)).
- **Compact layout:** if the shop needs more than four stops to make sense, simplify the shop for the first visit (fewer slots, hidden reroll) rather than lengthen the tour. A tooltip won't fix a confusing screen ([UX Collective](https://uxdesign.cc/games-ux-building-the-right-onboarding-experience-a6e99cf4aaea)). Mini Metro and Total War: Troy reveal their UI gradually ([GMTK](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt)).

### (4) Anti-patterns

- **A deck of explainer cards before play.** No gain in task success, lower ease ratings ([NN/g](https://www.nngroup.com/articles/mobile-tutorials/)).
- **Long chains of coach marks, or all tips at once.** These overload memory and make the game seem harder ([NN/g](https://www.nngroup.com/articles/mobile-instructional-overlay/)).
- **Paragraphs explaining mechanics.** Testers still didn't get it after three sentences ([Into the Breach](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-)). Most players won't read ([PC Gamer](https://www.pcgamer.com/how-developers-build-the-tutorials-you-skip)).
- **Teaching during the intense moment,** for example explaining the red line while the needle is running ([Hodent](https://gamedeveloper.com/business/understanding-the-success-of-fortnite-a-ux-psychology-perspective)).
- **Annotations that look like tappable UI** ([NN/g](https://www.nngroup.com/articles/mobile-instructional-overlay/)).
- **"Tap anywhere to continue" on a gesture lesson.** The taught gesture should be the dismissal ([Material](https://m1.material.io/growth-communications/gesture-education.html)).
- **Showing one control but never the variant that matters,** such as bend ([Pocket Bowling review](https://www.levelwinner.com/?p=14316)).
- **Front-loading the shop or purchases before normal play** ([Apple](https://developer.apple.com/app-store/onboarding-for-games/)).
- **Unskippable, unreplayable, one-shot tutorials,** and help that can't be found again later ([Apple](https://developer.apple.com/app-store/onboarding-for-games/), [NN/g](https://www.nngroup.com/articles/onboarding-tutorials/)).
- **Rigging that the player can feel,** or that runs into real scoring. It undermines the joy of getting lucky ([Peggle](https://gamedeveloper.com/design/how-and-why-game-devs-manipulate-luck-in-games-like-i-peggle-i-)).
- **Inconsistent names for the same thing** (e.g. "advance" vs "creep" vs "push") ([GMTK](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt)).
- **Using tutorials to paper over a confusing screen** ([UX Collective](https://uxdesign.cc/games-ux-building-the-right-onboarding-experience-a6e99cf4aaea)).
- **Shipping with no step funnel,** so you can't see where players quit, or slow hidden loading inside the tutorial ([Game Developer](https://gamedeveloper.com/business/how-to-optimize-the-tutorial-for-your-game)).

---

## Gaps (left blank on purpose)

- **Mobile bowling games:** no usable onboarding sources for Bowling King, My Bowling 3D, Galaxy Bowling or Bowling Clash. A hands-on play-through or a screen recording would fill this.
- **Golf:** no sources on Golf Clash's actual first-shot sequence, on Desert Golfing's no-tutorial approach, or on What the Golf's teaching beyond slow motion.
- **Angry Birds:** no citable source on its first-level tutorial image or trajectory trail.
- **Roguelikes:** no sources on Slay the Spire mobile, Balatro mobile or Archero tutorial specifics.
- **Hodent:** her three onboarding principles (often cited as learning by doing, meaningful context, distributing learning) could not be confirmed from a fetched source. Only her attention, memory and Fortnite weak-point points are cited above.
- **Forced vs optional:** no A/B data on forced versus skippable tutorials. The Apptimize article failed to load.
