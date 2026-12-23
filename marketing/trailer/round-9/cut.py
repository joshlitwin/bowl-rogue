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
CUT=[ # every cut is on the band's beat: 14 frames a beat, 56 a bar
     ('g16f5',34,90,SCORE),('g1f2',28,84,SCORE),                  # bars 1, 2
     ('g1f3',126,168,DOUBLE),('g1f4',36,106,DOUBLE),              # 3, 4
     ('shop7',4,60,["Between games, you","buy *special pins*."]), # 5: Encore bought ...
     # Doubles' dice in this one shot only (Josh, 22 December, 23:32: they pull focus)
     ('foul',119,161,OWN),('g9f5',134,176,OWN),('g14f3',114,142,OWN),   # 6, 7: Foul line's gold; Lantern and Twin; Burner and Arrow
     ('g15f7',24,192,OWN),                                        # to 10: ... and Encore paying off: Bomb, then roses
     ('g17f8',122,206,UP),                                        # 11, 12: Foul line again, game 17 won
     ('g18f9',40,222,CAN),('champ',14,98,CAN),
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
import json;json.dump([c[:3] for c in CUT],open('/tmp/r8/cut9.json','w'))
for d,a,b,l in CUT:
    base=band(l);print(f'{n/30:5.1f}s {d} {" ".join(l)}')
    for i in range(a,b):
        g=cv2.imread(f'{F}/{d}/f{i:04d}.jpg');base[Y:,X:X+GW]=cv2.resize(g,(GW,GH),interpolation=cv2.INTER_AREA)
        ff.stdin.write(base.tobytes());n+=1
ff.stdin.close();ff.wait();print(f'{n/30:.1f}s')
