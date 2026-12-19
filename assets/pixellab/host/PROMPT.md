# Prompt for the PixelLab session: the first-run host (19 December 2026)

Josh pastes this into a Claude Code session that has PixelLab.

---

You're drawing the host of Temperance Lanes' first run with PixelLab: a pinsetter mechanic who speaks the guide lines, the way Jimbo hosts Balatro's tutorial. Pull `main` in joshlitwin/bowl-rogue first, then read `CLAUDE.md`, `docs/decisions/look-and-art.md` (newest entries at the bottom; the brass-bell style entry of 13 December) and the last lines of `docs/decisions/tutorial-and-text.md` (the host picks of 19 December).

**Who she is** (Josh's picks, 19 December, `labs/host-picks/` round 2): "The mechanic who keeps notes on the pins", made "a bit more female coded but keep everything else". An adult woman who keeps the pinsetter machines running behind the pins at Riverdale Lanes. She is sure the pins get up to something after closing and keeps a notebook of every move they make. Two details folded in: she talks to the pinsetter machine as a coworker ("she"), and she suspects the red line is older than the alley and measures it. Wry and conspiratorial, never creepy.

**What she looks like** (from her picks card, keep these): work cap (or her own take on one), pencil behind her ear, an open ruled notebook in hand, work clothes (coveralls or a work shirt). Small nods to the folded-in details if they read at size: ear defenders round her neck, a tape measure clipped on. Expression: a knowing, slightly suspicious look, as if she's about to tell you something she wrote down. The code-drawn stand-in on the picks page and in `labs/first-run-guide/` shows the idea.

**Style rules**: the brass-bell style (`assets/pixellab/style-test/ref/brass-bell.png` as the style image): chunky pixels, three-quarter view lit from the top left, one dark brown outline (#2a160e) all the way round, a small set of colours from the game's warm palette, no dithering. Adult proportions. **No cute or chibi** (Josh's standing rule), no big head on a small body, no anime eyes. A bust portrait (head and shoulders, notebook in frame), on a transparent background.

**How to draw her**
- Size: match the guide's portrait slot in `labs/first-run-guide/index.html` (its stand-in's size is noted beside the sprite data; if unsure, a 64 px canvas bust).
- Make 3 or 4 takes that differ in a way Josh can judge (e.g. cap vs. no cap with a bandana, notebook held up vs. pencil raised, coveralls vs. work shirt with rolled sleeves), each plainly female coded and plainly a mechanic.
- Keep the spend low: several takes per call where the tool allows. Check the balance before and after and log every call (tool, id, takes, generations, balance) in `assets/pixellab/host/README.md`. Raw frames in `assets/pixellab/host/raw/`. Josh's credits: "use the credits I have economically."

**Then a picks page, not the game**
Nothing goes into the game until Josh picks. Make `labs/host-art/`: each take shown at in-game size beside a real guide line over the lane (copy the guide box look from `labs/first-run-guide/`), at 390x700 and 360x600, plus each take large. Yes/Maybe/No, reason chips (Too cute, Not a mechanic, Not female coded enough, Reads badly small, Love it), notes and a dated Copy log, like the other picks pages (`labs/host-picks/` is the newest). Add it to `labs/index.html` and `README.md`. Commit as `Josh Litwin <312256629+joshlitwin@users.noreply.github.com>` on a branch and push.

**When he sends his picks**
Swap the picked frame into the guide's portrait slot in `labs/first-run-guide/index.html`, check both phone sizes in headless Chrome with `navigator.webdriver` faked false and `&mute=1`, run `npm test` and `npm run bot`, and record the pick in `docs/decisions/look-and-art.md` and the credit in `ASSETS.md` if the repo has one.
