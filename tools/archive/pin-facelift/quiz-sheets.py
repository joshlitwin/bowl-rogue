#!/usr/bin/env python3
"""Pin facelift quiz sheets (14 December): from tools/pin-facelift/quiz.js's output, shot.png (the pins numbered) and key.png (the nine pins named) per quiz.
usage: python3 tools/pin-facelift/quiz-sheets.py <quiz dir>"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
Q = sys.argv[1]; ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SPR = os.path.join(ROOT, 'assets/pixellab/pin-facelift/sprites')
TYPES = ['plain', 'bomb', 'lantern', 'glass', 'anchor', 'runner', 'shield', 'crown', 'channel']
try: F = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 22); FS = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 18)
except Exception: F = FS = ImageFont.load_default()
FN = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 13)
def tag(d, x, y, t, f=F):
    w = d.textlength(t, font=f); d.rectangle((x - w / 2 - 4, y - 2, x + w / 2 + 4, y + 22), fill=(20, 12, 8)); d.text((x - w / 2, y), t, fill=(255, 230, 170), font=f)
for sid in sorted(os.listdir(Q), key=lambda s: int(s[1:]) if s[1:].isdigit() else 99):
    d0 = os.path.join(Q, sid); m = json.load(open(os.path.join(d0, 'meta.json'))); look = m['look']
    if m['view'] == 'lane':
        P = json.load(open(os.path.join(d0, 'pos.json'))); lane = Image.open(os.path.join(d0, 'lane.png')).convert('RGB')
        S = 4; crop = (36, 40, 144, 124); im = lane.crop(crop).resize(((crop[2] - crop[0]) * S, (crop[3] - crop[1]) * S), Image.NEAREST)
        im.save(os.path.join(d0, 'shot.png'))   # clean, as the phone shows it; nums.png: the same with a small number at each pin's foot
        out = im.copy(); d = ImageDraw.Draw(out)
        for i, o in enumerate(P['pos']):
            x, y = (o['x'] - crop[0]) * S, (o['y'] - crop[1]) * S + 2; t = str(i + 1); w = d.textlength(t, font=FN)
            d.rectangle((x - w / 2 - 2, y, x + w / 2 + 2, y + 15), fill=(20, 12, 8)); d.text((x - w / 2, y), t, fill=(255, 230, 170), font=FN)
        out.save(os.path.join(d0, 'nums.png'))
        z = 'l%d' % P['size']; S2 = 4
    else:
        parts = [Image.open(os.path.join(d0, 'counter%d.png' % k)).convert('RGB') for k in (1, 2)]
        w, h = parts[0].size; out = Image.new('RGB', (w, h * 2 + 8), (20, 12, 8)); d = ImageDraw.Draw(out)
        for k, im in enumerate(parts):
            out.paste(im, (0, k * (h + 8)))
            for i in range(5): tag(d, w * (i + .5) / 5 - 16, k * (h + 8) + h - 30, str(k * 5 + i + 1))
        out.save(os.path.join(d0, 'shot.png'))
        z = 'shop'; S2 = 2
    # key: the nine pins named, at the size the shot shows them
    cells = [(t, Image.open(os.path.join(SPR, look, '%s-%s.png' % (t, z))).convert('RGBA')) for t in TYPES]
    cw = max(im.width for _, im in cells) * S2 + 40; ch = max(im.height for _, im in cells) * S2 + 40
    key = Image.new('RGB', (cw * 9, ch), (210, 160, 90)); d = ImageDraw.Draw(key)
    for i, (t, im) in enumerate(cells):
        big = im.resize((im.width * S2, im.height * S2), Image.NEAREST); key.paste(big, (i * cw + (cw - big.width) // 2, 6), big)
        tag(d, i * cw + cw / 2, ch - 28, m['names'][t], FS)
    key.save(os.path.join(d0, 'key.png'))
    print(sid, look, m['view'], 'ok')
