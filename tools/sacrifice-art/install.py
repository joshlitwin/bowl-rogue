#!/usr/bin/env python3
"""Puts Josh's picks from labs/sacrifice-designs/ in the game (31 December, 17:55): the Spotlight and Bench pictures, and the Main event and Short-handed animations from fx.js. Safe to run again.
Coach's effects are in since his Yes at 19:50, and its look is COACH below (coach3.py draws it).
usage: python3 tools/sacrifice-art/install.py, then node tools/version-stamp.js"""
import json,os,re
COACH='tracksuit-moustache'
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');GP=RT+'/labs/first-run-guide/index.html';s=open(GP,encoding='utf8').read()
def gear(n):
    p=[];q=[]
    for r,g,b,a in Image.open(f'{RT}/assets/pixellab/sacrifice/reduced/{n}.png').convert('RGBA').getdata():
        if a<128:q.append(-1);continue
        h='#%02x%02x%02x'%(r,g,b)
        if h not in p:p.append(h)
        q.append(p.index(h))
    return{'w':32,'h':32,'p':p,'s':q}
A,Z='/*GEAR-31DEC*/','/*GEAR-31DEC-END*/';i,j=s.index(A),s.index(Z)
s=s[:i]+A+'Object.assign(PLG,'+json.dumps({'event':gear('event-spot'),'shorthand':gear('short-bench')},separators=(',',':'))+');'+s[j:]
CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
def pin(z):
    im=Image.open(f'{RT}/assets/pixellab/sacrifice/sprites/r2/{COACH}-{z}.png').convert('RGBA');pal=[];d=''
    for r,g,b,a in im.getdata():
        h='%02x%02x%02x'%(r,g,b)
        if a<40:d+='0';continue
        if h not in pal:pal.append(h)
        d+=CH[pal.index(h)+1]
    return{'w':im.width,'h':im.height,'p':pal,'d':d}
i=s.index('window.PINART=')+14;P,z=json.JSONDecoder().raw_decode(s,i);P['coach']={'shop':pin('shop'),'l9':pin('l9'),'bhw':P['captain']['bhw']};s=s[:i]+json.dumps(P,separators=(',',':'),ensure_ascii=False)+s[z:]
def sub(a,b):
    global s
    if b in s:return
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
sub("notes.push('Short-handed +'+n);paid.push({k:'crowd',p:L[0],n,pins:L});","notes.push('Short-handed +'+n);paid.push({k:'crowd',p:L[0],n,pins:L,rk:'shorthand'});")
sub("notes.push('Main event +'+n);paid.push({k:'crowd',p:b.src,n,pins:[]});","notes.push('Main event +'+n);paid.push({k:'crowd',p:b.src,n,pins:[],rk:'event'});")
sub("nbMoments(leftB,st,r);\n","nbMoments(leftB,st,r);sacMoments(fellB,leftB,st,r);\n")
sub("  g.fx=g.fx.filter(f=>!out.has(f));}\nfunction pinPose","  g.fx=g.fx.filter(f=>!out.has(f));for(const f of g.fx)if(f.k==='mainev'&&!before.has(f))f.calm=kinds.size>1;}   // Main event's lights stay gentle for its whole length when the ball sets off anything else\nfunction pinPose")
B,E='/*SAC-FX*/','/*SAC-FX-END*/';fx=B+'\n'+open(H+'/fx.js',encoding='utf8').read().rstrip()+'\n'+E
if B in s:s=s[:s.index(B)]+fx+s[s.index(E)+len(E):]
else:
    j=s.index("Object.assign(PFXUND,{pennon(){}});");j=s.index('c.globalAlpha=1;}}});',j)+len('c.globalAlpha=1;}}});');s=s[:j]+'\n'+fx+s[j:]
open(GP,'w',encoding='utf8',newline='').write(s);print('in')
