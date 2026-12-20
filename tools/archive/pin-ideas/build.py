# Rebuilds the data inside labs/archive/pin-ideas/index.html from tools/pin-ideas/data.py (python3 tools/pin-ideas/build.py).
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
from data import P, OTHER, FAM
page = os.path.join(here, '../../labs/archive/pin-ideas/index.html')
s = open(page).read()
new = 'const P=' + json.dumps(P, ensure_ascii=False) + ',O=' + json.dumps(OTHER, ensure_ascii=False) + ',FAM=' + json.dumps(FAM, ensure_ascii=False) + ';'
s, n = re.subn(r'const P=\[.*?\],O=\[.*?\],FAM=\{.*?\};', lambda m: new, s, count=1, flags=re.S)
assert n == 1
open(page, 'w').write(s); print(len(P), 'pins,', len(OTHER), 'other ideas')
