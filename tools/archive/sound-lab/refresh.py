#!/usr/bin/env python3
"""Rebuild labs/archive/sound/index.html from the game's sounds (13 December 2026; Josh: "Pls refresh sound lab based on the sounds in the game today").
The page keeps its head and styles; its sound block is the game's (labs/archive/grown-pins/index.html, //SND-START to //SND-END), followed by the game's
own picks, levels and trims, then the lab (tools/sound-lab/lab.js). Re-run after the game's sounds change:  python3 tools/sound-lab/refresh.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
lab_p, game_p = root/'labs/archive/sound/index.html', root/'labs/archive/grown-pins/index.html'
lab, game = lab_p.read_text(), game_p.read_text()
head = lab[:lab.index('//SND-START')]
a = game.index('//SND-START'); b = game.index('//SND-END') + len('//SND-END')
block = game[a:b]
after = game[b:b+20000]
use = re.search(r'SND\.use\(\{.*?\}\)', after, re.S).group(0)
vol = re.search(r'SND\.setVolume\(\{[^)]*\}\);', after).group(0)
trim = re.search(r'Object\.assign\(SND\.trim,\{.*?\}\);', after, re.S).group(0)
setup = '// the game\'s picks, levels and trims (copied from labs/archive/grown-pins/index.html by tools/sound-lab/refresh.py)\n' + use + ';\n' + vol + '\n' + trim + '\n'
js = (root/'tools/sound-lab/lab.js').read_text().replace('/*GAME-SETUP*/', setup)
css = """.cand span{flex:1;min-width:0}
.cand em{flex:none;font:500 11px/1 var(--num);font-style:normal;letter-spacing:.05em;text-transform:uppercase;color:var(--coin);border:1.5px solid var(--coin);border-radius:3px;padding:3px 5px}
.cand[aria-pressed="true"] em{color:var(--ink);border-color:var(--ink)}
.cands.two{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr}
.cands.two .cand{font-size:15px;line-height:1;padding:0 8px;gap:6px;max-height:none}
.cands.two .cand i{display:none}
.cands.two .cand em{font-size:9.5px;padding:2px 3px}
.sub{margin:0;font:400 13px/1.25 var(--num);color:var(--dim);flex:none}
"""
if '.cand em{' not in head:
    head = head.replace('</style>', css + '</style>', 1)
head = head.replace('<label>Music<input id="vMusic" type="range" min="0" max="100" value="60"></label>', '<label>Music<input id="vMusic" type="range" min="0" max="100" value="42"></label>')
page = head + block + '\n' + js + '</script>\n</body>\n</html>\n'
lab_p.write_text(page)
print('wrote', lab_p.relative_to(root), f'{len(page)//1024} KB')
