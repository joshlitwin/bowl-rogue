# Marketing a small free indie game, with a friends-and-family soft launch

Research team 2 of 6 (indie marketing practice and soft launches), 17 December 2026. Report returned by the research agent; sources at the end. Items it could not verify are listed at the bottom.

## Summary
- **A clear one-line pitch matters most.** Practice pairs a **hook** (the new, surprising thing) with an **anchor** (the familiar genre or comparison that makes it feel safe to try), with the hook shown in the first seconds of every asset. Temperance Lanes' hook: the board never resets; pins advance toward you and grow in value. Anchors: bowling, and a Balatro-style roguelike.
- **Games like this are hard to sell with screenshots; play convinces.** Balatro's publisher found press and stills couldn't convey why it was compelling; a demo, streamers and word of mouth did. Ultrapool was described in press almost entirely as Balatro applied to pool. For a free browser game the whole funnel is one step: link → playing within seconds.
- **For a game shared by text, the link preview is the first impression.** Apple's rules: Open Graph tags in the static HTML (no JavaScript), an image at least 900 px wide with no text in it, a square icon, a short `og:title`. A direct MP4 in `og:video` autoplays inside the Messages preview — the strongest single finding for this project.
- **Run the friends-and-family launch as a structured playtest, not a broadcast:** freeze a build, show its version, ask open questions in a fixed order, trust behaviour (did they come back unprompted?) over compliments, count without tracking.
- **"Public-launch ready" for a small free web game:** a one-line pitch tested on strangers, fast first load, correct link previews and icons, a short gameplay-first trailer, 4–6 screenshots in loop order, a one-page press kit, one call to action, one place to follow the creator. No Steam-scale funnel needed.

## 1. Core indie marketing practice

### Hooks, anchors, genre clarity
- Chris Zukowski (howtomarketagame.com): the hook makes a game unique; the anchor makes it feel familiar and low-risk. The hook earns the click, the anchor gets commitment. A hook so strange people can't tell what the game is fails.
- His anchor types include friends and word of mouth, influencers, genre, brand and IP. In a friends-and-family launch, the creator is the anchor.
- Game Developer ("hooks and anchors"): write the anchor as a short genre phrase and combine hook and anchor into one short, repeatable message.
- Genre clarity: use the genre fans' vocabulary; test on strangers by asking what the game reminds them of. Vague or wrong answers mean the message isn't working.
- Short description (Zukowski's Steam page checklist): specific verbs for the core mechanics, state the hook, cut setting adjectives; the visuals establish setting.

### "X meets Y" framing
- This genre is talked about by comparison: GamingOnLinux described Ultrapool as cue sports with Balatro's escalating score targets; Pocket Gamer's headline was essentially Balatro for pool.
- Balatro broke through with streamers only once the pitch became "poker roguelike" plus an ask to play for five minutes; earlier mechanics-heavy emails failed (Thumbsticks, quoting Playstack).
- Derek Lieu (via GameDiscoverCo): show the anchor, don't dwell on it, or the game reads as a lesser copy. "Balatro meets bowling" can open the door; the pin-advance mechanic has to sell.

### Trailers, GIFs, screenshots
- Trailer order genre → hook → content (Lieu). No logo, title card or establishing-shot opening; gameplay in the first ~3 seconds.
- A first trailer can be 3–5 second clips of real play with the HUD on.
- Teasers 15–60 s, trailers 1–3 min, GIFs 5–20 s; end with where to play.
- Kenney: gameplay from the first second; logo or URL in a corner so reposted clips stay identifiable; platforms convert GIFs to video, so heavily compressed GIFs are poor; no menu or title screens in screenshots.
- The first four screenshots show the four core parts of the loop plus genre-signalling UI (Zukowski).
- Vertical video 9:16 at 1080×1920, text and key visuals away from the edges; Shorts roughly 15–60 s (Wistia).

### Capsule and key art
- Steam rules (a quality bar even off Steam): readable logo; nothing beyond art, name and subtitle; no quotes, awards, "out now" or calls to action; hero and background art without words.
- Poki thumbnails: no text (tested better), one clear subject in a dynamic pose on a simple background, strong contrast, full-bleed square ≥628 px, checked small, faithful to the game. Poki also finds bright, colourful art earns more plays than muted, dark or pixel palettes (a portal-audience finding).

### Press kits
- presskit() (Rami Ismail / Vlambeer) exists because the press can't cover what they can't access. Its exact field list was not readable; the commonly cited sections (factsheet, description, history, features, videos, images, logo, credits, contact) are unverified.
- impress.games (verified): high-res logo; about a one-page description; only the best screenshots; trailer linked not embedded; social links and contact email; optional controls summary, palette and fonts, UI-free screenshots for thumbnails; clearly labelled sections, kept current.
- A Game Developer critique: presskit() pages lack personality; a press page styled like the game is fine.

### Devlogs, newsletters, community
- Zukowski's survey of 100+ games ranks wishlist sources: festivals, TikTok (if it suits), streamers, Reddit, press, Twitter. YouTube devlogs work only with near-full-time commitment.
- One studio-level social account and one Discord, so fans carry over to the next game.
- Don't push Discord early (an empty server repels). Ladder: wishlist → Discord (superfans) → mailing list (most dedicated).
- Mailing lists: at least every two weeks; about three giving emails per asking one; one action per email; written like a note to a friend; short signup.
- Reddit is the hardest platform; test hooks elsewhere first and bring only proven GIF-and-headline pairs. Take part first; show, don't sell.
- Engagement is a weak signal (one post: 891 likes, about 25 wishlists).

## 2. Browser and mobile-web games
- **Time to play is the critical metric.** Poki's Stickman Hook rebuild cut the build from 40 MB to 6 MB and median load from 29.5 s to 3.7 s; thumbnail clickers who started playing rose from 50% to 72%. Short sessions and an early game that teaches the loop.
- **CrazyGames requirements** (a quality bar): initial download ≤50 MB (≤20 MB for the mobile homepage); gameplay within 20 s; portrait allowed; iOS audio resumed inside a tap handler; `user-select: none` on `body`.
- **itch.io:** staff hand-curate most of the front page and ask to be contacted about upcoming releases; customise the page. Kenney: worth using even with fewer organic views than Steam.
- **Add to Home Screen:** Safari on iOS supports only `display: standalone`; don't rely on the deprecated `apple-mobile-web-app-capable` tags. `navigator.standalone` is true when launched from the home screen. iOS startup images must match exact window sizes. No automatic install prompt on iOS, so a one-line visual hint (Share → Add to Home Screen) is usual (unverified; check on device).

### Link previews (Apple TN3156, primary source)
- Messages builds previews from Open Graph tags, **does not run JavaScript**, doesn't follow meta redirects (server-side redirects are followed). Tags must be in the static `index.html`.
- `og:image` at least 900 px wide (under 150 px is treated as an icon); **avoid text in the image**; let metadata carry the words.
- Square `apple-touch-icon` ≥108 px, used in the preview and as fallback.
- Short, specific `og:title` without the site name; use `og:site_name`.
- **`og:video` pointing to a downloadable MP4 autoplays inside the Messages preview.** YouTube embeds won't.
- Linked page limited to 1 MB; associated resources 10 MB total. Same metadata for every user agent.
- Cross-platform convention: 1200×630 `og:image`, `twitter:card` = `summary_large_image`. One report of iOS 16/17 cropping more square is disputed; test on an iPhone. Messages may cache previews per URL (unverified); change the image filename when updating.

### QR codes for desktop-to-phone (NN/g)
Pair with a visible short URL and a line saying what happens on scan; at least 2 cm square (about +1 cm per side per 10 cm of distance); dark on light; point at a mobile-friendly page. A desktop visitor to a portrait phone game should see a QR code and the URL, not a stretched game.

## 3. Friends-and-family soft launches
- Balatro's creator got polite disinterest from friends for earlier hobby games; with Balatro a friend had played the prototype for 20–40 hours, and that was the signal (PC Gamer via Bloomberg). **Unprompted play time is the honest signal, not what people say.**
- Brian Cronin, GDC 2026 (ultra-small teams): rounds of 1–5 people, about 3 often enough; hypothesis → round → synthesis → action; act on at least one item per round; follow up; one tester sheet.
- Frozen, versioned builds: a reporter that stamps the build version; visible, low-friction feedback with optional contact. For a web game: a version string on the title screen and a feedback link that pre-fills it.
- **Schell Games' questions, in a fixed order:** most frustrating moment; favourite moment; something you wanted to do but couldn't; one magic-wand change; what were you doing; how would you describe the game to someone else. General before specific, don't presuppose problems, same wording for everyone. The last question tests the marketing message for free.
- **The Mom Test** (Rob Fitzpatrick): compliments are worthless data; ask about specific past behaviour ("when did you stop?"); look for commitments of time or reputation, such as sharing it on. (A suggestion to pretend the game is a friend's is untested and deceptive; the Mom Test gets the same honesty.)
- **Share-your-score:** players invented Wordle's emoji grid, then Wardle built it in. Spoiler-free, shows the arc at a glance, invites comparison because everyone faced the same puzzle. Wardle left the link out so it wouldn't seem to push sharing. Wordle grew from 90 players to over 2 million in about two months inside group chats. Web Share API needs a tap and HTTPS, can share text, URL or (after `canShare`) an image; support is limited, so a copy-to-clipboard fallback is standard.
- **Measuring without tracking:** GoatCounter counts visits without cookies or persistent personal data, free for small sites, ~3.5 KB or a JS-free pixel. Event counts (run started, finished) believed supported; verify. Pair with qualitative signals: form replies, scores texted back, return home-screen launches.

## 4. "Public-launch ready" checklist for a small free web game
1. A one-sentence pitch (hook plus anchor) tested on a few people who don't know the game.
2. A short description built on specific mechanic verbs.
3. Fast first load on a phone over cellular; gameplay in seconds, no blocking intro.
4. Correct link previews (Messages, WhatsApp, X/Discord): static OG tags and `og:site_name`, text-free `og:image` ≥1200 px, square icon ≥180 px, optional short MP4 `og:video` (total under 10 MB).
5. Favicon, apple-touch-icon, manifest, standalone behaviour checked on a real iPhone.
6. A gameplay-first trailer (30–90 s), genre → hook → content, ending on the URL, plus a vertical cut.
7. 4–6 screenshots in loop order; one or two 5–20 s looping clips.
8. Key art and a square thumbnail: no text, readable small, faithful to the game.
9. A one-page press kit: description, factsheet, logo files, screenshots with and without UI, trailer link, contact, credits (including how it was made).
10. One primary call to action (Play), at most one secondary.
11. A desktop fallback: QR code plus short URL.
12. A privacy note if anything is counted; cookie-free analytics.
13. A feedback route that records the build version.
14. One studio-level home (one domain per studio, not per game) and one social presence.
15. A stable release URL.

## What this means for Temperance Lanes
1. **Lock the message before making assets.** Anchor: bowling plus a roguelike in the Balatro family. Hook: the pins that keep coming and growing, and the choice between letting them grow and knocking them down; on screen within 3 seconds in every asset. Keep the line plain and mechanical, not a slogan. Validate with friends' answers to "how would you describe it?" before printing it anywhere.
2. **Fix the texted-link preview first.** Static OG and Twitter tags on the release URL; a text-free pixel-art `og:image` of a tense board (pins near the red line), ≥1200 px, nearest-neighbour scaled; square apple-touch-icon; `og:title` "Temperance Lanes", `og:site_name` the studio or hub name. Prototype a 4–6 s silent MP4 `og:video` of pins advancing and growing; test on several iPhones.
3. **The frozen release gets its own URL and a visible version**, pre-filled into the feedback link. Redirect old links server-side (Messages ignores meta redirects).
4. **Promo video:** vertical 9:16 master at 1080×1920, 30–45 s, plus a 15 s cut. Open on live play (pins advancing); genre beat (a throw), hook (pins growing, crossing the red line), content (shop pins, a boss, difficulties). Short on-screen text, no logo until the end card (name, URL, QR). Text out of edge safe zones.
5. **Site:** one fast page. Above the fold a looping gameplay clip and one Play button; below, four screenshots in loop order (throw → board → shop → boss), a three-line how it plays, the Toronto name origin as a short human note, an about-the-maker line, a press-kit page, a feedback link. Desktop shows a QR code and short URL. Placement: one studio-level home with the game under it ages better than a one-off page (recommendation; decision deferred).
6. **A Wordle-style share card at run end:** game name, difficulty, final score, a compact emoji strip of the run's arc; Web Share with clipboard fallback; link optional, off by default. A shared daily or weekly seed would add same-puzzle comparison (a design question).
7. **Rounds of 3–5 testers, not everyone at once:** a short personal note with link, version and one ask; a six-question form in Schell's order plus "where did you stop, and why?"; explicit permission to be blunt; fix at least one thing per round; one tester sheet.
8. **Judge by behaviour:** unprompted second sessions, scores sent back, forwarding to strangers, home-screen installs. If counting, cookie-free GoatCounter with a one-line privacy note.
9. **Add to Home Screen hint** after a first completed game, not on load; verify on iPhone.
10. **Hold off on Discord, Reddit, portals and press for now**, but prepare a one-page press kit so a public turn needs no new work. If public later: itch.io first, test hook GIFs on low-friction platforms before Reddit.
11. **Watch the first load:** time to first throw on a mid-range phone over cellular.

## Sources
- https://howtomarketagame.com/2021/07/12/how-to-market-your-indie-game-a-10-step-plan/
- https://howtomarketagame.com/2019/12/23/know-your-games-anchor/
- https://howtomarketagame.com/2021/11/14/beta-test-your-marketing/
- https://howtomarketagame.com/2017/11/29/email-marketing-101-how-to-actually-use-your-mailing-list/
- https://howtomarketagame.com/2023/03/14/frequently-asked-question-about-marketing-your-game/
- https://howtomarketagame.com/wp-content/uploads/2020/03/SteamPageChecklistv1.pdf
- https://www.gamedeveloper.com/business/indie-insights-hooks-and-anchors
- https://newsletter.gamediscover.co/p/how-to-get-to-your-games-hook-quick
- https://newsletter.gamediscover.co/p/how-balatro-hit-1-million-sales-in
- https://www.thumbsticks.com/poker-pixels-and-persuasion-the-marketing-bets-behind-balatro/
- https://www.gamesradar.com/games/roguelike/balatro-was-a-pain-in-the-ass-to-market-but-it-started-getting-better-once-players-started-cracking-open-the-demo-so-they-could-play-forever
- https://www.pcgamer.com/games/roguelike/localthunk-had-made-hobby-games-in-the-past-but-realized-balatro-was-something-special-when-a-friend-revealed-he-had-played-it-for-20-30-or-40-hours
- https://www.gamingonlinux.com/2026/06/ultrapool-brings-the-world-of-balatro-roguelikes-to-cue-sports/
- https://www.pocketgamer.com/ultrapool/coming-soon-to-ios-and-android/ (headline only)
- https://gamedeveloper.com/business/the-simplest-trailer-to-make-for-your-steam-page
- https://www.gamedeveloper.com/business/indie-game-video-basics-for-teasers-trailers-and-gifs
- https://gameworldobserver.com/2022/09/22/common-game-trailer-mistkaes-indie-developers-steam
- https://kenney.nl/knowledge-base/learning/tips-for-game-promotion
- https://partner.steamgames.com/doc/store/assets/rules
- https://developers.poki.com/guide/thumbnail
- https://poki.com/blog/what-makes-high-quality-browser-game
- https://docs.crazygames.com/requirements/technical/
- https://itch.io/blog/12786/how-to-maximize-your-launch-on-itchio
- https://dopresskit.com/
- https://impress.games/blog/indie-game-press-kit-master-the-basics
- https://gamedeveloper.com/business/presskits-the-what-and-the-why
- https://gamedeveloper.com/business/the-ideal-structure-for-your-indie-game-website
- https://gamedeveloper.com/business/the-bare-minimum-of-marketing-your-indie-game
- https://www.gamedeveloper.com/business/don-t-get-downvoted-some-tips-for-promoting-your-indie-game-on-reddit
- https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages
- https://developer.apple.com/forums/thread/742322
- https://web.dev/learn/pwa/enhancements
- https://www.nngroup.com/articles/qr-code-guidelines/
- https://developer.mozilla.org/docs/Web/API/Navigator/share
- https://wistia.com/learn/marketing/vertical-videos
- https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success
- https://www.smithsonianmag.com/smart-news/heres-why-the-word-game-wordle-went-viral-180979439/
- https://media.gdcvault.com/gdc2026/Slides/Cronin_Brian_PlaytestingProcessForUltraSmallTeams.pdf
- https://legacymicrosites.schellgames.com/blog/the-definitive-guide-to-playtest-questions
- https://www.gamedeveloper.com/design/the-quest-for-honest-feedback
- https://mtlynch.io/book-reports/the-mom-test/
- https://www.gamedeveloper.com/blogs/in-game-bug-reporter-best-practices
- https://goatcounter.com/

**Not verified:** presskit()'s exact field list; Newgrounds practice; that iOS has no install prompt; Messages preview caching; GoatCounter's event API; the iOS 16/17 square-crop behaviour.
