# Marketing Temperance Lanes

Started 17 December 2026. Josh's calls are in [`docs/decisions/marketing.md`](../decisions/marketing.md).

## Plan
1. **Research** (17 December, done; start at `research/README.md`): six teams. Comparable games' marketing; indie marketing practice and soft launches; trailer craft; marketing websites and visual identity; name, rights and history checks; the game's own marketable truths. Reports in `research/`.
2. **The team** (17 December, defined): saved agents in `.claude/agents/` that all read `research/`: strategist, copywriter, art director, trailer editor, site builder; reviewers: a public-launch critic and fresh-eyes visitors (friends, family, roguelike fans).
3. **Strategy**: hook, narrative, audience, tone, as named takes on a picks page.
4. **Asset directions**: site mock-ups, key art, screenshots and GIFs, the link-preview image, trailer script and storyboard for Josh's sign-off.
5. **Build and review**: site, 45 to 60 second trailer and a 15 second cut, press kit; reviewers and phone checks before Josh picks.
6. **Soft launch**: frozen release on its own link, feedback form, share-your-score card.

## Friends release
`play/` is the frozen release (v1 built 17 December from 323019f; rebuilt 18 December with the cover as its front page, `play/index.html`, and the game moved to `play/game/`; the cover is `tools/release/cover.html`). Rebuild: `node tools/release/build.js v2`; check: `node tools/release/check.js`. `FEEDBACK_URL` at the top of the build script is empty until Josh makes the form.
