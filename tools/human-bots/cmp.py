import json,sys,numpy as np
def load(p):return json.load(open(p+'0.json'))+json.load(open(p+'1.json'))
for p in sys.argv[1:]:
    R=load(p);print('==',p,len(R),'games')
    for nm,S in [('all',R)]+[(w,[r for r in R if r['who']==w]) for w in('Josh','Gary','Adam')]+[('games 1-6',[r for r in R if r['game']<=6]),('games 7-12',[r for r in R if 7<=r['game']<=12]),('games 13-18',[r for r in R if r['game']>12]),('boss games',[r for r in R if r['boss']])]:
        if not S:continue
        A=[x for r in S for x in r['res']];print('%-12s %3d | won: person %3.0f%% bot %3.0f%% | balls in a won game: %.1f / %.1f | pins a ball %.2f / %.2f | no-pin balls bot %.1f%% | games where they agree on win/loss %.0f%%'%(nm,len(S),100*np.mean([r['hw'] for r in S]),100*np.mean([x['won'] for x in A]),np.mean([r['hb'] for r in S if r['hw']]),np.mean([x['b'] for x in A if x['won']]),sum(r['hn'] for r in S)/sum(r['hb'] for r in S),sum(x['n'] for x in A)/sum(x['b'] for x in A),100*sum(x['z'] for x in A)/sum(x['b'] for x in A),100*np.mean([np.mean([x['won']==r['hw'] for x in r['res']]) for r in S])))
