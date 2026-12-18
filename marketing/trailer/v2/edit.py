#!/usr/bin/env python3
"""Trailer v2 (18 December): Same moment, every alley, as Josh picked it in round 3 (Yes; end card line "Bowling, past 300.").

The whole build, from a frozen game (nothing here edits labs/grown-pins/index.html):
  git archive HEAD labs/grown-pins index.html assets | tar -x -C /tmp/tl-snap-v2
  SNAP=/tmp/tl-snap-v2 RAW=/tmp/trailer-v2 node marketing/trailer/v2/capture.js     footage, 60 fps, virtual clock
  RAW=/tmp/trailer-v2 node marketing/trailer/v2/cards.js                             the text card (crest cards: round 3's, /tmp/trailer-r3/cards)
  RAW=/tmp/trailer-v2 python3 edit.py plan <take>; node sound.js <take>; python3 edit.py mix <take>
  RAW=/tmp/trailer-v2 python3 edit.py sheet <take> <file.jpg>                       check the stills, then encode once:
  RAW=/tmp/trailer-v2 python3 edit.py video <take> video/same-<take>-9x16.mp4
  RAW=/tmp/trailer-v2 python3 checks.py                                              the comfort reviewer's motion and flash tools, and more
takes: long (50.9 s), short (30 s), loop (7.5 s, silent)
  plan  resolve the shots; write <RAW>/out/<take>-plan.json (for sound.js); print the shot list and the rule counts
  mix   mix sound.js's renders into <RAW>/out/<take>.wav at about -16 LUFS, true peak under -1 dBTP
  still <take> <t> ...   composed frames at times t (s) -> <RAW>/out/stills/

The brief's hard rules, built in: one locked frame for every lane shot (the game's readout, 1080x84, in the top 120 px band; the 180x300 lane
x6 nearest-neighbour below it); full screens (crest cards, the end card) at the game's own size; no zoom, no pan, no crossfade, no black. Shot
lengths are whole beats of hall (92 bpm, a beat 0.652 s), cuts on beats. A lane shot is the same moment of one ball (from a beat or two before
the hit until its pops settle; it ends before the board advances, or after the advance is done), never trimmed inside.
"""
import json, os, sys, subprocess, math, wave
import numpy as np, cv2

RAW = os.environ.get('RAW', '/tmp/trailer-v2')
R3 = os.environ.get('R3', '/tmp/trailer-r3')
OUT = os.path.join(RAW, 'out')
FPS = 60
B = 60 / 92          # a beat of hall
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- sources
# a lane source: <dir>/fNNNN.png (180x300 canvas), fNNNN-goal.png (the readout), meta.json (frames with t in ms, sounds with t in s);
# ov: <dir>/ov-NNNN.png, the game's HTML over the lane (climax takes only)
SRC = {
    'h1': (RAW, 'harbord/f1'), 'h4': (RAW, 'harbord/f4'), 'h6': (RAW, 'harbord/f6'),
    'beacon': (RAW, 'alleys/beacon'), 'bremner': (RAW, 'alleys/computer'), 'leslie': (RAW, 'alleys/lake'), 'allan': (RAW, 'alleys/sinkhole'),
    'gators': (RAW, 'bosses/short'), 'grizzlies': (RAW, 'bosses/bolted'),
    'climax': (RAW, 'climax'),
}
CARDS = {'crestG': os.path.join(R3, 'cards', 'crest-short.png'), 'crestGr': os.path.join(R3, 'cards', 'crest-bolted.png'),
         'crestR': os.path.join(R3, 'cards', 'crest-early.png'), 'end': os.path.join(RAW, 'cover', 'past300.png')}
ADV = os.path.join(RAW, 'cards', 'card-advance.png')  # the game's own hint line in its toast look (cards.js), 1080x360 RGBA, centred at y 1230

_meta = {}
def meta(k):
    if k not in _meta:
        root, d = SRC[k]; m = json.load(open(os.path.join(root, d, 'meta.json')))
        fr = m['frames']
        if any(f.get('bd') for f in fr):   # a climax take: it ends on the last frame the game shows its boss-beaten stamp (the edit holds it)
            last = max(i for i, f in enumerate(fr) if f.get('bd')); fr = m['frames'] = fr[:last + 1]
        m['_n'] = [f.get('n', i) for i, f in enumerate(fr)]        # file numbers (v2 names files by frame number, v1 by index: the same at 60 fps)
        m['_t'] = np.array([f['t'] / 1000 for f in fr])
        m['_dir'] = os.path.join(root, d)
        _meta[k] = m
    return _meta[k]

def ev_frame(m, k):   # the frame drawn at the first event k
    t = next(e['t'] for e in m['snd'] if e['k'] == k); return int(np.argmin(np.abs(m['_t'] - t)))

# ---------------------------------------------------------------- shots
# L(id, src, beats, hit): a lane shot; hit = beats from the cut to the ball's impact. C(id, card, beats). sting: the rivals sting placed so its
# big hit (1.47 s in) lands on the cut out of the card. card: (file, from beat, to beat) laid over the lane.
def L(id, src, b, hit, **o): return dict(id=id, k='lane', src=src, b=b, hit=hit, **o)
def C(id, b, **o): return dict(id=id, k='card', src=id, b=b, **o)

LONG = [
    L('first', 'h1', 11, 2, card=(ADV, 6, 11)),    # Harbord Lanes, game 4, frame 1: four down, the six left advance and show 2; the card once
                                                   # the advance has slowed (under 5% of the frame moving), 3.26 s for its 33 characters
    L('hit4', 'h4', 4, 2),                         # frame 4: +8 off the front row, 9 to 21
    L('hit6', 'h6', 7, 1, win=True),               # frame 6: +32 +32 off the Anchors; the readout turns at 147 of 100 (the game won)
    L('beacon', 'beacon', 4, 1),                   # Beacon Lanes, game 5: 93 of 125, 110 when the ball is done
    C('crestG', 3, sting=True),                    # The Gators
    L('gators', 'gators', 5, 1),                   # Riverdale Lanes, game 6, Short line: two pins cross, -4 -8
    L('bremner', 'bremner', 4, 1),                 # Bremner Lanes, game 8: the Lantern's neighbours, 213 of 240
    C('crestGr', 3),                               # The Grizzlies (no sting: two at most)
    L('grizzlies', 'grizzlies', 4, 1),             # Sherbourne Alley, game 9, Bolted rack
    L('leslie', 'leslie', 4, 1),                   # Leslie Spit Lanes, game 11: 302 of 425
    L('allan', 'allan', 4, 1),                     # Allan Gardens Lanes, game 14: 484 of 645 (566 when done)
    C('crestR', 3, sting=True),                    # The Roosters
    L('climax', 'climax', 16, 5, last=True),       # Tower Lanes, game 18, frame 8 of 8: Last frame, need 257; 321 for the ball; BEATEN
    C('end', 6, runwon=True),                      # the cover, no Play, "Bowling, past 300."
]
SHORT = [
    L('first', 'h1', 11, 2, card=(ADV, 6, 11)),
    L('hit6', 'h6', 4, 2),
    L('bremner', 'bremner', 3, 1),
    L('allan', 'allan', 3, 1),
    C('crestR', 3, sting=True),
    L('climax', 'climax', 16, 5, last=True),
    C('end', 6, runwon=True),
]
LOOP = [L('beacon', 'beacon', 2.5 / B, 1), L('bremner', 'bremner', 2.5 / B, 1), L('allan', 'allan', 2.5 / B, 1)]   # silent, seconds not beats
TAKES = {'long': LONG, 'short': SHORT, 'loop': LOOP}

# hall's arrangement by bar line (beat, arrangement); the game's own levels (BD ARR), plus v1's 'rhythm' (bass and drums) under the first card
ARRS = {
    'long': [(0, 'lane'), (4, 'rhythm'), (12, 'lane'), (28, 'boss'), (32, 'lane'), (40, 'boss'), (44, 'lane'), (56, 'boss'), (72, 'shop')],
    'short': [(0, 'lane'), (4, 'rhythm'), (12, 'lane'), (24, 'boss'), (40, 'shop')],
}
LEVEL = {'lane': dict(bass=1, keys=1, lead=1, drums=1, organ=0, drive=0), 'shop': dict(bass=.75, keys=.8, lead=0, drums=.4, organ=0, drive=0),
         'boss': dict(bass=.9, keys=.25, lead=.5, drums=1, organ=.8, drive=1), 'rhythm': dict(bass=1, keys=0, lead=0, drums=1, organ=0, drive=0)}
PARTS = ['bass', 'keys', 'lead', 'drums', 'organ', 'drive']

def resolve(take):
    shots = []; t = 0.0
    for sh in TAKES[take]:
        sh = dict(sh); sh['a'] = t; sh['d'] = sh['b'] * B
        sh['f0'] = int(round(t * FPS)); sh['n'] = int(round((t + sh['d']) * FPS)) - sh['f0']
        if sh['k'] == 'lane':
            m = meta(sh['src']); imp = ev_frame(m, 'impact'); sh['in'] = imp - int(round(sh['hit'] * B * FPS)); sh['imp'] = imp
            if sh.get('last'): sh['in'] = max(1, sh['in'])   # the climax takes: the game draws its Last frame card from their second frame
            assert sh['in'] >= 0, (sh['id'], sh['in'])
        shots.append(sh); t += sh['d']
    return shots, t

# ---------------------------------------------------------------- pictures
_img = {}
def img(f, flags=cv2.IMREAD_COLOR):
    if f not in _img:
        if len(_img) > 300: _img.clear()
        im = cv2.imread(f, flags)
        if im is None: raise FileNotFoundError(f)
        _img[f] = im
    return _img[f]

def overlay(fr, ov, cx, cy):
    h, w = ov.shape[:2]; x = int(round(cx - w / 2)); y = int(round(cy - h / 2))
    x0, y0 = max(0, x), max(0, y); x1, y1 = min(fr.shape[1], x + w), min(fr.shape[0], y + h)
    o = ov[y0 - y:y1 - y, x0 - x:x1 - x]
    if o.shape[2] == 4:
        a = o[:, :, 3:4].astype(np.float32) / 255
        fr[y0:y1, x0:x1] = (o[:, :, :3] * a + fr[y0:y1, x0:x1] * (1 - a)).astype(np.uint8)
    else: fr[y0:y1, x0:x1] = o

def lane_frame(src, i):
    m = meta(src); i = max(0, min(len(m['_n']) - 1, i)); n = m['_n'][i]; d = m['_dir']
    g = img(os.path.join(d, 'f%04d-goal.png' % n))
    if g.shape[1] != 1080: g = cv2.resize(g, (1080, 84), interpolation=cv2.INTER_AREA)   # the climax readout, drawn at device scale 3.5
    fr = np.empty((1920, 1080, 3), np.uint8); fr[:] = g[1, 1]; fr[18:102] = g
    ln = cv2.resize(img(os.path.join(d, 'f%04d.png' % n)), (1080, 1800), interpolation=cv2.INTER_NEAREST)
    ovf = os.path.join(d, 'ov-%04d.png' % n)
    if os.path.exists(ovf):   # the game's HTML over the lane (Last frame card, the ball's 321 card, the boss-beaten stamp)
        ov = cv2.imread(ovf, cv2.IMREAD_UNCHANGED); h = min(1800, ov.shape[0])
        if ov[:h, :, 3].any():
            a = ov[:h, :, 3:4].astype(np.float32) / 255; ln[:h] = (ov[:h, :, :3] * a + ln[:h] * (1 - a)).astype(np.uint8)
    fr[120:1920] = ln
    return fr

def compose(sh, j):
    if sh['k'] == 'card':
        im = img(CARDS[sh['src']])
        return im if im.shape[:2] == (1920, 1080) else cv2.resize(im, (1080, 1920), interpolation=cv2.INTER_NEAREST)
    fr = lane_frame(sh['src'], sh['in'] + j)   # past the take's last frame (the climax, after the game lifts its stamp) the last frame holds
    if sh.get('card'):
        f, b0, b1 = sh['card']
        if b0 * B * FPS <= j < b1 * B * FPS: overlay(fr, img(f, cv2.IMREAD_UNCHANGED), 540, 1230)
    return fr

def frames(take):
    shots, total = resolve(take)
    for sh in shots:
        for j in range(sh['n']): yield compose(sh, j)

# ---------------------------------------------------------------- the plan (and the rule counts)
RING = {'win', 'runWon', 'bossAppear', 'bossBeaten', 'last'}
def plan(take):
    shots, total = resolve(take); segs = []
    for sh in shots:
        evs = []
        if sh['k'] == 'lane':
            m = meta(sh['src']); i0 = sh['in']; i1 = min(len(m['_t']) - 1, i0 + sh['n'])
            t0 = m['_t'][i0] - .5 / FPS; t1 = (m['_t'][i0] + sh['n'] / FPS) - .5 / FPS; n = 0
            for e in m['snd']:
                if e['k'] == 'newBall': n = 0
                args = e['args']
                if e['k'] == 'pin':   # the pin ladder climbs from where the ball was
                    args = [args[0], dict(args[1] if len(args) > 1 and isinstance(args[1], dict) else {}, n=n)]; n += 1
                if e['k'] in ('runWon', 'win'): continue        # the run-won chord goes on the end card; the win sting is placed below
                t = e['t']
                if e['k'] == 'roll' and t < t0 and e.get('stop', 1e9) > t0:
                    evs.append(dict(k='roll', args=args, at=sh['a'], stop=sh['a'] + e['stop'] - t0, ring=False)); continue
                if t0 <= t < t1:
                    ev = dict(k=e['k'], args=args, at=sh['a'] + (t - t0), ring=e['k'] in RING)
                    if 'stop' in e: ev['stop'] = sh['a'] + (e['stop'] - t0)
                    evs.append(ev)
            if sh.get('win'):   # the game's win sting moved to the moment the readout turns (as v1); the game plays it 1.2 s later
                fr = m['frames']; k = next(i for i, f in enumerate(fr) if f['m'] == 'over' and f['tot'] != fr[i - 1]['tot'])
                if i0 <= k < i0 + sh['n']: evs.append(dict(k='win', args=[{'over': 1.47}], at=sh['a'] + (k - i0) / FPS, ring=True))
        if sh.get('sting'): evs.append(dict(k='bossAppear', args=[], at=sh['a'] + sh['d'] - 1.47, ring=True))
        if sh.get('runwon'): evs.append(dict(k='runWon', args=[], at=sh['a'] - .75, ring=True))
        evs.sort(key=lambda x: x['at'])
        segs.append(dict(id=sh['id'], out0=min([sh['a']] + [e['at'] for e in evs]), out_end=sh['a'] + sh['d'], events=evs))
    mus = None
    if take in ARRS: mus = dict(song='hall', bar=4 * B, bars=int(math.ceil(total / (4 * B))) + 1, arrs=ARRS[take])
    pl = dict(take=take, total=total, segs=segs, music=mus, shots=[{k: v for k, v in sh.items() if k != 'card'} for sh in shots])
    json.dump(pl, open(os.path.join(OUT, take + '-plan.json'), 'w'), indent=1, default=str)
    for sh in shots:
        extra = ''
        if sh['k'] == 'lane':
            m = meta(sh['src']); fr = m['frames']; e = min(len(fr) - 1, sh['in'] + sh['n'] - 1)
            extra = 'src %d-%d of %d, hit at %d, readout %s -> %s, mode at cut %s%s' % (sh['in'], sh['in'] + sh['n'] - 1, len(fr), sh['imp'], fr[sh['in']]['tot'], fr[e]['tot'], fr[e]['m'],
                                                                                    ' (holds the last frame %.2f s)' % ((sh['in'] + sh['n'] - len(fr)) / FPS) if sh['in'] + sh['n'] > len(fr) else '')
        print('%-10s %6.2f-%6.2f  %5.2f s %5.2f beats  %s' % (sh['id'], sh['a'], sh['a'] + sh['d'], sh['d'], sh['b'], extra))
    d = [sh['d'] for sh in shots]; cuts = [sh['a'] for sh in shots[1:]]
    win = max(sum(1 for c in cuts if t <= c < t + 10) for t in np.arange(0, max(total - 10, 0) + .01, 1 / FPS)) if total > 10 else len(cuts)
    run2 = 0; best = 0
    for x in d:
        run2 = run2 + 1 if x < 2 else 0; best = max(best, run2)
    print('total %.2f s (%d frames); %d shots; median %.2f s; shortest %.2f s; most cuts in any 10 s: %d; most shots in a row under 2 s: %d'
          % (total, int(round(total * FPS)), len(shots), float(np.median(d)), min(d), win, best))
    print('beats of each cut:', [round(sh['a'] / B, 2) for sh in shots[1:]])

# ---------------------------------------------------------------- mix
SR = 48000
DUCK = {'win': (.4, 1.3), 'bossAppear': (.2, 2.6), 'runWon': (.22, 3.6), 'bossBeaten': (.3, 2.2)}   # the game's SND.duck for each sting
MUSIC_GAIN = 10 ** (4 / 20)   # the band 4 dB up on the game's own balance (v1): a trailer bed sits nearer than in-game music

def rd(f): return np.fromfile(f, dtype=np.float32)

def mix(take):
    pl = json.load(open(os.path.join(OUT, take + '-plan.json'))); total = pl['total']
    N = int(math.ceil(total * SR)); PRE = .1
    fx = np.zeros(N + SR * 5, np.float32); tt = np.arange(N) / SR
    for i, sg in enumerate(pl['segs']):
        for part in ('gated', 'ring'):
            f = os.path.join(OUT, 'snd', '%s-seg%02d-%s.f32' % (take, i, part))
            if not os.path.exists(f): continue
            x = rd(f)[int(PRE * SR):]; a = int(round(sg['out0'] * SR))
            if part == 'gated':   # faded over 0.2 s from the cut
                end = int(round((sg['out_end'] - sg['out0']) * SR)); env = np.ones(len(x), np.float32); k = int(.2 * SR)
                env[end:end + k] = np.linspace(1, 0, len(env[end:end + k])); env[end + k:] = 0; x = x * env
            fx[a:a + len(x)] += x
    fx = fx[:N]
    mus = np.zeros(N, np.float32); m = pl['music']
    if m:
        # each part's level through the cut: the game's BD.setMode, every part to its arrangement's level with a 0.1 s time constant,
        # here started 0.05 s before the bar line so the downbeat comes in at about the new level
        for p in PARTS:
            x = rd(os.path.join(OUT, 'snd', '%s-stem-%s.f32' % (take, p)))[int(PRE * SR):][:N]
            g = np.zeros(N, np.float32); cur = LEVEL[m['arrs'][0][1]][p]; g[:] = cur
            for beat, arr in m['arrs'][1:]:
                t = beat * B - .05; i = max(0, int(round(t * SR))); tgt = LEVEL[arr][p]
                if tgt == cur: continue
                g[i:] = tgt + (cur - tgt) * np.exp(-(tt[i:] - t) / .1); cur = tgt
            mus[:len(x)] += x * g[:len(x)]
        # the music sinks over the end card's last 1.3 s
        e = np.ones(N, np.float32); k = int(1.3 * SR); e[-k:] = np.linspace(1, 0, k) ** 1.5; mus *= e
    duck = np.ones(N, np.float32)
    for sg in pl['segs']:
        for e in sg['events']:
            if e['k'] in DUCK:
                d, ln = DUCK[e['k']]; t = e['at']; g = np.ones(N, np.float32)
                m1 = (tt >= t) & (tt < t + ln); g[m1] = d + (1 - d) * np.exp(-(tt[m1] - t) / .03)
                m2 = tt >= t + ln; g[m2] = 1 - (1 - d) * np.exp(-(tt[m2] - t - ln) / .3)
                duck = np.minimum(duck, g)
    y = fx + mus * duck * MUSIC_GAIN
    raw = os.path.join(OUT, take + '-raw.wav'); w = wave.open(raw, 'wb'); w.setnchannels(1); w.setsampwidth(4); w.setframerate(SR)
    pk = float(np.max(np.abs(y))) or 1; y = y / pk * .5   # headroom; loudness set below
    w.writeframes((np.clip(y, -1, 1) * 2147483647).astype('<i4').tobytes()); w.close()
    # loudness: gain to about -16 LUFS, then a fast limiter at -2.5 dBFS (the pin cracks are the peaks; the band is far below it), measured
    # and set again once; the true peak is checked on the final AAC as well
    out = os.path.join(OUT, take + '.wav'); gain = -16 - lufs(raw)
    for _ in range(3):
        subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', raw, '-af', 'volume=%.2fdB,alimiter=limit=%.4f:attack=1:release=60:level=false,aresample=48000' % (gain, 10 ** (-2.5 / 20)),
                        '-ac', '2', '-c:a', 'pcm_s16le', out], check=True)
        got = lufs(out)
        if abs(got + 16) < .15: break
        gain += -16 - got
    print('mix', take, 'gain %+.1f dB ->' % gain, loud(out))

def lufs(f):
    import re
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', r[r.rindex('Summary:'):]).group(1))

def loud(f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    import re
    I = re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1); TP = re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1)
    return 'I %s LUFS, true peak %s dBTP' % (I, TP)

# ---------------------------------------------------------------- outputs
def still(take, ts):
    shots, total = resolve(take); os.makedirs(os.path.join(OUT, 'stills'), exist_ok=True)
    for t in ts:
        f = int(round(float(t) * FPS)); sh = next(s for s in shots if s['f0'] <= f < s['f0'] + s['n'])
        fn = os.path.join(OUT, 'stills', '%s-%05.2f.png' % (take, float(t))); cv2.imwrite(fn, compose(sh, f - sh['f0'])); print(fn, sh['id'])

def sheet(take, out, every=1.0, cols=8):
    shots, total = resolve(take); ims = []
    for t in np.arange(0, total - 1e-6, every):
        f = int(round(t * FPS)); sh = next(s for s in shots if s['f0'] <= f < s['f0'] + s['n'])
        im = cv2.resize(compose(sh, f - sh['f0']), (180, 320), interpolation=cv2.INTER_AREA)
        cv2.putText(im, '%.0f %s' % (t, sh['id']), (4, 314), cv2.FONT_HERSHEY_SIMPLEX, .4, (255, 255, 255), 1); ims.append(im)
    while len(ims) % cols: ims.append(np.zeros_like(ims[0]))
    rows = [np.concatenate(ims[i:i + cols], 1) for i in range(0, len(ims), cols)]
    cv2.imwrite(out, np.concatenate(rows, 0), [cv2.IMWRITE_JPEG_QUALITY, 85]); print(out)

def video(take, out, crf='20'):
    shots, total = resolve(take); audio = take != 'loop'
    cmd = ['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1080x1920', '-r', str(FPS), '-i', '-']
    if audio: cmd += ['-i', os.path.join(OUT, take + '.wav')]
    cmd += ['-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=neighbor,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', crf,
            '-tune', 'animation', '-x264-params', 'keyint=120', '-threads', '2',
            '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart']
    cmd += (['-c:a', 'aac', '-b:a', '160k', '-ar', '48000'] if audio else ['-an'])
    cmd += ['-frames:v', str(sum(sh['n'] for sh in shots)), out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for fr in frames(take): p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait(); print(out, os.path.getsize(out) // 1024, 'KB')

if __name__ == '__main__':
    cmd, take = sys.argv[1], sys.argv[2]
    if cmd == 'plan': plan(take)
    elif cmd == 'mix': mix(take)
    elif cmd == 'still': still(take, sys.argv[3:])
    elif cmd == 'sheet': sheet(take, sys.argv[3])
    elif cmd == 'video': video(take, sys.argv[3], *(sys.argv[4:5]))
