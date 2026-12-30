#!/usr/bin/env python3
"""Puts Josh's picks from labs/last-round-designs/ into the game: a pin's shop and lane pictures in PINART (and assets/pixellab/pin-facelift/ship.json), a piece of gear's in PLG.
Run looks.py first, then node tools/version-stamp.js.   usage: python3 tools/last-round/ship.py dwood=piggy-bank trade=trade-arrows ..."""
import sys,os,re,json
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');sys.path[:0]=[H]
import looks as K,open3 as O
from PIL import Image
CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
def pin(im):
    pal=[''];d=[]
    for r,g,b,a in list(im.convert('RGBA').getdata()):
        if a<40:d.append('0');continue
        c='%02x%02x%02x'%(r,g,b)
        if c not in pal:pal.append(c)
        d.append(CH[pal.index(c)])
    return{'w':im.width,'h':im.height,'p':pal[1:],'d':''.join(d)}
def gear(im):
    p=[];s=[]
    for r,g,b,a in list(im.getdata()):
        if a<128:s.append(-1);continue
        h='#%02x%02x%02x'%(r,g,b)
        if h not in p:p.append(h)
        s.append(p.index(h))
    return{'w':im.width,'h':im.height,'p':p,'s':s}
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
gp=RT+'/labs/first-run-guide/index.html';s=open(gp,encoding='utf8').read();sp=RT+'/assets/pixellab/pin-facelift/ship.json';ship=json.load(open(sp))
D=json.JSONDecoder()
for a in sys.argv[1:]:
    k,n=a.split('=')
    if n in K.LANE or n in O.LANE:   # round 3's are drawn on the plain pin, so they stand as wide as it does
        e=K.R.make(n,n) if n in K.LANE else ship['plain'];a_,b=(K if n in K.LANE else O).pin(n);v={'shop':pin(a_),'l9':pin(b),'bhw':e['bhw']};i=s.index('window.PINART=')+14;P,z=D.raw_decode(s,i);assert k in P
        P[k]=v;s=s[:i]+J(P)+s[z:]
        if k in ship:ship[k]=v
        print(k,n,'shop',v['shop']['w'],'x',v['shop']['h'],'bhw',v['bhw'])
    else:
        v=gear(K.red(n));m=[x for x in re.finditer(r'Object\.assign\(PLG,(?=\{)',s)];ok=0
        for x in m:
            P,z=D.raw_decode(s,x.end())
            if k in P:P[k]=v;s=s[:x.end()]+J(P)+s[z:];ok=1;break
        assert ok,k;print(k,n,len(v['p']),'colours')
open(gp,'w',encoding='utf8').write(s);json.dump(ship,open(sp,'w'),separators=(',',':'))
