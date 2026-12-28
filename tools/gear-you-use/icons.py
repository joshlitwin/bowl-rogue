#!/usr/bin/env python3
"""Draws the four pieces of gear you use (28 December): trade, rerack, rain, heater, 32x32 each in the shape PLG wants. Prints the JSON; --sheet FILE saves them enlarged. usage: python3 tools/gear-you-use/icons.py"""
import json,sys
from PIL import Image,ImageDraw
O='#160a05'
def new():
    im=Image.new('RGBA',(32,32));return im,ImageDraw.Draw(im)
def outline(im,c=O):
    px=im.load();o=im.copy();q=o.load()
    for y in range(32):
        for x in range(32):
            if px[x,y][3]:continue
            if any(0<=x+a<32 and 0<=y+b<32 and px[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=tuple(int(c[i:i+2],16)for i in(1,3,5))+(255,)
    return o
def pin(d,x,y,body,lo,hi,band):   # a 9 wide, 19 high pin, its left top at x,y
    W=[(3,5),(2,6),(2,6),(2,6),(3,5),(3,5),(3,5),(2,6),(2,6),(1,7),(1,7),(0,8),(0,8),(0,8),(0,8),(0,8),(1,7),(1,7),(2,6)]
    for i,(a,b) in enumerate(W):
        d.line([(x+a,y+i),(x+b,y+i)],fill=body);d.line([(x+b-(1 if b-a>4 else 0),y+i),(x+b,y+i)],fill=lo);d.point((x+a+1,y+i),fill=hi)
    for r in(5,7):d.line([(x+W[r][0],y+r),(x+W[r][1],y+r)],fill=band)
def trade():
    im,d=new();pin(d,4,11,'#efe0c4','#c2a37c','#ffffff','#c8281e');pin(d,19,11,'#3f8fd0','#275f96','#8ccaf4','#ffd866');im=outline(im);d=ImageDraw.Draw(im)
    G='#ffd866';g='#c98a1c'
    a,q=new()
    q.line([(8,3),(20,3)],fill=G);q.line([(8,4),(20,4)],fill=g);q.polygon([(19,0),(23,3),(23,4),(19,7)],fill=G);q.polygon([(12,0),(8,3),(8,4),(12,7)],fill=G)
    im2=outline(a);im.alpha_composite(im2)
    return im
def rerack():
    im,d=new();w='#b9713a';l='#e39a55';k='#7c4320'
    for i in range(3):d.polygon([(3+i,4+i),(28-i,4+i),(16,30-i*2),(15,30-i*2)],outline=[l,w,k][i])
    d.line([(3,4),(28,4)],fill=l);d.line([(3,5),(28,5)],fill=w);d.line([(5,6),(26,6)],fill=k)
    a,q=new()
    for r,(y,n) in enumerate([(9,4),(14,3),(19,2),(24,1)]):
        for i in range(n):
            x=16-(n-1)*2+i*4;x=int(x);q.rectangle([x-1,y-1,x+1,y+2],fill='#efe0c4');q.point((x+1,y+2),fill='#c2a37c');q.point((x-1,y-1),fill='#ffffff');q.line([(x-1,y),(x+1,y)],fill='#c8281e')
    im=outline(im);im.alpha_composite(a);return im
def rain():
    im,d=new()
    d.pieslice([2,3,29,30],180,360,fill='#d8382a')
    for x0,x1,c in((2,8,'#b0261c'),(9,15,'#ef5a42'),(16,22,'#d8382a'),(23,29,'#9a1f17')):
        for x in range(x0,x1+1):
            for y in range(3,17):
                if im.getpixel((x,y))[3]:im.putpixel((x,y),tuple(int(c[i:i+2],16)for i in(1,3,5))+(255,))
    for x0 in(2,9,16,23):d.polygon([(x0+1,17),(x0+5,17),(x0+3,14)],fill=(0,0,0,0))
    d.rectangle([15,0,16,2],fill='#e8c070');d.rectangle([15,16,16,26],fill='#e8c070');d.line([(16,16),(16,26)],fill='#a87430')
    d.line([(16,27),(16,28)],fill='#a87430');d.line([(17,29),(20,29)],fill='#e8c070');d.line([(21,27),(21,28)],fill='#e8c070')
    im=outline(im);d=ImageDraw.Draw(im)
    for x,y in((4,21),(9,25),(26,22),(25,28),(5,28)):d.line([(x,y),(x,y+2)],fill='#7fd0f0')
    return im
def heater():
    im,d=new()
    d.rounded_rectangle([5,8,27,27],3,fill='#8b929e');d.rectangle([6,9,26,10],fill='#c6ccd6');d.rectangle([6,25,26,26],fill='#5a606c')
    d.rectangle([7,12,18,24],fill='#2a1210')
    for y,c in((13,'#ff9a2e'),(16,'#ffd866'),(19,'#ff9a2e'),(22,'#e8481e')):d.line([(8,y),(17,y)],fill=c);d.line([(8,y+1),(17,y+1)],fill='#a82a12')
    d.rectangle([21,12,24,18],fill='#2a1210');d.line([(22,13),(22,17)],fill='#160a05')
    d.ellipse([20,20,24,24],fill='#d8382a');d.point((21,21),fill='#ff8a6a')
    d.rectangle([7,28,10,30],fill='#5a606c');d.rectangle([22,28,25,30],fill='#5a606c')
    im=outline(im);a,q=new();q.ellipse([18,0,27,9],fill='#ffd866');q.arc([18,0,27,9],20,160,fill='#c98a1c');q.rectangle([22,2,23,7],fill='#a86a10');q.point((20,2),fill='#fff6c8');q.point((19,3),fill='#fff6c8')
    im.alpha_composite(outline(a));return im
def pack(im):
    p=[];s=[]
    for v in list(im.getdata()):
        if v[3]<128:s.append(-1);continue
        h='#%02x%02x%02x'%v[:3]
        if h not in p:p.append(h)
        s.append(p.index(h))
    return{'w':32,'h':32,'p':p,'s':s}
A={'trade':trade(),'rerack':rerack(),'rain':rain(),'heater':heater()}
if '--sheet' in sys.argv:
    S=Image.new('RGB',(4*330,330),'#2a160e')
    for i,k in enumerate(A):
        b=A[k].resize((256,256),0);S.paste(b,(i*330+10,10),b);n=A[k].resize((33,33),1);S.paste(n,(i*330+280,20),n)
    S.save(sys.argv[sys.argv.index('--sheet')+1])
else:print(json.dumps({k:pack(v) for k,v in A.items()},separators=(',',':')))
