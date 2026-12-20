"""Builds labs/archive/pin-ab/index.html: each pin's Made-of-it take A beside take B, to pick one per pin.
usage: python3 tools/pin-facelift/ab.py   (reads assets/pixellab/pin-facelift/sprites.json; run sprites.py first)
Crown and Lucky are left out: both takes use the same drawing (crown-a, lucky-a)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
S = json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/sprites.json')))['looks']
PINS = [('plain', 'Plain', '', ''), ('bomb', 'Bomb', 'pin-shaped', 'round'), ('lantern', 'Lantern', '', ''), ('glass', 'Glass', '', ''),
        ('anchor', 'Anchor', '', ''), ('runner', 'Runner', '', ''), ('shield', 'Shield', '', '')]
data = {'pins': [{'k': k, 'n': n, 'na': na, 'nb': nb} for k, n, na, nb in PINS], 'img': {}}
for look, tag in (('matA', 'A'), ('matB', 'B')):
    for k, *_ in PINS + [('plain',)]:
        for s in ('shop', 'l9', 'l12'): data['img'][f'{tag}-{k}-{s}'] = S[look][k][s]
html = open(os.path.join(ROOT, 'tools/pin-facelift/ab.html')).read().replace('/*DATA*/null', json.dumps(data))
open(os.path.join(ROOT, 'labs/archive/pin-ab/index.html'), 'w').write(html)
print('wrote labs/archive/pin-ab/index.html', len(html) // 1024, 'KB')
