#!/usr/bin/env python3
"""Trailer round 5 (21 December): four rough cuts, silent, 540x960 at 30 frames a second, from capture.js's footage.
usage: RAW=/tmp/r5/raw FONTS=/tmp/r5 python3 edit.py OUTDIR [pin duel evening bombs]
What is added to the game's own picture: a larger number beside the corner pin, the champions' crest over the lane (duel), alley names (evening), a ball's score, the end lines."""
import os,sys,json,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
RAW=os.environ.get('RAW','/tmp/r5/raw');FD=os.environ.get('FONTS','/tmp/r5');ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..')
W,H=540,960;F=lambda n,s:ImageFont.truetype(f'{FD}/{n}.ttf',s);INK=(29,16,10);CHALK=(246,231,207);GOLD=(255,216,102);RED=(216,58,42)
meta={}
def M(k):
    if k not in meta:meta[k]=json.load(open(f'{RAW}/{k}/meta.json'))
    return meta[k]
def lane(k,i):   # the readout in a 60 px band, the lane at three times its size
    n=len(M(k)['frames']);i=max(0,min(n-1,int(i)));im=Image.new('RGB',(W,H),INK);p=f'{RAW}/{k}/f{i:04d}'
    g=Image.open(p+'-goal.png').convert('RGB').resize((540,42),Image.LANCZOS);im.paste(g.getpixel((2,2)),(0,0,W,60));im.paste(g,(0,9));im.paste(Image.open(p+'.png').convert('RGB').resize((540,900),Image.NEAREST),(0,60));return im
def pic(k,i):return Image.open(f'{RAW}/{k}/f{int(i):04d}.jpg').convert('RGB').resize((W,H))
def text(im,xy,s,font,fill=CHALK,anchor='mm',edge=6):ImageDraw.Draw(im).text(xy,s,font=font,fill=fill,anchor=anchor,stroke_width=edge,stroke_fill=INK)
def dim(im,a):return ImageEnhance.Brightness(im).enhance(a)
def spot(im,x,y,r,a):   # the rest of the lane a little darker, so the eye finds the pin
    m=Image.new('L',(W//4,H//4),int(255*(1-a)));ImageDraw.Draw(m).ellipse([(x-r)//4,(y-r*1.5)//4,(x+r)//4,(y+r*1.1)//4],fill=255);from PIL import ImageFilter;m=m.filter(ImageFilter.GaussianBlur(9)).resize((W,H));return Image.composite(im,dim(im,0),m)
def crest(n):
    a=json.load(open(ROOT+'/assets/pixellab/boss-intros/picks.json'))[n];return Image.open(ROOT+'/assets/pixellab/boss-intros/'+a).convert('RGBA')
# the frames of one ball: at aim, the roll, the pause after it (cut), the advance, a hold
def ballf(k,pre,post=10,to=46,skip=True,speed=1.0):
    m=M(k);T=m['throwAt'];md=[f['m'] for f in m['frames']];st=md.index('step') if 'step' in md else len(md)-1;o=[T-1]*pre
    x=T
    while x<T+to:o.append(int(x));x+=speed
    o+=list(range(max(st-4,T+to),min(len(md),st+20)));return o+[o[-1]]*post
def tagged(k,i,b0=0,big=True):   # the lane with the corner pin's number large beside it
    im=lane(k,i);p=M(k)['frames'][int(i)].get('pin')
    if not p or p['down']:return im
    x,y=p['X']*3,60+p['Y']*3;v=p['v'];im=spot(im,x,y-20,78,.38);s={1:40,2:52,4:66,8:82,16:104}.get(v,104)
    text(im,(min(x+30+s*.42,W-10-s*.62 if v>9 else W-40),y-46-s*.12),str(v),F('fugaz',s),GOLD if v<16 else (255,122,92),'mm',7);return im
def end(sec=3.8):
    for i in range(int(sec*30)):
        im=pic('cover',min(149,i));t=F('fugaz',31);text(im,(270,842),'Bowling, past 300.',t,CHALK,'mm',0);text(im,(270,886),'Free. Plays in your browser.',F('jost',23),(201,168,120),'mm',0);yield im
def sign(im,a,b,y=640):   # the game's own Last frame card, redrawn at this size
    d=ImageDraw.Draw(im);d.rounded_rectangle([110,y,430,y+112],6,fill=(56,10,10),outline=RED,width=4);d.text((270,y+38),a,font=F('fugaz',34),fill=(255,122,92),anchor='mm');d.text((270,y+82),b,font=F('jost',25),fill=CHALK,anchor='mm');return im
LAST=list(range(24,45))+[x for i in range(45,60) for x in(i,i)]+list(range(60,97))   # the last ball; at half speed as the bar comes up to the target
def total(im,s,y=330,size=120):text(im,(270,y),s,F('fugaz',size),GOLD,'mm',9);return im

def cut_pin():
    for n,(pre,post,sp) in enumerate([(24,16,1),(12,14,1.25),(10,14,1.25),(10,22,1.25)],1):
        for i in ballf(f'pin{n}',pre,post,speed=sp):yield tagged(f'pin{n}',i)
    for j in range(66):yield sign(tagged('pin5',23),'LAST FRAME','need 34')
    for i in LAST:yield tagged('pin5',i) if i<38 else lane('pin5',i)
    for j in range(36):yield total(lane('pin5',96),'+37')
    yield from end()

def duel(k,i,r,look=0,cracked=0,shake=0):   # the crest above, the lane below: what the lane shows is cropped at the foot only
    L=lane(k,i);im=Image.new('RGB',(W,H),(16,9,5));im.paste(L.crop((0,0,W,60)),(0,250));im.paste(L.crop((0,60,W,710)),(0,310));s=int(r);c=CR.resize((s,s),Image.NEAREST);x,y=270-s//2+shake,250-s+min(0,0)
    if cracked:
        g=int(cracked);a=c.crop((0,0,s//2,s)).rotate(g*.25,expand=True);b=c.crop((s//2,0,s,s)).rotate(-g*.25,expand=True);im.paste(a,(x-g,y+g//2),a);im.paste(b,(x+s//2+g,y+g//2),b);im.paste(L.crop((0,0,W,60)),(0,250));im.paste(L.crop((0,60,W,710)),(0,310))
    else:im.paste(c,(x,y),c)
    return im
def cut_duel():
    global CR;CR=crest('early')
    for j in range(54):
        im=Image.new('RGB',(W,H),(16,9,5));c=CR.resize((384,384),Image.NEAREST);im.paste(c,(78,230),c);text(im,(270,680),'THE ROOSTERS',F('fugaz',52),CHALK,'mm',0);yield im
    for n,(pre,post,sp,r) in enumerate([(26,14,1,192),(10,12,1.25,208),(10,12,1.25,224),(10,18,1.25,240)],1):
        for i in ballf(f'duel{n}',pre,post,speed=sp):
            im=duel(f'duel{n}',i,r);p=M(f'duel{n}')['frames'][i]['pin']
            if p:text(im,(min(p['X']*3+58,500),310+p['Y']*3-52),str(p['v']),F('fugaz',{1:36,2:46,4:58,8:70,16:88}[p['v']]),GOLD,'mm',6)
            yield im
    for j in range(66):yield sign(duel('duel5',23,240),'LAST FRAME','need 34',690)
    for i in LAST:yield duel('duel5',i,240 if i<38 else 224,shake=0 if i<38 or i>60 else (2 if i%2 else -2))
    for j in range(20):yield duel('duel5',96,224,cracked=j*3+1)
    for j in range(40):yield total(duel('duel5',96,224,cracked=61+j*2),'BEATEN',150,84)
    yield from end()

def cut_evening():
    for i in range(84):yield pic('cover',i)
    for k in('tour1','tour2','tour3','tour4'):
        nm=open(f'{RAW}/{k}/name.txt').read().strip()
        for n,i in enumerate(ballf(k,20,0,72)[:92]):
            im=lane(k,i)
            text(im,(270,742),nm,F('fugaz',38),CHALK,'mm',6)
            if n>62:total(im,M(k)['frames'][-1]['tot'],330,110)
            yield im
    yield from end(4.2)

def cut_bombs():
    def shop(k,a):
        for i in a:yield pic(k,i)
    yield from shop('shop1',list(range(8,46))+list(range(58,101)))
    def go(k,pre,hold,s):
        for n,i in enumerate(ballf(k,pre,0,70)[:pre+66]):yield lane(k,i)
        for j in range(hold):yield total(lane(k,M(k)['throwAt']+66),s)
    yield from go('bomb1',16,24,'+24');yield from shop('shop2',list(range(18,44))+list(range(58,101)))
    yield from go('bomb3',18,24,'+160')
    for j in range(20):yield lane('bombs',11)
    yield from go('bombs',14,44,'+320');yield from end()
# ---- second round, built from what the four viewers said about the first four
def shopc(k,i):   # the shop without its top and bottom rows of buttons
    im=pic(k,i);d=ImageDraw.Draw(im);d.rectangle([0,0,W,58],fill=(22,12,7));d.rectangle([0,886,W,H],fill=(22,12,7));return im
def bird(im,cr=0,shake=0):   # the Roosters' crest on the back wall, over the lane; cr: how far its halves have come apart
    s=132;c=CR.resize((s,s),Image.NEAREST);x,y=270-s//2+shake,62
    if not cr:im.paste(c,(x,y),c);return im
    g=int(cr);a=c.crop((0,0,s//2,s)).rotate(g*.35,expand=True);b=c.crop((s//2,0,s,s)).rotate(-g*.35,expand=True);im.paste(a,(x-g,y+int(g*g*.012)),a);im.paste(b,(x+s//2+g,y+int(g*g*.012)),b);return im
def late(k,pre=0,fro=0,sp=1.3,post=6):
    m=M(k);T=m['throwAt'];md=[f['m'] for f in m['frames']];st=md.index('step');o=[T-1]*pre;x=T+fro
    while x<T+42:o.append(int(x));x+=sp
    return o+list(range(st-3,min(len(md),st+18)))+[min(len(md)-1,st+17)]*post
def marked(k,i,a=.24):
    im=lane(k,i);p=M(k)['frames'][int(i)].get('pin')
    if not p or p['down']:return im,None
    x,y,v=p['X']*3,60+p['Y']*3,p['v'];return spot(im,x,y-24,86,a),(x,y,v)
def num(im,q):
    if q:x,y,v=q;s={1:38,2:48,4:60,8:74,16:90}[v];text(im,(x+34+s*(.3 if v<10 else .62),y-46),str(v),F('fugaz',s),GOLD if v<16 else (255,122,92),'mm',7)
    return im
def endc(sec,a,b=None):
    for i in range(int(sec*30)):
        im=pic('cover',min(149,i));text(im,(270,842 if b else 862),a,F('fugaz',31),CHALK,'mm',0)
        if b:text(im,(270,886),b,F('jost',24),(222,190,140),'mm',0)
        yield im
def cut_wait():
    global CR;CR=crest('early')
    for i in list(range(12,42))+list(range(60,96)):yield shopc('shopw',i)
    for n,i in enumerate(late('wait1',18,0,1.15,8)):
        im,q=marked('wait1',i);im=num(bird(im),q)
        if n<58:text(im,(270,742),'BEAT THE ROOSTERS',F('fugaz',40),CHALK,'mm',7)
        yield im
    for n in(2,3,4):
        for i in late(f'wait{n}',0,9,1.35,5 if n<4 else 12):
            im,q=marked(f'wait{n}',i);yield num(bird(im),q)
    for j in range(40):
        im,q=marked('wait5',23);yield sign(num(bird(im),q),'LAST FRAME','need 54',590)
    seq=[(i,0) for i in range(24,38)]+[(i,0) for i in range(38,48) for _ in range(3)];c=0
    for i,_ in seq:
        im,q=marked('wait5',i);yield num(bird(im if i<37 else lane('wait5',i),0,0 if i<38 else (2 if i%2 else -2)),q if i<37 else None)
    for n,i in enumerate([x for x in range(48,56) for _ in(0,1)]+list(range(56,97))):
        c=min(150,n*3);im=bird(lane('wait5',i),c+1)
        if n>16:text(im,(270,600),'BEATEN',F('fugaz',88),GOLD,'mm',9)
        yield im
    yield from endc(2.8,'Free. Plays in your browser.')
def cut_fill():
    global CR;CR=crest('early')
    def go(k,s,pre=8,to=60,hold=16):
        T=M(k)['throwAt']
        for i in [T-1]*pre+list(range(T,T+to)):
            im=lane(k,i);yield total(im,s,600,104) if i>=T+to-hold else im
        for j in range(8):yield total(lane(k,T+to-1),s,600,104)
    yield from go('tour1','+10',8,58)
    for i in list(range(12,42))+list(range(60,96)):yield shopc('shop1',i)
    yield from go('fill1','+40')
    for i in list(range(22,42))+list(range(60,94)):yield shopc('shop2',i)
    yield from go('fill2','+160',8,64)
    for i in list(range(26,40))+list(range(60,96)):yield shopc('shop3',i)
    for j in range(44):yield sign(bird(lane('fill3',11)),'LAST FRAME','need 310',590)
    for i in range(12,37):yield bird(lane('fill3',i))
    for n,i in enumerate([x for x in range(37,53) for _ in range(4)]+list(range(53,84))):
        im=bird(lane('fill3',i),min(150,n*2.4)+1)
        if n>30:total(im,'+320',600,132)
        yield im
    yield from endc(3,'Bowling, past 300.','Free. Plays in your browser.')
def cut_both():   # a strike, a bomb, the wait, the hit, then the same idea with eight bombs
    global CR;CR=crest('early')
    T=M('tour1')['throwAt']
    for i in [T-1]*4+list(range(T,T+56)):
        im=lane('tour1',i);yield total(im,'+10',600,104) if i>=T+40 else im
    for i in list(range(30,42))+list(range(64,96)):yield shopc('shopw',i)
    for n in range(40):   # who you are up against, before anything moves
        im,q=marked('wait1',M('wait1')['throwAt']-1);im=num(bird(im),q);text(im,(270,560),'BEAT THE ROOSTERS',F('fugaz',44),CHALK,'mm',8);yield im
    c=0
    for n in(1,2,3,4):
        for i in late(f'wait{n}',0,(6,14,24,24)[n-1],1.4,(12,8,4,12)[n-1]):
            im,q=marked(f'wait{n}',i);im=num(bird(im),q);c+=1
            if 34<c<128:text(im,(270,742),'PINS YOU MISS DOUBLE',F('fugaz',36),CHALK,'mm',7)
            yield im
    for j in range(38):
        im,q=marked('wait5',23);yield sign(num(bird(im),q),'LAST FRAME','need 54',590)
    for i in list(range(24,38))+[x for x in range(38,48) for _ in range(3)]:
        im,q=marked('wait5',i);yield num(bird(im if i<37 else lane('wait5',i),0,0 if i<38 else (2 if i%2 else -2)),q if i<37 else None)
    for n,i in enumerate([x for x in range(48,56) for _ in(0,1)]+list(range(56,86))):
        im=bird(lane('wait5',i),min(150,n*3.4)+1)
        if n>12:text(im,(270,600),'BEATEN',F('fugaz',88),GOLD,'mm',9)
        yield im
    for i in list(range(30,40))+list(range(64,96)):yield shopc('shop3',i)
    for i in [11]*8+list(range(12,37)):yield lane('fill3',i)
    for n,i in enumerate([x for x in range(37,53) for _ in range(4)]+list(range(53,66))):
        im=lane('fill3',i);yield total(im,'+320',600,132) if n>24 else im
    yield from endc(2.6,'Bowling, past 300.','Free. Plays in your browser.')
CUTS=dict(both=cut_both,pin=cut_pin,duel=cut_duel,evening=cut_evening,bombs=cut_bombs,wait=cut_wait,fill=cut_fill)
if __name__=='__main__':
    O=sys.argv[1];os.makedirs(O,exist_ok=True)
    for k in sys.argv[2:] or CUTS:
        p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',f'{O}/{k}.mp4'],stdin=subprocess.PIPE);n=0
        for im in CUTS[k]():p.stdin.write(im.tobytes());n+=1
        p.stdin.close();p.wait();print(k,round(n/30,1),'s')
