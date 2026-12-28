# Stickers and wallpapers

Josh, 27 December 2026: "Pls do wallpapers of each lane and then let's try to make the chat stickers work."

- `cap.js` takes each alley from the game: the wall, the lane, the pins and the ball at 180x300.
- `wp.py` makes seven wallpapers (the roadside, the hall and five alleys). `wall-more.py` makes the other eleven. Both draw about 100 more rows above the game's picture, so the clock has room, and save at 7 screen pixels to one game pixel (1290x2796).
- `stk.py` makes the twelve stickers, 512x512 with a clear background.
- `test.js` checks the page.

They were written in a scratch folder, so the paths at the top of each file (`/tmp/agency/...`) need pointing at a real folder before a re-run. The finished stickers are in `labs/phone-gifts/stickers/`, and the wallpapers are in `wallpapers/`, the players' page.
