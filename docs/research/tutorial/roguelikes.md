# How roguelikes teach a first-time player: research for the Temperance Lanes walkthrough (29 November 2026)

Why this exists: Josh, 29 November: the tutorial "sucks"; he wants a full walkthrough that explains the game and the shop, with minimal text, show don't tell, no scrolling, and names that say what a thing is. This file covers how comparable games teach, what players and critics say about each approach, and what fits a portrait phone bowling roguelike. It is web research only. Nothing in the game was changed.

Read alongside: `docs/research/tutorial/audit.md` (what the game teaches today) and `docs/design/tutorial/research.md` (the 22 November first-time-tips research). This file adds sources and games that one didn't cover (Inscryption, Ballionaire, Monster Train, Ultrapool, Ball x Pit, Vampire Survivors, the CHI 2012 tutorial study, Apple's onboarding guidance) and more on reception.

**Gaps, left blank instead of guessed.** I could not find a source for: the exact first-combat tips in Slay the Spire 1; whether Slay the Spire 2 has a guided first run; how Monster Train's tutorial is structured (forced or skippable); the step list of Luck be a Landlord's tutorial (the Steam page fetch was blocked: https://store.steampowered.com/app/1404850/Luck_be_a_Landlord/); and any tutorial in Vampire Survivors or Ball x Pit. Where a section says "not found", that is why.

---

## 1. Game by game

### Balatro (PC, console, mobile)
**Format: a tutorial inside run 1, fixed seed, one time only.**
- The first run uses the seed TUTORIAL and the Red Deck, the only deck open at the start. Jimbo (the plain joker card) walks you through it. Source: [Balatro Wiki, Tutorial](https://balatrowiki.org/w/Tutorial).
- Order of concepts, roughly 11 beats ([Balatro Wiki, Jimbo](https://balatrowiki.org/w/Jimbo)):
  1. The goal: earn Chips to beat the Blind.
  2. The Small Blind: a target of 300, and you choose to start it.
  3. Scoring: a hand's base Chips times Mult, with cards adding Chips. The Run Info panel lists the hands.
  4. Play up to 5 cards, or discard. Hands and discards are limited.
  5. The shop: you are made to buy one specific Joker (+4 Mult) and one specific Tarot card.
  6. Limits: 5 Jokers and 2 consumables.
  7. Vouchers and Booster Packs.
  8. The Big Blind: play it for cash or skip it for a Tag.
  9. The Boss Blind: plan around its rule. Beating it raises the Ante.
  10. Ante 8 wins the run.
  11. Tips: Jokers trigger left to right, and how to use a Tarot.
- The tutorial run is a real run, so you can lose it in the first Blind ([Tutorial](https://balatrowiki.org/w/Tutorial)).
- **The first run's pool is restricted.** A new profile has 45 Jokers, most Decks and 16 Vouchers locked. They open on conditions such as reaching Ante 4 or winning a run ([Unlocks](https://balatrowiki.org/w/Unlocks)). From version 1.01, every run's first shop includes a Buffoon Pack, so you always get a shot at a Joker ([TV Tropes](https://www.tvtropes.org/pmwiki/pmwiki.php/VideoGame/Balatro)).
- **The designer calls his approach an "extended low-calorie tutorial".** Particular cards are placed to teach. Four Fingers in the demo was, judging by streamers, the moment players first understood the hook. Amber Acorn teaches that card order matters, though he admits it shows up too early ([Game Developer](https://gamedeveloper.com/design/balatro-creator-unveils-a-few-slick-signposting-strategies)). He says the poker theme was added mainly "as an onboarding tool" ([Rogueliker interview](https://rogueliker.com/balatro-interview/)). One writer who had bounced off other deckbuilders says poker gave them something familiar to hold on to: "it's still poker, you're just making it weird" ([Yahoo/GamesRadar](https://www.yahoo.com/tech/took-game-poker-help-realise-174653678.html)).
- **Scoring is taught by animation.** Cards and then Jokers fire one by one, left to right, with a running total, rising sound and screen shake that grows with the score. Chips are always blue and Mult always red, so the colour does the labelling. These are secondary analyses, not developer statements: [blakecrosley.com](https://blakecrosley.com/guides/design/balatro) and [GMTK](https://gmtk.substack.com/p/balatros-cursed-design-problem). Balatro deliberately shows no score preview before you play, to keep the suspense ([GMTK](https://gmtk.substack.com/p/balatros-cursed-design-problem)).
- **The boss ahead.** Each Ante's Boss Blind is visible on the blind-select screen, so a surprise becomes something you plan for ([analysis](https://saschb2b.github.io/game-mechanics/games/balatro/lessons)).
- **Mobile.** It plays in landscape. You move items by dragging them to zones: drag up to buy, to the right to buy and use, to the top right to sell ([Shacknews](https://shacknews.com/article/141549/balatro-mobile-impressions)). Engadget calls the touch layout better than desktop, but says the pack Skip button sits where it gets hit by accident, losing picks ([Engadget](https://www.engadget.com/gaming/balatro-is-an-almost-perfect-mobile-port-163050971.html)).

**Reception.**
- The biggest complaint is that **the tutorial can't be replayed.** Players looked for a menu option, a reset or a new profile. The TUTORIAL seed alone doesn't bring Jimbo back. Some deleted their save data and lost their progress to get it back. One player couldn't re-show it to Twitch viewers. ([Steam thread 1](https://steamcommunity.com/app/2379780/discussions/0/4346606879508753453), [Steam thread 2](https://steamcommunity.com/app/2379780/discussions/0/4408543518583045930))
- Some say it "doesn't go over that much at all" and point people to YouTube ([thread 1](https://steamcommunity.com/app/2379780/discussions/0/4346606879508753453)).
- Some rules are never explained, such as the left-to-right Joker order and the order in which scoring happens ([TV Tropes](https://www.tvtropes.org/pmwiki/pmwiki.php/VideoGame/Balatro)).
- Pocket Gamer wanted tutorials for advanced play, meaning what to prioritise among Jokers, Tarots and Planets ([Pocket Gamer](https://www.pocketgamer.com/balatro/review/)).

### Slay the Spire (1) and Slay the Spire 2
**Format: no separate tutorial mode found. You learn by playing and dying, helped by visible information.**
- **Enemy intents** float above enemies as symbols you can hover for their meaning ([wiki.gg Mechanics](https://slaythespire.wiki.gg/wiki/Mechanics), [Pixel Twelve](https://pixeltwelve.com/guides/slay-the-spire-beginner-guide-combat-screen-cards)). A LessWrong review calls intents the game's central innovation. It adds that each act's final boss is shown at the start of the act, so you can plan ([LessWrong](https://www.lesswrong.com/posts/MEimkSwwuRgiPaZaY/review-slay-the-spire)).
- **A softer start after a bad run.** If you didn't reach the first boss last run, Neow offers only two safe gifts. One is Neow's Lament: enemies in the first three fights have 1 HP ([Neow wiki](https://slay-the-spire.fandom.com/wiki/Neow), [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/SlayTheSpire)).
- **Content opens over runs.** New cards unlock as you play, and characters unlock in turn ([TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/SlayTheSpire)). In StS2, Epochs earned through achievements replace the old XP unlocks ([GamesRadar review](https://www.gamesradar.com/slay-the-spire-2-review/)).
- **Pacing risk.** A Vice writer found the first half of a run so forgiving and fast that he stopped reading cards. Small mistakes then caught up with him at the bosses ([Vice](https://www.vice.com/en/article/slay-the-spire-taught-me-friction-can-make-a-game-easier-in-the-long-run)).
- **StS2 reception.**
  - PC Gamer warns of a steep curve and "obtuse elements" that assume you played the first game. It points newcomers to Balatro or Monster Train instead ([PC Gamer](https://www.pcgamer.com/games/roguelike/slay-the-spire-2-early-access-features)).
  - Thinky Games, from a casual player, praises guidance "in the game itself rather than scattered across a hundred Reddit threads", clearer card purposes and better legibility ([Thinky Games](https://thinkygames.com/features/slay-the-spire-2-early-access-review-a-sequel-that-polishes-an-already-pretty-perfect-roguelike-deckbuilder/)).
- **Not found:** the exact first-combat tips in StS1, and whether StS2 has a guided first run.

### Luck be a Landlord (PC, mobile)
- **The goal is always on screen.** Rent goes up over the run, and you can lose early if you can't pay within the first spins ([Pocket Gamer](https://www.pocketgamer.com/luck-be-a-landlord/review), [Family Gaming Database](https://www.familygamingdatabase.com/game/Luck+Be+A+Landlord)).
- **The pool starts small.** Early on only common symbols appear, and rarer ones arrive as the run goes on ([Gamezebo](https://www.gamezebo.com/walkthroughs/luck-be-a-landlord-strategy-guide/), [Rogueliker](https://rogueliker.com/luck-be-a-landlord-review/)).
- **Portrait on mobile.** 148Apps praises it as a portrait game that's easy to dip in and out of ([148Apps](https://148apps.com/reviews/luck-be-a-landlord-review)).
- **Tutorial.** Push Square lists "Tutorials" among its assist features ([Push Square](https://www.pushsquare.com/reviews/ps4/luck-be-a-landlord)). I found no description of the steps.
- **Reception.** Reviewers call it easy to pick up. Rogueliker says it took a few runs to win them over and that it was never unfair ([Rogueliker](https://rogueliker.com/luck-be-a-landlord-review/)). LocalThunk names it as the inspiration for Balatro's solo scoring ([Rogueliker interview](https://rogueliker.com/balatro-interview/)).

### Peglin (pachinko roguelike; PC, mobile)
- **No walkthrough.** The opening area (free on mobile) is how you learn. TouchArcade says the first many runs are a learning experience, and that the structure and difficulty don't help newcomers ([TouchArcade](https://toucharcade.com/2023/08/11/peglin-review-iphone-ipad-mobile-steam-deck-pachinko-roguelike-gameplay/)).
- **Difficulty tiers double as teaching.** Players say the early Cruciball levels are where you learn what each orb and relic does ([Steam discussion](https://steamcommunity.com/app/1296610/discussions/0/6382252791847191737)).
- **Reception.** GameGrin calls it "a very knowledge-heavy title" ([GameGrin](https://www.gamegrin.com/reviews/peglin-review/)). On mobile it is landscape only. TouchArcade calls it "the perfect portrait game" but says a portrait layout would need real readability work ([TouchArcade](https://toucharcade.com/2023/08/11/peglin-review-iphone-ipad-mobile-steam-deck-pachinko-roguelike-gameplay/)).

### Ballionaire (pachinko/pinball "autobonker")
- **Training runs.** A set of "Initiate" training stages teaches each major system, such as chaining triggers and keeping balls in play ([Rogueliker](https://rogueliker.com/ballionaire-early-access-review/)).
- **Reference screen.** The "Ballipedia" in the pause menu lists every ball ([PC Gamer](https://www.pcgamer.com/games/roguelike/ballionaire-review)). There's a sandbox ("Laballatory") and an "unlock all" option ([Steam](https://store.steampowered.com/app/2667120), [PC Gamer](https://www.pcgamer.com/games/roguelike/ballionaire-review)).
- **Reception.**
  - PC Gamer says the game "did a pretty lousy job of explaining" its ball categories (Agers, Movers, Droppers, Holders). Descriptions use "trigger" without ever defining it. The Ballipedia gives "only half the information you want", and guessing cost the reviewer runs ([PC Gamer](https://www.pcgamer.com/games/roguelike/ballionaire-review)).
  - Rogueliker praises how bold art makes each trigger easy to locate. It also says there's a lot to read and the wording doesn't always show what a trigger is for ([Rogueliker](https://rogueliker.com/ballionaire-early-access-review/)).
  - Vice "struggled a bit to get the catch" and felt its best runs weren't its own doing ([Vice](https://www.vice.com/en/article/ballionaire-brings-something-different-to-roguelikes-review)).

### Other ball-physics roguelikes: Ultrapool and Ball x Pit
- **Ultrapool** (pool roguelike, Balatro-style, on iOS and Android). Pocket Gamer explains it through example shots, not a rules breakdown. It praises the "incredibly generous" aiming lines and the satisfying pile-up of number pops when modifiers fire together ([Pocket Gamer](https://www.pocketgamer.com/ultrapool/demo-hands-on/)). A Steam review summary says it's easy to get into, but "unintuitive descriptions reduce the depth of combo building" ([Vaporlens](https://vaporlens.app/app/4195110/ultrapool)).
- **Ball x Pit.** PC Gamer's review says nothing about teaching. Its complaints are about depth and balance ([PC Gamer](https://www.pcgamer.com/uk/games/roguelike/ball-x-pit-review/)). Nothing found on its onboarding.

### Dicey Dungeons
- **A gentle tutorial, then characters in order of complexity.** Vice calls the tutorial excellent and slow to introduce concepts. Classes "naturally progress in complexity", and each run you finish unlocks the next. The Warrior is the "basic" one, and each later class adds one twist. Episodes later change the rules ([Vice](https://www.vice.com/en/article/dicey-dungeons-will-help-you-understand-the-best-new-genre-in-games)).
- **Small choices.** Small generated dungeons cut down the number of choices a newcomer faces. itch.io praises it for avoiding "lazy lecture or frustrating tests" ([itch.io](https://itch.io/blog/95000/dicey-dungeons-is-a-brilliant-introduction-to-roguelikes-and-deckbuilders)).
- **A tuning lesson.** The Witch started with six useful spells, and players wouldn't swap them for finds, so the team cut the start to two ([Game Developer](https://gamedeveloper.com/design/witch-craft-how-i-dicey-dungeons-i-balances-chance-and-predictability)).
- **Reception.** Critics call it a good introduction to the genre. The mobile version scored "universal acclaim" on Metacritic ([Wikipedia](https://en.wikipedia.org/wiki/Dicey_Dungeons)).

### Inscryption (Leshy's diegetic teaching)
- **The rules live in objects on the table.** Damage is a set of scales, ending your turn is ringing a bell, and items sit beside the board. A rulebook explains sigils and items. Leshy remarks on what you do, for example if you don't sacrifice the Stoat ([TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/Inscryption)).
- **Cards that talk.** The Stoat, Stinkbug and Stunted Wolf are always in your starting deck and give advice ([TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/Inscryption)).
- **The first match is rigged to lose.** It teaches the lives system. Later deaths are planned so the next run can bring in a new mechanic ([TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/Inscryption), [Ludo guide](https://www.ludo.guide/guide/inscryption/walkthrough/first-encounter-tutorial)).
- **Reception.**
  - Mechanics are "slowly introduced, reinforced, and enhanced". It's also "not exactly going to hold your hand", and the training wheels come off when the structure changes ([TechRaptor](https://techraptor.net/gaming/reviews/inscryption-review)).
  - The loop works as "a sly tutorial" through repetition ([Scaife](https://authory.com/StevenScaife/Inscryption-is-a-Card-Game-Made-to-be-Broken-a459e3d2ebb2e4e5ebcc20a94ba835a2e)).
  - This works because of the horror story. A rigged loss without that story would just feel like a cheat.

### Monster Train (1 and 2)
- **Reception.**
  - On Quarter to Three, a player credits the card text "laid out and explained via tooltips" for making the early fun easy to find. The same thread says the Sweep effect (which hits the back row) isn't visually cued in the combat preview. A new player wasn't sure which boss came when ([QT3](https://forum.quartertothree.com/t/monster-train-or-deckbuilder-the-good-parts-version/147491?page=2)).
  - PC Gamer found the basics take minutes to learn but didn't know what "Mastering" a card meant, and called the game "almost exhausting how much is going on" ([PC Gamer](https://www.pcgamer.com/monster-train-is-a-deckbuilder-that-tries-to-do-it-all-and-actually-pulls-it-off)).
- **Monster Train 2.** You start with two clans and the rest unlock through play. A preview shows expected damage before you commit, and a rewind button undoes misclicks. Rogueliker says card descriptions could be clearer ([Rogueliker](https://rogueliker.com/monster-train-2-review/)).
- **Not found:** how the tutorial itself is structured.

### Into the Breach (the clarity reference)
- **Clarity over novelty.** Justin Ma: "we would sacrifice cool ideas for the sake of clarity every time". Weapons that were hard to explain to playtesters were cut ([Game Developer](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-)).
- **Animated tooltips.** The team counts these as its most important UI decision: a short animation shows what a weapon does. Testers didn't understand weapons from three sentences of text, and Ma calls the animation "a thousand times more effective" ([Game Developer](https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-)).
- **Every threat shown before it acts.** Enemies show their next move, nothing is hidden, and you can undo moves and reset a turn once per battle. Kotaku: "No bit of information is hidden" ([Kotaku](https://kotaku.com/into-the-breach-the-kotaku-review-1823365331)).
- **Mobile.** Every UI window had to be reworked for touch and small screens. The team gave up on showing all information at once and used collapsible panels. The tutorial was kept minimal, and the more complex mechanics went into the Advanced Edition ([TouchArcade interview](https://toucharcade.com/2022/08/08/into-the-breach-mobile-interview-subset-games-ftl-nintendo-switch-netflix-games-ipad-iphone/)).

### Vampire Survivors
- **Almost nothing to teach.** You only move, and weapons fire on their own. Level-ups offer a pick of upgrades, and characters, areas and items unlock over many short runs ([Tampere Playlab](https://blogs.tuni.fi/playlab/game-related-media/vampire-survivors-a-humble-game-that-took-the-video-game-industry-by-storm/), [The Conversation](https://theconversation.com/vampire-survivors-how-developers-used-gambling-psychology-to-create-a-bafta-winning-game-203613)).
- **Not found:** any formal tutorial. It's worth comparing as the far end of "no tutorial", which is only possible because the input is a single control.

### Evidence beyond single games
- **CHI 2012, 45,000+ players, eight tutorial designs, three games** ([project page](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/), [paper](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/chi2012.pdf)):
  - Tutorials only helped the most complex game. There, tips shown just before a concept was needed beat an up-front manual, with 40% more levels completed and 16% longer play.
  - Tutorials that block input and force each action ("stencils") showed no engagement benefit.
  - A help button was rarely used (31% of those who had one), and as the only teaching it sometimes hurt.
  - The authors advise making early levels invite experiment, since players learned more by trying than by reading.
- **Apple's onboarding guidance** ([Apple](https://developer.apple.com/app-store/onboarding-for-games/)):
  - Teach one step at a time and let the player act, not watch.
  - Split teaching into short tutorials delivered when each one applies.
  - Offer a skip, and a How to Play section to replay tutorials.
  - Teach a purchase by walking through one sample purchase after normal play.

---

## 2. Patterns that fit a portrait phone bowling roguelike under Josh's rules

1. **A scripted first game inside run 1, not a separate mode** (Balatro's TUTORIAL seed; Ballionaire's Initiate stages). Make game 1 of the first run use a fixed seed:
   - The ball lands where it lands, but the rack and the first offers are fixed.
   - The first ball is likely to leave pins standing, so advancing shows up on ball 2.
   - The game stays winnable, and it counts as a real run.
2. **Teach each concept at the moment it first happens** (CHI 2012; Apple; Balatro's beat order). No up-front screens. Each thing gets one lane moment when it first occurs:
   - The first advance.
   - The first pin one row from the red line.
   - The first strike.
   - The first time you reach the target.
3. **One forced purchase in the first shop, then hands off** (Balatro makes you buy one specific Joker and one Tarot; Apple's "sample purchase"):
   - Offer a single power, with a touch mark from the power to one pin.
   - Wait for that drag, and nothing else. This is the only blocking step in the walkthrough, because CHI found blocking doesn't help elsewhere.
   - It also addresses Josh's own early accident of leaving a shop with nothing bought (from memory, 20 November).
4. **Score as a sequence of pops, with colour as the label** (Balatro's Chips blue and Mult red, firing one by one):
   - Each pin's value pops as it falls, then the strike × lands as a separate, differently coloured beat.
   - Powers fire in a visible order, each with its own pop.
   - One colour for points, one for multipliers, everywhere: lane, score card, shop text.
5. **Show the threat on the board before it costs you** (Into the Breach; Slay the Spire intents). When a pin will cross the red line on the next advance, draw its cost as a ghost at the line ("−16") before the throw. The red line then never needs a sentence.
6. **Animation instead of description for powers and boss rules** (Into the Breach's animated tooltips):
   - Tapping a power band plays a two-second loop of that power on a mini rack.
   - The boss intro plays its rule once on the lane, with its "hard on" label.
7. **Definitions on tap, where the word or band is** (Monster Train's praised tooltips; Slay the Spire's intent hover):
   - Every coloured band and every named thing is tappable and opens a card, not a text page.
   - Never use a word in a description that isn't itself tappable (the reverse of Ballionaire's undefined "trigger").
8. **The boss shown ahead, with what it's hard on** (Slay the Spire shows each act's boss at the act's start; Balatro shows the Boss Blind for the Ante). Temperance Lanes already shows the run's four bosses. The walkthrough adds one beat at the end of game 1: point at the level's boss and its "hard on" tag, then leave it.
9. **A softer start after an early loss** (Neow's Lament). If run 1 ends before the first boss, the next run opens with a small one-time help, such as one free power on game 1, shown as a gift on the lane rather than explained.
10. **A pool that opens over runs, with each new section taught the first time it appears** (Balatro's locked Jokers; Slay the Spire's unlocks; Dicey Dungeons' classes in order of complexity; Monster Train 2's two starting clans):
    - The starter shop already does this.
    - The rule to add: when balls, gear or Reroll first open on a later run, that shop gets one walkthrough beat for the new section, and only that one.
11. **A guaranteed good first reward** (Balatro's first shop always has a Buffoon Pack since 1.01). The first prize counter always lands a prize, so the claw is learned as a win and the prize is seen dropping into the box.
12. **Replay of the whole walkthrough and of single beats** (the top complaint about Balatro; Apple's How to Play):
    - Keep the Tutorial button on the cover.
    - Add a one-screen, picture-only How to Play reached from the rack sheet. It must not scroll: one tile per concept, each tile replays its lane moment.

---

## 3. Anti-patterns to avoid

- **A one-time tutorial with no way back** (Balatro): players deleted their saves to see it again.
- **Undefined jargon in item text** (Ballionaire's "trigger" and ball categories; Monster Train's "Mastering"; Ultrapool's "unintuitive descriptions").
- **An encyclopedia screen as the main teacher** (Ballionaire's "half the information" Ballipedia). In CHI 2012 a help button was rarely opened and could hurt.
- **Blocking every step.** Stencil tutorials showed no benefit (CHI 2012). Block once, at the first purchase, and nowhere else.
- **Front-loading systems** (Monster Train's "exhausting how much is going on"). The first run shouldn't explain balls, gear, Reroll, Move/Sell and conditions before the player has met them.
- **Threats with no on-board cue** (Monster Train's Sweep). Every rule that costs points, from the red line to boss rules, needs a picture on the lane before it bites.
- **Hidden order of effects** (Balatro's unexplained left-to-right firing). If powers fire in an order, the pops must show that order.
- **Speed that teaches players to stop reading** (Vice on Slay the Spire). Slow the advance once at each first occurrence, then never again.
- **Skip buttons where thumbs land** (Balatro mobile's pack Skip). Keep "Skip"/"Leave shop" away from the bottom-centre throw area and the iPhone home bar. Josh already flagged the THROW button being too low (from memory).
- **A rigged loss to teach** (Inscryption). It works there because of the horror story. In a short arcade run it would read as the game cheating.
- **Stopping at the basics** (Balatro "doesn't go over much"; Pocket Gamer's wish for advanced tutorials). A light bridge to strategy helps: after the first boss, one beat that names the plan the player seems to be on and what the next boss is hard on.

---

## 4. Proposed order for teaching Temperance Lanes across the first run

Hand-holding runs through level 1 (games 1 to 3) and the first prize counter. After that, only first-sight beats for things not yet met. Each beat is one lane moment, with at most one short line, and ends on the player's next action.

| When | Concept | How it's shown |
|---|---|---|
| Game 1 (Open play), ball 1, before the throw | **Throw** | Ghost hand drags the handles once; READY pulses; the needle's green zone glows. No text beyond the existing AIM/BEND/START labels. Fixed seed. |
| Ball 1, as pins fall | **Scoring and values** | Each pin pops its value as it falls. The score card fills toward the target. |
| Game start toast (already there), held one beat longer on game 1 | **Target and balls** | The target number and the ball pips are lit together; one pip empties after ball 1. |
| Ball 2, before aiming | **Advancing board** | Advance slowed: standing pins move one row and their value tags double; knocked pins drop back in at the back row. |
| First time a pin is one advance from the line (forced in the seeded game by ball 3–4) | **Red line** | The line pulses and the pin's cost sits ghosted at the line ("−8") until the throw. |
| First strike (or the score card's greyed ×2 slot on game 1 if none) | **Strikes multiply** | Separate ×2 beat in the multiplier colour, then the total rolls. |
| Reaching the target | **Target ends the game early** | The win card shows the unused balls turning into cash ("+$" per ball, as in the fixes batch). |
| Shop 1 | **Powers** (first shop section) | One power offered, a touch mark from it to a pin, wait for the drag (the only blocking step). Then the band appears on the pin's neck, and tapping it plays its loop. |
| Shop 1, after the fit | **Boss ahead** | Point once at the level's boss and its "hard on" tag; no text beyond the tag. |
| Game 2 (League game) | **Powers firing** | The fitted power fires with its own pop the first time. Nothing else new. |
| Shop 2 | **Pins** (second shop section) | One pin highlighted; drag onto a rack spot to replace. Money counter pulses as it drops. |
| Game 3 (Match play), start | **Boss** | Boss card plays its rule once on the lane, with "hard on". |
| After the first boss win | **Prize counter** | Guaranteed prize; the camera follows it into the collection box. |
| First shop where Reroll is open | **Reroll** | Reroll pulses once if the player is about to leave having bought nothing. It sits beside the shelf it redraws. |
| First shop where balls / gear are open (later runs, via the starter-shop track) | **Ball shelf, gear** | One beat each, the first time the section appears: show the active ball swapping in on the lane / the gear's effect looping. |
| Any time | **Replay** | Cover's Tutorial button for the whole walkthrough; a one-screen picture How to Play in the rack sheet replays any single beat. |

On this order:
- Shop sections are spread one per shop, not shown all at once in shop 1. That follows Balatro's sequence and the Monster Train warning.
- The audit says balls, gear and Reroll aren't in the starter shop, so on a first run they're taught when they first open.
- Josh earlier said he found it hard to remember what he'd bought and didn't understand the boss powers (from memory, 22 November). Patterns 6 and 7 aim at that.
