#!/usr/bin/env python3
"""Puts the game's die-cut felt edge round each mascot, as crRim does in labs/grown-pins:
every clear pixel touching the creature (8 ways) becomes the boss's rim colour (CR_RIM -> CRPAL).
usage: python3 tools/pixellab-crest.py <in dir> <out dir> <rims.json>   (rims.json: {key: "#rrggbb"})"""
import sys, os, json
from PIL import Image
src, out, rims = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
os.makedirs(out, exist_ok=True)
for k, hexc in rims.items():
    im = Image.open(os.path.join(src, k + '.png')).convert('RGBA')
    w, h = im.size; N = w + 2
    g = Image.new('RGBA', (N, N), (0, 0, 0, 0)); g.paste(im, (1, 1))
    px = g.load(); o = g.copy(); op = o.load()
    rim = tuple(int(hexc[i:i+2], 16) for i in (1, 3, 5)) + (255,)
    for y in range(N):
        for x in range(N):
            if px[x, y][3]: continue
            if any(0 <= x+i < N and 0 <= y+j < N and px[x+i, y+j][3] for j in (-1, 0, 1) for i in (-1, 0, 1)):
                op[x, y] = rim
    o.save(os.path.join(out, k + '.png'))
