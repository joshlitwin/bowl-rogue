#!/usr/bin/env python3
# Whole runs by difficulty, from player.js runs: python3 tools/human-bots/runtable.py L-regular-1.jsonl …
import json,sys,os,collections,numpy as np
for p in sys.argv[1:]:
    R=[json.loads(l) for l in open(p)];n=len({r['run'] for r in R});last=[r for r in R if r['last']]
    st='  '.join(f"{lo}-{lo+2} {100*np.mean(x):3.0f}%" for lo in range(1,18,3) if len(x:=[r['won'] for r in R if lo<=r['game']<lo+3])>4)
    print(f"{os.path.basename(p)[2:-6]:13}{n} runs, all six {sum(r['champ'] for r in last)} | middle run ends at game {np.median([19 if r['champ'] else r['game'] for r in last]):.0f} | won by stage: {st}")
    g=lambda f:[r for r in R if f(r)];print('             ','lost at',dict(sorted(collections.Counter(r['game'] for r in last if not r['champ']).items())),'| cash in hand by game 6, 12, 18:',[round(float(np.mean([r['cash'] for r in R if r['game']==q])),1) if [r for r in R if r['game']==q] else '-' for q in(6,12,18)])
    print('              boss share of losses',f"{100*np.mean([r['game']%3==0 for r in last if not r['champ']]):.0f}%",'| lost to',collections.Counter(r['boss'] for r in last if not r['champ'] and r['boss']).most_common(6))
