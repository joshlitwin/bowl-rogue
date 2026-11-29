# Fonts: the specimen and a recommendation

29 November 2026. Josh: "I might also rethink our use of fonts and the specific fonts we've chosen and also remove the very basic looking arial font that shows up sometimes."

The page to open on the phone: [`labs/fonts/`](../../../labs/fonts/index.html) (https://joshlitwin.github.io/bowl-rogue/labs/fonts/ once merged to `main`).

## What the game uses today

| Variable | Font | Where |
|---|---|---|
| `--display` | Pixelify Sans 500/700 | Titles, piece names, buttons, and some 8 to 10 px uppercase labels (GAME / BALL / RUN, BEST, NEW, tray tags) |
| `--num` | Silkscreen 400 | Every number, and the 9 px uppercase labels on the win card (WON, 5 BALLS LEFT, NEXT, BOSS · GAME 3) |
| `--body` | the system font | Every rule and description, 10.5 to 14 px. On an iPhone this is San Francisco: the "arial" |

The system font was put there so a rule reads at 11.5 px. Any replacement has to pass the same test.

## The specimen page

One pairing per screen, previous/next (or swipe), six pairings. Each shows the same four pieces, built from the game's own markup, CSS and strings, with only the three font variables changed:

1. The shop callout for a pin (Crown pin, its rule at 11.5 px).
2. The shop callout for a power (Rent: the rule, then the smaller dimmer stacking note).
3. The win card: title, cash, the Next tile and the boss tile with their 9 px labels. Tap the boss tile to read its rule, as in the game.
4. Run over: title, cash, the target ladder (11 px numbers), the three records with their 9 px labels.

Controls along the bottom: four swatches for the four level palettes (the third is The Computer, the worst case); a rule-size switch (the game's 11.5 px, or 12, or 13); Pick; Log (Results log with Copy).

If a font did not load, the line under the pairing's name says "not loaded:" and names it, so a fallback is never mistaken for the font.

At 360x600 two rows are left out to keep everything on one screen: the coin row of the win card (with the WON / 5 BALLS LEFT labels) and the big 98 / 115 tally. Both show at 390x700.

## The candidates

| Pairing (display / numbers / body) | Why it is there |
|---|---|
| Pixelify Sans / Silkscreen / system | Today's, for reference |
| Pixelify Sans / Silkscreen / Atkinson Hyperlegible Next | The smallest change: only the rule font moves. A clean face drawn for legibility, with more shape than the system font |
| Pixelify Sans / Chakra Petch / Chakra Petch | A clean, squared-off face for rules and numbers; drops Silkscreen. The squared corners sit closer to the pixel headings than a round sans does |
| Pixelify Sans / Jersey 10 / Jersey 15 | A pixel body. Keeps today's headings, moves numbers, labels and rules to the Jersey pixel faces |
| Jersey 15 / Jersey 15 / Jersey 15 | One family, one file, for all three jobs. A pixel body |
| Jersey 15 / Jersey 15 / Atkinson Hyperlegible Next | Pixel headings and numbers that hold up small, with clean rules |

All six families were checked as being on Google Fonts on 29 November 2026: Jersey 10, Jersey 15 and Silkscreen on their fonts.google.com specimen pages; Pixelify Sans, Chakra Petch and Atkinson Hyperlegible Next through Fontsource, which lists Google Fonts as each one's provider. Jersey 10 and Jersey 15 have one weight (400); the page turns off faux bold everywhere so nothing is smeared.

Tried and cut (each was rendered in the same four pieces):
- **Pixelify Sans for all three.** Fails. At 11.5 px its strokes go uneven, and its 5 reads as S and its 7 as 1 (85 looked like "8S", 115 like "11S").
- **Space Mono numbers with Space Grotesk rules.** Readable, but Space Mono's numbers are thin and wide on the ladder and the pairing had the least to do with the rest of the game.
- **Zilla Slab rules.** Its default old-style figures drop below the line, so "×3" and "+8" look small and uneven.
- From a first pass at 11.5 px only, as rule fonts: Tiny5 and Micro 5 (too small and rough), VT323 (small at this size), DotGothic16 and Bitcount Prop Single (too wide, thin strokes), Handjet (thin), and monospaced faces (a rule takes about a third more lines).

## Recommendation, ranked

1. **Jersey 15 / Jersey 15 / Jersey 15, with rules at 13 px.** It fixes both complaints with one font. The 9 px labels (NEXT, BOSS · GAME 3, GAME / BALL / RUN, "best 31") are plainly easier to read than in Silkscreen or Pixelify Sans, because Jersey's strokes are heavier and its letters narrower, so the same label has more ink and less spread. Rules stay pixel type, so the "arial" is gone and the game reads as one thing. Jersey is narrow enough that 13 px rules take no more lines than the system font at 11.5 px (at 360 wide, Crown pin: two lines either way; Rent: three lines against four). It is also the cheapest to load. The cost: no bold, so the "+2 points" lead in a power's rule is marked by colour alone, and the headings lose Pixelify's wider, quirkier shapes.
2. **Jersey 15 / Jersey 15 / Atkinson Hyperlegible Next.** The safe version of the same idea. Labels and numbers get the Jersey fix; rules are the most readable of the six, and keep real bold. The cost: the game still has two voices, pixel and smooth, which is part of what Josh noticed.
3. **Pixelify Sans / Silkscreen / Atkinson Hyperlegible Next.** Least change, removes the system font, but does nothing for the small labels.
4. **Pixelify Sans / Chakra Petch / Chakra Petch.** Numbers and labels are clear, but at regular weight they look thin next to the heavy pixel headings.
5. **Pixelify Sans / Jersey 10 / Jersey 15.** Works, but the Pixelify labels (GAME / BALL / RUN, BEST) stay weak, and three families cost more than the one-family version for no gain.
6. **Today's.**

This ranking is from screenshots (below), not from a phone. The call that most needs Josh's eyes on an iPhone is whether Jersey 15 rules at 13 px are comfortable in The Computer palette.

## Legibility notes

At about 12 px (rule text), on The Computer palette, dim green on black:
- System, Atkinson Hyperlegible Next and Chakra Petch read without effort at 11.5 px.
- Jersey 15 is readable at 11.5 px but small, since its letters are short and narrow; at 13 px it is comfortable and takes no more lines. The stacking note under a power's rule is 92% size at 75% opacity, and that is the weakest text in every pairing; in Jersey 15 at 11.5 px it is the one place I would call hard.
- Pixelify Sans does not pass at this size (see above).

At the smallest label size (8 to 9 px uppercase):
- Silkscreen at 9 px: wide letters with one-pixel strokes and wide gaps; the faintest of the label faces. This is the type Josh found hard to read.
- Pixelify Sans 700 at 9 px: heavier, but the letter shapes wobble (the G and S in GAME).
- Jersey 10 and Jersey 15 at 9 px: the clearest. Jersey 10 is a little heavier and tighter than Jersey 15; the difference is small.
- Chakra Petch 400 at 9 px: clean but light.
- Font choice only goes so far here. `docs/STATE.md` already records that contrast is fine and the problem is size and stroke; raising these labels to 10 or 11 px would help in any pairing, and Jersey's narrow letters leave room for that.

## Loading cost

Latin subset, woff2, static files, for the weights the game uses (display 500 and 700, numbers 400, body 400 and 700). Sizes are the Fontsource copies of the Google Fonts files; Google may serve Pixelify Sans and Atkinson Hyperlegible Next as single variable files instead, so treat these as estimates.

| Pairing | Families | Files | About |
|---|---|---|---|
| Pixelify Sans / Silkscreen / system (today) | 2 | 3 | 24 KB |
| Pixelify Sans / Silkscreen / Atkinson Hyperlegible Next | 3 | 5 | 49 KB |
| Pixelify Sans / Chakra Petch / Chakra Petch | 2 | 4 | 36 KB |
| Pixelify Sans / Jersey 10 / Jersey 15 | 3 | 4 | 46 KB |
| Jersey 15 / Jersey 15 / Jersey 15 | 1 | 1 | 17 KB |
| Jersey 15 / Jersey 15 / Atkinson Hyperlegible Next | 2 | 3 | 41 KB |

Per file: Pixelify Sans 500 8.1 KB, 700 7.9 KB; Silkscreen 8.4 KB; Atkinson Hyperlegible Next 400 12.1 KB, 700 12.7 KB; Chakra Petch 400 9.8 KB, 700 9.9 KB; Jersey 10 13.3 KB; Jersey 15 16.6 KB.

## What a switch would touch in the game

The three variables at the top of `labs/advancing-ten-pin/index.html` and the Google Fonts link. For a one-weight family also: `font-synthesis:none` (or drop the 700s), and the rule sizes (`.pinfo p`, `.wboss p`, `.strip p`, `#labList small`) if rules go to 13 px. The win panel's big score is drawn on a canvas with its own digits and does not change. The cover (`index.html`) and the labs page have their own font rules.

## What was checked, and what was not

- Checked with `tools/fonts-shots.js` (headless Chrome through puppeteer): all six pairings, all four palettes, 390x700 and 360x600, at the game's rule size and at 13 px: 96 screens, nothing scrolls, nothing clipped. Previous/next, palette, rule size, Pick, the boss tap and the log were clicked through once in the same browser.
- The fonts in those screenshots were real: Pixelify Sans, Silkscreen, Atkinson Hyperlegible Next, Chakra Petch, Jersey 10 and Jersey 15, loaded from local `@fontsource` copies, because the sandbox cannot reach Google Fonts.
- Not checked: the page loading its fonts from Google (the six stylesheet links have never been fetched; the "not loaded" line is there to catch a failure). The system font in the "today" screenshots is the sandbox's, not San Francisco. Rendering on iOS Safari, which draws small type a little differently from Chrome on Linux. Swipe and every other touch input.

## Screenshots (The Computer, 390x700, rules at the game's 11.5 px)

| | |
|---|---|
| ![today](today-computer-390x700.png) | ![Atkinson](atkinson-computer-390x700.png) |
| ![Chakra Petch](chakra-computer-390x700.png) | ![Jersey 10 and 15](jersey-mix-computer-390x700.png) |
| ![Jersey 15 alone](jersey-one-computer-390x700.png) | ![Jersey 15 with Atkinson](jersey-atkinson-computer-390x700.png) |
