#!/usr/bin/env python3
"""A copy of the game with the three animations in fx.js and a PixelLab Coach, for filming (nothing here goes in the game before Josh's picks).
usage: python3 tools/sacrifice-art/lab.py DIR [coach look]     then SNAP=DIR OUT=... node tools/pin-demos/film.js coach,plain@event,plain@shorthand"""
import json,os,sys
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));RT=os.path.abspath(H+'/../..');D=sys.argv[1];LOOK=sys.argv[2] if len(sys.argv)>2 else 'cap-whistle'
CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
def enc(im):
    pal=[];d=''
    for r,g,b,a in im.convert('RGBA').getdata():
        if a<40:d+='0';continue
        h='%02x%02x%02x'%(r,g,b)
        if h not in pal:pal.append(h)
        d+=CH[pal.index(h)+1]
    return{'w':im.width,'h':im.height,'p':pal,'d':d}
s=open(RT+'/labs/first-run-guide/index.html',encoding='utf8').read()
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
i=s.index('window.PINART=')+14;P,z=json.JSONDecoder().raw_decode(s,i);S=RT+'/assets/pixellab/sacrifice/sprites/r2/'+LOOK
P['coach']={'shop':enc(Image.open(S+'-shop.png')),'l9':enc(Image.open(S+'-l9.png')),'bhw':P['coach']['bhw']};s=s[:i]+json.dumps(P,separators=(',',':'),ensure_ascii=False)+s[z:]
sub("notes.push('Short-handed +'+n);paid.push({k:'crowd',p:L[0],n,pins:L});","notes.push('Short-handed +'+n);paid.push({k:'crowd',p:L[0],n,pins:L,rk:'shorthand'});")
sub("notes.push('Main event +'+n);paid.push({k:'crowd',p:b.src,n,pins:[]});","notes.push('Main event +'+n);paid.push({k:'crowd',p:b.src,n,pins:[],rk:'event'});")
sub("nbMoments(leftB,st,r);\n","nbMoments(leftB,st,r);sacMoments(fellB,leftB,st,r);\n")
# after the last of the older drawing tables
fx=open(H+'/fx.js',encoding='utf8').read();j=s.index("Object.assign(PFXUND,{pennon(){}});");j=s.index('c.globalAlpha=1;}}});',j)+len('c.globalAlpha=1;}}});');s=s[:j]+'\n'+fx+s[j:]
os.makedirs(D+'/labs/first-run-guide',exist_ok=True)
for n in os.listdir(RT):
    if n not in('labs','.git') and not os.path.lexists(D+'/'+n):os.symlink(RT+'/'+n,D+'/'+n)
for n in os.listdir(RT+'/labs'):
    if n!='first-run-guide' and not os.path.lexists(D+'/labs/'+n):os.symlink(RT+'/labs/'+n,D+'/labs/'+n)
for n in os.listdir(RT+'/labs/first-run-guide'):
    if n!='index.html' and not os.path.lexists(D+'/labs/first-run-guide/'+n):os.symlink(RT+'/labs/first-run-guide/'+n,D+'/labs/first-run-guide/'+n)
open(D+'/labs/first-run-guide/index.html','w',encoding='utf8').write(s);print('copy in',D)
