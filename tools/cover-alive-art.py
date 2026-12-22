#!/usr/bin/env python3
"""The living cover's pictures (21 December 2026): makes assets/cover/alive.png (one sheet) and assets/cover/alive.json (where each piece is on it)
from the cover's own picture, assets/pixellab/cover/reduced/roadside.png. Every colour is one of the picture's own 31.
  python3 tools/cover-alive-art.py            then  node tools/cover-sync.js  puts the sheet and the scene code into both covers
What is on the sheet
  plateW    the windows with the people painted out by hand (pasted over the picture; the pieces below go back on top)
  seat1, seat2, bowl0..bowl5, back0, back1   the people in the windows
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

# ---- sheet helpers ---------------------------------------------------------------------------------------------------------------
P={}
def add(name,rows,ox=0,oy=0):P[name]=dict(rows=rows,ox=ox,oy=oy)
def art(name,txt,ox=0,oy=0):
    r=[l for l in txt.strip('\n').split('\n')];w=max(map(len,r));add(name,[[None if ch in'. ' else ch for ch in l.ljust(w,'.')] for l in r],ox,oy)
# plate: only what changed, over the picture (the windows)
def patch(name,x0,y0,x1,y1):add(name,[[pl[y][x] if pl[y][x]!=src[y][x] else None for x in range(x0,x1)] for y in range(y0,y1)],x0,y0)
patch('plateW',70,212,120,226)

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

# ---- pack ----------------------------------------------------------------------------------------------------------------------------
SW=192;x=y=rowh=0;pos={}
for name,p in sorted(P.items(),key=lambda q:-len(q[1]['rows'])):
    h=len(p['rows']);w=len(p['rows'][0])
    if x+w>SW:x=0;y+=rowh;rowh=0
    pos[name]=(x,y,w,h);x+=w;rowh=max(rowh,h)
sheet=Image.new('RGBA',(SW,y+rowh),(0,0,0,0))
for name,p in P.items():
    X,Y,w,h=pos[name]
    for j,r in enumerate(p['rows']):
        for i,ch in enumerate(r):
            if ch:sheet.putpixel((X+i,Y+j),RGB[ch]+(255,))
# indexed with one see-through entry: small, and exact
cols=sorted({sheet.getpixel((i,j)) for i in range(SW) for j in range(sheet.height)});cols.sort(key=lambda c:c[3]);ix={c:i for i,c in enumerate(cols)}
out=Image.new('P',sheet.size);out.putdata([ix[sheet.getpixel((i,j))] for j in range(sheet.height) for i in range(SW)]);out.putpalette([v for c in cols for v in c[:3]])
out.save(root+'/assets/cover/alive.png',transparency=0,optimize=True)
json.dump({n:list(pos[n])+[P[n]['ox'],P[n]['oy']] for n in P},open(root+'/assets/cover/alive.json','w'),separators=(',',':'))
print('sheet',sheet.size,os.path.getsize(root+'/assets/cover/alive.png'),'bytes,',len(P),'pieces')
# a picture of the empty windows, to look at (not in the repo)
if os.environ.get('LOOK'):
    q=Image.new('RGB',(W,H));[q.putpixel((i,j),RGB[pl[j][i]]) for i in range(W) for j in range(H)];q.save(os.environ['LOOK'])
