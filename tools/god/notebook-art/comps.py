import sys,pickle,os,time
from scene import *;from draw import *;from PIL import Image
hx=lambda s:np.array([[int(c[i:i+2],16) for i in(0,2,4)] for c in s.split()])
PAP=hx('2a1420 5c303a 98584a cc8e62 e8bd86 f6dcaa ffeec8');BRD=hx('06040c 0e0812 1a0e18 2b151c 42201e 642e22 8f4126');SKN=hx('240f12 47201c 6c3524 91502f b06d42 cf8a56');PEN=hx('2c0a14 5c1018 9c1c1c d4342a f8694a');WOD=hx('5a3424 a06c44 dca870 f4d09a');NAI=hx('6c3524 a8654a cf9070 eeb898')
HOT=hx('ff8a4a')[0];INK={3:hx('1c1018 1c1018 1e1018 201018 24121a 261420 281620'),2:hx('1e1018 341a26 4c2a2e 5c3634 6a4038 744a40 7c5246'),1:hx('241220 482630 744440 9a6a50 b48c66 c4a07a d0b088')}
RED=[hx('5a1020 7c1820 a42420 bc3226 cc4230 d85440 e06a52'),hx('4c0818 6c0c1a 921418 ac1a1a c02420 cc2c24 d8362a')]
def shade(R,edge=None,lines=True,warm=True):
    d=down(R,('light','bv','wall2'));return d
def paint(R,sheet,board,cover=None,rim=True):
    """turn the sculpture into flat colour: a ramp per thing, dark edges between things"""
    lam,sh=R['lam'],R['sh'];fall=R['fall'];n=R['N']
    R['light']=np.clip((.16+.86*lam*sh/ L[2]*.62)*fall,0,1.3)
    R['sk']=np.clip(.10+.95*np.clip(lam,0,1)*(.25+.75*sh)*fall+.10*n[...,2],0,1.2)
    R['wf']=R['wall'].astype(float);R['zz']=R['Z'];R['uu']=R['u'];R['vv']=R['v']
    if 'pt' not in R:R['pt']=np.zeros(lam.shape)
    d=down(R,('light','sk','wf','zz','uu','vv','sh','pt'));I=d['id'];out=np.zeros((H,W,3),int);q=lambda v,n:np.clip((v*n).astype(int),0,n-1)
    wall=d['wf']>.5
    # boards
    b=I==0;out[b]=board(d)[b]
    p=I==1;lv=q(d['light']*1.0,7);sheet.lv=lv;out[p]=PAP[lv][p]
    # leaves seen edge on
    w=p&wall;z=np.round(d['zz']).astype(int);wl=np.where(z%2,np.clip(lv-2,2,4),np.clip(lv-3,1,2));out[w]=PAP[wl][w]
    if cover is not None:c=I==2;out[c]=cover(d,lv)[c]
    pg=p&~wall
    for l in(1,2,3):m=pg&(sheet.I==l);out[m]=INK[l][lv][m]
    red=pg&(sheet.R>0);m=red&(sheet.R==1);
    base=out.copy();out[m]=RED[0][lv][m];m=red&(sheet.R>=2);out[m]=RED[1][lv][m]
    for code,rmp in((10,SKN),(12,NAI)):
        m=I==code;out[m]=rmp[q(d['sk'],len(rmp))][m];base[m]=out[m]
    m=I==11;pt=d['pt'];pv=q(d['sk']*1.05,5);out[m]=PEN[pv][m];wo=m&(pt<13)&(pt>4.2);out[wo]=WOD[q(d['sk']*1.05,4)][wo];base[m]=out[m]
    # dark line between her hand, the pencil and what lies behind
    top=np.isin(I,(10,11,12));grp=np.where(I==12,10,I)
    for dy,dx in((0,1),(1,0),(0,-1),(-1,0)):
        o=np.roll(grp,(dy,dx),(0,1));e=top&(o!=grp)&~((grp==11)&(o==10))
        lit=(dx==1)|(dy==1)
        if lit:e&=(grp==11)
        if 1:out[e]=(36,14,20);base[e]=out[e]
    if rim:
        for dy,dx in((0,1),(1,0)):
            o=np.roll(grp,(dy,dx),(0,1));e=(grp==10)&(~np.isin(o,(10,11)))&(d['sk']>.45);out[e]=(240,140,82);base[e]=out[e]
    return out,base,red
def cached(name,f):
    fn='/tmp/note/build/'+name+'.pkl'
    if os.path.exists(fn):return pickle.load(open(fn,'rb'))
    r=f();pickle.dump(r,open(fn,'wb'));return r
def boards(R,ang,wid,seed,cx=0):
    r=np.random.default_rng(seed)
    SD=r.uniform(-.1,.1,400)
    def f(d):
        x=d['bx'];k=np.floor(x/wid).astype(int);sd=SD[(k+200)%400];fr=x/wid-k;v=d['light']*.95+sd+.02
        gl=fr*wid;y=d['by']+k*97;g1=np.abs(gl-wid*(.34+.05*np.sin(y*.05)))<.5;g2=np.abs(gl-wid*(.7+.06*np.sin(y*.037+2)))<.5;v=v-np.where((g1&(np.mod(y,150)<95))|(g2&(np.mod(y+60,190)<80)),.13,0);lv=np.clip((v*7).astype(int),0,6);lv=np.where(fr*wid<1.15,0,lv);lv=np.where((fr*wid>1.15)&(fr*wid<2.2)&(d['sh']>.5),np.clip(lv+1,0,6),lv);return BRD[lv]
    return f
