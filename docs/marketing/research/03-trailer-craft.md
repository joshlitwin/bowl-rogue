# Trailers and promo video

Research team 3 of 6 (trailer craft), 17 December 2026. Report returned by the research agent; sources at the end.

**Main-session corrections to the agent's draft:** pins **advance** (Josh's rule; the agent wrote "step"), and standing pins **double** in value each frame (the agent wrote "+1 pops"). Both are fixed below. The script in section 5 is the agent's first draft for the team to work from, not copy Josh has seen.

**Limits:** the fetch service hit YouTube's rate limit, so no comparison trailer was watched; beat-by-beat structures and first-five-seconds are marked unverified. A logging template is in section 2.

## Summary
- **Show the hook with real gameplay in the first seconds.** Derek Lieu, Valve, Game Maker's Toolkit (GMTK) and TikTok's ad guidance agree. Valve: viewers may give a trailer under about 10 seconds and watch without sound. TikTok: state the offer in the first 3 seconds.
- **The hook is the board that never resets.** Lieu's method (list features, cross out the familiar) removes bowling, the shop and bosses, leaving the rule: pins you miss advance and grow, and a pin over the red line costs its value. Teach that rule first.
- **For Balatro and Slay the Spire the trailer didn't sell the game; playing it did.** Playstack said trailers and screenshots didn't excite people; Slay the Spire's three trailers got under 1,000 views combined. For friends and family the video's job is to get a tap on the link: short, with play one tap away.
- **Portrait 9:16 (1080×1920) is the main version;** 16:9 later if public.
- **Build a trailer mode into the game** (seeded randomness, scripted throws, load a chosen state, deterministic frame-by-frame capture) rather than relying on lucky captures. Avoid Playwright's recorder (fixed VP8, 1 Mbps, variable frame rate).

## 1. Craft principles
**Hook and gameplay first.** Lieu (via Game World Observer, GameDiscoverCo, PC Gamer): gameplay within the first seconds; viewers skip logos, title cards and slow establishing shots and won't wait 15–30 seconds; attention can drop after about 5 seconds; a first trailer should be almost all gameplay (his Noita and Tactical Breach Wizards trailers open mid-play). Valve: mostly gameplay from the player's view, HUD visible, understandable fast and muted.

**Finding the hook** (Lieu, 2019): list features, cross out the familiar, build around what's left; add back a familiar element only if needed to understand the hook. GMTK: simple enough to repeat to a friend; if the mechanic is hard to see, explain with text cards or voice (Baba Is You shows a sentence changing and the rules changing with it).

**Structure.** GMTK's ~90-second shape: cold open on action → introduction setting up the core mechanic → escalation (more mechanics, varied content, faster cuts) → climax, stop, title and where → a short button (joke or tease). Lieu treats a trailer like a tutorial (context, unique feature early, simple to complex), needs highs and lows, shows a thing up to about three times then moves on. His simplest Steam trailer: one core loop with the boring parts cut, variety from the midpoint, 3–5 second shots, HUD on, works on mute.

**Length.** Lieu: editing decides how long it feels; don't fixate on 30 or 90 seconds unless a platform imposes it. His funnel: teaser ~60 s, trailer ~2 min, overview ~5 min. PC Gamer: about a minute for an indie reveal. A film-marketing piece: 15–20 s for Instagram; a 30 s teaser beat longer spots fivefold on the same budget.

**UI shown or hidden (sources disagree).** GMTK and M. Joshua Cauller: hide the HUD, crop tight (Papers, Please shows the documents and stamp). Valve and Lieu: keep the HUD so viewers read the genre. For a numbers game the numbers are the gameplay: keep score numbers and the red line, crop or zoom on the lane, hide menus and touch hints.

**Decisions on screen.** Tom Francis: trailers often fail to show what the player does or whether you can lose; Temperance Lanes has a clear loss (the red line), so show it. Cauller: show action then result. Suggestion: show the choice, then hard-cut to what it causes (a shop pick, then it firing next frame).

**Text-only.** GMTK: title cards when a mechanic needs explaining. Lieu (worst-Firewatch-trailer post): drop cards that say nothing specific and generic genre labels; text in the safe area with contrast or shadow; straight cuts, not crossfades. Reading speed: Netflix adult subtitles 17 characters a second; BBC about 160–180 words a minute; any text on screen at least ~0.83 s. Spelunky 2's commentary trailer reads as plain gameplay muted and has narration with sound on: a model for adding Josh's voice later.

**Music and sound.** Lieu: audio first, edit to a finished track. Phi Dinh (Recompile): start sparse, build with the music. GMTK and Cauller: cut on the beat, keep sound effects; music alone feels lifeless.

**End slate.** Lieu: one action only; order title → call to action → platforms → logos; listing every social means people follow none; a web address adds clicks. GMTK: one ask.

## 2. Case studies (what could be verified)
| Game | Verified | First 5 s / beats |
|---|---|---|
| Balatro (Playstack, 2024) | Poker roguelike deckbuilder pitch; a Jan 2024 trailer brought the demo back and announced 20 Feb; a narrator says the title in the launch trailer; Ben Starr later played Jimbo in live-action videos; the Steam page uses six short silent clips; Playstack said trailers and screenshots didn't excite people | Not verified |
| Ultrapool (offbrand, 2026) | Announcement trailer 1:05 (4 June 2026); "The pool bar is always open!"; numbers pop when modifiers fire together (Pocket Gamer); the description asks for wishlist, demo and Discord (against the one-ask rule) | Not verified |
| Slay the Spire | Three trailers, under 1,000 views combined; a Chinese streamer in week three drove sales; Slay the Spire 2's gameplay trailer premiered in The Game Awards pre-show and ended on a fake-out | Not verified |
| Dicey Dungeons | Launch trailer 0:53 (re-upload index, medium confidence); AV Club: fast and vibrant; the first (PAX South) trailer showed Marlowe Dobbe's art and Chipzel's music | Not verified |
| Ballionaire | Release-date trailer Dec 2024; coverage highlights chain reactions, money balls into piggy banks, rising targets | Not verified |
| Luck be a Landlord | Slot-machine roguelike deckbuilder pitch; a v1.0 release-date trailer listed at 1:18 (low confidence) | Not verified |
| Bowlatro (Reasy, 2025) | Steam page uses short unlabelled clips, each beside one item | No trailer found |
| Heat Signature / Spelunky 2 | Funny voiceover over play; developer commentary that works muted | Described by others |

**Patterns:** Balatro, Luck be a Landlord and Bowlatro use short silent looping clips, one per feature, on their store pages: a ready-made format for the site. Trailers get noticed by press and streamers; people decide once they see someone play.

**To log by watching each trailer:** total length; what's on screen 0–5 s; when gameplay first appears; each text card word for word; beats in 5-second blocks; end slate and call to action.

## 3. Vertical and short-form
- 9:16 at 1080×1920. TikTok wants at least 720p and sound. Since 15 Oct 2024 YouTube counts square or vertical videos up to 3 min as Shorts.
- Safe zones on 1080×1920 (third-party figures; check against each app's overlay):

| Platform | Top | Bottom | Left | Right |
|---|---|---|---|---|
| Instagram / Facebook Reels | ~269 px | ~672 px | ~65 px | ~65 px |
| YouTube Shorts | 288 px | 672 px | 48 px | 192 px |
| TikTok | ~269 px | up to ~864 px | ~119 px | ~238 px |

  Practical rule: text and the call to action in the middle band, about 290 to 1,250 px from the top, away from the right edge.
- **Clash with the game's layout:** the red line and the bowler sit near the bottom, where app controls go. For social cuts, reframe or zoom so the red line sits higher. A text message has no overlay; the full frame is safe there.
- **Muted viewing** assumed everywhere: every beat must read from picture and text.
- **Texting:** iMessage between iPhones handles files around 100 MB (Android Police; Apple publishes no limit and still compresses); RCS about 100 MB with compression; plain MMS to Android crushes video to roughly 1–3.5 MB. For a mixed group, send a link to a page with the video and a Play button; attach the file only for iPhone users.

## 4. Production for a code-made web game
**Capture.**
- **timecut / timesnap (Puppeteer)** replace the page's clocks and frame timer with a virtual timeline, so every frame renders at 60 fps however slow the machine; `unrandomize` seeds `Math.random`; `deviceScaleFactor`; `selector` crops to the canvas. CSS animations and transitions may not render correctly; no audio.
- **Avoid Playwright's `recordVideo`** (VP8, 1 Mbps, no frame-rate control, often forced to 800×450).
- **Director mode** (recommended; Lieu did a custom editor build for Where the Goats Are): URL parameters for a seed, scripted throws (aim, bend, timing per frame), loading a saved state (e.g. a board overgrown with high-value pins at a boss), hiding debug and tutorial overlays, and logging event timestamps (strike, crossing, purchase) to place sound effects in the edit.
- **iPhone screen recordings** prove it runs on a real phone; less predictable frame rate and compression; use as B-roll.

**Pixel-art fidelity.** Capture at the canvas's native size, upscale by an even whole number with nearest-neighbour (ffmpeg `flags=neighbor`). 4:2:0 colour smears pixel edges, saturated reds (the red line) most; even point scaling limits it. Ideally the canvas divides evenly into 1080×1920 (e.g. 270×480 ×4). The game's canvas is 180×300 (CLAUDE.md), which goes ×6 to 1080×1800: check framing.

**Encoding.** Master at 60 fps (pops and ticks read better). YouTube: H.264 High, 4:2:0, MP4 with fast start, AAC 48 kHz; 8 Mbps for 1080p30, 12 Mbps for 1080p60. For texting, 60 s at about 2.5 Mbps ≈ 19 MB; `-pix_fmt yuv420p -movflags +faststart`.

**Captions.** Burned in, inside the safe area, shadow or outline; at most ~17 characters a second, each card at least ~1 s.

**Music.** The game's own code-made music needs no licence and won't trigger claims. Make a trailer-length arrangement that builds (intro, middle, climax, ending), edit to it, render it separately (timecut has no audio) and lay sound effects at logged event times.

## 5. Recommendation for Temperance Lanes (first draft for the script Josh signs off)
**Main trailer, 50–58 s, 9:16, text plus game sound:**

| Time | Picture | On-screen text |
|---|---|---|
| 0–3 s | Cold open: a ball crashes into a deep, overgrown board; big numbers burst over the pins | THE PINS DON'T RESET. |
| 3–10 s | One clean frame of the rule: some pins fall, the standing pins advance, their values double | Miss them, and they move closer… / …and get worth more. |
| 10–17 s | Tension: a high-value pin creeps to the red line, crosses, a red minus drains the score | Cross the red line, pay the price. |
| 17–26 s | The decision: a pick at the shop counter, hard cut to it paying off next frame; knocked pins reappear at the back | Let them grow. Or clear the lane. |
| 26–42 s | Escalation on the beat, 2–3 s shots: a boss and its crest, a claw prize, three alley backdrops, numbers growing | Level names only if they appear in the game |
| 42–49 s | Climax: the biggest score cascade; hard cut to black on the hit | none |
| 49–58 s | End slate: TEMPERANCE LANES; button: one pin wobbles and pops | Free · plays in your phone browser · Tap to play |

About 40 words, within reading speed. One call to action. Share-your-score belongs on the game's result screen, not the end slate.

**15-second cut:** 0–2 s big score burst ("THE PINS DON'T RESET."); 2–7 s pins advance and grow ("Miss them, and they get worth more."); 7–11 s a pin crosses the red line, the score drains, a quick big hit; 11–15 s logo, "Free · phone browser · Tap to play".

**Shot list:**
1. A board overgrown with high-value pins close to the red line (key image, thumbnail candidate).
2. A clean strike on a fresh rack, for contrast.
3. The advance: pins slide forward, values doubling.
4. A pin breaching the red line with its red minus.
5. Knocked pins reappearing at the back.
6. The shop-counter decision: hover between two items, pick one.
7. That item firing next frame.
8. A boss entrance with its crest.
9. A winning claw grab.
10. Three big-window alley backdrops, three levels.
11. The single biggest score cascade (staged with a seed and saved state).
12. Optional: an iPhone recording of a thumb starting a throw.

**Open for the team:** the 180×300 canvas's upscale and framing; CSS animations timecut won't capture; level names do appear in the game (alley names on the boss card and level toast); log the comparison trailers by watching them.

## Sources
- https://partner.steamgames.com/doc/store/trailer?l=english
- https://www.pcgamer.com/the-art-of-making-effective-game-trailers
- https://www.pcgamer.com/the-art-of-creating-the-perfect-first-game-trailer
- https://gameworldobserver.com/2022/09/22/common-game-trailer-mistkaes-indie-developers-steam
- https://newsletter.gamediscover.co/p/game-trailers-breaking-down-a-key
- https://amara.org/subtitles/UnJN0fMK8Och/en/1/download/How%20to%20Make%20an%20Indie%20Game%20Trailer%20%20Game%20Makers%20Toolkit.en.txt
- https://gamedeveloper.com/business/the-simplest-trailer-to-make-for-your-steam-page
- https://www.gamedeveloper.com/business/finding-the-hook-for-a-game-trailer
- https://www.derek-lieu.com/blog/2021/4/25/the-game-trailer-call-to-action-end-slate
- https://www.derek-lieu.com/blog/2020/6/10/using-the-marketing-funnel-to-design-a-trailer-campaign
- https://derek-lieu-yrd2.squarespace.com/blog/2023/3/11/i-made-the-worst-firewatch-trailer-ever
- https://derek-lieu-yrd2.squarespace.com/blog/tag/trailer+editing
- https://gdcvault.com/play/1026358/Trailer-Made-What-Makes-a
- https://gamedeveloper.com/business/salvage-your-game-trailer
- https://www.gamedeveloper.com/business/video-manifold-garden-is-it-my-genre-trailer-analysis
- https://cmf-fmc.ca/?p=69818
- https://www.gamesradar.com/games/roguelike/balatro-was-a-pain-in-the-ass-to-market-but-it-started-getting-better-once-players-started-cracking-open-the-demo-so-they-could-play-forever
- https://www.thumbsticks.com/poker-pixels-and-persuasion-the-marketing-bets-behind-balatro/
- https://en.wikipedia.org/wiki/Balatro
- https://store.steampowered.com/app/2379780/Balatro/?l=english
- https://howtomarketagame.com/2019/03/18/gdc-2019-slay-the-spire-success-through-marketability/
- https://www.pcgamer.com/games/card-games/the-new-slay-the-spire-2-gameplay-trailer-reminded-me-that-slay-the-spire-2-is-out-in-early-access-next-year-hell-yeah
- https://www.youtube.com/watch?v=VV3RW5DasZY
- https://store.steampowered.com/app/4195110/_Ultrapool/
- https://www.pocketgamer.com/ultrapool/demo-hands-on/
- https://www.gamingonlinux.com/2026/06/ultrapool-brings-the-world-of-balatro-roguelikes-to-cue-sports/
- https://www.letsplayindex.com/video/dicey-dungeons-launch-trailer-substandard-bWxXGXirAD0
- https://www.avclub.com/dicey-dungeons-launch-trailer
- https://gosunoob.com/?p=129623
- https://godisageek.com/2024/12/ballionaire-release-date-announced-new-trailer-released/
- https://www.inkl.com/news/there-s-always-one-steam-next-fest-demo-that-inexplicably-takes-over-my-life-and-this-time-it-s-this-bizarre-roguelike-that-mashes-up-balatro-with-pachinko
- https://store.steampowered.com/app/1404850/Luck_be_a_Landlord/
- https://www.pocketgamer.com/luck-be-a-landlord/july-21st
- https://store.steampowered.com/app/3328100/Bowlatro/
- https://ads.tiktok.com/help/article/creative-best-practices?lang=en
- https://support.google.com/youtube/answer/15424877?hl=en
- https://reap.video/blog/short-form-video-safe-zones
- https://strikesocial.com/blog/maximize-ad-visibility-and-cut-through-the-noise-with-safe-zone-guides
- https://billo.app/blog/meta-ads-safe-zones
- https://www.androidpolice.com/why-text-message-videos-look-blurry-and-how-to-fix-problem/
- https://9to5google.com/2024/10/08/rcs-messaging-from-android-to-iphone-everything-you-can-currently-do-video/
- https://developer.apple.com/forums/thread/79813
- https://github.com/tungs/timecut
- https://dev.to/mutsuntsai/replacing-playwrights-hardcoded-vp8-encoder-a-deep-dive-into-pagescreencast-43ee
- https://support.google.com/youtube/answer/1722171?hl=en
- https://tasvideos.org/Forum/Posts/443469
- https://www.mux.com/articles/optimize-video-for-web-playback-with-ffmpeg
- https://subtitle-toolset.pages.dev/guides/subtitle-reading-speed/

Pages that could not be read: YouTube watch pages for the Balatro launch, release-date and mobile trailers, Ballionaire and Peglin (rate limit).
