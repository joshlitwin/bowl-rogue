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
D=[one('picket','Picket fence','A fence goes up behind the whole row, and each pin in it sprouts.',x=dict(q='Which fence?',o=[['Blue sky',lane('picket-a')],['Green lawn',lane('picket-b')],['Draw it again','']])),
 one('captain','Captain','The ship’s wheel turns, and a sailor’s cap lands on each plain pin.'),
 one('leadoff','Leadoff','A bat cracks a ball off the first pin you touched.'),
 one('early','Early bird','It flies back in, tugs up a worm, and lands as the pin.'),
 one('banner','Banner','It unrolls behind the pin, with a star for each boss beaten.'),
 one('lastcall','Last call','The night train crosses the lane and lights every standing pin.'),
 one('overkill','Overkill','On the pay card, the needle swings past the red and the coins drop.')]
s=open(H+'/../new-pins/animations.html').read()
F=re.search(r'@font-face.*(?=\n)',open(H+'/takes.html').read()).group(0)
s,n=re.subn(r'<link href="https://fonts[^>]*><style>','<style>'+F.replace('\\','\\\\'),s);assert n==1
for a,b in (('New pin animations · Temperance Lanes','Animations for the new pieces · Temperance Lanes'),('tl-new-pin-animations-1','tl-backlog-pin-animations-1'),("['New pin animations']","['Backlog pin animations, round 1']"),('__DATA__',json.dumps(D,ensure_ascii=False))):
    assert s.count(a)==1,a;s=s.replace(a,b)
open(H+'/../../labs/backlog-pin-animations/index.html','w').write(s)
