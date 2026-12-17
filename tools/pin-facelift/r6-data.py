#!/usr/bin/env python3
"""Round 6 art (17 December): the Mop bucket's lane bucket takes (h-00, h-03, h-04; today's is 13x21 lane pixels) and Duckpin's little pins
(h-06, h-08, and one cut from Josh's Duckpin pick p-12; today's is 7x11), each cropped, shrunk by averaging and put back into its own colours, as
{lane, big} data URLs; and for each Arrow take the two existing pins nearest its main colour.
usage: python3 tools/pin-facelift/round2.py && python3 tools/pin-facelift/r6-data.py   (writes assets/pixellab/round6-art/data.json)
"""
import json, os, io, base64
from collections import Counter
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..'); A = os.path.join(ROOT, 'assets/pixellab/round6-art')
BUCKET = ['h-00', 'h-03', 'h-04']; DUCK = ['h-06', 'h-08']
url = lambda im: (lambda b: (im.save(b, 'PNG'), 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode())[1])(io.BytesIO())
crop = lambda im: im.crop(im.getchannel('A').point(lambda v: 255 if v >= 128 else 0).getbbox())

def shrink(im, h, w=None):   # w: a set width (the little pins are squat, 7x11, like today's)
    im = crop(im.convert('RGBA')); w = w or max(1, round(im.width * h / im.height)); small = im.resize((w, h), Image.BOX)
    pal = sorted({p[:3] for p in im.getdata() if p[3] >= 128}); px = small.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]; k = 255 / max(a, 1)
            px[x, y] = (0, 0, 0, 0) if a < 110 else min(pal, key=lambda c: (c[0] - r * k) ** 2 + (c[1] - g * k) ** 2 + (c[2] - b * k) ** 2) + (255,)
    return small
load = lambda n: Image.open(os.path.join(A, 'reduced', n + '.png'))
R = json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/round2.json')))
dec = lambda d: Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA')
out = {'bucket': {n: {'lane': url(shrink(load(n), 21)), 'big': url(crop(load(n)))} for n in BUCKET},
       'ducks': {n: {'lane': url(shrink(load(n), 11, 7)), 'big': url(crop(load(n)))} for n in DUCK}}
dp = dec(R['types']['duckpin']['shop']); out['ducks']['from-duckpin'] = {'lane': url(shrink(dp, 11, 7)), 'big': url(dp)}
def main_colour(im):
    c = Counter(p[:3] for p in im.getdata() if p[3] > 128 and p[:3] != (42, 22, 14) and sum(p[:3]) > 60); return c.most_common(1)[0][0]
old = {k: main_colour(dec(v['l9'])) for k, v in R['types'].items() if k != 'arrow'}
out['near'] = {}
for k, v in R['alts'].items():
    if not k.startswith('arrow~q-'): continue
    c = main_colour(dec(v['l9'])); out['near'][k] = sorted(old, key=lambda t: sum((a - b) ** 2 for a, b in zip(old[t], c)))[:2]
json.dump(out, open(os.path.join(A, 'data.json'), 'w'))
print('bucket', len(out['bucket']), 'ducks', len(out['ducks']), out['near'])
