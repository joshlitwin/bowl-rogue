#!/usr/bin/env python3
# New pin designs, round 4 (24 December): a new name and look for Regular (no alcohol), and the Caddie's overalls polished. Drawn in code, no generations.
# Builds labs/new-pin-designs/ from refine.html.   python3 tools/new-pins/round4.py [SHEET.png]
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import refine as F
from PIL import Image,ImageDraw
I=F.I;C=F.C;hx=F.hx;ramp=F.ramp;Pin=F.Pin
SKIN=ramp('9a5a38 b87048 d89468 ecb48c fcd4b0');BLU=ramp('12265e 1a3a8a 2656c0 4a80e8 90b8ff');SNOW=ramp('8ea4c8 b0c4e0 d4e2f2 eef5fc ffffff');TEAL=I.TEAL;GRN=F.GRN;WHT=ramp('aaa49c c8c2b8 e6e0d4 f8f4ea ffffff');RED=I.RED;GOLD=I.GOLD
def stunt(p):   # a daredevil: white helmet with a red stripe, dark visor, blue suit with a white V and a gold star
    def f(x,y,l,u,v):
        c=abs(x-(p.w-1)/2)
        if v<.27:
            if p.big and 6<=y<=8:return hx('1c1a24') if y<8 or x>9 else hx('3c4458')
            if not p.big and y==3:return hx('1c1a24')
            return C(RED,min(l,2)) if c<(1.1 if p.big else .6) and y<(6 if p.big else 3) else C(WHT,l)
        if v<.33:return C(RED,l)
        if .36<v<.60 and abs(c-(.58-v)*(34 if p.big else 17))<(1.7 if p.big else .8):return C(WHT,l)
        if .84<v<.89:return C(GOLD,l)
        return C(BLU,l)
    p.fill(f)
    return p.rows(5,25,['...gg...','...gg...','gggggggg','.gggggg.','..gggg..','.gg..gg.','.g....g.'],g='ffd84c') if p.big else p.rows(3,11,['.g.','ggg','g.g'],g='ffd84c')
def boxer(p):   # headguard, bare chest, a gold title belt over blue trunks
    def f(x,y,l,u,v):
        if v<.27:
            if p.big and 5<=y<=8 and 7<=x<=10:return hx('2a160e') if y==6 and x in(7,10) else C(SKIN,l,1)
            if not p.big and y==3 and x==4:return C(SKIN,l,1)
            return C(BLU,l)
        if v<.54:return C(SKIN,l)
        if v<.68:return C(ramp('2a160e 3a2014 4a2a1a 5e3824 7a4c32'),l)
        return C(WHT,l) if abs(u)>.62 else C(BLU,l)
    p.fill(f)
    if p.big:return p.rows(5,21,['.gGGGGg.','gGGwwGGg','GGwrrwGG','GGwrrwGG','gGGwwGGg','.gGGGGg.'],g='b0741a',G='f8cc4c',w='fff0a8',r='d0282a')
    return p.rows(2,9,['GGGGG','GGrGG','.GGG.'],G='f8cc4c',r='d0282a')
def snow(p):   # a snowman: coal eyes and buttons, a carrot, a teal scarf with one tail
    def f(x,y,l,u,v):
        if .27<v<.37:return C(TEAL,l,1)
        return C(SNOW,l)
    p.fill(f)
    if p.big:return p.rows(6,4,['.k..k.','......','..oo..','..ooo.'],k='1c1a24',o='f28a20').rows(11,15,['ttt','tTt','ttt','tTt','ttt','t.t'],t='1f9a90',T='a4f0e0').rows(8,20,['kk','kk','..','..','..','kk','kk','..','..','..','kk','kk'],k='1c1a24')
    return p.rows(4,2,['o'],o='f28a20').rows(5,7,['tt','t.','t.'],t='1f9a90').rows(4,9,['k','.','k','.','k'],k='1c1a24')
def cap(p,x,y,l,v):   # green cap with a darker brim, a face under it
    if p.big:return C(GRN,l) if y<6 else GRN[0] if y==6 else C(SKIN,l) if y<15 else None
    return C(GRN,l) if y<3 else GRN[0] if y==3 else C(SKIN,l) if y<6 else None
def cad_neat(p):   # the white boiler suit: open collar, a zip, a chest bib, two pockets
    def f(x,y,l,u,v):
        return cap(p,x,y,l,v) or C(WHT,l)
    p.fill(f)
    if p.big:
        p.rows(5,15,['gg....gg','ggg..ggg','.ggggg..'],g='1e8a4c')
        for y in range(18,40):p.rows(9,y,['z'],z='b4aca0')
        return p.rows(3,21,['gggggggggggg']+['gGGGGGGGGGGg']*4+['gggggggggggg'],g='0e4a2a',G='1e8a4c').rows(2,31,['pppp......pppp','p............p'],p='aaa49c')
    return p.rows(3,6,['ggg'],g='1e8a4c').rows(2,9,['GGGGG','GGGGG'],G='1e8a4c')
def cad_straps(p):   # white dungarees over a green shirt, two straps with gold buttons
    def f(x,y,l,u,v):
        h=cap(p,x,y,l,v)
        if h:return h
        if v<.38:return C(GRN,l)
        c=abs(x-(p.w-1)/2)
        if v<.56:return C(WHT,l) if (3<=c<5 if p.big else c==2) else C(GRN,l)
        return C(WHT,l) if v>.70 or abs(u)<.72 else C(GRN,l)
    p.fill(f)
    if p.big:return p.rows(4,23,['gg......gg','gg......gg'],g='f8cc4c').rows(5,26,['pppppppp','p......p','p......p','p......p','.pppppp.'],p='aaa49c')
    return p.rows(2,10,['g...g'],g='f8cc4c')
def cad_towel(p):   # the boiler suit with a striped towel over one shoulder
    def f(x,y,l,u,v):return cap(p,x,y,l,v) or C(WHT,l)
    p.fill(f)
    if p.big:
        p.rows(5,15,['gg....gg','ggg..ggg'],g='1e8a4c')
        for y in range(18,40):p.rows(8,y,['z'],z='b4aca0')
        return p.rows(10,17,['GGG...','GGGG..','GGGGG.','wwwwww','GGGGGG','GGGGGG','wwwwww','GGGGGG','GGGGGG','wwwwww','GGGGGG','GGGGGG','wwwwww','G.G.G.'],G='1e8a4c',w='ffffff')
    return p.rows(3,6,['ggg'],g='1e8a4c').rows(5,7,['GG.','GGG','www','GGG','www','GGG'],G='1e8a4c',w='ffffff')
SET=[('regular','A new name for Regular',('Stand-in',None),[('Stunt pin',stunt),('Boxer pin',boxer),('Snowball pin',snow)]),
 ('caddie','Caddie',('Last round',F.cad_overalls),[('Neat overalls',cad_neat),('Dungarees',cad_straps),('Towel on the shoulder',cad_towel)])]
BEST={'Stunt pin','Dungarees'}
if __name__=='__main__':
    D=[];sheet=[]
    for k,n,(ln,lf),L in SET:
        a,b=(lf(Pin(1)).im,lf(Pin(0)).im) if lf else (I.img(I.LAB[k]['shop']),I.img(I.LAB[k]['l9']));o=[(ln,a,b)];sheet.append((ln,a,b))
        for nm,f in L:
            a,b=f(Pin(1)).im,f(Pin(0)).im;o.append((nm,a,b));sheet.append((nm,a,b));print(f'{nm:22}',' '.join(f'{q} {d:.0f}' for d,q in I.near(b)))
        D.append(dict(k=k,n=n,r=F.T.INFO[k][1],o=[dict(n=nm,b=nm in BEST,s=I.url(a),w=a.width,h=a.height,l=I.url(b)) for nm,a,b in o]))
    if len(sys.argv)>1:
        W=Image.new('RGB',(8*170,640),'#b98042');d=ImageDraw.Draw(W)
        for i,(nm,a,b) in enumerate(sheet):
            x=i*170
            for im,y,z in((a,18,8),(b,370,11)):q=im.resize((im.width*z,im.height*z),0);W.paste(q,(x+6,y),q)
            z=b.resize((18,36),0)
            for q,c in enumerate(('#6b4a5e','#3f3868')):d.rectangle((x+q*85,585,x+q*85+85,640),fill=c);W.paste(z,(x+q*85+34,594),z)
            d.text((x+6,3),nm,fill='#000')
        W.save(sys.argv[1])
    h=open(F.T.H+'/refine.html').read().replace('tl-new-pin-designs-3','tl-new-pin-designs-4').replace('New pin designs, round 3','New pin designs, round 4')
    open(F.T.RT+'/labs/new-pin-designs/index.html','w').write(h.replace('__DATA__',json.dumps(D)))
