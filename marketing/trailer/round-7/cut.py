# The captioned trailer: real runs played by play.js (seed 4, all 18 games won; Foul line from seed 21), whole phone screen, real speed, straight cuts.
# The words sit in a band above the phone screen. Nothing is drawn over the game.
import subprocess,os
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
F=os.environ.get('RAW','/tmp/r8/film');OUT=os.environ.get('OUT','captioned.mp4');FONT=os.environ.get('FONT','/tmp/r5/fugaz.ttf')
W,H=1080,1920;GH=1656;GW=GH*1080//1920;X=(W-GW)//2;Y=H-GH
BG=(13,8,18);CREAM=(255,239,205);GOLD=(255,206,84)
# folder, first frame, last frame, caption (lines; *word* is gold)
DOUBLE=["The pins you miss *advance*","and are worth *double*."]
UP=["The score to beat","keeps *going up*."]
SIX=["Beat all *six bosses*","to win."]
SCORE=["It’s bowling,","with a *score to beat*."]
OWN=["Every pin does","*something different*."]
CUT=[('g16f5',36,78,SCORE),                       # the Bomb, first thing
     ('g1f2',30,84,SCORE),('g1f3',128,172,DOUBLE),('g1f4',40,92,DOUBLE),
     ('shop7',4,64,["Between games, you","buy *special pins*."]),   # Encore bought ...
     ('foul',118,161,OWN),('g15f4',122,157,OWN),  # Foul line's gold and Doubles' dice; dice, Twin and Arrow
     ('g11f7',26,180,OWN),                        # ... and Encore paying off: Bomb, roses, dice, game won
     ('g18f7',44,155,UP),('g18f8',112,151,UP),('g18f9',38,140,UP),
     ('g18f9',140,222,SIX),('champ',8,78,SIX),
     ('cover',0,66,["It’s *free*, and it plays","in your browser."])]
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
import json;json.dump([c[:3] for c in CUT],open('/tmp/r8/cut.json','w'))
for d,a,b,l in CUT:
    base=band(l);print(f'{n/30:5.1f}s {d} {" ".join(l)}')
    for i in range(a,b):
        g=cv2.imread(f'{F}/{d}/f{i:04d}.jpg');base[Y:,X:X+GW]=cv2.resize(g,(GW,GH),interpolation=cv2.INTER_AREA)
        ff.stdin.write(base.tobytes());n+=1
ff.stdin.close();ff.wait();print(f'{n/30:.1f}s')
