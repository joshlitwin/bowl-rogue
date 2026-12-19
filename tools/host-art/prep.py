#!/usr/bin/env python3
"""Host portraits: raw PixelLab frames -> reduced/ at 24 colours with the house outline.

usage: python3 tools/host-art/prep.py      (from the repo root; free, no PixelLab call)

PixelLab drew the outline near-black. The darkest colour of each frame, which is that
outline, becomes #2a160e (Josh's outline colour) after tools/pixellab-reduce.py has cut the frame to 24 colours (at 16 the grey hair turned green and skin picked up the pencil's gold).
"""
import glob, subprocess, sys
from PIL import Image

H = 'assets/pixellab/host/'
subprocess.run([sys.executable, 'tools/pixellab-reduce.py', H + 'raw', H + 'reduced', '24'], check=True)
for f in sorted(glob.glob(H + 'reduced/*.png')):
    im = Image.open(f).convert('RGBA')
    px = list(im.getdata())
    dark = min({p for p in px if p[3]}, key=lambda p: p[0] * 3 + p[1] * 6 + p[2])
    im.putdata([(0x2a, 0x16, 0x0e, 255) if p == dark else p for p in px])
    im.save(f)
