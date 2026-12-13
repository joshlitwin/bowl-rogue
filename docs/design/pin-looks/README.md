# Pin looks, 13 December

Josh (13 December, 09:25): every pin type should be distinct, readable, and readable when paired, maybe with pairs split left and right. 09:27: "let's take the opportunity to get divergent", building for the game as it is now rather than close to what we started with.

Page: `labs/pin-looks/`. All 50 pin types, one look a screen, with Today's materials first. Built from one file per look in `tools/pin-looks/dirs/`:

- **Today's materials** (`today.js`): the game's own sprites, exported by `node tools/pin-looks/today.js`.
- **Rule picture as the head** (`a-icon-head-pieces.js`): the head is a small picture of what the pin does.
- **Role colour, rule sign** (`a-role-colour-glyph.js`): the body colour gives the role, and a sign gives the rule.
- **Named headgear on white pins** (`b-headgear.js`): white pins, each wearing a hat or object you can name.
- **Pins become their objects** (`b-objects.js`): the pin is drawn as the thing it is named for.
- **Type badge beside the worth** (`c-worth-tag.js`): white pins with a band, and a symbol beside the worth number.
- **Crest pins, worth on the belly** (`c-crest-pins.js`): a coloured crest square on the head, and the worth on the body.

Quiz with the five new players and the scores: `docs/playtests/2026-12-13-pin-looks/README.md`. Waiting on Josh's picks from the page's Log.
