import csv,glob,json,re
import os
D=os.path.dirname(os.path.abspath(__file__))+'/../../docs/playtests/'
out=[]
for f in sorted(glob.glob(D+'friends/*log.txt')+glob.glob(D+'josh/*.csv')):
    who='Josh' if '/josh/' in f else 'Gary' if 'gary' in f else 'Adam'
    L=open(f,encoding='utf8').read().split('\n');i=next(i for i,l in enumerate(L) if l.startswith('run,game,'))
    for r in csv.DictReader(L[i:]):
        if not((r['run'] or '').isdigit() and (r['ball'] or '').isdigit() and (r['pins_down'] or '').isdigit()):continue
        r={k:v for k,v in r.items() if k};r['who']=who;r['log']=f.split('/')[-1][:32];out.append(r)
seen=set();o=[]
for r in out:
    k=(r['who'],r['run'],r['game'],r['ball'],r['start'],r['aim'],r['board_before'])
    if k in seen:continue
    seen.add(k);o.append(r)
json.dump(o,open('/tmp/hb/balls.json','w'))
import collections
print(len(out),len(o),collections.Counter(r['who'] for r in o))
g=collections.defaultdict(list)
for r in o:g[(r['log'],r['run'],int(r['game']))].append(r)
f=lambda x:float(str(x).replace('+','') or 0)
import statistics as S
for w in('Josh','Gary','Adam'):
    R=[r for r in o if r['who']==w];n=len(R)
    print(w,n,'zero-pin %.1f%%'%(100*sum(int(r['pins_down'])==0 for r in R)/n),'pins/ball %.2f'%S.mean(int(r['pins_down']) for r in R),'share of board value %.2f'%S.mean(min(3,f(r['value_down'])/max(1,f(r['board_value']))) for r in R),
     '|bend| med',S.median(abs(f(r['bend'])) for r in R),'bend>=80 %.0f%%'%(100*sum(abs(f(r['bend']))>=80 for r in R)/n),'|start| med',S.median(abs(f(r['start'])) for r in R),'ms mean %.0f sd %.0f'%(S.mean(f(r['timing_ms']) for r in R),S.pstdev(f(r['timing_ms']) for r in R)),'drift!=0 %.0f%%'%(100*sum(f(r['drift_px'])!=0 for r in R)/n),'setup med',S.median(f(r['setup_seconds']) for r in R),'cost/ball %.1f'%S.mean(f(r['cost']) for r in R),'next %.0f%%'%(100*sum(r['next']!='0' for r in R)/n))
print(collections.Counter(r['boss'] for r in o).most_common(40))
print(collections.Counter(r['gear'] for r in o).most_common(10)); print(collections.Counter(r['ball_used'] for r in o))
