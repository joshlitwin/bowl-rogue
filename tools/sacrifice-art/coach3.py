#!/usr/bin/env python3
"""Coach, round 3 (31 December, 19:50): Yes to the red tracksuit, then "Even tracksuit could use some improvement - does it look like the other 'human' characters". It didn't: no face, a narrow neck,
flat red. Redrawn by hand on the human pins' build (Captain, Leadoff, Last call): 22x42, a head nearly as wide as the shoulders, a face, three shades and one prop.
usage: python3 tools/sacrifice-art/coach3.py [SHEET.png] [--page]"""
import sys,os,importlib.util as U
A=sys.argv;H=os.path.dirname(os.path.abspath(__file__));sys.path[:]=[p for p in sys.path if os.path.abspath(p or '.')!=H]
sp=U.spec_from_file_location('sac_looks',H+'/looks.py');L=U.module_from_spec(sp);sp.loader.exec_module(L)
from PIL import Image
K,RT,PL=L.K,L.RT,L.PL;hx=K.I.hx
C=dict(zip('1WvVrRqQsStmMkEgGDcw',('2a160e ffffff dbdce1 b4b8c2 d8222a b0161f 860c18 f25a54 efb68f d4935f a9683c 5a3418 7c4a26 1c0d0a ffffff f6ca63 ffe9a0 bc7f3d 1c1a22 f4f1ea').split()))
# the body: each row's outline columns, as Captain's
SPAN={17:(3,18),18:(3,18),19:(3,18),20:(2,19),21:(2,19),22:(1,20),23:(1,20),24:(1,20),25:(0,21),26:(0,21),27:(0,21),28:(0,21),29:(0,21),30:(0,21),31:(0,21),32:(1,20),33:(1,20),34:(1,20),35:(2,19),36:(2,19),37:(2,19),38:(3,18),39:(3,18),40:(4,17)}
def row(s):assert len(s)%2==0,s;p=(22-len(s))//2;return '.'*p+s+'.'*p
MAN=['11111111','11WWWWWvvv11','1WWWWWWWWWvvv1','1WWWWrrRWWWvv1','1WWWWWrrrRWWWvV1','1WWWWWrrRRWWvvV1','1rrrrrrrrrRRRRR1','1qqqqqqqqqqqqqqqq1','111111111111111111',
 '1tsssssssSt1','1smmmssmmmS1','1ssksssskSS1','1ssssSSssSS1','1sMmmmmmmmS1','1smmmttmmmS1','1ssssssssSS1','1ssssssSSS11']
WOM=['11111111','11MMMMMMmm11','1MMMMMMMmmmmm1','1MMMMMMMMmmmmmm1','1rrrrrrrrrRRRRR1','1rrrWWWWrrRRRRR1','1qqqqqqqqqqqqqqqq1','111111111111111111',
 '1mmssssssSmmm1','1mmsssssssSmm1','1mskksssskkSm1','1mssksssskSSm1','1mssssSssSSSm1','1mmssssssSSmm1','1m1ssrrrSSS1m1','1m1sssssSSS1m1','1111ssSSSS1111']
def paint(head,cord='c'):
    im=Image.new('RGBA',(22,42));put=lambda x,y,c:im.putpixel((x,y),(*hx(C[c]),255))
    for y,s in enumerate(head):
        for x,c in enumerate(row(s)):
            if c!='.':put(x,y,c)
    for y,(a,b) in SPAN.items():
        for x in range(a,b+1):
            if x in(a,b):put(x,y,'1');continue
            t=(x-a)/(b-a);c='Q' if t<.16 and 21<y<30 else 'r' if t<.55 else 'R' if t<.84 else 'q'
            if y>=39:c='R' if t<.55 else 'q'
            e=min(x-a,b-x)
            if y>=20 and y<39 and e in(3,4):c='W' if x-a==e else 'v'   # the two white stripes down each side
            put(x,y,c)
        if y>18:put(10,y,'v');put(11,y,'q')   # the zip
    for x in range(5,17):put(x,41,'1')
    for y,s in {17:'rWvsssSvWR',18:'rrWvsSvWRR',19:'rrrWvvWRRR',20:'rrrrWWRRRR'}.items():   # a white collar, open at the neck
        for i,c in enumerate(s):put(6+i,y,c)
    for x,y in((6,19),(7,20),(7,21),(8,22),(9,23),(15,19),(14,20),(14,21),(13,22),(12,23)):put(x,y,cord)
    for y,s in enumerate(['.11111...','1gGGGg111','1GkkGgGg1','1GkkgggD1','1gggD1111','.1DD1....','..11.....']):   # the whistle: a big round chamber, a short mouthpiece. A long thin one read as a handgun
        for x,c in enumerate(s):
            if c!='.':put(7+x,23+y,c)
    return im
RED=K.r('860c18 b0161f d8222a e8383a f25a54');SKN=K.r('a9683c d4935f efb68f f4c4a0 fbd8bc')
PAL={k:C[k] for k in C};BODY={6:'..WsW..',7:'.crrRc.',8:'WrcrcRv',9:'WrgGgRv',10:'WrgkDRv',11:'WrrDRRv',12:'WrrrRRv',13:'WrrrRRv',14:'WrrrRRv',15:'.WrRRv.'}
LANE={'tracksuit-moustache':{1:'..WWv..',2:'..rrR..',3:'..ssS..',4:'..mmm..',5:'..sSS..',**BODY},'tracksuit-visor':{1:'..MMm..',2:'..rrR..',3:'..ssS..',4:'..msm..',5:'..msm..',**BODY}}
HD={'tracksuit-moustache':MAN,'tracksuit-visor':WOM}
def pin(n):
    a=paint(HD[n]);b=K.T.grid(K.I.Pin(0).fill(lambda x,y,l,u,v:K.C(SKN if y<6 else RED,l)).im,LANE[n],**PAL)
    a.save(f'{K.S.OUT}/r2/{n}-shop.png');b.save(f'{K.S.OUT}/r2/{n}-l9.png');return a,b
SET=[('Cap and moustache','tracksuit-moustache'),('Visor and long hair','tracksuit-visor')]
if __name__=='__main__':
    for _,n in SET:pin(n)
    if '--page' in A:L.page('sacrifice-designs-3','tl-sacrifice-designs-3','Coach, round 3',(('Coach',[('First tracksuit','r2-tracksuit')]+SET),),[],[],{'tracksuit-moustache'},lambda n:tuple(Image.open(f'{K.S.OUT}/r2/{n}-{z}.png').convert('RGBA') for z in('shop','l9')),PL+'/sprites/on-lane')
