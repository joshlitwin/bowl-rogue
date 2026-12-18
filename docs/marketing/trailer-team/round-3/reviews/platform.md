# Platform review of trailer v1 (trl-platform, 18 December 2026)

Measured from `marketing/trailer/v1/` (edit.py shot lists, cards.js, ffprobe, stills). Sound not heard; no real-phone test.

## v1, measured
| | Pins first | Fun cut | Loop |
|---|---|---|---|
| Length | 51.6 s | 28.8 s | 7.5 s |
| Shots | 43 (16 under 1 s) | 30 (19 under 1 s) | 7 |
| Cuts per second | 0.81 | 1.01 | 0.80 |
| Zoom jumps (close-up and wide, x2 in scale) | 14 | 7 | 6 |
| File size | 9.4 MB | 6.3 MB | 1.6 MB |

- 16:9: wide shots put the lane at x4 in a 720 px strip (about 62% of the frame empty fill); cutting to a x12 close-up is a x3 jump.
- First two seconds: three x12 close-ups (0.8–1.1 s each), no score; the first wide, readable view arrives at 3.0 s (Pins first) and 2.4 s (fun cut).
- 9:16 safe zones: the score readout (18–102 px) sits under every app's top overlay; the ball (~1520 px) and the end card's Play (~1440 px) sit in the bottom caption zone; the text card centred at 1230 px straddles the ~1250 px edge. The red line (~930 px) is fine.
- Loop seam: ends on a wide board of 8s and restarts on a close-up of a fresh rack, so it restarts rather than loops.
- End card: 0.4 s black, then the cover title, crest and a drawn Play button; no address.
- Encoding fine (H.264 yuv420p 60 fps faststart, AAC 48 kHz), but 0.9–1.8 Mbps is low for an upload master (YouTube suggests ~12 Mbps for 1080p60).
- The numbers back Josh's verdict: the problem is less the cut rate than the framing changing on almost every cut, from the first frame.

## What each placement needs
1. **Group-chat link (the main one now).** People see the link preview, not the trailer. Apple TN3156: a direct MP4 in `og:video` plays in the Messages bubble; the page at most 1 MB, each linked asset at most 10 MB. No page has `og:video` today. Clip: 6–8 s, silent, one fixed wide framing, no text, no end card, about 3 MB or less, last frame leading back into the first. 9:16 vs square in the bubble and Android previews not checked (Android probably shows og:image only; keep it text-free, 1200x630). If the file itself is sent, the fun cut's length is right and the end card needs no ask.
2. **Marketing page.** Loops 4–8 s, one framing, silent, no text, seamless, still for reduced motion. The trailer with a poster and controls, never autoplaying with sound: 9:16 on phones, 16:9 on desktop. The page's Play button is the ask.
3. **Shorts, Reels, TikTok (public bar, not now).** 1080x1920, 15–30 s. First two seconds: the wide view with the board changing. All text and the score in the band ~290–1250 px, away from the right edge. End card 2 s or less, cut straight back to the opening. Burned-in captions; assume muted. (Specs from research 03, not re-checked today.)
4. **Steam (later).** Valve: 16:9 preferred, up to 1920x1080, H.264/AAC; first two trailers show before screenshots; the first mainly gameplay with the HUD, working muted; thumbnail a 1920x1080 frame with no text. Needs a landscape layout of its own, not v1's portrait edit with bars.

## End card
Drop the drawn Play button everywhere. Title, then one line true everywhere, "Free. Plays in your browser.", held about 2 s. The tap lives in the group-chat link, the page's Play button, the post text, or Steam's buttons. Put an address on screen only once there is a short one (e.g. games.open-channel.ca).

## Still to do
Test previews (9:16 vs square, Android) on real phones; have someone listen to v1.

Sources: [Apple TN3156](https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages.md), [Steamworks trailer docs](https://partner.steamgames.com/doc/store/trailer?l=english), research 03.
