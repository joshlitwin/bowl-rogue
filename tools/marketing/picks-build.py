#!/usr/bin/env python3
"""Build marketing/picks/index.html from the strategy round JSON and the site directions.
Run from the repo root: python3 tools/marketing/picks-build.py"""
import json, os
R = json.load(open('docs/marketing/strategy/round-1.json'))
DIRS = [
  ('sign-after-dark', 'The Sign After Dark', 'One dark screen built on the cover\'s neon sign.'),
  ('league-night', 'League Night', 'The site as alley paper: lane card, score sheet, league patches.'),
  ('through-the-windows', 'Through the Windows', 'A scroll down through the level backdrops, stranger as you go.'),
]
sections = [{'id': 'site', 'dir': True, 'title': 'Site direction',
  'q': 'Open each on your phone and scroll it. Judge the look and feel; the words are placeholders from the game.',
  'takes': [{'name': n, 'text': d, 'href': f'../directions/{i}/', 'img': f'../directions/{i}/first-390.png'}
            for i, n, d in DIRS if os.path.exists(f'marketing/directions/{i}/index.html')]}]
TITLES = {'pitch': 'The pitch', 'how-it-plays': 'How it plays', 'dateline': 'Name story: under the logo',
  'colophon': 'Name story: lower down', 'credit': 'Credit line', 'launch-note': 'The note you send with the link',
  'studio-name': 'Studio name (the hub for all your games)'}
for q in R['questions']:
    takes = []
    for t in q['takes']:
        tk = {'name': t['name'], 'text': t['text'], 'tradeoff': t.get('tradeoff', ''), 'recommended': t.get('recommended', False)}
        if 'domains' in t:
            d = t['domains']; parts = [f"{k}: {v}" for k, v in d.items()]
            tk['meta'] = 'Domains: ' + '; '.join(parts) + '. Existing: ' + t.get('existing', '')
            tk['text'] = t['text']
        takes.append(tk)
    sections.append({'id': q['id'], 'title': TITLES.get(q['id'], q['question']), 'q': q['question'], 'takes': takes})
html = open('tools/marketing/picks-template.html').read().replace('/*DATA*/null', json.dumps({'sections': sections}, ensure_ascii=False))
open('marketing/picks/index.html', 'w').write(html)
print('sections', len(sections), 'directions', len(sections[0]['takes']))
