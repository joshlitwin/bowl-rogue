import numpy as np,json
for take in ['pins','fun','loop']:
    Lm=np.load('out/%s-L.npy'%take)   # n,8,6
    n=len(Lm);X=Lm.reshape(n,-1)
    def transitions(s):
        # extrema-based: walk, record swings >=0.1 where darker <0.8
        tr=[];ref=s[0];refi=0;dirn=0;ext=s[0];exti=0
        for i in range(1,len(s)):
            v=s[i]
            if dirn>=0 and v>ext: ext,exti=v,i
            if dirn<=0 and v<ext: ext,exti=v,i
            if dirn==0:
                if abs(v-ref)>=0.1 and min(v,ref)<0.8: dirn=1 if v>ref else -1;tr.append(i);ref=v;ext=v;exti=i
            elif dirn==1:
                if ext-v>=0.1 and min(v,ext)<0.8: tr.append(i);dirn=-1;ext=v;exti=i
            else:
                if v-ext>=0.1 and min(v,ext)<0.8: tr.append(i);dirn=1;ext=v;exti=i
        return tr
    full=transitions(Lm.mean((1,2)))
    worst=0;worst_t=None;area_fail=0
    per=[transitions(X[:,b]) for b in range(X.shape[1])]
    # max transitions in any 60-frame window per block -> flashes = transitions/2
    mx=np.zeros(X.shape[1])
    for b,tr in enumerate(per):
        tr=np.array(tr)
        for t in tr:
            k=((tr>=t)&(tr<t+60)).sum()
            if k>mx[b]:mx[b]=k
    fw=0;ft=None
    tr=np.array(full)
    for t in tr:
        k=((tr>=t)&(tr<t+60)).sum()
        if k>fw:fw,ft=k,t/60
    print(take,'full-frame transitions',len(full),'max in 1 s',fw,'at %.2f s'%(ft or 0),'-> flashes/s',fw/2)
    print('  blocks: max transitions in 1 s',int(mx.max()),'; share of screen with >6 transitions (>3 flashes) in some 1 s: %.0f%%'%(100*(mx>6).mean()),'; with >=4: %.0f%%'%(100*(mx>=4).mean()))
    print('  mean frame luminance range %.3f-%.3f'%(Lm.mean((1,2)).min(),Lm.mean((1,2)).max()), 'times',[round(t/60,2) for t in full])
