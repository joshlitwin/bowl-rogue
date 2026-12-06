# Shop feel, round 3: research, spec and three directions (6 December 2026)

For the three builders of `labs/shop-feel-<slug>/`. Read [BRIEF.md](BRIEF.md) first. This file has five parts:

1. [What the references do](#1-what-the-references-do-sourced). Sourced facts are marked **[S]**. Where a source gives no number, this file says so.
2. [The spec](#2-the-spec-one-drag-for-all-three-directions). These numbers are **our recommendation** unless marked [S].
3. [The feel checklist](#3-feel-checklist-for-the-reviewer-headless-chrome). Twenty checks a reviewer can run in headless Chrome.
4. [Why rounds 1 and 2 felt janky](#4-diagnosis-rounds-1-and-2). The evidence is code quotes plus measurements from headless Chrome.
5. [Three directions](#5-three-directions). All three share the spec and the checklist. They differ only in layout and metaphor.

The measurements were taken in headless Chrome 390x700 and 360x600 at devicePixelRatio 3, using CDP touch events. That is not an iPhone. Nothing in this repo tests real touch input, so every direction still has to be tried on a phone.

---

## 1. What the references do (sourced)

### Balatro
- **[S]** Joker card sprites are **71 x 95 px** in the 1x atlas, and the same atlas exists at 2x ([Steamodded sprite wiki](https://github-wiki-see.page/m/Pheubel/Steamodded/wiki/%5BOUTDATED%5D-Add-or-Replace-a-Sprite)). A card therefore has about 16 times the pixels of our 14 x 29 pin.
- No source found in this pass publishes Balatro's drag, hover or wobble numbers. The game's own source wasn't reachable. [Blake Crosley's design guide](https://blakecrosley.com/guides/design/balatro) has CSS like `translateY(-12px) scale(1.05)` over 0.15 s and "±3deg" rotation randomness. Those values are the guide author's illustration, **not values taken from the game**, so don't treat them as Balatro's. [80.lv](https://80.lv/articles/balatro-s-card-movements-shaders-recreated-in-unity) covers a Unity recreation (Mix and Jam) but quotes no numbers.
- **Our reading:** Balatro can tilt, wobble and scale cards because each card is a big sprite drawn through a smoothing and CRT shader, so re-sampling hides itself. Our pins are 14 px wide and drawn nearest-neighbour. At that size a few degrees of rotation or a ×1.08 scale changes which pixels show, and that reads as "blocky". **Take Balatro's responsiveness, not its wobble.**

### Ultrapool
- **[S]** Each round you earn money to spend in the store on new balls. Snacks give passives, some of which only pay out when sold. Cocktails fuse two balls ([Pocket Gamer hands-on](https://www.pocketgamer.com/ultrapool/demo-hands-on/), [Steam page](https://store.steampowered.com/app/4195110/_Ultrapool/)). No source describes its shop interaction.
- The only record we have of its shop is Josh's own recording, described in `docs/HANDOFF.md` line 37: a bar counter, balls loose on a tray with price tags, a Sell box, the rack on paper below, and a drag that moves only the ball, with no card behind it.

### Super Auto Pets
- **[S]** You level a pet by dragging a duplicate from the shop onto the same pet on your team, for 3 gold. Pets max out at level 3. A frozen shop item stays in its slot until you unfreeze or buy it, and it uses up a slot ([SAP wiki, The Basics](https://superautopets.wiki.gg/wiki/The_Basics)). Buy-and-place happens in one gesture ([Glossary](https://superautopets.wiki.gg/wiki/Glossary): "bought from the shop and placed").
- No source gives drag timings or offsets. **Lesson:** buying and placing are one drop, and a "Level up" is the same drop aimed at a copy. That's already our Place / Replace / Level up model.

### Backpack Battles (iOS)
- **[S]** Version 1.8 of the iOS app added a **"Picking Offset"** setting, which moves the held item away from the finger so the finger doesn't hide it. Players complained that fingers covered the small item stars and that a displaced item could move off screen. Rotation is done by holding the item with one finger and tapping with another ([App Store page and reviews](https://apps.apple.com/app/id6572290447)).
- **Lesson:** a lift offset isn't optional on a phone. The shipped game had to add one after launch.

### Marvel Snap
- **[S]** Apple's feature mentions "brilliantly intuitive touch controls", a 60 fps setting, and haptics when you snap ([Apple, Behind the Design](https://developer.apple.com/news/?id=sosm2p7q)). No source found gives card-drag numbers (lift, offset, drop timing). Nothing here should be taken as Marvel Snap's actual values.

### Apple Human Interface Guidelines: drag and drop ([source](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop.md))
- **[S]** "Display a drag image as soon as people drag a selection about **three points**." "It works well to create a **translucent** representation … Translucency … lets people see destinations as they pass over them."
- **[S]** You can change the drag image to help people predict the result of the drop, but "avoid … a drag image [that] is constantly and radically changing."
- **[S]** Show whether a destination can accept the item, and highlight it "only while the content is positioned above the destination". When there are several possible destinations, cue them "one at a time".
- **[S]** On an invalid drop, "the item can move back … to its source".
- **[S]** "Prefer letting people undo a drag-and-drop operation."

### react-beautiful-dnd (Atlassian): the most-copied web drag library
- **[S]** It starts a drag after **5 px** of movement (`sloppyClickThreshold = 5`, [mouse sensor](https://raw.githubusercontent.com/atlassian/react-beautiful-dnd/master/src/view/use-sensor-marshal/sensors/use-mouse-sensor.js)). On touch it waits for a **120 ms** long press. It needs that only because the page scrolls: moving earlier cancels the drag and scrolls instead ([touch sensor](https://raw.githubusercontent.com/atlassian/react-beautiful-dnd/master/src/view/use-sensor-marshal/sensors/use-touch-sensor.js)). **We have no scrolling, so we don't need the long press.**
- **[S]** Curves: `outOfTheWay: cubic-bezier(0.2, 0, 0, 1)` and `drop: cubic-bezier(.2,1,.1,1)`. Timings: items move out of the way in **0.2 s**, and drops take **0.33–0.55 s** ([animation.js](https://raw.githubusercontent.com/atlassian/react-beautiful-dnd/master/src/animation.js)).
- **[S]** Principles: avoid anything "that immediately snaps from one place to another", and avoid animations that cancel each other out ([Alex Reardon, Beautiful interactions](https://medium.com/@alexandereardon/beautiful-interactions-8f67502ccf73)).
- **Our reading:** 330–550 ms suits a list of office documents, but it's too slow for a game shop. We keep the curve and cut the duration.

### Touch latency research
- **[S]** People notice touchscreen latency as low as **2 ms**, and dragging latency as low as **6 ms** (Ng et al. 2012). Dragging performance gets worse above **25 ms**, and tapping latency is noticed above **24 ms** (Jota et al. 2013). Typical touchscreens have **50–200 ms** of end-to-end latency. All of this is summarized with citations in [Casiez et al., UIST 2017](https://core.ac.uk/download/132044515.pdf).
- **Our reading:** the phone already spends tens of ms before our code runs. Any smoothing we add (a spring, a lerp, a CSS transition) comes on top of that, so it has to be zero.

### Touch target and occlusion
- **[S]** Google recommends targets of **48 x 48 dp ≈ 9 mm**, spaced **8 dp** apart ([Android accessibility help](https://support.google.com/accessibility/android/answer/7101858?hl=en)). WCAG 2.5.8 sets a minimum of **24 x 24 CSS px**, and 2.5.5 an enhanced **44 x 44**. Apple's HIG recommends **44 pt** ([summary with links](https://specification.website/spec/accessibility/touch-target-size.md); the Apple figure is that page's summary, not checked against Apple directly).
- **[S]** For one-handed thumb use, targets should be **9.2 mm** (single taps) or **9.6 mm** (sequences of taps) (Parhi, Karlson and Bederson, [MobileHCI 2006](https://www.microsoft.com/en-us/research/?p=155150)).
- **[S]** Shift (Vogel and Baudisch, [CHI 2007](https://projects.csail.mit.edu/hci-reading/papers/chi2007-vogel.pdf)) draws its copy of the occluded area **22 mm above** the touch point, in a 26 mm callout. In their test, the occlusion threshold was fixed at 24 px.
- **[S]** iPhone 15: 1179 px wide at **460 ppi** ([Apple](https://support.apple.com/en-ng/111831)). At DPR 3 that's 393 CSS px wide, so **1 mm ≈ 6.0 CSS px** (our arithmetic). Converted: 48 dp ≈ 54 CSS px, 9.2 mm ≈ 56 CSS px, and Shift's 22 mm ≈ 133 CSS px. Shift's offset is for a magnifier, not a held object, so we use a much smaller one (see the spec).

### Safari, haptics and frame rate
- **[S]** `navigator.vibrate` is **not supported in Safari on iOS**, in any version up to 27.2 ([caniuse](https://caniuse.com/mdn-api_navigator_vibrate)). The web lab has no haptics.
- **[S]** Safari is "locked to 60fps page rendering by default". The feature flag "Prefer Page Rendering Updates near 60fps" has to be turned off to get 120 Hz ([MacRumors](https://macrumors.com/how-to/enable-smoother-120hz-browsing-in-safari/)). **Budget for 60 Hz: 16.7 ms a frame.**

### Juice and game feel
- **[S]** Swink describes game feel as real-time control: "Feedback returns just as quickly, letting me adjust and fine-tune my instructions". The point of polish is "to convey the physical properties of objects through their motion" ([Game Feel: the secret ingredient](https://www.gamedeveloper.com/design/game-feel-the-secret-ingredient), [Principles of virtual sensation](https://www.gamedeveloper.com/design/principles-of-virtual-sensation)). The millisecond thresholds the book is often quoted for couldn't be retrieved from a reachable source here, so this file doesn't use them.
- **[S]** "Juice it or lose it" (Jonasson and Purho) is about layering small feedback onto a plain game ([GDC Vault](https://gdcvault.com/play/1016789/Juice-It-or-Lose), [summary](https://roblog.co.uk/2024/03/juicy-games/)). The pages fetched don't list its techniques or give numbers.
- **[S]** Nijman's "Art of screenshake" makes 30 small changes to a shooter in about 45 minutes ([Game Developer](https://www.gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games)). The article names only two of them, both combat-specific.
- **Our reading:** juice is feedback that confirms an action. In a shop, the confirmations are: the piece is in your hand, here's where it goes, here's what it costs, and it landed. Josh has ruled out "effect clutter", so we confirm those four things and add nothing else. No screen shake.

### Pixel-art motion
- **[S]** "Non-integer scale will produce non-integer pixel positions." Rounding positions only works "if there is no scale or rotation". "Rotation that isn't based on quarter turns will supersample everything." Fractional positions cause blur or flicker ([Phaser 4 pixel art guide](https://cdn.jsdelivr.net/npm/phaser@4.2.0/docs/Phaser%204%20Pixel%20Art%20Guide/Phaser%204%20Pixel%20Art%20Guide.md)).
- **[S]** Mixels are "pixels of different sizes combined together", often caused by scaling art the wrong way ([yari-pixels, mixels](https://yari-pixels.github.io/Articles/mixels.html)).
- **Our arithmetic:** with `image-rendering:pixelated` at DPR 3, one art pixel at ×2 covers 6 device pixels. At ×2.16 (2 × 1.08, round 2's lift) it covers 6.48, so columns come out 6 or 7 device pixels wide, varying from one column to the next and shifting as the piece moves. That's the "weird and blocky" look.

### The game itself ("our game")
All of this is read from `labs/advancing-ten-pin/index.html`. Don't edit that file.
- **Pixel scale:** `const ART=2; // one art pixel is 2 CSS pixels, as on the lane` (line 3228). Canvases are sized in art pixels and shown at 2x (`fitArt`, line 3234).
- **The rack in the shop** is a canvas (`paintMap`, line 3383):
  - `drawFloor`: perspective boards 11 art px wide, vanishing point at −1.15 × H, 1 px seams, the occasional grain line.
  - `floorShadow`: a dithered ellipse under each pin.
  - `floorRing`: a 1-art-px ellipse. It's dashed (24 segments, marching every 450 ms) for Place / Replace, and solid `#ffd866` with a `#3b261c` edge for Level up.
  - Level pips are 2x2 gold squares, and there's a 9x9 pixel up-arrow.
  - Perspective is done by **re-drawing each pin at a different art height** with `bigPin(ph, …)`, never by scaling. Measured `ph` per row: **21–27 art px at 390x700, 15–20 at 360x600**.
- **Floor palette** (`FLOORS.rec`): hi `#f0cf86`, base `#dba552`, mid `#d39c4e`, seam `#b97a36`, shadow `#a8662e`, ring `#d83a2a`, select `#2a160e`. `night`, `computer` and `arrival` each have their own set (line 3229 on), and so do the `body[data-stage=…]` variables (lines 59–104). This is how the per-alley reskin will work.
- **UI palette** (`:root`): ink `#1d100a`, panel `#3a2016`, chalk `#f3e2b8`, dim `#c9a878`, accent `#d86a28`, go `#d83a2a`, paper-ink `#2a160e`, paper-dim `#7a4a2c`, coin `#ffd866`, made `#58a878`, mu `#ff8a4a`. Deck `#c98f52` / `#b47a40`, tag `#d83a2a` on `#fff8e8` (line 264).
- **Motion is stepped.** The game uses `steps()` 20 times and plain eases 10 times. Examples: `.chip.bump{animation:bump .35s steps(4)}` (a 4 px hop), `bob .7s steps(3) infinite`, `fly 1.6s steps(12)`, `nudge .4s steps(6)`. Round 2 used smooth `ease-out` and `ease-in-out` everywhere.
- **Type:** Fugaz One 400 for headings, buttons and names, never bold. Jost 500 for numbers (tabular), Jost 400/700 for rules.
- **Don't copy the game's own shop drag** (`sdragMove`, line 3553). It scales the card canvas by ×0.72, writes unrounded `left/top`, and parks the ghost 15% below the finger, so it breaks the rules below too.

**Blocked during research:** these pages needed approval and nobody was there to give it: `m3.material.io/foundations/interaction/gestures`, the HTML version of Apple's HIG page (the `.md` version was read instead), and `sites.ualberta.ca/~wfb/publications/C-2014-GI-Latency.pdf`. Material's drag guidance is therefore missing. The 48 dp figure above comes from Google's Android accessibility help instead.

---

## 2. The spec: one drag for all three directions

Everything here is **our recommendation** unless marked [S]. "px" means CSS px. "Art px" is one pixel of the sprite.

### 2.1 Sizes (whole-number scales only)

| Piece | Sprite in `art-lab.json` | Shop, rack and in hand at 390x700 | At 360x600 |
|---|---|---|---|
| Pin (with bands baked in) | `pin["<kind>\|<powers>"]`, **14 x 29** | **×3 = 42 x 87** | ×3 = 42 x 87 |
| Power ring | `band[k]`, 24 x 20 | ×3 = 72 x 60 | ×2 = 48 x 40 |
| Ball | `ball[k]`, 21 x 21 | ×3 = 63 x 63 | ×2 = 42 x 42 |
| Gear | `gear.net`, 26 x 26 | ×3 = 78 x 78 | ×2 = 52 x 52 |

- **One sprite and one scale per pin everywhere: shop, hand and rack.** Don't use the `|big` sprite (18 x 46). It's a different rasterization, so the pin would change shape when it lands.
- **The rack is flat in pin size:** every row uses the same ×3 sprite. Perspective can live in the floor drawing only. Re-drawing pins per row, as the game does, would mean copying `bigPin` into your lab. That's allowed, since labs are copies, but it's extra risk and not required.
- **Rack geometry:**
  - Back row: 4 pins at an x pitch of **72 px**, so the row is 258 px wide.
  - Row pitch: **44 px** at a viewport height of 660 or more, **36 px** below that.
  - Rack height = 87 + 3 × pitch + about 14 px for shadows: **233 px** at 390x700, **207 px** at 360x600.
- **Readability floor:**
  - No pin is ever drawn under ×3 (87 px tall). At ×3 a power band is 3 art px tall, which is 9 px on screen. In round 2 it was 4–6 px, too small to read.
  - No other piece is drawn under ×2 (40 px), and no sprite under 40 px anywhere.
  - Price text: Jost 700, at least 13 px. Drop labels: Jost 700 at 14 px, with the verb allowed in Fugaz One.
- **Known gap:** `art-lab.json` has every one- and two-power combination, but only one three-power pin (`runner|quick,head,spark`). A third power falls back to showing two (`pinArt` in the round 2 template). Keep that fallback and log it. Don't fake a third band.

### 2.2 Pickup
- **Press (pointerdown on a piece), same frame:** the piece rises **1 art px** (3 px at ×3) and nothing else changes. This shows the press registered. Call `setPointerCapture`.
- **Slop:** **6 px** of movement turns the press into a drag. Releasing before that is a **tap**, which opens the piece's info card. That's what Josh asked for after moving pins by accident with taps. For comparison: Apple about 3 pt [S], react-beautiful-dnd 5 px [S], the game 10 px.
- **No hold timer.** Nothing scrolls, so nothing competes with the drag. react-beautiful-dnd needs its 120 ms only because its pages scroll [S].
- **Lift:** when slop is crossed, the piece in hand appears at its rest position and reaches the follow position in **48 ms** (3 frames, `cubic-bezier(0.2,0,0,1)`), rounded to whole px each frame. From then on it follows 1:1. That 48 ms is the only time the piece isn't exactly under the finger. It exists so the piece doesn't teleport by the size of the lift offset.
- **The home slot** shows an empty marker: a 1-art-px dashed floor ellipse (`floorRing` style) where the piece stood. The slot keeps its price tag, dimmed to 40%.

### 2.3 Follow
- **1:1 with zero easing.** No spring, lerp or `requestAnimationFrame` smoothing, and no CSS transition on the held element's transform. Write `transform: translate(Xpx,Ypx)` **inside the pointermove handler**, with X and Y rounded to whole px.
- **Lift offset:** the piece's **hotspot** is its base for pins and its centre for rings, balls and gear. It sits at **(pointer.x, pointer.y − 36 px)**, about 6 mm above the touch point, so a ×3 pin spans 36–123 px above the finger. Nothing in the piece is ever under the thumb's contact point. Backpack Battles had to add this after launch [S]. Shift uses 22 mm for a callout [S], so 6 mm for a small object is our call. Expose `?lift=` (default 36) so Josh can tune it from the URL.
- **The hotspot is what drops.** Hit testing uses the hotspot, never the finger. What you see is what lands.
- **Drag opacity:** **0.7** while held, as Josh asked and as Apple's guidance supports [S]. The piece is fully opaque again on landing.
- **No scale change on lift.** The only whole-number step up from ×3 is ×4, which is 33% bigger and hides the rack. "Lifted" is shown by the 1-art-px rise and the shadow below.
- **Shadow = landing marker.** A pixel-drawn dithered ellipse, like the game's `floorShadow`, sits **at the hotspot**. It's as wide as the sprite plus 2 art px, 3 art px tall, in the floor's `sh` colour. Don't use a CSS `filter:drop-shadow`: it's blurry and repaints every frame. The shadow is where the piece will land, and it's never under the finger, which is 36 px lower.
- **No rotation, tilt, wobble or swing, ever.**

### 2.4 Targets, catch area and preview
- **Choosing a target:** the nearest valid spot to the hotspot, measured as `d = hypot(dx, dy × 1.5)`, accepted while **d ≤ 54 px**. Rows are closer together than columns, which is why dy is weighted. Spot points:
  - Pins and rack pins: the target pin's base.
  - Rings: the target pin's band area, about 48 px above its base at ×3.
  - Balls and gear: anywhere inside the rack's rectangle counts as the ball or gear slot.
  - Sell: anywhere inside the Sell zone's rectangle plus 8 px all round.
- **Hysteresis:** keep the current target until another spot is **8 px closer**. This stops the target flickering on borders.
- **Target sizes:** each spot's catch area is at least 72 x 66 px at 390x700 and 72 x 54 at 360x600. That's above the 48 dp ≈ 54 px [S] and 44 pt [S] marks. Sell is at least **64 x 48**. Gutters, where a direction uses them, are 24 px wide on screen but catch 48 px from the screen edge.
- **The piece in hand never jumps to the target.** It stays 1:1 on the finger. This is the single biggest fix from round 2.
- **What the target shows, on the frame the target changes, with no fade-in:**
  - **Place / Replace (pin):** the target spot's floor ring turns solid in `ring` red (`#d83a2a` on wood), 1 art px thick. It's drawn **above** all pins so the back row's ring isn't hidden by the front row. The pin it would replace drops to **50%** opacity, showing through the translucent piece in hand.
  - **Level up:** a solid gold ring `#ffd866` with a `#3b261c` edge, as in the game. The target pin keeps full opacity and shows its **next pip** as a hollow gold square.
  - **Fit (power):** the target pin's sprite swaps to its sprite with the new band (`pin[kind|powers+new]`). That's a preview of the result [S Apple]. The ring is red, or gold if it's the third slot.
  - **Swap (rack pin onto rack pin):** the other pin steps to the held pin's empty home. That's **100 ms**, 2 steps of 1 art px each, positions rounded, like `outOfTheWay` [S] but faster. It steps back if the target changes.
  - **Move (ring onto another pin):** same as Fit.
  - **Sell:** the Sell zone's border turns gold and the zone shows `+$n`.
  - **Can't afford:** a dashed ring in `dim`, the label's price struck through and red, and nothing previewed. The full pin gets the label "Full".
- **Label:** one chip with the verb and the price.
  - Verbs: **Place · $6**, **Replace · $6**, **Level up · $6** (gold chip), **Fit · $5**, **Move · $1**, **Swap**, **Sell · +$3**.
  - Balls and gear use the same verbs: **Place · $6** into an empty slot, **Replace · $6** over the ball you own. That keeps Josh's vocabulary and drops round 2's "Buy", which wasn't on his list. Flag this to him.
  - Shown on the same frame as the ring. Hidden when there's no target.
  - **It must never sit under the finger (the 36 px band below the hotspot) or cover the target ring.** Each direction places it differently (section 5).

### 2.5 Drop
- **Valid drop: commit at once.** Buying happens on release. That's the move Josh already likes.
  - **Settle:** the piece travels from the hotspot to the spot point over `clamp(60 + 0.4·d, 80, 140)` ms, where d is in px. For a pin that's **≤ 120 ms**, since d ≤ 54. Curve `cubic-bezier(0.2,0,0,1)` [S, rbd's outOfTheWay curve; using it here is our choice].
  - Run the settle as a JS rAF tween with **positions rounded every frame**, not as a CSS transition. Opacity jumps from 0.7 to 1 on the last frame, not as a fade.
  - At the end of the settle, the piece **is** the rack sprite: one element is swapped for the other with no cross-fade. The replaced pin disappears on the same frame.
- **After commit:**
  - The cash chip does the game's `bump .35s steps(4)` and shows `−$6` with the game's `fly` steps animation.
  - The target ring stays solid for **2 steps of 100 ms**, then goes away.
  - Level up: the new pip fills, and the gold ring does `steps(2)` twice (200 ms).
  - No particles, dust or shake.
- **Undo:** the Undo button is live **until the next commit or until leaving the shop**, with no timer. Round 2's 5-second timer makes Undo vanish while you're still looking. Undo restores the whole state, including cash and the shop slot.
- **Invalid or no target: return home** over `clamp(100 + 0.3·d, 120, 220)` ms, same curve and rounding, back to the exact rest pixel [S Apple: "move back … to its source"]. When the reason is money, the cash chip turns `go` red for 2 steps (200 ms). Nothing else happens.
- **pointercancel** (iOS edge gestures, a call coming in): same as an invalid drop.

### 2.6 Haptics
- **None.** `navigator.vibrate` doesn't exist in iOS Safari [S]. Don't fake haptics with screen shake. Leave a hook (`buzz('target'|'commit'|'deny')`) that does nothing, in case of a native wrapper later.

### 2.7 Pixel-art rules
1. Sprites are only ever drawn at **×2 or ×3**, the same on both axes. Set the `<img>` or `<canvas>` CSS size to natural × N. **Never use `scale()` on a sprite or on anything that contains one.** That covers the piece in hand, rack, shop, card, settle and return.
2. `image-rendering:pixelated` on every sprite and canvas. Canvases have a backing store in art px and a CSS size of art × N, as `fitArt` does.
3. **At rest**, every sprite's left and top are whole CSS px (so whole device px at DPR 2 and 3), preferably on the art grid (multiples of N). Centre with `Math.round(x − w/2)`, never `translateX(-50%)` on an element whose width can be odd.
4. **While moving**, positions are rounded to whole px every frame, during follow, lift, settle, return and swap. No sub-pixel position on a sprite at any time.
5. **No rotation or skew** of any sprite or its container, ever. That includes price tags that hang beside a sprite: round 2 tilted them ±4°, and they should be straight.
6. **No CSS filters on sprites** (`drop-shadow`, `brightness`, `blur`). Draw shadows, rings and flashes as pixels.
7. **Idle motion is stepped**, like the game. The level-up arrow bobs `.7s steps(3)` in whole art px. It doesn't do round 2's smooth `ease-in-out` over 3 px.
8. Floors, shelves and boards are drawn in art px on a canvas (copy the `drawFloor` idea), not as CSS gradients whose stripes fall on any CSS px.

### 2.8 Frame budget
- 60 Hz in Safari by default [S], so **16.7 ms** a frame. The pointermove handler takes **≤ 2 ms**.
- **No layout reads in pointermove.** Cache every spot's point and every zone's rectangle **at lift**, and again on resize. Round 2 ran `querySelectorAll` plus 10 `getBoundingClientRect` on every move.
- Per move: one transform write for the piece in hand, one for its shadow, and at most one repaint of the ring or preview layer, **only when the target changes**.
- The static rack floor is drawn once into a canvas. Use `will-change:transform` on the piece in hand and its shadow only.

### 2.9 Tap, cards, rings
- A tap on a shop or rack piece opens its info card, as in round 2. The card's rings are shown at ×2.
- Dragging a ring out of a pin's card is **Move** (onto another pin) or **Sell** (onto the Sell zone), using the same drag, label and rules. Every page keeps **Pick**, **Not this** with a one-tap reason picker, and a **Results log** with **Copy**.
- Log every drag as one line: kind, from, to or "back", label, milliseconds held, how many times the target changed, and whether it was cancelled. Josh pastes the logs back.
- Support `?look=rec|night|computer|arrival`, which swaps in the game's `FLOORS` set and `data-stage` variables. That gets the per-alley reskin started.

---

## 3. Feel checklist for the reviewer (headless Chrome)

Setup:
- Puppeteer at `/opt/npm-tools/node_modules/puppeteer`, Chrome at `/usr/bin/google-chrome`, `--no-sandbox`.
- Viewport 390x700 and 360x600, `deviceScaleFactor:3`, `hasTouch:true`.
- Block https and inject @fontsource fonts (see BRIEF).
- Drive drags with CDP `Input.dispatchTouchEvent`. Chrome lines touchmove up with animation frames, so "same frame" below means **read after the dispatch resolves plus one `requestAnimationFrame`**.
- Each direction should expose `window.__sf` with: state `S`, `held()` (the piece-in-hand element or null), `spots()` (cached spot points), `target()` (current target and label), and `t` (timestamps of the last settle or return, start and end).

1. **Follow:** along a 40-step diagonal drag from a shop pin to a rack spot, from 48 ms after the lift onward, the held element's hotspot is within **1 px** of `(pointer.x, pointer.y − lift)` at every sample. Report the maximum error.
2. **No easing on the held piece:** at every sample, `getComputedStyle(held).transitionDuration === '0s'` and `held.getAnimations().length === 0`.
3. **Whole-number scales:** for every visible `img`/`canvas` sprite, including the held piece, `rect.width / naturalWidth` and `rect.height / naturalHeight` are equal and in **{2, 3}** (±0.001). For a canvas, use `rect / canvas.width`.
4. **Whole pixels at rest:** after layout settles, every sprite's `rect.left × dpr` and `rect.top × dpr` are integers (±0.01). Run this at 390x700 and 360x600, before and after one drop of each kind.
5. **Whole pixels in motion:** at every rAF sample during follow, settle and return, the held piece's rect left and top are whole CSS px.
6. **No rotation, skew or scale:** for the held piece, every sprite, and their ancestors up to `body`, the computed `transform` matrix has b = c = 0 and a = d = 1.
7. **No filters on sprites:** computed `filter` is `none` on every sprite, the held piece and its shadow.
8. **Preview within one frame:** the frame after the move that brings the hotspot within 54 px of a valid spot, `target()` is that spot, the label element is visible with the right text, and the ring or preview is drawn.
9. **Labels:** each of these scenarios gives exactly this text:
   - pin onto a plain pin: `Place · $N`
   - pin onto a pin of another kind: `Replace · $N`
   - pin onto a copy at L1 or L2: `Level up · $N`
   - power onto a pin with fewer than 3 powers: `Fit · $N`
   - ring from a card onto another pin: `Move · $N`
   - rack pin onto rack pin: `Swap`
   - ring onto the Sell zone: `Sell · +$N`
   - ball onto an empty slot / over an owned ball: `Place · $N` / `Replace · $N`
10. **Label placement:** while a target is shown, the label's rect doesn't overlap the 44 x 36 px box centred on the touch point, and doesn't overlap the target ring's box.
11. **Hysteresis:** moving the hotspot back and forth by ±4 px across the midpoint between two neighbouring spots changes `target()` at most once.
12. **Settle time:** for every pin, power and swap drop, the time from the touch end to the held piece being removed with the rack sprite showing is **≤ 120 ms**. Read it from rAF timestamps. For balls and gear the limit is ≤ 140 ms.
13. **Return:** dropping on no target, or with too little money, brings the piece back to its exact rest rect (0 px error) within **≤ 220 ms**. State, cash and the log purchase count are unchanged.
14. **Tap vs drag:** moving ≤ 5 px then releasing opens the info card and buys nothing. Moving 7 px starts a drag (`held()` is not null).
15. **Undo:** after each drop kind, Undo restores `JSON.stringify(S)` exactly. Undo stays enabled 10 s after a drop and disables only after the next commit.
16. **No scrolling:** at 390x700 and 360x600, `scrollHeight ≤ innerHeight` and `scrollWidth ≤ innerWidth` before, during and after a drag. `scrollY` stays 0.
17. **Readable sizes:** the smallest pin sprite on screen is **≥ 87 px** tall at both sizes. Every ring, ball and gear sprite is **≥ 40 px** on its shorter side. Every price and label is ≥ 13 px.
18. **Same pin in shop, hand and rack:** a dragged pin's held sprite and its rack sprite after landing have the same `naturalWidth` and `naturalHeight` (14 x 29) and the same scale (3).
19. **Frame budget:** with `Element.prototype.getBoundingClientRect` and `getComputedStyle` wrapped in counters after the lift, **0 calls** happen inside pointermove across a 40-step drag. Each pointermove handler takes ≤ 2 ms (`performance.now` around it).
20. **The game's look:** label font-family starts with `Jost` and headings with `Fugaz One`. `--accent`, `--coin`, `--panel` and `--ink` equal the game's values. `?look=night` changes the floor colours to `FLOORS.night`. **Pick**, **Not this** (with reasons) and **Copy log** are present.

Also, by eye, at both sizes: screenshots of the shop at rest, mid-drag over Replace and over Level up, and one frame after landing. Note on every report that this was not checked with real touch on an iPhone.

---

## 4. Diagnosis: rounds 1 and 2

Round 2 is `tools/shop-feel/lab.tpl.html`, built into `labs/shop-feel/index.html`. Round 1 is `git show c77647e:tools/shop-feel/lab.tpl.html`. Measurements come from headless Chrome at DPR 3.

### "Too floaty or laggy"
**Round 2. The magnet slides the piece away from the finger with a CSS transition:**
```css
#ghost.snap{transition:transform .09s ease-out}          /* line 92 */
```
```js
if(t&&t.ax!=null)place(t.ax,t.ay,true);else place(e.clientX,e.clientY-12,false);   // line 205
```
- Whenever a target exists, the piece is moved to the target, not to the finger. Each change of target restarts a 90 ms slide.
- The catch radius is `Math.max(34,r.height*.75)` (line 216), which is 43.5 px for a 58 px pin, with x weighted by 1.15. Pins sit about 66 px apart in a row and rows 46 px apart, so **the whole rack is a snap zone**. Over the rack, the piece hops from spot to spot instead of following.
- **Measured** (a 20-step touch drag from a shop pin to the front pin):
  - The piece's centre trailed the finger by up to **37 px horizontally**.
  - Mid-slide, its base was up to **67 px above** the finger.
  - After the finger stopped, it took **4 frames** to arrive: x 162.9 → 170.4 → 176.2 → 179.5 → 179.9.

**Round 1. A spring follow, so lag is built in:**
```js
const FEELS={springy:{k:520,z:.42,tilt:.055,lift:1.22,back:380},tight:{k:2200,z:1,tilt:.02,lift:1.12,back:1400}};   // line 208
```
- Springy: ω = √520 ≈ 22.8 rad/s with ζ = 0.42. That's about **23% overshoot** and roughly 0.4 s to settle. At constant speed it trails by 2ζ/ω ≈ **37 ms**, which is 37 px at 1000 px/s.
- "Tight" is critically damped (ζ = 1, ω ≈ 46.9) and trails by **43 ms**, more than Springy.
- Both are above the 25 ms where dragging performance starts to suffer [S Jota 2013], and that's on top of the phone's own latency. The magnet (`d.mag`, line 234) also pulls the spring target to the spot.

### "Swinging and tilting" (round 1)
```js
const ta=Math.max(-28,Math.min(28,-D.vx*F.tilt));D.va+=((ta-D.a)*300-D.va*18)*dt;D.a+=D.va*dt;   // line 251
```
- Tilt comes from horizontal speed, clamped to ±28°, and is driven by its own spring (k 300, c 18, ζ ≈ 0.52), so it overshoots. **Measured: −30.7°** during a diagonal drag.
- Replaced pins fly off with `rotate(-25deg)` (line 268) and `rotate(-30deg)` (line 310). The card pops in with `scale(.6) rotate(-4deg)` and an overshooting `cubic-bezier(.2,1.6,.4,1)` (lines 81–82).
- Round 2 removed the tilt, but kept its magnet slide (above).

### "Hard to tell where it lands"
**Round 2:**
- **The piece parks above the pin, not on it.** It's placed at `ay:r.top-4` (lines 218–219), so its base is 4 px above the target pin's **head**. Measured: the target pin spans y 566–624, and the held piece came to rest with its bottom at y ≈ 564, after passing through 528 mid-slide. The piece floats a full pin height (58 px) above its spot, which is over the row behind (row pitch about 46 px). For a back-row target, it sits over the shop.
- **The hit point isn't the thing you're looking at.** `target(e.clientX,e.clientY)` tests the finger, while the piece is drawn with its base 12 px above the finger (`e.clientY-12`) and is 58 px tall. The point you watch and the point that decides are about 41 px apart.
- **The landing happens in the wrong place.** On drop, the piece fades out *up there* (`#ghost.land{transition:transform .12s ease-out,opacity .16s .06s;opacity:0}`, line 94). Meanwhile `render()` rebuilds the rack instantly and the real pin flashes with `filter:brightness(2.2)` (line 77) a pin's height lower.
- The target marker is a CSS `box-shadow` ring on a 30 x 10 base (lines 72–75) and is hidden behind the pins in front of it.

**Round 1:** the piece was magnetised to `best.p.y-pe._h-4` (line 234), the same "above the pin" spot, while springing and tilting. The spot marker scaled 1.5× (`.spot.over{transform:scale(1.5)}`, line 40).

### "Doesn't feel like our game"
- **Round 1:**
  - Not the game's palette: `--pink:#ff5fa2`, `--cyan:#53e0f0`, `--wall:#241526` (line 13), a pink neon "PRO SHOP" sign tilted −3° (line 23), cyan cash chip and League button, a velvet case.
  - A CSS trapezoid deck with CSS stripes.
- **Round 2** used the game's colours and fonts, but:
  - The rack is **CSS stripes** (`repeating-linear-gradient(90deg,var(--wood1) 0 8px,…)`, line 69), not the game's pixel perspective floor with seams, dithered shadows and 1-px rings.
  - All motion is smooth `ease-out` and `ease-in-out`, while the game's motion is `steps()`.
  - Price tags are rotated ±4° (line 59).
  - "Counter tray" is a red felt radial gradient (line 63).
- The game's own look, to borrow from, is in section 1.

### "Pieces too small to read"
- **Round 2:**
  - Every pin in the rack and in Card rows is the 14 x 29 sprite at ×2, which is **28 x 58 px**. Measured at both 390x700 and 360x600.
  - The power bands baked into those pins are 2–3 art px, so **4–6 px** on screen.
  - Rings are 48 x 40, balls 36 x 36.
- **Round 1:** rack pins were scaled by `s*.82*(1-r*.1)` (line 176). Measured scales were 1.148–1.64 at 390x700 and **0.984** at 360x600, meaning pins drawn *below* 1:1. Scale `s=Math.min(2,H/350,W/195)` (line 158) is 1.714 at 360x600.

### "Animation weird and blocky, pins render off"
Non-integer scales and sub-pixel positions on nearest-neighbour art produce uneven pixel columns that shift as the piece moves.

**Round 2:**
- The piece in hand is drawn at **`scale(1.08)`** (line 202): 28 x 58 becomes **30.24 x 62.64 px**. On drop it tweens `scale(1.08)` → `scale(1)` over 120 ms (`G.style.transform.replace('scale(1.08)','scale(1)')`, line 243). The return-home tween does the same (line 209).
- **Balls:** 21 x 21 drawn at `36px` = **×1.714** (lines 168, 177, 183).
- **Gear:** 26 x 26 drawn at `44x36` = **×1.69 by ×1.38**, squashed out of shape (lines 169, 177, 183).
- **Level arrow:** an 11 x 12 SVG at 20 x 22 (**×1.82**), bobbing smoothly by 3 px (`@keyframes bob{50%{translate:0 -3px}}` with `ease-in-out`, lines 42–43).
- **Two sprites for one pin:**
  - Open shelves and Counter tray use the `big` sprite at 390x700 (`shopPin:H>=660?['big',2]`, line 160), giving **36 x 92**.
  - The rack uses the small sprite, giving **28 x 58**.
  - These are different rasterizations with different proportions (0.39 against 0.48 width to height), so the pin changes shape when it lands.
- **Sub-pixel rows:** in Card rows, measured shop sprites sit **0.28 CSS px** off the device-pixel grid vertically (y fraction 0.84 at DPR 3).

**Round 1:**
- Positions are never rounded: `translate(${x-e._w/2}px,…)` in `put` (line 188). Measured `translate(104.816px, 121.292px) rotate(-0.59deg) scale(1.10)`.
- The lift scale eases continuously toward 1.22.
- Bands are drawn at ×1.12–×3.4.
- Shop pins (40 px sprite) and rack pins (scaled 40 px sprite) are both at non-integer scales.

### Top five causes of round 2's jank
1. **The magnet with a 90 ms CSS transition** pulls the piece off the finger. The catch zone covers the whole rack, so the piece hops between spots and trails by up to 37 px or 4 frames. Floaty and laggy.
2. **The piece parks a pin's height above its target** (`ay:r.top-4`) and lands there, while the real pin flashes 58 px lower. You can't tell where it lands.
3. **Hit testing uses the finger, not the piece**, and the two are about 41 px apart.
4. **Non-integer scales on pixel art:** ×1.08 lift, a 1.08 → 1 scale tween on drop and return, balls ×1.714, gear ×1.69 by ×1.38, and a smooth sub-pixel bob. Weird, blocky, pins render off.
5. **One pin, two sprites** (36 x 92 in the shop, 28 x 58 in the rack), on a CSS-stripe rack, with smooth easing instead of the game's stepped motion. Pins render off, and it doesn't feel like our game. A minor extra: every pointermove reads ten `getBoundingClientRect`s.

---

## 5. Three directions

All three follow sections 2 and 3 exactly: the same drag, hit testing, sizes, timings and labels. They differ in layout, metaphor, how the shop and the rack relate, and where the label shows. The sketches are at **390x700**. Notes for 360x600 follow each one.

### 5.1 Pro-Shop Wall: `labs/shop-feel-pro-wall/`
**Pitch:** the alley's pro shop as a wall of pixel-wood shelves above your pin deck.
- There are no cards: pieces stand on the planks with paper tags at their feet, as Ultrapool's counter does, but drawn in art px with the game's floor and deck palette.
- The rack below is the game's own perspective pin deck: `drawFloor`, `floorShadow` and `floorRing` copied in, with ×3 pins.
- You drag down from shelf to deck.
- It's the closest of the three to the game's current shop order (offers above, rack below), so it tests "the drag done right" with the least relearning.

```
390 x 700                                   x 8..382 (374 wide)
y   8 ┌──────────────────────────────────────────────┐
      │ 120 / 115   Won +$9               [ $25 ]    │ header 40 (Jost 20 / chip 22)
y  48 └──────────────────────────────────────────────┘
y  54 ┌─ wall: pixel boards, alley wall colour ──────┐ wall 351
      │     ▲            ▲            ▲               │ pins ×3 42x87, x 98/195/292
      │     █            █            █               │
y 166 │═════╧════════════╧════════════╧══════════════│ plank 8 (deck/deck-line)
      │   [$6]         [$4]         [$4]              │ tags 22 (Jost 700 13, tag/tag-ink)
y 200 │   ◯◯        ◯◯        ◯◯                      │ rings ×3 72x60, pitch 120
y 268 │═══════════════════════════════════════════════│ plank 8
      │   [$5]      [$5]      [$3]                    │ tags 22
y 302 │   ●      ●      ⌂⌂              ┌────────┐   │ balls ×3 63, gear ×3 78
y 383 │═══════════════════════════════  │  SELL  │   │ plank 8;  Sell slot 72x56
      │   [$6]   [$5]   [$5]            └────────┘   │ tags 22
y 405 └──────────────────────────────────────────────┘
y 411 ┌─ pin deck (game floor, FLOORS[look]) ────────┐ rack 233
      │        ▲      ▲      ▲      ▲                 │ back row, x pitch 72, ×3 pins
      │           ▲      ▲      ▲                     │ row pitch 44
      │              ▲      ▲                         │
      │                 ▲                             │ front pin base y ≈ 630
y 644 └──────────────────────────────────────────────┘
y 650 [Log] [Undo] [Reroll $2] [League game ▶]          footer 48
y 698
```
- **360x600:** the rack shrinks to 207 (row pitch 36). The power, ball and gear shelves merge into one shelf at ×2 (pitch 56), and the wall becomes 191 tall. Pins stay ×3.
- **Drop label:** the piece's **own paper tag travels with it**. It hangs beside the held piece's head, on the side towards the screen centre, 6 px from the sprite. Over a target its text becomes the label: "Replace · $6" on cream, "Level up · $6" on a gold tag, "Place · ~~$6~~" in red when you can't afford it. Rack pins and rings get a plain tag for "Swap", "Move · $1" and "Sell · +$3".
- **The game shows up as:** the deck is literally the game's floor and rings. Shelves and planks use `--deck` / `--deck-line`, and tags use `--tag` / `--tag-ink`. `?look=night` turns the wall and deck navy with pink tags.
- **Risky because:**
  - It's the shape round 1 had (a pro-shop counter). It may again read as "a shop page" rather than "our alley".
  - Three shelves of horizontal planks above a wooden deck could look busy. Keep the wall darker than the deck.
  - The tag riding beside the piece can cover a neighbouring back-row pin. Check it at x = 8 and x = 382.

### 5.2 Up the Lane: `labs/shop-feel-up-the-lane/`
**Pitch:** the whole screen is the lane, seen as in the game's lane camera.
- Your ten pins stand **at the far end (top)**, where the game shows them.
- The shop sits **on the approach at the bottom**, in thumb reach: the pins for sale on the approach boards, the powers, and the ball return holding the balls.
- You drag **up the lane**. Because the lift offset is upward, the piece always leads the finger and the finger never covers the rack.
- The **gutters are the Sell zones**.
- It's the most "our game" of the three, and it inverts the current shop.

```
390 x 700
y   8 [ 120 / 115   Won +$9                 $25 ]       header 40
y  54 ▓▓▓▓▓▓▓▓▓▓▓ pit / masking 6 (ink) ▓▓▓▓▓▓▓▓▓▓▓▓▓▓
y  60 ┌──┬────────────────────────────────────────┬──┐
      │G │  pin deck: game floor, perspective      │G │ deck 233 (x 32..358)
      │U │      ▲     ▲     ▲     ▲                │U │ ×3 pins, x pitch 72
      │T │         ▲     ▲     ▲                   │T │ row pitch 44
      │T │            ▲     ▲                      │T │
      │E │               ▲                         │E │ front base y ≈ 279
y 293 │R │  lane boards + the game's arrow dots    │R │ runway 54
      │24│   ·    ·    ·    ·    ·                │24│ gutters 24 drawn, 48 hit
y 347 ├──┴───────── foul line (go red, 2) ─────────┴──┤
      │ ⌂⌂      ▲        ▲        ▲                  │ approach row 1: gear ×3 78,
      │ [$5]    █        █        █                  │ pins ×3 42x87 pitch 72
y 474 │        [$6]     [$4]     [$4]                │ tags 22 at the feet
      │  ◯◯     ◯◯     ◯◯       ┌ ball return ┐       │ row 2: rings ×3 72x60
      │ [$5]   [$5]   [$3]      │  ●      ●   │       │ balls ×3 63 on the hood
y 644 └─────────────────────────┴─[$6]──[$5]─┴───────┘
y 650 [Log] [Undo] [Reroll $2] [League game ▶]           footer 48
```
- **360x600:** deck 207 (row pitch 36), runway 24. Rings, balls and gear go to ×2 in one approach row. Pins stay ×3.
- **Owned ball and gear:** the owned ball sits on the foul line at the right, and owned gear at the left.
- **Drop label:** painted **on the lane beside the target**, as a cream floor plate with a 1-art-px leader to the ring. It sits at the target's base height on the side away from the screen edge. It never covers the piece (which is above the base) or the finger (which is below). Gold plate for Level up. When a sellable piece is held, both gutters show "Sell · +$3" plates at their top end.
- **The game shows up as:** it *is* the lane. Same boards, perspective, arrow dots and foul line, and `?look=` swaps the whole lane. It also answers "let's make this a fun place to bowl": the shop happens on the alley.
- **Risky because:**
  - Reaching the top-third rack with one thumb. Rack moves and swaps happen up there.
  - The current game shop has the rack below, so muscle memory flips.
  - The gutters are narrow on screen. Their 48 px catch area takes edge-of-screen room from the deck.
  - Dragging up past other shop pieces must not light them as targets.

### 5.3 Pinsetter: `labs/shop-feel-pinsetter/`
**Pitch:** the shop is the alley's machine.
- Pins for sale hang in the **pinsetter's cradles** under a lit masking hood that carries the alley's sign. Powers ride on the **sweep bar** below.
- Your rack is the **pin deck** under the machine, with the near lane running down to the **ball return**. The ball return holds the balls and gear for sale, and its hood mouth is **Sell**.
- You set pins the way the machine does: down from the cradle onto a spot.
- This is the direction where items "move dynamically". On Reroll, the cradles cycle and new pins step down into them (`steps(4)`, 240 ms, whole art px). Nothing moves on its own otherwise.

```
390 x 700
y   8 [ 120 / 115   Won +$9                 $25 ]       header 40
y  54 ┌───── masking hood: alley sign (accent) ──────┐
      │  ┌─────────────────────────────────────────┐ │ readout 22: the drop label
      │  │        Replace · $6                     │ │ (Fugaz verb, Jost price)
      │  └─────────────────────────────────────────┘ │
      │     ┃▲┃          ┃▲┃          ┃▲┃            │ cradles: pins ×3 42x87
      │     ┃█┃          ┃█┃          ┃█┃            │ pitch 98
y 198 │    [$6]         [$4]         [$4]            │ price plates 20
y 222 ├═══ sweep bar ═════════════════════════════════┤
      │   ◯◯ [$5]     ◯◯ [$5]     ◯◯ [$3]             │ rings ×3 72x60 + plates
y 294 ├▓▓▓▓▓▓▓▓▓▓▓▓▓ pit edge 6 ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓┤
y 300 │  pin deck: game floor                        │ rack 233, ×3, pitch 72 / 44
      │      ▲     ▲     ▲     ▲                      │
      │         ▲     ▲     ▲                         │
      │            ▲     ▲                            │
      │               ▲                               │
y 533 │  near lane · owned ball ●   gear ⌂            │ lane 111
      │                         ┌ ball return ──────┐│ balls ×3 63, gear ×3 78
      │                         │ ● [$6]  ● [$5]    ││ hood mouth = SELL 96x40
y 644 └─────────────────────────┴ ⌂ [$5]  ▀SELL▀ ──┘┘
y 650 [Log] [Undo] [Reroll $2] [League game ▶]           footer 48
```
- **360x600:** the readout moves to the right half of the hood. Rings, balls and gear go to ×2. Rack 207. The lane shrinks to 60, and the ball return holds the balls and gear in one row.
- **Drop label:** one fixed place, the hood's **lit readout** directly above the machine. It's big (Fugaz One 18 for the verb, Jost 700 18 for the price), always in the same spot, and never near the finger. It's paired with the gold or red ring at the spot. The readout shows the piece's name and price at rest, then "Replace · $6" when a target is active.
- **The game shows up as:** bowling hardware. The hood and the sign take the look's accent: amber on `rec`, pink on `night`, green on `computer`, lime on `arrival`. The deck and the lane are the game's floor. It's the most "fun place to bowl" and the most reskinnable.
- **Risky because:**
  - The label is away from the piece, so the eye has to jump to the hood. This is the direction that tests whether a fixed readout works.
  - It needs the most new art (hood, cradles, sweep bar, ball return), all drawn in art px. It could tip into effect clutter.
  - Sell is at the bottom, so selling a ring means dragging across the rack, and the rack must not light up for a ring headed to Sell unless the hotspot is really over a pin.
  - The Reroll cycle is new motion that Josh hasn't asked for.

---

### Notes for builders
- Start from round 2's state model, log, Pick / Not this, info card and Undo (`tools/shop-feel/lab.tpl.html`). **Throw away** `#ghost` and its `.snap`/`.back`/`.land` classes, `place()`, `target()` and the CSS-stripe rack.
- Inline `art-lab.json` as round 2 does (the `/*ART*/` slot). Each lab stays one self-contained file, and Google Fonts is the only external load.
- Expose `window.__sf` as the checklist expects, and a `?lift=` parameter.
- Add the lab to `labs/index.html` and `README.md` only when Josh asks for the round to be published. Rules from CLAUDE.md: no edits to the game file, no scrolling, the word "advance" never "step" for pins, no opaque labels.
