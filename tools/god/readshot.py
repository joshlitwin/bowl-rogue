#!/usr/bin/env python3
"""Reads a PixelLab picture back from an enlarged screenshot of it (whole picture, square pixels): the middle of each art pixel, then at most N colours.
usage: readshot.py SHOT.png W H NAME [colours=32] [clear]   (clear: near-white joined to the edge becomes see-through)"""
import sys,os
from PIL import Image
from collections import deque
f,W,H,name=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];N=int(sys.argv[5]) if len(sys.argv)>5 else 32
s=Image.open(f).convert('RGB');k=(s.width/W,s.height/H);im=Image.new('RGB',(W,H))
for y in range(H):
    for x in range(W):im.putpixel((x,y),s.getpixel((int((x+.5)*k[0]),int((y+.5)*k[1]))))
D=os.path.dirname(os.path.abspath(__file__))+'/../../assets/pixellab/god-fight/';im.save(D+'raw/'+name+'.png')
q=im.quantize(N,method=Image.Quantize.MEDIANCUT,dither=0).convert('RGBA')
if 'clear' in sys.argv:
    seen=set();Q=deque([(x,y) for x in range(W) for y in(0,H-1)]+[(x,y) for y in range(H) for x in(0,W-1)])
    while Q:
        p=Q.popleft()
        if p in seen or not(0<=p[0]<W and 0<=p[1]<H) or min(im.getpixel(p))<215:continue
        seen.add(p);q.putpixel(p,(0,0,0,0));Q.extend([(p[0]+1,p[1]),(p[0]-1,p[1]),(p[0],p[1]+1),(p[0],p[1]-1)])
q=q.quantize(N+1) if 'clear' not in sys.argv else q
q.save(D+'reduced/'+name+'.png',optimize=True);print(name,im.size,os.path.getsize(D+'reduced/'+name+'.png'),'bytes')
