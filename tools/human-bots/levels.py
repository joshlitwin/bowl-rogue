#!/usr/bin/env python3
# People mostly play above the default difficulty, so only their runs at the same targets count: DIFF=1 House, 2 Club, 3 Open.
# Whole runs at each skill level beside the people's: how often each game is won once reached, and the rack they bring to it.
#   python3 tools/human-bots/levels.py balls.json L-beginner.jsonl L-regular.jsonl L-expert.jsonl
import json,re,sys,os,collections,numpy as np
DF=os.environ.get('DIFF','1,2,3').split(',')
T4={'100':'1','110':'2','115':'3'}
B=json.load(open(sys.argv[1]));f=lambda x:float(str(x or 0).replace('+','') or 0)
def rk(t):p=[x for x in t.split() if x!='plain'];return len(p),sum('+' in x for x in p),sum(sum(int(m or 1) for m in re.findall(r'[a-z]+(\d?)',x)) for x in p)
G=collections.defaultdict(list)
for r in B:G[(r['log'],r['run'],int(r['game']))].append(r)
H=[]
for (l,u,g),A in G.items():
    df=T4.get(G[(l,u,4)][0]['target']) if (l,u,4) in G else {'165':'1'}.get(G[(l,u,6)][0]['target']) if (l,u,6) in G else '3' if (l,u)[1]=='28' else None
    if df not in DF:continue
    first=G.get((l,u,1));A.sort(key=lambda r:int(r['ball']));r=A[0]
    if first and first[0]['target']!='60' or g>18 or r['ball']!='1' or 'god' in r['boss']:continue
    t=sum(f(x['net']) for x in A);won=t>=int(r['target']) or (l,u,g+1) in G
    if not won and len(A)<9:continue      # left partway, not lost
    H.append(dict(game=g,won=won,b=len(A),n=sum(int(x['pins_down']) for x in A),z=sum(x['pins_down']=='0' for x in A),ten=r['your_ten'],cash=int(r['cash'] or 0),gear=[x for x in r['gear'].split(' + ') if x and x!='none'],boss=r['boss'],t=t,T=int(r['target'])))
print(len({1 for r in H}) and f'{len(H)} games by people at this difficulty');S={'people':H}
for p in sys.argv[2:]:
    R=[json.loads(x) for x in open(p)];S[os.path.basename(p)[2:-6]]=R
print('%-14s'%'','  '.join(f'{a:>14}' for a in('games 1-3','4-6','7-9','10-12','13-15','16-18')),'  chance of all six')
for k,R in S.items():
    o=[];pr=1
    for lo in range(1,18,3):
        X=[r for r in R if lo<=r['game']<lo+3];o.append(f"{100*np.mean([r['won'] for r in X]):3.0f}% of {len(X):3}" if X else '-')
    for q in range(1,19):
        X=[r['won'] for r in R if r['game']==q];pr*=np.mean(X) if X else float('nan')
    print('%-14s'%k,'  '.join(f'{x:>14}' for x in o),f'  {100*pr:.0f}%'+(f" ({sum(r['champ'] and r['last'] for r in R)} of {sum(r['last'] for r in R)} runs)" if k!='people' else ' (worked out from the games)'))
for nm,q in(('bosses',lambda r:r['game']%3==0),('others',lambda r:r['game']%3)):print(nm,{k:f"{100*np.mean([r['won'] for r in R if q(r)]):.0f}%" for k,R in S.items()})
print('balls in a won game',{k:round(np.mean([r['b'] for r in R if r['won']]),1) for k,R in S.items()},'pins a ball',{k:round(sum(r['n'] for r in R)/sum(r['b'] for r in R),2) for k,R in S.items()},'nothing down',{k:f"{100*sum(r['z'] for r in R)/sum(r['b'] for r in R):.1f}%" for k,R in S.items()})
print('rack: special pins, pairs, levels, gear, cash')
for g in(4,7,9,12,15,18):print(' game',g,' | '.join(f"{k} "+(' '.join('%.1f'%x for x in np.mean([rk(r['ten'])+(len(r['gear']),r['cash']) for r in X],0))+f' ({len(X)})' if (X:=[r for r in R if r['game']==g]) else '-') for k,R in S.items()))
