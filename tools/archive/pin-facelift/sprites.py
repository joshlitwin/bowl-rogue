#!/usr/bin/env python3
"""Pin facelift, round 1 (14 December): the sample sprites for the picks page, from the PixelLab sheets.

usage: python3 tools/pin-facelift/sprites.py   (writes assets/pixellab/pin-facelift/sprites.json and sprites/<dir>/<type>-<shop|l9|l12>.png)

Three looks (directions), nine pin types each (the seven in the README plus Crown and Lucky, which the sheets drew too):
  drawn  White pin, drawn badge: PixelLab's white pin with a coloured neck band and a small emblem (classic sheet, slots 8-15);
         Runner wasn't on the sheet, so it gets the picture badge.
  (icon, White pin, picture badge: blank-a with the pin's own picture shrunk to 10 px, was dropped after the first reviews: muddy, two hands)
  matA   Made of its thing: the material sheet's first takes (bomb-a, the pin-shaped one, as Bomb's first; bomb-b is round).
  matB   Made of its thing, second takes.
Each sprite comes three ways: shop (cropped to the pin, about 20x37, drawn 1:1 on the counter), l9 (the lane's 9x18) and l12 (12x24).
The lane sizes are a reduction plus touch-up: the silhouette is the game's own 9x18 pin (or the reduced outline at 12x24), every inside
pixel takes the nearest of the source's colours from the area it covers, the outline is redrawn in the source's darkest colour, and a
badge pin gets its band repainted as one clean row (two at 12x24) and its emblem redrawn small (one 2x2 mark at 9x18, 5x5 at 12x24) from the badge.
After the first reviews (docs/playtests/2026-12-14-pin-facelift/): the 9x18 band moved up to the shoulder (row 6) with a 2x2 mark (3x3 under the band read
as a face); a band near the outline colour is lifted to grey; one-pixel strays (fuses, sparks, handles) are dropped at 12x24; glass gets a dark outline;
dark material pins get a lit rim down the left; the shop sprites are stretched to 42 rows by repeating neck and lower-belly rows.
"""
import base64, io, json, os
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PF = os.path.join(ROOT, 'assets/pixellab/pin-facelift')
OUT = os.path.join(PF, 'sprites')
A = 'glass twin echo landslide legacy openf rake head bomb'.split()
B = 'encore ringer runaway channel dwood shield toll'.split()
R2 = {'pennant': 'pennant-3', 'doubles': 'doubles-3', 'respot': 'respot-4'}
def icon_src(k):
    if k in A: return f'assets/pixellab/redo/pins/reduced/{k}-a.png'
    if k in B: return f'assets/pixellab/redo/pins/reduced/{k}-b.png'
    if k in R2: return f'assets/pixellab/redo2/reduced/{R2[k]}.png'
    return f'assets/pixellab/pins/reduced/{k}.png'

TYPES = ['plain', 'bomb', 'lantern', 'glass', 'anchor', 'runner', 'shield', 'crown', 'channel']
LOOKS = {
    'drawn': {'plain': 'classic/plain-a', 'bomb': 'classic/emb-bomb', 'lantern': 'classic/emb-lantern', 'glass': 'classic/emb-glass', 'anchor': 'classic/emb-anchor',
              'runner': None, 'shield': 'classic/emb-shield', 'crown': 'classic/emb-crown', 'channel': 'classic/emb-lucky'},
    'matA': {'plain': 'material/plain-a', 'bomb': 'material/bomb-a', 'lantern': 'material/lantern-a', 'glass': 'material/glass-b', 'anchor': 'material/anchor-a',
             'runner': 'material/runner-a', 'shield': 'material/shield-a', 'crown': 'material/crown-a', 'channel': 'material/lucky-a'},
    'matB': {'plain': 'material/plain-b', 'bomb': 'material/bomb-b', 'lantern': 'material/lantern-b', 'glass': 'material/glass-a', 'anchor': 'material/anchor-b',
             'runner': 'material/runner-b', 'shield': 'material/shield-b', 'crown': 'material/crown-a', 'channel': 'material/lucky-a'},
}
# the game's lane pin (PIN in the game file): o outline, anything else inside
PIN9 = ['...ooo...', '..owwlo..', '..owwlo..', '..owwlo..', '...owo...', '...owo...', '..owwlo..', '.owwwlmo.', '.owwwlmo.', 'owwwwlmdo', 'oRRRRRrro',
        'oRRRRRrro', 'owwwwlmdo', 'owwwwlmdo', '.owwwlmo.', '.owwwlmo.', '..owlmo..', '...ooo...']

def load(name):
    d, n = name.split('/'); base = PF if os.path.isdir(os.path.join(PF, d)) else os.path.join(PF, '..')   # round5-art sits beside pin-facelift
    return Image.open(os.path.join(base, d, 'reduced', n + '.png')).convert('RGBA')
def crop(im):
    a = im.getchannel('A').point(lambda v: 255 if v >= 128 else 0)
    return im.crop(a.getbbox())
def solid(im):
    px = im.load(); w, h = im.size
    return {(x, y) for y in range(h) for x in range(w) if px[x, y][3] >= 128}
def lum(c): return .3 * c[0] + .59 * c[1] + .11 * c[2]
def dist(a, b): return (a[0] - b[0]) ** 2 * 2 + (a[1] - b[1]) ** 2 * 4 + (a[2] - b[2]) ** 2 * 3
def palette(im):
    cs = {}
    for p in im.getdata():
        if p[3] >= 128: cs[p[:3]] = cs.get(p[:3], 0) + 1
    return cs
def dataurl(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def plain_rows(src):
    """the neck band rows: rows of plain-a holding its red stripes (relative to the crop's top)"""
    px = src.load(); w, h = src.size; rows = []
    for y in range(h):
        if sum(1 for x in range(w) if px[x, y][3] >= 128 and px[x, y][0] > 150 and px[x, y][1] < 90) >= 3: rows.append(y)
    return rows
BASE = crop(load('classic/plain-a')); BAND = plain_rows(BASE)

def badge_parts(src):
    """band colour and the emblem crop of a badge pin (a white pin with a band and an emblem)"""
    px = src.load(); w, h = src.size; out = min(palette(src), key=lum)
    white = lambda c: lum(c) > 185 and max(c) - min(c) < 45
    band = {}
    for y in range(max(0, BAND[0] - 2), min(h, BAND[-1] + 3)):
        for x in range(w):
            c = px[x, y]
            if c[3] >= 128 and not white(c[:3]) and c[:3] != out: band[c[:3]] = band.get(c[:3], 0) + 1
    bc = max(band, key=band.get) if band else (216, 58, 42)
    y0 = int(h * .45); xs = []; ys = []
    inner = solid(src)
    for y in range(y0, h - 3):
        for x in range(w):
            c = px[x, y]
            if c[3] < 128 or white(c[:3]): continue
            # skip the pin's own outline and edge shade: a pixel next to transparency
            if any((x + dx, y + dy) not in inner for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (2, 0), (-2, 0))): continue
            xs.append(x); ys.append(y)
    emb = src.crop((min(xs), min(ys), max(xs) + 1, max(ys) + 1)).copy() if xs else None
    if emb is not None:   # the belly's white round the emblem goes, so a reduction keeps only the emblem's own shape
        ep = emb.load()
        for y in range(emb.height):
            for x in range(emb.width):
                if white(ep[x, y][:3]): ep[x, y] = (0, 0, 0, 0)
    return bc, emb

def icon_badge(t):
    """blank-a plus a neck band in the picture's main colour and the picture shrunk to 10 px on the belly"""
    base = crop(load('classic/blank-a')).copy(); ic = Image.open(os.path.join(ROOT, icon_src(t))).convert('RGBA')
    icc = crop(ic); pal = palette(icc)
    sat = {c: n for c, n in pal.items() if max(c) - min(c) > 60 and lum(c) > 40}
    bc = max(sat, key=sat.get) if sat else max(pal, key=pal.get)
    w, h = base.size; px = base.load(); inside = solid(base)
    for y in BAND:
        xs = [x for x in range(w) if (x, y) in inside]
        for x in xs[1:-1]: px[x, y] = bc + (255,)
    S = 10; s = min(S / icc.width, S / icc.height); tw, th = max(1, round(icc.width * s)), max(1, round(icc.height * s))
    small = shrink(icc, tw, th)
    cx = w // 2; cy = int(h * .70)
    base.alpha_composite(small, (cx - tw // 2, cy - th // 2))
    return base, bc, small

def shrink(src, tw, th, keep=None):
    """reduce to tw x th: each target pixel takes the nearest source colour to its area's average, kept if most of its area is solid"""
    w, h = src.size; spx = src.load(); pal = list(palette(src)); out = Image.new('RGBA', (tw, th), (0, 0, 0, 0)); opx = out.load()
    for ty in range(th):
        for tx in range(tw):
            x0, x1 = tx * w / tw, (tx + 1) * w / tw; y0, y1 = ty * h / th, (ty + 1) * h / th
            acc = [0, 0, 0]; n = 0; tot = 0
            for y in range(int(y0), max(int(y0) + 1, int(-(-y1 // 1)))):
                for x in range(int(x0), max(int(x0) + 1, int(-(-x1 // 1)))):
                    if x >= w or y >= h: continue
                    tot += 1; c = spx[x, y]
                    if c[3] >= 128: acc[0] += c[0]; acc[1] += c[1]; acc[2] += c[2]; n += 1
            if keep is not None: on = keep[ty][tx]
            else: on = tot and n / tot >= .5
            if on and n:
                avg = (acc[0] / n, acc[1] / n, acc[2] / n); opx[tx, ty] = min(pal, key=lambda c: dist(c, avg)) + (255,)
            elif on: opx[tx, ty] = (40, 22, 14, 255)
    return out

def lane(src, size, band=None, emb=None, outc=None):
    """the lane sprite at 9x18 (the game's silhouette) or 12x24 (the reduced silhouette), outline redrawn, band and emblem touched up"""
    W, H = (9, 18) if size == 9 else (12, 24)
    if size == 9: keep = [[ch != '.' for ch in row] for row in PIN9]
    else:
        m = shrink(src, W, H); keep = [[m.getpixel((x, y))[3] >= 128 for x in range(W)] for y in range(H)]
        for _ in range(2):   # a fuse, a spark or a ring handle left one pixel wide: gone (pixel craft review)
            keep = [[keep[y][x] and sum(1 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= x + dx < W and 0 <= y + dy < H and keep[y + dy][x + dx]) >= 2 for x in range(W)] for y in range(H)]
    sp = shrink(src, W, H, keep); px = sp.load(); out = outc or min(palette(src), key=lum)
    for y in range(H):
        for x in range(W):
            if not keep[y][x]: continue
            edge = any(not (0 <= x + dx < W and 0 <= y + dy < H and keep[y + dy][x + dx]) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            if edge: px[x, y] = out + (255,)
    if band is not None and lum(band) < 70: band = (96, 96, 108)   # a band in outline colour cut the pin in two (Bomb)
    if band is not None:
        rows = [6] if size == 9 else [int(round(BAND[0] / BASE.height * H)), int(round(BAND[0] / BASE.height * H)) + 1]
        for y in rows:
            xs = [x for x in range(W) if keep[y][x]]
            for x in xs[1:-1]: px[x, y] = band + (255,)
    if emb is not None and size == 9:   # one 2x2 mark in the emblem's main colour: a 3x3 under the band read as a face (all three reviewers)
        pal = palette(emb); mc = max(pal, key=lambda c: pal[c] * (1 + (max(c) - min(c)) / 60))
        for y in (12, 13):
            for x in (4, 5): px[x, y] = mc + (255,)
        emb = None
    if emb is not None:
        es = 3 if size == 9 else 5; e = shrink(emb, es, es); cy = 13 if size == 9 else int(H * .66)
        x0 = W // 2 - es // 2; y0 = cy - es // 2
        for y in range(es):
            for x in range(es):
                c = e.getpixel((x, y))
                if c[3] >= 128: px[x0 + x, y0 + y] = c
    return sp

def stretch(im, th):
    """taller by repeating rows (no uneven pixels): about 2/5 in the neck, the rest in the belly, each a row that already matches the row below,
    so an emblem or a band is never smeared (style artist: 2 in the neck, 3 in the lower belly)"""
    h = im.height; n = th - h
    if n <= 0: return im
    px = im.load(); W = im.width
    diff = lambda y: sum(abs(a - b) for x in range(W) for a, b in zip(px[x, y], px[x, y + 1]))
    def best(lo, hi, k):
        c = sorted(range(lo, hi), key=diff); out = []
        for y in c:
            if len(out) == k: break
            if all(abs(y - o) > 1 for o in out): out.append(y)
        return out
    k1 = round(n * 2 / 5); reps = {}
    for y in best(4, int(h * .45), k1) + best(int(h * .45), h - 3, n - k1): reps[y] = reps.get(y, 0) + 1
    out = Image.new('RGBA', (W, h + sum(reps.values())), (0, 0, 0, 0)); y2 = 0
    for y in range(h):
        row = im.crop((0, y, W, y + 1))
        for _ in range(1 + reps.get(y, 0)): out.paste(row, (0, y2)); y2 += 1
    return out

def outline(im, c):
    """recolour the outer edge (glass had a pale one and looked pasted on)"""
    im = im.copy(); px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            if px[x, y][3] >= 128 and any(not (0 <= x + dx < w and 0 <= y + dy < h) or px[x + dx, y + dy][3] < 128 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): px[x, y] = c + (255,)
    return im

def rim(im):
    """a lit rim down the left of a dark pin, so it shows against the dark pit on the lane (fit and readability reviews)"""
    im = im.copy(); px = im.load(); w, h = im.size; inner = [px[x, y][:3] for y in range(h) for x in range(w) if px[x, y][3] >= 128]
    if sum(lum(c) for c in inner) / max(1, len(inner)) > 75: return im
    for y in range(1, h - 1):
        xs = [x for x in range(w) if px[x, y][3] >= 128]
        if len(xs) >= 4: px[xs[1], y] = (128, 132, 148, 255)
    return im

GLASS_OUT = (42, 74, 90)

def main():
    os.makedirs(OUT, exist_ok=True); res = {'looks': {}, 'note': __doc__.strip().split('\n')[0]}
    for look, m in LOOKS.items():
        os.makedirs(os.path.join(OUT, look), exist_ok=True); res['looks'][look] = {}
        for t in TYPES:
            band = emb = None
            if m[t] is None:
                shop, band, emb = icon_badge(t); src = shop; base = crop(load('classic/blank-a'))
            else:
                shop = crop(load(m[t])); src = shop
                if m[t].startswith('classic/emb'): band, emb = badge_parts(shop)
            # a badge pin's lane sprite starts from the plain white pin, so the reduction doesn't smear the emblem across the belly
            lsrc = crop(load('classic/blank-a')) if band is not None else src
            oc = GLASS_OUT if t == 'glass' and look.startswith('mat') else None
            l9 = lane(lsrc, 9, band, emb, oc); l12 = lane(lsrc, 12, band, emb, oc)
            if m[t] == 'classic/plain-a' or (m[t] or '').startswith('material/plain'):
                l9 = lane(src, 9); l12 = lane(src, 12)
            if look.startswith('mat'): l9 = rim(l9); l12 = rim(l12)
            if oc: shop = outline(shop, oc)
            shop = stretch(shop, 42)   # today's counter pin is about 42 art px; the samples were 37-38
            ent = {}
            a = shop.getchannel('A'); ent['bhw'] = max(sum(1 for x in range(shop.width) if a.getpixel((x, y)) >= 128) for y in range(shop.height)) / 2
            for nm, im in (('shop', shop), ('l9', l9), ('l12', l12)):
                im.save(os.path.join(OUT, look, f'{t}-{nm}.png')); ent[nm] = dataurl(im)
            ent['src'] = m[t] or 'blank-a + picture badge'
            res['looks'][look][t] = ent
    json.dump(res, open(os.path.join(PF, 'sprites.json'), 'w'))
    print('wrote', len(res['looks']), 'looks x', len(TYPES), 'types')

if __name__ == '__main__':
    main()
