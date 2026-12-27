#!/usr/bin/env python3
"""Josh's picked looks (27 December, 16:31) over the stand-ins in art.json. Picket fence has no Yes yet: the blue sky one stands in.
usage: python3 tools/backlog-pins/art.py && python3 tools/backlog-pins/pixellab_picked.py && python3 tools/backlog-pins/build.py"""
import json,os,sys
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import pixellab_takes as K
CH=K.I.CH;F=H+'/art.json'
def pack(im):
    pal=[];d=''
    for r,g,b,a in im.convert('RGBA').get_flattened_data():
        if a<128:d+='0';continue
        c='%02x%02x%02x'%(r,g,b)
        if c not in pal:pal.append(c)
        d+=CH[pal.index(c)+1]
    return dict(w=im.width,h=im.height,p=pal,d=d)
def gear(im):
    p=[];s=[]
    for q in im.get_flattened_data():
        if q[3]<128:s.append(-1);continue
        h='#%02x%02x%02x'%q[:3]
        if h not in p:p.append(h)
        s.append(p.index(h))
    return dict(w=im.width,h=im.height,p=p,s=s)
# the pin's file, and the four colours the game breaks it into: light, main, second, dark
PICK=dict(picket=('picket-a','ffffff 5cb4ee 4a9cdc 2a5a86'),captain=('captain-b','ffffff f8c83c 1c2c60 0c1230'),leadoff=('leadoff-b','ffffff d81c24 34488c 1a2450'),
 early=('early-robin-a','ffffff ff6a0c 6a4630 3a2418'),banner=('banner-champion','ffe07a d81c24 ecc090 7a1018'),lastcall=('lastcall-conductor','ffffff f8c83c 285a34 10301c'))
if __name__=='__main__':
    A=json.load(open(F))
    for k,(n,c) in PICK.items():
        a,b=K.pin(n);A['pins'][k].update(shop=pack(a),l9=pack(b));w,l,m,d=('#'+x for x in c.split());A['pal'][k]=dict(w=w,l=l,m=m,d=d,R=l,r=d)
    A['gear']['overkill']=gear(K.gauge('overkill-41',True)[0]);A['dial']=K.I.url(K.gauge('overkill-41',False,False))
    json.dump(A,open(F,'w'),separators=(',',':'))
