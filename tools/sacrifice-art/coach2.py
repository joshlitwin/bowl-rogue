#!/usr/bin/env python3
"""Coach, round 2 (31 December, 17:55: "None read well on the lane"). Drawn at lane size first, one big plain shape each (LANE below); PixelLab's shop pictures were made to match.
The stopwatch and the clipboard leave the pin's outline on the lane, so the shape itself says what it is.
usage: python3 tools/sacrifice-art/coach2.py [SHEET.png] [--page]"""
import sys,os,importlib.util as U
A=sys.argv;H=os.path.dirname(os.path.abspath(__file__));q=[p for p in sys.path if os.path.abspath(p or '.')!=H];sys.path[:]=q
sp=U.spec_from_file_location('sac_looks',H+'/looks.py');L=U.module_from_spec(sp);sp.loader.exec_module(L)
from PIL import Image
K,RT,PL=L.K,L.RT,L.PL;I=K.I;r=I.ramp;C=I.C
SKN=r('b87850 dca070 fbcd9c fcdcb8 fff0dc');WHT=r('a8b0bc c8ced8 eceff4 ffffff ffffff');RED=r('8c0c14 b81820 e42830 f04c44 ff9a88')
PAL={'1':'e42830','3':'181418','4':'ffffff'}
LANE={'r2-tracksuit':(lambda x,y,l:C(SKN,l) if y<6 else C(RED,l),{1:'..444..',2:'..444..',6:'..141..',**{y:'4..4..4' for y in range(7,15)}}),
 'r2-striped':(lambda x,y,l:C(SKN,l) if y<6 else C(WHT,l),{1:'..333..',2:'..333..',3:'..33333',6:'..3.3..',**{y:'3.3.3.3' for y in range(7,15)},15:'.3.3.3.'})}
OWN=dict(k='2a160e',L='e8ecf0',S='a3aeb2',D='6a747c',w='ffffff',R='e42830',b='181418',T='c38956',t='a46a42',B='7e4a2c',M='c8d0d4',m='939ca0')
FULL={'r2-playbook':['...kkk...','..kTtBk..','..kTtBk..','..kTtBk..','...kBk...','..kMMmk..','kkkMMmkkk','kTTMMmttk','kTwwwwwBk','kTRwwwRBk','kTwRwRwBk','kTwwRwwBk','kTwRwRwBk','kTRwwwRBk','kTwwwwwBk','kTBBBBBBk','kkkkkkkkk','.........']}
FULL['r2-stopwatch']=['...kkk...','..kLSDk..','..kLSDk..','..kLSDk..','...kSk...','...kSk.kk','...kSkkRR','...kSkkRk','..kkkkkk.','.kkSSSkk.','.kSwwwSk.','kSwwRwwDk','kSwwRwwDk','kSwwRRwDk','kSwwwwwDk','.kSwwwDk.','.kkDDDkk.','...kkk...']
def pin(n):
    K.R.make(n,n);a,b=(Image.open(f'{K.S.OUT}/r2/{n}-{z}.png').convert('RGBA') for z in('shop','l9'))
    if n in FULL:
        g=FULL[n];g=[x for x in g if x.strip('.')];g=['.'*9]*(18-len(g))+g;b=Image.new('RGBA',(9,18))
        for y,row in enumerate(g):
            for x,c in enumerate(row):
                if c!='.':b.putpixel((x,y),(*I.hx(OWN[c]),255))
    else:f,rows=LANE[n];b=K.T.grid(I.Pin(0).fill(lambda x,y,l,u,v:f(x,y,l)).im,rows,**PAL)
    b.save(f'{K.S.OUT}/r2/{n}-l9.png');x=f'{K.S.OUT}/r2/{n}-l12.png'
    if os.path.exists(x):os.remove(x)
    return a,b
SET=[('Stopwatch','r2-stopwatch'),('Clipboard','r2-playbook'),('Striped shirt','r2-striped'),('Red tracksuit','r2-tracksuit')]
if __name__=='__main__':
    T=[tuple(Image.open(f'{PL}/today/coach{z}.png').convert('RGBA') for z in('','-l9'))]+[pin(n) for _,n in SET]
    if len(A)>1 and A[1][:2]!='--':
        S=Image.new('RGB',(5*200,300),'#b98042')
        for i,(a,b) in enumerate(T):
            x=i*200;q=a.resize((a.width*4,a.height*4),0);S.paste(q,(x+2,186-q.height),q);q=b.resize((72,144),0);S.paste(q,(x+112,40),q)
            for j,c in enumerate(('#b98042','#6b4a5e','#3f3868')):S.paste(c,(x+j*48,200,x+j*48+48,300));q=b.resize((27,54),0);S.paste(q,(x+10+j*48,204),q);S.paste(b,(x+19+j*48,270),b)
        S.save(A[1])
    if '--page' in A:L.page('sacrifice-designs-2','tl-sacrifice-designs-2','Coach, round 2',(('Coach',SET),),[],[('coach','Coach animation','It gets up right where it fell, blows its whistle twice and walks off the lane.')],{'r2-stopwatch'},pin,PL+'/sprites/on-lane')   # on-lane: one still each from the filmed copy (lab.py DIR LOOK, film.js coach, frame 27, 36x30 round the pin)
