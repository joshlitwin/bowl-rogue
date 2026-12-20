# Stand a whole-machine picture on a counter in the prize counter screen, on one pixel grid.
# usage: python3 whole-inplace.py <machine.png> <outPrefix>   (writes <outPrefix>-390.png and -360.png)
import sys
from PIL import Image, ImageDraw
ROOT='/Users/joshualitwin/Developer/game_lab/bowl-rogue/assets/pixellab/machine/mocks/'
# machine area in today's screenshots (device px, DPR 2): x0,y0,x1,y1
AREA={390:(40,236,740,990),360:(40,182,680,838)}
src=Image.open(sys.argv[1]).convert('RGBA'); m=src.crop(src.getbbox())
bw,bh=m.size
for w,(x0,y0,x1,y1) in AREA.items():
    im=Image.open(f'{ROOT}today-{w}-screen.png').convert('RGBA')
    panel=im.getpixel((x0+6,y0+20))
    W,H=x1-x0,y1-y0
    CT=6  # counter height in art px
    s=max(k for k in range(1,12) if bw*k<=W-24 and (bh+CT-1)*k<=H-8)
    aw,ah=W//s,H//s  # art grid
    art=Image.new('RGBA',(aw,ah),panel)
    d=ImageDraw.Draw(art)
    cy=ah-CT  # counter top row
    d.rectangle([0,4,aw-1,cy-1],fill=(35,24,18,255))          # back wall
    for x in range(6,aw,14): d.line([x,4,x,cy-1],fill=(41,29,22,255))  # panelling
    d.line([0,4,aw-1,4],fill=(28,18,13,255))
    d.rectangle([0,cy,aw-1,ah-1],fill=(138,90,50,255))        # counter
    d.line([0,cy,aw-1,cy],fill=(42,22,14,255))
    d.line([0,cy+1,aw-1,cy+1],fill=(201,143,82,255))
    d.line([0,ah-2,aw-1,ah-1],fill=(90,52,32,255)); d.line([0,ah-1,aw-1,ah-1],fill=(42,22,14,255))
    # shadow under the machine
    mx=(aw-bw)//2; my=cy+2-bh
    d.rectangle([mx+2,cy+2,mx+bw-3,cy+2],fill=(90,52,32,255))
    art.alpha_composite(m,(mx,my))
    big=art.resize((aw*s,ah*s),Image.NEAREST)
    ox=x0+(W-aw*s)//2; oy=y0+(H-ah*s)
    im.paste(panel,(x0,y0,x1,y1)); im.alpha_composite(big,(ox,oy))
    im.convert('RGB').save(f'{sys.argv[2]}-{w}.png')
    print(w,'scale',s,'device px per art px (',s/2,'css)')
