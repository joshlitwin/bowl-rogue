#!/usr/bin/env python3
# What does a person do at the counter? A choice model over everything they could have done (shoplog.js), tested on runs left out of the fit.
#   python3 tools/human-bots/shopfit.py shops.json OUT.json
import json,sys,numpy as np
from scipy.optimize import minimize
S=json.load(open(sys.argv[1]));F=S['names'];nF=len(F);V=S['visits']
T=sorted({a['t'] for v in V for d in v['D'] for a in d['A'] if a['t']});P=sorted({a['p'] for v in V for d in v['D'] for a in d['A'] if a['p'] and a['k'] in(2,)})
ti={t:nF+i for i,t in enumerate(T)};pi={p:nF+len(T)+i for i,p in enumerate(P)};n=nF+len(T)+len(P)
def mat(d,names=True):
    M=np.zeros((len(d['A']),n))
    for i,a in enumerate(d['A']):
        M[i,:nF]=a['v']
        if names and a['t'] in ti and a['k']<5:M[i,ti[a['t']]]=1
        if names and a['k']==2 and a['p'] in pi:M[i,pi[a['p']]]=1
    return M
L2=np.r_[np.full(nF,.15),np.full(n-nF,1.2)]
def fit(D):
    def f(w):
        t=0;g=np.zeros(n)
        for M,c in D:
            z=M@w;m=z.max();p=np.exp(z-m);s=p.sum();p/=s;t-=z[c]-m-np.log(s);g-=M[c]-p@M
        return t+(L2*w*w).sum(),g+2*L2*w
    return minimize(f,np.zeros(n),jac=True,method='L-BFGS-B').x
runs=sorted({v['run'] for v in V});np.random.default_rng(2).shuffle(runs)
for nm in(True,False):
    ll=u=top=N=0
    for k in range(5):
        te=set(runs[k::5]);w=fit([(mat(d,nm),d['ch']) for v in V if v['run'] not in te for d in v['D']])
        for v in V:
            if v['run'] in te:
                for d in v['D']:
                    z=mat(d,nm)@w;p=np.exp(z-z.max());p/=p.sum();ll+=np.log(p[d['ch']]);u-=np.log(len(p));top+=z.argmax()==d['ch'];N+=1
    print('with' if nm else 'without','pin names, runs left out: log-lik %.2f a choice, picking blindly %.2f; first guess right %.0f%% of %d'%(ll/N,u/N,100*top/N,N))
w=fit([(mat(d),d['ch']) for v in V for d in v['D']])
for a,b in zip(F,w):print('%-42s%6.2f'%(a,b))
o=sorted(((w[i],t) for t,i in ti.items()),reverse=True);print('liked',[t for _,t in o[:12]],'passed over',[t for _,t in o[-10:]])
c=[sum(d['A'][d['ch']]['k']==k for v in V for d in v['D']) for k in range(9)];print('chosen',c)
json.dump(dict(w=[float(x) for x in w[:nF]],pin={t:float(w[i]) for t,i in ti.items()},onto={t:float(w[i]) for t,i in pi.items()}),open(sys.argv[2],'w'))
