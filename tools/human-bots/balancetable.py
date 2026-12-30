#!/usr/bin/env python3
# Tables from balance.js: python3 tools/human-bots/balancetable.py DIR     every difference is on the same racks, and its margin counts racks, not games
import json,glob,sys,collections,numpy as np
D=sys.argv[1]
def rd(p):
    o=[]
    for f in glob.glob(f'{D}/{p}'):
        for l in open(f):
            try:o.append(json.loads(l))
            except ValueError:pass
    return o
def diff(R,k,val,sel=lambda d:True):   # the same rack and the same seed with and without the piece, then one number a rack
    a={};b={}
    for d in R:
        if sel(d) and d['k'] in(k,'none'):(a if d['k']==k else b)[d['i'],d['q']]=val(d)
    v=collections.defaultdict(list)
    for q in a:
        if q in b:v[q[0]].append((a[q]-b[q],b[q]))
    x=np.array([np.mean([z[0] for z in q]) for q in v.values()]);return (x.mean(),1.96*x.std(ddof=1)/len(x)**.5,len(x),np.mean([np.mean([z[1] for z in q]) for q in v.values()])) if len(x)>2 else None
won=lambda d:100*d['won']
for lv in('regular','beginner'):
    R=rd(f'bosses-{lv}-*.jsonl')
    if not R:continue
    print(f'== bosses, {lv}: won, against the same racks with no boss (points, margin) | by stage | balls');o=[]
    for k in {d['k'] for d in R}:
        X=[d for d in R if d['k']==k];w=np.mean([won(d) for d in X]);f=k!='none' and diff(R,k,won) or (0,0,0,0);st=' '.join(f"{lo}-{hi}:{np.mean(y):.0f}%({len(y)})" for lo,hi in((3,6),(9,12),(15,18)) if (y:=[won(d) for d in X if lo<=d['game']<=hi]))
        o.append((w,f"{k:9} {w:4.0f}% of {len(X):3}  {f[0]:+4.0f} ±{f[1]:.0f} | {st} | {np.mean([d['b'] for d in X]):.1f}"))
    print('\n'.join(x for _,x in sorted(o)))
R=rd('rules-regular-*.jsonl')
if R:
    print('== game rules');[print(f"{k:9}",f"{np.mean([won(d) for d in R if d['k']==k]):.0f}%",'' if k=='none' or not diff(R,k,won) else '%+.0f ±%.0f'%diff(R,k,won)[:2],f"balls {np.mean([d['b'] for d in R if d['k']==k]):.1f}") for k in sorted({d['k'] for d in R})]
for nm,p in(('gear','gear-regular-*.jsonl'),('pins','pins-*.jsonl')):
    R=rd(p)
    if not R:continue
    pc=lambda k,s=lambda d:True:(lambda f:None if f is None else (100*f[0]/f[3],100*f[1]/f[3],f[2]))(diff(R,k,lambda d:d['t'],s));o=[]
    print(f'== {nm}: points over ten frames, against the same rack without it, % (margin) | early racks | late racks')
    for k in {d['k'] for d in R}-{'none'}:
        a=pc(k);e=pc(k,lambda d:d['game']<=10);l=pc(k,lambda d:d['game']>10)
        if a:o.append((a[0],f"{k:10}{a[0]:+5.0f}% ±{a[1]:.0f} ({a[2]})"+''.join(' | '+(f'{x[0]:+.0f} ±{x[1]:.0f}' if x else '-') for x in(e,l))+f" | games {sum(d['k']==k for d in R)}"))
    print('\n'.join(x for _,x in sorted(o,reverse=True)))
