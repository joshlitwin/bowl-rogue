#!/usr/bin/env python3
"""Turn one screenshot of the PixelLab review window's frames, coded as greys, back into exact PNG files.

The page draws each frame enlarged with a grey per colour number, then every frame's checksum and palette as grey hex digits
(the page script is in assets/pixellab/backlog-pins/README.md). Each file is written only if its checksum matches.
A page may use another grey step a colour (STEP=7 for up to 36 colours) and another screenshot size.
usage: [STEP=8] readshot.py SHOT CANVAS x0,y0,x1,y1 SCALE PER_ROW OUTDIR name name ...
"""
import sys,os
from PIL import Image
shot,N,B,S,per,out,*names=sys.argv[1:];N,S,per=int(N),int(S),int(per);x0,y0,x1,y1=map(int,B.split(','));w,h=x1-x0+1,y1-y0+1
im=Image.open(shot).convert('L');Z=im.size[0]/1470;  # the zoom tool's PNG is a little larger than the window, and has no JPEG noise
ST=int(os.environ.get('STEP',8));px=im.load()
def mean(x,y,s):
    q=[px[a,b] for a in range(round((x+s*.3)*Z),round((x+s*.7)*Z)+1) for b in range(round((y+s*.3)*Z),round((y+s*.7)*Z)+1)];return sum(q)/len(q)
Y=-(-len(names)//per)*h*S;pos=0
def nib(k):
    global pos;v=0
    for _ in range(k):v=v<<4|round(mean(pos%147*10,Y+pos//147*10,10)/17);pos+=1
    return v
os.makedirs(out,exist_ok=True);bad=0
for k,n in enumerate(names):
    want=nib(8);pal=[nib(6) for _ in range(nib(2))];f=Image.new('RGBA',(N,N),(0,0,0,0));H=2166136261
    for j in range(h):
        for i in range(w):
            v=round(mean(k%per*w*S+i*S,k//per*h*S+j*S,S)/ST)
            if v and v<=len(pal):c=pal[v-1];f.putpixel((x0+i,y0+j),(c>>16,c>>8&255,c&255,255))
    for r,g,b,a in list(f.getdata()):
        v=(r<<16|g<<8|b)+1 if a else 0
        for z in(0,8,16,24):H=(H^(v>>z&255))*16777619&0xffffffff
    ok=H==want;bad+=not ok;print('exact' if ok else 'MISMATCH',n,len(pal))
    if ok:f.save(f'{out}/{n}.png')
sys.exit(bad>0)
