#!/usr/bin/env python3
# The PixelLab takes for the seven new pieces (27 December), made into shop and 9x18 lane sprites the way every other pin was (tools/new-pins/takes.py),
# and round 2 of labs/backlog-pin-designs/, each take beside the sketch it came from.   python3 tools/backlog-pins/pixellab_takes.py [SHEET.png]
import sys,os,json,math
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');sys.path[:0]=[H,RT+'/tools/new-pins']
import takes as T
import designs as D
from PIL import Image,ImageDraw
I=T.I;R=T.R;S=T.S;C=I.C;r=I.ramp;PL=RT+'/assets/pixellab/backlog-pins'
def red(n):return Image.open(PL+'/reduced/'+n+'.png').convert('RGBA')
S.load=lambda n:T._l(n) if '/' in n else red(n)
S.OUT=PL+'/sprites';os.makedirs(S.OUT+'/r2',exist_ok=True)
# Lane sprites by hand: a clean body, then seven columns inside the outline (x 1-7), row by row. The reduction alone lost every face, button and stripe
SKY=r('3a86c4 4a9cdc 5cb4ee 8accf6 c8ecff');GRN=r('2a6a2c 3a8236 4c9c44 6cb85c a4dc88');WHT=r('a8a8b4 ccccd4 ececf0 ffffff ffffff');NVY=r('101a40 182858 22366e 34508e 6480c0');DNV=r('0c1230 121c46 1c2c60 2c4480 5870b4')
TEA=r('0a4a4c 106062 187c7e 2c9a98 74ccc4');ROB=r('9a3a00 d85200 ff6a0c ff8a34 ffb878');CRM=r('b4a47c d4c49a f2e2b8 fbf0d4 fffaea');WOD=r('a87048 c88e60 ecc090 f8d4a8 ffe8c8');PLM=r('501028 6a1838 8a2848 a83c5e d07890')
CGR=r('10301c 1a4226 285a34 3c7a48 74a878');BLU=r('6c9cc0 8cb8d8 b4d8f0 d0e8fa f4fcff');SCA=r('7a0a0a a01010 d01414 ee3428 ff8a70')
P=dict(w='ffffff',k='1a100e',s='f0b088',g='f8c83c',G='c88a1c',r='d81c24',o='ff8a1c',y='ffdc2c',b='2a6ad8',n='22366e',B='6a4630',e='8a929e',c='f2e2b8',m='b8bcc8',d='6e3a26',W='dfe4f0',l='9aaad4',L='34488c')
belly=lambda a,b:lambda x,y,l:C(a,l) if y<13 else C(b,max(l,1))
FENCE={4:'...w...',9:'w.w.w.w',10:'w.w.w.w',11:'wwwwwww',12:'w.w.w.w',13:'w.w.w.w',14:'w.w.w.w',15:'w.w.w.w'}
LANE={
 'picket-a':(lambda x,y,l:C(SKY,l),FENCE),'picket-b':(lambda x,y,l:C(GRN,l),FENCE),
 'captain-a':(lambda x,y,l:C(NVY,l),{1:'..www..',2:'..ggg..',3:'..sss..',4:'...w...',5:'...w...',6:'..www..',7:'..www..',8:'...w...',10:'..g.g..',12:'..g.g..',14:'..g.g..'}),
 'captain-b':(lambda x,y,l:C(DNV,l),{1:'..www..',2:'..kkk..',3:'..sss..',4:'...w...',5:'...w...',6:'..www..',7:'...w...',9:'..g.g..',10:'..g.g..',12:'..g.g..',13:'..g.g..',15:'.ggggg.'}),
 'captain-hockey':(lambda x,y,l:C(TEA,l),{3:'..sss..',4:'...s...',5:'...s...',6:'..wow..',11:'wwwwwww',12:'ooooooo',13:'ooooooo'}),
 'leadoff-a':(lambda x,y,l:C(SCA,l) if y<3 else C(WHT,max(l,2)),{3:'..sss..',4:'...s...',5:'...s...',6:'..nnn..',7:'.l.n.l.',8:'.l.n.l.',9:'.l.n.l.',10:'.l.n.l.',11:'.l.n.l.',12:'.l.n.l.',13:'kkkgkkk',14:'.l.n.l.',15:'.l.n.l.'}),
 'leadoff-b':(lambda x,y,l:C(SCA,l) if y<3 else C(WHT,max(l,2)),{3:'..sss..',4:'...s...',5:'...r...',6:'..rrr..',7:'.LrrrL.',8:'.L.r.L.',9:'.L.L.L.',10:'.L.L.L.',11:'.L.L.L.',12:'.L.L.L.',13:'rrrrrrr',14:'.L.L.L.',15:'.L.L.L.'}),
 'early-robin-a':(belly(ROB,WHT),{1:'..BBB..',2:'..kok..',3:'...y...',8:'.B...B.',9:'BB...BB',10:'BB...BB',11:'BB...BB',12:'Bw...wB',13:'wwwwwww'}),
 'early-robin-b':(belly(ROB,CRM),{1:'..eee..',2:'..kok..',3:'...y...',9:'e.....e',10:'e.....e',11:'e.....e',12:'ec...ce',13:'ccccccc'}),
 'early-sunrise':(None,{2:'...w...'}),
 'banner-champion':(lambda x,y,l:C(WOD,l),{7:'.ggggg.',8:'.rrrrr.',9:'grryrrg',10:'gyyyyyg',11:'gryyyrg',12:'gryryrg',13:'grrrrrg',14:'.rG.Gr.',15:'.G...G.'}),
 'banner-flags':(lambda x,y,l:C(CRM,l),{7:'.dddddd',8:'.rr.bb.',9:'rrr.bbb',10:'.r...b.',12:'ddddddd',13:'yyy.rrr',14:'.y...r.'}),
 'lastcall-bellhop':(lambda x,y,l:C(PLM,l),{2:'..ggg..',3:'..sss..',4:'...s...',5:'...s...',8:'..g.g..',9:'..g.g..',11:'..g.g..',12:'..g.g..',14:'..g.g..'}),
 'lastcall-conductor':(lambda x,y,l:C(CGR,l),{2:'...g...',3:'..sss..',4:'...m...',5:'...m...',6:'..wkw..',8:'..ggg..',9:'.gwwwg.',10:'.gwkwg.',11:'.gwkkg.',12:'.gwwwg.',13:'..ggg..'}),
 'lastcall-hourglass':(lambda x,y,l:C(BLU,l),{1:'..ddd..',4:'...y...',5:'...y...',6:'...y...',8:'...y...',10:'...g...',11:'..ggg..',12:'.gggGG.',13:'ggggGGG',14:'.gggGG.',15:'.ddddd.',16:'..ddd..'}),
 'lastcall-extinguisher':(lambda x,y,l:C(SCA,l),{1:'..kkk..',2:'..kwk..',3:'..kkk..',4:'...k...',5:'...k...',10:'.ccccc.',11:'.ccccc.',12:'.ccccc.',13:'.ccccc.'})}
def pin(n):
    R.make(n,n);a,b=(Image.open(f'{S.OUT}/r2/{n}-{z}.png').convert('RGBA') for z in('shop','l9'))
    f,rows=LANE[n];b=T.grid(T.body(b,f) if f else b,rows,**P);b.save(f'{S.OUT}/r2/{n}-l9.png')
    x=f'{S.OUT}/r2/{n}-l12.png'
    if os.path.exists(x):os.remove(x)   # nothing uses the 12-wide one
    return a,b
def gauge(n,coin=False,needle=True):
    """every gauge came back with its needle inside the red: rubbed out, and drawn again past the end of it"""
    g=red(n);px=g.load();a,b=(12,17),(23,10);L=math.hypot(b[0]-a[0],b[1]-a[1])
    for y in range(9,20):
        for x in range(11,24):
            c=px[x,y];d=abs((b[0]-a[0])*(a[1]-y)-(a[0]-x)*(b[1]-a[1]))/L
            if d<2.3 and sum(c[:3])<430 and not(c[0]>140 and c[1]<70):px[x,y]=(202,31,25,255) if x>=21 else (228,221,179,255)
    if not needle:return g   # the pay card turns its own
    d=ImageDraw.Draw(g);K='#0c0201';d.line((13,10,18,21),fill=K,width=2);d.point([(19,22),(19,23)],fill=K);d.rectangle((14,13,16,15),fill=K);d.point((15,14),fill='#c1903f')
    if coin:D.coin(d,22,22)
    os.makedirs(S.OUT+'/gear',exist_ok=True);g.save(f"{S.OUT}/gear/{n}{'-coin' if coin else ''}.png");return g,g
SK=lambda f:lambda:D.both(f)[0]
SET=[('picket',[('White fence, blue sky','picket-a',D.fence_garden),('White fence, green lawn','picket-b',D.fence_garden)]),
 ('captain',[('Ship’s captain, gold cap band','captain-a',D.cap_sea),('Ship’s captain, big buttons','captain-b',D.cap_sea),('Hockey player','captain-hockey',D.cap_jersey)]),
 ('leadoff',[('Batter, black belt','leadoff-a',D.lead_batter),('Batter, bold stripes','leadoff-b',D.lead_batter)]),
 ('early',[('Robin, brown wings','early-robin-a',D.bird_robin),('Robin, grey back','early-robin-b',D.bird_robin),('Sunrise','early-sunrise',D.bird_dawn)]),
 ('banner',[('Champions’ banner','banner-champion',D.ban_wall),('Strings of flags','banner-flags',D.ban_bunting)]),
 ('lastcall',[('Hotel bellhop','lastcall-bellhop',None),('Train conductor','lastcall-conductor',None),('Hourglass','lastcall-hourglass',None),('Fire extinguisher','lastcall-extinguisher',None)]),
 ('overkill',[('Brass gauge','overkill-00',D.ov_dial),('Cracked glass','overkill-37',D.ov_dial),('Pipe gauge and coin','overkill-41',D.ov_dial)])]
BEST={'picket-a','captain-b','leadoff-b','early-robin-a','banner-champion','lastcall-conductor','overkill-37'}
INFO={k:(n,t) for k,n,t,_ in D.SET}
if __name__=='__main__':
    out=[];sheet=[]
    for k,L in SET:
        n,t=INFO[k];o=[]
        for nm,src,sk in L:
            g=k=='overkill';a,b=gauge(src,src=='overkill-41') if g else pin(src);q=SK(sk)() if sk else None;sheet.append((src,a,b,g))
            if not g:print(f'{src:24}',' '.join(f'{z} {d:.0f}' for d,z in I.near(b)))
            o.append(dict(n=nm,b=src in BEST,s=I.url(a),w=a.width,h=a.height,l=I.url(b),g=g,**(dict(q=I.url(q),qw=q.width,qh=q.height) if q else {})))
        out.append(dict(k=k,n=n,r=t,o=o))
    if len(sys.argv)>1:
        W=Image.new('RGB',(10*150,2*330),'#b98042');d=ImageDraw.Draw(W)
        for i,(nm,a,b,g) in enumerate(sheet):
            x,y=i%10*150,i//10*330;d.text((x+4,y+2),nm,fill='#000');z=4 if g else 3;q=a.resize((a.width*z,a.height*z),0);W.paste(q,(x+4,y+16),q)
            if g:continue
            q=b.resize((72,144),0);W.paste(q,(x+74,y+16),q)
            for j,c in enumerate(('#b98042','#6b4a5e','#3f3868')):d.rectangle((x+j*48,y+180,x+j*48+48,y+240),fill=c);q=b.resize((18,36),0);W.paste(q,(x+j*48+15,y+192),q)
        W.save(sys.argv[1])
    open(RT+'/labs/backlog-pin-designs/index.html','w').write(open(H+'/takes.html').read().replace('__DATA__',json.dumps(out,ensure_ascii=False)))
