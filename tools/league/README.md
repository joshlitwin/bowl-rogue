# Tonight's league: the board

The scores live in a Google Sheet of Josh's. Set it up once, on a computer.

1. Make a new Google Sheet and name it Temperance Lanes league.
2. In it, open Extensions, then Apps Script. Delete what is there and paste in all of `Code.gs`. Save.
3. Choose Deploy, then New deployment. Pick the type Web app. Set Execute as to Me, and Who has access to Anyone. Deploy, and allow it to use the Sheet.
4. Copy the web app address (it ends in `/exec`) into `window.TL_LEAGUE` in `labs/first-run-guide/index.html`, then run `node tools/version-stamp.js`.

To take a score off the board, delete its row. After changing `Code.gs`, use Deploy, Manage deployments, Edit, New version, so the address stays the same.

- One score a night for each device, and the first one stays. Nights turn over at five in the morning, Toronto time.
- The game sends a name (ten letters at most), three scores, the build and a random device id. The id stays in the Sheet; the rest is on the board for anyone playing.
- Scores come from the player's own phone, so someone determined could post a false one. Fine among friends; a public launch would need the server to replay the run.

## One line per run (26 December)

The same script and the same address also take one line for each finished run of the main game, into two more tabs of the Sheet that it makes itself.

- **Switched on** 26 December, 20:17 (version 2). To change the script again, on a computer: open the league's Sheet, then Extensions, then Apps Script. Replace everything there with [`Code.gs`](https://raw.githubusercontent.com/joshlitwin/bowl-rogue/main/tools/league/Code.gs) and save. Then Deploy, Manage deployments, the pencil, Version: New version, Deploy. The address stays the same, so nothing in the game changes. While the Sheet can't be reached, each phone keeps its last 30.
- **runs**: one row a run. How far it got, whether it was won, lost or left partway, the score and target of its last game, the pins and gear offered, bought and kept, and what the prize machine showed and gave. "Quick growth pin x3" under offered means three offers.
- **tallies**: what a phone had already counted before this began, a row a piece, sent once.
- "phone" is a random number made for this and nothing else. It is not the league's id, so a run can't be matched to a name through it. No names are sent.
- Settings has Share my runs, on unless the player turns it off. Off drops anything waiting.
- Not sent: the league, the Tutorial, the last game after the league win, and any copy of the game that isn't on joshlitwin.github.io.
- A run already going when this arrived has no line, because its first shops weren't counted.
- Checks: `node tools/run-line-test.js`.

## Checks

- The board and the run lines: `node tools/league/test.js`. `node tools/league/server.js 8123` runs the board on this machine.
