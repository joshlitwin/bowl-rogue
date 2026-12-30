# Steam, if we try it

Looked at on 29 December 2026. Josh, 22:59: "It's definitely built as a mobile game first but let's consider this. Pls add to the roadmap." Nothing is decided or built. The phone game stays the main one.

## What was tried
The main game opened unchanged in a throwaway Electron 45 wrapper on Linux, at 1920x1080 and 1280x800 (Steam Deck size). The layout fit and storage worked. Seen only as far as Dot's welcome screen. Not tested: a full run, sound, Windows, a Mac, a real Steam Deck. The wrapper served the repo's files from its own `tl://` address and was not kept.

## Work on the game
- **Desktop app**: Windows build, fullscreen, a Quit button. Take out the new version prompt and the service worker.
- **Saves**: in a real file, so Steam Cloud can sync them (today `localStorage`).
- **League**: left out at first, or rebuilt on Steam leaderboards. The board's league line covers why it can't go public as it is.
- **Run lines**: only sent from joshlitwin.github.io today, so Steam runs would not arrive.
- **Controller**: none today, and the arrow keys only work on the lane. The shop, the prize machine and placing pins need a design. The largest piece.
- **Wide screen**: a phone-shaped column with the next lanes at the sides. Buyers may read it as a phone port.
- **Achievements**: from the milestones and the boss wall.
- **Steam overlay**: a known weak spot in Electron. Test early.

## Steam's side (checked 29 December 2026; check again before acting)
- US$100 a game, returned after $1,000 in sales. [Fee](https://partner.steamgames.com/doc/gettingstarted/appfee)
- 30 days between paying and release, and a public coming soon page for at least two weeks. [Steam Direct](https://partner.steamgames.com/steamdirect)
- The Early Access price can't be higher than the price anywhere else. The page says nothing about a free copy elsewhere, so ask Valve or make the public web version a demo. Early Access can't be undone back to coming soon; Steam Playtest can be taken down. [Early Access](https://partner.steamgames.com/doc/store/earlyaccess)
- AI-made content that players see or hear has to be declared (the PixelLab art, and any game text Claude wrote). Coding help does not.
- February 2027's Next Fest is cancelled. The next is 14 to 21 June 2027, registration closes 25 April, and only unreleased games can join (from news and guide sites, not confirmed on Valve's own page).
- Before charging: a trademark search on the name, and Josh's employment agreement on outside income.

## Suggested order (Claude's, not agreed)
1. A Windows test build for a few friends, after the source switch.
2. Controller support, then judge it on a TV or a Deck.
3. If it holds up: the fee and the store page in spring, before 25 April.
4. A demo at Next Fest in June, Early Access after 21 June.
