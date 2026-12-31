#!/usr/bin/env python3
# Coach, Main event and Short-handed (31 December): PixelLab's looks made into game sizes the way tools/last-round/looks.py does it. Lane sprites are redrawn by hand.
# python3 tools/sacrifice-art/looks.py [SHEET.png]
import sys,os
ARGV=sys.argv;H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');sys.path[:0]=[RT+'/tools/last-round']
import looks as K
from PIL import Image
PL=K.PL=RT+'/assets/pixellab/sacrifice';K.S.OUT=PL+'/sprites';os.makedirs(K.S.OUT+'/r2',exist_ok=True)
r=K.r;C=K.C
CRM=r('b89a70 dcbc8c f2dcb0 fbeccc fffaea');ORG=r('a83c00 d45000 ff7a14 ff9a3c ffc890');GRN=r('0c4a30 11663e 179458 30b478 88e0b4');NVY=r('101a40 182858 24386e 34508e 6480c0');GRY=r('7a7c84 9698a0 b8bac2 d0d2da f0f2f8');RED=r('7a0a10 a01018 d8202c ee4840 ff9a88');SKN=r('b87850 dca070 fbcd9c fcdcb8 fff0dc');MUS=r('865008 a86a0c d09a1c e4b440 f8dc88')
K.P.update(S='c8d0dc',T='ffffff',H='6c7684',N='4a4038',O='eec939',F='fbcd9c',C='8a4a20',A='2453b0')
K.LANE.update({
 'whistle-cream':(lambda x,y,l:C(CRM,l),{5:'..rrr..',6:'.r...r.',7:'.r...r.',8:'..r.r..',9:'..TTTTS',10:'.TTSSHH',11:'.TSSHH.',12:'.NHHHN.',13:'..NNN..'}),
 'whistle-orange':(lambda x,y,l:C(ORG,l),{5:'..kkk..',6:'.k...k.',7:'.k...k.',8:'..k.k..',9:'..YYYYy',10:'.YYyygG',11:'.YyygG.',12:'.kGGGk.',13:'..kkk..'}),
 'tracksuit-green':(lambda x,y,l:C(SKN,l) if y<6 else C(GRN,l),{1:'..OOO..',2:'..OOO..',3:'...DDDD',6:'.OO.OO.',7:'O..O..O',8:'O..O..O',9:'O..O..O',10:'O..O..O',11:'O..O..O',12:'O..O..O',13:'O..O..O',14:'O..O..O',15:'.O.O.O.'}),
 'playbook-clip':(lambda x,y,l:C(NVY,l),{7:'..eWe..',8:'MMeeeMM',9:'MwwwwwM',10:'MrwrwbM',11:'MwrwbwM',12:'MrwrwbM',13:'MwwwwwM',14:'MMMMMMM'}),
 'cap-whistle':(lambda x,y,l:C(SKN,l) if y<6 else C(GRY,l),{1:'..rrr..',2:'..rrr..',3:'..rrrRR',6:'..r.r..',7:'.r...r.',8:'..r.r..',9:'..YYYYy',10:'.YYyygG',11:'.YyygG.',12:'.NGGGN.',13:'..NNN..'}),
 'cardigan':(lambda x,y,l:C(SKN,l) if y<6 else C(MUS,l),{1:'..wFw..',2:'..wFw..',3:'..www..',4:'..FFF..',6:'..FFF..',7:'...F...',8:'...C...',9:'...m...',10:'...C...',11:'...m...',12:'...C...',13:'...m...',14:'...C...'})})
COACH=[('Orange with a whistle','whistle-orange'),('Cream with a whistle','whistle-cream'),('Clipboard','playbook-clip'),('Green tracksuit','tracksuit-green'),('Cap and whistle','cap-whistle'),('Old coach','cardigan')]
GEAR=[('event','Main event','Your best pin that falls scores again for each pin that is out.',[('Spotlight','event-spot'),('Lit sign','event-marquee'),('Ring bell','event-bell')]),('shorthand','Short-handed','Every pin that falls scores more for each pin that is out.',[('Bench','short-bench'),('Lane with a gap','short-lane'),('Empty shoes','short-shoes')])]   # (name, file in reduced/)
BEST={'cap-whistle','event-spot','short-bench'}
CLIP=[('coach','Coach animation','It blows its whistle twice and walks off the lane. Pins that come back worth more jump up with a plus.'),
 ('event','Main event animation','The lights go down and a spotlight finds the best pin, which scores again.'),
 ('shorthand','Short-handed animation','The pins that are out stand beside the lane and throw a coin to each pin that fell.')]
def page(OUT='sacrifice-designs',KEY='tl-sacrifice-designs-1',TITLE='Coach, Main event and Short-handed',SETS=None,GEAR=GEAR,CLIP=CLIP,BEST=BEST,pin=None,ONLANE=None):
    pin=pin or K.pin;SETS=SETS or (('Coach',COACH[:3]),('Coach, three more',COACH[3:]))
    import json
    U=K.I.url;t,tl=(Image.open(f'{PL}/today/coach{z}.png').convert('RGBA') for z in('','-l9'));D=[]
    for j,(n,L) in enumerate(SETS):
        o=[]
        for nm,f in L:a,b=pin(f);o.append(dict(n=nm,b=f in BEST,s=U(a),w=a.width,h=a.height,l=U(b),**({'t':U(Image.open(f'{ONLANE}/{f}.png').convert('RGBA'))} if ONLANE else {})))
        D.append(dict(**({'qt':U(Image.open(ONLANE+'/today.png').convert('RGBA'))} if ONLANE else {}),k='coach'+str(j),n=n,r='Once it is out for the game, pins that fall come back worth more.',q=U(t),qw=t.width,qh=t.height,ql=U(tl),o=o))
    for k,n,r_,L in GEAR:
        if not L:continue
        q=Image.open(f'{PL}/today/{k}.png');D.append(dict(k=k,n=n,r=r_,g=1,q=U(q),qw=32,qh=32,o=[dict(n=nm,b=f in BEST,s=U(Image.open(f'{PL}/reduced/{f}.png').convert('RGBA')),w=32,h=32) for nm,f in L]))
    D+=[dict(k=k+'-clip',n=n,r=r_,m=k+'.mp4',o=[dict(n='Animation')]) for k,n,r_ in CLIP]
    h=open(K.H+'/page.html',encoding='utf8').read()
    def sub(a,b,n=1):
        nonlocal h
        assert h.count(a)==n,(h.count(a),a);h=h.replace(a,b)
    sub('tl-last-round-designs-1',KEY);sub('New looks, the last PixelLab round',TITLE,2)
    sub('__DATA__',json.dumps(D,ensure_ascii=False))
    sub("var l=d.o.filter(","if(d.m)return S[d.k+'|Animation']==v?v:'';var l=d.o.filter(")
    sub("return '<img alt=\"\" src=\"'+x.l+'\" width=\"18\" height=\"36\">'","return '<img alt=\"\" src=\"'+x.l+'\" width=\"18\" height=\"36\">'")
    sub("'<small>On the lane</small>'","'<img alt=\"Today on the lane\" src=\"'+d.ql+'\" width=\"18\" height=\"36\">'")
    sub("var d=D[i],sc=d.o.length>3?2:3;\n","var d=D[i],sc=d.o.length>3?2:3;\nif(d.m)h='<div class=\"hd\"><h1>'+d.n+'</h1><span>'+(i+1)+' of '+D.length+'</span></div><p class=\"r\">'+d.r+'</p><div class=\"vd\"><video muted loop playsinline autoplay src=\"clips/'+d.m+'\" aria-label=\"'+d.n+'\"></video></div><div class=\"g pv\" style=\"--n:3\">'+['Yes','Maybe','No'].map(function(v){return '<button data-k=\"'+d.k+'|Animation\" class=\"'+(S[d.k+'|Animation']==v?'on':'')+'\">'+v+'</button>'}).join('')+'</div><textarea data-n=\"'+d.k+'|note\" aria-label=\"Notes on '+d.n+'\" placeholder=\"Notes\">'+esc(S[d.k+'|note']||'')+'</textarea>';else{\n")
    i=h.index("h+=rw('pk'");e=h.index("</textarea>'}",i)+len("</textarea>'");h=h[:e]+'}'+h[e:]
    sub("A.innerHTML=h;","A.innerHTML=h;[].forEach.call(A.querySelectorAll('video'),function(v){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){v.controls=true})});")
    sub("small{font-size:12px",".vd{flex:0 1 auto;min-height:0;display:flex;justify-content:center;margin:8px 0}.vd video{image-rendering:pixelated;width:min(100%,50dvh);aspect-ratio:10/9;border-radius:8px;background:#0d0705}.pv{gap:8px;margin-bottom:10px}small{font-size:12px")
    if ONLANE:   # each one standing on the real lane, in place of the first plain chip
        sub("if(!d.g)['w','v','d'].forEach","if(d.qt)h+=rw('tl','<img alt=\"Today on the lane\" src=\"'+d.qt+'\">',function(x){return '<img alt=\"'+x.n+' on the lane\" src=\"'+x.t+'\">'},d);if(!d.g)(d.qt?['d']:['w','v','d']).forEach")
        sub('.vd{flex','.ln .c{height:39px!important}@media (max-height:640px){.ln.d{display:none!important}}.tl{gap:3px;margin:0 0 3px}.tl img{display:block;width:100%;height:auto;image-rendering:pixelated}.vd{flex')
    sub('1.75','2.5',3);sub('.gs{height:96px}','.gs{height:120px}')
    os.makedirs(RT+'/labs/'+OUT+'/clips',exist_ok=True);open(RT+'/labs/'+OUT+'/index.html','w',encoding='utf8').write(h);print(len(D),'cards')
if __name__=='__main__':
    sh=[]
    t=[Image.open(f'{PL}/today/coach{z}.png').convert('RGBA') for z in('','-l9')]
    for nm,n in COACH:
        a,b=K.pin(n);print(f'{n:18}',a.size,' '.join(f'{z} {d:.0f}' for d,z in K.I.near(b)));sh.append((a,b))
    if len(ARGV)>1 and ARGV[1][:2]!='--':
        S=Image.new('RGB',(7*170,330),'#b98042')
        for i,(a,b) in enumerate([t]+sh):
            x=i*170;q=a.resize((a.width*4,a.height*4),0);S.paste(q,(x+2,8),q);q=b.resize((72,144),0);S.paste(q,(x+92,8),q)
            for j,c in enumerate(('#b98042','#6b4a5e','#3f3868')):
                S.paste(c,(x+j*36,220,x+j*36+36,290));q=b.resize((18,36),0);S.paste(q,(x+9+j*36,236),q)
        S.save(ARGV[1])
    if '--page' in ARGV:page()
