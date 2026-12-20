#!/usr/bin/env python3
"""Round 5 art into the game (Josh's picks, 17 December 14:01): Gutter guard's picture (ART.gear.guard) becomes the red rail on a lane (g-00), and the
Mop bucket's wet floor sign (signSpr) the plain sign with a red stripe (g-10), at lane size (16 tall), drawn from packed data. Safe to run again.
usage: python3 tools/pin-facelift/r5-gear.py && python3 tools/pin-facelift/r5-ship.py
"""
import json, os, re, io, base64
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..'); GAME = os.path.join(ROOT, 'labs/archive/grown-pins/index.html')
G = json.load(open(os.path.join(ROOT, 'assets/pixellab/round5-art/gear.json')))
s = open(GAME).read()
# the gear: replace the "guard" entry at the start of ART.gear
head = 'const ART={"gear":{"guard":'; i = s.index(head) + len(head); assert s.count(head) == 1
depth = 0
for j in range(i, len(s)):
    depth += {'{': 1, '}': -1}.get(s[j], 0)
    if depth == 0: break
s = s[:i] + json.dumps(G['guard']['g-00'], separators=(',', ':')) + s[j + 1:]
# the sign: palette and one index per pixel (-1 clear), drawn once into a canvas
im = Image.open(io.BytesIO(base64.b64decode(G['sign']['g-10']['lane'].split(',')[1]))).convert('RGBA'); pal = []; px = []
for y in range(im.height):
    for x in range(im.width):
        r, g, b, a = im.getpixel((x, y))
        if a < 128: px.append(-1); continue
        h = '#%02x%02x%02x' % (r, g, b)
        if h not in pal: pal.append(h)
        px.append(pal.index(h))
sp = json.dumps({'w': im.width, 'h': im.height, 'p': pal, 's': px}, separators=(',', ':'))
fn = ("let SIGNS=null;function signSpr(){return SIGNS||(SIGNS=(()=>{const S=" + sp + ",c=document.createElement('canvas');c.width=S.w;c.height=S.h;"
      "const q=c.getContext('2d');S.s.forEach((k,i)=>{if(k<0)return;q.fillStyle=S.p[k];q.fillRect(i%S.w,Math.floor(i/S.w),1,1);});return c;})());}"
      "   // the wet floor sign: PixelLab, round 5 art (Josh, 17 December 14:01)")
s, n = re.subn(r"let SIGNS=null;function signSpr\(\)\{.*?\n", lambda m: fn + '\n', s, count=1, flags=re.S)
assert n == 1
open(GAME, 'w').write(s)
print('guard', G['guard']['g-00']['w'], 'x', G['guard']['g-00']['h'], '; sign', im.width, 'x', im.height, len(pal), 'colours')
