#!/usr/bin/env python3
# The four new bosses in PixelLab (24 December; Josh: "all of the new bosses need a PixelLab round so they look like the game's bosses"): four designs each, a 64 px
# mascot for the boss card and the same design as a small crest with the game's felt edge. Builds labs/boss-designs/ and tools/new-pins/bosses.json (what art.py puts in the lab).
#   python3 tools/new-pins/bosses.py [SHEET.png]
import json,os,sys,io,base64
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));PL=H+'/../../assets/pixellab/new-bosses'
# design -> which of the sixteen small takes goes with it; the rim is one of the game's own felt colours
SET=[('rival','Rival ball','The Bulls','#ffd866',[('Dark, head down',0),('Deep red',1),('Chestnut, thick neck',2),('Brick red, gritted teeth',3)]),
 ('rotten','Rotten pins','The Skunks','#5ac85a',[('Scowl',0),('Snarl',5),('Smug, green eyes',6),('Chin up, fangs',7)]),
 ('oneway','One way','The Geese','#8fd3ff',[('Hissing up',0),('Neck curled to strike',1),('Cold stare',2),('Neck low, coming at you',3)]),
 ('climb','Head to head','The Hares','#ffa848',[('Ears back, narrow eyes',0),('Black-tipped ears up',1),('Bent ear, cocky',6),('Grey, gritted teeth',3)])]
NOW={'rival':3,'rotten':1,'oneway':1,'climb':3}   # Claude's suggestions, in the pins lab until he picks
hx=lambda s:tuple(int(s[i:i+2],16) for i in(1,3,5))
def beak(im):
    """the small geese came back with grey beaks and the large ones with orange: the small ones follow"""
    px=im.load()
    for y in range(32):
        for x in range(13):
            r,g,b,a=px[x,y]
            if a and max(r,g,b)-min(r,g,b)<28 and 58<(r+g+b)/3<175:l=(r+g+b)/3;px[x,y]=(*(hx('#8a4a22') if l<80 else hx('#b8692e') if l<105 else hx('#dc8a44')),255)
    return im
def crest(k,n,rim):
    a=Image.open(f'{PL}/small/reduced/{k}-{n:02d}.png').convert('RGBA')
    if k=='oneway' and n!=2:a=beak(a)
    o=Image.new('RGBA',(34,34));o.paste(a,(1,1));p=o.copy().load();q=o.load()
    for y in range(34):
        for x in range(34):
            if not p[x,y][3] and any(0<=x+i<34 and 0<=y+j<34 and p[x+i,y+j][3] for i in(-1,0,1) for j in(-1,0,1)):q[x,y]=(*hx(rim),255)
    return o
def large(k,i):return Image.open(f'{PL}/large/reduced/{k}-{i}.png').convert('RGBA')
def url(im):b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def pack(im):
    p=[];s=[]
    for r,g,b,a in im.get_flattened_data():
        c='#%02x%02x%02x'%(r,g,b)
        if a<128:s.append(-1);continue
        if c not in p:p.append(c)
        s.append(p.index(c))
    return dict(w=im.width,h=im.height,p=p,s=s)
if __name__=='__main__':
    D=[];J={};W=Image.new('RGB',(4*250,4*150),'#1d100a')
    for r,(k,n,t,rim,o) in enumerate(SET):
        L=[]
        for i,(nm,c) in enumerate(o):
            a,b=large(k,i),crest(k,c,rim);L.append(dict(n=nm,b=i==NOW[k],l=url(a),c=url(b)))
            z=a.resize((128,128),0);W.paste(z,(i*250+4,r*150+8),z);z=b.resize((68,68),0);W.paste(z,(i*250+140,r*150+30),z)
            if i==NOW[k]:J[k]=dict(crest=pack(b),art=url(a))
        D.append(dict(k=k,n=t,r='The '+n+' boss.' if not n.startswith('Head') else 'The Head to head boss.',o=L))
    if len(sys.argv)>1:W.save(sys.argv[1])
    json.dump(J,open(H+'/bosses.json','w'),separators=(',',':'))
    os.makedirs(H+'/../../labs/boss-designs',exist_ok=True);open(H+'/../../labs/boss-designs/index.html','w').write(open(H+'/bosses.html').read().replace('__DATA__',json.dumps(D)))
