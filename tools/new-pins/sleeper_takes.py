#!/usr/bin/env python3
# The Sleeper's PixelLab pairs (24 December), made into shop and lane sprites the way every other pin was, awake and asleep side by side.
#   python3 tools/new-pins/sleeper_takes.py [SHEET.png]     builds labs/archive/sleeper-designs/ and prints how alike each is to the pins in the game
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import takes as T
from PIL import Image,ImageDraw
I=T.I;R=T.R;S=T.S;C=I.C;PL=T.RT+'/assets/pixellab/sleeper';_l=T._l
def load(n):return _l(n) if '/' in n else Image.open(PL+'/reduced/'+n+'.png').convert('RGBA')
def shop(n):
    was=S.load,S.OUT;S.load=load;S.OUT=PL+'/sprites'
    try:R.make(n,n);g=lambda z:Image.open(f'{S.OUT}/r2/{n}-{z}.png').convert('RGBA');return g('shop'),g('l9')
    finally:S.load,S.OUT=was
SET=[('caps','Nightcaps and a sleep mask',[('Blue nightcap','cap-blue-awake','cap-blue-asleep'),('Striped nightcap','cap-striped-awake','cap-striped-asleep'),('Sleep mask','mask-awake','mask-asleep')]),
 ('sky','Sun and moon',[('Sun and crescent moon','sun-awake','moon-asleep'),('Sun face and moon face','sunface-awake','moonface-asleep')])]
# Lane sprites by hand, as for the other new pins: the reduction alone lost the eyes and turned the blues grey
r=I.ramp;GLD=r('b06a10 e8961c ffce48 ffdf80 fff6cc');AMB=r('9a4208 c86414 f09e28 ffb850 ffd890');NVY=r('07142f 0c2048 183c66 28588e 5488c0');YEL=r('b07800 e0a800 ffdc14 ffe860 fff8b8');ORG=r('b04a08 dc6c14 f49a28 ffb850 ffd88c')
def cap(b,h):return lambda x,y,l:C(h,l) if y<3 else C(I.WHT,l) if y==3 else C(b,l)
SKY=r('1f5c9c 3a8cd0 64b4ec 98d4fa d4f0ff');STR=r('27466e 3a6298 5482b8 a8c8ec f0f8ff')
striped=lambda b:lambda x,y,l:(C(I.WHT,l) if y==2 else C(STR,l)) if y<4 else C(b,l)
K=dict(k='1a0e08',w='ffffff',e='dfe6ff',y='ffe21c',Y='fff490',m='a8d0f8',c='fff4b8',C='88b0dc',o='c85c10',b='7a3a08',M='fff0c0',s='ffe070',n='86b4e4',f='f09a24')
LANE={'cap-blue-awake':(cap(GLD,SKY),{9:'wkw.wkw',10:'wkw.wkw'}),'cap-blue-asleep':(cap(NVY,SKY),{10:'.ee.ee.'}),
 'cap-striped-awake':(striped(AMB),{8:'.k...k.',9:'wkw.wkw',10:'wkw.wkw'}),'cap-striped-asleep':(striped(NVY),{10:'.ee.ee.',12:'...e...'}),
 'mask-awake':(lambda x,y,l:C(YEL,l) if y<6 or y>9 else C(ORG,l),{6:'..yyy..',7:'.wk.wk.',8:'.wk.wk.',10:'cc...cc',11:'.cc.cc.',12:'...b...',13:'...b...',14:'...b...'}),
 'mask-asleep':(lambda x,y,l:C(NVY,l),{7:'.mmmmm.',8:'.mmmmm.',10:'CC...CC',11:'.CC.CC.'}),
 'sun-awake':(lambda x,y,l:C(ORG,l),{7:'...y...',8:'.y...y.',9:'..yyy..',10:'.yYYYy.',11:'yyYYYyy',12:'.yyyyy.',13:'..yyy..',14:'.y...y.',15:'...y...'}),
 'moon-asleep':(lambda x,y,l:C(NVY,l),{2:'....s..',8:'....M..',9:'.s..MM.',10:'.....MM',11:'.....MM',12:'s....MM',13:'....MM.',14:'..MMM..'}),
 'sunface-awake':(lambda x,y,l:C(YEL,l),{7:'...o...',8:'.o.o.o.',9:'..YYY..',10:'oYkYkYo',11:'.YYYYY.',12:'oYkkkYo',13:'..YYY..',14:'.o.o.o.'}),
 'moonface-asleep':(lambda x,y,l:C(NVY,l),{8:'...nn..',9:'....nn.',10:'.ee.nnn',11:'....nnn',12:'....nnn',13:'....nn.',14:'..nnn..'})}
# Josh, 24 December: "The blue nightcap asleep needs eyelashes (it looks like a shirt with boobs)". Two shut lids, closer together, each a pale curve with three lashes under it
LIDS=['l.....l..l.....l','.lllll....lllll.','.l.l.l....l.l.l.','l..l..l..l..l..l']
def lashes(a):
    a=a.copy();px=a.load();body=I.hx('183c66')
    for y in range(26,34):
        for x in range(3,a.width-4):
            if px[x,y][3] and sum(px[x,y][:3])<60 and px[x-1,y][3] and px[x+1,y][3]:px[x,y]=(*body,255)   # the drawn eyes off
    x0=(a.width-16)//2
    for j,row in enumerate(LIDS):
        for i,c in enumerate(row):
            if c=='l':px[x0+i,26+j]=(*I.hx('dfe6ff'),255)
    return a
def both(n):
    a,b=shop(n);a=lashes(a) if n=='cap-blue-asleep' else a;f,rows=LANE[n];b=T.grid(T.body(b,f),rows,**K);a.save(f'{PL}/sprites/r2/{n}-shop.png');b.save(f'{PL}/sprites/r2/{n}-l9.png');return a,b
def pair(x,y,gap):
    o=Image.new('RGBA',(x.width+gap+y.width,max(x.height,y.height)));o.paste(x,(0,o.height-x.height));o.paste(y,(x.width+gap,o.height-y.height));return o
if __name__=='__main__':
    L=[]
    for k,n,o in SET:
        for nm,a,b in o:
            for q in(a,b):s,l=both(q);L.append((q,s,l));print(q,s.size,l.size,' '.join(f'{x} {d:.0f}' for d,x in I.near(l)))
    W=Image.new('RGB',(len(L)*150,520),'#b98042');d=ImageDraw.Draw(W)
    for i,(n,a,b) in enumerate(L):
        z=a.resize((a.width*5,a.height*5),0);W.paste(z,(i*150+4,20),z);z=b.resize((b.width*9,b.height*9),0);W.paste(z,(i*150+20,250),z);d.text((i*150+4,4),n,fill='#000')
        z=b.resize((18,36),0)
        for q,c in enumerate(('#6b4a5e','#3f3868')):d.rectangle((i*150+q*70,440,i*150+q*70+70,520),fill=c);W.paste(z,(i*150+q*70+25,460),z)
    if len(sys.argv)>1:W.save(sys.argv[1])
    G={n:(a,b) for n,a,b in L};D=[]
    for k,n,o in SET:
        D.append(dict(k=k,n=n,r='Awake on the left, asleep on the right.',o=[dict(n=nm,b=a=='cap-blue-awake',s=I.url(p),w=p.width,h=p.height,l=I.url(pair(G[a][1],G[b][1],5))) for nm,a,b in o for p in[pair(G[a][0],G[b][0],2)]]))
    os.makedirs(T.RT+'/labs/archive/sleeper-designs',exist_ok=True);open(T.RT+'/labs/archive/sleeper-designs/index.html','w').write(open(T.H+'/sleeper.html').read().replace('__DATA__',json.dumps(D)))
