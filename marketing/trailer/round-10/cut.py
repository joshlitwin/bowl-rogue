# The captioned trailer: real runs played by play.js (seed 4, all 18 games won; Foul line and game 17 from seed 21, which won all 18 too), whole phone screen, real speed, straight cuts.
# The words sit in a band above the phone screen. Nothing is drawn over the game.
import subprocess,os
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
F=os.environ.get('RAW','/tmp/r8/film');OUT=os.environ.get('OUT','captioned.mp4');FONT=os.environ.get('FONT','/tmp/r5/fugaz.ttf')
W,H=1080,1920;GH=1656;GW=GH*1080//1920;X=(W-GW)//2;Y=H-GH
BG=(13,8,18);CREAM=(255,239,205);GOLD=(255,206,84)
# folder, first frame, last frame, caption (lines; *word* is gold)
CAN=["Can you beat","all *six bosses*?"]
DOUBLE=["The pins you miss *advance*","and are worth *double*."]
UP=["The score to beat","keeps *going up*."]
SIX=["Beat all *six bosses*","to win."]
SCORE=["It’s bowling,","with a *score to beat*."]
OWN=["Every pin does","*something different*."]
# Josh, 23 December, 00:00: "Now there's too much bomb and some cuts are moving too quickly". So each big effect has one shot of its own, no shot is under 2.8 s, and a ball is shown
# from the throw to what it earns. Every cut is on the band's beat: 14 frames a beat, 56 a bar
CUT=[('g16f5',8,92,SCORE),      # the only Bomb
     ('g1f3',29,169,DOUBLE),('g1f4',24,108,DOUBLE),
     ('shop7',2,100,["Between games, you","buy *special pins*."]),   # Encore and Twin bought
     ('foul',49,161,OWN),      # Foul line's gold, and the only dice
     ('king',23,121,OWN),      # Kingpin: the whole rack bows
     ('g17f9',36,204,UP),      # Encore's roses win game 17
     ('end',44,226,CAN),('champ2',12,96,CAN),
     ('cover',0,112,["Play it *free*,","in your browser."])]
assert all((b-a)%14==0 for _,a,b,_ in CUT)
f=ImageFont.truetype(FONT,70)
def band(lines):
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);lh=86;y=(Y-lh*len(lines))//2+4
    for l in lines:
        parts=l.split('*');x=(W-sum(d.textlength(p,font=f) for p in parts))/2
        assert x>=40,(l,x)
        for i,p in enumerate(parts):
            d.text((x,y),p,font=f,fill=GOLD if i%2 else CREAM);x+=d.textlength(p,font=f)
        y+=lh
    return cv2.cvtColor(np.array(im),cv2.COLOR_RGB2BGR)
ff=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r 30 -i - -vf format=yuv420p -c:v libx264 -crf 19 -preset medium -movflags +faststart {OUT}',shell=True,stdin=subprocess.PIPE)
n=0
import json;json.dump([c[:3] for c in CUT],open('/tmp/r8/cut10.json','w'))
for d,a,b,l in CUT:
    base=band(l);print(f'{n/30:5.1f}s {d} {" ".join(l)}')
    for i in range(a,b):
        g=cv2.imread(f'{F}/{d}/f{i:04d}.jpg');base[Y:,X:X+GW]=cv2.resize(g,(GW,GH),interpolation=cv2.INTER_AREA)
        ff.stdin.write(base.tobytes());n+=1
ff.stdin.close();ff.wait();print(f'{n/30:.1f}s')
