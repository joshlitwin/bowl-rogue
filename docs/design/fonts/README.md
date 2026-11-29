# Fonts: the specimen and a recommendation

29 November 2026. Josh: "I might also rethink our use of fonts and the specific fonts we've chosen and also remove the very basic looking arial font that shows up sometimes."

The page to open on the phone: [`labs/fonts/`](../../../labs/fonts/index.html) (https://joshlitwin.github.io/bowl-rogue/labs/fonts/ once merged to `main`). It now holds round two.

# Round two

After round one, Josh on his phone: "None of the fonts really worked for me. Let's keep trying." He did not say which part failed. Round one stayed in two narrow lanes (the same pixel headings, and neutral clean sans rules), so round two goes wide: ten pairings, each committed to a different direction, and a way for his next reaction to say what failed.

## The page

One pairing per screen, previous/next (or swipe). The top shows the direction, then the three fonts (display / numbers / body), then "not loaded:" with the family name if a font did not arrive, so a fallback is never mistaken for the font.

Six samples, in the game's own markup and palettes, over two sample pages (the **Cards / Lane** switch), because six do not fit one phone screen without shrinking type:

- **Cards:** the Crown pin callout, the Rent callout (rule, then the smaller dimmer stacking note), the win card (tap the boss tile to read its rule).
- **Lane:** the cover block, the in-game top bar, Run over.
  - Cover block: the cover's own colours and its button at its real size ("Continue · game 4 of 12"), and its links. **The cover's title is pixel art drawn on a canvas, not type**, so the two lines "Temperance Lanes" above the button are a stand-in: the display face at 30 px, to judge it as a title. A new font would not change the real title unless it were redrawn.
  - Top bar: rack button with its 9 px label, cash, the ten ball cells (12 px numbers), score, bar and target (18 px), and THROW (390x700 only).

Along the bottom: the four level palettes (third is The Computer, the worst case), Cards / Lane, the rule-size switch (the game's 11.5 px, or 12, or 13), then **Not this**, **Pick** and **Log**.

**Not this** marks the pairing and opens six one-tap reasons: too plain, too hard to read, too cute, wrong for a bowling alley, numbers unclear, other. The reason shows on the button and goes in the log. Tapping Not this again takes the mark off. The log (Copy button) starts with two summary lines, "picked:" and "not this: pairing (reason)", then one row per event: time, event, pairing, palette, rule px, page, screen, note. Round two keeps its own storage keys, so round one's picks are not mixed in.

## The ten pairings

| Direction | Display / numbers / body | The idea |
|---|---|---|
| Today (reference only) | Pixelify Sans / Silkscreen / system | What ships now |
| Scoreboard dot matrix | Doto / B612 Mono / B612 | Headings made of dots like a lane scoreboard; numbers and rules in B612, a family drawn for reading on instrument screens (its background is from memory, not re-checked) |
| Overhead monitor | Bitcount Single / Share Tech Mono / Share Tech | The scoring monitor over the lane: chunky bitmap headings, monospaced numbers with a slashed zero, narrow technical rules. The only pairing that keeps pixel headings |
| Alley sign | Bungee / Barlow Semi Condensed / Barlow | A fat block sign face in capitals, with a plain, slightly rounded sans of the road-sign kind. Loud headings, warm rules |
| Mid-century sign | Fugaz One / Jost / Jost | A slanted, fat sign face with a Futura-style geometric sans, the 1950s alley look |
| Score sheet typewriter | Special Elite / Courier Prime / Courier Prime | The paper score sheet: worn typewriter headings, typed rules, bold typed numbers |
| League office stamp | Stardos Stencil / Graduate / IBM Plex Mono | Stencilled headings, block numbers like a rubber stamp or a team shirt, office-typewriter rules |
| Arcade cabinet | Russo One / Saira Semi Condensed / Saira Semi Condensed | Wide, hard-edged cabinet lettering and a tight squared sans. No pixel faces |
| Quiet modern one family | Bricolage Grotesque for all three | One well-made family with real weights; the pixel art carries the character |
| Quiet modern softer | Rubik for all three | The same idea with rounder corners and heavier strokes |
| Temperance Street handbill (wildcard) | Abril Fatface / Bitter / Bitter | The name's own period: a fat-face poster heading and a sturdy slab serif, like a printed bill from Yonge and Temperance. The only serif rules |

Several families do not have the game's hard-coded weights (700 headings, 400 numbers), so the page sets four weights per pairing: bold display, light display, numbers, and the bold lead in a rule. Single-weight display faces (Bungee, Fugaz One, Special Elite, Russo One, Abril Fatface) are used at their one weight; the page turns off faux bold. Share Tech has no bold, so the "+2 points" lead in a rule is marked by colour alone in Overhead monitor.

## Dropped, and why

Rendered in the page's samples, then cut:
- **Doto for numbers and labels too** (the first version of Scoreboard). Even at weight 900 its 9 px labels (NEXT, BOSS · GAME 3, RACK) are faint specks, the exact complaint about small dim labels. Doto stays for headings only; its 9 to 10 px uses there (GAME / BALL / RUN, "best 31") are still the weak point of that pairing.
- **Press Start 2P for numbers** (an 8-bit arcade pairing). Far too wide: "BOSS · GAME 3" wraps, the top-bar cells overflow, the cover links wrap to two lines.
- **Big Shoulders Display with Archivo** (a tall narrow "league night" pairing). Handsome at heading size, but its 9 px labels and 11 px ladder numbers are too narrow to read.

Cut earlier, from a contact sheet of every candidate at heading, number, label and rule sizes on The Computer palette:
- VT323 (small for its size), Sixtyfour (twice too wide), Orbitron and Oxanium (science fiction, not bowling), Rubik Mono One (too wide).
- Lobster and Yellowtail (scripts: illegible at 14 px piece names and in uppercase), Bowlby One and Alfa Slab One (kept Bungee and Abril Fatface as the heavy faces), Righteous, Goldman, Teko, League Gothic.
- Cutive, Red Hat Mono, Saira Stencil One, IBM Plex Sans (the plainest; Bricolage Grotesque and Rubik have more shape), Archivo, Libre Franklin, Overpass, Cabin.

There is no true seven-segment face on Google Fonts that I could confirm, so that part of the scoreboard idea is not represented.

## How each one holds up at phone size

Judged from 2x and 3x screenshots at 390x700 and 360x600, mostly on The Computer palette (dim green on black).

| Pairing | Rules at 11.5 to 13 px | Digits | Headings and labels |
|---|---|---|---|
| Scoreboard dot matrix | Good at 11.5 | Clear; 0 / O differ by width only | Headings legible but light; 9 to 10 px Doto labels weak |
| Overhead monitor | Readable but narrow and small at 11.5; better at 13. No bold | The clearest: slashed zero, 5 / S and 8 / B far apart | Headings strong; all labels clear |
| Alley sign | Good at 11.5 | Clear; 0 / O differ by width only | Strongest labels of the ten (heavy 9 px caps). Bungee has capitals only, so piece names read CROWN PIN |
| Mid-century sign | Readable; Jost is light with short lower case, so it is dimmer than Barlow. 13 px helps | Clear, round; 0 / O differ by width only | Headings clear; the slanted "f" has a tail |
| Score sheet typewriter | **Needs 13 px.** At 11.5 Courier Prime is thin and faint in dim green; the stacking note is hard. Monospaced: Crown pin takes 3 lines (2 today), Rent 5 at 13 px | Bold numbers clear | Headings legible, deliberately rough |
| League office stamp | Sturdier than Courier at 11.5; same extra lines | **Graduate's 0 and O are nearly the same box.** Fine among numbers, weak in a label that mixes both | Stencil breaks stay readable at 14 px |
| Arcade cabinet | Good; narrow, so rules take fewer lines | Clear | Clear |
| Quiet modern one family | Good at 11.5 | Clear; 0 / O differ by width only | Clear at every size |
| Quiet modern softer | Good at 11.5; the heaviest strokes of the ten | Clear; 0 / O differ by width only | Clear at every size |
| Temperance Street handbill | Good at 11.5; a sturdy slab that holds its strokes when small | Clear, bold | Headings clear. Abril's hairlines nearly vanish at 9 to 10 px (GAME / BALL / RUN, "best 31", the × on a callout) |

None of the ten fails 5 / S, 7 / 1 or 8 / B at label size. Only Overhead monitor separates 0 from O by shape.

The cover's button at its real 22 px does not fit "Continue · game 4 of 12" in three wide display faces. The page shows it at the size that fits 360 wide: 16 px for Doto and Bitcount Single, 19 px for Bungee. Choosing one of those means changing the cover's button size.

Nothing scrolls or clips: all pairings, four palettes, both sample pages, 390x700 and 360x600, at the game's rule size and at 13 px (352 screens). After that run the three cover-button sizes and the names changed; those three pairings were shot again on two palettes and all eleven on The Computer, with the same result.

## Recommendation, ranked

Round one's ranking was not what he wanted, so treat this as where I would start, not a prediction.

1. **Alley sign: Bungee / Barlow Semi Condensed / Barlow.** The most "bowling alley" of the ten without a pixel in it, and the heavy caps fix the small-label problem outright. Rules and numbers are plainly readable. Costs: capitals-only headings, a smaller cover button, the largest download.
2. **Quiet modern one family: Bricolage Grotesque.** Nothing is hard to read anywhere, one family, real weights, and it has more shape than the system font. The risk is the reason "too plain".
3. **Overhead monitor: Bitcount Single / Share Tech Mono / Share Tech.** The one to pick if the pixel headings were never the problem: it stays closest to the art, has the clearest numbers and is the lightest to load. Rules are narrow and have no bold; I would set them at 13 px.
4. **Temperance Street handbill: Abril Fatface / Bitter / Bitter.** Fits the name better than anything else and reads well, but it is the furthest from the pixel art, and its smallest labels need a different face or a larger size.
5. **Arcade cabinet: Russo One / Saira Semi Condensed.** Solid and clear; less specific to bowling than Alley sign.
6. **Mid-century sign: Fugaz One / Jost.** The right era; rules are a little light.
7. **Quiet modern softer: Rubik.** As readable as Bricolage, but rounder, which leans toward the tone he does not want.
8. **Scoreboard dot matrix: Doto / B612 Mono / B612.** Good numbers and rules; the dot headings are thin.
9. **League office stamp.** Character, but the 0 / O weakness and monospaced rules count against it.
10. **Score sheet typewriter.** Only works at 13 px and takes the most lines.

## Loading cost

Latin subset, woff2, static files, for the weights each pairing uses. Sizes are the Fontsource copies of the Google Fonts files. Google serves the variable families (Doto, Bitcount Single, Jost, Bricolage Grotesque, Rubik, Bitter) as one variable file each, so treat those rows as estimates.

| Pairing | Families | Files | About |
|---|---|---|---|
| Today | 2 | 3 | 24 KB |
| Overhead monitor | 3 | 3 | 33 KB |
| Mid-century sign | 2 | 4 | 41 KB |
| Temperance Street handbill | 2 | 3 | 50 KB |
| Quiet modern softer (Rubik) | 1 | 3 | 57 KB |
| Scoreboard dot matrix | 3 | 4 | 58 KB |
| Arcade cabinet | 2 | 4 | 62 KB |
| League office stamp | 3 | 5 | 64 KB |
| Quiet modern one family (Bricolage Grotesque) | 1 | 3 | 67 KB |
| Alley sign | 3 | 4 | 82 KB |
| Score sheet typewriter | 2 | 3 | 91 KB (Special Elite alone is 53 KB) |

## What a switch would touch in the game

The three font variables at the top of `labs/advancing-ten-pin/index.html` and the Google Fonts link, as in round one. New in round two: the game writes 700 and 400 into its `font:` rules, so a family with other weights needs those changed (the specimen does it with four variables: `--dw`, `--dl`, `--nw`, `--bw`); `font-synthesis:none` for single-weight faces; rule sizes if rules go to 13 px; the cover's button size for the three wide faces. The win panel's big score and the cover's title are drawn on canvases and do not change.

## What was checked, and what was not

- **On Google Fonts:** every family's entry was read on 29 November 2026 from the Google Fonts catalogue repository (`google/fonts` on GitHub, each family's `METADATA.pb`), which gives the exact family name and its weights or weight range. All 22 new families, plus Pixelify Sans and Silkscreen, are there under these names with the weights the page asks for. The sandbox could not reach fonts.google.com or fonts.googleapis.com, so **the page's own stylesheet links have never been fetched from Google**; the "not loaded:" line is there to catch a failure.
- **Rendered and looked at:** all 24 families, from local `@fontsource` copies injected by `tools/fonts-shots.js` (headless Chrome through puppeteer). None fell back. The system font in the Today entry is the sandbox's, not an iPhone's San Francisco.
- **Layout:** 352 screens as above, no scroll, no clipping. One screen with the reasons open.
- **Controls:** next/previous, Cards / Lane, palette, rule size, Pick, Not this, a reason, undo, the boss tap, the log text and its survival of a reload were clicked through once in headless Chrome. Pick and Not this cancel each other.
- **Not checked:** real touch input (swipe, taps) and iOS Safari, which draws small type a little differently from Chrome on Linux. Copy to the clipboard on a phone.

## Screenshots (The Computer, 390x700, rules at the game's 11.5 px; Cards on the left, Lane on the right)

![Today](r2-today-computer-390x700.png)
![Scoreboard dot matrix](r2-dot-matrix-computer-390x700.png)
![Overhead monitor](r2-monitor-computer-390x700.png)
![Alley sign](r2-alley-sign-computer-390x700.png)
![Mid-century sign](r2-mid-century-computer-390x700.png)
![Score sheet typewriter](r2-typewriter-computer-390x700.png)
![League office stamp](r2-league-office-computer-390x700.png)
![Arcade cabinet](r2-arcade-computer-390x700.png)
![Quiet modern one family](r2-quiet-bricolage-computer-390x700.png)
![Quiet modern softer](r2-quiet-rubik-computer-390x700.png)
![Temperance Street handbill](r2-handbill-computer-390x700.png)

# Round one (kept for the record)

Six pairings: today's; Pixelify Sans / Silkscreen / Atkinson Hyperlegible Next; Pixelify Sans / Chakra Petch / Chakra Petch; Pixelify Sans / Jersey 10 / Jersey 15; Jersey 15 for all three; Jersey 15 / Jersey 15 / Atkinson Hyperlegible Next. None worked for Josh. Jersey 10, Jersey 15, Chakra Petch and Atkinson Hyperlegible Next are not reused in round two.

### What the game uses today

| Variable | Font | Where |
|---|---|---|
| `--display` | Pixelify Sans 500/700 | Titles, piece names, buttons, and some 8 to 10 px uppercase labels (GAME / BALL / RUN, BEST, NEW, tray tags) |
| `--num` | Silkscreen 400 | Every number, and the 9 px uppercase labels on the win card (WON, 5 BALLS LEFT, NEXT, BOSS · GAME 3) |
| `--body` | the system font | Every rule and description, 10.5 to 14 px. On an iPhone this is San Francisco: the "arial" |

The system font was put there so a rule reads at 11.5 px. Any replacement has to pass the same test.

### The round-one specimen page

One pairing per screen, previous/next (or swipe), six pairings. (The page now holds round two; this describes it as it was.) Each showed the same four pieces, built from the game's own markup, CSS and strings, with only the three font variables changed:

1. The shop callout for a pin (Crown pin, its rule at 11.5 px).
2. The shop callout for a power (Rent: the rule, then the smaller dimmer stacking note).
3. The win card: title, cash, the Next tile and the boss tile with their 9 px labels. Tap the boss tile to read its rule, as in the game.
4. Run over: title, cash, the target ladder (11 px numbers), the three records with their 9 px labels.

Controls along the bottom: four swatches for the four level palettes (the third is The Computer, the worst case); a rule-size switch (the game's 11.5 px, or 12, or 13); Pick; Log (Results log with Copy).

If a font did not load, the line under the pairing's name says "not loaded:" and names it, so a fallback is never mistaken for the font.

At 360x600 two rows are left out to keep everything on one screen: the coin row of the win card (with the WON / 5 BALLS LEFT labels) and the big 98 / 115 tally. Both show at 390x700.

### Round one candidates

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

### Round one recommendation (not taken up)

1. **Jersey 15 / Jersey 15 / Jersey 15, with rules at 13 px.** It fixes both complaints with one font. The 9 px labels (NEXT, BOSS · GAME 3, GAME / BALL / RUN, "best 31") are plainly easier to read than in Silkscreen or Pixelify Sans, because Jersey's strokes are heavier and its letters narrower, so the same label has more ink and less spread. Rules stay pixel type, so the "arial" is gone and the game reads as one thing. Jersey is narrow enough that 13 px rules take no more lines than the system font at 11.5 px (at 360 wide, Crown pin: two lines either way; Rent: three lines against four). It is also the cheapest to load. The cost: no bold, so the "+2 points" lead in a power's rule is marked by colour alone, and the headings lose Pixelify's wider, quirkier shapes.
2. **Jersey 15 / Jersey 15 / Atkinson Hyperlegible Next.** The safe version of the same idea. Labels and numbers get the Jersey fix; rules are the most readable of the six, and keep real bold. The cost: the game still has two voices, pixel and smooth, which is part of what Josh noticed.
3. **Pixelify Sans / Silkscreen / Atkinson Hyperlegible Next.** Least change, removes the system font, but does nothing for the small labels.
4. **Pixelify Sans / Chakra Petch / Chakra Petch.** Numbers and labels are clear, but at regular weight they look thin next to the heavy pixel headings.
5. **Pixelify Sans / Jersey 10 / Jersey 15.** Works, but the Pixelify labels (GAME / BALL / RUN, BEST) stay weak, and three families cost more than the one-family version for no gain.
6. **Today's.**

This ranking is from screenshots (below), not from a phone. The call that most needs Josh's eyes on an iPhone is whether Jersey 15 rules at 13 px are comfortable in The Computer palette.

### Round one legibility notes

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

### Round one loading cost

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

### What a switch would touch in the game

The three variables at the top of `labs/advancing-ten-pin/index.html` and the Google Fonts link. For a one-weight family also: `font-synthesis:none` (or drop the 700s), and the rule sizes (`.pinfo p`, `.wboss p`, `.strip p`, `#labList small`) if rules go to 13 px. The win panel's big score is drawn on a canvas with its own digits and does not change. The cover (`index.html`) and the labs page have their own font rules.

### Round one: what was checked, and what was not

- Checked with `tools/fonts-shots.js` (headless Chrome through puppeteer): all six pairings, all four palettes, 390x700 and 360x600, at the game's rule size and at 13 px: 96 screens, nothing scrolls, nothing clipped. Previous/next, palette, rule size, Pick, the boss tap and the log were clicked through once in the same browser.
- The fonts in those screenshots were real: Pixelify Sans, Silkscreen, Atkinson Hyperlegible Next, Chakra Petch, Jersey 10 and Jersey 15, loaded from local `@fontsource` copies, because the sandbox cannot reach Google Fonts.
- Not checked: the page loading its fonts from Google (the six stylesheet links have never been fetched; the "not loaded" line is there to catch a failure). The system font in the "today" screenshots is the sandbox's, not San Francisco. Rendering on iOS Safari, which draws small type a little differently from Chrome on Linux. Swipe and every other touch input.

### Round one screenshots (The Computer, 390x700, rules at the game's 11.5 px)

| | |
|---|---|
| ![today](today-computer-390x700.png) | ![Atkinson](atkinson-computer-390x700.png) |
| ![Chakra Petch](chakra-computer-390x700.png) | ![Jersey 10 and 15](jersey-mix-computer-390x700.png) |
| ![Jersey 15 alone](jersey-one-computer-390x700.png) | ![Jersey 15 with Atkinson](jersey-atkinson-computer-390x700.png) |
