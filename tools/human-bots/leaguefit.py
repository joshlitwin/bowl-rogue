#!/usr/bin/env python3
# League shopping: starts from what people do in the main game's shop (shop-weights.json) and moves only as far as their league racks ask (leagueshop.js).
# Writes one set of weights with each night left out, to test on that night, and one from all of them.   python3 tools/human-bots/leaguefit.py DIR     DIR holds shop-DD.json
import json,glob,os,re,sys,numpy as np
from scipy.optimize import minimize
D=sys.argv[1];HERE=os.path.dirname(os.path.abspath(__file__));M=json.load(open(HERE+'/shop-weights.json'));nF=len(M['w'])
V=[v for f in sorted(glob.glob(D+'/shop-??.json')) for v in json.load(open(f))];nights=sorted({v['night'] for v in V})
T=sorted({a['t'] for v in V for d in v['D'] for a in d['A'] if a['t'] and a['k']<5}|set(M['pin']));O=sorted({a['p'] for v in V for d in v['D'] for a in d['A'] if a['k']==2}|set(M['onto']))
ti={t:nF+i for i,t in enumerate(T)};oi={t:nF+len(T)+i for i,t in enumerate(O)};n=nF+len(T)+len(O)
w0=np.r_[M['w'],[M['pin'].get(t,0) for t in T],[M['onto'].get(t,0) for t in O]];L2=np.r_[np.full(nF,.12),np.full(n-nF,1.0)]
def mat(d):
    X=np.zeros((len(d['A']),n))
    for i,a in enumerate(d['A']):
        X[i,:nF]=a['v']
        if a['t'] and a['k']<5:X[i,ti[a['t']]]=1
        if a['k']==2:X[i,oi[a['p']]]=1
    return X
C=[(v['night'],mat(d),d['ch']) for v in V for d in v['D']]
def fit(K):
    def f(w):
        t=0;g=np.zeros(n)
        for _,X,c in K:
            z=X@w;m=z.max();p=np.exp(z-m);s=p.sum();p/=s;t-=(z[c]-m-np.log(s))/3;g-=(X[c]-p@X)/3   # each rack is there in three orders
        e=w-w0;return t+(L2*e*e).sum(),g+2*L2*e
    return minimize(f,w0,jac=True,method='L-BFGS-B').x
def ll(w,K):
    a=b=0
    for _,X,c in K:z=X@w;z=z-z.max();a+=z[c]-np.log(np.exp(z).sum());b+=z.argmax()==c
    return a/len(K),100*b/len(K)
save=lambda w,p:json.dump(dict(w=[float(x) for x in w[:nF]],pin={t:float(w[i]) for t,i in ti.items()},onto={t:float(w[i]) for t,i in oi.items()}),open(p,'w'))
A=[];B=[]
for q in nights:
    te=[c for c in C if c[0]==q];w=fit([c for c in C if c[0]!=q]);save(w,f'{D}/w-{q[-2:]}.json');A.append((len(te),)+ll(w,te));B.append((len(te),)+ll(w0,te))
m=lambda R,i:sum(r[0]*r[i] for r in R)/sum(r[0] for r in R)
print(f'nights left out: log-lik {m(A,1):.2f} a choice (main game weights {m(B,1):.2f}); first guess right {m(A,2):.0f}% (main game {m(B,2):.0f}%)')
w=fit(C);save(w,HERE+'/shop-weights-league.json');from_=__import__('re').search(r"SHF=\[(.*?)\];",open(HERE+'/shop.js').read(),re.S)[1].split("','")
for a,x,y in sorted(zip([s.strip("'") for s in from_],w0,w),key=lambda r:-abs(r[2]-r[1]))[:9]:print(f'  {a:42}{x:6.2f} ->{y:6.2f}')
