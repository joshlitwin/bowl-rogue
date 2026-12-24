#!/usr/bin/env python3
# The new pins' animation round (24 December): builds labs/new-pin-animations/ from animations.html. The clips are the game's own "Watch it work" films (tools/pin-demos/film.js).
#   python3 tools/new-pins/animations.py
import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import refine as F,picked as K
P=F.Pin;I=F.I;W='../../assets/pin-demos/';C='clips/'
u=lambda k:I.url(K.PICK[k][0][1])
one=lambda k,n,r,**o:dict(k=k,n=n,r=r,s=u(k),v=[[W+k+'.mp4','']],**o)
# Round 1 settled the rest (docs/decisions/look-and-art.md, 24 December); this is what he asked to change
D=[one('caddie','Caddie pin','It trots over and hands your best pin a golf club, and that pin takes a swing.'),
 one('regular','Snowball pin','The snowball rolls to where the pin comes back, and the pin is inside.'),
 dict(k='many',n='Many at once',r='Last time, Doubles was copying the Beacon. Now you see Doubles, the copy goes into it, and it says x2.',v=[[C+'many.mp4','']])]
open(F.T.RT+'/labs/new-pin-animations/index.html','w').write(open(F.T.H+'/animations.html').read().replace('tl-new-pin-animations-1','tl-new-pin-animations-2').replace("['New pin animations']","['New pin animations, round 2']").replace('__DATA__',json.dumps(D,ensure_ascii=False)))
