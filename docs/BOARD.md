# Board
Updated 31 December 2026, 17:00. Only what is true now. Finished lines are deleted.

## Waiting on Josh
- **Looks for Coach, and the animations for Coach, Main event and Short-handed** (asked 31 Dec). [Pick them](https://joshlitwin.github.io/bowl-rogue/labs/sacrifice-designs/), then paste the results. Suggested: the coach with the red cap and whistle, because it reads as a coach in the shop and on the lane. Until he picks: the game keeps the hand-drawn art and has no animation for the three.
- **The Polar Bears' new rule** (asked 29 Dec, new numbers 30 Dec). [Play the three](https://joshlitwin.github.io/bowl-rogue/labs/polar-bear/), then paste the log. Suggested: choose between Deep freeze (kindest to new players) and Black ice (closest to an ordinary boss); Cold snap is about as hard as Cold lane was. [The rerun](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/polar-bear.md). Until he answers: new runs have neither Cold lane nor a Polar Bears boss.
- **Making the source private** (he said yes on 29 Dec and will do it on 30 Dec, once nobody is playing). [The switch, step by step](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/private-source.md). Nothing is switched yet. The public copy passed its checks on 29 Dec; make it and the backup again first. His first clicks are Unpublish site, the rename to `bowl-rogue-src`, and checking Claude's GitHub app can reach it. He makes the new repo only after the clones point at the new name.

## In progress
- **PixelLab looks for Main event and Short-handed**. The sheet is made and waiting in his Chrome on pixellab.ai (ids in `assets/pixellab/sacrifice/README.md`). Left to do: read the frames once Chrome is reachable, put two or three looks for each in `GEAR` in `tools/sacrifice-art/looks.py`, run it with `--page`.

## Next
- **Gear animations** with the PixelLab credits left (about 130, until 13 January), as a lab: Overtime, Last stand, Rush, Brake and Hothouse first. When the credits are used, remind him to cancel the plan ("When we finish the pixellab credits, we can cancel the plan", 29 Dec).
- **One lookup page for friends** ([stage 4 of the roadmap](https://github.com/joshlitwin/bowl-rogue/blob/main/docs/design/rules-lookup/ROADMAP.md)). He said the red line lookup is good on 29 Dec. He decides when friends get it. "lookup sure" (29 Dec, 21:31). After the source switch.

## For later
- With the next friends release: set `TN_COACHFROM` to the first league night after it, and run `node tools/league/dot.js --check` (do Dot’s nights again from that night if it names any).
- Rake staying in the game, a bigger Runaway, and Bolted rack bolting the best pin (Maybes, 30 Dec).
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
