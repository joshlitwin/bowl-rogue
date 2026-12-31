#!/usr/bin/env python3
"""The small icons for the 22 pins the PixelLab set never covered (28 December, Josh: "not all pins have a little icon"). 32x32, dark outline, like the set. --sheet FILE saves them enlarged;
--install puts them in the game's ICONS between markers. usage: python3 tools/pin-icons/icons.py --install"""
import base64,io,json,math,os,sys
from PIL import Image,ImageDraw
O=(18,9,6,255)
def new():
    im=Image.new('RGBA',(32,32));return im,ImageDraw.Draw(im)
def outline(im):
    p=im.load();o=im.copy();q=o.load()
    for y in range(32):
        for x in range(32):
            if not p[x,y][3] and any(0<=x+a<32 and 0<=y+b<32 and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=O
    return o
def ball(d,x,y,r,c,hi,lo):
    d.ellipse([x-r,y-r,x+r,y+r],fill=lo);d.ellipse([x-r,y-r,x+r-2,y+r-2],fill=c);d.ellipse([x-r+2,y-r+1,x-r+2+max(1,r//2),y-r+1+max(1,r//2)],fill=hi)
A={}
def icon(f):A[f.__name__[1:]]=f;return f
@icon
def _holdover():
    im,d=new();d.rectangle([7,3,24,6],fill='#b9713a');d.line([(7,3),(24,3)],fill='#e39a55');d.rectangle([7,26,24,29],fill='#b9713a');d.line([(7,26),(24,26)],fill='#e39a55')
    d.polygon([(9,7),(22,7),(22,10),(17,16),(22,22),(22,25),(9,25),(9,22),(14,16),(9,10)],fill='#bfe4ee');d.polygon([(11,10),(20,10),(16,15),(15,15)],fill='#f0c050');d.polygon([(10,25),(21,25),(21,23),(16,20),(15,20),(10,23)],fill='#f0c050');d.line([(15,15),(15,20)],fill='#f0c050');d.line([(11,8),(11,10)],fill='#ffffff');d.line([(11,22),(11,23)],fill='#ffffff');return im
@icon
def _spare():
    im,d=new()
    def coin(x,y,c,hi,lo):
        d.ellipse([x,y+2,x+13,y+8],fill=lo);d.rectangle([x,y+3,x+13,y+5],fill=lo);d.ellipse([x,y,x+13,y+6],fill=c);d.arc([x+2,y+1,x+11,y+5],160,340,fill=hi)
    for i in range(4):coin(3,22-i*4,'#c77b3c','#f0b078','#7e4419')
    for i in range(3):coin(16,22-i*4,'#c9d0da','#ffffff','#7c8594')
    ball(d,22,8,5,'#c9d0da','#ffffff','#7c8594');d.line([(22,6),(22,10)],fill='#7c8594');return im
@icon
def _wreath():
    im,d=new()
    for i in range(16):
        a=i/16*math.tau;x=15.5+math.cos(a)*10;y=15+math.sin(a)*10;c=['#2f7a38','#4aa04c','#1f5a2a'][i%3];d.ellipse([x-3.4,y-3.4,x+3.4,y+3.4],fill=c);d.point((int(x-1),int(y-1)),fill='#8ad07a')
    for a in(20,95,160,215,300,340):x=15.5+math.cos(math.radians(a))*10;y=15+math.sin(math.radians(a))*10;d.rectangle([x-1,y-1,x,y],fill='#e03a2c')
    d.polygon([(15,25),(8,21),(8,29)],fill='#d8302a');d.polygon([(16,25),(23,21),(23,29)],fill='#d8302a');d.rectangle([14,23,17,27],fill='#ff6a52');return im
@icon
def _arrow():
    im,d=new()
    for w,c in((0,'#c98a4a'),(1,'#8a5526')):d.line([(8+w,24+w),(24,8+w)],fill=c,width=1)
    d.line([(8,25),(24,9)],fill='#c98a4a',width=2);d.polygon([(29,3),(27,13),(19,5)],fill='#c9d0da');d.polygon([(29,3),(27,13),(23,9)],fill='#8a93a2')
    for i in range(3):d.polygon([(4+i*3,22-i*3),(8+i*3,22-i*3),(8+i*3,19-i*3)],fill='#e03a2c');d.polygon([(10+i*3,28-i*3),(10+i*3,24-i*3),(13+i*3,24-i*3)],fill='#a8241a')
    return im
@icon
def _split():
    im,d=new();d.line([(9,29),(20,7)],fill='#b9713a',width=3);d.line([(8,28),(19,7)],fill='#e39a55')
    d.polygon([(17,3),(23,5),(29,4),(30,12),(26,17),(20,13),(14,11)],fill='#aeb7c4');d.polygon([(29,4),(30,12),(26,17),(26,10)],fill='#eef2f7');d.polygon([(17,3),(23,5),(21,10),(14,11)],fill='#c23a2c');return im
@icon
def _plate():
    im,d=new();d.ellipse([2,14,29,28],fill='#a8741c');d.ellipse([2,12,29,25],fill='#e8b23c');d.ellipse([6,14,25,23],fill='#8a5a14')
    for x,y in((10,14),(16,12),(20,15),(14,17)):d.ellipse([x-4,y-3,x+4,y+3],fill='#c98a1c');d.ellipse([x-4,y-4,x+4,y+2],fill='#ffd866');d.line([(x-2,y-2),(x,y-3)],fill='#fff6c8')
    d.arc([2,12,29,25],20,160,fill='#ffe08a');return im
@icon
def _duckpin():
    im,d=new();d.ellipse([4,14,27,28],fill='#e8a81c');d.ellipse([4,13,26,26],fill='#ffd83c');d.ellipse([13,3,26,16],fill='#ffd83c');d.polygon([(4,18),(2,11),(10,15)],fill='#ffd83c');d.polygon([(25,8),(31,10),(25,13)],fill='#f07a1c');d.rectangle([20,7,21,9],fill='#1b0f0a');d.point((20,7),fill='#ffffff');d.arc([8,15,19,24],30,170,fill='#c98a1c');d.line([(15,5),(17,4)],fill='#fff6c8');return im
@icon
def _turkey():
    im,d=new();d.line([(20,20),(27,27)],fill='#f3e6cc',width=3);d.ellipse([25,23,30,28],fill='#f3e6cc');d.ellipse([22,26,27,31],fill='#f3e6cc');d.ellipse([3,3,23,22],fill='#8a4a1c');d.ellipse([3,3,21,20],fill='#c0702c');d.polygon([(15,20),(21,14),(23,21)],fill='#8a4a1c');d.arc([6,5,17,16],180,270,fill='#f0b070',width=2);d.point((9,14),fill='#8a4a1c');d.point((13,11),fill='#8a4a1c');return im
@icon
def _red():
    im,d=new();d.rectangle([5,24,26,29],fill='#4a5260');d.line([(5,24),(26,24)],fill='#8a93a2');d.pieslice([8,8,23,36],180,360,fill='#d8241c');d.rectangle([8,20,23,23],fill='#d8241c');d.rectangle([14,13,17,21],fill='#ffd866');d.line([(10,14),(10,20)],fill='#ff8a7a')
    for a in(200,235,270,305,340):x=math.cos(math.radians(a));y=math.sin(math.radians(a));d.line([(15.5+x*11,17+y*11),(15.5+x*14.5,17+y*14.5)],fill='#ffb040',width=1)
    return im
@icon
def _prospect():
    im,d=new();d.line([(7,28),(22,9)],fill='#8a5526',width=3);d.line([(6,28),(21,9)],fill='#c98a4a');d.arc([4,2,40,38],200,275,fill='#9aa4b4',width=4);d.arc([4,2,40,38],202,272,fill='#dfe5ee',width=1)
    d.polygon([(17,28),(19,23),(24,21),(29,24),(30,29)],fill='#e8a81c');d.polygon([(19,23),(24,21),(25,25),(20,27)],fill='#ffe07a');return im
@icon
def _lockin():
    im,d=new();d.arc([9,2,22,20],180,360,fill='#c9d0da',width=3);d.rectangle([9,11,11,15],fill='#c9d0da');d.rectangle([20,11,22,15],fill='#8a93a2');d.rounded_rectangle([5,14,26,29],2,fill='#e8a81c');d.rectangle([6,15,25,16],fill='#ffe07a');d.rectangle([24,17,26,28],fill='#b87a10');d.ellipse([13,18,18,23],fill='#3a2008');d.rectangle([15,22,16,26],fill='#3a2008');return im
@icon
def _regular():
    im,d=new();c='#d8f0ff';m='#7ec4ee'
    for a in(90,30,150):
        x=math.cos(math.radians(a))*13;y=math.sin(math.radians(a))*13;d.line([(15.5-x,15.5-y),(15.5+x,15.5+y)],fill=c,width=2)
        for s in(1,-1):
            for t in(.55,.8):
                bx,by=15.5+s*x*t,15.5+s*y*t
                for e in(50,-50):b=math.radians(a+(0 if s>0 else 180)+e);d.line([(bx,by),(bx+math.cos(b)*4,by+math.sin(b)*4)],fill=m)
    d.rectangle([14,14,17,17],fill='#ffffff');return im
@icon
def _string():
    im,d=new();d.rectangle([7,3,24,7],fill='#c98a4a');d.line([(7,3),(24,3)],fill='#eab880');d.rectangle([7,25,24,29],fill='#c98a4a');d.line([(7,25),(24,25)],fill='#eab880');d.rectangle([9,8,22,24],fill='#8a34dc')
    for y in range(9,25,3):d.line([(9,y+1),(22,y-1)],fill='#c78af8')
    d.line([(22,22),(26,24),(28,21),(29,26)],fill='#b05cf8',width=1);return im
@icon
def _house():
    im,d=new();d.rectangle([22,5,25,12],fill='#8a3a2c');d.rectangle([6,15,25,28],fill='#e8d2a8');d.rectangle([22,15,25,28],fill='#c2a678');d.polygon([(15,3),(16,3),(30,16),(1,16)],fill='#b8342a');d.line([(15,3),(2,15)],fill='#f0705c',width=1);d.rectangle([13,20,18,28],fill='#6a3a1c');d.point((17,24),fill='#ffd866');d.rectangle([8,18,11,22],fill='#ffd866');d.rectangle([20,18,22,22],fill='#ffd866');return im
@icon
def _caddie():
    im,d=new();d.line([(11,3),(13,14)],fill='#c9d0da');d.line([(17,2),(16,14)],fill='#c9d0da');d.line([(23,4),(19,14)],fill='#c9d0da');d.rectangle([8,2,12,5],fill='#aeb7c4');d.rectangle([15,1,19,4],fill='#7a4a24');d.rectangle([22,3,26,6],fill='#aeb7c4')
    d.rounded_rectangle([9,12,22,30],2,fill='#2f8a4c');d.rectangle([19,14,22,29],fill='#1c5e32');d.rectangle([9,12,22,14],fill='#f3e6cc');d.rectangle([11,19,17,25],fill='#3cae66');d.line([(11,21),(17,21)],fill='#1c5e32');d.arc([19,13,28,28],270,90,fill='#7a4a24',width=2);return im
@icon
def _push():
    im,d=new();d.rectangle([10,5,19,14],fill='#f0a01c');d.rectangle([12,7,17,12],fill='#bfe4ee');d.rectangle([6,13,24,20],fill='#f0a01c');d.line([(6,13),(24,13)],fill='#ffd060');d.rectangle([21,6,22,12],fill='#6a7280');d.rounded_rectangle([4,20,22,28],4,fill='#3a3f4a')
    for x in(8,13,18):d.ellipse([x-2,22,x+2,26],fill='#9aa4b4')
    d.polygon([(26,11),(30,11),(29,20),(31,28),(26,28)],fill='#c9d0da');d.line([(26,11),(26,28)],fill='#eef2f7');d.line([(23,18),(26,18)],fill='#6a7280',width=2);return im
@icon
def _picket():
    im,d=new();d.rectangle([1,13,30,15],fill='#cfd6de');d.rectangle([1,22,30,24],fill='#cfd6de')
    for x in(2,10,18,26):d.polygon([(x,8),(x+2,4),(x+4,8),(x+4,29),(x,29)],fill='#ffffff');d.line([(x+4,8),(x+4,29)],fill='#aab4c0')
    return im
@icon
def _captain():
    im,d=new()
    for i in range(8):a=i*math.pi/4;d.line([(15.5,15.5),(15.5+math.cos(a)*14,15.5+math.sin(a)*14)],fill='#c98a4a',width=2)
    d.ellipse([5,5,26,26],fill='#8a5526');d.ellipse([5,5,25,25],fill='#c98a4a');d.ellipse([9,9,22,22],fill=(0,0,0,0))
    for i in range(8):a=i*math.pi/4;d.line([(15.5,15.5),(15.5+math.cos(a)*8,15.5+math.sin(a)*8)],fill='#e0a868',width=1)
    d.ellipse([12,12,19,19],fill='#ffd866');d.ellipse([14,14,17,17],fill='#a86a10');return im
@icon
def _leadoff():
    im,d=new();d.line([(6,27),(22,8)],fill='#c98a4a',width=3);d.line([(17,14),(26,4)],fill='#c98a4a',width=6);d.line([(16,13),(25,4)],fill='#eab880',width=1);d.ellipse([3,25,8,30],fill='#8a5526');d.ellipse([18,18,29,29],fill='#cfd6de');d.ellipse([18,18,28,28],fill='#ffffff');d.arc([14,17,22,30],300,60,fill='#d8302a');d.arc([25,17,33,30],120,240,fill='#d8302a');return im
@icon
def _early():
    im,d=new();d.polygon([(3,19),(9,14),(11,20)],fill='#6a4a34');d.ellipse([6,9,24,26],fill='#7a5a40');d.ellipse([13,4,26,17],fill='#7a5a40');d.ellipse([13,11,25,26],fill='#f0701c');d.ellipse([14,20,21,27],fill='#fff3e0');d.polygon([(25,9),(30,11),(25,12)],fill='#ffc23c');d.rectangle([20,8,21,9],fill='#120906');d.point((20,8),fill='#ffffff');d.polygon([(7,14),(15,15),(10,22)],fill='#543a28');d.line([(14,27),(14,29)],fill='#c98a1c');d.line([(18,27),(18,29)],fill='#c98a1c');return im
@icon
def _banner():
    im,d=new();d.rectangle([3,3,28,5],fill='#c98a4a');d.ellipse([1,2,5,6],fill='#ffd866');d.ellipse([26,2,30,6],fill='#ffd866');d.polygon([(6,6),(25,6),(25,29),(15.5,23),(6,29)],fill='#b8242c');d.polygon([(22,6),(25,6),(25,29),(22,27)],fill='#86161e');d.line([(7,7),(7,26)],fill='#e8545a')
    P=[]
    for i in range(10):a=-math.pi/2+i*math.pi/5;r=6 if i%2==0 else 2.6;P.append((14.5+math.cos(a)*r,14+math.sin(a)*r))
    d.polygon(P,fill='#ffd866');return im
@icon
def _lastcall():
    im,d=new();d.rectangle([14,2,17,5],fill='#c98a1c');d.pieslice([7,4,24,30],180,360,fill='#e8a81c');d.polygon([(7,16),(24,16),(28,24),(3,24)],fill='#e8a81c');d.polygon([(21,10),(24,16),(28,24),(23,24)],fill='#b87a10');d.line([(10,11),(8,20)],fill='#ffe894',width=2);d.rectangle([3,24,28,25],fill='#b87a10');d.ellipse([13,25,18,30],fill='#8a5526');return im
@icon
def _coach():   # a whistle on a red cord (31 December)
    im,d=new();d.line([(4,3),(9,9),(13,12)],fill='#dc3a34',width=2);d.line([(27,3),(21,8),(15,12)],fill='#b41c20',width=2)
    d.ellipse([4,13,20,29],fill='#b87a14');d.ellipse([4,13,18,27],fill='#f2b830');d.rectangle([12,13,29,19],fill='#f2b830');d.line([(12,13),(29,13)],fill='#ffe48a');d.line([(14,19),(29,19)],fill='#b87a14');d.rectangle([17,13,20,16],fill='#4a2c0c')
    d.ellipse([8,17,15,24],fill='#6a4410');d.ellipse([9,18,13,22],fill='#c98a1c');d.arc([5,14,17,26],150,260,fill='#fff0b0');return im
def url(im):
    b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
P={k:outline(f()) for k,f in A.items()}
if '--sheet' in sys.argv:
    S=Image.new('RGB',(11*108,2*150),'#241510')
    for i,k in enumerate(P):
        x,y=i%11*108,i//11*150;b=P[k].resize((96,96),0);S.paste(b,(x+6,y+4),b);S.paste(P[k],(x+36,y+106),P[k])
    S.save(sys.argv[sys.argv.index('--sheet')+1])
if '--install' in sys.argv:
    f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../labs/first-run-guide/index.html');s=open(f,newline='').read();a,z='/*ICONS-28DEC*/','/*ICONS-28DEC-END*/';new_=a+'Object.assign(ICONS,'+json.dumps({k:url(v) for k,v in P.items()},separators=(',',':'))+');'+z
    if a in s:i,j=s.index(a),s.index(z)+len(z)
    else:i=j=s.index('function iconPic(it){');new_+='\n'
    open(f,'w',newline='').write(s[:i]+new_+s[j:]);print(len(P),'icons in')
