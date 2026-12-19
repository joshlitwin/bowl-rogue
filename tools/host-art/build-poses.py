#!/usr/bin/env python3
"""Build labs/host-poses/index.html from tools/host-art/poses.html, poses.json and the poses' reduced frames.

usage: python3 tools/host-art/build-poses.py      (from the repo root, after prep.py assets/pixellab/host/poses)
Each line is read from FR_W in labs/first-run-guide/, so the page shows the guide's words as they stand. The shared
styles come from page.html (the portrait picks page).
"""
import base64, json, os, re

guide = open('labs/first-run-guide/index.html', encoding='utf-8').read()
fill = {'redline': [('{r:N}', '{r:4}')], 'win': [('Game G', 'Game 2'), ('{t:N points}', '{t:90 points}')], 'buy1': [('NAME', 'Quick growth pin')]}
out = []
for f, name, key in json.load(open('tools/host-art/poses.json')):
    line = ''
    if key:
        line = re.search(r"^  %s:'(.*?)'[,}]" % key, guide, re.M).group(1)
        for a, b in fill.get(key, []):
            assert a in line, (key, a)
            line = line.replace(a, b)
        line = re.sub(r'\{([vr$gt]):([^{}]*)\}', lambda m: '<span class="fk-%s">%s</span>' % ('m' if m[1] == '$' else m[1], m[2]), line)
    art = 'data:image/png;base64,' + base64.b64encode(open(f'assets/pixellab/host/poses/reduced/pose-{f}.png', 'rb').read()).decode()
    out.append([f, name, art, line])
css = open('tools/host-art/page.html', encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
css = '\n'.join(l for l in css.split('\n') if not re.match(r'\.(big|fit|phone|more)\b', l)).strip()
t = open('tools/host-art/poses.html', encoding='utf-8').read()
for mark, val in (('/*POSES*/[]', json.dumps(out, ensure_ascii=False)), ('/*SHARED*/', css)):
    assert t.count(mark) == 1, mark
    t = t.replace(mark, val)
os.makedirs('labs/host-poses', exist_ok=True)
open('labs/host-poses/index.html', 'w', encoding='utf-8').write(t)
print('built', len(out))
