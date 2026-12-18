#!/usr/bin/env python3
"""Trailer round 3 (18 December): one still per shot, in the shot's final framing, from the real game's frames.

usage: python3 marketing/trailer/round-3/stills.py      -> marketing/trailer/round-3/stills/<name>.jpg (540x960, JPEG q82)

Every still is composed at the video's real size (1080x1920) and halved (2x2 blocks of equal pixels average to the same pixel, so the lane stays
sharp at x3), as the edit would frame it:
  wide   the home framing: the game's score readout (1080x84) in the top 120 px band on its own colour, the 180x300 lane x6 below. Every lane
         shot in every direction uses it; the readout never moves.
  screen a full-frame screen at the game's own scale (device scale 3): the Pro shop, the prize machine, a crest card, the end card.
  score  (not used this round: no punch-in on the peak; the game's own 321 card and BEATEN stamp carry it)
Cards (text) are laid at y 1230; the game's own Last frame card likewise.
Sources: /tmp/trailer-r3 (capture.js: the Harbord Lanes climb, the shop, the claw, the cover, the boss cards; cards.js: crest and text cards),
/tmp/trailer-v1 (v1's raw footage: the alleys, the bosses, the climax), marketing/trailer/round-2/stills (College Lanes, game 1, for Bowling, then not).
"""
import json, os
import numpy as np, cv2

HERE = os.path.dirname(os.path.abspath(__file__))
R3 = os.environ.get('RAW', '/tmp/trailer-r3')
V1 = os.environ.get('V1', '/tmp/trailer-v1')
R2 = os.path.join(HERE, '..', 'round-2', 'stills')
OUT = os.path.join(HERE, 'stills')
os.makedirs(OUT, exist_ok=True)
FPS = 60

def rd(f, flags=cv2.IMREAD_COLOR):
    im = cv2.imread(f, flags)
    if im is None: raise FileNotFoundError(f)
    return im

def nn(im, k): return cv2.resize(im, (im.shape[1] * k, im.shape[0] * k), interpolation=cv2.INTER_NEAREST)

def overlay(fr, ov, cx, cy):
    h, w = ov.shape[:2]; x = int(round(cx - w / 2)); y = int(round(cy - h / 2))
    o = ov[max(0, -y):h - max(0, y + h - fr.shape[0]), max(0, -x):w - max(0, x + w - fr.shape[1])]
    y0, x0 = max(0, y), max(0, x); hh, ww = o.shape[:2]
    if o.shape[2] == 4:
        a = o[:, :, 3:4].astype(np.float32) / 255
        fr[y0:y0 + hh, x0:x0 + ww] = (o[:, :, :3] * a + fr[y0:y0 + hh, x0:x0 + ww] * (1 - a)).astype(np.uint8)
    else: fr[y0:y0 + hh, x0:x0 + ww] = o

# ---------------------------------------------------------------- picking frames
def meta(root, src): return json.load(open(os.path.join(root, src, 'meta.json')))

def r3_frame(src, rule):
    """round-3 throws (capture.js): files are named by the 60 fps frame number n; grabs every 2nd-6th frame."""
    m = meta(R3, src); fr = m['frames']
    t_imp = next(e['t'] for e in m['snd'] if e['k'] == 'impact')
    n_of_t = lambda t: min(fr, key=lambda f: abs(f['t'] / 1000 - t))['n']
    near = lambda n: min(fr, key=lambda f: abs(f['n'] - n))['n']
    kind, k = rule
    if kind == 'last': n = fr[-1]['n']
    elif kind == 'n': n = near(k)
    elif kind == 'impact': n = near(n_of_t(t_imp) + k)
    elif kind == 'drop':   # k frames after the readout first changes during the advance (a pin over the red line)
        st = [f for f in fr if f['m'] == 'step']; d = next(f for f in st if f['tot'] != st[0]['tot']); n = near(d['n'] + k)
    else: raise ValueError(kind)
    b = os.path.join(R3, src, 'f%04d' % n)
    return b + '.png', b + '-goal.png'

def v1_frame(src, rule):
    """v1's throws: files are named by frame index, every frame at 60 fps."""
    m = meta(V1, src); fr = m['frames']
    kind, k = rule
    if kind == 'i': i = k
    elif kind == 'last': i = len(fr) - 1
    elif kind == 'impact':
        t = next(e['t'] for e in m['snd'] if e['k'] == 'impact'); i = int(np.argmin([abs(f['t'] / 1000 - t) for f in fr])) + k
    elif kind == 'drop':
        st = [j for j, f in enumerate(fr) if f['m'] == 'step']; i = next(j for j in st if fr[j]['tot'] != fr[st[0]]['tot']) + k
    else: raise ValueError(kind)
    i = max(0, min(len(fr) - 1, i)); b = os.path.join(V1, src, 'f%04d' % i)
    return b + '.png', b + '-goal.png'

# ---------------------------------------------------------------- framings
def wide(lane_png, goal_png, cards=(), page_lane=None):
    fr = np.zeros((1920, 1080, 3), np.uint8); g = rd(goal_png)
    if g.shape[1] != 1080: g = cv2.resize(g, (1080, 84), interpolation=cv2.INTER_AREA)
    ln = nn(rd(lane_png), 6)
    if page_lane:   # the page's own lane rectangle at x6 with the game's HTML over it; its top 162 px are under the page’s header, so the canvas stays there
        pl = rd(page_lane); ln[162:pl.shape[0]] = pl[162:1800]
    fr[:] = g[1, 1]; fr[18:102] = g; fr[120:1920] = ln
    for c in cards: overlay(fr, rd(c, cv2.IMREAD_UNCHANGED), 540, 1230)
    return fr

def screen(png):
    im = rd(png)
    if im.shape[:2] != (1920, 1080): im = cv2.resize(im, (1080, 1920), interpolation=cv2.INTER_NEAREST)
    return im

def score(goal_x9):
    g = rd(goal_x9); fr = np.zeros((1920, 1080, 3), np.uint8); fr[:] = g[1, 1]
    x0, y0 = 198, 834; w = min(g.shape[1], 1080 - x0); fr[y0:y0 + g.shape[0], x0:x0 + w] = g[:, :w]
    return fr

C = lambda f: os.path.join(R3, 'cards', f)
ADV, BOWL, TOAST = C('card-advance.png'), C('card-bowling.png'), os.path.join(V1, 'cards', 'lastframe-p.png')
BT = lambda n: (os.path.join(R3, 'beaten', n + '.png'), os.path.join(R3, 'beaten', n + '-goal.png'), (), os.path.join(R3, 'beaten', n + '-lane.png'))
R2W = lambda n: (os.path.join(R2, n + '.png'), os.path.join(R2, n + '-goal.png'))

STILLS = {
    # Harbord Lanes (the lounge look, whose song is hall), game 4, played ball by ball: the same seed and throws as v1's climb
    'h-first':   lambda: wide(*r3_frame('aimrec/f1', ('last', 0)), cards=[ADV]),
    'h-first-hit': lambda: wide(*r3_frame('aimrec/f1', ('impact', 24))),
    'h-f2-aim':  lambda: wide(*r3_frame('aimrec/f2', ('n', 30))),
    'h-4s':      lambda: wide(*r3_frame('aimrec/f2', ('last', 0))),
    'h-8s':      lambda: wide(*r3_frame('aimrec/f3', ('last', 0))),
    'h-hit4':    lambda: wide(*r3_frame('aimrec/f4', ('impact', 30))),
    'h-aim':     lambda: wide(*r3_frame('aimrec/f5', ('n', 58))),
    'h-red':     lambda: wide(*r3_frame('aimrec/f5', ('drop', 12))),
    'h-won':     lambda: wide(*r3_frame('aimrec/f6', ('n', 318))),
    'h-hit6':    lambda: wide(*r3_frame('aimrec/f6', ('impact', 40))),
    # v1's footage, now in the home framing only
    'beacon':    lambda: wide(*v1_frame('alleys/beacon', ('impact', 26))),
    'bremner':   lambda: wide(*v1_frame('alleys/computer', ('impact', 26))),
    'leslie':    lambda: wide(*v1_frame('alleys/lake', ('impact', 27))),
    'allan':     lambda: wide(*v1_frame('alleys/sinkhole', ('impact', 26))),
    'gators':    lambda: wide(*v1_frame('bosses/short', ('drop', 14))),
    'grizzlies': lambda: wide(*v1_frame('bosses/bolted', ('impact', 24))),
    'climax-aim': lambda: wide(*v1_frame('climax/x', ('i', 20)), cards=[TOAST]),
    'climax-hit': lambda: wide(*v1_frame('climax/x', ('impact', 40))),
    # the same ball, the page's own lane at x6 with the game's HTML over it: the ball's card (321), then the boss-beaten stamp
    'climax-321': lambda: wide(*BT('s13')),
    'beaten':    lambda: wide(*BT('s23')),
    # screens at the game's own scale
    'shop-place': lambda: screen(os.path.join(R3, 'place', 'place.png')),
    'claw':      lambda: screen(os.path.join(R3, 'claw', 'f0120.png')),
    'crest-gators': lambda: screen(C('crest-short.png')),
    'crest-grizzlies': lambda: screen(C('crest-bolted.png')),
    'crest-roosters': lambda: screen(C('crest-early.png')),
    'end-none':  lambda: screen(os.path.join(R3, 'cover', 'none.png')),
    'end-free':  lambda: screen(os.path.join(R3, 'cover', 'free.png')),
    'end-past300': lambda: screen(os.path.join(R3, 'cover', 'past300.png')),
    # College Lanes, game 1 (round 2's stills): ordinary bowling first
    'c-strike':  lambda: wide(*R2W('bowl-3'), cards=[BOWL]),
    'c-back':    lambda: wide(*R2W('bowl-back')),
    'c-4s':      lambda: wide(*R2W('bowl-4s'), cards=[ADV]),
    'c-8s':      lambda: wide(*R2W('bowl-8s')),
}

if __name__ == '__main__':
    import sys
    want = sys.argv[1:] or list(STILLS)
    for k in want:
        fr = STILLS[k]()
        half = cv2.resize(fr, (540, 960), interpolation=cv2.INTER_AREA)
        cv2.imwrite(os.path.join(OUT, k + '.jpg'), half, [cv2.IMWRITE_JPEG_QUALITY, 82])
        print(k, os.path.getsize(os.path.join(OUT, k + '.jpg')) // 1024, 'KB')
