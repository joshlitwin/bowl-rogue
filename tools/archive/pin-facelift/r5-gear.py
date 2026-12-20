#!/usr/bin/env python3
"""Round 5 art (17 December): the Gutter guard takes as the game's gear format {w,h,p,s} (palette and one index per pixel, -1 clear), the wet floor
sign takes as data URLs at lane size (the game's sign is 11x16 lane pixels: cropped, then scaled to 16 tall by nearest neighbour), and for each pin
take the two existing pins nearest its main colour on the lane (shown beside it on the picks page).
usage: python3 tools/pin-facelift/r5-gear.py   (writes assets/pixellab/round5-art/gear.json and near.json)
"""
import json, os, io, base64
from collections import Counter
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..'); A = os.path.join(ROOT, 'assets/pixellab/round5-art')
GUARD = ['g-00', 'g-03', 'g-04', 'g-07']   # red rail on a lane, curved bumper with a ball, cream pad over a gutter, striped pad
SIGN = ['g-08', 'g-10']                    # slipping figure; plain with a red stripe (g-09 has lettering, against the brief)

def gear(n):
    im = Image.open(os.path.join(A, 'reduced', n + '.png')).convert('RGBA'); pal = []; s = []
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = im.getpixel((x, y))
            if a < 128: s.append(-1); continue
            h = '#%02x%02x%02x' % (r, g, b)
            if h not in pal: pal.append(h)
            s.append(pal.index(h))
    return {'w': im.width, 'h': im.height, 'p': pal, 's': s}

def url(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def sign(n):
    im = Image.open(os.path.join(A, 'reduced', n + '.png')).convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda v: 255 if v >= 128 else 0).getbbox())
    h = 16; w = max(1, round(im.width * h / im.height)); small = im.resize((w, h), Image.BOX)   # averaged, then back to the take's own colours
    pal = sorted({p[:3] for p in im.getdata() if p[3] >= 128}); px = small.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            px[x, y] = (0, 0, 0, 0) if a < 110 else min(pal, key=lambda c: (c[0] - r * 255 / max(a, 1)) ** 2 + (c[1] - g * 255 / max(a, 1)) ** 2 + (c[2] - b * 255 / max(a, 1)) ** 2) + (255,)
    return {'lane': url(small), 'big': url(im)}

def main_colour(im):
    c = Counter(p[:3] for p in im.getdata() if p[3] > 128 and p[:3] != (42, 22, 14) and sum(p[:3]) > 60)
    return c.most_common(1)[0][0]
R = json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/round2.json')))
dec = lambda d: Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA')
old = {k: main_colour(dec(v['l9'])) for k, v in R['types'].items()}
near = {}
for k, v in R['alts'].items():
    if '~p-' not in k: continue
    c = main_colour(dec(v['l9']))
    near[k] = sorted(old, key=lambda t: sum((a - b) ** 2 for a, b in zip(old[t], c)))[:2]
json.dump({'guard': {n: gear(n) for n in GUARD}, 'sign': {n: sign(n) for n in SIGN}}, open(os.path.join(A, 'gear.json'), 'w'))
json.dump(near, open(os.path.join(A, 'near.json'), 'w'), indent=1)
print('guard', len(GUARD), 'sign', len(SIGN), 'near', near)
