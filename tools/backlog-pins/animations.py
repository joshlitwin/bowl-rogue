#!/usr/bin/env python3
"""The seven new pieces' animation round (27 December): builds labs/backlog-pin-animations/ from the new pins' own page (tools/new-pins/animations.html). The clips are the lab playing
real balls: OUT=labs/backlog-pin-animations/clips node tools/pin-demos/film.js picket,captain,leadoff,early,banner,lastcall, then OUT=... node tools/backlog-pins/film-pay.js
usage: python3 tools/backlog-pins/animations.py"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import pixellab_takes as K,pixellab_picked as P
from PIL import Image
lane=lambda n:K.I.url(Image.open(f'{K.S.OUT}/r2/{n}-l9.png').convert('RGBA'))
one=lambda k,n,r,**o:dict(k=k,n=n,r=r,s=lane(P.PICK[k][0]) if k in P.PICK else '',v=[['clips/'+k+'.mp4','']],**o)
D=[one('leadoff','Leadoff','It swings its own bat, and the points come to it.'),
 one('early','Early bird','Once a game, with the opening rack. It flies in, tugs up a worm, and lands as the pin.')]   # round 2; round 1 had all seven
s=open(H+'/../new-pins/animations.html').read()
F=re.search(r'@font-face.*(?=\n)',open(H+'/takes.html').read()).group(0)
s,n=re.subn(r'<link href="https://fonts[^>]*><style>','<style>'+F.replace('\\','\\\\'),s);assert n==1
for a,b in (('New pin animations · Temperance Lanes','Animations for the new pieces · Temperance Lanes'),('tl-new-pin-animations-1','tl-backlog-pin-animations-2'),("['New pin animations']","['Backlog pin animations, round 2']"),('__DATA__',json.dumps(D,ensure_ascii=False))):
    assert s.count(a)==1,a;s=s.replace(a,b)
open(H+'/../../labs/backlog-pin-animations/index.html','w').write(s)
