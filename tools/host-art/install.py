#!/usr/bin/env python3
"""Put the host's picked pictures into the first-run guide (labs/first-run-guide/), in the FR_FACE line.

usage: python3 tools/host-art/install.py      (from the repo root)
Which picture goes with which line is FR_PIC, in the guide itself; this only embeds every picture FR_PIC names
(and h, the plain one). h is reduced/host-10, 00-15 are script/reduced/line-NN, p01-p15 are poses/reduced/pose-NN.
"""
import base64, re

G = 'labs/first-run-guide/index.html'
t = open(G, encoding='utf-8').read()
block = re.search(r'const FR_PIC=\{.*?\n\};', t, re.S).group(0)
ids = sorted(set(re.findall(r"'(p?\d\d|h)'", block)) | {'h'})


def art(f):
    p = 'reduced/host-10' if f == 'h' else f'poses/reduced/pose-{f[1:]}' if f[0] == 'p' else f'script/reduced/line-{f}'
    return 'data:image/png;base64,' + base64.b64encode(open(f'assets/pixellab/host/{p}.png', 'rb').read()).decode()


line = 'const FR_FACE={' + ','.join(f"'{f}':'{art(f)}'" for f in ids) + '};'
t, n = re.subn(r'^const FR_FACE=\{.*\};$', lambda m: line, t, flags=re.M)
assert n == 1, n
open(G, 'w', encoding='utf-8').write(t)
print('installed', len(ids), 'pictures,', len(line), 'bytes')
