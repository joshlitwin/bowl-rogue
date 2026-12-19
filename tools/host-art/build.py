#!/usr/bin/env python3
"""Build labs/host-art/index.html from tools/host-art/page.html, with the portraits and lanes inside it.

usage: python3 tools/host-art/build.py <shots dir>      (from the repo root, after prep.py and shots.js)
<shots dir> is what tools/host-art/shots.js wrote: the real guide with each portrait in its slot, at 2x. Cut to 128 colours here.
"""
import base64, glob, io, json, os, sys
from PIL import Image

uri = lambda f: 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
art = {os.path.basename(f)[5:7]: uri(f) for f in sorted(glob.glob('assets/pixellab/host/reduced/host-*.png'))}
shot = {}
for f in sorted(glob.glob(sys.argv[1] + '/real-*.png')):
    b = io.BytesIO()
    Image.open(f).convert('RGB').quantize(128, dither=0).save(b, 'PNG', optimize=True)
    shot[os.path.basename(f)[5:-4]] = 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
assert len(shot) == 16, sorted(shot)
t = open('tools/host-art/page.html', encoding='utf-8').read()
for mark, val in (('/*ART*/{}', art), ('/*SHOT*/{}', shot)):
    assert t.count(mark) == 1
    t = t.replace(mark, json.dumps(val))
os.makedirs('labs/host-art', exist_ok=True)
open('labs/host-art/index.html', 'w', encoding='utf-8').write(t)
print(len(t), 'bytes')
