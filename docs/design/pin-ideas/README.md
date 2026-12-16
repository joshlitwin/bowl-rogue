# Pin ideas, round 1 (16 December 2026)

Josh, 07:03: "Can you also audit ultrapool and other games for different pin ideas that we haven't touched yet? subagent teams are OK for this."

Four research teams, each given the game's rules, the 47 pins of the day and the ideas Josh has turned down:
- **Ultrapool** and other pool roguelikes (Ballardo, Biryado, Pool Shark, Crazy Pocket, Midnight Billiards). Ultrapool is by Icedrop Games, published by offbrand games
  (Steam, 24 August 2026); its only detailed catalogue is the unofficial fan wiki ultrapoolguide.wiki, so effect wording is approximate.
- **Balatro** (all ~150 jokers, tags, vouchers, stakes, card modifiers) and card roguelikes: Slay the Spire, Inscryption, Cobalt Core, Shogun Showdown, Dice-a-Million, Dicey Dungeons.
- **Ball and physics games and real bowling**: Peglin, Ballionaire, BALL x PIT, Bowlatro, Ricochet, Peggle, Shotgun King, Into the Breach; candlepin, duckpin, five-pin,
  nine-pin (Kegeln), skittles, red-headpin nights, 3-6-9, Dutch 200.
- **Placement and adjacency games**: Luck be a Landlord, Super Auto Pets, The Bazaar, Backpack Hero and Backpack Battles, Loop Hero, Dorfromantik, Islanders,
  Underlords, Cobalt Core's midrow, Antimatter Dimensions.

82 ideas came back. Merged where teams landed on the same thing:
- Push pin = Nudge pin (placement) = the ball team's Push pin.
- Guard pin = Bouncer (placement) = Guard (ball team) = Guard (Ultrapool team).
- Duckpin = Brood and Nesting (Ultrapool) = Duckpin (ball team).
- Called shot = Called shot (placement) = Call shot (Balatro).
- Fill ball = Fill ball (ball team) = Bonus ball (Ultrapool).
- Caddie (Ultrapool) kept over Pocket (ball team) and Magnet (Balatro): one pin that moves next to your best pin is enough for a first look.
- Arrow is the placement team's (column growth), not the Ultrapool team's (marked column +3).
- Hot streak is the placement team's Snowball (growth that ramps); the Balatro team's Snowball (eats neighbours) folds into Collection plate and Hand-off.
- Prospect is the ball team's (turns into a rare); the Balatro team's version (levels a rack pin) is noted, not offered.

The 28 pins (40 with the additions below) and 11 not-pin ideas on the picks page `labs/pin-ideas/` are the shortlist. Left out, roughly: ideas that repeat a pin or a turned-down idea
(copying = Stand-in; sell-to-upgrade = Heirloom), ideas the teams themselves flagged as weak (Seesaw, Safe, Tape, Sideboard, Rattle, money pins Gold,
Nest egg, Tip jar), ones that clash with standing rules (Team pin and Teammate need several copies, but two of your own pins merge; Lane hog may break the
game; Ghost pin needs new physics with Mixer covering the same play), and near-duplicates (Ladder beside Matched set, Pick-off, Lockbox, Heckler, Oil,
Tally, Spotlight, Corner, 3-6-9, Coach, Detour, Sticky, Recruiter, Farm team, League night, Cracked).

Nothing here has been built or bot-tested; tiers and numbers are guesses. Next, after Josh's picks: model the Yes pins with the bots, then a lab.

## Added the same morning, from Josh's questions
- 07:39, "pins that reward getting sets of different pins … one pin that scores big depending on knocking down other related pins": Collection, Baker, Bingo card, Partner.
- 07:43, "a pin that powers up plain pins it falls with" and "pins that grow based on how many other of a specific pin are on the board": Mentor, Captain, Den mother.
  Copies of one pin merge into a level, so these count kinds, plain pins or special pins, never copies.
- 08:52, "pins that build up their starting score based on things you do like strikes": Turkey (strikes), Ditch (gutter balls), Line judge (crossings), Early bird
  (games won with balls left), Banner (bosses). Today only falls (Veteran, Student), sales (Furnace) and neighbours (Relay) build a pin's starting worth.
  Each stops at 8 (Ditch at 6), the game's return cap.
The page is rebuilt from `tools/pin-ideas/data.py` with `python3 tools/pin-ideas/build.py`.
