#!/usr/bin/env python3
"""Build marketing/picks/round-N/index.html from docs/marketing/strategy/round-N.json. Run from the repo root: python3 tools/marketing/picks-build-r2.py [N] (default 2)."""
import json, os, sys
N = sys.argv[1] if len(sys.argv) > 1 else '2'
R = json.load(open(f'docs/marketing/strategy/round-{N}.json'))
T = {'pitch': 'The pitch (the line under the logo)', 'colophon': 'About the name (lower down the page)', 'how-a-run-works': 'How a run works (below How it plays)', 'run': 'How a run works (below How it plays)'}
secs = []
for q in R['questions']:
    secs.append({'id': q['id'], 'title': T.get(q['id'], q['question']), 'q': q['question'],
                 'takes': [{'name': t['name'], 'text': t.get('text', ''), 'tradeoff': t.get('tradeoff', ''),
                            'recommended': t.get('recommended', False), 'img': t.get('img', ''), 'meta': ' '.join(x for x in [('Angle: ' + t['angle']) if t.get('angle') else '', ('Picture: ' + t['visual']) if isinstance(t.get('visual'), str) else ''] if x)}
                           for t in q['takes']]})
data = {'key': f'mkt-picks-r{N}', 'label': R.get('label') or f"Round {N}, {R.get('date','')}", 'reasons': R.get('reasons', []), 'sections': secs}
os.makedirs(f'marketing/picks/round-{N}', exist_ok=True)
html = open('tools/marketing/picks-template.html').read().replace('/*DATA*/null', json.dumps(data, ensure_ascii=False)).replace('url(fonts/', 'url(../fonts/')
open(f'marketing/picks/round-{N}/index.html', 'w').write(html)
print('round', N, [(s['id'], len(s['takes'])) for s in secs], 'reasons', len(data['reasons']))
