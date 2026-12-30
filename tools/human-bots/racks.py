import json,collections,re,numpy as np
B=json.load(open('balls.json'));first={}
for r in B:
    if r['ball']=='1' and int(r['game'])>=1:first.setdefault((r['log'],r['run'],int(r['game'])),r)
league={(l,u) for (l,u,g),r in first.items() if g==1 and r['target']!='60'}
def st(ten):
    p=[x for x in ten.split() if x!='plain'];pr=[x for x in p if '+' in x];lv=sum(sum(int(m or 1) for m in re.findall(r'[a-z]+(\d?)',x)) for x in p);return len(p),len(pr),lv
H=collections.defaultdict(list)
for (l,u,g),r in first.items():
    if (l,u) not in league:H[g].append(st(r['your_ten'])+(len([x for x in r['gear'].split(' + ') if x and x!='none']),int(r['cash'] or 0)))
print('PEOPLE game: special pins, pairs, total levels, gear, cash');[print(g,len(H[g]),np.round(np.mean(H[g],0),1)) for g in (1,2,4,6,7,9,10,12,13,15,16,18) if H[g]]
T=collections.defaultdict(list);ends=[]
for f in('r0.txt','r1.txt'):
    try:L=open(f).read().split('\n')
    except:continue
    for l in L:
        m=re.search(r'(\{.*\})$',l)
        if not m:continue
        o=json.loads(m[1])
        if l.startswith('shop'):T[o['g']+2].append(st(o['rack'])+(0,o['cash']))
        if l.startswith(('over','champ')):ends.append((o['g']+1,l.split()[0],o['t'],o['tgt']))
print('BOT');[print(g,len(T[g]),np.round(np.mean(T[g],0),1)) for g in sorted(T)]
print(sorted(ends))
runs=collections.defaultdict(list)
for r in B:
    if (r['log'],r['run']) not in league and int(r['game'])<=18 and 'god' not in r['boss']:runs[(r['who'],r['log'],r['run'])].append(int(r['game']))
print('people reached',sorted((k[0],k[2],max(v)) for k,v in runs.items()))
