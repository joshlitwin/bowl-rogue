# PixelLab redos (13 December 2026)

Two new takes on every picture Josh marked Redo in his pin icon log, so each card shows the last take beside Take A and Take B. Nothing here is in the game yet. Picks page: `labs/pixellab-redo/`.

- **Pins (19):** Glass, Twin, Echo, Encore, Charity, Runaway, Pennant, Landslide, Doubles, Lucky, Piggy bank, Re-spot, Relay, Open frame, Rake, Head start, Shield, Bomb, Fare. Same picture as the brief, described more fully: one take bolder, one a different angle or colour. `pins/raw|reduced/<key>-a|b.png`. Last take: `assets/pixellab/pins/reduced/<key>.png`.
- **Mop bucket (6):** two takes on each direction he kept, the wringer bucket, the red bucket and the wet floor sign (the monsters were No). `mop/raw|reduced|crest/tentacle-0..5.png`; crest has the felt edge in Mop bucket's rim colour (`tools/pixellab-crest.py`).
- Settled meanwhile: the Punch card is the hole punch tool, `assets/pixellab/gear-set/redo2/reduced/punch-0.png`.

## The calls
Both `create_1_direction_object` with the brass bell (`assets/pixellab/style-test/ref/brass-bell.png`) as the one style image (32 px, 64 slots). Pins: object `1ea82a6f-f8f1-454b-b337-6c20afaf1c9d`, the gear description word for word, slots 0-37 (each pin's A then B). Mop bucket: object `22a31503-3492-4f19-b1d5-1137496f0fd3`, the crest description word for word, slots 0-5. Every slot's subject is in `prompts.json`; the page is built from `set.json` (`node tools/pixellab-picks-build.js redo`).

## Cost
20 subscription generations (10 each). Balance 1,920 before, 1,900 after. The token lives only in the MCP connection.
