#!/usr/bin/env python3
"""Packs the picked pin sprites for the game (15 December, Josh: "Yes go now"): every type's counter sprite (shop) and 9x18 lane sprite (l9)
from assets/pixellab/pin-facelift/sprites/r2/, as palette + one character per pixel, so the game builds them synchronously (no image loads).
usage: python3 tools/pin-facelift/round2.py && python3 tools/pin-facelift/ship-data.py   (writes assets/pixellab/pin-facelift/ship.json)
"""
import json, os
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SP = os.path.join(ROOT, 'assets/pixellab/pin-facelift/sprites/r2')
CH = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
types = list(json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/round2.json')))['types'])
bhw = {k: v['bhw'] for k, v in json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/round2.json')))['types'].items()}

def pack(im):
    im = im.convert('RGBA'); w, h = im.size; pal = ['']; d = []
    for y in range(h):
        for x in range(w):
            r, g, b, a = im.getpixel((x, y))
            if a < 40: d.append('0'); continue
            c = '%02x%02x%02x' % (r, g, b) + ('' if a >= 250 else '%02x' % a)
            if c not in pal: pal.append(c)
            d.append(CH[pal.index(c)])
    assert len(pal) <= len(CH), len(pal)
    return {'w': w, 'h': h, 'p': pal[1:], 'd': ''.join(d)}

out = {k: {'shop': pack(Image.open(f'{SP}/{k}-shop.png')), 'l9': pack(Image.open(f'{SP}/{k}-l9.png')), 'bhw': bhw[k]} for k in types}
# types drawn outside the PixelLab rounds (tools/pin-facelift/newpins.py, 16 December): listed in extra.json with their bhw
EX = os.path.join(ROOT, 'assets/pixellab/pin-facelift/extra.json')
if os.path.exists(EX):
    for k, v in json.load(open(EX)).items():
        if k not in out: out[k] = {'shop': pack(Image.open(f'{SP}/{k}-shop.png')), 'l9': pack(Image.open(f'{SP}/{k}-l9.png')), 'bhw': v['bhw']}
p = os.path.join(ROOT, 'assets/pixellab/pin-facelift/ship.json')
json.dump(out, open(p, 'w'), separators=(',', ':'))
print('wrote', len(out), 'types,', os.path.getsize(p) // 1024, 'KB')
