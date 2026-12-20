#!/usr/bin/env python3
"""Host portraits: raw PixelLab frames -> reduced/ at 24 colours with the house outline.

usage: python3 tools/host-art/prep.py      (from the repo root; free, no PixelLab call)

PixelLab drew the outline near-black. The darkest colour of each frame, which is that
outline, becomes #2a160e (Josh's outline colour) after tools/pixellab-reduce.py has cut the frame to 24 colours (at 16 the grey hair turned green and skin picked up the pencil's gold).
"""
import glob, subprocess, sys
from PIL import Image

H = sys.argv[1].rstrip('/') + '/' if len(sys.argv) > 1 else 'assets/pixellab/host/'   # or assets/pixellab/host/poses
subprocess.run([sys.executable, 'tools/pixellab-reduce.py', H + 'raw', H + 'reduced', '24'], check=True)
for f in sorted(glob.glob(H + 'reduced/*.png')):
    im = Image.open(f).convert('RGBA')
    px = list(im.getdata())
    dark = min({p for p in px if p[3]}, key=lambda p: p[0] * 3 + p[1] * 6 + p[2])
    im.putdata([(0x2a, 0x16, 0x0e, 255) if p == dark else p for p in px])
    im.save(f)

# Pose 14 (cap off) came back without its sleeve. Paint the bare shoulder and arm left of the braid in the shirt's own greens.
P14 = H + 'reduced/pose-14.png'
if glob.glob(P14):
    im = Image.open(P14).convert('RGBA')
    LIGHT, MID = {'a56542', '9b6146', 'bb8260', '90593e'}, {'753d2b', '7f4732', '6a3928', '62301c', '441906'}
    G = {'light': (0x5f, 0x82, 0x5f, 255), 'mid': (0x43, 0x66, 0x46, 255), 'fold': (0x3a, 0x59, 0x3e, 255)}
    for y in range(43, 64):
        run = []
        for x in range(6, 32):
            p = im.getpixel((x, y))
            h = '%02x%02x%02x' % p[:3] if p[3] else ''
            if h in LIGHT or h in MID:
                run.append((x, h))
            elif run:
                break
        for i, (x, h) in enumerate(run):
            fold = y >= 50 and x - run[0][0] == (y - 48) // 3 + 2 and y % 7 < 4   # two short creases, as on the other poses' sleeves
            im.putpixel((x, y), G['fold'] if fold else G['mid'] if h in MID or len(run) - i <= 2 else G['light'])
    for y in range(43, 51):   # and the collar, right of the braid: a V neck down to the cap
        for x in range(25, 35):
            p = im.getpixel((x, y))
            h = '%02x%02x%02x' % p[:3] if p[3] else ''
            edge = (y - 43) - (x - 25) // 2
            if (h in LIGHT or h in MID) and edge >= 0:
                im.putpixel((x, y), G['fold'] if edge == 0 else G['light'])
    im.save(P14)

# Script expressions (poses for the final lines): three mouths came back gritted or glum. She is kind, so they get a mouth from another frame of the
# same sheet (every head sits on the same pixels): 00 the open smile of 09, 02 and 08 the closed smile of 14. raw/ keeps the frames as they came.
for to, src in (('00', '09'), ('02', '14'), ('08', '14')):
    T, F = H + f'reduced/line-{to}.png', H + f'reduced/line-{src}.png'
    if glob.glob(T) and glob.glob(F):
        im = Image.open(T).convert('RGBA')
        box = (31, 34, 40, 39)
        im.paste(Image.open(F).convert('RGBA').crop(box), box)
        im.save(T)

# Two stray scraps on that sheet: a sliver of the next frame on 13, and a white cuff edge under the wrist on 07.
for f in ('07', '13'):
    P = H + f'reduced/line-{f}.png'
    if glob.glob(P):
        im = Image.open(P).convert('RGBA')
        if f == '13':
            im.paste((0, 0, 0, 0), (0, 0, 8, 24))
        else:
            for y in range(58, 64):
                for x in range(40, 64):
                    p = im.getpixel((x, y))
                    if p[3] and min(p[:3]) > 180:
                        im.putpixel((x, y), im.getpixel((x, y - 2)) if min(im.getpixel((x, y - 2))[:3]) <= 180 else im.getpixel((x, 60)))
        im.save(P)
