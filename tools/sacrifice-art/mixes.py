#!/usr/bin/env python3
"""Main event with other pins on the same ball (31 December, 22:46: "show me a few animations where Main event happens alongside some other pins"). Each mix filmed twice: the game as it is, and with
gentler lights whenever the ball sets off anything else. usage: python3 tools/sacrifice-art/mixes.py --copy DIR   (a copy of the game with the gentler lights)   |   --page"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..')
OLD="const calm=g.fxBusy||g.fx.some(q=>q!==f&&FXSHOW.includes(q.k));";NEW="const calm=f.calm||g.fxBusy||g.fx.some(q=>q!==f&&FXSHOW.includes(q.k));"
END="  g.fx=g.fx.filter(f=>!out.has(f));}\nfunction pinPose";MARK="  g.fx=g.fx.filter(f=>!out.has(f));for(const f of g.fx)if(f.k==='mainev'&&!before.has(f))f.calm=kinds.size>1;}   // gentler lights for the whole spotlight when the ball sets off anything else\nfunction pinPose"
if '--copy' in sys.argv:
    D=sys.argv[sys.argv.index('--copy')+1];s=open(RT+'/labs/first-run-guide/index.html',encoding='utf8').read()
    for a,b in((OLD,NEW),(END,MARK)):assert s.count(a)==1,a;s=s.replace(a,b)
    for base in('','labs/','labs/first-run-guide/'):
        os.makedirs(D+'/'+base,exist_ok=True)
        for n in os.listdir(RT+'/'+base):
            if base+n in('labs','.git','labs/first-run-guide','labs/first-run-guide/index.html') or os.path.lexists(D+'/'+base+n):continue
            os.symlink(RT+'/'+base+n,D+'/'+base+n)
    open(D+'/labs/first-run-guide/index.html','w',encoding='utf8').write(s)
if '--page' in sys.argv:
    M=[('coach','With Coach','Coach falls on the same ball and blows its whistle while the spotlight is on.'),('encore','With Encore','Encore throws its roses first, then the spotlight comes on.'),('burner','With Burner','Burner sets fire to the pins next to it.'),
     ('forfeit','With Forfeit','Forfeit’s flag and wave go first, then the spotlight.'),('busy','The busiest one','Encore, Coach, Burner and Short-handed, all on one ball.')]
    D=[dict(k=k,n=n,r=r,s='',v=[['clips/'+k+'-now.mp4','As it is now'],['clips/'+k+'-gentler.mp4','Gentler lights']]) for k,n,r in M]
    s=open(RT+'/tools/new-pins/animations.html',encoding='utf8').read();F=re.search(r'@font-face.*?(?=\n)',open(RT+'/tools/last-round/page.html',encoding='utf8').read()).group(0)
    s,n=re.subn(r'<link href="https://fonts[^>]*><style>',lambda m:'<style>'+F,s);assert n==1
    for a,b in(('New pin animations · Temperance Lanes','Main event with other pins · Temperance Lanes'),('tl-new-pin-animations-1','tl-main-event-mixes-1'),("['New pin animations']","['Main event with other pins']"),("VN=['Yes','Maybe','No']","VN=['As it is now','Gentler lights','Neither']"),('__DATA__',json.dumps(D,ensure_ascii=False)),
      ('</style>','.v.two{flex:1 1 0;flex-direction:column;gap:6px;align-items:center}.v.two figure{flex:1 1 0;width:100%;flex-direction:row;gap:10px;justify-content:center;align-items:center}.v.two video{width:auto;height:100%;max-width:none}.v.two figcaption{width:64px;padding:0;font-size:15px;line-height:1.2}textarea{flex:0 0 52px}</style>')):
        assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
    os.makedirs(RT+'/labs/main-event-mixes/clips',exist_ok=True);open(RT+'/labs/main-event-mixes/index.html','w',encoding='utf8').write(s)
