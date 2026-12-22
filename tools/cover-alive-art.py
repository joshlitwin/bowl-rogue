#!/usr/bin/env python3
"""The living cover's pictures (21 December 2026): makes assets/cover/alive.png (one sheet) and assets/cover/alive.json (where each piece is on it)
from the cover's own picture, assets/pixellab/cover/reduced/roadside.png. Every colour is one of the picture's own 31.
  python3 tools/cover-alive-art.py            then  node tools/cover-sync.js  puts the sheet and the scene code into both covers
What is on the sheet
  plate     the lot and the windows with the car and the people painted out by hand (pasted over the picture; the pieces below go back on top)
  car0..    the parked car lifted off the picture, and the same drawing larger, step by step, as it comes toward the viewer along the parking lines
  seat1, seat2, bowl0..bowl4, back0   the people in the windows; doorL1.. doorR2 the doors half open and open
  walkers   side view walking (4), back view (2), front view (2), in a short jacket and in a long coat
One letter per colour below (CH); '.' is see-through."""
import json,os
from PIL import Image
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
im=Image.open(root+'/assets/pixellab/cover/reduced/roadside.png').convert('RGB')
C={'n':'#171b36','D':'#1f1009','a':'#4c3731','V':'#332a56','R':'#c34435','P':'#6c3051','o':'#f49362','p':'#f9b67e','c':'#edd7a6','K':'#0c0201','w':'#755a70','L':'#a76a4d','h':'#2e273d','X':'#050000','t':'#976d5d','T':'#fbab49','b':'#6b443a','i':'#391105','M':'#ac392e','y':'#732118','O':'#d96328','Y':'#fcc65b','r':'#975732','G':'#3f2852','v':'#fee068','F':'#5f3256','g':'#873a1d','e':'#ba8d74','m':'#f8efdd','l':'#fef98e','j':'#130906'}
RGB={k:tuple(int(v[i:i+2],16) for i in (1,3,5)) for k,v in C.items()}
INV={v:k for k,v in RGB.items()}
W,H=im.size
src=[[INV[im.getpixel((x,y))] for x in range(W)] for y in range(H)]
pl=[r[:] for r in src]
def row(y,x,s):
    for i,ch in enumerate(s):
        if ch!='.':pl[y][x+i]=ch

# ---- the windows, empty -------------------------------------------------------------------------------------------------
for y,s in {214:'vvvvvTT',215:'vvvvTTT',216:'vvvTTTT',217:'vvTTTTT',218:'vTTTTTT',219:'TTTTTTT',220:'TTTTTTT',221:'TTTTOOO',222:'OOOOOOO'}.items():row(y,74,s)
for y in (219,220,221):row(y,73,'O')
row(222,73,'O')
for y,s in {214:'TTTTTTTT',215:'TTTTTTTT',216:'TTTTTTTT',217:'TTTTTTTO',218:'TTTTTOOO',219:'TTTOOOOO',220:'OOOOOOOg',221:'OOOOOggg',222:'OOOOgggO',223:'OOOgOOOO'}.items():row(y,83,s)
row(218,91,'O');row(219,91,'OOOOO');row(220,91,'ggg');row(221,91,'O')
for y,s in {212:'TTTTTTTTTTT',213:'TTTTTTTTTTT',214:'TTTTTTTTTTT',215:'TTOOOOOOOOOO',216:'OOOOOOOOOOOO',217:'OOOgggggggggg',218:'gggYYYYYYYYYYYY',219:'YYYYYYYYYYYYYggg',220:'YYYYYYYYYggggggO',221:'YYYYYggggOOOOOOO',222:'YYgggOOOOOOOOOOO',223:'ggOOOOOOOOOOOOOO',224:'OOOOOOOOOOOO',225:''}.items():row(y,101,s)

# ---- the car: which pixels of the picture are the car and its shadow ---------------------------------------------------------
span={227:(81,93),228:(76,96),229:(75,98),230:(73,99),231:(72,105),232:(71,105),233:(70,110),234:(69,111),235:(69,111),236:(68,111),237:(67,111),238:(60,111),239:(57,111),240:(57,111),241:(57,112),242:(57,112),243:(57,110),244:(57,109),245:(57,109),246:(57,106),247:(56,103),248:(57,101),249:(58,97),250:(59,94),251:(56,92),252:(56,88),253:(62,86),254:(71,82)}
CX,CY,CW,CH_=56,227,57,28
car=[[None]*CW for _ in range(CH_)]
for y,(a,b) in span.items():
    for x in range(a,b+1):
        ch=src[y][x]
        car[y-CY][x-CX]=ch
# at the ends of those spans, a few pixels that are brick or asphalt
def drop(y,x0,x1):
    for x in range(x0,x1+1):car[y-CY][x-CX]=None
drop(228,76,77);drop(229,98,98);drop(230,99,99);drop(246,57,57)

# ---- the lot with the car gone ------------------------------------------------------------------------------------------------
def stepat(x,tab):
    for lim,v in tab:
        if x<=lim:return v
base=[(70,230),(80,231),(91,232),(102,233),(130,234)]
kerb=[(61,236),(72,237),(84,238),(96,239),(107,240),(115,241),(200,242)]
def brick(x,y):
    k=(y-227)%6;j=(x+(4 if y%4==1 else 0))%9
    if k in(1,3,5):return 'M' if (x*7+y*3)%23<2 else 'y'
    if j==0:return 'y'
    if k==0:return 'R'
    return 'M' if (x//5+y)%3 else 'R'
for x in range(56,114):
    B=stepat(x,base);Kb=stepat(x,kerb)
    for y in range(227,255):
        s=span[y];inside=s[0]<=x<=s[1]
        if y==246 and x==57:continue
        if not inside and not(y==230 and 71<=x<=72):continue
        if y<B and x>=60:ch=brick(x,y)
        elif y==B:ch='K'
        elif y<Kb-1:
            # the windows' light on the sidewalk, a slanted pane for each window with the frames' shadows between
            u=x+(y-233)*1.6
            ch='t'
            if y>=233:
                for a,b in((57,73),(76,92),(95,109)):
                    if a<=u<=b:ch='Y' if a+4<=u<=b-7 and y%2==0 else 'T'
        elif y==Kb-1:ch='b' if (x//6)%3 else 'a'
        elif y==Kb:ch='K'
        elif y==Kb+1:ch='Y' if x%7 in(2,) else 'p'
        else:
            # the windows' light on the asphalt, as left of the car; plain asphalt beyond it
            right=106-(y-242)*1.5;bottom=246+(x-56)*.075
            ch='r' if x<right and y<=bottom else 'a'
        pl[y][x]=ch
# the parking line the car hid, and the ends of the one in front of it
for y,a,b in((247,55,59),(246,59,63),(245,63,67),(244,67,71),(243,71,75),(242,75,79),(241,79,83),(240,83,86)):
    for x in range(a,b+1):pl[y][x]='e'

# what was left of the front bumper and its glints
for y in(235,236,237,238,239):row(y,107,'ttttttttttt')
row(240,108,'bbbbbbbbbb');row(241,108,'KKKKKKKKbbb');row(242,108,'pppppppp');row(243,107,'aaaaaaaae')
for y in(244,245):row(y,107,'aaaaa' if y==245 else 'aaaaaaaaa')
row(246,107,'a')
row(237,50,'ppYppYppppppK');row(238,59,'rrr');row(246,56,'rr');row(247,55,'eeee')

# ---- sheet helpers ---------------------------------------------------------------------------------------------------------------
P={}
def add(name,rows,ox=0,oy=0):P[name]=dict(rows=rows,ox=ox,oy=oy)
def art(name,txt,ox=0,oy=0):
    r=[l for l in txt.strip('\n').split('\n')];w=max(map(len,r));add(name,[[None if ch in'. ' else ch for ch in l.ljust(w,'.')] for l in r],ox,oy)
# plate: only what changed, over the picture (two pieces: the windows, the lot)
def patch(name,x0,y0,x1,y1):add(name,[[pl[y][x] if pl[y][x]!=src[y][x] else None for x in range(x0,x1)] for y in range(y0,y1)],x0,y0)
patch('plateW',70,212,120,226);patch('plateL',56,227,114,255)

# people in the windows at rest: the picture's own figures (their pixels only), and the same with the head turned or the glass raised
def lift(x0,y0,x1,y1,keep):return [[src[y][x] if src[y][x] in keep else None for x in range(x0,x1)] for y in range(y0,y1)]
S1=lift(75,214,81,223,'gbp');S2=lift(83,214,92,224,'gb');S2[0][0]=None
add('seat1_0',S1,75,214)
add('seat1_1',[[None]+r[:-1] if j<4 else r for j,r in enumerate(S1)],75,214)
add('seat2_0',S2,83,214)
add('seat2_1',[r[1:]+[None] if j<4 else r for j,r in enumerate(S2)],83,214)
T2=[r[:] for r in S2]
for q,x,ch in((5,8,'b'),(4,8,'b'),(4,7,'b'),(3,7,'g'),(3,8,'b'),(2,7,'m')):T2[q][x]=ch   # the glass at the mouth
add('seat2_2',T2,83,214)
B0=lift(104,212,111,226,'gb')
for q in range(3,7):
    for x in(5,6):
        if B0[q][x]=='g' and x==6:B0[q][x]=None
add('bowl0',B0,104,212)
art('bowl1','''
......gg....
......gg....
......gb....
.....bbb....
....bbbb....
...gbbbb....
..g.bbbgg...
.gg.gbb.g...
KK..bbbb....
KK..bbbb....
....bb.bb...
....bb..b...
....b...b...
''',101,212)
art('bowl2','''
............
........gg..
........gg..
......bbg...
.....bbbb...
....bbbbbg..
g..gbbbb.g..
KKg.bbb.....
KK..bbbb....
....bbbbb...
...bb...bb..
..bb....bb..
.bb.....bb..
''',101,212)
art('bowl3','''
............
............
.........gg.
.........gg.
.......bbbg.
......bbbbbg
.....bbbbb.g
.....bbbb..K
.....bbb..KK
....bbbbb...
...bb..bbb..
..bb....bb..
bb......bb..
''',101,212)
art('bowl4','''
......gg....
......gg..g.
......gb..g.
.....bbb.g..
.....bbbbg..
.....bbb....
.....bbb....
.....bbb....
.....bbbb...
....bb.bb...
...bb...b...
..bb....b...
.bb.....bb..
''',101,212)
B5=[q[:] for q in B0]   # the same, holding the ball in front of the chest
for q in(5,6):
    for x in(0,1):B5[q][x]='K'
add('bowl5',B5,104,212)
BK=['.ggg.','.ggg.','.ggg.','.rrr.','rrrrr','rrrrr','rrrrr','.rrr.','.rrr.','.r.r.','.r.r.','.r.r.']
art('back0','\n'.join(BK));BK[9:]=['.rrr.','.r.rr','rr..r'];art('back1','\n'.join(BK))

# the car, larger by steps: smoothed up four times (Scale2x twice), then sampled down to size
def s2x(g):
    h,w=len(g),len(g[0]);o=[[None]*(2*w) for _ in range(2*h)]
    at=lambda x,y:g[y][x] if 0<=x<w and 0<=y<h else None
    for y in range(h):
        for x in range(w):
            p=g[y][x];a,b,c,d=at(x,y-1),at(x+1,y),at(x-1,y),at(x,y+1)
            o[2*y][2*x]=a if c==a and c!=d and a!=b else p
            o[2*y][2*x+1]=b if a==b and a!=c and b!=d else p
            o[2*y+1][2*x]=c if d==c and d!=b and c!=a else p
            o[2*y+1][2*x+1]=d if b==d and b!=a and d!=c else p
    return o
c4=s2x(s2x(car))
K=[round(1+i*.04,2) for i in range(13)]
# the light of the windows stays with the building: away from it the car's bright edges go dull. It comes back from the front end, sizes 3, 2, then the whole car
LITE=dict(l='v',m='c',c='e',Y='T',v='T');DULL=dict(l='e',m='e',c='e',Y='e',v='t',T='t',p='e');LEAD={2:.5,3:.78}
VX,VY=360,175   # where the parking lines and the car point: everything in the lot shrinks toward it
for i,k in [('0m',1),('0h',1.02)]+list(enumerate(K)):
    if i==0:   # parked, it is the picture itself: the car and every pixel the empty lot changed
        add('car0',[[car[y-CY][x-CX] if 0<=x-CX<CW and car[y-CY][x-CX] else src[y][x] if pl[y][x]!=src[y][x] else None for x in range(CX-8,CX+64)] for y in range(CY,CY+CH_)],CX-8,CY);continue
    x0=VX+k*(CX-VX);y0=VY+k*(CY-VY);X0,Y0=int(x0//1),int(y0//1);w=int(CW*k)+2;h=int(CH_*k)+2;g=[]
    for y in range(h):
        r=[]
        for x in range(w):
            u=((X0+x+.5)-x0)/k*4;v=((Y0+y+.5)-y0)/k*4
            ch=c4[int(v)][int(u)] if 0<=u<4*CW and 0<=v<4*CH_ else None
            r.append((LITE if i in('0h',1) or i in LEAD and u>=4*CW*LEAD[i] else DULL).get(ch,ch) if ch and i!='0m' else ch)
        g.append(r)
    add('car%s'%i,g,X0,Y0)

# the doors: left leaf 134..140, right leaf 142..148, rows 215..234. The leaf swings in; the room shows behind it
def door(side,opened):
    x0=134 if side=='L' else 142;y1=235 if side=='L' else 236;g=[]
    lw=1 if opened else 4   # how much of the leaf still shows
    for y in range(215,y1):
        r=[]
        for x in range(7):
            q=x if side=='L' else 6-x
            if q<lw:ch='g' if q==lw-1 else 'T' if q==0 or y==y1-1 else 'Y'
            else:   # the room: lit wall, the counter, the floor
                ch='l' if y<217 else 'v' if y<224 else 'g' if y==224 else 'L' if y<227 else 'T' if y<231 else 'o'
            r.append(ch)
        g.append(r)
    add('door%s%d'%(side,2 if opened else 1),g,x0,215)
for s in'LR':door(s,0);door(s,1)

# ---- people on the lot. J jacket, S its shade, H hair, F face or hand, Q trousers, B shoes, Z bag: coloured when drawn ---------------
def walker(pre,side,back,front):
    for i,t in enumerate(side):
        q=t.strip('\n').split('\n')
        art(pre+'s%d'%i,'\n'.join(q[:12]+[q[11]]+q[12:] if i%2 else q))   # the head comes up a pixel as the legs pass
    # standing still: both shoes down; and (from behind) a hand up on the door
    for w,t in(('b',back),('f',front)):
        q=t[0].strip('\n').split('\n');n=11 if pre=='m' else 15;h=q[:10]+[q[10].replace('F','.') if pre=='m' else q[10].replace('F','.')]+q[11:n]
        h[9]='F'+h[9][1:5]+'F';legs=['.QQQQ.','.QQQQ.','.QQ.QQ','.QQ.QQ','.QQ.QQ','.QQ.QQ','.BB.BB'] if pre=='m' else ['.QQ.QQ','.QQ.QQ','.BB.BB']
        art(pre+w+'2','\n'.join(h+legs))
        if w=='b':
            h=[l+'.' for l in h];h[9]=h[9][:5]+'..';h[8]=h[8][:5]+'..';h[7]=h[7][:5]+'JF';h[6]=h[6][:5]+'JJ';art(pre+'b3','\n'.join(h+[l+'.' for l in legs]))
    for i,t in enumerate(back):art(pre+'b%d'%i,t)
    for i,t in enumerate(front):art(pre+'f%d'%i,t)
walker('m',['''
...HH...
..HHF...
..HHF...
...F....
..JJJ...
.JJJJJ..
.JSJJJ..
.SSJJSF.
.SJJJJ..
.FJJJ...
..JJJ...
..QQQ...
..QQQQ..
.QQ.QQ..
.QQ..QQ.
.QQ..QQ.
QQ....QQ
BB....BB
''','''
...HH...
..HHF...
..HHF...
...F....
..JJJ...
..JJJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JFJ...
..QQQ...
..QQQ...
..QQQQ..
..QQ.Q..
.QQ..Q..
.B...Q..
....BB..
''','''
...HH...
..HHF...
..HHF...
...F....
..JJJ...
.JJJJ...
.JJSJJ..
.JJSSJ..
.JJJSJ..
..JJFJ..
..JJJ...
..QQQ...
..QQQQ..
..QQ.QQ.
.QQ..QQ.
.QQ...Q.
QQ....QQ
BB....BB
''','''
...HH...
..HHF...
..HHF...
...F....
..JJJ...
..JJJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JFJ...
..QQQ...
..QQQ...
..QQQ...
..QQQ...
..QQ.Q..
...Q.B..
...BB...
'''],['''
..HH..
..HH..
..HH..
..FF..
.JJJJ.
JJJJJJ
JJJJJS
JJJJJS
JJJJJS
FJJJJS
.JJJJF
.QQQQ.
.QQQQ.
.QQ.QQ
.QQ.QQ
.QQ.BB
.QQ...
.BB...
''','''
..HH..
..HH..
..HH..
..FF..
.JJJJ.
JJJJJS
JJJJJS
JJJJJS
JJJJJS
JJJJJF
FJJJJ.
.QQQQ.
.QQQQ.
QQ.QQ.
QQ.QQ.
BB.QQ.
...QQ.
...BB.
'''],['''
..HH..
..FF..
..FF..
..FF..
.JSSJ.
JJJSJJ
JJJSJJ
JJJSJJ
JJJSJJ
FJJSJJ
.JJJJF
.QQQQ.
.QQQQ.
.QQ.QQ
.QQ.QQ
.QQ.BB
.QQ...
.BB...
''','''
..HH..
..FF..
..FF..
..FF..
.JSSJ.
JJJSJJ
JJJSJJ
JJJSJJ
JJJSJJ
JJJSJF
FJJJJ.
.QQQQ.
.QQQQ.
QQ.QQ.
QQ.QQ.
BB.QQ.
...QQ.
...BB.
'''])
walker('c',['''
..HHH...
..HHF...
..HHF...
..HF....
..JJJ...
.JJJJJ..
.JSJJJ..
.SSJJSF.
.SJJJJ..
.FJJJJ..
..JJJJ..
..JJJJ..
.JJJJJJ.
.JJJJJJ.
.SJJJJS.
..Q..QQ.
.QQ...Q.
.BB...BB
''','''
..HHH...
..HHF...
..HHF...
..HF....
..JJJ...
..JJJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JFJJ..
..JJJJ..
..JJJJ..
..JJJJ..
..SJJJ..
..Q.Q...
.B..Q...
....BB..
''','''
..HHH...
..HHF...
..HHF...
..HF....
..JJJ...
.JJJJ...
.JJSJJ..
.JJSSJ..
.JJJSJ..
..JJFJ..
..JJJJ..
..JJJJ..
.JJJJJJ.
.JJJJJJ.
.SJJJJS.
..Q..QQ.
.QQ...Q.
.BB...BB
''','''
..HHH...
..HHF...
..HHF...
..HF....
..JJJ...
..JJJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JSJJ..
..JFJJ..
..JJJJ..
..JJJJ..
..JJJJ..
..SJJJ..
...QQ...
...Q.B..
...BB...
'''],['''
.HHHH.
.HHHH.
.HHHH.
..HH..
.JJJJ.
JJJJJJ
JJJJJS
JJJJJS
JJJJJS
FJJJJS
.JJJJF
.JJJJ.
.JJJJS
JJJJJS
JJJJJS
.QQ.QQ
.QQ.BB
.BB...
''','''
.HHHH.
.HHHH.
.HHHH.
..HH..
.JJJJ.
JJJJJS
JJJJJS
JJJJJS
JJJJJS
JJJJJF
FJJJJ.
.JJJJ.
.JJJJS
JJJJJS
JJJJJS
QQ.QQ.
BB.QQ.
...BB.
'''],['''
.HHHH.
.HFFH.
.HFFH.
..FF..
.JSSJ.
JJJSJJ
JJJSJJ
JJJSJJ
JJJSJJ
FJJSJJ
.JJSJF
.JJSJ.
.JJSJJ
JJJSJJ
JJJSJJ
.QQ.QQ
.QQ.BB
.BB...
''','''
.HHHH.
.HFFH.
.HFFH.
..FF..
.JSSJ.
JJJSJJ
JJJSJJ
JJJSJJ
JJJSJJ
JJJSJF
FJJSJ.
.JJSJ.
.JJSJJ
JJJSJJ
JJJSJJ
QQ.QQ.
BB.QQ.
...BB.
'''])

# ---- pack ----------------------------------------------------------------------------------------------------------------------------
# the walkers' letters are keys, not colours: they go on the sheet in colours of their own that the scene code swaps (KEYS in alive.js)
KEY={'J':(255,0,0),'S':(0,255,0),'H':(0,0,255),'F':(255,255,0),'Q':(255,0,255),'B':(0,255,255)}
SW=192;x=y=rowh=0;pos={}
for name,p in sorted(P.items(),key=lambda q:-len(q[1]['rows'])):
    h=len(p['rows']);w=len(p['rows'][0])
    if x+w>SW:x=0;y+=rowh;rowh=0
    pos[name]=(x,y,w,h);x+=w;rowh=max(rowh,h)
sheet=Image.new('RGBA',(SW,y+rowh),(0,0,0,0))
for name,p in P.items():
    X,Y,w,h=pos[name];wk=name[0] in'mc' and name[1] in'sbf' and len(name)==3
    for j,r in enumerate(p['rows']):
        for i,ch in enumerate(r):
            if ch:sheet.putpixel((X+i,Y+j),(KEY[ch] if wk else RGB[ch])+(255,))
# indexed with one see-through entry: small, and exact
cols=sorted({sheet.getpixel((i,j)) for i in range(SW) for j in range(sheet.height)});cols.sort(key=lambda c:c[3]);ix={c:i for i,c in enumerate(cols)}
out=Image.new('P',sheet.size);out.putdata([ix[sheet.getpixel((i,j))] for j in range(sheet.height) for i in range(SW)]);out.putpalette([v for c in cols for v in c[:3]])
out.save(root+'/assets/cover/alive.png',transparency=0,optimize=True)
json.dump({n:list(pos[n])+[P[n]['ox'],P[n]['oy']] for n in P},open(root+'/assets/cover/alive.json','w'),separators=(',',':'))
print('sheet',sheet.size,os.path.getsize(root+'/assets/cover/alive.png'),'bytes,',len(P),'pieces')
# a picture of the empty lot, to look at (not in the repo)
if os.environ.get('LOOK'):
    q=Image.new('RGB',(W,H));[q.putpixel((i,j),RGB[pl[j][i]]) for i in range(W) for j in range(H)];q.save(os.environ['LOOK'])
