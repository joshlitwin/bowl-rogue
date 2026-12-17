#!/usr/bin/env python3
"""Build marketing/picks/round-2/index.html. Run from the repo root."""
import json, os
R = json.load(open('docs/marketing/strategy/round-2.json'))
T = {'pitch': 'The pitch (the line under the logo)', 'colophon': 'About the name (lower down the page)'}
secs = []
for q in R['questions']:
    secs.append({'id': q['id'], 'title': T.get(q['id'], q['question']), 'q': q['question'],
                 'takes': [{'name': t['name'], 'text': t.get('text', ''), 'tradeoff': t.get('tradeoff', ''),
                            'recommended': t.get('recommended', False), 'meta': ('Angle: ' + t['angle']) if t.get('angle') else ''}
                           for t in q['takes']]})
data = {'key': 'mkt-picks-r2', 'label': 'Round 2, 17 December', 'reasons': R.get('reasons', []), 'sections': secs}
os.makedirs('marketing/picks/round-2', exist_ok=True)
html = open('tools/marketing/picks-template.html').read().replace('/*DATA*/null', json.dumps(data, ensure_ascii=False)).replace('url(fonts/', 'url(../fonts/')
open('marketing/picks/round-2/index.html', 'w').write(html)
print('round 2:', [(s['id'], len(s['takes'])) for s in secs], 'reasons', len(data['reasons']))
