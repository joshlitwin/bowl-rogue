#!/usr/bin/env python3
"""Reduce PixelLab frames to at most N colours (default 8), by hand, for free.

usage: python3 tools/pixellab-reduce.py <raw dir> <out dir> [max colours]

Alpha is made hard (a pixel is either fully there or not, cut at 128). The opaque
colours are merged pair by pair, always the two closest (weighted RGB distance), the
rarer one taking the commoner one's exact colour, until N are left. Small accents that
differ strongly (a red hand, a green leaf) survive, which median cut loses. A frame
that already has N or fewer is copied unchanged. Prints each frame's colour count
before and after, and writes counts.json beside the output.
"""
import json, os, sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
MAX = int(sys.argv[3]) if len(sys.argv) > 3 else 8
os.makedirs(dst, exist_ok=True)


def dist(a, b):
    r = (a[0] + b[0]) / 2
    dr, dg, db = a[0] - b[0], a[1] - b[1], a[2] - b[2]
    return (2 + r / 256) * dr * dr + 4 * dg * dg + (2 + (255 - r) / 256) * db * db


def merge(solid, n):
    """Map every colour to one of at most n survivors by merging the closest pair."""
    cnt = {}
    for c in solid:
        cnt[c] = cnt.get(c, 0) + 1
    to = {c: c for c in cnt}
    live = dict(cnt)
    while len(live) > n:
        ks = list(live)
        a, b = min(((x, y) for i, x in enumerate(ks) for y in ks[i + 1:]), key=lambda p: dist(*p))
        keep, drop = (a, b) if live[a] >= live[b] else (b, a)
        live[keep] += live.pop(drop)
        for c, t in to.items():
            if t == drop:
                to[c] = keep
    return to
counts = {}
for name in sorted(os.listdir(src)):
    if not name.endswith('.png'):
        continue
    im = Image.open(os.path.join(src, name)).convert('RGBA')
    px = list(im.getdata())
    solid = [(r, g, b) for r, g, b, a in px if a >= 128]
    before = len(set(solid))
    out = Image.new('RGBA', im.size, (0, 0, 0, 0))
    if before <= MAX:
        mapped = [(r, g, b, 255) if a >= 128 else (0, 0, 0, 0) for r, g, b, a in px]
    else:
        mp = merge(solid, MAX)
        mapped = [(*mp[(r, g, b)], 255) if a >= 128 else (0, 0, 0, 0) for r, g, b, a in px]
    out.putdata(mapped)
    out.save(os.path.join(dst, name))
    after = len({p[:3] for p in mapped if p[3]})
    counts[name[:-4]] = {'raw': before, 'reduced': after}
    print(f'{name}: {before} -> {after} colours')
with open(os.path.join(dst, 'counts.json'), 'w') as f:
    json.dump(counts, f, indent=1)
