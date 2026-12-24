#!/usr/bin/env python3
# The new pins' animation round (24 December): builds labs/new-pin-animations/ from animations.html. The clips are the game's own "Watch it work" films (tools/pin-demos/film.js).
#   python3 tools/new-pins/animations.py
import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import refine as F,picked as K
P=F.Pin;I=F.I;W='../../assets/pin-demos/';C='clips/'
u=lambda k:I.url(K.PICK[k][0][1])
one=lambda k,n,r,**o:dict(k=k,n=n,r=r,s=u(k),v=[[W+k+'.mp4','']],**o)
# Rounds 1 and 2 settled the rest (docs/decisions/look-and-art.md, 24 December); this is what he asked to change
D=[one('regular','Snowball pin','A short roll into the spot where the pin comes back.'),
 dict(k='many-biggest',n='Biggest bonus only',r='Many at once: the biggest bonus animates, and the rest get an outline and a number.',v=[[C+'many-biggest.mp4','']]),
 dict(k='many-outlines',n='Outlines only',r='Many at once: no animations, just an outline and a number for each.',v=[[C+'many-outlines.mp4','']])]
open(F.T.RT+'/labs/new-pin-animations/index.html','w').write(open(F.T.H+'/animations.html').read().replace('tl-new-pin-animations-1','tl-new-pin-animations-3').replace("['New pin animations']","['New pin animations, round 3']").replace('__DATA__',json.dumps(D,ensure_ascii=False)))
