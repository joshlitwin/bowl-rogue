#!/usr/bin/env python3
"""Build labs/host-art/index.html from tools/host-art/page.html, with the portraits and lanes inside it.

usage: python3 tools/host-art/build.py      (from the repo root, after prep.py)
lane-390.png and lane-360.png are screenshots of labs/first-run-guide/ (?seed=3) at its first aiming tip, the box hidden, at 2x.
"""
import base64, glob, json, os

uri = lambda f: 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
art = {os.path.basename(f)[5:7]: uri(f) for f in sorted(glob.glob('assets/pixellab/host/reduced/host-*.png'))}
lane = {k: uri(f'tools/host-art/lane-{k[:3]}.png') for k in ('390x700', '360x600')}
t = open('tools/host-art/page.html', encoding='utf-8').read()
for mark, val in (('/*ART*/{}', art), ('/*LANE*/{}', lane)):
    assert t.count(mark) == 1
    t = t.replace(mark, json.dumps(val))
os.makedirs('labs/host-art', exist_ok=True)
open('labs/host-art/index.html', 'w', encoding='utf-8').write(t)
print(len(t), 'bytes')
