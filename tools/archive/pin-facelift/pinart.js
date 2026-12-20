// The pins made of their thing (pin facelift, Josh's picks 15 December; "Yes go now" at the end of the day). Every pin type is drawn from its
// PixelLab sprite (assets/pixellab/pin-facelift/ship.json, packed by tools/pin-facelift/ship-data.py): the 9x18 lane sprite on the lane
// (standing and fallen) and the counter sprite wherever the game draws a big pin (counter, rack, card, Look closer, prize counter).
// Pairs: see PAIRLOOK below.
// Injected into labs/archive/grown-pins/index.html by tools/pin-facelift/ship.js; nothing else in the game is changed.
(() => {
  // 17 December (Josh, 11:48: "when I logged in pins are in the old style - do we need to remove those styles"): the old code-drawn pins are gone for good;
  // ?pins=old no longer exists, and a phone that kept it from the labs page forgets it here
  try { LSX.removeItem('advten-pins'); } catch (e) {}
  const D = window.PINART, OUTC = [42, 22, 14, 255];
  const typ = k => k === 'p5' ? 'plain' : k;
  const known = k => !!k && k.split('+').length <= 2 && k.split('+').every(t => D[typ(t)]);
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const blank = (w, h) => mkc(1, 1).getContext('2d').createImageData(w, h);   // through a context: the jsdom bots have no ImageData constructor
  // a packed sprite as ImageData, built once
  const RAW = {};
  function raw(t, z) {
    if (window.PINART_RAW) { const o = window.PINART_RAW(t, z); if (o) return o; }   // a picks page's own choice of sprite (labs/archive/pin-facelift-4/)
    const id = t + '/' + z; if (RAW[id]) return RAW[id];
    const s = D[t][z], I = blank(s.w, s.h), P = s.p.map(h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length > 6 ? parseInt(h.slice(6, 8), 16) : 255]);
    const CH = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < s.d.length; i++) { const n = CH.indexOf(s.d[i]); if (n > 0) I.data.set(P[n - 1], i * 4); }
    return RAW[id] = I;
  }
  const ext = (I, y) => { let x0 = -1, x1 = -1; for (let x = 0; x < I.width; x++) if (I.data[(y * I.width + x) * 4 + 3] >= 128) { if (x0 < 0) x0 = x; x1 = x; } return [x0, x1]; };
  // one type's sprite, or a pair, drawn in the Plain pin's outline in one of four looks (PAIRLOOK; 15 December, Josh to pick):
  //   halves  left half the first type, right half the second (each at the same height and the same place across its own half)
  //   collar  the first type, with a band round the belly cut from the second
  //   cap     the head and neck the second type, the body the first, a seam between
  //   badge   the first type, with a round badge on the belly cut from the second
  // the counter sprite gets a 1px seam where the two meet (on the 9x18 lane sprite a seam would eat the picture), except in halves on the lane
  const LOOKS = ['halves', 'collar', 'cap', 'badge'];
  let PAIRLOOK = 'cap'; /* Josh, 16 December 00:31: pairs as Head and body */ try { const v = new URLSearchParams(location.search).get('pairs') || LSX.getItem('advten-pairart'); if (LOOKS.includes(v)) PAIRLOOK = v; } catch (e) {}
  const at = (I, u, v, inset) => {   // the pixel at (u across its own row, v down its own height) of a sprite, kept off its outline
    const ys = Math.min(I.height - 1, Math.max(0, Math.round(v * (I.height - 1)))), [s0, s1] = ext(I, ys); if (s0 < 0) return null;
    let sx = Math.round(s0 + u * (s1 - s0)); if (inset) sx = Math.min(s1 - 1, Math.max(s0 + 1, sx));
    const j = (ys * I.width + sx) * 4; return I.data[j + 3] >= 128 ? I.data.slice(j, j + 4) : null;
  };
  function art(k, z, look) {
    const ks = k.split('+').map(typ); look = look || PAIRLOOK;
    if (ks.length === 1) return raw(ks[0], z);
    const id = ks.join('+') + '/' + z + '/' + look; if (RAW[id]) return RAW[id];
    const M = raw(look === 'halves' || look === 'cap' ? 'plain' : ks[0], z), A = raw(ks[0], z), B = raw(ks[1], z), W = M.width, H = M.height, out = blank(W, H), big = z === 'shop';
    const fill = (I, y, x, x0, x1, right) => {
      const ys = Math.min(I.height - 1, Math.round(y * I.height / H)), [s0, s1] = ext(I, ys); if (s0 < 0) return null;
      const sm = (s0 + s1) / 2, m = (x0 + x1) / 2, t = right ? (x - m) / Math.max(.5, x1 - m) : (m - x) / Math.max(.5, m - x0);
      let sx = Math.round(right ? sm + t * (s1 - sm) : sm - t * (sm - s0)); sx = Math.min(s1 - 1, Math.max(s0 + 1, sx));
      const j = (ys * I.width + sx) * 4; return I.data[j + 3] >= 128 ? I.data.slice(j, j + 4) : null;
    };
    // which type each inside pixel comes from (0 first, 1 second)
    const band = big ? [.47, .66] : [.5, .72], cut = big ? .36 : .39, bc = [W / 2 - .5, H * (big ? .68 : .7)], br = big ? 5.2 : 1.6;
    const side = (x, y, x0, x1) => look === 'halves' ? (x < (x0 + x1) / 2 ? 0 : 1) : look === 'collar' ? (y / H >= band[0] && y / H < band[1] ? 1 : 0)
      : look === 'cap' ? (y / H < cut ? 1 : 0) : (Math.hypot(x - bc[0], (y - bc[1]) * (big ? 1 : 1.15)) <= br ? 1 : 0);
    const SIDE = new Int8Array(W * H).fill(-1);
    for (let y = 0; y < H; y++) { const [x0, x1] = ext(M, y); if (x0 < 0) continue; for (let x = x0; x <= x1; x++) if (M.data[(y * W + x) * 4 + 3] >= 128) SIDE[y * W + x] = side(x, y, x0, x1); }
    for (let y = 0; y < H; y++) {
      const [x0, x1] = ext(M, y); if (x0 < 0) continue;
      for (let x = x0; x <= x1; x++) {
        const i = (y * W + x) * 4, sd = SIDE[y * W + x]; if (sd < 0) continue;
        const edge = x === x0 || x === x1 || y === 0 || y === H - 1 || M.data[((y - 1) * W + x) * 4 + 3] < 128 || M.data[((y + 1) * W + x) * 4 + 3] < 128;
        if (edge) { out.data.set(OUTC, i); continue; }
        const seam = (look !== 'halves' || big) && sd === 1 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => SIDE[(y + dy) * W + x + dx] === 0);
        if (seam && (big || look === 'badge' || look === 'cap')) { out.data.set(OUTC, i); continue; }
        if (look === 'halves' && big && Math.abs(x - (x0 + x1) / 2) < .6 && y > 2 && y < H - 2) { out.data.set(OUTC, i); continue; }
        let c;
        if (look === 'halves') c = sd ? fill(B, y, x, x0, x1, true) : fill(A, y, x, x0, x1, false);
        else if (sd) c = look === 'badge' ? at(B, .5 + (x - bc[0]) / (W * .9), .62 + (y - bc[1]) / (H * 1.2), true) : at(B, (x - x0) / Math.max(1, x1 - x0), y / (H - 1), true);
        else c = M === A ? A.data.slice(i, i + 4) : at(A, (x - x0) / Math.max(1, x1 - x0), y / (H - 1), true);
        out.data.set(c || M.data.slice(i, i + 4), i);
      }
    }
    return RAW[id] = out;
  }
  const LANES = new Set();
  function flush() {   // everything drawn from the pin art is drawn again (a picks page changed a sprite or the pair look)
    for (const k in RAW) if (k.includes('+')) delete RAW[k]; for (const k in BIG) delete BIG[k]; for (const k in PCACHE) delete PCACHE[k]; for (const k in PICU) delete PICU[k];
    for (const o of LANES) for (const k of Object.keys(o.pins)) if (o.pins[k] && o.pins[k]._pa) delete o.pins[k];
  }
  window.PINART_PAIR = { LOOKS, get look() { return PAIRLOOK; }, set(v) { PAIRLOOK = v; flush(); }, flush, art };

  // the big pin: the counter sprite drawn 1:1 at H40 and scaled with H elsewhere, on the old pin's base line, so every layout keeps its place
  const bigPin0 = bigPin, BIG = {};
  window.bigPin = bigPin = function (H, key, pw, opt) {
    const sp = bigPin0(H, key, pw, opt); if (!known(key)) return sp;
    const id = key + '|' + Math.round(H); if (BIG[id]) return BIG[id];
    const I = art(key, 'shop'), s = Math.max(12, Math.round(H)) / 40, w = Math.max(3, Math.round(I.width * s)), h = Math.max(6, Math.round(I.height * s));
    const src = mkc(I.width, I.height); src.getContext('2d').putImageData(I, 0, 0);
    const W = Math.max(sp.w, w + 2), c = mkc(W, sp.h), q = c.getContext('2d'); q.imageSmoothingEnabled = false;
    const x0 = Math.round((W - w) / 2), y0 = sp.base - h + 1; q.drawImage(src, x0, y0, w, h);
    return BIG[id] = { cv: c, w: W, h: sp.h, base: sp.base, baseHW: Math.max(2, (D[typ(key.split('+')[0])].bhw || w * .42) * s) };
  };
  // the lane pin: the 9x18 sprite (no power bands: bands are out of the game, Josh 15 December)
  const pinKey0 = pinKey;
  window.pinKey = pinKey = function (o, kind, it) {
    if (!known(kind)) return pinKey0(o, kind, it);
    const key = kind.includes('+') ? kind + '~' + PAIRLOOK : kind;
    if (o.pins[key] && o.pins[key]._pa) return key;
    const I = art(kind, 'l9'), c = mkc(I.width, I.height), q = c.getContext('2d'); q.putImageData(I, 0, 0);
    LANES.add(o); c._pa = 1; o.pins[key] = c; (o.pins[key + 'r'] = turned(c, false))._pa = 1; (o.pins[key + 'l'] = turned(c, true))._pa = 1;
    return key;
  };
  // anything drawn before this script ran is drawn again
  for (const k in PCACHE) delete PCACHE[k]; for (const k in PICU) delete PICU[k];
  window.PINART_ON = true;
})();
