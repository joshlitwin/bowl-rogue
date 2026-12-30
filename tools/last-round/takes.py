#!/usr/bin/env python3
# The last PixelLab round (29 December): eight plain or look-alike pins and four gear pieces, made into game sizes the way tools/backlog-pins/pixellab_takes.py
# does it, and the picks page labs/last-round-designs/, each take beside today's art.   python3 tools/last-round/takes.py [SHEET.png]
import sys,os,json
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');sys.path[:0]=[RT+'/tools/new-pins']
import takes as T
from PIL import Image,ImageDraw
I=T.I;R=T.R;S=T.S;C=I.C;r=I.ramp;PL=RT+'/assets/pixellab/last-round'
def red(n):return Image.open(PL+'/reduced/'+n+'.png').convert('RGBA')
S.load=lambda n:T._l(n) if '/' in n else red(n)
S.OUT=PL+'/sprites';os.makedirs(S.OUT+'/r2',exist_ok=True)
# Lane sprites by hand, as every PixelLab pin needed: a clean body, then seven columns inside the outline (x 1-7), row by row
PNK=r('c85a7c e07c9a f49cb4 ffbccc ffdce4');VEL=r('4a0610 6a0a18 8c1022 b02034 d85060');MID=r('140a34 20104a 2e1a66 46309a 7a68c8');CRM=r('b4a47c d4c49a f2e2b8 fbf0d4 fffaea');POD=r('123c12 1c541a 286c24 3e8a34 74b85c')
PLM=r('4a2a40 603a52 7a4c68 946880 b890a4');BRK=r('7a2c18 983a20 b84c2c d06844 e89474');ROY=r('5c0610 80081a a80c20 c82c38 e86068');EMR=r('123c1c 1a5228 266a34 3c8648 78b078');TAX=r('b87c00 dca000 ffc40c ffd848 fff0a0')
SCA=r('7a0a0a a01010 d01818 ee3c30 ff8a70');TEL=r('2c5c5c 3c7674 549490 74b0a8 a8d4cc');WAL=r('2c180c 40240f 583418 744824 9a6c40');NVY=r('101a40 182858 22366e 34508e 6480c0')
P=dict(w='ffffff',W='d4d8e4',k='1a100e',g='f8c83c',G='c88a1c',r='d81c24',R='8c0c14',y='ffe45c',Y='fff4b0',b='4aa8f0',s='f0b088',B='6a3a1e',p='e0506c',P='a02844',n='2e1a66',v='6a1a7a',V='4a0e58',e='9aa0a8',E='6a7078',c='f2e2b8',d='58606c',l='8ae83c',L='5cc020',D='1c541a',t='30a848',o='ff8a1c',x='2c50b8',m='7a4824',M='9a6438')
LANE={
 'piggy-face':(lambda x,y,l:C(PNK,l),{8:'.k...k.',9:'..ppp..',10:'.ppppp.',11:'.pPpPp.',12:'.ppppp.',13:'..ppp..'}),
 'piggy-bank':(lambda x,y,l:C(PNK,l),{2:'..k.k..',3:'..ppp..',7:'..ggg..',8:'.kkkkk.',11:'...w...',12:'..wgw..',13:'...w...'}),
 'encore-curtain':(lambda x,y,l:C(VEL,l),{6:'..ggg..',7:'...y...',8:'..yYy..',9:'..yYy..',10:'..yYy..',11:'.yYYYy.',12:'.yYYYy.',13:'.yYYYy.',14:'.yYYYy.',15:'.yyyyy.'}),
 'encore-microphone':(lambda x,y,l:C(MID,l),{1:'..eWe..',2:'..WeE..',3:'..eEe..',4:'...g...',5:'...g...',9:'...g...',10:'.ggggg.',11:'..ggg..',12:'..g.g..'}),
 'twin-cherries':(lambda x,y,l:C(CRM,l),{6:'...tt..',7:'..tttt.',8:'..t.t..',9:'.t...t.',10:'.t...t.',11:'rr...rr',12:'rwr.rwr',13:'rrr.rrr',14:'rR...rR'}),
 'twin-peas':(lambda x,y,l:C(POD,l),{6:'..DDD..',7:'..lll..',8:'.lYlll.',9:'.llllL.',10:'..LLL..',11:'..lll..',12:'.lYlll.',13:'.llllL.',14:'..LLL..'}),
 'open-door':(lambda x,y,l:C(PLM,l),{7:'.kkkkk.',8:'.kYYkww',9:'.kYYkwW',10:'.kYYkwW',11:'.kYYkgW',12:'.kYYkwW',13:'.kYYkwW',14:'.kyykww',15:'.kyyk..'}),
 'open-window':(lambda x,y,l:C(BRK,l),{8:'wwwwwww',9:'WwbbbwW',10:'WwbbbwW',11:'WwbwwwW',12:'WwbbbwW',13:'wwwwwww'}),
 'king-ermine':(lambda x,y,l:C(ROY,l),{1:'..grg..',2:'..ggg..',3:'..sss..',4:'...B...',5:'...B...',6:'..www..',7:'.wwwww.',8:'..wkw..',9:'..www..',10:'..kww..',11:'..www..',12:'..wwk..',13:'..www..',14:'..wkw..',15:'..www..'}),
 'king-card':(lambda x,y,l:C(EMR,l),{1:'..g.g..',2:'..ggg..',3:'..sss..',4:'...w...',5:'...w...',6:'..www..',7:'..www..',8:'g..g..g',9:'.g.g.g.',10:'g..g..g',11:'.g.g.g.',12:'g..g..g',13:'.g.g.g.',14:'...g...',15:'...g...'}),
 'fare-taxi':(lambda x,y,l:C(TAX,l),{1:'..www..',10:'wkwkwkw',11:'kwkwkwk',12:'wkwkwkw'}),
 'fare-streetcar':(lambda x,y,l:C(CRM,l) if y<8 else C(SCA,l),{7:'.dd.dd.',8:'.dd.dd.',9:'ccccccc',11:'..yYy..',12:'..YwY..',13:'..yYy..',15:'.ccccc.'}),
 'spare-purse':(lambda x,y,l:C(TEL,l),{4:'...g...',5:'...g...',6:'..gYg..',7:'.ggYgg.',8:'gGGGGGg',9:'gG...Gg',10:'g.....g'}),
 'spare-gumball':(lambda x,y,l:C(SCA,l),{7:'.WWWWW.',8:'WwWWWWW',9:'WbrWgrW',10:'rgbtrbg',11:'tbrgbtr',12:'grtbgrb',13:'.rbgtr.',15:'..WkW..'}),
 'plate-offering':(lambda x,y,l:C(WAL,l),{8:'..MMM..',9:'.MmmmM.',10:'MmvvvmM',11:'MvvvvVM',12:'MvvvvVM',13:'MmvvVmM',14:'.MmmmM.',15:'..MMM..'}),
 'plate-china':(lambda x,y,l:C(NVY,l),{4:'...w...',8:'..www..',9:'.wxwxw.',10:'wxwwwxw',11:'wwwwwww',12:'wxwwwxw',13:'wwwwwww',14:'.wxwxw.',15:'..www..'})}
def pin(n):
    R.make(n,n);a,b=(Image.open(f'{S.OUT}/r2/{n}-{z}.png').convert('RGBA') for z in('shop','l9'))
    f,rows=LANE[n];b=T.grid(T.body(b,f),rows,**P);b.save(f'{S.OUT}/r2/{n}-l9.png')
    x=f'{S.OUT}/r2/{n}-l12.png'
    if os.path.exists(x):os.remove(x)
    return a,b
def today(k):
    q=Image.open(PL+'/today/'+k+'.png').convert('RGBA');return q.crop(q.getbbox())
SET=[('dwood','Piggy bank','While it stands, crossings cost nothing and it takes their value. Today it doesn’t look like a pig.',[('Pig face','piggy-face'),('China piggy bank','piggy-bank')]),
 ('encore','Encore','Today it is a plain purple pin with a cord.',[('Theatre curtain','encore-curtain'),('Stage microphone','encore-microphone')]),
 ('twin','Twin','It comes back worth half the best pin that fell with it. Today it is one cherry.',[('Two cherries','twin-cherries'),('Two peas in a pod','twin-peas')]),
 ('openf','Open frame','Its animation is a door opening, but today’s pin doesn’t show one.',[('Open door','open-door'),('Open window','open-window')]),
 ('king','Kingpin','Today it is a plain green pin with a crown.',[('King in ermine','king-ermine'),('Playing card king','king-card')]),
 ('toll','Fare','Pays you when it is knocked down in the front row. One of three pins with a coin on the belly.',[('Taxi','fare-taxi'),('Red streetcar','fare-streetcar')]),
 ('spare','Spare change','The second pin with a coin on the belly.',[('Coin purse','spare-purse'),('Gumball machine','spare-gumball')]),
 ('plate','Collection plate','The third pin with a coin on the belly. It collects the value of pins that fall next to it.',[('Offering plate','plate-offering'),('China plate','plate-china')]),
 ('g-trade','Trade places','Gear you use on the lane. Two pins swap spots.',[('Circling arrows','trade-arrows'),('Crossed pins','trade-crossed'),('Seesaw','trade-seesaw'),('Turntable','trade-turntable')]),
 ('g-rerack','Rerack','Gear you use on the lane.',[('Rack, front on','rerack-frame'),('Pinsetter claw','rerack-claw'),('Lever machine','rerack-lever'),('Rack from above','rerack-triangle')]),
 ('g-heater','Coin heater','Gear you use on the lane.',[('Chrome heater','heater-chrome'),('Pot belly stove','heater-stove'),('Copper dish','heater-dish'),('Retro heater','heater-retro')]),
 ('g-rain','Rain check','Gear that sends a boss away.',[('Red umbrella','rain-umbrella'),('Striped umbrella','rain-striped'),('Closed, with ticket','rain-closed'),('Ticket stub','rain-ticket')])]
BEST={'piggy-face','encore-curtain','twin-cherries','open-door','king-ermine','fare-taxi','spare-gumball','plate-china','trade-arrows','rerack-frame','heater-retro','rain-striped'}
if __name__=='__main__':
    out=[];sheet=[]
    for k,n,t,L in SET:
        g=k[:2]=='g-';now=today(k);o=[]
        for nm,src in L:
            a,b=(red(src),)*2 if g else pin(src);sheet.append((src,a,b,g))
            if not g:print(f'{src:20}',' '.join(f'{z} {d:.0f}' for d,z in I.near(b)))
            o.append(dict(n=nm,b=src in BEST,s=I.url(a),w=a.width,h=a.height,l=I.url(b)))
        out.append(dict(k=k,n=n,r=t,g=g,q=I.url(now),qw=now.width,qh=now.height,o=o))
    if len(sys.argv)>1:
        W=Image.new('RGB',(8*180,4*200),'#b98042')
        for i,(nm,a,b,g) in enumerate(sheet):
            x,y=i%8*180,i//8*200;q=a.resize((a.width*4,a.height*4),0);W.paste(q,(x+2,y+8),q)
            if g:continue
            q=b.resize((72,144),0);W.paste(q,(x+104,y+4),q);q=b.resize((18,36),0);W.paste(q,(x+130,y+156),q)
        W.save(sys.argv[1])
    os.makedirs(RT+'/labs/last-round-designs',exist_ok=True)
    open(RT+'/labs/last-round-designs/index.html','w').write(open(H+'/page.html').read().replace('__DATA__',json.dumps(out,ensure_ascii=False)))
