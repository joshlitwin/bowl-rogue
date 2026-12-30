import json,numpy as np,math
R=json.load(open('f0.json'))+json.load(open('f1.json'))
ok=[r for r in R if r['act']['n']==r['ld']];near=[r for r in R if abs(r['act']['n']-r['ld'])<=1]
print(len(R),'pins exact %.0f%%'%(100*len(ok)/len(R)),'within 1 %.0f%%'%(100*len(near)/len(R)))
sc=np.array([[r['ls'],r['act']['s']] for r in R],float);print('score corr',np.corrcoef(sc.T)[0,1])
M=[r for r in R if r['need']>0 and not r['h'][3]]   # not yet won by this ball
for w in('Josh','Gary','Adam','all'):
    X=[r for r in M if w=='all' or r['who']==w]
    f=lambda k,c:np.mean([r[k][c] for r in X])
    bi=3
    H=np.array([r['h'] for r in X],float);B=np.array([r['b'][3:] for r in X],float);bv=np.array([max(1,r['bv']) for r in X])
    G=np.array([max(c[4] for c in r['C']) for r in X],float)
    print(w,len(X),'pins H %.2f B %.2f'%(H[:,0].mean(),B[:,0].mean()),'| 0-1 pins H %.0f%% B %.0f%%'%(100*(H[:,0]<=1).mean(),100*(B[:,0]<=1).mean()),'none H %.1f%% B %.1f%%'%(100*(H[:,0]==0).mean(),100*(B[:,0]==0).mean()),'| score H %.1f B %.1f best-available %.1f'%(H[:,1].mean(),B[:,1].mean(),G.mean()),'| crossing cost H %.2f B %.2f'%(H[:,2].mean(),B[:,2].mean()),'| 7+ pins H %.0f%% B %.0f%%'%(100*(H[:,0]>=7).mean(),100*(B[:,0]>=7).mean()),
      '| human score percentile among candidates %.0f'%(100*np.mean([np.mean([r['h'][1]>=c[4] for c in r['C']]) for r in X])))
    print('   strikes H %.1f%% B %.1f%%'%(100*H[:,8].mean(),100*B[:,8].mean()),'left on board H %.1f B %.1f'%(H[:,5].mean(),B[:,5].mean()),'straight line H %.0f%% B %.0f%%'%(100*np.mean([abs(r['hl'][2])<10 for r in X]),100*np.mean([abs(r['b'][2])<10 for r in X])),'edge start B %.0f%% H %.0f%%'%(100*np.mean([abs(r['b'][0]-180)>110 for r in X]),100*np.mean([abs(r['hl'][0]-180)>110 for r in X])))
# by ball number
print('ball: pins H/B, score H/B')
for b in range(1,11):
    X=[r for r in M if r['ball']==b]
    if len(X)>20:print(b,len(X),'%.1f/%.1f'%(np.mean([r['h'][0] for r in X]),np.mean([r['b'][3] for r in X])),'%.0f/%.0f'%(np.mean([r['h'][1] for r in X]),np.mean([r['b'][4] for r in X])))
