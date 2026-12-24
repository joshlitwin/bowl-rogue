#!/usr/bin/env python3
# Four sketched ideas for the shop's Unpair station (24 December), 26x26 on the shop's 2 px grid, like the gear beside it. Sketches of ideas, not final art.
# A pair in the game wears one pin's head on the other's body, so every sketch takes the head off or shows the two whole pins.
#   python3 tools/unpair-station/sketch.py OUT_DIR     writes one PNG each, a x10 sheet and sketches.json
import base64,io,json,os,sys
from PIL import Image
hx=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4));ramp=lambda s:[hx(c) for c in s.split()]
OUT=hx('2a160e');GREEN=ramp('17501e 23803c 3cb45a 6ee08a c4f8cc');VIOLET=ramp('3c2470 5a3a9c 8460d0 b28cff e2d2ff')
BRASS=ramp('7a4a0c b0741a e0a42a f8cc4c fff0a8');IRON=ramp('2c3440 46525f 6a7886 98a6b2 d4dee6');WOOD=ramp('5a3018 7e4a24 a66a36 cc9250')
BAND=[hx('a81c22'),hx('e8352e')]   # a real pin's red neck bands, one each side of the cut
# the picture's own pin, a little stouter than the lane's so it still reads when it is cut: half widths, top to base; the head is the first HEAD rows
BIG=[1,2,3,3,2,2,2,2,3,3,4,4,4,4,4,4,3,3];SLIM=[1,2,2,2,1,1,1,2,3,4,4,4,4,4,3,3,2];HEAD=6
class Pic:
    def __init__(s):s.im=Image.new('RGBA',(26,26))
    def p(s,x,y,c):
        if 0<=x<26 and 0<=y<26:s.im.putpixel((x,y),(*c,255))
    def box(s,x,y,w,h,r):   # an outlined block, lit from the top left
        for j in range(h):
            for i in range(w):s.p(x+i,y+j,OUT if i in(0,w-1) or j in(0,h-1) else r[3] if j==1 else r[1] if j==h-2 and h>4 else r[2])
    def pin(s,cx,top,r,part='all',W=BIG,skew=0):   # cx is the middle column; the outline goes round whatever part is drawn
        q={}
        for y,w in enumerate(W):
            if part=='head' and y>=HEAD or part=='body' and y<HEAD:continue
            for x in range(-w,w+1):
                u=(x+w)/(2*w);l=3 if u<.25 else 4 if u<.42 and y in(2,3,10,11,12) else 2 if u<.72 else 1
                k=(HEAD-1 if part!='body' else HEAD);q[cx+x+(skew if y<3 else 0),top+y]=BAND[l>1] if y==k else r[l]
        for x,y in q:
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) not in q:s.p(x+a,y+b,OUT)
        for (x,y),c in q.items():s.p(x,y,c)
def lifting_stand():   # a brass stand lifts the head off by its neck
    q=Pic();q.box(1,23,24,3,BRASS);q.box(2,8,4,16,BRASS);q.pin(16,5,VIOLET,'body')
    q.box(2,7,20,3,BRASS);q.pin(16,1,GREEN,'head')
    return q
def broken_chain():   # two whole pins, chained at the neck, the chain snapped
    q=Pic();q.pin(5,8,GREEN,W=SLIM);q.pin(20,8,VIOLET,W=SLIM)
    for x in list(range(4,7))+list(range(19,22)):q.p(x,13,BRASS[4])
    for m in(0,1):
        for x,y,c in((7,12,3),(8,12,4),(9,13,3),(8,14,2),(7,14,2),(7,13,0),(8,13,0),(10,14,3),(11,15,2)):q.p(25-x if m else x,y,BRASS[c])
    for x,y in((12,9),(13,9),(12,10),(13,10),(10,8),(15,8),(12,6),(13,6)):q.p(x,y,BRASS[4])
    return q
def bench_vise():   # an iron vise holds the body, the head comes up off it
    q=Pic();q.pin(12,4,VIOLET,'body');q.pin(12,1,GREEN,'head')
    q.box(0,22,26,4,WOOD);q.box(3,14,5,9,IRON);q.box(17,14,5,9,IRON);q.box(1,12,7,4,IRON);q.box(17,12,7,4,IRON)
    for x in range(22,26):q.p(x,18,OUT);q.p(x,19,IRON[3]);q.p(x,20,OUT)
    return q
def pry_bar():   # a pry bar levers the head loose
    q=Pic();q.pin(6,7,VIOLET,'body');q.pin(5,3,GREEN,'head',skew=-1)
    B=[(x,11) for x in range(8,14)]+[(14+i,10-i) for i in range(10)]
    for x,y in B:
        for a in(-1,0,1):
            for b in(-1,0,1,2):q.p(x+a,y+b,OUT)
    for x,y in B:
        c=(x>17);q.p(x,y,hx('ff6a4a') if c else IRON[4]);q.p(x,y+1,hx('b8281e') if c else IRON[2])
    return q
IDEAS=[('Lifting stand',lifting_stand),('Broken chain',broken_chain),('Bench vise',bench_vise),('Pry bar',pry_bar)]
if __name__=='__main__':
    D=sys.argv[1];os.makedirs(D,exist_ok=True);J={};S=Image.new('RGB',(len(IDEAS)*280,280),hx('8a5428'))
    for i,(n,f) in enumerate(IDEAS):
        im=f().im;b=io.BytesIO();im.save(b,'PNG');J[n]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode();im.save(f"{D}/{n.lower().replace(' ','-')}.png")
        z=im.resize((260,260),0);S.paste(z,(i*280+10,10),z)
    S.save(D+'/sheet.png');json.dump(J,open(D+'/sketches.json','w'))
