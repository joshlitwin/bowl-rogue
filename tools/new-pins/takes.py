#!/usr/bin/env python3
# The PixelLab takes for the eight new pins (24 December), made into shop (18x42) and lane (9x18) sprites the way every other pin was
# (tools/archive/pin-facelift/), and laid out for picking on labs/new-pin-designs/.   python3 tools/new-pins/takes.py [SHEET.png]
import sys,os,json,types,re
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');sys.path[:0]=[H,RT+'/tools/archive/pin-facelift']
f=RT+'/tools/archive/pin-facelift/sprites.py';S=types.ModuleType('sprites');S.__file__=f
exec(compile(re.sub(r"^ROOT = .*$","ROOT = "+repr(RT),open(f).read(),count=1,flags=re.M),f,'exec'),S.__dict__);sys.modules['sprites']=S
from PIL import Image,ImageDraw
import round2 as R,ideas as I
NP=RT+'/assets/pixellab/new-pins';S.OUT=NP+'/sprites';_l=S.load
SHADOW={(0x9b,0x8c,0x85),(0x7b,0x7b,0x76),(0x7e,0x62,0x5b)}
def load(n):
    """a reduced frame, without the ground shadow three of them (Prospect, String, the stein) came with"""
    if '/' in n:return _l(n)
    im=Image.open(NP+'/reduced/'+n+'.png').convert('RGBA');px=im.load();go=True
    while go:
        go=False
        for y in range(41,48):
            for x in range(48):
                if px[x,y][3] and px[x,y][:3] in SHADOW and any(not px[min(47,max(0,x+a)),min(47,max(0,y+b))][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):px[x,y]=(0,0,0,0);go=True
    return im
S.load=load
SET={'red':[('Lamp, dark iron','red-a'),('Lamp, bright steel','red-b')],'prospect':[('Two bands of gold','prospect-a'),('Branching gold','prospect-b')],
 'lockin':[('Safe, small dial','lockin-a'),('Safe, big dial','lockin-b')],'string':[('Spool, copper neck','string-a'),('Spool, wooden head','string-b')],
 'regular':[('Jukebox','regular-jukebox'),('Beer stein','regular-stein')],'house':[('Checkered floor','house-checkers'),('Cash register','house-register')],
 'caddie':[('Compass','caddie-compass'),('Tea caddy','caddie-tea')],'push':[('Push pin, bright','push-a'),('Push pin, dark','push-b')]}
ORDER=['red','prospect','lockin','string','push','regular','house','caddie']
# Hand touch-up at lane size: seven columns inside the outline (x 1-7), row by row; '.' keeps the reduction's own pixel. BODY repaints a muddy body first
def body(im,f):
    q=I.Pin(0);q.fill(lambda x,y,l,u,v:f(x,y,l));return q.im
def grid(im,rows,**pal):
    q=I.Pin(0)
    for y,r in rows.items():
        for i,c in enumerate(r):
            if c in pal and (i+1,y) in q.m and (i+1,y) not in q.rim:im.putpixel((i+1,y),(*I.hx(pal[c]),255))
    return im
C=I.C;SL=I.ramp('27303c 323d4b 3e4a5a 566476 7f8da0');WAL=I.ramp('351a10 4a2616 63351f 7f4a2c a56a42');COR=I.ramp('a83a38 c84c46 e8665a f88474 ffb4a4');NVY=I.ramp('101c4c 162866 1f3a8a 3558b4 6c8ee0')
CHI=I.ramp('a4b4d8 c0cee8 dfe8f6 f2f6fc ffffff');BLK=I.ramp('201f26 2b2a33 3a3944 545362 82819a');AMB=I.ramp('a04a00 c05e00 dc7604 f49a26 ffc466');VIO=I.ramp('4e1a86 6a22b4 8a34dc b05cf8 dcb0ff')
LANE={
 'red-a':(None,{6:'..ror..',8:'..rrr..',9:'.rooor.',10:'rowwwor',11:'rowwwor',12:'.rooor.',13:'..rrr..'},dict(r='d01c1c',o='ff7a3c',w='fff4d0')),
 'red-b':(None,{6:'..rrr..',8:'..ddd..',9:'.dwrrd.',10:'drwrrrd',11:'drrrrrd',12:'.drrrd.',13:'..ddd..'},dict(d='7c0830',r='f01c56',w='ffc4d4')),
 'prospect-a':(lambda x,y,l:C(SL,l),{1:'...Gg..',2:'..Gg...',3:'..g....',7:'.....G.',8:'....GG.',9:'...GGgg',10:'..GGg..',11:'.GGg...',12:'GGg....',13:'Gg.....'},dict(G='ffd84c',g='d8961c')),
 'prospect-b':(lambda x,y,l:C(SL,l),{1:'...G...',2:'...Gg..',3:'...G...',4:'...G...',5:'...g...',6:'...G...',7:'...Gg..',8:'G.GG...',9:'gGGg..G',10:'..GGgG.',11:'...GG..',12:'...gGg.',13:'...GG..',14:'..GG...',15:'..Gg...',16:'...g...'},dict(G='ffd84c',g='d8961c')),
 'lockin-a':(lambda x,y,l:C(BLK,l),{6:'..GGG..',9:'...GGg.',10:'...GyGg',11:'...GGgg',12:'....gg.'},dict(G='f0c048',g='a87420',y='fff0b0')),
 'lockin-b':(lambda x,y,l:C(BLK,l),{6:'..GGG..',8:'..GGG..',9:'.GkkkG.',10:'GkwGGkG',11:'GkGGGkG',12:'.GkkkG.',13:'..GGG..'},dict(G='f8cc4c',k='14131a',w='fff6d0')),
 'string-a':(None,{7:'.dvvdd.',8:'.lllvv.',9:'dvvvddd',10:'lllllvv',11:'dvvvddd',12:'lllllvv',13:'dvvvddd'},dict(l='c886ff',v='8a34dc',d='5c1c9c')),
 'string-b':(None,{8:'.dllvd.',9:'dllvddl',10:'llvddll',11:'lvddllv',12:'vddllvd',13:'ddllvdd'},dict(l='c886ff',v='8a34dc',d='5c1c9c')),
 'push-a':(None,{6:'..ddd..',7:'.lllll.',8:'.ddddd.',12:'.......',14:'.ddddd.',15:'..STs..',16:'..STs..'},dict(l='ff9cf0',d='8a0c80',S='dfe8f0',T='ffffff',s='8492a2')),
 'push-b':(None,{1:'..lll..',2:'..mmm..',3:'..ddd..',11:'.......',12:'lllmmmm',13:'ddddddd',14:'..STs..',15:'..STs..',16:'...T...'},dict(l='f070c0',m='c02c88',d='5c0c40',S='dfe8f0',T='ffffff',s='8492a2')),
 'regular-jukebox':(lambda x,y,l:C(WAL,l),{7:'..PPP..',8:'.PGGGP.',9:'PGyyyGP',10:'PGyyyGP',11:'PGkkkGP',12:'PGkykGP',13:'PGkkkGP',14:'.GkykG.',15:'..kkk..'},dict(P='c044ff',G='6cf47c',y='ffe08a',k='3a1c12')),
 'regular-stein':(lambda x,y,l:C(AMB,l) if y>6 else C(I.CRM,l,1),{7:'.wwwws.',8:'.w.ww..',9:'....w..',10:'.h.....',11:'.h.....',12:'.h..h..',13:'.h.....',16:'..wss..'},dict(w='fff6e0',s='d8c4a0',h='ffd890')),
 'house-checkers':(lambda x,y,l:(C(I.WHT,l) if ((0 if x<3 else 1 if x<6 else 2)+(y+1)//3)%2 else C(BLK,l)),{},{}),
 'house-register':(lambda x,y,l:C(COR,l),{7:'.kkkkk.',9:'.c.c.c.',11:'c.c.c.c',13:'kkkkkkk',14:'.ccccs.'},dict(k='7c2426',c='fff2d4',s='d8c4a0')),
 'caddie-compass':(lambda x,y,l:C(NVY,l),{6:'..ggg..',8:'.ggggg.',9:'gwwwrrg',10:'gwwrrwg',11:'gwwrwwg',12:'gwbbwwg',13:'gbbwwwg',14:'.ggggg.'},dict(g='e8a83a',w='ffffff',r='e0201c',b='2c4a9c')),
 'caddie-tea':(lambda x,y,l:C(NVY,l,1) if y<4 else C(CHI,l),{6:'..bbb..',8:'.bb....',9:'..bB.bb',10:'b..BbB.',11:'Bb.Bb..',12:'.BbB.bb',13:'...BbB.',14:'.bbB...',15:'..b.b..'},dict(b='2c56c8',B='16358c'))}
DIAL=['....gggg....','..gGGGGGGg..','.gGkkkkkkGg.','.GkkkkkkkkG.','gGkkGGGGkkGg','gGkGwwGGGkGg','gGkGwGGGGkGg','gGkkGGGgkkGg','.GkkkkkkkkG.','.gGkkkkkkGg.','..gGGGGGGg..','....gggg....']
def make_dial(a):
    """both safes came back with a small knob off to one side; the smooth one gets the big dial he picked in the sketch, drawn by hand"""
    P=dict(g='8a5a18',G='f0bc44',w='fff0b0',k='17161c');cl=I.hx('2f2f31');px=a.load()
    for y in range(18,36):
        for x in range(8,a.width):
            if px[x,y][3] and px[x,y][:3]!=R.OUT and max(px[x,y][:3])>70:px[x,y]=(*cl,255)
    for j,r in enumerate(DIAL):
        for i,c in enumerate(r):
            if c in P:px[3+i,20+j]=(*I.hx(P[c]),255)
    return a
def make(src):
    e=R.make(src,src);g=lambda n:Image.open(f'{S.OUT}/r2/{src}-{n}.png').convert('RGBA')
    a,b=g('shop'),g('l9')
    if src=='lockin-b':a=make_dial(a)
    f,rows,pal=LANE[src];b=grid(body(b,f) if f else b,rows,**pal);a.save(f'{S.OUT}/r2/{src}-shop.png');b.save(f'{S.OUT}/r2/{src}-l9.png')
    return a,b
INFO={k:(n,r) for k,n,r,_ in I.SET}
BEST={'red-a','prospect-b','lockin-b','string-a','push-a','regular-jukebox','house-checkers','caddie-compass'}
if __name__=='__main__':
    D=[];sheet=[]
    for k in ORDER:
        n,r=INFO[k];o=[('Stand-in','',I.img(I.LAB[k]['shop']),I.img(I.LAB[k]['l9']))]
        for nm,src in SET[k]:
            a,b=make(src);o.append((nm,src,a,b));sheet.append((nm,a,b));print(f'{n:14} {nm:20}',' '.join(f'{q} {d:.0f}' for d,q in I.near(b)))
        D.append(dict(k=k,n=n,r=r,o=[dict(n=nm,b=src in BEST,s=I.url(a),w=a.width,h=a.height,l=I.url(b)) for nm,src,a,b in o]))
    if len(sys.argv)>1:
        W=Image.new('RGB',(16*118,470),'#b98042');d=ImageDraw.Draw(W)
        for i,(nm,a,b) in enumerate(sheet):
            x=i*118
            for im,y,z in((a,20,5),(b,240,9)):q=im.resize((im.width*z,im.height*z),0);W.paste(q,(x+4,y),q)
            z=b.resize((18,36),0)
            for q,c in enumerate(('#6b4a5e','#3f3868')):d.rectangle((x+q*55,415,x+q*55+55,470),fill=c);W.paste(z,(x+q*55+18,425),z)
            d.text((x+4,4),nm,fill='#000')
        W.save(sys.argv[1])
    open(RT+'/labs/new-pin-designs/index.html','w').write(open(H+'/ideas.html').read().replace('__DATA__',json.dumps(D)))
