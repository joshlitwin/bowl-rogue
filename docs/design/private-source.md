# Private source, public site

Not switched on (29 December 2026). The repo is still public and Pages still serves it. This is the plan and the tool for the change.

**Why.** The public repo holds dated notes, plans, agent prompts and friends' feedback. GitHub's free plan can't serve Pages from a private repo, so the site needs a public repo of its own.

**What changes.** The source moves to `bowl-rogue-src`, private. A new public `bowl-rogue` holds only the site. The web address stays the same, so saves, home-screen icons, the league and the counts carry on. After the switch, a push to the source no longer updates the site: someone has to publish.

**The tool.** `node tools/publish/publish.js OUT` copies the site into a folder. It never pushes. It leaves out docs, tools, agents and scripts, turns friends' names in code comments into "a friend", and stops if it finds a key or a name a player could see (`--names-ok` once those are looked at). `node tools/publish/test.js OUT` opens the main pages and compares them with this repo.

## The switch, when Josh says
Pick a quiet hour with no other chat working. The site is down for a few minutes between steps 3 and 5.
1. Back up: `git clone --mirror`. Look at the repo's forks, since a fork stays public.
2. Publish to a folder, run the test, and commit it as a new repo with no history from this one.
3. Josh: turn Pages off, then rename `bowl-rogue` to `bowl-rogue-src` in Settings.
4. Point every clone (his Mac, open chats) and Claude's GitHub app at `bowl-rogue-src`. Do this before the new repo exists, or an old clone would push the source into the public one.
5. Josh: make a new public repo named `bowl-rogue`. Push the folder. Settings, Pages, main, root, Enforce HTTPS.
6. Check the covers, a saved run, the league and an iPhone home-screen icon.
7. Josh: make `bowl-rogue-src` private, and stop force pushes and deletion on both.
8. Update CLAUDE.md: publishing becomes a step. Fix links that point at files on GitHub: they open only for Josh.

If step 5 goes wrong: delete the new repo, rename the old one back, turn Pages on again.

**What it can't undo.** Anything already public may have been copied or cached.
