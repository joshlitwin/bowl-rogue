# Marketing knowledge base: what the research agrees on

Read this first; the six reports behind it are beside it. Written 17 December 2026 from:
[01 comparable games](01-comparable-games.md) · [02 indie marketing practice](02-indie-marketing-practice.md) · [03 trailer craft](03-trailer-craft.md) · [04 marketing websites](04-marketing-websites.md) · [05 name, rights, history](05-name-rights-history.md) · [06 the game itself](06-the-game-itself.md).
Josh's calls are in [`docs/decisions/marketing.md`](../../decisions/marketing.md) and win over anything here.

## 1. The pitch: anchor plus hook
- **Anchor** (familiar, makes it safe to try): bowling, and a roguelike. Comparable games name the category in a few words ("The poker roguelike", "pachinko roguelike"). The cover already says "a bowling roguelike". (01, 02, 04)
- **Hook** (what's new): **the pins don't reset.** Pins left standing advance toward you and double in value; knocked pins come back at the back; a pin that crosses the red line costs its value. Every other bowling roguelike found (Bowlatro, The Final Lane, TASU Bowl, Unholy Roller, Dr. Bowlatzo's) sells the throw or the physics; none makes the pins the board. Lead with the board, not with "bowling roguelike". (01, 03, 06)
- **The drama in Josh's words:** "the drama of letting pins build" (12 Dec); "can't wait too long" (22 Nov); "Growth is the game" (10 Dec).
- **Balatro:** name it once, plainly, in body text ("inspired by…", "a homage to Balatro's run structure"), never in the name, logo, key art, thumbnails or the first line. No Balatro wordplay: *Bowlatro* already exists and reads cheap. BALATRO is a registered mark in Canada. (01, 05)

## 2. The game is the demo
- Every breakout (Balatro, Slay the Spire, Peglin, Ballionaire) grew from people playing a free build and passing it on; trailers, press emails and social posts barely moved anything early. (01, 03)
- So the site's job is link → first frame in one tap, and the video's job is to make someone tap. Play is the main action everywhere; one call to action. (01, 02, 04)

## 3. The link preview is the first impression
Friends will meet the game as a texted link. Apple's TN3156: Open Graph tags in static HTML (no JavaScript), `og:image` at least 900 px wide (1200×630 is the cross-platform norm) **with no text in it**, a square `apple-touch-icon`, a short `og:title` with `og:site_name` for the rest, and a direct MP4 in `og:video` **autoplays in the Messages bubble** (page ≤1 MB, linked assets ≤10 MB). Today's `share.png` is the old code-drawn look with text in it. Test on a real iPhone; change the filename when updating. (02, 06)

## 4. The video
- **Portrait 9:16, 1080×1920, text plus game sound** (Josh's call). Main cut about 50–60 s, plus a 15 s cut and a 5–8 s loop for the link preview. (03)
- **Gameplay in the first 3 seconds, no logo opening.** Teach the rule first (pins advance and double), then the red line (a way to lose), then the choice (let them grow or clear the lane), then variety in threes (boss, claw, alleys), then the biggest cascade, then the end slate: one ask (play). (03)
- **Works on mute;** short cards, about 17 characters a second, each at least a second; inside the social safe band (roughly 290 to 1,250 px from the top) for social cuts; the red line sits low on the lane, so social cuts reframe it higher. (03)
- **Capture:** a director mode in the game (seed, scripted throws, load a state, hide overlays, log event times), frame-exact capture (timecut-style virtual time, not Playwright's recorder), the 180×300 canvas upscaled by whole numbers with nearest-neighbour, music rendered separately from the game's own code (no licensing), effects laid at logged times. iPhone recordings as B-roll. (03, 06)
- **Don't misrepresent the first session:** strikes are rare early and aim takes learning; don't build the video on strike after strike or sell pinpoint precision. (06)
- Script and storyboard go to Josh before anything is built (his call).

## 5. The site
- **Short:** one or two phone screens. One picture, one sentence, Play, moving gameplay (short MP4 loops with poster frames, not GIFs), a short About the name lower down, a human note, the feedback link, a press kit page. (04)
- **Mobile first, then desktop:** no sideways scroll at 375–390 px, Play in thumb reach; desktop visitors get a QR code plus a short URL rather than a stretched phone game. (02, 04, 06)
- **Plain HTML** for the essentials (title, line, Play, share tags) so previews always work; fast (LCP under 2.5 s); no tracking cookies, so no banner; `prefers-reduced-motion` for loops and sign flicker; strong-contrast body text; pixel art at whole-number scales, `image-rendering: pixelated`. (04)
- **Three directions to look at** (04): *The Sign After Dark* (one neon screen built on the cover's sign), *League Night* (the site as alley paper: lane cards, score sheets, league patches), *Through the Windows* (a scroll down the level backdrops, stranger as you go).
- **References worth looking at:** Animal Well (closest calm neon-on-dark pixel site), A Short Hike (one-image hero, a note to friends and family), Balatro (logo plus a flat category claim), Mini Motorways (Play over live gameplay), Obra Dinn and Untitled Goose Game (voice). (04)

## 6. Voice
- Short declarative sentences, one concrete image, the category named flatly, a place and date instead of a paragraph; no stacked adjectives, no "experience…" or "embark on…". Say what you do or where you are, not how you'll feel. (04)
- The game's own text already speaks this way ("Pins left standing advance and double in value."). Words: pins **advance**, never step; value; frames; Game N. (06)
- Josh's rules: no AI-sounding taglines, less text, show don't tell, nothing cute, descriptive names.

## 7. What we can and can't say
- **Name story (checked):** Tommy Ryan's Toronto Bowling Club sat above a shop at Yonge and Temperance in downtown Toronto; five-pin was first played there around 1909, when players found the ten-pin balls too heavy; five-pin is a Canadian game. **Don't claim** "first alley in Toronto/Canada", an exact date as fact, that the building survives, or the pins-out-the-window story except as legend. The Tom Ryan photo at TPL is © Toronto Star; don't use it. A ten-pin game named for where five-pin was born is a wrinkle to tell right. (05)
- **Agent playtesters are not people.** Lines from Dana, Rio, Walt, Priya, Kai or the experts can test a hook; never show them as quotes or testimonials. (06)
- **Art:** never "hand-drawn" or "all original pixel art"; sprites and backdrops are made with PixelLab (commercial use allowed; save today's terms). Disclosure up front reads better than being called out; any Steam launch requires it. How the site credits Claude and PixelLab is Josh's call. (05)
- **Fonts:** Jost and Fugaz One are OFL (free for site, logo and video); self-host unmodified files (Fugaz One's name can't stay on a modified subset). Self-hosting also stops visitors' IPs going to Google. (05)
- **Name and domains:** no conflicting game, alley or bar found; trademark databases unreachable (⚖️ clearance before any paid launch); temperancelanes.com and .ca look unregistered (confirm at a registrar). (05)

## 8. Before friends play (game-side, found by the research)
- A **frozen release** on its own link, with its **own save keys** (same origin as the live game, so shared keys would collide) and a **visible version label**. (02, 06)
- **Lab traces off** in that release: the tab title "Grown Pins Lab", "labs" in the address, the locked Labs link, Results log and Log buttons. (06)
- **Check the first screen on a phone:** in headless browsers the guide's first box appeared over the New run sheet. (06)
- Self-hosted fonts; a new text-free share image; correct tags on the release page. (02, 05, 06)
- A **share-your-score card** (none exists): Wordle-style, spoiler-free, built in the browser (score, difficulty, the alley reached, a compact strip of the run), shared through the phone's share sheet with a clipboard fallback, no personal details, link optional. (01, 02, 05)
- A **feedback form** that carries the version, anonymous by default, about six questions in Schell's order ending with "how would you describe it to a friend?", plus "where did you stop, and why?"; "under 13? ask a parent before sending". (02, 05)
- An **Add to Home Screen** hint after a first finished game, not on load. (02)

## 9. Running the soft launch
- Rounds of 3–5 people, not everyone at once; a short personal note with the link, the version and one ask; explicit permission to be blunt; act on at least one thing per round; one tester sheet. (02)
- Compliments are worthless data (The Mom Test); trust behaviour: unprompted second sessions, scores texted back, forwarding to people Josh doesn't know, home-screen installs. Balatro's signal was a friend playing dozens of hours unprompted. (01, 02)
- Counting, if any: cookie-free (e.g. GoatCounter) with a one-line privacy note; GitHub Pages already logs IPs, which the note should mention. (02, 05)
- Hold off on Discord, Reddit, portals and press; keep a one-page press kit ready so a public turn needs no new work. If public later: itch.io first (browser-playable), test hook clips on low-friction platforms before Reddit, a fitting streamer or two. (01, 02)

## 10. Public-launch bar (the reviewers' checklist)
A pitch strangers can repeat · fast first load on a phone · correct previews and icons checked on an iPhone · a gameplay-first trailer and a vertical cut · 4–6 screenshots in loop order and two short loops · text-free key art and a square thumbnail readable small · a one-page press kit (description, factsheet, logo files, screenshots with and without UI, trailer, contact, credits including how it was made) · one call to action · a desktop QR fallback · a privacy note · feedback that carries the version · a stable release URL · no stale copy, no gates, no sideways scroll. (02, 04)
