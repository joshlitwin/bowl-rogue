// Quick mocks of three looks for the prize counter's claw machine (stage 3 of the PixelLab round, 13 December), drawn in code, no PixelLab.
// Each paints over the shell of today's cabinet only (marquee, side, glass frame, lower panel), after the game's own clawDraw,
// so the claw, the prizes, the stands, the tags, the controls and the tray underneath are the game's, working as they do.
// Loaded into labs/grown-pins by tools/machine-mocks/shots.js; window.MOCK picks the look. Grid: the cabinet's 264x300.
window.MOCKS = (() => {
  const L = 14, Rt = 222, SD = 28, SK = 10, BOT = 292, CTOP = 44, FYF = 206, LY = 209, TR = [20, 236, 82, 50];
  const kit = (q, K) => {
    const R = (c, x, y, w, h) => { const x0 = Math.round(x * K), y0 = Math.round(y * K); q.fillStyle = c; q.fillRect(x0, y0, Math.round((x + w) * K) - x0, Math.round((y + h) * K) - y0); };
    const poly = (c, pts) => { q.fillStyle = c; q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x * K, y * K) : q.moveTo(x * K, y * K)); q.closePath(); q.fill(); };
    const ell = (c, cx, cy, rx, ry) => { q.fillStyle = c; q.beginPath(); q.ellipse(cx * K, cy * K, rx * K, ry * K, 0, 0, 6.2832); q.fill(); };
    const T = (s, x, y, size, col) => { q.font = `400 ${size * K}px 'Fugaz One','Jost',sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = col; q.fillText(s, x * K, y * K); };
    const clear = (x, y, w, h) => q.clearRect(Math.round(x * K), Math.round(y * K), Math.round(w * K), Math.round(h * K));
    // the lower panel round the tray: the tray's own hole is left as the game drew it
    const lower = (c) => { R(c, L, LY + 20, Rt - L, 4); R(c, L, LY + 20, TR[0] - 3 - L, BOT - LY - 20); R(c, TR[0] + TR[2] + 3, LY + 20, Rt - (TR[0] + TR[2] + 3), BOT - LY - 20); R(c, L, TR[1] + TR[3] + 3, Rt - L, BOT - TR[1] - TR[3] - 3); };
    return { R, poly, ell, T, clear, lower };
  };
  const bulbs = (k, pts, t, took, on, off) => pts.forEach(([x, y], i) => { const lit = took ? i % 2 === 0 : (Math.floor(t * 4) + i) % 3 === 0; k.R(lit ? on : off, x - 1.5, y - 1.5, 3, 3); if (lit) k.R('rgba(255,230,140,.35)', x - 2.5, y - 2.5, 5, 5); });
  const words = (k, took, x, y, size, col, shadow) => { const s = took ? 'PRIZE WON' : '1 FREE PRIZE'; k.T(s, x + 1, y + 1, size, shadow); k.T(s, x, y, size, col); };
  const DECO_BULBS = (() => { const cx = (L + Rt) / 2; return [[L + 4, 31], [L + 16, 31], [L + 28, 31], [L + 36, 20], [cx - 32, 20], [cx - 34, 8], [cx - 17, 8], [cx, 8], [cx + 17, 8], [cx + 34, 8], [cx + 32, 20], [Rt - 36, 20], [Rt - 28, 31], [Rt - 16, 31], [Rt - 4, 31]]; })();
  return {
    bulbs, words, kit, DECO_BULBS, G: { L, Rt, SD, SK, BOT, CTOP, FYF, LY, TR },
    // A. Carnival chrome: today's red cabinet, dressed up: an arched chrome marquee with a sunburst and a ring of bulbs, chrome trim, a starburst on the side
    carnival(q, K, t, took) {
      const k = kit(q, K); k.clear(0, 0, 264, CTOP - 3);
      k.poly('#6a170f', [[Rt, 0], [Rt + SD, -SK], [Rt + SD, BOT - SK], [Rt, BOT]]);
      for (let i = 0; i < 7; i++) k.poly(i % 2 ? '#7d1d12' : '#f3e2b8', [[Rt + 14, 120], [Rt + 2 + i * 4, 60], [Rt + 5 + i * 4, 60]]);
      k.ell('#f3e2b8', Rt + 14, 120, 6, 6); k.ell('#d83a2a', Rt + 14, 120, 3.5, 3.5);
      // the arch: chrome rim, red face, a sunburst behind the words
      k.poly('#8a8f98', [[L - 2, CTOP - 3], [L - 2, 20], [L + 20, 4], [(L + Rt) / 2, 0], [Rt - 20, 4], [Rt + 2, 20], [Rt + 2, CTOP - 3]]);
      k.poly('#e6e9ee', [[L - 2, 20], [L + 20, 4], [(L + Rt) / 2, 0], [(L + Rt) / 2, 2], [L + 20, 6], [L, 21]]);
      k.poly('#b8321f', [[L + 2, CTOP - 3], [L + 2, 22], [L + 22, 8], [(L + Rt) / 2, 3], [Rt - 22, 8], [Rt - 2, 22], [Rt - 2, CTOP - 3]]);
      const arch = [[L + 2, CTOP - 3], [L + 2, 22], [L + 22, 8], [(L + Rt) / 2, 3], [Rt - 22, 8], [Rt - 2, 22], [Rt - 2, CTOP - 3]];
      q.save(); q.beginPath(); arch.forEach(([x, y], i) => i ? q.lineTo(x * K, y * K) : q.moveTo(x * K, y * K)); q.closePath(); q.clip();
      for (let i = 0; i < 12; i++) { const a = Math.PI + i * Math.PI / 11; k.poly(i % 2 ? '#c4371f' : '#d84a2c', [[(L + Rt) / 2, 40], [(L + Rt) / 2 + Math.cos(a - .12) * 140, 40 + Math.sin(a - .12) * 60], [(L + Rt) / 2 + Math.cos(a + .12) * 140, 40 + Math.sin(a + .12) * 60]]); }
      q.restore();
      k.R('#b8321f', L + 2, CTOP - 6, Rt - L - 4, 3);
      const P = []; for (let i = 0; i <= 20; i++) { const u = i / 20, x = L + 6 + u * (Rt - L - 12), y = 24 - Math.sin(u * Math.PI) * 17; P.push([x, y]); } bulbs(k, P, t, took, '#fff2a8', '#7a2414');
      words(k, took, (L + Rt) / 2, 28, 16, '#fff8e8', '#5a1208');
      // chrome round the glass and a chrome-edged lower panel with the coin door and card as today
      k.R('#c9ced6', L, CTOP - 3, Rt - L, 3); k.R('#ffffff', L, CTOP - 3, Rt - L, 1); k.R('#c9ced6', L, CTOP - 3, 4, FYF - CTOP + 6); k.R('#c9ced6', Rt - 4, CTOP - 3, 4, FYF - CTOP + 6); k.R('#8a8f98', L, FYF, Rt - L, 3);
      k.lower('#b8321f'); k.R('#c9ced6', L, LY + 20, Rt - L, 2); k.R('#c9ced6', TR[0] - 5, TR[1] - 5, TR[2] + 10, 2);
      k.R('#c9ced6', 180, 237, 34, 40); k.R('#2a160e', 183, 240, 28, 34); k.R('#ffd866', 195, 246, 4, 16); k.R('#d83a2a', 186, 266, 22, 3);
      k.R('rgba(0,0,0,.3)', 116, 242, 56, 40); k.R('#fff2c8', 114, 240, 56, 40); k.T('EVERY', 142, 250, 9, '#7a1a10'); k.T('GRAB', 142, 260, 9, '#7a1a10'); k.T('WINS', 142, 270, 9, '#7a1a10');
    },
    // B. Pin-deck cabinet: built like the alley itself: lane-wood body, a marquee shaped like a pin deck's masking hood (green and cream), brass trim like the bell, a ball-return hood over the tray
    pindeck(q, K, t, took) {
      const k = kit(q, K); k.clear(0, 0, 264, CTOP - 3);
      k.poly('#8a5a2a', [[Rt, 0], [Rt + SD, -SK], [Rt + SD, BOT - SK], [Rt, BOT]]); for (let x = Rt + 4; x < Rt + SD; x += 5) k.R('#6e4420', x, 0, 1, BOT - 8);
      // a pin inlay on the side
      k.ell('#f3e2b8', Rt + 14, 112, 5, 13); k.ell('#f3e2b8', Rt + 14, 94, 3, 5); k.R('#d83a2a', Rt + 10, 99, 8, 2);
      // the hood: green band with a cream stripe and a rounded top, pin silhouettes for bulbs
      k.poly('#2a160e', [[L - 3, CTOP - 3], [L - 3, 12], [L + 6, 3], [Rt - 6, 3], [Rt + 3, 12], [Rt + 3, CTOP - 3]]);
      k.poly('#2f6a4a', [[L - 1, CTOP - 4], [L - 1, 13], [L + 7, 5], [Rt - 7, 5], [Rt + 1, 13], [Rt + 1, CTOP - 4]]);
      k.R('#f3e2b8', L - 1, 14, Rt - L + 2, 3); k.R('#f3e2b8', L - 1, CTOP - 9, Rt - L + 2, 2); k.R('#3f8a5e', L + 7, 6, Rt - L - 14, 2);
      for (let i = 0; i < 9; i++) { const x = L + 16 + i * ((Rt - L - 32) / 8), lit = took ? i % 2 === 0 : (Math.floor(t * 4) + i) % 3 === 0, c = lit ? '#fff2a8' : '#c9b48a'; k.ell(c, x, 9, 1.6, 2.2); k.R(c, x - .6, 6, 1.2, 1.5); if (lit) k.R('rgba(255,230,140,.3)', x - 3, 5, 6, 8); }
      words(k, took, (L + Rt) / 2, 26.5, 14, '#fff8e8', '#16382a');
      // brass frame, wood lower panel, a ball-return hood over the tray
      k.R('#c98f52', L, CTOP - 3, Rt - L, 3); k.R('#ffd866', L, CTOP - 3, Rt - L, 1); k.R('#c98f52', L, CTOP - 3, 4, FYF - CTOP + 6); k.R('#c98f52', Rt - 4, CTOP - 3, 4, FYF - CTOP + 6); k.R('#8a5a2a', L, FYF, Rt - L, 3);
      k.lower('#b97a36'); for (let y = LY + 26; y < BOT; y += 6) { k.R('#a86a2c', L, y, TR[0] - 3 - L, 1); k.R('#a86a2c', TR[0] + TR[2] + 3, y, Rt - TR[0] - TR[2] - 3, 1); }
      k.poly('#2a160e', [[TR[0] - 5, TR[1] - 2], [TR[0] + 6, TR[1] - 12], [TR[0] + TR[2] - 6, TR[1] - 12], [TR[0] + TR[2] + 5, TR[1] - 2]]); k.poly('#4a2a1a', [[TR[0] - 2, TR[1] - 3], [TR[0] + 7, TR[1] - 10], [TR[0] + TR[2] - 7, TR[1] - 10], [TR[0] + TR[2] + 2, TR[1] - 3]]);
      k.R('#2a160e', 180, 237, 34, 40); k.R('#c98f52', 182, 239, 30, 36); k.R('#2a160e', 190, 245, 14, 18); k.R('#ffd866', 196, 248, 2, 12);
      k.R('rgba(0,0,0,.3)', 116, 242, 56, 40); k.R('#fff2c8', 114, 240, 56, 40); k.T('EVERY', 142, 250, 9, '#2f6a4a'); k.T('GRAB', 142, 260, 9, '#2f6a4a'); k.T('WINS', 142, 270, 9, '#2f6a4a');
    },
    // B2. Pin-deck cabinet, redone: the pinsetter's masking hood as the marquee (red with a cream band and the ten-pin
    // triangle lit as bulbs), dark walnut lane boards with the lane's aiming arrows, a pin-shaped side panel, a ball-return hood over the tray
    pindeck2(q, K, t, took) {
      const k = kit(q, K); k.clear(0, 0, 264, CTOP - 3); const cx = (L + Rt) / 2;
      k.poly('#5a3418', [[Rt, 0], [Rt + SD, -SK], [Rt + SD, BOT - SK], [Rt, BOT]]); for (let x = Rt + 3; x < Rt + SD; x += 4) k.R('#4a2a12', x, 0, 1, BOT - 8);
      k.ell('#f3e2b8', Rt + 14, 128, 7, 18); k.ell('#f3e2b8', Rt + 14, 104, 4, 7); k.R('#d83a2a', Rt + 9, 110, 10, 2); k.R('#d83a2a', Rt + 9, 114, 10, 2);
      // the hood: a red curved mask with a cream band, edged in dark wood
      k.poly('#2a160e', [[L - 4, CTOP - 2], [L - 4, 16], [L + 10, 4], [cx, 0], [Rt - 10, 4], [Rt + 4, 16], [Rt + 4, CTOP - 2]]);
      k.poly('#c42f22', [[L - 2, CTOP - 4], [L - 2, 17], [L + 11, 6], [cx, 2], [Rt - 11, 6], [Rt + 2, 17], [Rt + 2, CTOP - 4]]);
      k.R('#f3e2b8', L - 2, 18, Rt - L + 4, 4); k.R('#e85a38', L + 12, 7, Rt - L - 24, 2);
      // ten bulbs in the pin triangle at each end
      const P = []; [[L + 6, 1], [Rt - 24, 1]].forEach(([x0]) => [[0, 0], [1, 0], [2, 0], [3, 0], [.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2], [1.5, 3]].forEach(([a, b]) => P.push([x0 + a * 6, 26 + b * 4 - 6])));
      bulbs(k, P, t, took, '#fff2a8', '#6a1a10');
      words(k, took, cx, 31, 13, '#fff8e8', '#5a1208');
      // dark walnut frame with lane boards and three aiming arrows under the glass
      k.R('#5a3418', L, CTOP - 3, Rt - L, 3); k.R('#8a5a2a', L, CTOP - 3, Rt - L, 1); k.R('#5a3418', L, CTOP - 3, 4, FYF - CTOP + 6); k.R('#5a3418', Rt - 4, CTOP - 3, 4, FYF - CTOP + 6); k.R('#3a2010', L, FYF, Rt - L, 3);
      k.lower('#7a4a22'); for (let x = L + 4; x < Rt; x += 7) { if (x > TR[0] - 4 && x < TR[0] + TR[2] + 3) k.R('#6a3e1c', x, TR[1] + TR[3] + 3, 1, BOT - TR[1] - TR[3] - 3); else k.R('#6a3e1c', x, LY + 24, 1, BOT - LY - 24); }
      [[130, 286], [146, 286], [162, 286]].forEach(([x, y]) => k.poly('#2a160e', [[x, y - 8], [x + 4, y], [x - 4, y]]));
      k.poly('#2a160e', [[TR[0] - 6, TR[1] - 1], [TR[0] + 8, TR[1] - 14], [TR[0] + TR[2] - 8, TR[1] - 14], [TR[0] + TR[2] + 6, TR[1] - 1]]); k.poly('#c42f22', [[TR[0] - 3, TR[1] - 2], [TR[0] + 9, TR[1] - 12], [TR[0] + TR[2] - 9, TR[1] - 12], [TR[0] + TR[2] + 3, TR[1] - 2]]); k.R('#f3e2b8', TR[0] + 4, TR[1] - 8, TR[2] - 8, 2);
      k.R('#2a160e', 180, 237, 34, 40); k.R('#c98f52', 182, 239, 30, 36); k.R('#2a160e', 190, 245, 14, 18); k.R('#ffd866', 196, 248, 2, 12);
      k.R('rgba(0,0,0,.3)', 116, 242, 56, 36); k.R('#fff2c8', 114, 240, 56, 36); k.T('EVERY', 142, 249, 9, '#c42f22'); k.T('GRAB', 142, 259, 9, '#c42f22'); k.T('WINS', 142, 269, 9, '#c42f22');
    },
    // C. Deco jackpot: black lacquer and gold, a stepped crown with a fan of rays and bulbs up its steps, thin double gold lines, chevrons on the side
    deco(q, K, t, took, bare) {   // bare: no bulbs and no words (the base PixelLab repaints)
      const k = kit(q, K); k.clear(0, 0, 264, CTOP - 3);
      k.poly('#1a1418', [[Rt, 0], [Rt + SD, -SK], [Rt + SD, BOT - SK], [Rt, BOT]]); for (let y = 40; y < 260; y += 18) k.poly('#c98f52', [[Rt + 4, y], [Rt + 14, y - 6], [Rt + 24, y - 12], [Rt + 24, y - 9], [Rt + 14, y - 3], [Rt + 4, y + 3]]);
      // the crown: three steps, a fan of gold rays in the middle
      const cx = (L + Rt) / 2; k.poly('#c98f52', [[L - 2, CTOP - 3], [L - 2, 26], [L + 30, 26], [L + 30, 14], [cx - 40, 14], [cx - 40, 2], [cx + 40, 2], [cx + 40, 14], [Rt - 30, 14], [Rt - 30, 26], [Rt + 2, 26], [Rt + 2, CTOP - 3]]);
      k.poly('#1a1418', [[L, CTOP - 3], [L, 28], [L + 32, 28], [L + 32, 16], [cx - 38, 16], [cx - 38, 4], [cx + 38, 4], [cx + 38, 16], [Rt - 32, 16], [Rt - 32, 28], [Rt, 28], [Rt, CTOP - 3]]);
      for (let i = 0; i < 9; i++) { const a = Math.PI + (i + 1) * Math.PI / 10; k.poly(i % 2 ? '#2a2026' : '#8a6a3a', [[cx, 40], [cx + Math.cos(a - .07) * 60, 40 + Math.sin(a - .07) * 36], [cx + Math.cos(a + .07) * 60, 40 + Math.sin(a + .07) * 36]]); }
      const P = [[L + 4, 31], [L + 16, 31], [L + 28, 31], [L + 36, 20], [cx - 32, 20], [cx - 34, 8], [cx - 17, 8], [cx, 8], [cx + 17, 8], [cx + 34, 8], [cx + 32, 20], [Rt - 36, 20], [Rt - 28, 31], [Rt - 16, 31], [Rt - 4, 31]];
      if (!bare) { bulbs(k, P, t, took, '#fff2a8', '#5a4a3a'); words(k, took, cx, 31, 13, '#ffd866', '#000000'); }
      // two thin gold lines round the glass, black lower panel with gold lines and a fan-topped coin door
      k.R('#1a1418', L, CTOP - 3, Rt - L, 3); k.R('#1a1418', L, CTOP - 3, 4, FYF - CTOP + 6); k.R('#1a1418', Rt - 4, CTOP - 3, 4, FYF - CTOP + 6); k.R('#1a1418', L, FYF, Rt - L, 3);
      k.R('#ffd866', L + 1, CTOP - 2, Rt - L - 2, 1); k.R('#ffd866', L + 1, CTOP - 2, 1, FYF - CTOP + 4); k.R('#ffd866', Rt - 2, CTOP - 2, 1, FYF - CTOP + 4);
      k.lower('#1a1418'); k.R('#c98f52', L + 3, LY + 23, Rt - L - 6, 1); k.R('#c98f52', L + 3, BOT - 4, Rt - L - 6, 1);
      k.R('#c98f52', 182, 239, 30, 36); k.R('#1a1418', 184, 241, 26, 32); for (let i = 0; i < 5; i++) k.R('#ffd866', 188 + i * 4, 246 - (i === 2 ? 2 : i % 2), 2, 6); k.R('#ffd866', 196, 256, 2, 12);
      k.R('rgba(0,0,0,.3)', 116, 242, 56, 40); k.R('#f3e2b8', 114, 240, 56, 40); k.R('#c98f52', 116, 242, 52, 1); k.T('EVERY', 142, 251, 9, '#1a1418'); k.T('GRAB', 142, 261, 9, '#1a1418'); k.T('WINS', 142, 271, 9, '#1a1418');
    },
  };
})();
