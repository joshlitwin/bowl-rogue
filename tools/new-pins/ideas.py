#!/usr/bin/env python3
# Design round for the eight new pins (24 December): three sketched ideas each, at the shop's and the lane's real pin sizes. Sketches of ideas, not final art:
# the picked ones are drawn in PixelLab (assets/pixellab/new-pins/PROMPT.md). Prints each idea's nearest pin on the lane.
# labs/new-pin-designs/ now shows the PixelLab takes, built by takes.py from the same ideas.html; this script no longer writes it.
#   python3 tools/new-pins/ideas.py [SHEET.png]
import json,math,os,sys,io,base64
from PIL import Image,ImageDraw
if not hasattr(Image.Image,'get_flattened_data'):Image.Image.get_flattened_data=Image.Image.getdata   # Pillow before 12
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
hx=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4));ramp=lambda s:[hx(c) for c in s.split()]
def art(f):t=open(R+f,encoding='utf8').read();i=t.index('window.PINART={')+14;return json.JSONDecoder().raw_decode(t[i:])[0]
GAME=art('/labs/first-run-guide/index.html');LAB=art('/labs/archive/new-pins/index.html')
def img(s):
    im=Image.new('RGBA',(s['w'],s['h']))
    for i,c in enumerate(s['d'][:s['w']*s['h']]):
        if c!='0':im.putpixel((i%s['w'],i//s['w']),(*hx(s['p'][CH.index(c)-1]),255))
    return im
OUT=hx('2a160e')
class Pin:
    """one blank pin; big is the shop's 18x42, small the lane's 9x18. f(x,y,l,u,v): l light 0..4, u -1..1 across, v 0..1 down"""
    def __init__(s,big):
        s.big=big;b=img(GAME['plain']['shop' if big else 'l9']);s.w,s.h=b.size;s.m={(x,y) for x in range(s.w) for y in range(s.h) if b.getpixel((x,y))[3]};s.im=Image.new('RGBA',b.size)
        s.row={y:(min(x for x,q in s.m if q==y),max(x for x,q in s.m if q==y)) for y in range(s.h)}
        s.rim={(x,y) for x,y in s.m if any((x+a,y+c) not in s.m for a,c in((1,0),(-1,0),(0,1),(0,-1)))}
    def u(s,x,y):a,b=s.row[y];return (x-(a+b)/2)/max(1,(b-a)/2)
    def lit(s,x,y):
        v=s.u(x,y);Y=y*42/s.h
        w=(Y-4.2)/5.2 if Y<9 else -.05+(Y-9)*.02 if Y<16 else (Y-26)/17
        q=-.62*v-.42*w+.62*math.sqrt(max(0,1-min(1,v*v*.93+w*w*.6)))
        return 0 if q<-.12 else 1 if q<.22 else 2 if q<.56 else 3 if q<.86 else 4
    def fill(s,f):
        for x,y in s.m:s.im.putpixel((x,y),(*(OUT if (x,y) in s.rim else f(x,y,s.lit(x,y),s.u(x,y),y/(s.h-1))),255))
        return s
    def rows(s,x0,y0,a,**pal):
        for j,r in enumerate(a):
            for i,c in enumerate(r):
                if c in pal and (x0+i,y0+j) in s.m and (x0+i,y0+j) not in s.rim:s.im.putpixel((x0+i,y0+j),(*hx(pal[c]),255))
        return s
C=lambda r,l,d=0:r[max(0,min(4,l+d))]
RED=ramp('6e1218 9a1a20 d0282a ee4a3a ffa088');WHT=ramp('a8a0ae c4bcc4 e2dcd8 f6f1e8 ffffff');GOLD=ramp('7a4a0c b0741a e0a42a f8cc4c fff0a8');STEEL=ramp('3c4656 5c697a 8492a2 b2bfca eef4f7')
ROCK=ramp('2b2a35 3d3d4b 555767 74788a a2a8b8');VIO=ramp('4a1a7a 6d2bb0 9547dc c07cf6 ecc8ff');BLK=ramp('14131a 201f29 2e2d3a 454456 74738a');TEAL=ramp('0c4a4a 13706c 1f9a90 45c4b4 a4f0e0')
COF=ramp('3a1c10 56301c 784826 9c683c c89868');PNK=ramp('8a1450 b81e6c e63a90 fa70b4 ffc0dc');ORG=ramp('8a3408 b84c0c ec7418 ff9c40 ffd09a');NAVY=ramp('101a40 182858 243c7c 3c5aa8 7c98dc');WOOD=ramp('6b3d1e 8f5a2c b57a3e d09a58 ecc48a')
GRN=ramp('17501e 226c28 349038 58b44c a0dc78');CRM=ramp('b49a78 ccb492 e6d4b4 f4e8cc fffaea');MAG=ramp('6c1266 941c8c c434b8 e868da ffbcf6')
# ---- Red: gives another pin a red head each frame
def red_ruby(p):
    def f(x,y,l,u,v):
        k=5 if p.big else 3;a=(x+y)//k;b=(x-y)//k;return C(RED,l,[1,-1,0,1,-1][(a*2+b)%5])
    return p.fill(f)
def red_lamp(p):   # a signal lamp: red glass, lit in the middle, steel cap and base
    def f(x,y,l,u,v):
        if v<.30 or v>.86:return C(STEEL,l)
        if v<.35 or v>.82:return STEEL[0]
        d=math.hypot(u*.9,(v-.6)*3.6);return hx('fffbe0') if d<.36 else hx('ffc46a') if d<.62 else hx('ff5a3a') if d<.92 else C(RED,l) if (x%(4 if p.big else 9)) else C(RED,l,-1)
    return p.fill(f)
# ---- Prospect: left standing long enough, it turns into a rare pin
def pro_geode(p):
    def f(x,y,l,u,v):
        e=math.hypot(u*1.05,(v-.62)*3.5)+(.10*math.sin(x*2.1+y*1.3) if p.big else 0)
        if e<.80:return VIO[1+(x//2*3+(y+x%2)//3*2)%4] if e<.62 else hx('f2ecff')
        return C(ROCK,l,-1 if (x*7+y*5)%11==0 else 0)
    return p.fill(f)
def pro_vein(p):
    def f(x,y,l,u,v):
        k=.55*math.sin(v*9.5+.6)-.05
        return C(GOLD,l,1) if abs(u-k)<(.24 if p.big else .30) and v>.05 else C(ROCK,l,-1 if (x*5+y*7)%13==0 else 0)
    return p.fill(f)
def pro_ball(p):   # a baseball prospect: white leather, two curved seams of red stitches
    def f(x,y,l,u,v):
        if .26<v<.31:return C(RED,l)
        if v>.33:
            c=(p.w-1)/2;k=(1.7+4.6*abs((v-.63)/.34)**2) if p.big else (1+1.5*abs((v-.63)/.34)**2);d=abs(x-c)-k
            if abs(d)<.5:return RED[2]
            if p.big and y%3==0 and .5<=d<2.2:return RED[3]
        return C(WHT,l)
    return p.fill(f)
# ---- Lock-in: your best three standing pins stay for the next game
def loc_safe(p):
    p.fill(lambda x,y,l,u,v:C(GOLD,l) if .27<v<.31 else C(BLK,l))
    if p.big:return p.rows(4,20,['...gggg...','..gGGGGg..','.gGwkkwGg.','gGwkkkkwGg','gGkkGGkkGg','gGkkGGkkGg','gGwkkkkwGg','.gGwkkwGg.','..gGGGGg..','...gggg...'],g='b0741a',G='f8cc4c',w='fff0a8',k='14131a')
    return p.rows(2,8,['.GGG.','GkkkG','GkGkG','GkkkG','.GGG.'],G='f8cc4c',k='14131a')
def loc_padlock(p):   # brass body with a keyhole, the shackle for a neck
    def f(x,y,l,u,v):
        if v<.38:return C(STEEL,l) if abs(u)>.36 or v<.1 else STEEL[0]
        return C(GOLD,l,-1 if .38<=v<.42 else 0)
    p.fill(f)
    return p.rows(6,22,['.kkkk.','kkkkkk','kkkkkk','.kkkk.','..kk..','..kk..','.kkkk.','.kkkk.'],k='2a160e') if p.big else p.rows(3,9,['kkk','kkk','.k.','.k.'],k='2a160e')
def loc_chain(p):
    def f(x,y,l,u,v):
        c=(p.w-1)/2;m=26 if p.big else 11;q=min(abs((x-c)*.95-(y-m)),abs((x-c)*.95+(y-m)))
        if v>.36 and q<(1.5 if p.big else .7):return hx('eef4f7') if not p.big or y%4 in(0,1) else hx('8492a2')
        if p.big and v>.36 and q<2.4:return TEAL[0]
        return C(TEAL,l)
    p.fill(f)
    return p.rows(6,23,['.gggg.','gGGGGg','gGkkGg','gGkkGg','gGGGGg','.gggg.'],g='7a4a0c',G='f8cc4c',k='2a160e') if p.big else p.rows(3,10,['GGG','GkG','GGG'],G='f8cc4c',k='2a160e')
# ---- Regular: worth 1 more each time it falls
def reg_tally(p):   # a slate with chalk tallies, four and a slash
    p.fill(lambda x,y,l,u,v:C(WOOD,l) if v<.30 or v>.93 else C(ramp('16201e 202e2a 2c3e38 3c524a 5c756a'),l))
    return p.rows(3,21,['............','.w..w..w..ww','.w..w..w.ww.','.w..w..www..','.w..w.ww.w..','.w..www..w..','.w.ww.w..w..','.www..w..w..','.ww.w..w..w.','ww..w..w..w.','............'],w='f6f1e8') if p.big else p.rows(1,8,['w.w.w.w','w.w.w.w','w.w.w.w','w.w.w.w','w.w.w.w'],w='f6f1e8')
def reg_shirt(p):   # the bowling shirt: two halves, a collar, a row of buttons
    def f(x,y,l,u,v):
        if v<.33:return C(WHT,l)
        if v<.40:return C(WHT,l) if abs(u)>.25 else C(PNK,l)
        return C(BLK,l) if abs(u)<.42 else C(PNK,l)
    p.fill(f)
    if p.big:
        for y in range(19,39,4):p.rows(8,y,['ww'],w='ffffff')
        return p.rows(12,22,['www','www'],w='ffc0dc')
    return p.rows(4,8,['w','.','w','.','w'],w='ffffff')
# ---- String: falls and pulls your best pins down with it
def str_yarn(p):
    def f(x,y,l,u,v):
        if v<.3:return PNK[4] if (y%(3 if p.big else 2)==0) else C(PNK,l)
        a=(x+y) if u+(v-.6)*2<.1 else (x-y)
        n=4 if p.big else 3;return C(PNK,l,2 if a%n==0 else -1 if a%n==2 else 0)
    return p.fill(f)
def str_spool(p):   # a wooden spool of thread
    def f(x,y,l,u,v):
        if v<.36 or v>.84:return C(WOOD,l)
        if v<.39 or v>.81:return WOOD[0]
        n=3 if p.big else 2;return C(VIO,l,1 if y%n==0 else -1 if y%n==n-1 else 0)
    p.fill(f)
    return p.rows(11,30,['w...','.w..','..w.','..w.','.w..','w...','w...'],w='ecc8ff') if p.big else p
def str_rope(p):   # climbing rope, a thick braid in two colours
    def f(x,y,l,u,v):
        n=8 if p.big else 5;k=(y+int(abs(x-(p.w-1)/2)*.9))%n
        if k==0:return hx('2a160e') if p.big else NAVY[0]
        return C(NAVY,l) if ((y+int(abs(x-(p.w-1)/2)*.9))//n+(u>0))%2 else C(ORG,l)
    return p.fill(f)
# ---- House minimum: every pin you knock down scores at least 3
def hou_night(p):   # a house at night, two lit windows under a red roof
    p.fill(lambda x,y,l,u,v:C(RED,l,-1 if y%3==0 and p.big else 0) if v<.40-.0*u else C(NAVY,l))
    return p.rows(3,20,['yyyy..yyyy','yYyy..yYyy','yyyy..yyyy','yyyy..yyyy','..........','..........','...dddd...','...dddd...','...dddd...','...ddyd...','...dddd...','...dddd...','...dddd...','...dddd...'],y='ffc83c',Y='fff6c0',d='8f5a2c') if p.big else p.rows(2,9,['yy.yy','yy.yy'],y='ffd450')
def hou_chip(p):   # the table's lowest chip
    p.fill(lambda x,y,l,u,v:C(BLK,l))
    if p.big:return p.rows(2,20,['.....rwwr.....','...wwrwwrww...','..rwwrrrrwwr..','.rrrwwwwwwrrr.','.wrwwwwwwwwrw.','wwrwwwwwwwwrww','wwrwwwrrwwwrww','rrrwwrrrrwwrrr','rrrwwrrrrwwrrr','wwrwwwrrwwwrww','wwrwwwwwwwwrww','.wrwwwwwwwwrw.','.rrrwwwwwwrrr.','..rwwrrrrwwr..','...wwrwwrww...','.....rwwr.....'],r='d0282a',w='f6f1e8')
    return p.rows(1,7,['.rwwwr.','rwrrrwr','wrwwwrw','wrwwwrw','wrwwwrw','rwrrrwr','.rwwwr.'],r='d0282a',w='f6f1e8')
# ---- Caddie: moves next to your most valuable pin
def cad_ball(p):   # a golf ball on the grass
    def f(x,y,l,u,v):
        g=.80+.03*(x%3)
        if v>g:return C(GRN,l,1 if x%3==0 else 0)
        if p.big and x%3==(y//3%2) and y%3==0:return C(WHT,l,-2)
        if not p.big and (x+y)%2==0 and y%2==0:return C(WHT,l,-2)
        return C(WHT,l)
    return p.fill(f)
def cad_argyle(p):   # golf socks: big diamonds on navy
    def f(x,y,l,u,v):
        if v<.12 or .32<v<.38:return C(PNK,l)
        if v<.38:return C(NAVY,l)
        n=13 if p.big else 6;c=(p.w-1)/2;d=abs(x-c)/(5.2 if p.big else 2.6)+abs(((y-(16 if p.big else 7))%n)-(n-1)/2)/((n-1)/2)
        return C(CRM,l) if d<.98 else C(NAVY,l)
    return p.fill(f)
def cad_bag(p):   # the bag: club heads at the top, a strap, a pocket
    def f(x,y,l,u,v):
        if v<.34:return C(STEEL,l) if v<.16 else (hx('241a18') if x%3==0 else C(STEEL,l))
        if v<.40 or v>.92:return C(RED,l)
        if abs(u*.6+(v-.62)*1.3)<(.10 if p.big else .16):return C(RED,l)
        return C(CRM,l)
    return p.fill(f)
# ---- Push: when it falls, the pins beside it advance and grow
def pus_pin(p):   # an actual push pin: plastic head and collar, a steel point
    def f(x,y,l,u,v):
        if v>.78:return C(STEEL,l,1 if abs(u)<.3 else -1)
        if .36<v<.44 or .74<v<=.78:return MAG[0] if v<.38 or v>.76 else C(MAG,l,1)
        return C(MAG,l)
    return p.fill(f)
def pus_button(p):   # an arcade button in a black and white cabinet
    p.fill(lambda x,y,l,u,v:C(MAG,l) if .27<v<.33 else C(WHT,l))
    if p.big:return p.rows(3,20,['....kkkk....','..kkmmmmkk..','.kmmMMmmmmk.','.kmMMMmmmmk.','kmmMMmmmmmmk','kmmmmmmmmmmk','kmmmmmmmmmmk','.kmmmmmmmdk.','.kdmmmmmddk.','.kkddddddkk.','..kkkkkkkk..','....kkkk....'],k='2e2d3a',m='e63ad0',M='ffbcf6',d='941c8c')
    return p.rows(1,8,['.kkkkk.','kmMmmmk','kmmmmmk','kmmmmmk','.kkkkk.'],k='2e2d3a',m='e63ad0',M='ffbcf6')
def pus_chev(p):   # chevrons pointing down the lane at you, the way the pins go
    def f(x,y,l,u,v):
        n=10 if p.big else 5;k=(y+abs(x-(p.w-1)/2)*(.9 if p.big else 1))%n
        return C(MAG,l,1) if v>.30 and k<(4.2 if p.big else 2) else C(BLK,l)
    return p.fill(f)
SET=[('red','Red pin','Gives one other pin a red head each frame. It scores 3 times its value, up to 40 extra.',[('Cut ruby',red_ruby,'cut ruby, big flat facets, deep red with bright pink-white highlights'),('Signal lamp',red_lamp,'a railway signal lamp, glowing red glass belly with a white-hot middle, steel cap and base')]),
 ('prospect','Prospect','Left standing long enough, it turns into a random rare pin.',[('Geode',pro_geode,'a geode, rough dark grey rock with a big window of violet crystals on the belly, white rim round the crystals'),('Gold vein',pro_vein,'dark slate rock with one thick winding vein of bright gold from head to base'),('Baseball',pro_ball,'a baseball, white leather with two curved rows of bold red stitches, one red neck band')]),
 ('lockin','Lock-in','Win while it stands and your best three standing pins start the next game.',[('Safe',loc_safe,'a black iron safe with one big brass combination dial on the belly and a thin brass neck band'),('Padlock',loc_padlock,'a brass padlock, big dark keyhole on the belly, the neck a steel shackle, solid, no hole through it'),('Chained shut',loc_chain,'teal enamel wrapped in two crossed bright steel chains with a small brass padlock where they cross')]),
 ('regular','Regular','Each time it falls, it scores 1 more for the rest of the run.',[('Chalk tally',reg_tally,'a dark slate chalkboard with one big white chalk tally of five on the belly, wooden head and base'),('Bowling shirt',reg_shirt,'a 1950s bowling shirt, hot pink with a black centre panel, white collar and white buttons')]),
 ('string','String','When it falls, it pulls down your most valuable standing pin.',[('Pink yarn',str_yarn,'hot pink yarn wound tightly, thick crossing strands'),('Spool of thread',str_spool,'a wooden spool wound with bright violet thread on the belly, wooden head and base'),('Climbing rope',str_rope,'thick braided climbing rope, chunky strands of orange and navy')]),
 ('house','House minimum','While it stands, every pin you knock down scores at least 3.',[('House at night',hou_night,'a little house at night, navy walls, two big lit yellow windows, red tiled head and neck for a roof'),('Casino chip',hou_chip,'black lacquer with one big red and white casino chip on the belly, no lettering')]),
 ('caddie','Caddie','After each ball, it moves next to your most valuable pin.',[('Golf ball',cad_ball,'a golf ball, white with bold dimples, standing in a band of bright green grass at the base'),('Argyle',cad_argyle,'argyle golf knitwear, navy with big cream diamonds and hot pink trim at the neck'),('Golf bag',cad_bag,'a cream leather golf bag with a red diagonal strap and red trim, steel club heads forming the pin head')]),
 ('push','Push','When it falls, the pins beside it advance one row and grow.',[('Push pin',pus_pin,'a giant office push pin, glossy magenta plastic with a raised collar, pointed steel tip at the base'),('Arcade button',pus_button,'white enamel with one huge glossy magenta arcade button in a black ring on the belly'),('Chevrons down',pus_chev,'black lacquer with thick magenta chevrons pointing down')])]
def near(im):   # colour distance to every other lane pin, inside the outline, the game's way of seeing look-alikes
    best=[]
    for k,s in GAME.items():
        if k in('furnace',):continue
        o=img(s['l9'])
        if o.size!=im.size:continue
        t=n=0
        for a,b in zip(im.get_flattened_data(),o.get_flattened_data()):
            if a[3] and b[3]:n+=1;t+=math.sqrt((a[0]-b[0])**2*2+(a[1]-b[1])**2*4+(a[2]-b[2])**2*3)
        best.append((t/n/3,k))
    return sorted(best)[:2]
def url(im):b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
if __name__=='__main__':
    BEST={'Signal lamp','Geode','Safe','Chalk tally','Spool of thread','House at night','Argyle','Push pin'};D=[];sheet=[]
    for k,n,r,L in SET:
        o=[];t=(img(LAB[k]['shop']),img(LAB[k]['l9']));row=[('today',)+t];o.append(('Stand-in',)+t)
        for nm,f,p in L:
            a,b=f(Pin(1)).im,f(Pin(0)).im;row.append((nm,a,b));o.append((nm,a,b));print(f'{n:14} {nm:16}',' '.join(f'{q} {d:.0f}' for d,q in near(b)))
        sheet.append(row);D.append(dict(k=k,n=n,r=r,o=[dict(n=nm,b=nm in BEST,s=url(a),w=a.width,h=a.height,l=url(b)) for nm,a,b in o]))
    if len(sys.argv)>1:
        W=Image.new('RGB',(4*180,8*235),'#b98042');d=ImageDraw.Draw(W);W=Image.new('RGB',(8*200,2*480),'#b98042');d=ImageDraw.Draw(W)
        for i,row in enumerate(sheet):
            for j,(nm,a,b) in enumerate(row):
                x=(i%4)*400+j*100;y=i//4*480;z=a.resize((a.width*5,a.height*5),0);W.paste(z,(x+4,y+20),z);z=b.resize((b.width*3,b.height*3),0);W.paste(z,(x+34,y+260),z);z=b.resize((18,36),0)
                for q,c in enumerate(('#6b4a5e','#3f3868')):d.rectangle((x+q*50,y+330,x+q*50+50,y+390),fill=c);W.paste(z,(x+q*50+16,y+342),z)
                d.text((x+4,y+4),nm,fill='#000')
        W.save(sys.argv[1])
