#!/usr/bin/env python3
# Racks to test a boss with: the ones people really brought to games 8-10 and 14-16 (balls.json), or a level's own from its whole runs.
#   python3 tools/human-bots/bossracks.py balls.json|L-beginner.jsonl OUT.json BOSSKEY|mix GEARNAMES.json
import json,sys,random
src,out,boss,gn=sys.argv[1:5];GM=json.load(open(gn));L=[]
if src.endswith('.jsonl'):
    for l in open(src):
        r=json.loads(l)
        if r['game'] in(8,9,10,14,15,16):L.append((r['game'],r['ten'],r['gear']))
else:
    B=json.load(open(src));one={(r['log'],r['run']):r['target'] for r in B if r['game']=='1'}
    for r in B:
        if r['ball']=='1' and int(r['game']) in(8,9,10,14,15,16) and one.get((r['log'],r['run']),'60')in('60','50'):L.append((int(r['game']),r['your_ten'],[GM[x] for x in r['gear'].split(' + ') if x in GM]))
B=GM['bosses'];random.seed(4)
json.dump([dict(game=9 if g<12 else 15,ten=t,gear=k,cash=5,boss=random.choice(B) if boss=='mix' else boss) for g,t,k in L],open(out,'w'));print(len(L),'racks',sum(g<12 for g,_,_ in L),'for game 9')
