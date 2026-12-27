#!/usr/bin/env python3
"""Stand-in looks for the seven backlog pins and the Overkill gear -> tools/backlog-pins/art.json, and a sheet at /tmp/bp/art.png. As in tools/new-pins/art.py, each is the game's
own plain pin (counter 18x42, lane 9x18) in new colours with one mark. The real looks and the animations come after Josh has picked the rules. usage: python3 tools/backlog-pins/art.py"""
import json,os,math
from PIL import Image,ImageDraw
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
t=open(R+'/labs/first-run-guide/index.html',encoding='utf8').read();i=t.index('window.PINART={')+14;D,_=json.JSONDecoder().raw_decode(t[i:]);PL=D['plain']
rgb=lambda h:tuple(int(h[i:i+2],16) for i in (0,2,4));OUT=(0x2a,0x16,0x0e)
def grid(z):s=PL[z];return [[None if c=='0' else rgb(s['p'][CH.index(c)-1]) for c in s['d'][y*s['w']:(y+1)*s['w']]] for y in range(s['h'])]
def draw(z,ramp,mark):
    G=grid(z);h=len(G);w=len(G[0]);o=[[None]*w for _ in range(h)]
    for y in range(h):
        xs=[x for x in range(w) if G[y][x]]
        if not xs:continue
        x0,x1=xs[0],xs[-1]
        for x in xs:
            c=G[y][x]
            if sum(c)<150:o[y][x]=OUT;continue
            u=(x-x0)/max(1,x1-x0);L=.3*c[0]+.59*c[1]+.11*c[2] if not c[0]>c[1]*1.7 else 205-70*u
            t=0 if L>232 else 1 if L>208 else 2 if L>180 else 3;m=mark(u,y/(h-1),x,y,w,h,z=='shop')
            o[y][x]=rgb(m[1 if t>1 else 0] if m else ramp[t])
    return o
def pack(o):
    pal=[];d=''
    for row in o:
        for c in row:
            if c is None:d+='0';continue
            k='%02x%02x%02x'%c
            if k not in pal:pal.append(k)
            d+=CH[pal.index(k)+1]
    return {'w':len(o[0]),'h':len(o),'p':pal,'d':d}
W=['ffffff','d4d8e0'];K=['2a160e','1a0e08'];GOLD=['ffd866','d89a20'];RED=['e03a2c','9a1a18']
def art(rows,x0,y0,key):   # a mark drawn as text, its top left at x0, y0
    def f(x,y):
        j,i=y-y0,x-x0
        if 0<=j<len(rows) and 0<=i<len(rows[j]) and rows[j][i]!='.':return key[rows[j][i]]
    return f
def two(big,small):return lambda u,v,x,y,w,h,b:(big if b else small)(x,y)
def picket(u,v,x,y,w,h,b):
    if b:
        if 24<=y<=36 and ((x-1)%4<2) and not(y==24 and (x-1)%4==1):return W
        if y in(27,28,33,34):return W
    elif 10<=y<=15 and (x%2==0 or y in(12,14)):return W
def baker(u,v,x,y,w,h,b):
    for a,c in ((22,['5ed67a','23803c']),(27,['ffd040','c08a18']),(32,['5aa0f0','2a5aa0'])) if b else ((10,['5ed67a','23803c']),(12,['ffd040','c08a18']),(14,['5aa0f0','2a5aa0'])):
        if a<=y<a+(3 if b else 1):return c
def banner(u,v,x,y,w,h,b):
    if b and 5<=x<=12 and 21<=y<=34 and not(y>31 and abs(x-8.5)<y-31):return RED if (y in(21,22) or x in(5,12)) else GOLD
    if not b and 3<=x<=5 and 9<=y<=14 and not(y==14 and x==4):return GOLD
P=dict(picket=(['9ae07a','4aa848','2e7c34','1a4e22'],picket),baker=(['fff4dc','f0dcb0','d0b080','987448'],baker),
 lastcall=(['b06a5a','843a34','5e2424','3a1418'],two(art(['...ww...','..wyyw..','.wyyyyw.','.yyyyyy.','.yyyyyy.','yyyyyyyy','yyyyyyyy','...kk...'],5,24,dict(w=GOLD,y=GOLD,k=K)),art(['.y.','yyy','yyy','.k.'],3,10,dict(y=GOLD,k=K)))),
 captain=(['7a9ae0','3a5ab4','243c86','142456'],two(art(['...yy...','...yy...','yyyyyyyy','.yyyyyy.','..yyyy..','.yy..yy.','.y....y.'],5,24,dict(y=GOLD)),art(['.y.','yyy','y.y'],3,11,dict(y=GOLD)))),
 leadoff=(['ffffff','f0ece4','ccc4bc','948a84'],two(art(['...rr','..rrr','.rrrr','...rr','...rr','...rr','...rr','.rrrrr'],5,23,dict(r=RED)),art(['.r','rr','.r','.r','.r'],3,10,dict(r=RED)))),
 early=(['ffb870','f0843a','c65a24','8a3414'],two(art(['...ww...','w..ww..w','.w....w.','...yy...','..yyyy..','.yyyyyy.','yyyyyyyy'],5,24,dict(w=W,y=['ffe86a','f0c030'])),art(['w.w','.y.','yyy'],3,11,dict(w=W,y=['ffe86a','f0c030'])))),
 banner=(['c89af0','8a54c4','643696','3c1e60'],banner))
pins={};pal={}
for k,(q,m) in P.items():pins[k]={'shop':pack(draw('shop',q,m)),'l9':pack(draw('l9',q,m)),'bhw':PL['bhw']};pal[k]=dict(w='#'+q[0],l='#'+q[1],m='#'+q[2],d='#'+q[3],R='#'+q[1],r='#'+q[3])
# Overkill: a target with the ball gone clean through the middle of it, and a coin
g=Image.new('RGBA',(26,26),(0,0,0,0));d=ImageDraw.Draw(g)
for r0,c in ((12,'#2a160e'),(11,'#e03a2c'),(8,'#f4ead8'),(5,'#e03a2c'),(2,'#2a160e')):d.ellipse((12-r0,12-r0,12+r0,12+r0),fill=c)
d.line((12,12,21,3),fill='#2a160e',width=3);d.line((12,12,21,3),fill='#ffd866',width=1);d.ellipse((14,14,25,25),fill='#2a160e');d.ellipse((15,15,24,24),fill='#e8a020');d.ellipse((16,16,22,22),fill='#ffd866');d.rectangle((19,17,20,22),fill='#a86a10')
p=[];s=[]
for q in g.getdata():
    if q[3]<128:s.append(-1);continue
    h='#%02x%02x%02x'%q[:3]
    if h not in p:p.append(h)
    s.append(p.index(h))
json.dump(dict(pins=pins,pal=pal,gear=dict(overkill=dict(w=26,h=26,p=p,s=s))),open(R+'/tools/backlog-pins/art.json','w'),separators=(',',':'))
os.makedirs('/tmp/bp',exist_ok=True);sh=Image.new('RGB',(8*90,320),'#6a4a34')
for n,k in enumerate(pins):
    for z,f,y in(('shop',4,8),('l9',5,200)):
        a=pins[k][z];im=Image.new('RGBA',(a['w'],a['h']));im.putdata([(0,0,0,0) if c=='0' else rgb(a['p'][CH.index(c)-1])+(255,) for c in a['d']]);im=im.resize((a['w']*f,a['h']*f),0);sh.paste(im,(8+n*90,y),im)
g=g.resize((78,78),0);sh.paste(g,(636,40),g);sh.save('/tmp/bp/art.png')
