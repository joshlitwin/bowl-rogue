#!/usr/bin/env python3
"""Pin facelift, round 2 (15 December): every pin type, made of its thing, take A (Josh's pick, labs/archive/pin-ab/).

usage: python3 tools/pin-facelift/round2.py   (writes assets/pixellab/pin-facelift/round2.json and sprites/r2/<type>-<shop|l9|l12>.png)

The eight round 1 types keep their take A drawing (material/*-a; glass-b, which was take A's glass); the other 39 come from the
round 2 sheets (round2/reduced/s1-.., s2-.., s3-.. and the redo sheet r-..). Anchor has two more tries (blue, pale steel) to
tell it from Bomb. Each sprite is made the way round 1's were (tools/pin-facelift/sprites.py): shop = cropped and stretched to 42 rows;
l9 = the game's 9x18 silhouette; l12 = the reduced silhouette at 12x24; dark pins get a lit left rim on the lane.
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import sprites as S

PICK = {
    'plain': 'material/plain-a', 'bomb': 'material/bomb-a', 'lantern': 'material/lantern-a', 'glass': 'material/glass-b',
    'anchor': 'round2/s3-08', 'runner': 'material/runner-a', 'shield': 'material/shield-a', 'crown': 'material/crown-a',
    'channel': 'material/lucky-a',
    'huddle': 'round2/s1-00', 'king': 'round2/b-00', 'mirror': 'round2/s3-14', 'twin': 'round2/v-08', 'echo': 'round2/s1-04',
    'encore': 'round2/v-12', 'ringer': 'round2/v-07', 'sleeper': 'round2/v-10', 'runaway': 'round2/a-01', 'tall': 'round2/c-02',
    'veteran': 'round2/s1-10', 'pennant': 'round2/s1-11', 'fuse': 'round2/r-02', 'burner': 'round2/s1-13', 'gutter': 'round2/a-03',
    'target': 'round2/s1-15', 'landslide': 'round2/v-02', 'fading': 'round2/v-15', 'furnace': 'round2/b-04', 'breakaway': 'round2/s2-03',
    'prize': 'round2/v-04', 'forfeit': 'round2/a-05', 'doubles': 'round2/b-06', 'dwood': 'round2/a-07', 'respot': 'round2/s2-08',
    'legacy': 'round2/s2-09', 'messenger': 'round2/s2-10', 'foul': 'round2/s2-11', 'openf': 'round2/d-12', 'rake': 'round2/b-09',
    'bench': 'round2/v-13', 'rookie': 'round2/s2-15', 'edge': 'round2/b-10', 'quick': 'round2/a-11', 'head': 'round2/b-12',
    'slow': 'round2/s3-03', 'toll': 'round2/c-08', 'kick': 'round2/c-12', 'pull': 'round2/r-13',
}
# after the round 2 reviews (15 December) fifteen were redrawn as pins (sheet v-..): Rake, Quick growth, Landslide, Fare, Prize fund, Forfeit,
# Piggy bank, Charity, Twin, Survivor, Runaway, Encore, Bench, Kingpin, Fading; the first takes stay in round2/raw (s1-.., s2-.., s3-.., r-..)
# Josh's round 2 picks (15 December, 14:13): fifteen redone on sheets a-.. and b-.. (one bold colour, one big mark, made to read at 9x18);
# Anchor is the pale steel one (s3-08); the round 1 grey-blue and the royal blue stay as alternatives
# 17:32: Open frame redone as clouds on a dusty mauve sky (sheet d-.., Josh: "avoid holes in pins")
# 16:39: Tall, Open frame, Fare and Kickback redone again (sheet c-.., four ideas each)
ALTS = {'anchor-blue': 'round2/s3-07', 'anchor-grey': 'material/anchor-a'}
# round 4 (15 December, evening; Josh: redraw the look-alikes; the bots' quiz again named Re-spot and Pull back too): sheet e, one bold colour
# and one big mark each; Josh picks on labs/archive/pin-facelift-4/
# Josh's round 4 picks (16 December, 00:31): Echo e-01 violet two rings, Burner e-04 brick red lit match, Fading e-05 mint fading dashes,
# Doubles e-11 ivory over black, Re-spot e-12 green felt cue ball, Pull back e-14 tan red arrow back; Head start redo again (sheet f).
# A picked candidate ships as it showed on the picks page: made under its candidate key (type~e-NN), so none of the old take's fixes apply
PICKED = {'echo': 'e-01', 'burner': 'e-04', 'fading': 'e-05', 'doubles': 'e-11', 'respot': 'e-12', 'pull': 'e-14',
          'head': 'f-07'}   # Josh's round 5 pick (16 December, 01:33): Head start aqua with an orange chevron
for _t, _c in PICKED.items(): PICK[_t] = 'round2/' + _c
# round 5 (16 December): Head start drawn again on sheet f (coral, magenta, aqua, plum black; up arrows and chevrons, off the blues); Josh picks on
# labs/archive/pin-facelift-5/. f-00 coral chevrons, f-03 magenta gold arrow, f-04 white with a coral head, f-07 aqua orange chevron, f-09 plum black pink chevrons,
# f-12 magenta white band (the other ten are near-twins of these or stars, kept in round2/raw)
CANDS = {}   # round 5 picked (f-07); the page labs/archive/pin-facelift-5/ stays as built, don't rebuild it
# round 5 art (17 December, assets/pixellab/round5-art/): the eight new pins, two takes each, for Josh's Yes/No on labs/archive/round5-art/
R5 = {'holdover': ['p-00', 'p-01'], 'spare': ['p-02', 'p-03'], 'wreath': ['p-04', 'p-05'], 'arrow': ['p-06', 'p-07'],
      'split': ['p-08', 'p-09'], 'plate': ['p-10', 'p-11'], 'duckpin': ['p-12', 'p-13'], 'turkey': ['p-14', 'p-15']}
for _t, _cs in R5.items():
    for _c in _cs: ALTS[_t + '~' + _c] = 'round5-art/' + _c
# Josh's picks (17 December, 14:01): Holdover p-00 ice blue snowflake, Spare change p-02 lime gold coin, Wreath p-04 holly green red bow, Split p-09
# lavender dark crack, Collection plate p-10 crimson velvet brass plate, Duckpin p-12 sky blue three little pins, Turkey p-14 brown tail fan. Arrow:
# No to both (p-06, p-07), so it keeps its stand-in from newpins.py. The page labs/archive/round5-art/ stays as built; R5 is emptied, don't rebuild it
for _t, _c in {'holdover': 'p-00', 'spare': 'p-02', 'wreath': 'p-04', 'split': 'p-09', 'plate': 'p-10', 'duckpin': 'p-12', 'turkey': 'p-14'}.items():
    PICKED[_t] = _c; PICK[_t] = 'round5-art/' + _c
for _k in [k for k in ALTS if '~p-' in k]: del ALTS[_k]
# round 6 art (17 December, assets/pixellab/round6-art/; Josh: "Let's do all of those"): Arrow drawn again, six ideas, for labs/archive/round6-art/
R6 = {'arrow': ['q-00', 'q-03', 'q-04', 'q-06', 'q-08', 'q-14']}
for _t, _cs in R6.items():
    for _c in _cs: ALTS[_t + '~' + _c] = 'round6-art/' + _c
# Josh's pick (17 December, 16:07): Arrow q-08, forest green with a gold arrowhead. The page labs/archive/round6-art/ stays as built; its alternatives are
# dropped here, don't rebuild it
PICKED['arrow'] = 'q-08'; PICK['arrow'] = 'round6-art/q-08'
for _k in [k for k in ALTS if '~q-' in k]: del ALTS[_k]
DARKBODY = ('arrow~q-08', 'head~f-09', 'holdover~p-01', 'arrow~p-06', 'plate~p-10', 'plate~p-11', 'wreath~p-04')   # bodies dark enough to be taken for marks
for _t, _cs in CANDS.items():
    for _c in _cs: ALTS[_t + '~' + _c] = 'round2/' + _c
OUTLINE = {'glass': S.GLASS_OUT, 'fading': (60, 84, 104)}   # pale see-through pins get a blue-grey outline instead of the pale one they came with
OUT = (42, 22, 14)   # one outline colour for every other pin (pixel craft and style artist, round 2: it drifted from near-black to green)
NB = ((1, 0), (-1, 0), (0, 1), (0, -1))

def edges(im, c):
    """every opaque pixel touching transparency or the frame takes the outline colour"""
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            if px[x, y][3] >= 128 and any(not (0 <= x + dx < w and 0 <= y + dy < h) or px[x + dx, y + dy][3] < 128 for dx, dy in NB): px[x, y] = c + (255,)
    return im

def plain_mask():
    """the 12x24 plain pin's silhouette, one pixel wider all round: nothing may poke out past it (fuse spikes, rope loops, tines, leaves)"""
    m = S.lane(S.crop(S.load('material/plain-a')), 12); a = m.getchannel('A'); w, h = m.size
    on = {(x, y) for y in range(h) for x in range(w) if a.getpixel((x, y)) >= 128}
    return {(x + dx, y + dy) for x, y in on for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
MASK12 = None

def cap(im, n, keep=()):
    """at most n colours inside the outline: the two closest merge, the rarer taking the commoner's colour (pixel craft: 6 at 9x18, 8 at 12x24)"""
    px = im.load(); w, h = im.size; cnt = {}
    for y in range(h):
        for x in range(w):
            c = px[x, y]
            if c[3] >= 128 and c[:3] not in keep: cnt[c[:3]] = cnt.get(c[:3], 0) + 1
    to = {c: c for c in cnt}
    while len(cnt) > n:
        cs = list(cnt); a, b = min(((a, b) for i, a in enumerate(cs) for b in cs[i + 1:]), key=lambda p: S.dist(*p))
        lo, hi = (a, b) if cnt[a] < cnt[b] else (b, a); cnt[hi] += cnt.pop(lo)
        for k, v in to.items():
            if v == lo: to[k] = hi
    for y in range(h):
        for x in range(w):
            c = px[x, y]
            if c[3] >= 128 and c[:3] in to: px[x, y] = to[c[:3]] + (c[3],)
    return im

def lift(im, key):
    """dark pins sink into the pit: lift their body, not just a rim (fit, readability, style artist); Gutter to blue steel, Burner's embers brighter"""
    px = im.load(); w, h = im.size; inner = [px[x, y][:3] for y in range(h) for x in range(w) if px[x, y][3] >= 128 and px[x, y][:3] != OUT]
    dark = sum(S.lum(c) for c in inner) / max(1, len(inner)) < 75
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 128 or (r, g, b) == OUT: continue
            if key == 'burner' and r > g + 40 and r > 110: px[x, y] = (255, min(255, g + 70), 40, a); continue
            if key == 'gutter': r, g, b = int(r * .8 + 18), int(g * .8 + 30), int(b * .8 + 52)
            if dark: r, g, b = (int(v + (255 - v) * .16) for v in (r, g, b))
            px[x, y] = (r, g, b, a)
    return im

def ghost(im):
    """Fading is partly see-through (all four reviewers: it read as Glass)"""
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            c = px[x, y]
            if c[3] >= 128 and c[:3] != OUTLINE['fading']: px[x, y] = c[:3] + (115 if y > h * .55 else 175,)   # thinner since round 3: still read with Landslide (five bots)
    return im

def plum(im):
    """Encore's velvet turned plum: on the lane it was Twin's wine red (the five bots and the readability review)"""
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a >= 128 and (r, g, b) != OUT and r > g + 30 and r > b + 20 and g < r * .5: px[x, y] = (int(r * .62), int(g * .7), min(255, int(r * .85 + b * .3)), a)
    return im

REDRAWN = ('king', 'runaway', 'tall', 'gutter', 'furnace', 'forfeit', 'doubles', 'dwood', 'openf', 'rake', 'edge', 'quick', 'head', 'toll', 'kick')

def r3(im, key):
    """round 3 review fixes (15 December, after the 16:39 picks), only where two or more of the nine agreed:
    marks on the redrawn pins in the outline brown, not pure black (style artist, fit); the cool and hot redraws warmed toward the hall
    (Piggy bank dusty raspberry, Quick growth sage, whites ivory: fit, style artist); Head start a deeper blue, off Glass and Anchor
    (readability, craft, style artist, all five bots); Kingpin a darker teal, off Fare (fit, readability, craft); Pull back browner, off
    Kickback (style artist, readability, bots); Doubles mirrored so its light half is on the lit side (craft). Open frame is clouds since 17:32 (Josh: no holes in pins)"""
    if key == 'doubles': im = im.transpose(0)
    if key == 'openf': im = shade(im)
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 128: continue
            L = S.lum((r, g, b))
            if (key in REDRAWN or '~' in key) and L < 40 and key not in ('openf',) + DARKBODY: px[x, y] = OUT + (a,); continue   # a dark body stays itself
            if key in ('forfeit', 'doubles') and L > 200: r, g, b = int(r * .97), int(g * .93), int(b * .82)
            elif key == 'dwood' and r > g + 50 and b > g: r, g, b = int(r * .76), int(g * .8 + 12), int(b * .66 + 10)
            elif key == 'quick' and g > r and g >= b: r, g, b = int(r * .82 + 14), int(g * .84), int(b * .7)
            elif key == 'head' and b > r + 25: r, g, b = int(r * .55), int(g * .62), int(b * .78)
            elif key == 'king' and g > r + 15 and b > r + 10: r, g, b = int(r * .86), int(g * .86), int(b * .8)
            elif key == 'pull' and r > g + 30 and g > b: r, g, b = int(r * .84), int(g * .74), int(b * .7)
            px[x, y] = (r, g, b, a)
    return im

def shade(im):
    """a round form for a flat-painted pin (Josh, 17:32 on the cloud pin: "the pin looks too flat"): across each row, light on the left
    (top-left light), a falling ramp to a shadow band on the right, and a soft highlight down the left of the belly"""
    px = im.load(); w, h = im.size
    for y in range(h):
        xs = [x for x in range(w) if px[x, y][3] >= 128 and px[x, y][:3] != OUT and S.lum(px[x, y][:3]) > 30]
        if len(xs) < 3: continue
        x0, x1 = min(xs), max(xs)
        for x in xs:
            u = (x - x0) / max(1, x1 - x0); r, g, b, a = px[x, y]
            k = 1.12 if u < .22 else 1.0 if u < .55 else .86 if u < .8 else .7
            if .12 < u < .24 and .25 < y / h < .85: k = 1.22
            px[x, y] = (min(255, int(r * k)), min(255, int(g * k)), min(255, int(b * k)), a)
    return im

def ember(im):
    """Burner: each ember a pixel wider at lane size, so it isn't Bomb with one orange speck (readability, all five bots)"""
    px = im.load(); w, h = im.size
    hot = [(x, y) for y in range(h) for x in range(w) if px[x, y][3] >= 128 and px[x, y][:3] == (255, min(255, px[x, y][1]), 40) and px[x, y][0] == 255]
    for x, y in hot:
        for dx, dy in ((1, 0), (0, 1)):
            q = (x + dx, y + dy)
            if q[0] < w and q[1] < h and px[q][3] >= 128 and px[q][:3] != OUT: px[q] = px[x, y]
    return im

def make(src_name, key, tk=None):
    """key names the files; tk (a candidate key such as echo~e-01) picks the treatment when it differs"""
    global MASK12
    fn, key = key, tk or key
    if MASK12 is None: MASK12 = plain_mask()
    shop = r3(S.crop(S.load(src_name)), key); oc = OUTLINE.get(key) or OUT
    l9 = S.lane(shop, 9, None, None, oc); l12 = S.lane(shop, 12, None, None, oc)
    p12 = l12.load()
    for y in range(l12.height):
        for x in range(l12.width):
            if (x, y) not in MASK12: p12[x, y] = (0, 0, 0, 0)
    edges(l12, oc)
    cap(l9, 6, (oc,)); cap(l12, 8, (oc,))
    l9 = S.rim(lift(l9, key)); l12 = S.rim(lift(l12, key))
    shop = edges(lift(S.outline(shop, oc), key) if key in ('gutter', 'burner') else S.outline(shop, oc), oc)
    shop = S.stretch(shop, 42)
    if key == 'burner': l9, l12 = ember(l9), ember(l12)
    if key == 'fading': l9, l12, shop = ghost(l9), ghost(l12), ghost(shop)
    if key == 'encore': l9, l12, shop = plum(l9), plum(l12), plum(shop)
    a = shop.getchannel('A'); ent = {'src': src_name}
    ent['bhw'] = max(sum(1 for x in range(shop.width) if a.getpixel((x, y)) >= 128) for y in range(shop.height)) / 2
    os.makedirs(os.path.join(S.OUT, 'r2'), exist_ok=True)
    for nm, im in (('shop', shop), ('l9', l9), ('l12', l12)):
        im.save(os.path.join(S.OUT, 'r2', f'{fn}-{nm}.png')); ent[nm] = S.dataurl(im)
    return ent

def main():
    res = {'types': {}, 'alts': {}}
    for k, src in PICK.items(): res['types'][k] = make(src, k, k + '~' + PICKED[k] if k in PICKED else None)
    for k, src in ALTS.items(): res['alts'][k] = make(src, k)
    json.dump(res, open(os.path.join(S.PF, 'round2.json'), 'w'))
    print('wrote', len(res['types']), 'types and', len(res['alts']), 'alternatives')

if __name__ == '__main__': main()
