#!/usr/bin/env python3
# The nesting pin for the Unpair station (24 December): PixelLab's take that Josh picked, trimmed to the case's 26x26 and painted six ways.
#   python3 tools/unpair-station/nesting.py OUT_DIR     writes sketches.json and a sheet, for shop-shots.js and build.py
import base64,io,json,os,sys
from PIL import Image
import sketch as K
R=K.ramp;H=K.hx;SRC=Image.open(os.path.dirname(os.path.abspath(__file__))+'/../../assets/pixellab/unpair-station/raw/round3-nesting-pin.png').convert('RGBA')
ROWS=[y for y in range(1,31) if y not in(5,7,13,21,28)];COLS=[x for x in range(4,31) if x!=12]   # 25 rows, 26 columns
RED=R('7c141b 9a1c22 c8262a e8483e ff8c74');CREAM=R('a8846c ccaa8c e4c8a8 f6e2c4 fff8e4');GREEN=R('17501e 23803c 3cb45a 6ee08a c4f8cc');VIOLET=R('3c2470 5a3a9c 8460d0 a884f4 e2d2ff')
GOLD=R('7a4a0c b0741a e0a42a f8cc4c fff0a8');YELLOW=R('9a6210 cc8c1c f2b830 ffd860 fff4b8');CORAL=R('9a3018 cc4c28 f07040 ff9c6c ffd8c0');BLUE=R('1c3c7c 2c5cac 4488dc 78b4f8 d0e8ff');TEAL=R('0c4444 126464 1c8c88 44bcb0 a8f0e4')   # the pin inside is never green: that read as a bottle
PINK=R('8a1450 b81e6c e8488e ff86b8 ffd0e4')
def region(x,y):
    p=SRC.getpixel((x,y))
    if not p[3]:return None
    if sum(p[:3])<110:return 'out'
    if y>=24 and x>=(19,19,18,18,17,17)[min(y-24,5)]:return 'lid'
    if y<=13 or y<=16 and 8<=x<=15:return 'pin'
    if y<=17 or y==18 and 7<=x<=16:return 'rim'
    return 'shell' if y<=24 or y==25 and 10<=x<=14 else 'base'
G={(i,j+1):region(x,y) for j,y in enumerate(ROWS) for i,x in enumerate(COLS)}
BAND={(i,j+1) for j,y in enumerate(ROWS) for i,x in enumerate(COLS) if G[i,j+1] in('pin','lid') and (y in(9,11) if G[i,j+1]=='pin' else x in(21,23))}
def paint(f):   # f(part,x,y,shade,u) gives a colour, or None for the part's own; shade 0 dark to 4 light, by where the pixel sits across its part
    im=Image.new('RGBA',(26,26))
    for (x,y),k in G.items():
        if not k:continue
        if k=='out':im.putpixel((x,y),(*K.OUT,255));continue
        if k=='lid':ys=[b for a,b in G if a==x and G[a,b]=='lid'];u=(y-min(ys))/max(1,max(ys)-min(ys));s=4 if u<.3 and x==22 else 3 if u<.3 else 2 if u<.75 else 1
        else:
            xs=[a for a in range(26) if G.get((a,y)) in((k,) if k in('pin','rim') else('shell','base'))];u=(x-min(xs))/max(1,max(xs)-min(xs))
            s=(4 if .14<u<.3 and k!='rim' else 3 if u<.4 else 2 if u<.72 else 1 if u<.92 else 0)
        im.putpixel((x,y),(*f(k,x,y,s,u),255))
    return im
def two(shell,pin,rim=CREAM,band=RED,over=None):
    def f(k,x,y,s,u):
        c=over(k,x,y,s,u) if over else None
        if c:return c
        if (x,y) in BAND:return band[s]
        if k=='lid' and x<=14:return rim[max(1,s)]   # the lid's open edge
        return {'pin':pin,'rim':rim}.get(k,shell)[s]
    return f
def dot(im,q):
    for x,y,c in q:im.putpixel((x,y),(*c,255))
    return im
def plain():return paint(two(VIOLET,YELLOW))
def flowers():
    im=paint(two(VIOLET,CREAM,rim=GOLD));P=PINK
    q=[(7,17,P[3]),(6,18,P[3]),(8,18,P[2]),(7,19,P[2]),(6,17,P[2]),(8,17,P[2]),(6,19,P[2]),(8,19,P[1]),(7,18,GOLD[3])]
    q+=[(4,18,GREEN[3]),(4,19,GREEN[2]),(3,17,GREEN[3]),(10,18,GREEN[3]),(10,19,GREEN[2]),(11,17,GREEN[2]),(2,18,GOLD[3]),(12,18,GOLD[2]),(20,23,P[3]),(21,22,P[3]),(22,23,P[3]),(21,24,P[2]),(21,23,GOLD[3])]
    return dot(im,q)
def brass():
    def o(k,x,y,s,u):
        if k=='base' and y>=23:return GOLD[s]
        if k=='shell' and y==19 or k=='shell' and y==17 and x%2:return GOLD[max(1,s)]
    return paint(two(TEAL,CREAM,rim=GOLD,over=o))
def stripes():
    def o(k,x,y,s,u):
        if k in('shell','base'):return (RED if x in(2,3,6,7,8,11,12) else CREAM)[max(1,s) if s<4 else 3]
        if k=='lid' and x>=20:return (RED if x in(20,21,24) else CREAM)[s]
    return paint(two(CREAM,BLUE,rim=CREAM,over=o))
def glowing():
    def o(k,x,y,s,u):
        if k=='rim':return GOLD[4 if u<.7 else 3]
        if k=='pin' and y>=13:return R('e08030 ffb048 ffd468 fff0a0 ffffe8')[s]
        if k=='lid' and x<=14:return GOLD[4]
    im=paint(two(VIOLET,CORAL,band=CREAM,over=o))
    return dot(im,[(x,y,GOLD[c]) for x,y,c in((1,11,3),(0,10,2),(2,8,3),(1,7,2),(13,11,3),(14,10,2),(12,8,3),(13,7,2)) if not G.get((x,y))])
def cream():   # closest to PixelLab's own: cream with a green belt, the pin inside a second colour
    def o(k,x,y,s,u):
        if k=='shell' or k=='lid' and x>=20:return GREEN[s]
    return paint(two(CREAM,VIOLET,over=o))
IDEAS=[('Two colours',plain),('Painted flowers',flowers),('Brass bands',brass),('Red stripes',stripes),('Lit from inside',glowing),('Cream and belt',cream)]
if __name__=='__main__':
    D=sys.argv[1];os.makedirs(D,exist_ok=True);J={};S=Image.new('RGB',(3*430,2*430),H('6b3d1e'))
    for i,(n,f) in enumerate(IDEAS):
        im=f();b=io.BytesIO();im.save(b,'PNG');J[n]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode();z=im.resize((416,416),0);S.paste(z,(i%3*430+7,i//3*430+7),z)
    S.save(D+'/sheet.png');json.dump(J,open(D+'/sketches.json','w'))
