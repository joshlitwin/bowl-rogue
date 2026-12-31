#!/usr/bin/env python3
# The balance picks page (30 December, Josh: "Yes" to a picks page with every idea bot tested first). Writes labs/balance-picks/.   python3 tools/balance-picks/build.py
# v, e: what the bots measured and its margin (docs/design/balance-2026-12-30/ideas.md). The rule changes themselves are in ideas.py.
import json,os,re
H=os.path.dirname(os.path.abspath(__file__));RT=H+'/../..'
game=open(RT+'/labs/first-run-guide/index.html',encoding='utf8').read();B=game[game.index('ICONS={'):]
def pic(k):
    m=re.search(r'''[\s,{'"]'''+k+r'''['"]?:['"](data:image/png;base64,[^'"]+)''',B);return m[1] if m else ''
def T(k,n,r,v,e,o,w=0):return dict(k=k,n=n,r=r,v=v,e=e,w=w,q='' if w or k in('guard','rebound','livewood','deadwood') else pic(k),o=[dict(n=a,r=b,v=c,e=d,b=s) for a,b,c,d,s in o])
D=[
T('single','Single count','bonuses count nothing until the last two levels.',73,7,[('Half from the start','Half of every bonus counts. A beginner goes from 43% to 48%.',86,5,1)],1),
T('early','Early close','the game ends after frame 8.',82,6,[('One more frame','The game ends after frame 9.',90,4,0)],1),
T('bolted','Bolted rack','only the ball or a hard hit knocks a pin down.',96,3,[('Bolt the best pin','The pin worth the most has to be hit twice before it falls. This is hard on beginners, who drop from 62% to 31%.',81,6,0)],1),
T('shuffle','Shuffle','the standing pins swap places after each frame.',96,4,[('Best pin to the front','The pins swap places, and the one worth the most always lands closest to the red line. A beginner goes from 82% to 64%.',92,4,1)],1),
T('crown','Crown','on a strike, if it’s worth 8 or more, it scores 3 times its value.',1,3,[('Crown the best pin','When it falls with 5 or more other pins, the best pin that fell counts twice.',13,6,1),('Crown it higher','The same, but the best pin counts 3 times.',21,5,0)]),
T('respot','Re-spot','once a game, when it falls in a strike, every pin goes back to its starting spot.',3,2,[('Seven pins will do','It works when 7 or more pins fall, not only on a strike.',6,3,1)]),
T('turkey','Turkey','each strike this run makes it worth 1 more, up to 8. Shown for late in a run.',5,4,[('Seven pins will do','Every ball that knocks down 7 or more makes it worth 1 more, up to 8. Shown for late in a run.',11,5,1)]),
T('rebound','Rebound gear','after a strike, pins come back worth half what they fell at, up to 16.',0,1,[('Seven pins will do','It works after any ball that knocks down 7 or more.',18,8,1),('Best pin every ball','On every ball, only the best pin that fell comes back worth half, up to 16.',25,9,0)]),
T('messenger','Share','pins it knocks down score its value, if that’s higher. Up to 3 a frame.',3,3,[('Share with everyone','When it falls, up to 8 pins that fell with it score its value. It doesn’t have to hit them.',8,6,1)]),
T('wreath','Wreath','if it’s the only pin left standing, every pin that fell scores twice.',3,2,[('Two left standing','It also works when one other pin is still standing.',11,7,1),('Three left standing','It also works when two other pins are still standing.',20,11,0)]),
T('breakaway','Parachute','while it stands, crossings cost nothing and those pins come back worth half.',4,3,[('A lower price','It costs $6, down from $8. A stronger version made no clear difference.',None,0,1)]),
T('prize','Prize fund','limits go up 8 for each $5 you hold. Shown holding $8. With the usual $3 it does nothing.',2,3,[('Always sixteen','While it stands, every pin’s limit is 16 higher, whatever you hold.',15,8,1),('Eight for every $2','Limits go up 8 for each $2 you hold. With the usual $3 it gives only 4%.',17,8,0)]),
T('rake','Rake','when it falls, the standing pins go to the back row and double. Then it’s out for the game.',-2,5,[('It stays in the game','It works every time it falls, and comes back like any other pin.',5,6,1),('A lower price','It costs $5, down from $8.',None,0,0)]),
T('burner','Burner','its first fall grows the pins next to it twice more. Then it’s out for the game.',0,6,[('It never burns out','It works every time it falls and stays in the game. It would cost $7, up from $4.',27,8,1)]),
T('runaway','Runaway','when it crosses the red line, you gain its value.',1,2,[('A bigger getaway','You gain twice its value, and it comes back worth what it crossed at, up to 16.',6,4,1)]),
T('guard','Gutter guard','a gutter ball costs one frame, not two. The bots rarely throw one, so this reads low.',0,1,[('A lower price','It costs $3, down from $5. Holding the pins still on a gutter ball made no clear difference.',None,0,0)]),
T('livewood','Light pins','pins knock each other down more easily.',-2,6,[('Points for pin hits','It also adds 2 points for each pin knocked down by another pin.',6,4,1)])]
# Round 2, the same evening: Josh's "Too powerful, need something to offset it - let's ideate" on Burner, and "Need something to improve heavy pins then too"
# since 31 December the same page starts with the sacrifice ideas (Josh, 30 December, 22:56: "is it worth expanding on?"; 31 December, 08:43: "Yes"). docs/design/balance-2026-12-30/sacrifice.md
CAP='Extra points a game, give or take about 10%. The brown part is what the pins give today.'
def G(k,n,r,g,o):return dict(k=k,n=n,r=r,g=g,c=CAP,w=0,q='',o=[dict(n=a,r=b,v=None,e=0,b=s) for a,b,s in o])
D2=[
G('coach','Coach pin','When it falls, it’s out for the game. For the rest of it, every pin that comes back is worth 1 more for each pin that’s out.',[['On its own',6],['With Burner',10,0],['With Rake',6,-1],['With Forfeit',34,13],['With all three',17,2]],[('Add it as a rare pin, $8','It’s the only one of these that works without another pin.',1)]),
G('main','Main event gear','The best pin a ball knocks down scores again for each pin that’s out, for up to 32 extra a ball. It does nothing until a pin is out.',[['With Burner',16,0],['With Rake',13,-1],['With Forfeit',36,13],['With all three',27,2]],[('Add it as gear, $7','It’s close to Headliner, but you have to give up a pin first.',1)]),
G('short','Short-handed gear','Every pin that falls scores 2 more for each pin that’s out. It does nothing until a pin is out.',[['With Burner',8,0],['With Rake',5,-1],['With Forfeit',19,13],['With all three',16,2]],[('Add it as gear, $6','It’s the gentler of the two, and the easier one to follow.',0)]),
T('burner','Burner','its first fall grows the pins next to it twice more. Then it’s out for the game.',0,6,[('Keep it a sacrifice','Same rule. The new pieces make it pay, like 16% more points with Main event.',None,0,1),('A smaller fire','It works every time it falls and stays in the game, but the pins next to it grow one extra time, not two.',12,7,0)]),
T('deadwood','Heavy pins','pins barely knock each other down.',4,7,[('Points for ball hits','It also adds 2 points for each pin the ball itself knocks down. Light pins now does the same for pins hit by pins.',10,5,1),('Half again','Pins the ball knocks down score half their value again, for up to 24 extra a ball.',16,7,0)])]
def out(d,D,k,t):
    os.makedirs(RT+'/labs/'+d,exist_ok=True)
    open(RT+'/labs/'+d+'/index.html','w',encoding='utf8').write(open(H+'/page.html',encoding='utf8').read().replace('__DATA__',json.dumps(D,ensure_ascii=False)).replace('tl-balance-picks-1',k).replace('<title>Balance picks','<title>'+t).replace("var o=['Balance picks']","var o=['"+t+"']"));print(t,len(D),'questions')
out('balance-picks',D,'tl-balance-picks-1','Balance picks');out('balance-picks-2',D2,'tl-balance-picks-2','Balance picks, round 2')
