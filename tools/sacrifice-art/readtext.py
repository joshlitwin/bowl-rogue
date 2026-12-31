#!/usr/bin/env python3
"""Turn frames read as text in the PixelLab review window back into exact PNG files. The page gives, for each frame, [colour count:checksum:colours, runs...]; a run is a colour's
letter with |N, <NN> or (NNN) before it when it repeats. A file is written only when its checksum matches.   usage: readtext.py FRAMES.json SIZE OUTDIR   (FRAMES.json: {name: [head, runs...]})"""
import json,re,sys
from PIL import Image
CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&*+-=?@^_~'
def frame(a,N):
    n,h,pal=a[0].split(':');n=int(n);P=[pal[i:i+6] for i in range(0,len(pal),6)];assert len(P)==n
    v=[]
    for m in re.finditer(r'(?:\((\d+)\)|<(\d+)>|\|(\d)|(?<![|])(?=.))(.)',''.join(a[1:])):pass
    s=''.join(a[1:]);i=0
    while i<len(s):
        k=1
        if s[i]=='(':j=s.index(')',i);k=int(s[i+1:j]);i=j+1
        elif s[i]=='<':j=s.index('>',i);k=int(s[i+1:j]);i=j+1
        elif s[i]=='|':k=int(s[i+1]);i+=2
        v+=[CH.index(s[i])]*k;i+=1
    H=2166136261
    for x in v:H=(H^x)*16777619&0xffffffff
    assert len(v)==N*N and H==int(h),(len(v),H,h)
    im=Image.new('RGBA',(N,N))
    for i,x in enumerate(v):
        if x:im.putpixel((i%N,i//N),tuple(int(P[x-1][q:q+2],16) for q in(0,2,4))+(255,))
    return im
if __name__=='__main__':
    for k,a in json.load(open(sys.argv[1])).items():frame(a,int(sys.argv[2])).save(f'{sys.argv[3]}/{k}.png');print('exact',k)
