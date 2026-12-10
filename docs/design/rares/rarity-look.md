# Rarity on the counter: four looks

Written 10 December 2026. Josh: the rarity of a pin in the shop still reads weak; he wants clearly different levels, and has pointed at NBA games and card-draw games. Nothing in the game was changed.

## What's there now
- On the counter, the only sign is the name tag under the pin: a 2px inset outline, blue for uncommon, gold for rare (`#shop .ntag.r-u`, `.r-r`). The pin, its shadow (`.fp`) and its price plate look the same at every tier.
- The pin's card (tap) adds a word, Uncommon or Rare (`tierTag`), with a moving gold gradient on Rare.
- Before the counter was ported (8 December) the old shop had card frames per tier: plain, blue enamel, gold with a sweeping shine. The port dropped them; the keyframes are still in the CSS, now unused.
- Only pins have tiers. Powers, balls and gear have none.

**Fix the odds first.** With 8 common, 17 uncommon and 3 rare pins drawn 60/30/10 by tier, any one uncommon pin turns up about half as often as any one rare (1.8% against 3.3% a slot; see `dead-pieces.md`). Until that changes, a stronger look would announce a ladder the shop doesn't follow.

## What the card games and sports-card modes have in common
Each tier is a **material** (bronze, silver, gold; plain, foil), so the tier is visible on the object itself, without a word, and it stays visible for as long as the object is on screen. The top tier gets one extra moment when it first appears (a pack-opening reveal), never a constant effect. The four looks below take that to a counter where pins stand, drawn on the 2px grid.

## 1. Display stands
Every counter pin stands on a stand of the same height (4 art pixels, 8 screen pixels), so pins don't jump when a reroll changes tiers.
- **Common:** a plain wood block, the counter's own colour one step darker.
- **Uncommon:** a round chrome riser: steel grey, a 1-pixel white highlight along its top, a blue-grey shade underneath.
- **Rare:** a brass riser with four small lit bulbs along its front edge, like the marquee over a lane, and a warm 1-pixel lip. The bulbs don't blink.
- After a pin is bought its stand stays on the counter, empty, so you can see you took the rare one.

**Cost:** about half a session. One small sprite function per stand, drawn in place of the `.fp` shadow; `pinTop` and the price plate move up 8 pixels; screenshots at 390x700 and 360x600, on all twelve backdrops.
**Risks:** 8 more pixels of height on the counter row; the price plate must still clear the trophy shelf at 360x600. Gold already means Level up on the counter (the arrow, the landing ring, the readout); the rare stand is brass with bulbs rather than flat gold to keep them apart, and that needs checking next to a Level up arrow. A stand is furniture: if the three materials sit too close in value, it reads as decor, not tier.

## 2. Price plates
The price plate above each pin changes material.
- **Common:** today's red paper tag.
- **Uncommon:** blue enamel with a white rim.
- **Rare:** gold foil, dark price, a 1-pixel star stamped beside the number.

**Cost:** under an hour, CSS only.
**Risks:** the plate is 20 pixels tall, a small target for the most important signal. It already changes for other reasons: grey with a line through it when you can't afford the pin, faded while you hold a piece. A rare you can't afford yet, which is exactly the pin worth saving for, would lose its sign. It is also the same kind of signal as today's tag outline, which Josh already finds weak.

## 3. Arrival
Rarity shows as the pins land on the counter (shop opening, each reroll). Nothing stays on screen afterwards.
- **Common:** lands with the plain wood knock it has today.
- **Uncommon:** a short two-note chime, and one white glint runs up the pin once.
- **Rare:** a beat's pause before it drops, then a three-note rising chime and one warm light sweep down the pin. Then still.

**Cost:** about half a session. Two new sounds next to `SND.reroll` and `SND.place`, in the same Web Audio style; a one-pass mask sweep on the pin image, hooked to the `reroll-in` animation that already runs.
**Risks:** it tells you once. Look away, or play with sound off, and nothing says which pin is rare. Under reduced motion only the sound is left. Repeated on every reroll it gets close to the effect clutter Josh doesn't want. Best as a layer on top of a look that stays.

## 4. Display lights
A row of small downlights under the trophy shelf; each pin's tier sets its light.
- **Common:** no light; the pin is in the window's dim light, as now.
- **Uncommon:** a cool white cone, dithered on the 2px grid, and a pale oval on the counter at its foot.
- **Rare:** a warm cone, a brighter oval, and the pin's lit side one shade brighter.

**Cost:** about a session. A static dithered cone per column, checked against all twelve backdrops and both phone sizes.
**Risks:** the cones sit over the backdrop Josh chose for each level, and dithering at this scale can read as noise. Brightening the pin shifts the materials Josh picked for each pin type. It is the hardest of the four to keep quiet.

## Recommendation: display stands, plus the rare arrival sound
The stands are the only look that does what the card games do: the tier is the material the pin stands on, it reads without words and with sound off, it stays visible the whole time you're deciding, it doesn't move, and it belongs in a pro shop. With it:
- **Take the outline off the name tag**, so there's one sign, not two.
- **Keep the word on the card** (Uncommon, Rare) as the only text.
- **Add only the rare arrival chime** from look 3, with no sweep: the "something good is here" moment, at no screen cost.

To settle it the way Josh settles looks: a lab page with the counter and a Reroll that forces common, uncommon and rare, with stands, plates and lights each behind a switch, at both phone sizes.
