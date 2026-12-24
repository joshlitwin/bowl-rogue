#!/usr/bin/env python3
# The new pins Josh has picked, as sprites for the pins lab: tools/new-pins/picked.json, which art.py puts over its stand-ins.
#   python3 tools/new-pins/picked.py && python3 tools/new-pins/art.py && python3 tools/new-pins/build.py
import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import refine as F
P=F.Pin;D=lambda f:(f(P(1)).im,f(P(0)).im)
PICK={'red':(D(F.red_glass),'ff7a4a e02020 a81418 5a0c12'),'prospect':(F.T.make('prospect-b'),'ffd84c 566476 3e4a5a 27303c'),'lockin':(D(F.lock_dial),'f8cc4c 454456 2e2d3a 14131a'),
 'string':(D(F.str_clean),'dcb0ff b05cf8 8a34dc 4e1a86'),'house':(D(F.hou_dealer),'ffffff e0202a 2e2d3a 14131a'),'push':(D(F.pus_dozer),'ffe88c ffcc3c c88400 1c1a20')}
def pack(im):
    pal=[];d=''
    for r,g,b,a in im.convert('RGBA').getdata():
        if a<128:d+='0';continue
        c='%02x%02x%02x'%(r,g,b)
        if c not in pal:pal.append(c)
        d+=F.I.CH[pal.index(c)+1]
    return dict(w=im.width,h=im.height,p=pal,d=d)
if __name__=='__main__':json.dump({k:dict(shop=pack(a),l9=pack(b),pal=c.split()) for k,((a,b),c) in PICK.items()},open(os.path.dirname(os.path.abspath(__file__))+'/picked.json','w'),separators=(',',':'))
