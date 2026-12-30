# which line does a person pick? conditional logit over the candidate lines on the same board, fitted per person, tested on runs left out
import json,numpy as np,sys
from scipy.optimize import minimize
R=json.load(open('f0.json'))+json.load(open('f1.json'));M=[r for r in R if r['need']>0]
# feats: n,score,cost,win,last,left value,hot,left count,strike,utility
N=['share of the points on offer','share of pins down','crossing cost','wins now','knocks nothing down','value about to cross','lookahead of the bot','value left standing','strike','near last line','straight','edge start']
def X(L,f,r,mx,umax):
    bv=max(4,r['bv']);n,s,c,w,la,vl,hot,nl,st,u=f;pl=r['pl'] or [180,180,0]
    d=(abs(L[0]-pl[0])+abs(L[1]-pl[1])+abs(L[2]-pl[2])/2)/100
    return[max(0,s)/max(1,mx),n/r['np'],max(-1,min(2,c/bv)),w,n==0,min(3,hot/bv),0 if w or umax>9e5 else u/max(1,umax),0 if w or la else min(4,vl/bv),st,-d if r['pl'] else 0,abs(L[2])<10,abs(L[0]-180)>110]
D=[]
for r in M:
    C=[(c[:3],c[3:]) for c in r['C']]+[(r['hl'],r['h'])];mx=max(f[1] for _,f in C);um=max(f[9] for _,f in C)
    A=np.array([X(L,f,r,mx,um) for L,f in C],float);D.append((r,A))
def nll(w,D,l2=.5):
    t=0;g=np.zeros_like(w)
    for r,A in D:
        z=A@w;m=z.max();p=np.exp(z-m);s=p.sum();p/=s;t-=z[-1]-m-np.log(s);g-=A[-1]-p@A
    return t+l2*w@w,g+2*l2*w
def fit(D):return minimize(nll,np.zeros(len(N)),args=(D,),jac=True,method='L-BFGS-B').x
runs=sorted({(r['log'],r['run']) for r,_ in D});rng=np.random.default_rng(1);rng.shuffle(runs)
folds=[set(map(tuple,runs[i::5])) for i in range(5)]
def score(w,D):
    ll=[];rk=[];dn=[];ds=[]
    for r,A in D:
        z=A@w;p=np.exp(z-z.max());p/=p.sum();ll.append(np.log(p[-1]));rk.append((z[:-1]>z[-1]).mean())
        n=A[:,1]*r['np'];dn.append((p@n,n[-1]))
    return np.mean(ll),np.median(rk),np.array(dn)
ev=[];
for F in folds:
    tr=[d for d in D if (d[0]['log'],d[0]['run']) not in F];te=[d for d in D if (d[0]['log'],d[0]['run']) in F]
    w=fit(tr);a=score(w,te);b=score(np.zeros(len(N)),te);ev.append((len(te),a[0],b[0],a[1],a[2].mean(0)))
n=sum(e[0] for e in ev);print('held-out runs: log-lik per ball %.2f vs uniform %.2f; human line outranks this share of the others (median): %.0f%%'%(sum(e[0]*e[1] for e in ev)/n,sum(e[0]*e[2] for e in ev)/n,100*(1-np.mean([e[3] for e in ev]))))
br=[]
for r,A in D:
    u=np.array([c[12] for c in r['C']]);br.append((u>r['h'][9]).mean())
print('same measure, ranked by the bot\'s own value: %.0f%%'%(100*(1-np.median(br))))
W={'all':fit(D)}
for w in('Josh','Gary','Adam'):W[w]=fit([d for d in D if d[0]['who']==w])
print('%-32s'%''+' '.join('%7s'%k for k in W))
for i,k in enumerate(N):print('%-32s'%k+' '.join('%7.2f'%W[p][i] for p in W))
json.dump({k:list(v) for k,v in W.items()},open('w.json','w'))
