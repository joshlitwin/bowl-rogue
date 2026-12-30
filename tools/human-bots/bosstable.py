#!/usr/bin/env python3
# Share of boss games won, one line a file from player.js racks.   python3 tools/human-bots/bosstable.py FILE.jsonl ...
import json,sys,os,math
for p in sys.argv[1:]:
    R=[json.loads(l) for l in open(p)];q=lambda X:f"{100*sum(r['won'] for r in X)/len(X):3.0f}% of {len(X):3}" if X else '-'
    n=len({r['i'] for r in R});m=sum(r['won'] for r in R)/len(R);print(f"{os.path.basename(p)[2:-6]:18} all {q(R)} (give or take {100*1.96*math.sqrt(m*(1-m)/n):.0f}, {n} racks)  game 9 {q([r for r in R if r['game']==9])}  game 15 {q([r for r in R if r['game']==15])}  pins a ball {sum(r['n'] for r in R)/sum(r['b'] for r in R):.1f}")
