#!/usr/bin/env python3
"""Round 6 art into the game (Josh's picks, 17 December 16:07): the Mop bucket on the lane (bucketSpr) becomes the yellow bucket with a wringer (h-00),
and Duckpin's little pins (duckSpr) the sky blue one (h-06, 7x11), both drawn from packed data at today's lane size. Arrow q-08 goes in through
round2.py. Safe to run again.
usage: python3 tools/pin-facelift/r6-ship.py   (reads assets/pixellab/round6-art/data.json from r6-data.py)
"""
import json, os, re, io, base64
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..'); GAME = os.path.join(ROOT, 'labs/archive/grown-pins/index.html')
D = json.load(open(os.path.join(ROOT, 'assets/pixellab/round6-art/data.json')))
s = open(GAME).read()
def packed(u):   # palette and one index per pixel (-1 clear)
    im = Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'); pal = []; px = []
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = im.getpixel((x, y))
            if a < 128: px.append(-1); continue
            h = '#%02x%02x%02x' % (r, g, b)
            if h not in pal: pal.append(h)
            px.append(pal.index(h))
    return im, json.dumps({'w': im.width, 'h': im.height, 'p': pal, 's': px}, separators=(',', ':'))
DRAW = (",c=document.createElement('canvas');c.width=S.w;c.height=S.h;const q=c.getContext('2d');"
        "S.s.forEach((k,i)=>{if(k<0)return;q.fillStyle=S.p[k];q.fillRect(i%S.w,Math.floor(i/S.w),1,1);});return c;})());}")
for var, fn, pick, note in [('BUCKETS', 'bucketSpr', D['bucket']['h-00'], 'the Mop bucket on the lane: PixelLab, round 6 art (Josh, 17 December 16:07)'),
                            ('DUCKS', 'duckSpr', D['ducks']['h-06'], "Duckpin's little pin: PixelLab, round 6 art (Josh, 17 December 16:07)")]:
    im, sp = packed(pick['lane'])
    code = f"let {var}=null;function {fn}(){{return {var}||({var}=(()=>{{const S={sp}{DRAW}   // {note}"
    s, n = re.subn(r"let " + var + r"=null;function " + fn + r"\(\)\{[^\n]*\n", lambda m: code + '\n', s, count=1)
    assert n == 1, fn
    print(fn, im.width, 'x', im.height)
a = "B=bucketSpr();px(c,X-7,Y+1,15,1,'#3b1f12')"   # the shadow under it follows the new width (16, was 13)
if a in s: s = s.replace(a, "B=bucketSpr();px(c,X-Math.ceil(B.width/2),Y+1,B.width+1,1,'#3b1f12')")
open(GAME, 'w').write(s)
