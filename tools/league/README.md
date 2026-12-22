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
- Checks: `node tools/league/test.js`. `node tools/league/server.js 8123` runs the board on this machine.
