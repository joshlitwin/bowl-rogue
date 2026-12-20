#!/usr/bin/env python3
"""Round 2 quiz sheets (15 December): from tools/pin-facelift/quiz2.js's output, shot.png (clean), nums.png (numbered) per quiz,
and one key per size at the quiz root: key-l12.png, key-l9.png, key-shop.png (all 47 types plus Plain, named).
usage: python3 tools/pin-facelift/quiz2-sheets.py <quiz dir>"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
Q = sys.argv[1]; ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SPR = os.path.join(ROOT, 'assets/pixellab/pin-facelift/sprites/r2')
B = '/System/Library/Fonts/Supplemental/Arial Bold.ttf'; F = ImageFont.truetype(B, 22); FS = ImageFont.truetype(B, 15); FN = ImageFont.truetype(B, 13)
def tag(d, x, y, t, f=F):
    w = d.textlength(t, font=f); d.rectangle((x - w / 2 - 4, y - 2, x + w / 2 + 4, y + f.size + 4), fill=(20, 12, 8)); d.text((x - w / 2, y), t, fill=(255, 230, 170), font=f)
meta = None
for sid in sorted([s for s in os.listdir(Q) if s.startswith('s')], key=lambda s: int(s[1:])):
    d0 = os.path.join(Q, sid); m = meta = json.load(open(os.path.join(d0, 'meta.json')))
    if m['view'] == 'lane':
        P = json.load(open(os.path.join(d0, 'pos.json'))); lane = Image.open(os.path.join(d0, 'lane.png')).convert('RGB')
        S = 4; crop = (36, 40, 144, 124); im = lane.crop(crop).resize(((crop[2] - crop[0]) * S, (crop[3] - crop[1]) * S), Image.NEAREST)
        im.save(os.path.join(d0, 'shot.png')); out = im.copy(); d = ImageDraw.Draw(out)
        for i, o in enumerate(P['pos']):
            x, y = (o['x'] - crop[0]) * S, (o['y'] - crop[1]) * S + 2; t = str(i + 1); w = d.textlength(t, font=FN)
            d.rectangle((x - w / 2 - 2, y, x + w / 2 + 2, y + 15), fill=(20, 12, 8)); d.text((x - w / 2, y), t, fill=(255, 230, 170), font=FN)
        out.save(os.path.join(d0, 'nums.png'))
    else:
        parts = [Image.open(os.path.join(d0, 'counter%d.png' % k)).convert('RGB') for k in (1, 2)]
        w, h = parts[0].size; out = Image.new('RGB', (w, h * 2 + 8), (20, 12, 8)); d = ImageDraw.Draw(out)
        for k, im in enumerate(parts):
            out.paste(im, (0, k * (h + 8)))
            for i in range(5): tag(d, w * (i + .5) / 5 - 16, k * (h + 8) + h - 30, str(k * 5 + i + 1))
        out.save(os.path.join(d0, 'shot.png')); out.save(os.path.join(d0, 'nums.png'))
    print(sid, m['view'], 'ok')
# the keys: every type named, at the size each quiz shows it
for z, S2 in (('l12', 4), ('l9', 4), ('shop', 2)):
    cells = [(t, Image.open(os.path.join(SPR, '%s-%s.png' % (t, z))).convert('RGBA')) for t in meta['types']]
    cols = 12; cw = max(110, max(im.width for _, im in cells) * S2 + 20); ch = max(im.height for _, im in cells) * S2 + 36
    rows = -(-len(cells) // cols); key = Image.new('RGB', (cw * cols, ch * rows), (210, 160, 90)); d = ImageDraw.Draw(key)
    for i, (t, im) in enumerate(cells):
        x, y = (i % cols) * cw, (i // cols) * ch
        big = im.resize((im.width * S2, im.height * S2), Image.NEAREST); key.paste(big, (x + (cw - big.width) // 2, y + 4), big)
        tag(d, x + cw / 2, y + ch - 24, meta['names'][t], FS)
    key.save(os.path.join(Q, 'key-%s.png' % z)); print('key', z, key.size)
