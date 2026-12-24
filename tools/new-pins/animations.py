#!/usr/bin/env python3
# The new pins' animation round (24 December): builds labs/new-pin-animations/ from animations.html. The clips are the game's own "Watch it work" films (tools/pin-demos/film.js).
#   python3 tools/new-pins/animations.py
import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import refine as F,picked as K
P=F.Pin;I=F.I;W='../../assets/pin-demos/';C='clips/'
u=lambda k:I.url(K.PICK[k][0][1])
one=lambda k,n,r,**o:dict(k=k,n=n,r=r,s=u(k),v=[[W+k+'.mp4','']],**o)
D=[one('red','Red pin','The lamp’s beam finds the pin with the red signal, and its score is multiplied there.',x=dict(q='New name',o=[['Signal pin',''],['Stoplight pin',''],['Beacon pin','']])),
 one('push','Bulldozer pin','A bulldozer drives in and shoves the pins an extra row.',x=dict(q='New look, no stripes',o=[['Orange',I.url(F.pus_dozer(P(0)).im)],['Yellow',I.url(F.pus_yellow(P(0)).im)]])),
 one('regular','Snowball pin','A snowball rolls from where it fell, bigger each time.'),
 one('prospect','Prospect pin','A pickaxe cracks it open and the rare pin is inside.'),
 one('lockin','Lock-in pin','Padlocks shut on the pins it keeps for the next game.'),
 one('string','String pin','Its thread loops your best pin and yanks it down.'),
 one('house','House minimum pin','It deals a card to each low pin, and the card turns over on the new score.'),
 one('caddie','Caddie pin','It trots over and plants a flag by your best pin.'),
 dict(k='doubles',n='Doubles pin',r='No dice: a faint copy of the pin it doubles slides over to it.',c='the sliding copy',v=[[C+'doubles-copy.mp4','Sliding copy'],[W+'doubles.mp4','Dice, as now']]),
 dict(k='outline',n='Bonus outline',r='Pins that earn a bonus light up with a gold outline.',c='the outline',v=[[C+'outline-on.mp4','With outline'],[C+'outline-off.mp4','Without']]),
 dict(k='many',n='Many at once',r='Six of the new pins and Doubles on one ball. Easy enough to follow?',v=[[C+'many.mp4','']])]
open(F.T.RT+'/labs/new-pin-animations/index.html','w').write(open(F.T.H+'/animations.html').read().replace('__DATA__',json.dumps(D,ensure_ascii=False)))
