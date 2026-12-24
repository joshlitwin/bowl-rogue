#!/usr/bin/env python3
# New pin designs, round 3 (24 December): the Maybes from the PixelLab takes cleaned up, and new ideas for Push, House minimum and a golf Caddie,
# all drawn in code (no generations). Prospect is settled (branching gold). round4.py builds the page now.   python3 tools/new-pins/refine.py [SHEET.png]
import sys,os,json,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import takes as T
from PIL import Image,ImageDraw
I=T.I;C=I.C;hx=I.hx;ramp=I.ramp;Pin=I.Pin
IRON=ramp('23242c 30323c 434652 5d6170 868c9c');COP=ramp('6e3a20 8f5230 b57248 d6966a f0c09a');YEL=ramp('9a6200 c88400 f2b01c ffcc3c ffe88c');GRN=ramp('0e4a2a 14663a 1e8a4c 3cae66 84d89a')
STOUT=ramp('1e0e0a 2c1610 40221a 5a3426 85543e');FOAM=ramp('c8b088 dcc8a0 f0e2c0 fbf3dc ffffff');WHT=I.WHT;MAG=I.MAG
c0=lambda p:(p.w-1)/2
def rad(p,x,y,cy):return math.hypot(x-c0(p),y-(cy if p.big else cy*18/42))/(1 if p.big else .5)   # distance in shop pixels
def disc(p,cy,rings):   # rings: [(radius, colour or ramp)], smallest first
    for x,y in p.m-p.rim:
        d=rad(p,x,y,cy)
        for r,c in rings:
            if d<=r:p.im.putpixel((x,y),(*(C(c,p.lit(x,y)) if isinstance(c,list) else hx(c)),255));break
    return p
def red_glass(p):   # one flat iron body, one big red disc, one highlight
    p.fill(lambda x,y,l,u,v:C(IRON,l))
    if p.big:
        disc(p,27,[(2.2,'fff0c8'),(4.2,'ff7a4a'),(6.3,'e02020'),(7.4,'7c1016')]);return p.rows(6,14,['rrrrrr','rrrrrr'],r='e02020')
    return p.rows(1,8,['..rrr..','.rrrrr.','.rwwrr.','.rwwrr.','.rrrrr.','..rrr..'],r='e8241e',w='ffd8b0')
def red_belly(p):   # the whole belly is the lit glass, iron cap and base
    def f(x,y,l,u,v):
        if v<.36 or v>.86:return C(IRON,l,1)
        if v<.40 or v>.82:return IRON[0]
        return C(ramp('6e1218 9a1a20 d0282a e8382e ff6a50'),l)
    p.fill(f);return disc(p,26,[(2.4,'fff6d0'),(4,'ffb060')]) if p.big else p.rows(3,10,['ww','ww'],w='fff0c0')
def safe(p):
    return p.fill(lambda x,y,l,u,v:C(I.GOLD,l) if .30<v<.35 else C(I.BLK,l))
def lock_dial(p):   # a dark dial in a brass ring, ticks round it, one pointer
    safe(p)
    if not p.big:return p.rows(1,8,['..GGG..','.GkwkG.','GkkwkkG','GkkGkkG','.GkkkG.','..GGG..'],G='f8cc4c',k='14131a',w='ffffff')
    disc(p,27,[(1.6,'f8cc4c'),(5.6,'14131a'),(7.3,I.GOLD)])
    for a in range(8):
        if a!=6:p.im.putpixel((round(c0(p)+4.6*math.cos(a*math.pi/4)),round(27+4.6*math.sin(a*math.pi/4))),(*hx('c8983c'),255))
    return p.rows(8,22,['ww','ww','ww','ww'],w='ffffff')
def lock_wheel(p):   # the vault's brass wheel: four spokes and a hub
    safe(p)
    if not p.big:return p.rows(1,8,['...G...','.G.G.G.','..GGG..','GGGwGGG','..GGG..','.G.G.G.','...G...'],G='f8cc4c',w='fff0a8')
    for x,y in p.m-p.rim:
        dx,dy=x-c0(p),y-27;d=math.hypot(dx,dy)
        if d<2.6 or 4.4<d<=5.9 or d<=7.6 and min(abs(dx),abs(dy))<1:p.im.putpixel((x,y),(*(hx('fff0a8') if d<1.2 else C(I.GOLD,p.lit(x,y),1)),255))
    return p
def spool(p,ends):
    def f(x,y,l,u,v):
        lo,hi=(.43,.83)
        if v<.30:return C(COP,l)
        if v<.36:return C(COP,l,-1)
        if v<lo:return C(COP,l,1) if ends else C(COP,l)
        if v>hi:return C(COP,l,1) if ends and v<.9 else C(COP,l)
        k=(y%3) if p.big else (y%2)
        return C(I.VIO,l,0 if k else -1) if p.big else C(I.VIO,l,1 if k else -1)
    p.fill(f)
    for y in range(p.h):   # a dark line where thread meets wood
        v=y/(p.h-1);w=(y+1)/(p.h-1)
        if p.big and (v<.43<=w or v<.83<=w):
            for x in range(p.w):
                if (x,y) in p.m-p.rim:p.im.putpixel((x,y),(*COP[0],255))
    return p
def str_clean(p):return spool(p,0)
def str_needle(p):   # the same spool with a silver needle stuck through the thread
    spool(p,1)
    if not p.big:return p.rows(1,8,['.....w.','....w..','...w...','..w....','.w.....'],w='ffffff')
    for i in range(13):
        x,y=13-i*10//13,20+i
        for q,c in((0,'f4f8fc'),(1,'8492a2')):
            if (x+q,y) in p.m-p.rim:p.im.putpixel((x+q,y),(*hx(c),255))
    return p
def pus_flat(p):   # the push pin's head and collar on an ordinary bowling pin base
    def f(x,y,l,u,v):
        if .37<v<.43 or p.big and .79<v<.84:return C(MAG,l,2)
        if .43<=v<.48 or p.big and .84<=v<.88:return MAG[0]
        return C(MAG,l)
    p.fill(f);return p if p.big else p.rows(1,7,['.lllll.','ddddddd','.......','.......','.......','.......','.......','.lllll.'],l='ffbcf6',d='6c1266')
ORA=ramp('7a2c06 b84a0a ee6c14 ff8c30 ffb870');BLADE=ramp('4a5460 7c8894 b4c0cc dce6ee ffffff');TRACK=ramp('141318 1e1c24 2e2b36 454150 6a6678')
def pus_blade(body):   # a cab window, a steel blade across the belly, black tracks. No stripes: yellow with black stripes is Runaway (Josh, 24 December)
    def draw(p):
        p.fill(lambda x,y,l,u,v:(C(TRACK,l) if ((x+1)//(2 if p.big else 1))%2 or v<.88 else TRACK[0]) if v>.84 else C(body,l))
        for x,y in p.m-p.rim:
            v=y/(p.h-1);q=None
            if p.big and .10<v<.21:q=hx('a8dcf0') if .13<v<.17 and 6<=x<=8 else hx('20303c')
            elif not p.big and .09<v<.2:q=hx('20303c')
            elif .52<v<.80:q=BLADE[4] if v<.56 else BLADE[0] if v>.75 else C(BLADE,p.lit(x,y))
            if q:p.im.putpixel((x,y),(*q,255))
        return p
    return draw
pus_dozer=pus_blade(ORA);pus_yellow=pus_blade(YEL)
def beer(p,body,hi):
    def f(x,y,l,u,v):
        drip=.44+(.07 if (x//(3 if p.big else 2))%2 else 0)
        if v<drip:return C(FOAM,l)
        if v>.92:return C(FOAM,l,-1)
        return C(body,l)
    p.fill(f)
    if p.big:
        for x,y in((6,25),(11,23),(8,30),(12,31),(5,33),(10,35)):p.im.putpixel((x,y),(*hx(hi),255))
    return p
def reg_amber(p):return beer(p,ramp('a04a00 c86400 ec8a0c ffac30 ffd680'),'ffe8a8')
def reg_stout(p):return beer(p,STOUT,'a87858')
def hou_dealer(p):   # the croupier: white shirt, red bow tie, black waistcoat, gold buttons
    def f(x,y,l,u,v):
        if v<.40:return C(WHT,l)
        w=.52*max(0,1-(v-.40)/.30)
        return C(WHT,l) if abs(u)<w else C(I.BLK,l)
    p.fill(f)
    if p.big:return p.rows(4,15,['rr......rr','rrrr..rrrr','rrrrddrrrr','rrrrddrrrr','rrrr..rrrr','rr......rr'],r='d8202a',d='7c1016').rows(8,31,['gg','..','..','gg','..','..','gg'],g='f8cc4c')
    return p.rows(2,7,['rrdrr'],r='e0202a',d='7c1016').rows(4,12,['g','.','g'],g='f8cc4c')
def hou_wheel(p):   # a roulette wheel: red and black pockets round a gold hub, on table green
    p.fill(lambda x,y,l,u,v:C(I.GOLD,l) if .30<v<.35 else C(GRN,l))
    if not p.big:return p.rows(1,7,['.GGGGG.','GrkrkrG','GkrGkrG','GrGGGkG','GkrGrkG','GrkrkrG','.GGGGG.'],G='f8cc4c',r='e0202a',k='16151c')
    for x,y in p.m-p.rim:
        dx,dy=x-c0(p),y-27;d=math.hypot(dx,dy)
        if d<=7.6:p.im.putpixel((x,y),(*(C(I.GOLD,p.lit(x,y),1) if d<2.4 or d>6.4 else hx('d8202a' if int((math.atan2(dy,dx)+math.pi)/(math.pi/5))%2 else '16151c')),255))
    return p
def cad_overalls(p):   # a golf caddie's white overalls and green cap, a green number bib left blank
    def f(x,y,l,u,v):
        if v<.17:return C(GRN,l)
        if v<.21:return GRN[0]
        if v<.33:return C(COP,l,1)
        if v<.38:return C(GRN,l)
        return C(WHT,l)
    p.fill(f)
    if p.big:
        for y in range(17,39):p.im.putpixel((9,y),(*hx('b8b0bc'),255))
        return p.rows(4,24,['gggggggggg']*6,g='1e8a4c').rows(4,33,['dd......dd'],d='a8a0ae')
    return p.rows(2,10,['ggggg','ggggg'],g='1e8a4c')
def cad_flag(p):   # the flag on the green: a red flag on a white pole
    p.fill(lambda x,y,l,u,v:C(ramp('1c4c8c 2a66ac 3c84cc 56a0e0 8cc8f4'),l) if v<.72 else C(GRN,l,1))
    if p.big:return p.rows(6,17,['wrr.....','wrrrr...','wrrrrrr.','wrrrrrrr','wrrrrrr.','wrrrr...','wrr.....']+['w.......']*7+['wkk.....'],w='ffffff',r='e0202a',k='0e4a2a')
    return p.rows(3,7,['wr..','wrr.','wrrr','wrr.','w...','w...','w...'],w='ffffff',r='e0202a')
SET=[('red','Lamp, dark iron','red-a',[('Lamp, one red disc',red_glass),('Lamp, glowing belly',red_belly)]),
 ('lockin','Safe, big dial','lockin-b',[('Safe, clear dial',lock_dial),('Safe, vault wheel',lock_wheel)]),
 ('string','Spool, copper neck','string-a',[('Spool, neat thread',str_clean),('Spool and needle',str_needle)]),
 ('regular','Beer stein','regular-stein',[('Amber beer',reg_amber),('Dark stout',reg_stout)]),
 ('push','Push pin, bright','push-a',[('Push pin, flat base',pus_flat),('Bulldozer',pus_dozer)]),
 ('house','Checkered floor','house-checkers',[('Card dealer',hou_dealer),('Roulette wheel',hou_wheel)]),
 ('caddie','Compass','caddie-compass',[('Caddie’s overalls',cad_overalls),('Flag on the green',cad_flag)])]
BEST={'Lamp, one red disc','Safe, clear dial','Spool, neat thread','Amber beer','Push pin, flat base','Card dealer','Caddie’s overalls'}
if __name__=='__main__':
    D=[];sheet=[]
    for k,ln,src,L in SET:
        n,r=T.INFO[k];a,b=T.make(src);o=[(ln,a,b)];sheet.append((ln,a,b))
        for nm,f in L:
            a,b=f(Pin(1)).im,f(Pin(0)).im;o.append((nm,a,b));sheet.append((nm,a,b));print(f'{n:14} {nm:20}',' '.join(f'{q} {d:.0f}' for d,q in I.near(b)))
        D.append(dict(k=k,n=n,r=r,o=[dict(n=nm,b=nm in BEST,s=I.url(a),w=a.width,h=a.height,l=I.url(b)) for nm,a,b in o]))
    if len(sys.argv)>1:
        W=Image.new('RGB',(21*92,440),'#b98042');d=ImageDraw.Draw(W)
        for i,(nm,a,b) in enumerate(sheet):
            x=i*92
            for im,y,z in((a,20,4),(b,205,9)):q=im.resize((im.width*z,im.height*z),0);W.paste(q,(x+2,y),q)
            z=b.resize((18,36),0)
            for q,c in enumerate(('#6b4a5e','#3f3868')):d.rectangle((x+q*46,385,x+q*46+46,440),fill=c);W.paste(z,(x+q*46+14,394),z)
            d.text((x+2,4),nm[:15],fill='#000')
        W.save(sys.argv[1])
    # the page is round 4's now (round4.py), so nothing is written here
