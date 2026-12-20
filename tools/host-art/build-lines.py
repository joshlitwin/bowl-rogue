#!/usr/bin/env python3
"""Build labs/host-lines/index.html from tools/host-art/lines.html, lines.json and the reduced frames.

usage: python3 tools/host-art/build-lines.py      (from the repo root, after prep.py assets/pixellab/host/script)
One card a line, in the order a new player meets them (the order and numbers are a real first run's, from
tools/first-run-guide-auto.js), with three suggested pictures, the first one preselected. The words are read from FR_W in
labs/first-run-guide/. The shared styles come from page.html (the portrait picks page).
"""
import base64, json, os, re

guide = open('labs/first-run-guide/index.html', encoding='utf-8').read()
spec = json.load(open('tools/host-art/lines.json'))


def words(key, fill):
    line = re.search(r"^  %s:'(.*?)'[,}]" % key, guide, re.M).group(1)
    for a, b in fill.items():
        assert a in line, (key, a)
        line = line.replace(a, b)
    assert not re.search(r'\b([A-Z]{3,}|[A-Z])\b', re.sub(r'READY|THROW|\bI\b|\bA\b', '', line)), (key, line)   # a blank left unfilled
    line = re.sub(r'\{u:([^{}]*)\}', r'<u>\1</u>', line)
    return re.sub(r'\{([vr$gt]):([^{}]*)\}', lambda m: '<span class="fk-%s">%s</span>' % ('m' if m[1] == '$' else m[1], m[2]), line)


def art(f):
    p = 'reduced/host-10' if f == 'h' else f'poses/reduced/pose-{f[1:]}' if f[0] == 'p' else f'script/reduced/line-{f}'
    return 'data:image/png;base64,' + base64.b64encode(open(f'assets/pixellab/host/{p}.png', 'rb').read()).decode()


pics = {f: [name, art(f)] for f, name in spec['pictures']}
groups = []
for title, lines in spec['groups']:
    rows = []
    for key, sug, *fill in lines:
        sug = sug.split()
        assert len(sug) == 3 and all(s in pics for s in sug), key
        head = {'cheer': 'You beat Pin quota!'}.get(key, '')
        text = words(key, fill[0] if fill else {})
        if key == 'welcome':
            head, text = text, ''
        if key == 'goal':
            head, text = text, words('lead', {})
        rows.append([key, text, sug, head])
    groups.append([title, rows])
css = open('tools/host-art/page.html', encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
css = '\n'.join(l for l in css.split('\n') if not re.match(r'\.(big|fit|phone|more|btns|chips|take)\b', l)).strip()
t = open('tools/host-art/lines.html', encoding='utf-8').read()
for mark, val in (('/*PICS*/{}', pics), ('/*GROUPS*/[]', groups), ('/*SHARED*/', css)):
    assert t.count(mark) == 1, mark
    t = t.replace(mark, val if isinstance(val, str) else json.dumps(val, ensure_ascii=False))
os.makedirs('labs/host-lines', exist_ok=True)
open('labs/host-lines/index.html', 'w', encoding='utf-8').write(t)
print('built', sum(len(g[1]) for g in groups), 'lines,', len(pics), 'pictures')
