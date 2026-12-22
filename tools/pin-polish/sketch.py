# Sketches of new ideas for the flat-looking pins, at the shop's real pin size (20x42). Not final art.
#   python3 sketch.py OUT      writes OUT/<name>.png, OUT/sketches.json and OUT/sheet.png (today's pin first, then the ideas)
import json,math,os,sys
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));SHIP=json.load(open(H+'/../../assets/pixellab/pin-facelift/ship.json'))
def hx(s):return tuple(int(s[i:i+2],16) for i in(0,2,4))
OUT=hx('2a160e');A=SHIP['quick']['shop'];W,HH=A['w'],A['h']
MASK=[[A['d'][y*W+x]!='0' for x in range(W)] for y in range(HH)]
# the outline is the '1' colour on the rim: '0' may be clear, so find the rim by its neighbours
def inside(x,y):return 0<=x<W and 0<=y<HH and MASK[y][x]
RIM=lambda x,y:inside(x,y) and not all(inside(x+a,y+b) for a,b in((1,0),(-1,0),(0,1),(0,-1)))
ROW=[(min(x for x in range(W) if MASK[y][x]),max(x for x in range(W) if MASK[y][x])) for y in range(HH)]
def u(x,y):a,b=ROW[y];c=(a+b)/2;return (x-c)/max(1,(b-a)/2)
def lit(x,y,flat=0):   # 0 deep shade .. 4 highlight: a round head and a round belly, lit from the top left
    v=u(x,y)
    if y<9:w=(y-4.2)/5.2
    elif y<16:w=-.05+(y-9)*.02
    else:w=(y-26)/17
    n=math.sqrt(max(0,1-min(1,v*v*.93+w*w*.6)));q=-.62*v-.42*w+.62*n
    l=1 if q<.22 else 2 if q<.56 else 3 if q<.86 else 4
    if q<-.12:l=0
    return max(0,min(4,l+flat))
R=lambda *a:[hx(c) for c in a]
WOOD=R('6b3d1e','8f5a2c','b57a3e','d09a58','ecc48a');STEEL=R('4a5566','6d7b8d','93a1b0','bcc8d2','f0f5f7');RED=R('6e1218','9a1a20','c42a28','e04c3a','f59a7c')
SAND=R('a98a5e','c4a577','dcc296','ecd8b2','fbf0d6');LEAF=R('1f4a26','2f6b30','4a9040','74b552','b4dc7c');TERRA=R('7a3318','9d4622','c0602e','d97f48','f0ae7c')
HIDE=R('4a2412','6b3719','8d4e26','ae6c38','d29a60');CLOTH=R('9a94a0','bdb6b8','dcd5cf','f1ebe2','ffffff');BRICK=R('7a2a22','a03a2c','bf5038','d56c4c','eb9a78');BLUE=R('173a6e','1f5599','2f78c4','5b9fe0','a9d2f7');YEL=R('a86a10','d08f14','f0b41e','fbd24a','fff0a0');GREEN=R('0f3d2a','17573a','20734a','39925f','74bd8c')
def pin(f):
    im=Image.new('RGBA',(W,HH));p=im.load()
    for y in range(HH):
        for x in range(W):
            if not inside(x,y):continue
            p[x,y]=(*OUT,255) if RIM(x,y) else (*f(x,y,lit(x,y)),255)
    return im
def put(im,x,y,c):
    if 0<=x<W and 0<=y<HH:im.putpixel((x,y),(*(hx(c) if isinstance(c,str) else c),255))
def rows(im,x0,y0,art,pal):
    for j,r in enumerate(art):
        for i,ch in enumerate(r):
            if ch in pal:put(im,x0+i,y0+j,pal[ch])
    return im
# ---- Rake: sweeps every standing pin to the back row
def rake_leaves():
    def f(x,y,l):
        if y<17:   # the wooden handle
            c=WOOD[l]
            if 13<=y<=14:c=STEEL[min(4,l+1)]
            elif (x+y//5)%4==0 and l>0:c=WOOD[l-1]
            return c
        if y<34:   # a fan of steel tines over a dark heap
            k=(x-9.5)/(y-9.0);t=(k*13+.5);n=round(t)
            if abs(t-n)<.3 or y in(20,21):return STEEL[max(1,min(4,l+(1 if y in(20,) else 0)))]
            return GREEN[1] if l>1 else GREEN[0]
        q=(x*5+y*3+(x//2)*(y//2))%7
        pal=[R('8a2414','b5381a','d9541e','ee7a2c','f9b04c'),R('8a5410','b87a14','e0a11e','f4c33c','fde88a'),R('6a1812','8e2218','b83420','d2502c','ea8250')]
        return pal[0 if q<3 else 1 if q<5 else 2][max(0,min(4,l+(1 if (x+y*2)%5==0 else 0)))]
    im=pin(f)
    for x,y in((4,33),(8,34),(13,33),(16,35)):   # leaves lying over the ends of the tines
        rows(im,x-1,y-1,['.a.','aba','.c.'],dict(a='f4c33c',b='fde88a',c='b5381a') if x%3 else dict(a='ee7a2c',b='f9b04c',c='8a2414'))
    return im
def rake_sand():
    def f(x,y,l):
        d=math.hypot((x-11.5)*1.0,(y-27)*.95)
        if d<3.2:
            m=R('2c3138','414954','5c6673','7f8b98','b4bfc8');return m[max(0,min(4,int(3.2-(x-11)*.7-(27-y)*-.55)))]
        if d<11:g=int(d-3.2)%3==0
        else:g=(y+int(1.2*math.sin(x*.7)))%3==0
        return SAND[max(0,l-2)] if g else SAND[min(4,l+(0 if l<3 else 0))]
    im=pin(f)
    for x,y,c in((10,24,'8fae4e'),(11,24,'b4d06a'),(10,25,'5f7f34'),(13,29,'5f7f34')):put(im,x,y,c)
    return im
# ---- Quick growth
def quick_bamboo():
    joints=(6,14,22,31)
    def f(x,y,l):
        if y in joints:return LEAF[0]
        if y-1 in joints:return LEAF[4] if l>=2 else LEAF[2]
        if y+1 in joints:return LEAF[max(0,l-1)]
        c=LEAF[l]
        if (x*3)%5==0 and l in(1,2,3) and y%8>1:c=LEAF[l-1]
        return c
    im=pin(f);L=dict(o='1f4a26',a='74b552',b='b4dc7c',c='4a9040')
    rows(im,12,9,['....oo.','..oobbo','ooabbo.','oaaao..','.ooo...'],L)
    rows(im,0,17,['oo.....','obboo..','.oabbo.','..oaaco','...ooo.'],L)
    rows(im,11,24,['.....ooo','...oobbo','.ooabbo.','oaaaoo..','oooo....'],L)
    return im
def quick_pot():
    def f(x,y,l):
        if y<25:
            t=(x+y*1.15)%7;
            if t<1.2:return hx('143218')
            return LEAF[max(0,min(4,l+(1 if t<3 else 0)-(1 if t>5.5 else 0)))]
        if y in(25,26,27):return TERRA[min(4,l+1)]
        if y==28:return TERRA[0]
        return TERRA[l]
    im=pin(f);L=dict(o='1f4a26',a='74b552',b='b4dc7c',r='e04c3a',y='fbd24a')
    rows(im,10,3,['.oo..','obbo.','oabbo','.oaao','..oo.'],L);rows(im,4,11,['ooo..','obbo.','oabao','.ooo.'],L);rows(im,12,16,['..ooo','.obbo','oabao','.ooo.'],L)
    rows(im,5,21,['.oo..','obbo.','oaabo','.ooo.'],L)
    return im
# ---- Kickback: flies off harder
def kick_spring():
    def f(x,y,l):
        if y<9 or y>37:return RED[l]
        if y in(9,37):return RED[0]
        t=(y+(u(x,y))*1.7)%5
        if t<1.7:return hx('1b1512')if t>.5 else hx('33241c')
        return STEEL[max(0,min(4,l+(1 if t<2.7 else 0)-(1 if t>4 else 0)))]
    return pin(f)
def kick_boot():
    def f(x,y,l):
        if y>38:return hx('3a1c10')
        if y>36:return WOOD[l]
        if 15<=y<=17:return YEL[l] if y!=16 else YEL[max(0,l-1)]
        c=HIDE[l]
        v=abs(x-9.5);
        s=(y-19-int(v*1.0))%6==0 and 19<=y<=33 and v>.6
        if s:c=hx('f3d9a0') if l>0 else hx('c9a468')
        if y<15 and (y-3-int(v))%5==0 and v>.6:c=hx('e9c78c')
        return c
    im=pin(f)
    rows(im,6,21,['...ss...','..sYYs..','ssYYYYss','.sYYYYs.','..YssY..','..s..s..'],dict(s='7a4a08',Y='fbd24a'))
    return im
# ---- Pull back: pins beside it go back two rows
def pull_magnet():
    def f(x,y,l):
        v=u(x,y)
        if y>=33:return STEEL[l] if abs(x-9.5)>2.2 else hx('241510')
        if y==32:return hx('4a1014')
        if y>=19 and abs(x-9.5)<2.2:return hx('241510') if y>20 else hx('4a1014')
        c=RED[l]
        return c
    im=pin(f)
    for x,y in((8,23),(9,23),(10,24),(11,24),(10,25),(9,26),(8,27),(9,28),(10,28),(11,29),(10,30),(9,31)):put(im,x,y,'9fe0ff')
    return im
def pull_sling():
    def f(x,y,l):
        c=WOOD[l]
        if (x*2+y//6)%5==0 and l>0:c=WOOD[l-1]
        return c
    im=pin(f)
    for y in range(17,31):   # the two rubber bands running down to the leather pouch
        k=(y-17)/13;a=int(5+k*3);b=int(14-k*3)
        for q in(0,1):put(im,a+q,y,'c42a28' if q else 'f07a5a');put(im,b+q,y,'c42a28' if q else 'f07a5a')
    rows(im,6,29,['oooooooo','obbbbbbo','obaaaabo','.obaabo.','..oooo..'],dict(o='2a160e',b='8d4e26',a='5b6470'))
    for y in(12,13,14):
        a,b=ROW[y]
        for x in range(a+1,b):put(im,x,y,'fbf0d6' if y==13 else 'dcc296')
    return im
# ---- Head start: always starts at 4
def head_bib():
    def f(x,y,l):
        v=abs(u(x,y))
        c=BRICK[l]
        if y>16 and (abs(abs(x-9.5)-5.5)<.6 ):c=hx('f6e6d2') if l>0 else hx('c9a994')
        if 11<=y<=12:c=CLOTH[l]
        return c
    im=pin(f)
    rows(im,4,20,['oooooooooooo','oswwwwwwwwso','owwwwwkkwwwo','owwwwkkkwwwo','owwwkkwkwwwo','owwkkwwkwwwo','owwkkkkkkwwo','owwwwwwkwwwo','owwwwwwkwwgo','oswwwwwwggso','oooooooooooo'],dict(o='2a160e',w='fffdf6',g='dcd5cf',k='1f4f8f',s='93a1b0'))
    return im
# ---- Edge: softens a gutter ball
def edge_bumper():
    def f(x,y,l):
        k=(y-2)%8
        if k==7:return hx('1c2f52') if (y//8)%2 else hx('7a4a08')
        r=BLUE if ((y-2)//8)%2 else YEL
        return r[max(0,min(4,l+(1 if k in(1,2) else 0)-(1 if k>=5 else 0)))]
    im=pin(f)
    return im
# ---- Arrow: pins in its column grow
def arrow_quiver():
    def f(x,y,l):
        if y<15:
            k=x%4
            if y<9:return (RED if (x//4)%2 else CLOTH)[max(0,min(4,l+(1 if k==1 else 0)-(1 if k==3 else 0)))]
            return WOOD[l] if k in(1,2) else hx('3a2214')
        if y in(15,16,17):return YEL[l] if y==16 else YEL[max(0,l-1)]
        if y in(36,37):return YEL[l]
        c=HIDE[l]
        if y in(19,34) and x%2==0:c=hx('e9c78c')
        return c
    im=pin(f)
    rows(im,6,21,['...oo...','..oyyo..','.oyyyyo.','oyyyyyyo','oooyyooo','..oyyo..','..oyyo..','..oyyo..','..oyyo..','..oooo..'],dict(o='4a2412',y='fbd24a'))
    return im
# ---- Re-spot: every pin back to its starting spot
def respot_rack():
    def f(x,y,l):
        c=GREEN[l]
        if (x*3+y*5)%11==0 and l>0:c=GREEN[l-1]
        if y in(12,13):return WOOD[min(4,l+1)]
        return c
    im=pin(f)
    pal=dict(o='5a3014',w='ecc48a',W='b57a3e',r='e04c3a',R='f59a7c',y='f0b41e',Y='fff0a0',b='2f78c4',B='a9d2f7',k='201a1c',K='8a8a92',g='74b552',G='d6f0a8')
    rows(im,3,18,['......oo......','.....owwo.....','.....wRrW.....','....owrrWo....','....wYyBbW....','...owyybbWo...','...wKkRrGgW...','..owkkrrggWo..','..wBbYyKkRrW..','.owbbyykkrrWo.','.wWWWWWWWWWWW.','.oooooooooooo.'],pal)
    return im
# ---- Forfeit: gives up for the rest of the game
def forfeit_flag():
    def f(x,y,l):
        if y<12:
            c=WOOD[l];return WOOD[l-1] if (x+y//4)%4==0 and l>0 else c
        if y in(12,13,14):return HIDE[min(4,l+1)] if (x+y)%3 else HIDE[1]
        fold=math.sin((x-9.5)*(.95-.012*(y-14))+y*.10)
        return CLOTH[max(0,min(4,int(l*.55+1.4+fold*1.35)))]
    im=pin(f)
    a,b=ROW[37]   # a ragged hem, the pole showing under it
    for x in range(1,19):
        cut=36+[0,1,2,1,0,2,3,1,0,1][x%10]
        for y in range(cut,41):
            if inside(x,y) and not RIM(x,y):put(im,x,y,WOOD[lit(x,y)] if y>cut else OUT)
    return im
SK=[('rake','Rake',[('A leaf rake, over a heap of autumn leaves',rake_leaves),('Raked sand round a stone',rake_sand)]),
 ('quick','Quick growth',[('Bamboo',quick_bamboo),('A vine climbing out of a pot',quick_pot)]),
 ('kick','Kickback',[('A steel spring',kick_spring),('A cowboy boot',kick_boot)]),
 ('pull','Pull back',[('A magnet',pull_magnet),('A slingshot',pull_sling)]),
 ('head','Head start',[('A race bib with a 4 on it',head_bib)]),
 ('edge','Edge',[('Blow-up gutter bumpers',edge_bumper)]),
 ('arrow','Arrow',[('A quiver of arrows',arrow_quiver)]),
 ('respot','Re-spot',[('A racked pool table',respot_rack)]),
 ('forfeit','Forfeit',[('A white flag',forfeit_flag)])]
def today(k):
    s=SHIP[k]['shop'] if k in SHIP else None
    if not s:return None
    al='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';im=Image.new('RGBA',(s['w'],s['h']))
    for i,ch in enumerate(s['d']):
        n=al.index(ch)
        if n:im.putpixel((i%s['w'],i//s['w']),(*hx(s['p'][n-1]),255))
    return im
if __name__=='__main__':
    o=sys.argv[1];os.makedirs(o,exist_ok=True);cells=[]
    for k,n,l in SK:
        t=today(k);cells.append((n+' today',t))
        if t:t.save(f'{o}/{k}-today.png')
        for nm,f in l:im=f();im.save(f'{o}/{f.__name__}.png');cells.append((nm,im))
    S=9;cw=230;sh=Image.new('RGB',(cw*8,430*((len(cells)+7)//8)),(38,22,14));d=ImageDraw.Draw(sh)
    for i,(n,im) in enumerate(cells):
        x,y=i%8*cw,i//8*430;d.text((x+8,y+6),n[:36],fill=(240,220,180))
        if im:b=im.resize((im.width*S,im.height*S),0);sh.paste(b,(x+20,y+28),b)
    sh.save(o+'/sheet.png')
