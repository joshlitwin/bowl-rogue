// The pins made of their thing (pin facelift, Josh's picks 15 December; "Yes go now" at the end of the day). Every pin type is drawn from its
// PixelLab sprite (assets/pixellab/pin-facelift/ship.json, packed by tools/pin-facelift/ship-data.py): the 9x18 lane sprite on the lane
// (standing and fallen) and the counter sprite wherever the game draws a big pin (counter, rack, card, Look closer, prize counter).
// Powers still show: their bands are painted over the new art on the same rows as before. A pair is cut from the Plain pin's outline,
// its left half from the first type and its right half from the second. ?pins=old keeps the code-drawn pins (saved in advten-pins).
// Injected into labs/grown-pins/index.html by tools/pin-facelift/ship.js; nothing else in the game is changed.
(() => {
  let old = false; try { const v = new URLSearchParams(location.search).get('pins'); if (v === 'old' || v === 'new') LSX.setItem('advten-pins', v); old = (v || LSX.getItem('advten-pins')) === 'old'; } catch (e) {}
  if (old) return;
  const D = window.PINART, OUTC = [42, 22, 14, 255];
  const typ = k => k === 'p5' ? 'plain' : k;
  const known = k => !!k && k.split('+').length <= 2 && k.split('+').every(t => D[typ(t)]);
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const blank = (w, h) => mkc(1, 1).getContext('2d').createImageData(w, h);   // through a context: the jsdom bots have no ImageData constructor
  // a packed sprite as ImageData, built once
  const RAW = {};
  function raw(t, z) {
    const id = t + '/' + z; if (RAW[id]) return RAW[id];
    const s = D[t][z], I = blank(s.w, s.h), P = s.p.map(h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length > 6 ? parseInt(h.slice(6, 8), 16) : 255]);
    const CH = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < s.d.length; i++) { const n = CH.indexOf(s.d[i]); if (n > 0) I.data.set(P[n - 1], i * 4); }
    return RAW[id] = I;
  }
  const ext = (I, y) => { let x0 = -1, x1 = -1; for (let x = 0; x < I.width; x++) if (I.data[(y * I.width + x) * 4 + 3] >= 128) { if (x0 < 0) x0 = x; x1 = x; } return [x0, x1]; };
  // one type's sprite, or a pair: the Plain silhouette, its left half filled from the first type's left half and its right half from the
  // second's (each at the same height and the same place across its own half), one outline colour, a 1px seam on the counter sprite only
  function art(k, z) {
    const ks = k.split('+').map(typ);
    if (ks.length === 1) return raw(ks[0], z);
    const id = ks.join('+') + '/' + z; if (RAW[id]) return RAW[id];
    const M = raw('plain', z), A = raw(ks[0], z), B = raw(ks[1], z), W = M.width, H = M.height, out = blank(W, H);
    const fill = (I, y, x, x0, x1, right) => {
      const ys = Math.min(I.height - 1, Math.round(y * I.height / H)), [s0, s1] = ext(I, ys); if (s0 < 0) return null;
      const sm = (s0 + s1) / 2, m = (x0 + x1) / 2, t = right ? (x - m) / Math.max(.5, x1 - m) : (m - x) / Math.max(.5, m - x0);
      let sx = Math.round(right ? sm + t * (s1 - sm) : sm - t * (sm - s0)); sx = Math.min(s1 - 1, Math.max(s0 + 1, sx));
      const j = (ys * I.width + sx) * 4; return I.data[j + 3] >= 128 ? I.data.slice(j, j + 4) : null;
    };
    for (let y = 0; y < H; y++) {
      const [x0, x1] = ext(M, y); if (x0 < 0) continue; const m = (x0 + x1) / 2;
      for (let x = x0; x <= x1; x++) {
        const i = (y * W + x) * 4; if (M.data[i + 3] < 128) continue;
        const edge = x === x0 || x === x1 || y === 0 || y === H - 1 || M.data[((y - 1) * W + x) * 4 + 3] < 128 || M.data[((y + 1) * W + x) * 4 + 3] < 128;
        if (edge || (z === 'shop' && Math.abs(x - m) < .6 && y > 2 && y < H - 2)) { out.data.set(OUTC, i); continue; }
        const c = x < m ? fill(A, y, x, x0, x1, false) : fill(B, y, x, x0, x1, true);
        out.data.set(c || M.data.slice(i, i + 4), i);
      }
    }
    return RAW[id] = out;
  }
  const inner = (I, x, y) => { const i = (y * I.width + x) * 4; return I.data[i + 3] >= 128 && !(I.data[i] === OUTC[0] && I.data[i + 1] === OUTC[1] && I.data[i + 2] === OUTC[2]); };
  const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 255];

  // the big pin: the counter sprite drawn 1:1 at H40 and scaled with H elsewhere, on the old pin's base line, so every layout keeps its place;
  // power bands (and empty slots' grooves) on the old pin's rows, over the new art
  const bigPin0 = bigPin, BIG = {};
  window.bigPin = bigPin = function (H, key, pw, opt) {
    const sp = bigPin0(H, key, pw, opt); if (!known(key)) return sp;
    pw = pw || []; opt = opt || {};
    const id = key + '|' + Math.round(H) + '|' + pw.join() + (opt.slots ? 's' : '') + (opt.zone ? opt.zone.join('-') : ''); if (BIG[id]) return BIG[id];
    const I = art(key, 'shop'), s = Math.max(12, Math.round(H)) / 40, w = Math.max(3, Math.round(I.width * s)), h = Math.max(6, Math.round(I.height * s));
    const src = mkc(I.width, I.height); src.getContext('2d').putImageData(I, 0, 0);
    const W = Math.max(sp.w, w + 2), c = mkc(W, sp.h), q = c.getContext('2d'); q.imageSmoothingEnabled = false;
    const x0 = Math.round((W - w) / 2), y0 = sp.base - h + 1; q.drawImage(src, x0, y0, w, h);
    const bands = opt.zone ? [[opt.zone[0], opt.zone[1], pw[0]]] : pw.length || opt.slots ? SLOTZ.map((z, i) => [z[0], z[1], pw[i] || '']) : [];
    if (bands.length) {
      const P = q.getImageData(0, 0, W, sp.h), Hh = Math.round(H);
      for (const [a, b, k] of bands) {
        const r0 = sp.base - Hh + Math.round(a * Hh), r1 = Math.max(r0 + 1, sp.base - Hh + Math.round(b * Hh)), bh = r1 - r0, mid = r0 + Math.floor((bh - 1) / 2);
        for (let y = r0; y < r1; y++) { const [e0, e1] = ext(P, y); if (e0 < 0) continue; const cx = (e0 + e1) / 2;
          for (let x = e0 + 1; x < e1; x++) { if (!inner(P, x, y)) continue; const i = (y * W + x) * 4;
            if (k) P.data.set(hex(bandCol(k, x < cx + .5, x, y - r0, bh, true)), i);
            else if (y === mid) P.data.set([Math.round(P.data[i] * .55), Math.round(P.data[i + 1] * .55), Math.round(P.data[i + 2] * .55), 255], i); } }
      }
      q.putImageData(P, 0, 0);
    }
    return BIG[id] = { cv: c, w: W, h: sp.h, base: sp.base, baseHW: Math.max(2, (D[typ(key.split('+')[0])].bhw || w * .42) * s) };
  };
  // the lane pin: the 9x18 sprite, its powers' bands on rows 9-13 as before (one band: rows 10-11; two: 9-10 and 12-13; three: 9, 11, 13)
  const pinKey0 = pinKey;
  window.pinKey = pinKey = function (o, kind, it) {
    if (!known(kind)) return pinKey0(o, kind, it);
    const pw = pwOf(it), key = pw.length ? kind + '|' + pw.join(',') : kind;
    if (o.pins[key] && o.pins[key]._pa) return key;
    const I = art(kind, 'l9'), c = mkc(I.width, I.height), q = c.getContext('2d'); q.putImageData(I, 0, 0);
    if (pw.length) {
      const P = q.getImageData(0, 0, c.width, c.height), at = pw.length === 1 ? [[10, 11]] : pw.length === 2 ? [[9, 10], [12, 13]] : [[9], [11], [13]];
      at.forEach((rr, i) => rr.forEach((y, r) => { for (let x = 1; x < c.width - 1; x++) if (y < c.height && inner(P, x, y)) P.data.set(hex(bandCol(pw[i], x <= 4, x, r, rr.length)), (y * c.width + x) * 4); }));
      q.putImageData(P, 0, 0);
    }
    c._pa = 1; o.pins[key] = c; o.pins[key + 'r'] = turned(c, false); o.pins[key + 'l'] = turned(c, true);
    return key;
  };
  // anything drawn before this script ran is drawn again
  for (const k in PCACHE) delete PCACHE[k]; for (const k in PICU) delete PICU[k];
  window.PINART_ON = true;
})();
