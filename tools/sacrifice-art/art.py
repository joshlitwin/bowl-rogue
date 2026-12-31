#!/usr/bin/env python3
"""Pictures for the sacrifice pieces (31 December): the Coach pin on the lane and in the shop (a tracksuit, a cap and a whistle), and Main event and Short-handed as gear.
--sheet FILE saves them enlarged; --install puts them in the game. usage: python3 tools/sacrifice-art/art.py --install"""
import json,os,sys
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));GP=H+'/../../labs/first-run-guide/index.html';O=(22,10,5,255)
CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';hx=lambda c:tuple(int(c[i:i+2],16) for i in(0,2,4))+(255,)
s=open(GP,encoding='utf8',newline='').read();D=json.JSONDecoder();pi=s.index('window.PINART=')+14;P,pz=D.raw_decode(s,pi)
PL=json.load(open(H+'/../../assets/pixellab/pin-facelift/ship.json'))['plain']
def dec(v):
    im=Image.new('RGBA',(v['w'],v['h']))
    for i,ch in enumerate(v['d']):
        k=CH.index(ch)
        if k:im.putpixel((i%v['w'],i//v['w']),hx(v['p'][k-1]))
    return im
def enc(im):
    pal=[];d=''
    for r,g,b,a in im.getdata():
        if a<40:d+='0';continue
        c='%02x%02x%02x'%(r,g,b)
        if c not in pal:pal.append(c)
        d+=CH[pal.index(c)+1]
    return{'w':im.width,'h':im.height,'p':pal,'d':d}
NV=['101c3c','1c2f5e','28437f','3a5ea6'];RD=['7c1014','b41c20','dc3a34','ff7a68'];WH=['b9c0cc','e6eaf0'];SK=['c79a72','e8c49c','f6dcbc']
def coach():
    im=dec(PL['shop']);p=im.load();W,Hh=im.size
    for y in range(Hh):
        xs=[x for x in range(W) if p[x,y][3] and p[x,y][:3]!=(0x2a,0x16,0x0e)]
        if not xs:continue
        a,b=xs[0],xs[-1]
        for x in xs:
            t=(x-a)/max(1,b-a);sh=0 if t>.86 else 1 if t>.62 else 3 if .14<t<.3 else 2
            if y<=5:c=RD[sh]
            elif y<=12:c=SK[2 if t<.35 else 1 if t<.75 else 0]
            elif y<=14:c=RD[max(1,sh)] if y==13 else NV[sh]
            else:
                c=NV[sh]
                if x in(a+1,b-1) and y>18:c=WH[0 if x==b-1 else 1]
                if y>16 and x==9:c=WH[0]
            p[x,y]=hx(c)
    # the cap's brim, then the whistle on its cord
    for x in range(10,16):p[x,6]=hx(RD[1] if x<14 else RD[0])
    for x in range(10,17):
        if p[x,7][3]==0 or x>12:p[x,7]=hx('2a160e')
    p[16,6]=hx('2a160e');
    for x in(13,14,15):
        if p[x,5][3]==0:p[x,5]=hx('2a160e')
    for i,(x,y) in enumerate([(6,16),(6,17),(7,18),(7,19),(8,20),(12,16),(12,17),(11,18),(11,19),(10,20)]):p[x,y]=hx(RD[3 if i%2 else 2])
    for y,row in enumerate(['.ooooo..','oyYYYyoo','oYggYyyo','oYggyydo','.odddoo.','..ooo...']):
        for x,c in enumerate(row):
            if c!='.':p[6+x,21+y]=hx({'o':'2a160e','y':'f2b830','Y':'ffe48a','g':'5a3a10','d':'b87a14'}[c])
    lane=dec(PL['l9']);q=lane.load()
    for y in range(18):
        for x in range(9):
            r=q[x,y]
            if not r[3] or r[:3]==(0x2a,0x16,0x0e):continue
            R=RD if y<=2 else SK if y<=5 else NV
            left=min(z for z in range(9) if q[z,y][3])+1;dx=x-left;n=9-2*left
            q[x,y]=hx(R[min(len(R)-1,3 if R is not SK and dx<=1 else 2)] if dx<n*.45 else R[1 if dx<n-1 else 0])
    for x in range(4,8):
        if x<7:q[x,3]=hx(RD[1] if x<6 else '2a160e')
    for y in range(9,17):
        if q[4,y][3] and q[4,y][:3]!=(0x2a,0x16,0x0e):q[4,y]=hx(WH[1])
    for x,y in((3,8),(4,9),(5,8)):q[x,y]=hx(RD[3])
    for x,y,c in((3,10,'ffe48a'),(4,10,'f2b830'),(5,10,'b87a14'),(3,11,'f2b830'),(4,11,'5a3a10'),(5,11,'b87a14')):q[x,y]=hx(c)
    return im,lane
def outline(im):
    p=im.load();o=im.copy();q=o.load()
    for y in range(32):
        for x in range(32):
            if not p[x,y][3] and any(0<=x+a<32 and 0<=y+b<32 and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=O
    return o
def new():
    im=Image.new('RGBA',(32,32));return im,ImageDraw.Draw(im)
def pinup(d,x,y,body,lo,hi,band):
    Wd=[(3,5),(2,6),(2,6),(2,6),(3,5),(3,5),(3,5),(2,6),(2,6),(1,7),(1,7),(0,8),(0,8),(0,8),(0,8),(0,8),(1,7),(1,7),(2,6)]
    for i,(a,b) in enumerate(Wd):d.line([(x+a,y+i),(x+b,y+i)],fill=body);d.line([(x+b-1,y+i),(x+b,y+i)],fill=lo);d.point((x+a+1,y+i),fill=hi)
    for r in(5,7):d.line([(x+Wd[r][0],y+r),(x+Wd[r][1],y+r)],fill=band)
def event():   # a pin in a spotlight on a small stage
    im,d=new();d.polygon([(12,3),(19,3),(27,26),(4,26)],fill='#f7e08a');d.polygon([(14,3),(17,3),(22,26),(9,26)],fill='#fff4c4')
    d.rectangle([11,1,20,4],fill='#5b6474');d.line([(12,2),(19,2)],fill='#aab4c4');d.rectangle([3,25,28,29],fill='#9a5a2a');d.line([(3,25),(28,25)],fill='#d08a48');d.line([(3,29),(28,29)],fill='#5e3316')
    pinup(d,11,7,'#fbf0dc','#d2b48e','#ffffff','#d8302a');return outline(im)
def shorthand():   # a row of three spots: two pins, and a gap where the third stood
    im,d=new();pinup(d,1,7,'#fbf0dc','#d2b48e','#ffffff','#d8302a');pinup(d,22,7,'#fbf0dc','#d2b48e','#ffffff','#d8302a')
    d.ellipse([11,24,20,28],fill='#3a2010');im=outline(im);d=ImageDraw.Draw(im)
    W=[(14,16),(13,17),(13,17),(13,17),(14,16),(14,16),(14,16),(13,17),(13,17),(12,18),(12,18),(11,19),(11,19),(11,19),(11,19),(11,19),(12,18),(12,18)]
    for i,(a,b) in enumerate(W):
        if i%3<2:
            for x in(a,b):d.point((x,8+i),fill='#f2c14e')
    d.line([(14,7),(16,7)],fill='#f2c14e');return im
def gear(im):
    p=[];q=[]
    for r,g,b,a in im.getdata():
        if a<128:q.append(-1);continue
        h='#%02x%02x%02x'%(r,g,b)
        if h not in p:p.append(h)
        q.append(p.index(h))
    return{'w':32,'h':32,'p':p,'s':q}
a,b=coach();G={'event':event(),'shorthand':shorthand()}
if '--sheet' in sys.argv:
    S=Image.new('RGB',(900,440),'#6b4a30');x=10
    for im,z in((dec(PL['shop']),9),(a,9),(dec(PL['l9']),9),(b,9),(G['event'],6),(G['shorthand'],6)):
        t=im.resize((im.width*z,im.height*z),0);S.paste(t,(x,10),t);S.paste(im,(x,400 if im.height<20 else 395),im);x+=t.width+8
    S.save(sys.argv[sys.argv.index('--sheet')+1])
if '--install' in sys.argv:
    P['coach']={'shop':enc(a),'l9':enc(b),'bhw':PL['bhw']};s=s[:pi]+json.dumps(P,separators=(',',':'),ensure_ascii=False)+s[pz:]
    A,Z='/*GEAR-31DEC*/','/*GEAR-31DEC-END*/';t=A+'Object.assign(PLG,'+json.dumps({k:gear(v) for k,v in G.items()},separators=(',',':'))+');'+Z
    if A in s:i,j=s.index(A),s.index(Z)+len(Z)
    else:i=j=s.index('Object.assign(PLG,{"trade"');t+='\n'
    open(GP,'w',encoding='utf8',newline='').write(s[:i]+t+s[j:]);print('coach, event and shorthand in')
