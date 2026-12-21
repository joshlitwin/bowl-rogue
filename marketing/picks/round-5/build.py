#!/usr/bin/env python3
"""Marketing picks round 5 (21 December): makes page.html, the marketing page with the four proposed changes, from the hub's live page.
usage: python3 marketing/picks/round-5/build.py path/to/joshlitwin.github.io/temperance-lanes/index.html
The page's own files load from the live hub (<base>), so nothing is copied. Nothing here changes the live page."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); s = open(sys.argv[1], encoding='utf8').read(); H = '/bowl-rogue/marketing/picks/round-5/'
def sub(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
sub('<head>', '<head>\n<base href="/temperance-lanes/">')
sub('<title>', '<title>Proposed · ')
# 1. the alleys' names, as the game has them since 20 December
for a in ['Riverdale', 'Beacon', 'Junction', 'Liberty', 'Allan Gardens', 'Bluffs']: s = s.replace(a + ' Lanes', a + ' Alley')
# 2. the run strip without its eighteen targets
s = re.sub(r'<span class="tg"[^>]*>.*?</span>', '', s); s = re.sub(r'(<span class="champ")[^>]*(>.*?</i>)<b>\d+</b>', r'\1\2', s)
s = re.sub(r'aria-label="A six-alley run\.[^"]*"', 'aria-label="A six-alley run. At each alley, two games, then the alley’s champions: the Crabs at Riverdale Alley, the Rams at Beacon Alley, the Locusts at Junction Alley, the Polar Bears at Liberty Alley, the Raccoons at Allan Gardens Alley, the Vultures at Bluffs Alley."', s)
# 3. the mechanic, in her game box, over the three moments, with a line she says in the game
sub('</style>', '''.mech{display:flex;align-items:flex-end;gap:12px;width:100%;max-width:340px;margin:0 auto 44px;padding:10px 16px 0 6px;background:var(--ink);border:2px solid #ffd866;border-radius:8px}
.mech img{flex:none;width:128px;height:128px;display:block}
.mech p{margin:0;align-self:center;padding-bottom:10px;font:500 21px/1.3 var(--body);color:var(--chalk)}
@media (min-width:1040px){.mech{max-width:460px;margin-bottom:64px}.mech p{font-size:26px}}
</style>''')
sub('<main>', f'<main>\n  <div class="mech"><img class="px" src="{H}mechanic.png" width="128" height="128" alt="The alley’s pinsetter mechanic"><p>Here, we bowl a bit differently.</p></div>')
# 4. the trailer opens on the 321 ball, and sits above the run strip
t = re.search(r'  <figure class="trailer">.*?</figure>\n', s, re.S).group(0); s = s.replace(t, '')
t = t.replace('trailer/trailer-30s-poster.jpg', H + 'trailer-big-ball-first-poster.jpg').replace('trailer/trailer-30s.mp4', H + 'trailer-big-ball-first.mp4').replace('30 seconds', '34 seconds').replace('30 s<', '34 s<')
sub('  <figure class="run">', t + '\n  <figure class="run">')
open(os.path.join(D, 'page.html'), 'w', encoding='utf8').write(s)
