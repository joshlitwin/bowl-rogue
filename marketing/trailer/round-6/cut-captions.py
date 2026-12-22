# The captioned trailer: the same real run (play.js, seed 7), whole phone screen, real speed, straight cuts.
# The words sit in a band above the phone screen. Nothing is drawn over the game.
import subprocess,os
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
F=os.environ.get('RAW','/tmp/r6/film2');OUT=os.environ.get('OUT','captioned.mp4');FONT=os.environ.get('FONT','/tmp/r5/fugaz.ttf')
W,H=1080,1920;GH=1656;GW=GH*1080//1920;X=(W-GW)//2;Y=H-GH
BG=(13,8,18);CREAM=(255,239,205);GOLD=(255,206,84)
# folder, first frame, last frame, caption (lines; *word* is gold)
DOUBLE=["The pins you miss *advance*","and are worth *double*."]
SIX=["Beat all *six bosses*","to win the run."]
CUT=[('g1f3',8,125,["It’s bowling,","with a *score to beat*."]),
     ('g1f3',125,156,DOUBLE),('g1f4',22,150,DOUBLE),
     ('shop3',0,64,["Between games, you","buy *special pins*."]),
     ('g5f3',22,122,["The *Bomb* takes the pins","beside it down too."]),
     ('g18f5',44,172,["In the last game, the","score to beat is *990*."]),
     ('g18f8',4,128,["It’s the last frame","against the *last boss*."]),
     ('g18f8',128,222,SIX),('champ',30,72,SIX),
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
for d,a,b,l in CUT:
    base=band(l);print(f'{n/30:5.1f}s {d} {" ".join(l)}')
    for i in range(a,b):
        g=cv2.imread(f'{F}/{d}/f{i:04d}.jpg');base[Y:,X:X+GW]=cv2.resize(g,(GW,GH),interpolation=cv2.INTER_AREA)
        ff.stdin.write(base.tobytes());n+=1
ff.stdin.close();ff.wait();print(f'{n/30:.1f}s')
