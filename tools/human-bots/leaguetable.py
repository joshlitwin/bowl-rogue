#!/usr/bin/env python3
# The bots' league nights beside the people's: python3 tools/human-bots/leaguetable.py DIR     DIR holds human.json, A-LEVEL-DD.jsonl (whole nights), R-LEVEL-DD.jsonl (people's last racks) and cost.json
import json,glob,sys,re,collections,numpy as np
D=sys.argv[1];H=json.load(open(D+'/human.json'));LV=('beginner','regular','expert','planner');N=sorted({h['night'] for h in H})
rd=lambda p:[json.loads(l) for f in glob.glob(D+'/'+p) for l in open(f)]
A={l:rd(f'A-{l}-*.jsonl') for l in LV};best={n:max((h['t'],h['name']) for h in H if h['night']==n) for n in N}
print('night       people'+' '*34,'| each bot: middle night, best of its tries, tries that beat every person')
for n in N:
    P=sorted(((h['t'],h['name']) for h in H if h['night']==n),reverse=True);o=[]
    for l in LV:
        t=[a['t'] for a in A[l] if a['night']==n];o.append(f"{l[:4]} {np.median(t):5.0f} {max(t):5} {sum(x>best[n][0] for x in t):2}/{len(t)}" if t else l[:4]+' -')
    print(n,f"{' '.join(f'{b} {a}' for a,b in P):42}",'|',' | '.join(o))
print()
hp=[h['t'] for h in H]
for l in LV:
    w=[];top=[];
    for n in N:
        t=np.array([a['t'] for a in A[l] if a['night']==n]);
        if not len(t):continue
        w+=[np.mean(t>h['t']) for h in H if h['night']==n];top.append(np.mean(t>best[n][0]))
    print(f"{l:9} middle score {np.median([a['t'] for a in A[l]]):.0f} (people {np.median(hp):.0f}); beats a given person {100*np.mean(w):.0f}%; tops the night {100*np.mean(top):.0f}%, on {sum(x>0 for x in top)} of {len(top)} nights at least once",
      '| beats',{p:f"{100*np.mean([np.mean([a['t']>h['t'] for a in A[l] if a['night']==h['night']]) for h in H if h['name']==p]):.0f}%" for p in sorted({h['name'] for h in H})})
print()
R={l:rd(f'R-{l}-*.jsonl') for l in LV}
for l in LV:
    if R[l]:print(f"{l:9} last game with the person's own rack: bot {np.mean([r['t'] for r in R[l]]):.0f}, person {np.mean([r['human'] for r in R[l]]):.0f}; bot higher {100*np.mean([r['t']>r['human'] for r in R[l]]):.0f}% of {len(R[l])}",'| own rack',f"{np.mean([a['s'][2] for a in A[l]]):.0f}")
c=json.load(open(D+'/cost.json'))
def rk(t):
    p=[x for x in t if x];return len(p),sum(len(x)>2 for x in p),sum(x[i+1] for x in p for i in range(0,len(x),2)),sum(c[x[i]]*x[i+1] for x in p for i in range(0,len(x),2))
def pr(s):return [sum([[m[1],int(m[2] or 1)] for m in [re.match(r'([a-z]+)(\d?)',q)]],[]) if '+' not in s_ else sum([[m[1],int(m[2] or 1)] for q in s_.split('+') for m in [re.match(r'([a-z]+)(\d?)',q)]],[]) for s_ in s.split() if s_!='plain' for q in [s_]]
print('final rack: pins, pairs, levels, dollars | people',np.round(np.mean([rk(h['r']) for h in H if h['r']],0),1),{l:list(np.round(np.mean([rk(pr(a['rack'])) for a in A[l]],0),1)) for l in LV})
print('by game: people',np.round(np.mean([h['s'] for h in H if len(h['s'])==3],0)),{l:list(np.round(np.mean([a['s'] for a in A[l]],0))) for l in LV})
