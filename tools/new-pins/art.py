#!/usr/bin/env python3
"""Draws the 13 new pins, the black pin and four boss crests for labs/new-pins (23 December) -> tools/new-pins/art.json, and a sheet at /tmp/newpins-art.png.
The pins are the game's own plain sprites (counter 18x42, lane 9x18) in new colours with one mark each, so they sit with the rest. Stand-ins for the lab:
PixelLab made the others. usage: python3 tools/new-pins/art.py"""
import json,os,math,base64,io
from PIL import Image,ImageDraw
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
t=open(R+'/labs/first-run-guide/index.html',encoding='utf8').read();i=t.index('window.PINART={')+14;D,_=json.JSONDecoder().raw_decode(t[i:]);PL=D['plain']
rgb=lambda h:tuple(int(h[i:i+2],16) for i in (0,2,4))
def grid(z):s=PL[z];return [[None if c=='0' else rgb(s['p'][CH.index(c)-1]) for c in s['d'][y*s['w']:(y+1)*s['w']]] for y in range(s['h'])]
OUT=(0x2a,0x16,0x0e)
def isred(c):return c[0]>c[1]*1.7
def draw(z,ramp,mark):
    G=grid(z);h=len(G);w=len(G[0]);o=[[None]*w for _ in range(h)]
    for y in range(h):
        xs=[x for x in range(w) if G[y][x]];
        if not xs:continue
        x0,x1=xs[0],xs[-1]
        for x in xs:
            c=G[y][x]
            if sum(c)<150:o[y][x]=OUT;continue
            u=(x-x0)/max(1,x1-x0);v=y/(h-1)
            L=.3*c[0]+.59*c[1]+.11*c[2] if not isred(c) else 205-70*u   # the plain pin's red band becomes body
            t=0 if L>232 else 1 if L>208 else 2 if L>180 else 3
            m=mark(u,v,x,y,w,h,z=='shop',(x-(w-1)/2)/(w/2))
            col=ramp[t]
            if m:col=m[min(len(m)-1,1 if t>1 else 0)] if isinstance(m,list) else m
            o[y][x]=rgb(col) if isinstance(col,str) else col
    return o
def pack(o,bhw):
    pal=[];d=''
    for row in o:
        for c in row:
            if c is None:d+='0';continue
            k='%02x%02x%02x'%c
            if k not in pal:pal.append(k)
            d+=CH[pal.index(k)+1]
    return {'w':len(o[0]),'h':len(o),'p':pal,'d':d}
W=['ffffff','d8d8e0'];K=['2a160e','1a0e08']
def m_ice(u,v,x,y,w,h,b,s):
    drip=.30+.10*abs(math.sin(x*1.9))
    if v<drip and v>.02:return W
    if v>.72 and (x+y)%(5 if b else 3)==0:return W
def m_red(u,v,*a):
    if .27<v<.35:return W
def m_prospect(u,v,x,y,w,h,b,s):
    if (x*7+y*11+(x*y)%5)%(13 if b else 7)==0 and v>.1:return ['ffd866','e0a020']
def m_lock(u,v,x,y,w,h,b,s):
    if b:
        if 24<=y<=31 and 5<=x<=12:return K if x in(8,9) and 26<=y<=29 else ['ffd040','c88a18']
        if 19<=y<24 and (x in(6,11) or y in (19,20) and 6<=x<=11):return ['e8ecf2','b0b8c6']
    else:
        if 11<=y<=13 and 3<=x<=5:return K if (x,y)==(4,12) else ['ffd040','c88a18']
        if y==10 and x in(3,5) or y==9 and x==4:return ['e8ecf2','b0b8c6']
def m_pledge(u,v,x,y,w,h,b,s):
    cx,cy,r=(8.5,28,3.6) if b else (4,12,1.3)
    if math.hypot(x-cx,y-cy)<=r:return ['d8302a','9a1a18']
    if v>.45 and y%(3 if b else 2)==0 and .2<u<.8 and y<cy-r-1:return ['a08a6a','8a7454']
def m_regular(u,v,x,y,w,h,b,s):
    if .36<v<.42:return ['fff2d8','d8c8a8']
    if v>.42 and abs(u-.5)<(.05 if b else .08):return ['fff2d8','d8c8a8']
    if b and 24<=y<=27 and 3<=x<=6:return ['ffffff','e0e0e0']
    if v<=.36:return ['f4e4cc','dcc0a5']
def m_string(u,v,x,y,w,h,b,s):
    if v>.24 and (y+int(u*4))%(5 if b else 4)==0:return ['f0b838','b07a18']
    if v<.06:return ['f0b838','b07a18']
def m_stakes(u,v,x,y,w,h,b,s):
    if .55<v<.72:return (['ffffff','d0d0d0'] if int(u*6)%2 else ['d8302a','9a1a18'])
def m_house(u,v,x,y,w,h,b,s):
    if v<.34:return ['7a3a28','5a281a']
    if b and y in(22,23,24,27,28,29) and x in(5,6,11,12):return ['ffe27a','e8b838']
    if not b and y in(10,13) and x in(3,5):return ['ffe27a','e8b838']
def m_handi(u,v,x,y,w,h,b,s):
    if b and (24<=y<=31 and x in(8,9) or y in(27,28) and 5<=x<=12):return W
    if not b and (10<=y<=14 and x==4 or y==12 and 2<=x<=6):return W
def m_action(u,v,x,y,w,h,b,s):
    if b and (y in(26,27) and 4<=x<=13 or (abs(y-26.5)+x)<=14.6 and x>=10 and 22<=y<=31):return W
    if not b and (y==12 and 1<=x<=7 or y in(11,13) and x==6):return W
def m_caddie(u,v,x,y,w,h,b,s):
    p=6 if b else 4
    if v>.36:
        a,c=(x+y)%p,(x-y)%p
        if a==0 or c==0:return ['f4e4cc','c8b090']
        if ((x+y)//p+(x-y)//p)%2:return ['c84a3a','8a2a20']
def m_push(u,v,x,y,w,h,b,s):
    q=(y-int((1-abs(s))*(5 if b else 2)))%(9 if b else 5)
    if v>.36 and q<(2 if b else 1):return W
def m_rot(u,v,x,y,w,h,b,s):
    if abs(u-.5)<(.1 if b else .13) and v>.06:return ['e8e8dc','a8a89c']
def m_snooze(u,v,x,y,w,h,b,s):   # a nightcap to the neck, two shut eyes on the belly
    if v<.3:return ['5a78d8','34489a'] if v<.24 else W
    if b:
        if y in (int(h*.6),int(h*.6)+1) and .16<abs(s)<.62 and not (y==int(h*.6) and .24<abs(s)<.54):return K
    elif y==int(h*.62) and .2<abs(s)<.7:return K
P=dict(snooze=(['f0ecff','c8c0ee','9a90cc','5a5290'],m_snooze),ice=(['e8fbff','b0e6fa','78c4ea','3f8fc4'],m_ice),red=(['ff8a78','ee3a2c','c41e1a','8a1012'],m_red),prospect=(['c89a6a','9a6a40','744a28','4e2e16'],m_prospect),
 lockin=(['a8b4c4','6e7c90','4c586a','2e3846'],m_lock),pledge=(['fff8e4','f0e0bc','d8c090','a88a58'],m_pledge),regular=(['7ae0d4','2eb0a4','1c8078','0f5450'],m_regular),
 string=(['ffffff','dfe6f4','a8b6d6','6a7aa4'],m_string),stakes=(['5ad07a','28944a','186a34','0c4420'],m_stakes),house=(['ffb880','e8824a','c05a2c','8a3a18'],m_house),
 handicap=(['a8d4ff','4a94e8','2c68b8','183e78'],m_handi),action=(['ffc070','f58a20','c86010','8a3c08'],m_action),caddie=(['8ad08a','3a9450','236a38','124424'],m_caddie),
 push=(['f8a8e8','d850b8','a43088','681c58'],m_push),rot=(['5a5464','3a3444','262130','17131e'],m_rot))
pins={};pal={}
for k,(ramp,m) in P.items():
    pins[k]={'shop':pack(draw('shop',ramp,m),0),'l9':pack(draw('l9',ramp,m),0),'bhw':PL['bhw']};pal[k]=dict(w='#'+ramp[0],l='#'+ramp[1],m='#'+ramp[2],d='#'+ramp[3],R='#'+ramp[1],r='#'+ramp[3])
# the ones Josh has picked (24 December) wear their real art: tools/new-pins/picked.py writes it
_f=R+'/tools/new-pins/picked.json'
if os.path.exists(_f):
    for k,q in json.load(open(_f)).items():
        a=q['pal'];pins[k]=dict(shop=q['shop'],l9=q['l9'],bhw=PL['bhw']);pal[k]=dict(w='#'+a[0],l='#'+a[1],m='#'+a[2],d='#'+a[3],R='#'+a[1],r='#'+a[3])
# ---- the crests, 32 by 32: a dark round patch, the animal's head on it
def crest(fn,bg,rim):
    im=Image.new('RGBA',(32,32),(0,0,0,0));d=ImageDraw.Draw(im);d.ellipse((0,0,31,31),fill='#1a0e08');d.ellipse((1,1,30,30),fill=rim);d.ellipse((3,3,28,28),fill=bg);fn(d);return im
def mir(d,pts,fill):d.polygon(pts,fill=fill);d.polygon([(31-x,y) for x,y in pts],fill=fill)
def eye(d,x,y,c='#1a0e08'):
    for X in (x,31-x-1):d.rectangle((X,y,X+1,y+1),fill=c)
def bull(d):
    mir(d,[(10,11),(4,9),(2,3),(5,4),(7,7),(12,8)],'#1a0e08');mir(d,[(10,10),(5,8),(4,4),(6,6),(11,8)],'#f4e4c0')
    mir(d,[(10,12),(4,13),(6,16),(10,15)],'#6a1c14');d.polygon([(9,9),(22,9),(24,16),(21,26),(10,26),(7,16)],fill='#1a0e08');d.polygon([(10,10),(21,10),(23,16),(20,25),(11,25),(8,16)],fill='#a83224')
    d.polygon([(13,10),(18,10),(17,17),(14,17)],fill='#d8543c');d.ellipse((10,18,21,26),fill='#e8b090',outline='#1a0e08');d.rectangle((13,21,14,22),fill='#1a0e08');d.rectangle((17,21,18,22),fill='#1a0e08');d.arc((13,21,18,28),20,160,fill='#ffd040',width=1);eye(d,11,14,'#fff4c0')
    d.line((9,12,13,14),fill='#1a0e08');d.line((22,12,18,14),fill='#1a0e08')
def skunk(d):
    mir(d,[(9,11),(7,5),(11,6),(14,10)],'#0c0810');d.polygon([(8,10),(23,10),(25,17),(19,26),(12,26),(6,17)],fill='#0c0810');d.polygon([(9,11),(22,11),(24,17),(19,25),(12,25),(7,17)],fill='#34303e')
    d.polygon([(14,5),(17,5),(18,12),(17,20),(14,20),(13,12)],fill='#f4f0e4');mir(d,[(8,15),(11,20),(13,24),(11,23),(7,18)],'#f4f0e4');d.ellipse((13,20,18,25),fill='#1a1420');d.rectangle((15,21,16,22),fill='#e08a9a');eye(d,10,15,'#b8f05a')
def goose(d):
    d.polygon([(12,29),(20,29),(20,14),(17,5),(12,5),(9,9),(9,13),(13,16)],fill='#1a0e08');d.polygon([(13,28),(19,28),(19,14),(16,6),(12,6),(10,9),(10,12),(14,15)],fill='#26242c')
    d.polygon([(12,12),(16,9),(17,13),(14,15)],fill='#f4f0e4');d.polygon([(10,9),(2,11),(2,13),(10,13)],fill='#1a0e08');d.polygon([(10,10),(3,12),(10,12)],fill='#f08a20');d.rectangle((12,8,13,9),fill='#ff6a52')
    d.polygon([(13,24),(19,24),(23,28),(9,28)],fill='#8a6a50')
def hare(d):
    mir(d,[(12,13),(8,2),(11,1),(15,11)],'#1a0e08');mir(d,[(12,12),(9,3),(11,3),(14,11)],'#c89a6a');mir(d,[(12,10),(10,4),(11,4),(13,10)],'#f0b8a0')
    d.polygon([(10,11),(21,11),(24,18),(19,26),(12,26),(7,18)],fill='#1a0e08');d.polygon([(11,12),(20,12),(23,18),(19,25),(12,25),(8,18)],fill='#c89a6a');d.ellipse((11,18,20,25),fill='#f4e0c0')
    d.polygon([(14,19),(17,19),(15.5,21)],fill='#8a2a20');d.line((15,22,15,24),fill='#1a0e08');d.rectangle((14,24,17,26),fill='#ffffff');eye(d,10,15);d.line((9,13,12,14),fill='#1a0e08');d.line((22,13,19,14),fill='#1a0e08')
C=dict(rival=crest(bull,'#4a1a14','#ffd040'),rotten=crest(skunk,'#4a5a24','#b8d05a'),oneway=crest(goose,'#5a86a8','#d8e8f0'),climb=crest(hare,'#2a5a44','#f0c050'))
crests={};bossart={}
for k,im in C.items():
    p=[];s=[]
    for q in im.getdata():
        if q[3]<128:s.append(-1);continue
        h='#%02x%02x%02x'%q[:3]
        if h not in p:p.append(h)
        s.append(p.index(h))
    crests[k]=dict(w=32,h=32,p=p,s=s);b=io.BytesIO();im.resize((64,64),0).save(b,'PNG');bossart[k]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
_f=R+'/tools/new-pins/bosses.json'   # the PixelLab bosses (tools/new-pins/bosses.py) in place of the drawn stand-ins
if os.path.exists(_f):
    for k,q in json.load(open(_f)).items():crests[k]=q['crest'];bossart[k]=q['art']
json.dump(dict(pins=pins,pal=pal,crests=crests,bossart=bossart),open(R+'/tools/new-pins/art.json','w'),separators=(',',':'))
sh=Image.new('RGB',(15*62+20,330),'#c88a48')
def put(k,z,x,y,f):
    s=pins[k][z];im=Image.new('RGBA',(s['w'],s['h']))
    im.putdata([(0,0,0,0) if c=='0' else rgb(s['p'][CH.index(c)-1])+(255,) for c in s['d']]);im=im.resize((s['w']*f,s['h']*f),0);sh.paste(im,(x,y),im)
for n,k in enumerate(pins):put(k,'shop',10+n*62,8,3);put(k,'l9',20+n*62,145,3)
for n,k in enumerate(C):b=C[k].resize((128,128),0);sh.paste(b,(10+n*140,200),b)
sh.save('/tmp/newpins-art.png')
