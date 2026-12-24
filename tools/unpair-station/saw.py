#!/usr/bin/env python3
# Round 2 for the Unpair station (24 December): PixelLab's saw through the neck, redrawn by hand on the shop's 26x26 grid with a proper pin.
#   python3 tools/unpair-station/saw.py OUT_DIR     writes sketches.json and a x10 sheet, for shop-shots.js and build.py
import base64,io,json,os,sys
from PIL import Image
import sketch as K
HEADW=[1,2,2,2,2,1,1];BODYW=[1,1,2,2,3,4,4,4,4,4,4,3,3,2]   # half widths; the narrow rows are the neck, above and below the blade
STEEL=K.ramp('56626e 7c8a96 a4b2bc cad6dc f2f8fa');RED=K.ramp('6e1218 a81c22 d83a2a f0604a ffa088');WOOD=K.ramp('5a3018 8a5228 b8783c dca060')
def part(q,cx,top,W,r):
    c={}
    for y,w in enumerate(W):
        for x in range(-w,w+1):
            u=(x+w)/(2*w);hi=u<.42 and .15<u and (y in(2,3) if W is HEADW else 6<=y<=8)
            band=W is BODYW and y==1 or W is HEADW and y==5
            c[cx+x,top+y]=RED[3 if u<.5 else 2] if band else r[4 if hi else 3 if u<.3 else 2 if u<.7 else 1 if u<.9 else 0]
    outline(q,c)
def outline(q,c):
    for x,y in c:
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+a,y+b) not in c:q.p(x+a,y+b,K.OUT)
    for (x,y),v in c.items():q.p(x,y,v)
def handsaw(q,y0,x0=2):   # the blade tapers to the tip on the left, teeth below, a red grip on the right
    c={}
    for x in range(x0,20):
        h=2+(x-x0)//11
        for j in range(h):c[x,y0-j]=STEEL[4 if j==h-1 else 3 if j else 2]
        if x%2==0:c[x,y0+1]=STEEL[1]
    outline(q,c);g={}
    for x in range(20,25):
        for y in range(y0-4,y0+3):
            if (x in(20,24) and y in(y0-4,y0+2)) or (x==22 and y0-2<=y<=y0):continue
            g[x,y]=RED[3 if y<y0-2 else 2 if y<y0+1 else 1]
    outline(q,g);q.p(22,y0-2,K.OUT);q.p(22,y0-1,K.OUT);q.p(22,y0,K.OUT)
def straight():
    q=K.Pic();part(q,9,11,BODYW,K.VIOLET);part(q,9,1,HEADW,K.GREEN);handsaw(q,9);return q
IDEAS=[('Saw in the neck',straight)]
if __name__=='__main__':
    D=sys.argv[1];os.makedirs(D,exist_ok=True);J={};S=Image.new('RGB',(len(IDEAS)*540,540),K.hx('6b3d1e'))
    for i,(n,f) in enumerate(IDEAS):
        im=f().im;b=io.BytesIO();im.save(b,'PNG');J[n]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode();z=im.resize((520,520),0);S.paste(z,(i*540+10,10),z)
    S.save(D+'/sheet.png');json.dump(J,open(D+'/sketches.json','w'))
