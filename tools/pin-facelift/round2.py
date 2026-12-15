#!/usr/bin/env python3
"""Pin facelift, round 2 (15 December): every pin type, made of its thing, take A (Josh's pick, labs/pin-ab/).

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
    'encore': 'round2/v-12', 'ringer': 'round2/v-07', 'sleeper': 'round2/v-10', 'runaway': 'round2/a-01', 'tall': 'round2/b-02',
    'veteran': 'round2/s1-10', 'pennant': 'round2/s1-11', 'fuse': 'round2/r-02', 'burner': 'round2/s1-13', 'gutter': 'round2/a-03',
    'target': 'round2/s1-15', 'landslide': 'round2/v-02', 'fading': 'round2/v-15', 'furnace': 'round2/b-04', 'breakaway': 'round2/s2-03',
    'prize': 'round2/v-04', 'forfeit': 'round2/a-05', 'doubles': 'round2/b-06', 'dwood': 'round2/a-07', 'respot': 'round2/s2-08',
    'legacy': 'round2/s2-09', 'messenger': 'round2/s2-10', 'foul': 'round2/s2-11', 'openf': 'round2/b-08', 'rake': 'round2/b-09',
    'bench': 'round2/v-13', 'rookie': 'round2/s2-15', 'edge': 'round2/b-10', 'quick': 'round2/a-11', 'head': 'round2/b-12',
    'slow': 'round2/s3-03', 'toll': 'round2/b-13', 'kick': 'round2/a-14', 'pull': 'round2/r-13',
}
# after the round 2 reviews (15 December) fifteen were redrawn as pins (sheet v-..): Rake, Quick growth, Landslide, Fare, Prize fund, Forfeit,
# Piggy bank, Charity, Twin, Survivor, Runaway, Encore, Bench, Kingpin, Fading; the first takes stay in round2/raw (s1-.., s2-.., s3-.., r-..)
# Josh's round 2 picks (15 December, 14:13): fifteen redone on sheets a-.. and b-.. (one bold colour, one big mark, made to read at 9x18);
# Anchor is the pale steel one (s3-08); the round 1 grey-blue and the royal blue stay as alternatives
ALTS = {'anchor-blue': 'round2/s3-07', 'anchor-grey': 'material/anchor-a'}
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
            if c[3] >= 128 and c[:3] != OUTLINE['fading']: px[x, y] = c[:3] + (150 if y > h * .55 else 200,)
    return im

def plum(im):
    """Encore's velvet turned plum: on the lane it was Twin's wine red (the five bots and the readability review)"""
    px = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a >= 128 and (r, g, b) != OUT and r > g + 30 and r > b + 20 and g < r * .5: px[x, y] = (int(r * .62), int(g * .7), min(255, int(r * .85 + b * .3)), a)
    return im

def make(src_name, key):
    global MASK12
    if MASK12 is None: MASK12 = plain_mask()
    shop = S.crop(S.load(src_name)); oc = OUTLINE.get(key) or OUT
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
    if key == 'fading': l9, l12, shop = ghost(l9), ghost(l12), ghost(shop)
    if key == 'encore': l9, l12, shop = plum(l9), plum(l12), plum(shop)
    a = shop.getchannel('A'); ent = {'src': src_name}
    ent['bhw'] = max(sum(1 for x in range(shop.width) if a.getpixel((x, y)) >= 128) for y in range(shop.height)) / 2
    os.makedirs(os.path.join(S.OUT, 'r2'), exist_ok=True)
    for nm, im in (('shop', shop), ('l9', l9), ('l12', l12)):
        im.save(os.path.join(S.OUT, 'r2', f'{key}-{nm}.png')); ent[nm] = S.dataurl(im)
    return ent

def main():
    res = {'types': {}, 'alts': {}}
    for k, src in PICK.items(): res['types'][k] = make(src, k)
    for k, src in ALTS.items(): res['alts'][k] = make(src, k)
    json.dump(res, open(os.path.join(S.PF, 'round2.json'), 'w'))
    print('wrote', len(res['types']), 'types and', len(res['alts']), 'alternatives')

if __name__ == '__main__': main()
