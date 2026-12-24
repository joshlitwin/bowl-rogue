#!/usr/bin/env python3
# The new pins Josh has picked, as sprites for the pins lab: tools/new-pins/picked.json, which art.py puts over its stand-ins.
#   python3 tools/new-pins/picked.py && python3 tools/new-pins/art.py && python3 tools/new-pins/build.py
import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import refine as F,round4 as G,sleeper_takes as Z
P=F.Pin;D=lambda f:(f(P(1)).im,f(P(0)).im)
PICK={'red':(D(F.red_glass),'ff7a4a e02020 a81418 5a0c12'),'prospect':(F.T.make('prospect-b'),'ffd84c 566476 3e4a5a 27303c'),'lockin':(D(F.lock_dial),'f8cc4c 454456 2e2d3a 14131a'),
 'string':(D(F.str_clean),'dcb0ff b05cf8 8a34dc 4e1a86'),'house':(D(F.hou_dealer),'ffffff e0202a 2e2d3a 14131a'),'push':(D(F.pus_dozer),'ffb870 ee6c14 b4c0cc 1e1c24'),
 'regular':(D(G.snow),'ffffff d4e2f2 1f9a90 4a5c80'),'caddie':(D(G.cad_straps),'f8f4ea 3cae66 1e8a4c 0e4a2a'),
 'snooze':(Z.both('cap-blue-awake'),'ffdf80 ffce48 64b4ec 1f5c9c'),'dozing':(Z.both('cap-blue-asleep'),'98d4fa 28588e 183c66 07142f')}   # Sleeper awake and asleep: not his pick yet
def pack(im):
    pal=[];d=''
    for r,g,b,a in im.convert('RGBA').getdata():
        if a<128:d+='0';continue
        c='%02x%02x%02x'%(r,g,b)
        if c not in pal:pal.append(c)
        d+=F.I.CH[pal.index(c)+1]
    return dict(w=im.width,h=im.height,p=pal,d=d)
if __name__=='__main__':json.dump({k:dict(shop=pack(a),l9=pack(b),pal=c.split()) for k,((a,b),c) in PICK.items()},open(os.path.dirname(os.path.abspath(__file__))+'/picked.json','w'),separators=(',',':'))
