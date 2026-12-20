#!/usr/bin/env python3
"""Build labs/host-lines/index.html from tools/host-art/lines.html, lines.json and the reduced frames.

usage: python3 tools/host-art/build-lines.py      (from the repo root, after prep.py assets/pixellab/host/script)
Each line is read from FR_W in labs/first-run-guide/, so the page shows the guide's words as they stand. The shared
styles come from page.html (the portrait picks page).
"""
import base64, json, os, re

guide = open('labs/first-run-guide/index.html', encoding='utf-8').read()
fill = {'keepNice': [('T points', '60 points'), ('N frames', '8 frames')], 'redLost': [('{r:N}', '{r:4}')], 'buy1': [('NAME', 'Quick growth pin')]}


def words(key):
    line = re.search(r"^  %s:'(.*?)'[,}]" % key, guide, re.M).group(1)
    for a, b in fill.get(key, []):
        assert a in line, (key, a)
        line = line.replace(a, b)
    line = re.sub(r'\{u:([^{}]*)\}', r'<u>\1</u>', line)
    return re.sub(r'\{([vr$gt]):([^{}]*)\}', lambda m: '<span class="fk-%s">%s</span>' % ('m' if m[1] == '$' else m[1], m[2]), line)


out = []
for group, sub, key, items in json.load(open('tools/host-art/lines.json')):
    rows = []
    for it in items:
        f, k = it[0], it[2] if len(it) > 2 else key
        p = f'poses/reduced/pose-{f[1:]}.png' if f[0] == 'p' else f'script/reduced/line-{f}.png'
        art = 'data:image/png;base64,' + base64.b64encode(open('assets/pixellab/host/' + p, 'rb').read()).decode()
        rows.append([f, it[1], art, words(k), 'You beat Pin quota!' if k == 'cheer' else ''])
    out.append([group, sub, rows])
css = open('tools/host-art/page.html', encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
css = '\n'.join(l for l in css.split('\n') if not re.match(r'\.(big|fit|phone|more)\b', l)).strip()
t = open('tools/host-art/lines.html', encoding='utf-8').read()
for mark, val in (('/*POSES*/[]', json.dumps(out, ensure_ascii=False)), ('/*SHARED*/', css)):
    assert t.count(mark) == 1, mark
    t = t.replace(mark, val)
os.makedirs('labs/host-lines', exist_ok=True)
open('labs/host-lines/index.html', 'w', encoding='utf-8').write(t)
print('built', len(out))
