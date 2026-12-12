# Style lookbook: Temperance Lanes, if it weren't pixel art (11 December 2026)

Josh, 21:55: "Can you have another team take another run at different visual styles for the game? If it wasn't pixel, what could a lookbook be? Try out some fun stuff."

The game today is dense pixel art (a 180x300 canvas at 2x), fonts Fugaz One (headings) and Jost (numbers, rules). It is a ten-pin bowling roguelike on a board that never resets: standing pins advance a row toward the bowler each frame and double in worth (1, 2, 4, 8, 16, 32); fallen pins come back at the back worth 1; a pin past the red line costs its worth. Pins carry types (each type its own body colour, e.g. Lantern yellow-striped, Glass clear blue, Runner orange, Anchor dark) and can be levelled or paired. A shop between games sells pins and one piece of gear (in a glass cabinet). Each three-game level has its own alley look (a bowling alley at dusk with a big window, a neon after-hours alley, an alley inside a computer, an alley arriving in space).

## What each style mockup is
One self-contained HTML file, `labs/style-lookbook/styles/<id>.html`, showing **the lane screen mid-game, in that style**, as a phone screen 390 wide x 700 tall (no scrolling; also check it at 360x600, where it may scale down). A still, or lightly animated if the style begs for it (a pulse, a shimmer; no effect clutter). Drawn in code: SVG, canvas, CSS. No external images. Google Fonts links are allowed (choose faces that suit the style); everything else inline.

It must show, so the styles can be compared like for like:
- Top bar: a small rack button, ten frame boxes (frames 1-4 used, 5 current), four boss icons (simple emblems you invent), cash ($11).
- Score bar: "52 / 75" with the bar about two-thirds full.
- The lane, in whatever camera the style wants (perspective down the lane like today, top-down, isometric, side-on), with the ten pins in their triangle, several grown: worth labels on or by the pins reading e.g. 1, 2, 4, 8, 16 (one 32 near the front). At least three pin types visible as different (a yellow Lantern, a clear blue Glass, an orange Runner; the rest plain white with a red neck band). A red line across the lane near the front pins. One pin just knocked down with "+16" popping.
- The ball at the bottom with an aim line and ring, and a big READY button under the lane.
- The ball's total card floating over the lane: "+52".
- Optional, if it helps sell the style: the shop counter as a second view (tap anywhere to flip): pins standing on a counter with price tags, the gear in a glass cabinet, your rack of ten below.

Rules Josh has set that apply: no cute or chibi art; no effect clutter; text minimal; the pins must read clearly (a pin's look is how a player reads its type and level before a throw); numbers readable on a phone.

Also write, at the top of the file in a `<script type="application/json" id="meta">` block: `{"id":..., "name":..., "pitch": one sentence (what it feels like), "refs": [2-4 real games, films, artists or design movements it draws on, as names only], "risk": one sentence (what could go wrong making the whole game this way)}`. Names must be descriptive (never "Style 3").

Check each mockup by screenshotting it in headless Chrome at 390x700 and 360x600 (`/usr/bin/google-chrome`, puppeteer at /opt/npm-tools/node_modules/puppeteer) and looking at the result; fix what looks wrong. Fonts from Google may not load in this sandbox: that's fine, but make sure the fallback still reads. Go for distinctive and fun, well executed: each one should look like a real game someone would want to play, not a placeholder.

## Josh's picks (11 December, 22:49)
- Yes: none.
- Maybe: Vector arcade cabinet; Temperance-era Art Deco; Bold Cel-Shaded Comic.
- No: Riso poster print; Cut paper diorama; Plasticine Stop-Motion; Faceted Low-Poly Diorama; Ink and Watercolour Sketchbook; Liquid Chrome Sunset; Kitchen Table Board Game; Engineering Blueprint; Swiss Modernist Poster.
