# Home Screen icon takes (19 December 2026, Josh 08:38: "Can we update the Home Screen icon too pls - a bit more high fidelity").
# Every take is pixel art drawn at the size it is shown and scaled by whole numbers, nearest-neighbour:
#   180 (iOS apple-touch-icon, 60 pt):  60x60 art at x3, or 90x90 art at x2
#   192 (Android):                      the same art with a 2-3 px bleed of its own ground (64 at x3 / 96 at x2)
#   512:                                64 at x8 / 128 at x4
#   maskable 512 (Android masks):       the subject centred on a wider canvas of its own ground (103 at x5 / 171 at x3 / 128 at x4, edge trimmed),
#                                       so it sits inside the 80% safe circle
#   32 and icon.svg (browser tab):      a 32x32 drawing of its own
# Sources are the game's art only: the cover's two PixelLab pictures (play/img/roadside.png = Roadside at dusk; assets/pixellab/cover/reduced/ball.png
# = The roll), the shipped PixelLab pin sprites (assets/pixellab/pin-facelift/ship.json, as in the game's PINART block) and the cover's neon
# title recipe (core, tube, edge, glow; tools/release/cover.html neonWord()). Nothing here touches assets/.
# usage: python3 marketing/picks/icon/build.py
import json, math, os
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
HERE = os.path.dirname(os.path.abspath(__file__))
TAKES = os.path.join(HERE, 'takes')

def rgb(h, a=255):
    h = h.lstrip('#'); return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

def up(im, k):
    return im.resize((im.width * k, im.height * k), Image.NEAREST)

def centre_crop(im, n):
    l = (im.width - n) // 2; t = (im.height - n) // 2
    return im.crop((l, t, l + n, t + n))

# ---------- sources ----------
ROAD = Image.open(os.path.join(ROOT, 'play/img/roadside.png')).convert('RGBA')
ROLL = Image.open(os.path.join(ROOT, 'assets/pixellab/cover/reduced/ball.png')).convert('RGBA')
PINS = json.load(open(os.path.join(ROOT, 'assets/pixellab/pin-facelift/ship.json')))

def sprite(t, size='shop'):
    a = PINS[t][size]; w, h = a['w'], a['h']; im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    for i, ch in enumerate(a['d']):
        n = int(ch, 36)
        if n: im.putpixel((i % w, i // w), rgb(a['p'][n - 1]))
    return im

def crop_ext(src, cx, cy, n):
    """an n x n window of a picture centred on (cx, cy); past the picture's edge its edge column/row carries on (as the cover does)"""
    out = Image.new('RGBA', (n, n))
    x0 = cx - n // 2; y0 = cy - n // 2
    for y in range(n):
        sy = min(max(y0 + y, 0), src.height - 1)
        for x in range(n):
            sx = min(max(x0 + x, 0), src.width - 1)
            out.putpixel((x, y), src.getpixel((sx, sy)))
    return out

def mix(a, b, t):
    return tuple(round(a[i] * (1 - t) + b[i] * t) for i in range(3)) + (255,)

# ---------- the cover's neon, at icon size ----------
def seg_dist(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay; L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))

def neon(canvas, strokes, ox, oy, r_core, r_tube, r_edge, glow_bands, ramp, glow_col):
    W, H = canvas.size
    for y in range(H):
        for x in range(W):
            d = min(seg_dist(x - ox, y - oy, *s[i], *s[i + 1]) for s in strokes for i in range(len(s) - 1))
            c = canvas.getpixel((x, y))
            if d <= r_core: c = rgb(ramp[0])
            elif d <= r_tube: c = rgb(ramp[1])
            elif d <= r_edge: c = rgb(ramp[2])
            else:
                for rr, t in glow_bands:
                    if d <= rr: c = mix(c, glow_col, t); break
            canvas.putpixel((x, y), c)

T_RAMP = ['#fff2d8', '#ff9a48', '#c8501e']; T_GLOW = (255, 110, 40)
GOLD, GOLD_END = '#ffd866', '#e8a020'

# ---------- the takes ----------
# each returns art for a given canvas size n (the subject centred in it), plus fav32()
class RoadsideSign:
    slug = 'roadside-sign'; art = 60; scale = 3
    name = 'Roadside sign'
    cx, cy = 42, 102                         # the 60x60 window (12,72)-(72,132) of Roadside at dusk: the sign's pin and starburst
    def draw(self, n): return crop_ext(ROAD, self.cx, self.cy, n)
    def fav32(self): return crop_ext(ROAD, 43, 92, 32)

class NeonT:
    slug = 'neon-t'; art = 60; scale = 3
    name = 'Neon T'
    def ground(self, n):
        # the night sky at the top of Roadside at dusk, with its first two dusk stripes along the bottom of the 60 px icon
        g = crop_ext(ROAD, 150, 60, n)
        return g
    def draw(self, n):
        c = self.ground(n); o = (n - 60) // 2
        strokes = [[(9, 15), (12, 12), (48, 12), (51, 15)], [(30, 12), (30, 44)]]
        neon(c, strokes, o, o, 1.05, 2.3, 3.05, [(4.6, .42), (6.6, .24), (9.2, .11)], T_RAMP, T_GLOW)
        # the gold rule under LANES on the cover, carried over as the bar under the letter
        for x in range(o + 15, o + 45):
            for y in (o + 50, o + 51):
                c.putpixel((x, y), rgb(GOLD_END if x in (o + 15, o + 44) else GOLD))
        return c
    def fav32(self):
        c = self.ground(32)
        neon(c, [[(4, 8), (6, 6), (25, 6), (27, 8)], [(15.5, 6), (15.5, 23)]], 0, 0, .55, 1.25, 1.75, [(2.9, .35), (4.2, .15)], T_RAMP, T_GLOW)
        for x in range(8, 24): c.putpixel((x, 27), rgb(GOLD_END if x in (8, 23) else GOLD))
        return c

class LitRack:
    slug = 'lit-rack'; art = 60; scale = 3
    name = 'Lit rack'
    cx, cy = 96, 130                          # The roll (the cover pick kept for a loading screen): the ten pins in the lane light
    def draw(self, n): return crop_ext(ROLL, self.cx, self.cy, n)
    def fav32(self): return shrink(crop_ext(ROLL, 97, 130, 64))

class RedBall:
    slug = 'red-ball'; art = 90; scale = 2
    name = 'Red ball'
    cx, cy = 96, 222                          # The roll: the red ball, centred (Josh, 19 December: "If the ball was centered")
    def draw(self, n): return crop_ext(ROLL, self.cx, self.cy, n)
    def fav32(self): return shrink(crop_ext(ROLL, 96, 222, 64))

class SpecialRack:
    slug = 'special-rack'; art = 90; scale = 2
    name = 'Rack of special pins'
    mask = (4, 128)                           # the round mask: the rack larger, still inside the safe circle
    # a six-pin rack (3-2-1): ten pins at this size hide each other's shapes, six let every pin read as its own thing
    rows = [['lantern'], ['bomb', 'glass'], ['runner', 'plain', 'pennant']]
    def ground(self, n, floor_y, band_y):
        c = Image.new('RGBA', (n, n), rgb('#1d100a'))
        for y in range(floor_y, n):
            for x in range(n): c.putpixel((x, y), rgb('#2a160e' if y < band_y else '#33190f'))
        return c
    def draw(self, n):
        o = (n - 90) // 2
        c = self.ground(n, o + 56, o + 66)
        for r in range(len(self.rows) - 1, -1, -1):  # back row first
            row = self.rows[r]; base = o + 76 - r * 11
            for i, t in enumerate(row):
                s = sprite(t, 'shop')
                if r: s = dim(s, .07 * r)             # rows further back a shade darker
                x = round(o + 45 + (i - (len(row) - 1) / 2) * 20 - s.width / 2)
                c.alpha_composite(s, (x, base - s.height))
        for x in range(n):                           # the red line in front of the rack
            c.putpixel((x, o + 81), rgb('#c8321f')); c.putpixel((x, o + 82), rgb('#5a1a12'))
        return c
    def fav32(self):
        c = self.ground(32, 17, 22)
        for r in range(len(self.rows) - 1, -1, -1):
            row = self.rows[r]; base = 27 - r * 3
            for i, t in enumerate(row):
                s = sprite(t, 'l9')
                x = round(16 + (i - (len(row) - 1) / 2) * 9 - s.width / 2)
                c.alpha_composite(s, (x, base - s.height))
        for x in range(32): c.putpixel((x, 29), rgb('#c8321f'))
        return c

def dim(s, t):
    d = Image.blend(s, Image.new('RGBA', s.size, (29, 16, 10, 255)), t); d.putalpha(s.getchannel('A')); return d

def shrink(im64):
    """a 64 px window of a picture at 32 px for the browser tab: averaged 2x2, then held to the picture's own colours"""
    small = im64.resize((32, 32), Image.BOX).convert('RGB')
    pal = im64.convert('RGB').quantize(colors=32, method=Image.MEDIANCUT, dither=Image.NONE)
    return small.quantize(palette=pal, dither=Image.NONE).convert('RGBA')

def svg_of(im):
    """pixel art as an SVG of runs (shape-rendering crispEdges), like assets/icon.svg"""
    w, h = im.size; parts = []
    for y in range(h):
        x = 0
        while x < w:
            c = im.getpixel((x, y)); x1 = x
            while x1 + 1 < w and im.getpixel((x1 + 1, y)) == c: x1 += 1
            if c[3]: parts.append(f'<rect x="{x}" y="{y}" width="{x1 - x + 1}" height="1" fill="#{c[0]:02x}{c[1]:02x}{c[2]:02x}"/>')
            x = x1 + 1
    return f'<svg viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">' + ''.join(parts) + '</svg>\n'

MANIFEST = {
    "name": "Temperance Lanes", "short_name": "Temperance", "description": "A bowling roguelike.",
    "start_url": "../", "scope": "../", "display": "standalone",
    "background_color": "#1d100a", "theme_color": "#1d100a",
    "icons": [
        {"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
        {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
        {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
    ]
}

def build(t):
    d = os.path.join(TAKES, t.slug); os.makedirs(d, exist_ok=True)
    A, S = t.art, t.scale
    art = t.draw(A); art.save(os.path.join(d, f'art-{A}.png'))
    up(art, S).save(os.path.join(d, 'icon-180.png'))
    b192 = 192 // S; up(t.draw(b192), S).save(os.path.join(d, 'icon-192.png'))
    k512 = 8 if A == 60 else 4; up(t.draw(512 // k512), k512).save(os.path.join(d, 'icon-512.png'))
    km, nm = getattr(t, 'mask', None) or ((5, 103) if A == 60 else (3, 171))
    centre_crop(up(t.draw(nm), km), 512).save(os.path.join(d, 'icon-maskable-512.png'))
    f = t.fav32(); f.save(os.path.join(d, 'icon-32.png')); f.save(os.path.join(d, 'art-32.png'))
    open(os.path.join(d, 'icon.svg'), 'w').write(svg_of(f))
    json.dump(MANIFEST, open(os.path.join(d, 'manifest.webmanifest'), 'w'), indent=2); open(os.path.join(d, 'manifest.webmanifest'), 'a').write('\n')
    print('built', t.slug)

ALL = [RoadsideSign(), NeonT(), LitRack(), RedBall(), SpecialRack()]
if __name__ == '__main__':
    import sys
    want = sys.argv[1:]
    for t in ALL:
        if not want or t.slug in want: build(t)
