#!/usr/bin/env python3
"""The eight pins of batch 1 (16 December) in the facelift's style, until PixelLab draws them: the Plain pin's own sprites (counter 18x42, lane 9x18),
its body recoloured by lightness into each pin's colours and a small mark painted on the counter sprite's belly (a row or two on the lane sprite).
Josh, 21:59: "the old pin animations show up randomly… make sure that they don't exist anymore" (the eight drew with the old code-drawn pins, and so did
their pairs). Writes assets/pixellab/pin-facelift/sprites/r2/<type>-shop.png and -l9.png and lists them in extra.json, which ship-data.py packs too.
usage: python3 tools/pin-facelift/newpins.py && python3 tools/pin-facelift/ship-data.py && node tools/pin-facelift/ship.js
"""
import json, os, colorsys
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SP = os.path.join(ROOT, 'assets/pixellab/pin-facelift/sprites/r2')
CH = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
ship = json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/ship.json')))
OUT = (0x2a, 0x16, 0x0e)

def unpack(s):
    im = Image.new('RGBA', (s['w'], s['h']), (0, 0, 0, 0)); P = [None] + s['p']
    for i, ch in enumerate(s['d']):
        n = CH.index(ch)
        if n: h = P[n]; im.putpixel((i % s['w'], i // s['w']), (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), int(h[6:8], 16) if len(h) > 6 else 255))
    return im

hexc = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def is_red(c):
    hh, l, s = colorsys.rgb_to_hls(*[v / 255 for v in c[:3]]); return s > .45 and (hh < .05 or hh > .93) and l < .62
def ramp(light, cols):   # lightness 0..1 to one of the pin's tones, lightest first
    cols = [hexc(c) for c in cols]; i = min(len(cols) - 1, max(0, int((1 - light) * len(cols) * 1.15 - .25))); return cols[i]

# body tones lightest to darkest, band tones (the red of the Plain pin), and a mark: rows of (x, y, colour) on the counter sprite, and on the lane sprite
PINS = {
  'holdover': dict(body=['fff1b8', 'f2cf62', 'd9a62e', 'a8741a', '6e4a10'], band=['5a3a1a', '3a2410'],
                   mark='hourglass'),
  'spare':    dict(body=['dff7e4', 'a8e6b8', '6ec486', '3f9558', '22603a'], band=['ffd866', 'c99a1e'], mark='coin'),
  'wreath':   dict(body=['cfe8c0', '8cc47a', '4f9a48', '2f6a30', '1c4220'], band=['e8453a', 'a8231a'], mark='ring'),
  'arrow':    dict(body=['d8f2f4', '96dbe0', '4fb4bc', '2a828a', '155058'], band=['f5f0e6', 'c8c0b0'], mark='arrow'),
  'split':    dict(body=['fffaf0', 'efe2c4', 'd2bf9a', 'a58f6e', '7a6648'], band=['b44442', '8c1118'], dark=['7a7a8a', '55555f', '3a3a44', '26262e', '141418'], mark='split'),
  'plate':    dict(body=['fbe6b4', 'e3bb6a', 'c08f3a', '8e6420', '5c3e12'], band=['7a2a1e', '4a1410'], mark='plate'),
  'duckpin':  dict(body=['eaf4ff', 'bcd8f4', '86b2e2', '5a86bc', '34557e'], band=['e44d4a', 'b44442'], mark='stripes'),
  'turkey':   dict(body=['f0d2b0', 'd2a070', 'a8703e', '7a4a24', '4e2c14'], band=['e44d4a', 'a8231a'], mark='xxx'),
}

def recolor(im, cfg, lane):
    w, h = im.size; out = im.copy(); px = out.load()
    for y in range(h):
        for x in range(w):
            c = px[x, y]
            if c[3] < 40 or c[:3] == OUT: continue
            l = colorsys.rgb_to_hls(*[v / 255 for v in c[:3]])[1]
            if is_red(c): n = hexc(cfg['band'][0 if l >= .5 else 1])
            else:
                body = cfg['dark'] if cfg.get('dark') and x >= w / 2 else cfg['body']
                n = hexc(body[0 if l >= .92 else 1 if l >= .7 else 2 if l >= .6 else 3 if l >= .5 else 4])   # the Plain pin's main body (about .75) takes the pin's main colour
            px[x, y] = n + (c[3],)
    return out

def mark(im, cfg, lane):
    w, h = im.size; px = im.load(); m = cfg['mark']; cx = w // 2
    dot = lambda x, y, c: (0 <= x < w and 0 <= y < h and px[x, y][3] > 40 and px[x, y][:3] != OUT) and px.__setitem__((x, y), hexc(c) + (255,))
    if lane:   # a row or two on the 9x18 belly
        y = 12
        if m == 'coin': dot(cx, y, 'ffd866'); dot(cx, y - 1, 'c99a1e')
        elif m == 'arrow': dot(cx, y - 1, 'ffffff'); dot(cx - 1, y, 'ffffff'); dot(cx + 1, y, 'ffffff'); dot(cx, y, 'ffffff')
        elif m == 'xxx': [dot(cx + dx, y, 'ffffff') for dx in (-2, 0, 2)]
        elif m == 'ring': [dot(cx + dx, y, 'e8453a') for dx in (-1, 1)]
        elif m == 'plate': [dot(cx + dx, y, '3a2410') for dx in (-1, 0, 1)]
        elif m == 'hourglass': dot(cx, y, '3a2410'); dot(cx, y - 2, '3a2410'); dot(cx, y + 2, '3a2410')
        elif m == 'stripes': [dot(x, 13, 'e44d4a') for x in range(w)]
        return im
    y0 = 25
    if m == 'coin':
        for dx, dy in [(-1, -2), (0, -2), (1, -2), (-2, -1), (2, -1), (-2, 0), (2, 0), (-2, 1), (2, 1), (-1, 2), (0, 2), (1, 2)]: dot(cx + dx, y0 + dy, '8a6410')
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1): dot(cx + dx, y0 + dy, 'ffd866')
        dot(cx, y0, 'fff2b0')
    elif m == 'arrow':
        for k in range(5): dot(cx, y0 - 2 + k, 'ffffff')
        for d in (1, 2): dot(cx - d, y0 - 2 + d, 'ffffff'); dot(cx + d, y0 - 2 + d, 'ffffff')
    elif m == 'xxx':
        for ox in (-4, 0, 4):
            for d in (-1, 0, 1): dot(cx + ox + d, y0 + d, 'fff8e8'); dot(cx + ox + d, y0 - d, 'fff8e8')
    elif m == 'ring':
        for dx, dy in [(-2, -2), (0, -3), (2, -2), (3, 0), (2, 2), (0, 3), (-2, 2), (-3, 0)]: dot(cx + dx, y0 + dy, 'cfe8c0')
        dot(cx, y0 + 4, 'e8453a'); dot(cx - 1, y0 + 5, 'e8453a'); dot(cx + 1, y0 + 5, 'e8453a')
    elif m == 'plate':
        for dx in range(-3, 4): dot(cx + dx, y0, '3a2410')
        for dx in range(-2, 3): dot(cx + dx, y0 + 1, '5c3e12'); dot(cx + dx, y0 - 1, 'f5d788')
    elif m == 'hourglass':
        for dy, ws in [(-3, 3), (-2, 2), (-1, 1), (0, 0), (1, 1), (2, 2), (3, 3)]:
            dot(cx - ws, y0 + dy, '3a2410'); dot(cx + ws, y0 + dy, '3a2410')
        dot(cx, y0 + 2, 'fff1b8'); dot(cx - 1, y0 + 2, 'fff1b8'); dot(cx + 1, y0 + 2, 'fff1b8'); dot(cx, y0 - 2, 'fff1b8')
    elif m == 'stripes':
        for y in (y0 - 3, y0 - 2, y0 + 2, y0 + 3):
            for x in range(w): dot(x, y, 'e44d4a' if y in (y0 - 3, y0 + 2) else 'b44442')
    return im

extra = {}
for k, cfg in PINS.items():
    for z in ('shop', 'l9'):
        im = recolor(unpack(ship['plain'][z]), cfg, z == 'l9'); im = mark(im, cfg, z == 'l9')
        im.save(f'{SP}/{k}-{z}.png')
    extra[k] = {'bhw': ship['plain']['bhw']}
json.dump(extra, open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/extra.json'), 'w'), indent=1)
print('drew', len(extra), 'pins')
