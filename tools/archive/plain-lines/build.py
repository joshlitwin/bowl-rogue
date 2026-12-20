# Builds labs/archive/plain-lines/index.html (from the tour-lines page) and docs/design/plain-lines/AUDIT.md from lines.py. usage: python3 tools/plain-lines/build.py
import json,os,re,sys
sys.path.insert(0,os.path.dirname(__file__));import lines as m
R=os.path.join(os.path.dirname(__file__),'..','..')
src=open(os.path.join(R,'labs/archive/tour-lines/index.html')).read()
i=src.find('const LINES=[');j=src.find('];',i)+2
page=src[:i]+'const LINES='+json.dumps(m.L,ensure_ascii=False)+';'+src[j:]
rep=[("<title>Tour lines: Temperance Lanes</title>","<title>Plain lines: Temperance Lanes</title>"),("<h1>Tour lines</h1>","<h1>Plain lines</h1>"),
 ("const KEY='tour-lines-picks'","const KEY='plain-lines-picks'"),
 ("`Tour lines picks · ${nPicked()} of ${LINES.length} · ${29} more marked fine (not asked) · audit docs/design/tour-lines/AUDIT.md`",f"`Plain lines picks · ${{nPicked()}} of ${{LINES.length}} · {len(m.FINE)} more marked fine (not asked) · audit docs/design/plain-lines/AUDIT.md`"),
 ("JSON.stringify({tourLines:J})","JSON.stringify({plainLines:J})")]
for a,b in rep:
    assert page.count(a)==1,a; page=page.replace(a,b)
os.makedirs(os.path.join(R,'labs/plain-lines'),exist_ok=True)
open(os.path.join(R,'labs/archive/plain-lines/index.html'),'w').write(page)
# the audit
from collections import Counter,OrderedDict
c=Counter(x['v'] for x in m.L)
md=['# Plain lines: plain-language audit (17 December 2026)','',
'Josh (17 December, 07:37): "Can you run the same kind of plain language audit that we did on the rules before for things like \u201cA gutter ball costs two frames: this one and the next.\u201d Let\u2019s make sure it\u2019s all in plain language that a new user can understand."','',
'Every line a new player reads in Grown pins today (the game on the cover), taken from `labs/archive/grown-pins/index.html` at `7221f8d`: the guide (`GUIDEW`), the lane and shop tips (`TIPW`), the coach lines still in play (`COACHV`), How a ball scores, shop lines, the 55 pins on sale (level 1 cards; levels 2 and 3 follow whatever wording is picked), the 16 gear on sale and the 16 boss rules. Nothing in the game was changed.','',
'Pick in the lab: `labs/archive/plain-lines/` (one line at a time, Today / Plain / Spoken / None, rewrite; Copy the Results log and paste it back). Ids are the game\u2019s keys: `guide:`, `tip:`, `coach:`, `pin:`, `gear:`, `boss:`.','',
'## How to read it','',
'- **change**: stiff, packed or misread by a new player (round 5 cited where a tester tripped). **minor**: readable, could be smoother. **fine**: leave it.',
'- **Plain**: closest to today, de-stiffened. One word for a pin\u2019s number (value), Growth said as \u00d7N, the front row for the red-line row. **Spoken**: how a friend at the alley would say it.',
'- The first five questions are the words used everywhere (Growth, value/worth/number, reach, the red-line row, strikes). Pick those first: the card rewrites follow the Plain answer, and the build applies the pick across every card and level.',
'- Kept: advance, frame, red line, strike, the pin names, no explaining misses, no cute tone.','',
f'## Count','',f'{len(m.L)+len(m.FINE)} lines audited: **{c["change"]} change**, {c["minor"]} minor, {len(m.FINE)} fine. The lab asks about the {len(m.L)}.','',
'## The patterns','',
'1. **Growth N.** "Growth 4", "Growth +1 (2 \u2192 3)" on 11 cards and two bosses. Testers learned it late or from a pop-up. Say the multiplier: "grows \u00d74 a frame".',
'2. **Three words for one number.** value, worth, the number over it. Pick one.',
'3. **Label-colon rule-speak.** "Knocked down on frame 7 or later: \u2026", "Three a game: \u2026", "Same type on yours: \u2026". A verb first reads like a person.',
'4. **The red-line row.** Reads as a line drawn on the floor; it is the front row.',
'5. **Strikes said two ways.** "worth 2" in the guide, "worth double" and "twice as much" in the tips and How a ball scores.',
'6. **Rules and kinds.** "Two rules at most", "the same kind", "pin rule that paid": the game never says what a rule is.','']
sec=None
for x in m.L:
    if x['sec']!=sec:sec=x['sec'];md+=[f'## {sec}','']
    n=lambda t:t.replace('\n',' / ')
    md+=[f"**`{x['id']}`** \u00b7 {x['where']} \u00b7 **{x['v']}**",f"- Today: \"{n(x['t'])}\"",f"- What\u2019s wrong: {x['why']}",f"- Plain: \"{n(x['p'])}\"",f"- Spoken: \"{n(x['s'])}\"",'']
md+=['## Fine (not asked)','']+[f"- `{k}`: \"{t}\"" for k,t in m.FINE]
os.makedirs(os.path.join(R,'docs/design/plain-lines'),exist_ok=True)
open(os.path.join(R,'docs/design/plain-lines/AUDIT.md'),'w').write('\n'.join(md)+'\n')
print(len(m.L),'asked,',len(m.FINE),'fine')
