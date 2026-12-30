#!/usr/bin/env python3
# Open frame, round 3 (30 December: "One more round for open frame"). Four ideas drawn in code on the game's own blank pin, shop (18x42) and lane (9x18), each
# with one big shape, no holes. Writes labs/last-round-designs-3/ and the two sprites a pin where ship.py looks.   python3 tools/last-round/open3.py [SHEET.png]
import sys,os,json,math
sys.argv,ARGV=[sys.argv[0]],sys.argv
import looks as K
from PIL import Image
I=K.I;r=I.ramp;hx=I.hx;C=I.C
CX,CY=8.5,26.5
TRQ=r('007c84 00a0a8 08c8cc 50e0e0 b0f8f4');WHT=r('b4bcc8 d0d6e0 eceff4 ffffff ffffff');GRN=r('1c4a14 2a661c 3c8a28 5cb040 98dc70');DRK=r('0c1220 141c30 1e2a44 2c3c5c 48608c');IND=r('1c1e54 282c74 3a409a 5058bc 7c86dc')
def parasol(p):   # the beach parasol from above: six wide panels, not twelve thin ones
    def f(x,y,l,u,v):
        if y<15:return C(TRQ if y<11 else WHT,l)
        a=(math.atan2(y-CY,(x-CX)*1.25)+math.pi/6)%(2*math.pi);return C(WHT if int(a//(math.pi/3))%2 else TRQ,l)
    p.fill(f);return p.rows(7,25,['.gg.','gYYg','gYYg','.gg.'],g='c88a1c',Y='ffe45c')
def score(p):   # the overhead score screen, showing the dash a bowler gets for an open frame
    p.fill(lambda x,y,l,u,v:C(DRK,l))
    return p.rows(1,17,['................','...qqqqqqqqqq...','..q..........q..','.q............q.','.q............q.','.q............q.','.q.oooooooooo.q.','.q.OOOOOOOOOO.q.','.q.OOOOOOOOOO.q.','.q.oooooooooo.q.','.q............q.','.q............q.','.q............q.','..q..........q..','...qqqqqqqqqq...'],q='6c84b4',o='ff9a1c',O='ffd84c')
def flower(p):   # wide open, and it makes the pins round it grow: a green stem for a neck, the bloom fills the belly
    def f(x,y,l,u,v):
        dx,dy=(x-CX),(y-CY);d=math.hypot(dx,dy*.92);a=math.atan2(dy,dx)
        if d<3.4:return hx('7a4018') if d<2.1 and (x+y)%2 else hx('4e2410')
        k=abs(math.sin(a*4+.4))
        if d<5.6+2.6*k:return hx('ffffc0') if k>.82 and dy<2 and 4<d<6.6 else hx('ffd41c') if k>.38 else hx('e89408')
        return C(GRN,l)
    return p.fill(f)
def cloud(p):   # today's cloud made bigger and brighter, with rain, since rain is what makes things grow
    p.fill(lambda x,y,l,u,v:C(IND,l))
    return p.rows(1,17,['................','................','.......www......','......wwwww.....','..www.wwwwww....','.wwwwwwwwwww.ww.','.wwwwwwwwwwwwwww','wwwwwwwwwwwwwwww','qwwwwwwwwwwwwwwq','.qqqqqqqqqqqqqq.','................','...c...c...c....','..cc..cc..cc....','..cc..cc..cc....','................','.....c...c...c..','....cc..cc..cc..','....cc..cc..cc..'],w='ffffff',q='b8c4ec',c='5ce0ff')
W='ffffff'
LANE={'open3-parasol':(lambda x,y,l:C(TRQ if y<6 else WHT,l),{7:'zz.w.zz'.replace('.','w'),8:'zzzwzzz',9:'wzzwzzw',10:'wwwgwww',11:'wzzwzzw',12:'zzzwzzz',13:'zz.w.zz'.replace('.','w')}),
 'open3-score':(lambda x,y,l:C(DRK,l),{7:'.sssss.',9:'ooooooo',10:'yyyyyyy',11:'ooooooo',13:'.sssss.'}),
 'open3-flower':(lambda x,y,l:C(GRN,l),{7:'.y.y.y.',8:'yyyyyyy',9:'yyBBByy',10:'yyBBByy',11:'yyyyyyy',12:'yyyyyyy',13:'.y.y.y.'}),
 'open3-cloud':(lambda x,y,l:C(IND,l),{7:'...ww..',8:'.wwwww.',9:'wwwwwww',10:'.wwwww.',11:'.......',12:'.c.c.c.',13:'.c.c.c.',14:'..c.c..'})}
PAL=dict(w=W,z='08b4bc',g='ffc82c',s='6c84b4',o='ff9a1c',y='ffd41c',B='4e2410',b='7a4018',c='5ce0ff');PAL2=dict(PAL,y='ffe45c')
FN={'open3-parasol':parasol,'open3-score':score,'open3-flower':flower,'open3-cloud':cloud}
def pin(n):
    a=FN[n](I.Pin(1)).im;f,rows=LANE[n];b=K.T.grid(I.Pin(0).fill(lambda x,y,l,u,v:f(x,y,l)).im,rows,**(PAL2 if n=='open3-score' else PAL))
    a.save(f'{K.S.OUT}/r2/{n}-shop.png');b.save(f'{K.S.OUT}/r2/{n}-l9.png');return a,b
SET=[('openf3','Open frame','On every frame that isn’t a strike, the standing pins next to it grow once more.',[('Sunflower','open3-flower'),('Rain cloud','open3-cloud'),('Score screen','open3-score'),('Bolder parasol','open3-parasol')])]
if __name__=='__main__':
    out=[];sheet=[]
    for k,n,t,L in SET:
        now=K.today('openf');o=[]
        for nm,src in L:
            a,b=pin(src);sheet.append((a,b));print(f'{src:16}',' '.join(f'{z} {d:.0f}' for d,z in I.near(b)));o.append(dict(n=nm,b=src=='open3-flower',s=I.url(a),w=a.width,h=a.height,l=I.url(b)))
        out.append(dict(k=k,n=n,r=t,g=False,q=I.url(now),qw=now.width,qh=now.height,o=o))
    if len(ARGV)>1:
        S=Image.new('RGB',(4*240,340),'#b98042')
        for i,(a,b) in enumerate(sheet):
            q=a.resize((18*7,42*7),0);S.paste(q,(i*240+4,10),q);q=b.resize((72,144),0);S.paste(q,(i*240+140,10),q)
            for j,c in enumerate(('#b98042','#6b4a5e','#3f3868')):
                S.paste(c,(i*240+136+j*32,180,i*240+168+j*32,240));q=b.resize((18,36),0);S.paste(q,(i*240+143+j*32,190),q)
        S.save(ARGV[1])
    d=K.RT+'/labs/last-round-designs-3';os.makedirs(d,exist_ok=True)
    h=open(K.H+'/page.html').read().replace('__DATA__',json.dumps(out,ensure_ascii=False)).replace('tl-last-round-designs-1','tl-last-round-designs-3').replace('New looks, the last PixelLab round','Open frame, round 3')
    open(d+'/index.html','w').write(h)
