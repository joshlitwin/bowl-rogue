#!/usr/bin/env python3
"""The two fixed files behind the numbers dashboard (28 December): the runs in the pasted game logs, one row a run in the league Sheet's own columns, and the test player's boss games.
usage: python3 tools/numbers/build.py OUTDIR"""
import csv,glob,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));N=json.load(open(H+'/names.json'));D=H+'/../../docs/playtests/';out=sys.argv[1];me=open(__file__).read()
def pin(t):
    m=re.match(r'([a-z]+)(\d?)$',t);return N['pins'].get(m[1],m[1])+(' L'+m[2] if m[2] else '')
rows=[];files=sorted(glob.glob(D+'friends/*log.txt')+glob.glob(D+'josh/*.csv'))
for no,f in enumerate(files,1):
    L=open(f,encoding='utf8').read().split('\n');i=next(i for i,l in enumerate(L) if l.startswith('run,game,'));runs={}
    for r in csv.DictReader(L[i:]):
        if (r['run'] or '').isdigit() and (r['ball'] or '').isdigit() and re.match('[a-z]',r['your_ten'] or ''):runs.setdefault(r['run'],[]).append(r)
    top={};j=next((j for j,l in enumerate(L) if l.startswith('run,balls,pairs')),None)
    for l in L[j+1:] if j else []:
        c=l.split(',')
        if not c[0].isdigit():break
        if len(c)>7 and c[7]!='none':top[c[0]]='; '.join(x.strip() for x in c[7].split(';'))
    for k,R in runs.items():
        if int(R[0]['game'])==1 and int(R[0]['target'])!=60:continue   # a league night: its own targets, three games
        last=max(int(r['game']) for r in R);R=[r for r in R if r['boss']!='The ancient god'];z=[r for r in R if int(r['game'])==last][-1];g=[r for r in R if r['game']==z['game']];net=lambda a:round(sum(float(r['net'] or 0) for r in a));s=net(g);T=int(z['target']);met=[]
        for r in R:
            if r['boss'] and (r['game'],r['boss']) not in met:met.append((r['game'],r['boss']))
        beat=s>=T;end='won' if beat and int(z['game'])>=18 else 'left' if beat else 'lost'
        rows.append({'log':no,'ended':end,'game':int(z['game']),'boss':z['boss'] ,'score':s,'target':T,'bosses met':', '.join(b for _,b in met),'points':net(R),'pins kept':', '.join(' with '.join(pin(x) for x in p.split('+')) for p in z['your_ten'].split() if p!='plain' and re.match('[a-z]',p))+(' | points: '+top[k] if k in top else '')})
json.dump({'rows':rows,'meta':[{'label':'build.py','value':me,'type':'code','lang':'python'},{'label':'Input','value':', '.join(os.path.basename(f) for f in files)}]},open(out+'/logs.json','w'),ensure_ascii=False)
B={}
for r in json.load(open(H+'/boss-test.json')):
    if r['bo']=='climb':continue   # Head to head has no fixed target, so the test can't tell who won
    B.setdefault(r['bo'],[]).append(r)
pc=lambda a:round(100*sum(x['won'] for x in a)/len(a))
json.dump({'rows':[{'boss':N['bosses'][b],'games':len(a),'won':sum(x['won'] for x in a),'win_pct':pc(a),**{k:pc([x for x in a if x['r']==k]) for k in('growers','neighbours','redline')}} for b,a in B.items()],'meta':[{'label':'build.py','value':me,'type':'code','lang':'python'},{'label':'Input','value':'boss-test.json, from tools/gear-you-use/balance.js --bosses'}]},open(out+'/boss-test-out.json','w'),ensure_ascii=False)
for r in rows:print(r['log'],r['ended'],r['game'],r['boss'],r['score'],r['target'],r['bosses met'],'|',r['pins kept'][-150:])
