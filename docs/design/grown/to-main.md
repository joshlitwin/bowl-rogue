# What has to be true for Grown pins to become the main game (11 December)

Josh, 08:42: Grown pins is the version to keep refining ("I'm already paying way more attention and planning my throws more than with the Mult, where I was just hucking balls at the pins"). This is the list of what stands between the lab and the cover's Play button. Tick items off here as they land.

## Josh's play says yes
- [ ] A few full runs from Josh, logs pasted: balls used per game by level (late games about 4–7), which of the seven plans he finds, whether any pin or pair solves the run.
- [ ] His answers to the picks at the end of `spec.md` (Spark into Target, Kingpin back on its spot, Huddle's worth 2, the cuts, return worth stops at 8, Runaway's cap, the boss changes, one counter pin a type you own). Strike decided: pins come back at twice their base (`?strike=double`, now the default).

## Teaching it
- [x] The tutorial rewritten for growth (11 December, `tutorial.md`): eight lane tips and six shop tips, shown once each. Open questions for Josh at the end of `tutorial.md`. The old guided walkthrough still points at the power dish and is switched off here.
- [ ] The score callout after a ball redone (Josh, 08:29: the numbers jumping to the counter feel weird).

## The game around it (the lab inherited these from the Pair lab copy; check each)
- [ ] Progress from run to run: the piece track (`STARTER`/`TRACK`), records, bosses met and beaten. The lab has every piece open and no records; the main game needs the unlock track rebuilt for the 48 pins.
- [ ] Saves: move to the main save key (`advten-save`) with a version bump, so an old Mult run can't load into the new rules (it ends cleanly or is kept as "an old run").
- [ ] Longer runs: levels 5–8 on the flatter curve, bot-checked and played (`?len=6`, `?len=8`).
- [ ] Bosses and conditions: every one reads right without Mult (economy.md §4); the pool bot-checked.
- [ ] Gear: the shop's gear after the cuts, each checked for a growth role or cut.
- [ ] The shop's look: the visual pass Josh asked for (stands, price plates, the stars; counter pins closer to the rack), and rarity readable at a glance.
- [ ] Sound, alley looks, the win card, League champions, the boss walk-on: carried over and checked.
- [x] Bots: `tools/grown-bot.js` playing the seven plans on purpose (lone Kingpin hits, holding pins at the red line, crossing on purpose) so the numbers mean something. Done 11 December: see `bots.md`.
- [ ] Every test the main game has, ported or retired; `npm test`, the save test and the progress test pointed at the new game.

## The switch
- [x] The cover's Play button and Continue card point at the new game; the Mult game stays at its URL as a lab. Done 11 December, 13:47 (Josh): Play, Tutorial and New run open `labs/grown-pins/`; the card reads `advten-grown-save` and `advten-grown-progress`.
- [ ] `docs/STATE.md`, `CLAUDE.md` and the labs page updated.
