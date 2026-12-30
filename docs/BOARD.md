# Board
Updated 30 December 2026, 08:50. Only what is true now. Finished lines are deleted.

## Waiting on Josh
- **Dot's three new lines** (drafts, 30 Dec). [Play the Tutorial](https://joshlitwin.github.io/bowl-rogue/labs/first-run-guide/?tutorial=1&new=1): losing and waiting come in Game 2, the view from above in Game 4. Keep, reword or drop each? Next, if he wants more: gear, and a game's own rule (Strike night and the like). Until he answers: the drafts are in the main game, not in friends.
- **The Polar Bears' new rule** (asked 29 Dec, new numbers 30 Dec). [Play the three](https://joshlitwin.github.io/bowl-rogue/labs/polar-bear/), then paste the log. Suggested: choose between Deep freeze (kindest to new players) and Black ice (closest to an ordinary boss); Cold snap is about as hard as Cold lane was. [The rerun](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/polar-bear.md). Until he answers: new runs have neither Cold lane nor a Polar Bears boss.
- **Open frame's look, round 3** (asked 30 Dec). [Four new looks beside today's](https://joshlitwin.github.io/bowl-rogue/labs/last-round-designs-3/), then paste the picks. Suggested: the sunflower, the easiest to read on the lane, and flowers fit a pin that makes others grow. Until he answers: it keeps today's art.
- **Making the source private** (he said yes on 29 Dec and will do it on 30 Dec, once nobody is playing). [The switch, step by step](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/private-source.md). Nothing is switched yet. The public copy passed its checks on 29 Dec; make it and the backup again first. His first clicks are Unpublish site, the rename to `bowl-rogue-src`, and checking Claude's GitHub app can reach it. He makes the new repo only after the clones point at the new name.

## In progress

## Next
- **Gear animations** with the PixelLab credits left (about 160, until 13 January), as a lab: Overtime, Last stand, Rush, Brake and Hothouse first. When the credits are used, remind him to cancel the plan ("When we finish the pixellab credits, we can cancel the plan", 29 Dec).
- **In the next friends release:** Dot's tips coming back after the first run and her corrected lines (30 Dec). set `TN_COLDOUT` to the night after it, so the league drops Cold lane too. Also the new looks for Piggy bank, Fare, Encore, Twin, Kingpin, Spare change and four pieces of gear (add a What's new line), and the Privacy link in Settings comes along by itself (the note is at `privacy/`). Add "The privacy note is linked in Settings." to its What's new.
- **One lookup page for friends** ([stage 4 of the roadmap](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/rules-lookup/ROADMAP.md)). He said the red line lookup is good on 29 Dec. He decides when friends get it. "lookup sure" (29 Dec, 21:31). After the source switch.

## For later
- Logs from two or three newer players, so the beginner bot stops being a guess (he said he'll work on it later, 30 Dec).
- Sharing with strangers for feedback (he said yes to listing it, 29 Dec): watched sessions, then itch.io, then Reddit. [Where, and what to do first](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/wider-sharing.md). After the source switch.
- Steam Early Access (to consider, 29 Dec): the phone game stays first. [What it would take](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/steam.md). If yes, Next Fest registration closes 25 April.
- **Sign in with Google, as a lab** (he said yes, not urgent, 29 Dec, 22:50). After the source switch. Optional, in Settings, so saves follow the player between devices. The lab is only a sign-in button and one saved number, tried in Safari and from his iPhone's home screen icon, where Google sign-in may not work. He makes the Firebase project. `tools/publish/publish.js` stops on Firebase's public web key, and the privacy note needs new words he approves.
- The league before any public link or an itch copy (parked, 29 Dec): the 200 scores a night limit and the scores lost past it, made-up scores and rude names, junk builds, an off switch, and keeping copies of the game off the friends' board.
- Timeout, as gear (Maybe, 28 Dec).
- Rematch a boss (Maybe, 28 Dec): it has to read as fun and not another life.
- A current in Bremner Alley (Maybe, 28 Dec): as an optional hard mode setting.
- One game that never ends, after the last game (Maybe, 28 Dec).
- Boss rules that add up above Legend (Maybe, 26 Dec).
- The Quick growth price and gear, once friends' runs have come in to the league Sheet's runs tab (from v26 on).
- Dot's league nights run out after 7 April 2027. Before then, or when the league's pins change, run `node tools/league/dot.js` again.
