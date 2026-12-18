#!/usr/bin/env python3
"""Trailer v1 (18 December): the edit. Shot lists, timings and cards as in the round-2 storyboard Josh picked (Pins first, The fun cut).

usage:
  python3 edit.py plan  <take>               resolve the shots against the captures; write <OUT>/<take>-plan.json (sound plan for sound.js)
  python3 edit.py mix   <take>               mix the rendered sound (sound.js) into <OUT>/<take>.wav
  python3 edit.py still <take> <p|l> <t> ... save composed frames at times t (seconds) to <OUT>/stills/
  python3 edit.py video <take> <p|l> <file>  compose every frame (60 fps) and encode once: H.264 (veryfast) yuv420p, AAC, faststart
takes: pins (Pins first), fun (The fun cut), loop (a silent loop cut from Pins first)

Frames: wide = the game's readout (1080x84) in the top 120 px band on its own background colour, the 180x300 lane x6 nearest-neighbour
below (landscape: the readout at full size, the lane x4 below it, rows 0-248, in the middle of 1920x1080); punch = a 90x160 crop of the lane x12 (landscape:
160x90 x12); screen = a full-frame card or the shop counter / claw at device scale; score = the readout at device scale 9, tight on the number.
"""
import json, os, sys, subprocess, math
import numpy as np, cv2

RAW = os.environ.get('RAW', '/tmp/trailer-v1')
OUT = os.environ.get('OUT', os.path.join(RAW, 'out'))
FPS = 60
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- shots
# (id, seconds, source, kind, anchor, offset s, crop, options)
# source: a capture folder under RAW (a throw: climb/f1 ...), or a card file / screen folder; anchor: where the shot's first frame sits in
# the source: impact (the first pin down: the game's impact sound), step (the board starts to advance), over (the game ends), throw,
# frame:N, cont (straight on from the shot before, same source: one continuous take cut to a new framing)
def S(id, d, src, k, anchor=None, off=0.0, crop=None, **o):
    return dict(id=id, d=d, src=src, k=k, anchor=anchor, off=off, crop=crop, **o)

C = [45, 20, 90]
PINS = [
    # cold open: one continuous take of frame 1 (Queen Street Alley, game 4), close, reframed once
    S('open-1', .9, 'climb/f1', 'punch', 'impact', -.9, C),
    S('open-2', 1.0, 'climb/f1', 'punch', 'cont', 0, C),
    S('open-3', 1.1, 'climb/f1', 'punch', 'cont', 0, [55, 20, 90]),
    # the first advance, under the game's own hint line
    S('climb-2s', 2.4, 'climb/f1', 'wide', 'cont', 0, card='advance'),
    # the climb: close on each hit, wide on each advance
    S('climb-hit2', .8, 'climb/f2', 'punch', 'impact', -.3, C),
    S('climb-4s', 1.2, 'climb/f2', 'wide', 'step', -.1),
    S('climb-hit3', .8, 'climb/f3', 'punch', 'impact', -.3, [60, 20, 90]),
    S('climb-8s', 1.2, 'climb/f3', 'wide', 'step', -.1),
    S('climb-hit4', .8, 'climb/f4', 'punch', 'impact', -.3, C),
    S('climb-16s', 1.2, 'climb/f4', 'wide', 'step', -.1),
    # the red line
    S('climb-hit5', .8, 'climb/f5', 'punch', 'impact', -.3, [60, 20, 90]),
    S('red-cross', 1.4, 'climb/f5', 'wide', 'step', -.1),
    S('red-after', 1.0, 'climb/f5', 'wide', 'cont'),
    # cash in: the game's win sting moved to the moment the readout turns (the game plays it 1.2 s later, under the win card)
    S('cash-hit', 1.2, 'climb/f6', 'punch', 'impact', -.2, C),
    S('cash-won', 1.2, 'climb/f6', 'wide', 'over', -.25, add=[('win', .25, [{'over': 1.47}], True)], drop=['win']),
    # special pins
    S('shop-runaway', 1.6, 'shop/runaway', 'shop'),
    S('runaway-fires', 1.8, 'runaway/x', 'punch', 'step', -.3, [10, 20, 90], lcrop=(10, 55)),
    S('shop-fuse', 1.6, 'shop/fuse', 'shop'),
    S('fuse-spark', .8, 'fuse/x', 'punch', 'step', -.1, [10, 20, 90], lcrop=(10, 55)),
    S('fuse-doubled', 1.2, 'fuse/x', 'wide', 'cont'),
    # four alleys
    S('alley-beacon', 1.8, 'alleys/beacon', 'wide', 'impact', -.3),
    S('alley-computer', 1.8, 'alleys/computer', 'wide', 'impact', -.3),
    S('alley-lake', 1.8, 'alleys/lake', 'wide', 'impact', -.3),
    S('alley-sinkhole', 1.8, 'alleys/sinkhole', 'wide', 'impact', -.3),
    # the champions: the rival team's sting on each crest card (the game's boss-appears sound)
    S('crest-short', 1.2, 'cards/crest-short', 'card', add=[('bossAppear', 0, [], True)]),
    S('boss-short', 1.5, 'bosses/short', 'wide', 'step', -.1),
    S('crest-bolted', 1.2, 'cards/crest-bolted', 'card', add=[('bossAppear', 0, [], True)]),
    S('boss-bolted', 1.5, 'bosses/bolted', 'wide', 'impact', -.2),
    S('crest-sweep', 1.2, 'cards/crest-sweep', 'card', add=[('bossAppear', 0, [], True)]),
    S('boss-sweep-1', .7, 'bosses/sweep', 'wide', 'step', -.05),
    S('boss-sweep-2', .8, 'bosses/sweep', 'wide', 'cont'),
    # the claw (claw-1 down on the prize, claw-2 lifting, claw-3 the prize into the hatch)
    S('claw-1', .7, 'claw/grab', 'claw', 'phase:close', -.45),
    S('claw-2', .9, 'claw/grab', 'claw', 'phase:up', -.1),
    S('claw-3', .8, 'claw/grab', 'claw', 'phase:drop', .08),
    # the biggest ball (Tower Lanes, game 18, The Roosters, frame 8 of 8) under the game's own Last frame card and its bell
    S('crest-early', 1.0, 'cards/crest-early', 'card', add=[('bossAppear', 0, [], True)]),
    S('climax-aim', 1.4, 'climax/x', 'wide', 'throw', -1.15, toast=True, add=[('last', .05, [], True)]),
    S('climax-1', .5, 'climax/x', 'punch', 'cont', 0, [45, 10, 90], lcrop=(10, 35)),
    S('climax-2', .5, 'climax/x', 'punch', 'cont', 0, [45, 10, 90], lcrop=(10, 35)),
    S('climax-3', .5, 'climax/x', 'punch', 'cont', 0, [45, 10, 90], lcrop=(10, 35)),
    S('climax-4', .6, 'climax/x', 'wide', 'cont'),
    S('climax-peak', 1.0, 'climax/x', 'score', 'cont'),
    S('black', .4, None, 'black'),
    S('endcard', 4.0, 'cards/endcard', 'card', add=[('runWon', .05, [], True)]),
]
FUN = [
    S('open-1', .8, 'climb/f1', 'punch', 'impact', -.8, C),
    S('open-2', .8, 'climb/f1', 'punch', 'cont', 0, C),
    S('open-3', .8, 'climb/f1', 'punch', 'cont', 0, [55, 20, 90]),
    S('climb-2s', .9, 'climb/f1', 'wide', 'step', -.1),
    S('climb-4s', .8, 'climb/f2', 'wide', 'step', -.05),
    S('climb-8s', .8, 'climb/f3', 'wide', 'step', -.05),
    S('climb-16s', .8, 'climb/f4', 'wide', 'step', -.05),
    S('red-cross', 1.2, 'climb/f5', 'wide', 'step', -.05),
    S('cash-hit', .9, 'climb/f6', 'punch', 'impact', -.1, C),
    S('cash-won', .8, 'climb/f6', 'wide', 'over', -.15, add=[('win', .15, [{'over': 1.47}], True)], drop=['win']),
    S('runaway-fires', 1.3, 'runaway/x', 'punch', 'step', -.2, [10, 20, 90], lcrop=(10, 55)),
    S('fuse-spark', .6, 'fuse/x', 'punch', 'step', -.05, [10, 20, 90], lcrop=(10, 55)),
    S('fuse-doubled', .9, 'fuse/x', 'wide', 'cont'),
    S('alley-beacon', 1.3, 'alleys/beacon', 'wide', 'impact', -.2),
    S('alley-computer', 1.3, 'alleys/computer', 'wide', 'impact', -.2),
    S('alley-lake', 1.3, 'alleys/lake', 'wide', 'impact', -.2),
    S('alley-sinkhole', 1.3, 'alleys/sinkhole', 'wide', 'impact', -.2),
    S('crest-short-bare', .8, 'cards/crest-short-bare', 'card', add=[('bossAppear', 0, [], True)]),
    S('boss-short', 1.2, 'bosses/short', 'wide', 'step', -.05),
    S('crest-sweep-bare', .8, 'cards/crest-sweep-bare', 'card', add=[('bossAppear', 0, [], True)]),
    S('boss-sweep-2', 1.2, 'bosses/sweep', 'wide', 'step', 0),
    S('claw-2', 1.0, 'claw/grab', 'claw', 'phase:close', -.05),
    S('climax-aim', .8, 'climax/x', 'wide', 'throw', -.55, toast=True, add=[('last', .02, [], True)]),
    S('climax-1', .5, 'climax/x', 'punch', 'cont', 0, [45, 10, 90], lcrop=(10, 35)),
    S('climax-2', .5, 'climax/x', 'punch', 'cont', 0, [45, 10, 90], lcrop=(10, 35)),
    S('climax-3', .5, 'climax/x', 'punch', 'cont', 0, [45, 10, 90], lcrop=(10, 35)),
    S('climax-4', .6, 'climax/x', 'wide', 'cont'),
    S('climax-peak', 1.0, 'climax/x', 'score', 'cont'),
    S('black', .3, None, 'black'),
    S('endcard', 3.0, 'cards/endcard', 'card', add=[('runWon', .05, [], True)]),
]
# the loop for the top of the marketing page: a fresh rack knocked down, then the pins left standing advance and double, twice (no card, no sound)
LOOP = [
    S('open-2', 1.0, 'climb/f1', 'punch', 'impact', -.05, C),
    S('open-3', 1.1, 'climb/f1', 'punch', 'cont', 0, [55, 20, 90]),
    S('climb-2s', 1.4, 'climb/f1', 'wide', 'step', -.1),
    S('climb-hit2', .8, 'climb/f2', 'punch', 'impact', -.3, C),
    S('climb-4s', 1.2, 'climb/f2', 'wide', 'step', -.1),
    S('climb-hit3', .8, 'climb/f3', 'punch', 'impact', -.3, [60, 20, 90]),
    S('climb-8s', 1.2, 'climb/f3', 'wide', 'step', -.1),
]
TAKES = {'pins': PINS, 'fun': FUN, 'loop': LOOP}

# music: (from shot, the level's song, arrangement, new) -- the game's own band (SND.band), its songs and arrangements. new=False keeps the
# song's bar grid running (an arrangement change), new=True starts that song on a downbeat at the cut. 'rhythm' is the band's bass and drums
# alone; 'stop' is silence.
MUSIC = {
    'pins': [('open-1', 'hall', 'lane', True), ('climb-2s', 'hall', 'rhythm', False), ('climb-hit2', 'hall', 'lane', False),
             ('shop-runaway', 'beacon', 'shop', True), ('runaway-fires', 'beacon', 'lane', False),
             ('shop-fuse', 'chip', 'shop', True), ('fuse-spark', 'chip', 'lane', False),
             ('alley-beacon', 'beacon', 'lane', True), ('alley-computer', 'chip', 'lane', True), ('alley-lake', 'bright', 'lane', True), ('alley-sinkhole', 'deep', 'lane', True),
             ('crest-short', 'hall', 'boss', True), ('crest-bolted', 'deep', 'boss', True), ('crest-sweep', 'palm', 'boss', True),
             ('claw-1', 'hall', 'shop', True), ('crest-early', 'orbit', 'boss', True), ('black', None, 'stop', True)],
    'fun': [('open-1', 'hall', 'lane', True), ('runaway-fires', 'beacon', 'lane', True), ('fuse-spark', 'chip', 'lane', True),
            ('alley-beacon', 'beacon', 'lane', True), ('alley-computer', 'chip', 'lane', True), ('alley-lake', 'bright', 'lane', True), ('alley-sinkhole', 'deep', 'lane', True),
            ('crest-short-bare', 'hall', 'boss', True), ('crest-sweep-bare', 'palm', 'boss', True), ('claw-2', 'hall', 'shop', True),
            ('climax-aim', 'orbit', 'boss', True), ('black', None, 'stop', True)],
    'loop': [],
}
RING = {'win', 'runWon', 'bossAppear', 'bossBeaten', 'last'}   # stings play out over the next shot; everything else is faded at the cut

# ---------------------------------------------------------------- sources
_meta = {}
def meta(src):
    if src not in _meta:
        f = os.path.join(RAW, src, 'meta.json')
        _meta[src] = json.load(open(f)) if os.path.exists(f) else None
    return _meta[src]

def ftime(m, i):
    fr = m['frames']; i = max(0, min(len(fr) - 1, i)); return fr[i]['t'] / 1000.0

def frame_at(m, t):   # the frame drawn at virtual time t (s)
    ts = [f['t'] / 1000.0 for f in m['frames']]
    return int(np.argmin([abs(x - t) for x in ts]))

def anchor(sh, prev_end):
    m = meta(sh['src']); a = sh['anchor']
    if a is None: return 0
    if a == 'cont': return prev_end
    fr = m['frames']
    if a == 'impact':
        ev = [e for e in m['snd'] if e['k'] == 'impact']; i = frame_at(m, ev[0]['t'])
    elif a == 'step': i = next(j for j, f in enumerate(fr) if f['m'] == 'step')
    elif a == 'over': i = next(j for j, f in enumerate(fr) if f['m'] == 'over')
    elif a == 'throw': i = next(j for j, f in enumerate(fr) if f['m'] == 'roll')
    elif a.startswith('frame:'): i = int(a[6:])
    elif a.startswith('phase:'): i = next(j for j, f in enumerate(fr) if f.get('m', '').endswith(':' + a[6:]) or f.get('m', '').startswith(a[6:] + ':'))
    elif a == 'land':
        ev = [e for e in m['snd'] if e['k'] == 'prize']; i = frame_at(m, ev[0]['t'])
    else: raise ValueError(a)
    return i + int(round(sh['off'] * FPS))

def resolve(take):
    shots = []; t = 0.0; prev = None
    for sh in TAKES[take]:
        sh = dict(sh); sh['a'] = t; n = int(round((t + sh['d']) * FPS)) - int(round(t * FPS)); sh['n'] = n; sh['f0'] = int(round(t * FPS))
        m = meta(sh['src']) if sh['src'] else None
        sh['have'] = m is not None
        if sh['k'] in ('punch', 'wide', 'score', 'claw', 'shop') and m is not None:
            pe = prev['in'] + prev['n'] if prev and prev['src'] == sh['src'] and 'in' in prev else None
            sh['in'] = anchor(sh, pe)
        shots.append(sh); prev = sh; t += sh['d']
    return shots, t

# ---------------------------------------------------------------- sound plan
def plan(take):
    shots, total = resolve(take)
    segs = []
    for sh in shots:
        add = [dict(k=k, args=args, at=sh['a'] + dt, ring=ring) for (k, dt, args, ring) in sh.get('add', [])]
        if sh.get('in') is not None and sh['k'] in ('punch', 'wide', 'score', 'claw'):
            m = meta(sh['src'])
            last = segs[-1] if segs else None
            if last and last.get('src') == sh['src'] and last['in_end'] == sh['in'] and abs(last['out_end'] - sh['a']) < 1e-6:
                last['in_end'] = sh['in'] + sh['n']; last['out_end'] = sh['a'] + sh['d']; last['add'] += add; last['drop'] += sh.get('drop', [])
            else:
                segs.append(dict(src=sh['src'], in0=sh['in'], in_end=sh['in'] + sh['n'], out0=sh['a'], out_end=sh['a'] + sh['d'], add=add, drop=list(sh.get('drop', []))))
        elif add:
            segs.append(dict(src=None, out0=sh['a'], out_end=sh['a'] + sh['d'], add=add, drop=[]))
    # each segment's events: the source's sounds inside its window, at their offset from the window's start; a pin's ladder step is the one it
    # had in the whole ball (counted from the ball's newBall), so a segment that starts mid-ball still climbs from where the ball was
    for sg in segs:
        evs = []
        if sg['src']:
            m = meta(sg['src']); t0 = ftime(m, sg['in0']) - 0.5 / FPS; t1 = ftime(m, sg['in_end']) - 0.5 / FPS
            n = 0
            for e in m['snd']:
                if e['k'] == 'newBall': n = 0
                args = e['args']
                if e['k'] == 'pin':
                    args = [args[0], dict(args[1] if len(args) > 1 and isinstance(args[1], dict) else {}, n=n)]; n += 1
                if e['k'] in sg['drop']: continue
                at = (args[-1].get('at') if args and isinstance(args[-1], dict) else None)
                t = at if at is not None else e['t']
                if e['k'] == 'roll' and t < t0 and e.get('stop', 1e9) > t0:   # the ball already rolling at the cut: its rumble from the cut
                    evs.append(dict(k='roll', args=args, at=sg['out0'] + 0.0, stop=sg['out0'] + e['stop'] - t0, ring=False)); continue
                if t0 <= t < t1:
                    ev = dict(k=e['k'], args=args, at=sg['out0'] + (t - t0), ring=e['k'] in RING)
                    if 'stop' in e: ev['stop'] = sg['out0'] + (e['stop'] - t0)
                    evs.append(ev)
        evs += sg['add']
        evs.sort(key=lambda x: x['at'])
        sg['events'] = evs
    # music sections
    by = {sh['id']: sh for sh in shots}
    cues = MUSIC[take]; secs = []
    for j, (sid, song, arr, new) in enumerate(cues):
        a = by[sid]['a']; b = by[cues[j + 1][0]]['a'] if j + 1 < len(cues) else total
        if arr == 'stop': continue
        if new or not secs: secs.append(dict(song=song, t0=a, parts=[]))
        secs[-1]['parts'].append(dict(arr=arr, a=a, b=b))
    for s in secs: s['t1'] = max(p['b'] for p in s['parts'])
    pl = dict(take=take, total=total, segs=segs, music=secs, shots=[{k: v for k, v in sh.items() if k not in ('add',)} for sh in shots])
    json.dump(pl, open(os.path.join(OUT, take + '-plan.json'), 'w'), indent=1, default=str)
    for sh in shots: print('%-16s %5.2f-%5.2f %-6s %s %s' % (sh['id'], sh['a'], sh['a'] + sh['d'], sh['k'], sh['src'], sh.get('in', '')))
    print('total', round(total, 2), 's;', len(segs), 'sound segments,', sum(len(s['events']) for s in segs), 'events;', len(secs), 'music sections')

# ---------------------------------------------------------------- mix
SR = 48000
DUCK = {'win': (.4, 1.3), 'bossAppear': (.2, 2.6), 'runWon': (.22, 3.6), 'bossBeaten': (.3, 2.2), 'runOver': (.3, 2.4)}
MUSIC_GAIN = 10 ** (4 / 20)   # the band 4 dB up on the game's own balance: a trailer bed sits nearer than in-game music

def rd(f):
    return np.fromfile(f, dtype=np.float32)

def fade_env(n, a, b, fin, fout):   # 1 from a to b (samples), with linear fades
    e = np.zeros(n, np.float32); a = max(0, a); b = min(n, b)
    if b <= a: return e
    e[a:b] = 1
    k = min(fin, b - a)
    if k > 0: e[a:a + k] = np.linspace(0, 1, k, dtype=np.float32)
    k = min(fout, b - a)
    if k > 0: e[b - k:b] *= np.linspace(1, 0, k, dtype=np.float32)
    return e

def mix(take):
    pl = json.load(open(os.path.join(OUT, take + '-plan.json')))
    N = int(math.ceil(pl['total'] * SR)) + SR // 10
    fx = np.zeros(N, np.float32); mus = np.zeros(N, np.float32)
    PRE = 0.1   # sound.js renders each piece 0.1 s late (its volumes settle first)
    for i, sg in enumerate(pl['segs']):
        for part in ('gated', 'ring'):
            f = os.path.join(OUT, 'snd', '%s-seg%02d-%s.f32' % (take, i, part))
            if not os.path.exists(f): continue
            x = rd(f)[int(PRE * SR):]
            a = int(round(sg['out0'] * SR)); x = x[:max(0, N - a)]
            if part == 'gated':   # faded out over 0.2 s at the segment's end
                end = int(round((sg['out_end'] - sg['out0']) * SR)); env = np.ones(len(x), np.float32)
                k = int(.2 * SR); env[end:end + k] = np.linspace(1, 0, len(env[end:end + k])); env[end + k:] = 0; x = x * env
            fx[a:a + len(x)] += x
    for j, sec in enumerate(pl['music']):
        for p, part in enumerate(sec['parts']):
            f = os.path.join(OUT, 'snd', '%s-mus%02d-%d.f32' % (take, j, p))
            x = rd(f)[int(PRE * SR):]
            a0 = int(round(sec['t0'] * SR)); x = x[:max(0, N - a0)]
            e = fade_env(len(x), int(round((part['a'] - sec['t0']) * SR)), int(round((part['b'] - sec['t0']) * SR)), int(.008 * SR) if part['a'] > sec['t0'] else int(.004 * SR), int(.03 * SR))
            mus[a0:a0 + len(x)] += x * e
    # the music dips under the stings, as the game's SND.duck does (down in 0.03 s, back in 0.3 s)
    duck = np.ones(N, np.float32); tt = np.arange(N) / SR
    for sg in pl['segs']:
        for e in sg['events']:
            if e['k'] in DUCK:
                d, ln = DUCK[e['k']]
                if e['k'] == 'win' and e['args'] and isinstance(e['args'][0], dict) and e['args'][0].get('over', 1) >= 2: ln = 1.8
                t = e['at']; g = np.ones(N, np.float32)
                m1 = (tt >= t) & (tt < t + ln); g[m1] = d + (1 - d) * np.exp(-(tt[m1] - t) / .03)
                m2 = tt >= t + ln; g[m2] = 1 - (1 - d) * np.exp(-(tt[m2] - t - ln) / .3)
                duck = np.minimum(duck, g)
    y = fx + mus * duck * MUSIC_GAIN
    y = y[:int(round(pl['total'] * SR))]
    pk = float(np.max(np.abs(y))) or 1
    y = y * (10 ** (-1 / 20) / pk)   # peak at -1 dBFS
    st = np.stack([y, y], 1)
    import wave
    w = wave.open(os.path.join(OUT, take + '.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    # a gentle limiter so the trailer sits near -16 LUFS (the pin cracks set the peaks; the limiter takes about 4 dB off them only)
    os.replace(os.path.join(OUT, take + '.wav'), os.path.join(OUT, take + '-raw.wav'))
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', os.path.join(OUT, take + '-raw.wav'), '-af', 'volume=4.5dB,alimiter=limit=0.79:attack=2:release=60:level=false',
                    '-ar', str(SR), '-c:a', 'pcm_s16le', os.path.join(OUT, take + '.wav')], check=True)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', os.path.join(OUT, take + '.wav'), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    li = [l.strip() for l in r.splitlines() if 'I:' in l or 'Peak:' in l]
    print('mix', take, 'peak before normalising %.3f' % pk, '| loudness', li[-2:] if li else '?', '| music peak %.3f fx peak %.3f' % (np.max(np.abs(mus)), np.max(np.abs(fx))))

# ---------------------------------------------------------------- pictures
_img = {}
def img(f, flags=cv2.IMREAD_COLOR):
    if f not in _img:
        if len(_img) > 400: _img.clear()
        im = cv2.imread(f, flags)
        if im is None: raise FileNotFoundError(f)
        _img[f] = im
    return _img[f]

def srcframe(src, i, goal=False):
    m = meta(src); i = max(0, min(len(m['frames']) - 1, i))
    return os.path.join(RAW, src, 'f%04d%s.png' % (i, '-goal' if goal else ''))

def nn(im, k):
    return cv2.resize(im, (im.shape[1] * k, im.shape[0] * k), interpolation=cv2.INTER_NEAREST)

def overlay(fr, ov, cx, cy):   # an RGBA image centred at (cx, cy)
    h, w = ov.shape[:2]; x = int(round(cx - w / 2)); y = int(round(cy - h / 2))
    x0, y0 = max(0, x), max(0, y); x1, y1 = min(fr.shape[1], x + w), min(fr.shape[0], y + h)
    o = ov[y0 - y:y1 - y, x0 - x:x1 - x]
    if o.shape[2] == 4:
        a = o[:, :, 3:4].astype(np.float32) / 255
        fr[y0:y1, x0:x1] = (o[:, :, :3] * a + fr[y0:y1, x0:x1] * (1 - a)).astype(np.uint8)
    else: fr[y0:y1, x0:x1] = o

def goal_img(src, i, scale):   # the readout at device scale 3 (1080 wide); the climax was captured at 9
    g = img(srcframe(src, i, True))
    if g.shape[1] != 1080: g = cv2.resize(g, (1080, 84), interpolation=cv2.INTER_AREA)
    if scale != 1: g = cv2.resize(g, (int(1080 * scale), int(84 * scale)), interpolation=cv2.INTER_AREA)
    return g

def compose(sh, j, o):
    W, H = (1080, 1920) if o == 'p' else (1920, 1080)
    fr = np.zeros((H, W, 3), np.uint8)
    k = sh['k']
    if k == 'black': return fr
    if k == 'card':
        return img(os.path.join(RAW, sh['src'] + '-' + o + '.png')).copy()
    if not sh['have']:   # the claw, not yet captured: a placeholder
        fr[:] = (20, 12, 16); cv2.putText(fr, 'CLAW SHOT PENDING', (W // 2 - 330, H // 2), cv2.FONT_HERSHEY_SIMPLEX, 2, (200, 200, 200), 4); return fr
    i = sh['in'] + j
    if k in ('shop', 'claw'):
        if k == 'shop':
            im = img(os.path.join(RAW, sh['src'], 'f0000.png'))
        else:
            im = img(srcframe(sh['src'], i))
        if o == 'p':
            fr[:] = cv2.resize(im, (1080, 1920), interpolation=cv2.INTER_NEAREST) if im.shape[:2] != (1920, 1080) else im
        else:   # landscape: a square from the 1080x1920 capture, at the same scale, on the colour of its edges
            y0 = sh.get('ly', 120 if k == 'shop' else 420); sq = im[y0:y0 + 1080]
            ref = img(os.path.join(RAW, sh['src'], 'f0000.png'))[y0:y0 + 1080]   # one fill colour for the whole source (the claw zooms out at the end)
            edge = np.median(np.concatenate([ref[:, :8], ref[:, -8:]], 1).reshape(-1, 3), 0).astype(np.uint8)
            fr[:] = (edge * .8).astype(np.uint8); fr[:, 420:1500] = sq
        return fr
    lane = img(srcframe(sh['src'], i))
    if k == 'wide':
        if o == 'p':
            g = goal_img(sh['src'], i, 1); fr[:] = g[1, 1]; fr[18:102] = g; fr[120:1920] = nn(lane, 6)
        else:   # landscape: the readout at full size on top, the lane x4 below it (rows 0-248: the backdrop to the ball; the aim meter strip is left out)
            g = goal_img(sh['src'], i, 1); fr[:] = g[1, 1]; fr[0:84, 420:1500] = g; fr[84:1080, 600:1320] = nn(lane[0:249], 4)
        if sh.get('card'):
            ov = img(os.path.join(RAW, 'cards', 'card-%s-%s.png' % (sh['card'], o)), cv2.IMREAD_UNCHANGED)
            overlay(fr, ov, W / 2, 1230 if o == 'p' else 84 + 185 * 4)
        if sh.get('toast'):
            ov = img(os.path.join(RAW, 'cards', 'lastframe-%s.png' % o))
            overlay(fr, ov, W / 2, 1230 if o == 'p' else 84 + 185 * 4)
        return fr
    if k == 'punch':
        x, y, w = sh['crop']
        if o == 'p':
            h = w * 16 // 9; fr[:] = nn(lane[y:y + h, x:x + w], 1080 // w)
        else:
            cx = x + w / 2; cy = y + (w * 16 / 9) / 2
            lx, ly = sh.get('lcrop', (int(min(20, max(0, round(cx - 80)))), int(min(210, max(0, round(cy - 75))))))
            fr[:] = nn(lane[ly:ly + 90, lx:lx + 160], 12)
        return fr
    if k == 'score':
        g = img(srcframe(sh['src'], i, True)); fr[:] = g[1, 1]
        x0, y0 = (198, 834) if o == 'p' else (618, 414)
        w = min(g.shape[1], W - x0); fr[y0:y0 + g.shape[0], x0:x0 + w] = g[:, :w]
        return fr
    raise ValueError(k)

def frames(take, o):
    shots, total = resolve(take)
    for sh in shots:
        for j in range(sh['n']): yield compose(sh, j, o)

def still(take, o, ts):
    shots, total = resolve(take); os.makedirs(os.path.join(OUT, 'stills'), exist_ok=True)
    for t in ts:
        f = int(round(float(t) * FPS))
        sh = next(s for s in shots if s['f0'] <= f < s['f0'] + s['n'])
        fr = compose(sh, f - sh['f0'], o); fn = os.path.join(OUT, 'stills', '%s-%s-%05.2f.png' % (take, o, float(t)))
        cv2.imwrite(fn, fr); print(fn, sh['id'])

def video(take, o, out, crf='18', fps=FPS, audio=True):
    shots, total = resolve(take)
    W, H = (1080, 1920) if o == 'p' else (1920, 1080)
    cmd = ['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '%dx%d' % (W, H), '-r', str(FPS), '-i', '-']
    if audio: cmd += ['-i', os.path.join(OUT, take + '.wav')]
    vf = 'scale=out_color_matrix=bt709:out_range=tv:flags=neighbor,format=yuv420p'
    if fps != FPS: vf = 'fps=%d,' % fps + vf
    cmd += ['-vf', vf, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', str(crf), '-tune', 'animation', '-x264-params', 'keyint=%d' % (fps * 2),
            '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart']
    cmd += (['-c:a', 'aac', '-b:a', '160k', '-ar', '48000'] if audio else ['-an'])
    cmd += ['-t', '%.3f' % total, out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for fr in frames(take, o): p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait()
    print(out, os.path.getsize(out) // 1024, 'KB')

if __name__ == '__main__':
    cmd, take = sys.argv[1], sys.argv[2]
    if cmd == 'plan': plan(take)
    elif cmd == 'mix': mix(take)
    elif cmd == 'still': still(take, sys.argv[3], sys.argv[4:])
    elif cmd == 'video':
        kw = {}
        for a in sys.argv[5:]:
            k, v = a.split('='); kw[k] = v if k != 'fps' else int(v)
        if 'audio' in kw: kw['audio'] = kw['audio'] == '1'
        video(take, sys.argv[3], sys.argv[4], **kw)
