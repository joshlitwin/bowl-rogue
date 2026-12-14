// Prize machine, fresh directions (14 December, after the Deco parts were all No): quick mocks, no PixelLab.
// Unlike mocks.js (which painted only the shell), each look recolours the game's own clawDraw (the case inside, floor,
// rail, stands, frame, ledge, tray, coin door) by swapping its colour literals, then draws a new sign on top.
// So the claw, the prizes, the controls and the timing are the game's, working. Loaded by tools/machine-mocks/fresh-shots.js.
window.FRESH = (() => {
  const L = 14, Rt = 222, CTOP = 44, cx = (L + Rt) / 2;
  const glow = (q, col, blur, f) => { q.save(); q.shadowColor = col; q.shadowBlur = blur; f(); q.restore(); };
  return {
    // Neon night: a black cabinet outlined in pink and cyan tubes, a neon sign, a violet case with a glowing pink floor grid
    neon: {
      swaps: [['#b8321f', '#15121c'], ['#cf3d27', '#ff4fa8'], ['#8f2414', '#0e0b14'], ['#6a170f', '#0e0b14'], ['#561109', '#ff4fa8'], ['#f0b838', '#26202e'], ['#c8861a', '#1a1622'],
        ['#e8a020', '#3ee8ff'], ['#14202a', '#1e1236'], ['#0b1218', '#120a22'], ['#3a2416', '#1a1030'], ['#45291a', '#ff4fa8'], ['#101a22', '#160c28'], ['#18242e', '#1e1236'],
        ['#3a2818', '#2a1a40'], ['#6b4a2a', '#3ee8ff'], ['#8a6438', '#bff8ff'], ['#5a3a22', '#2a1a40'], ['#2a1a10', '#1a1030'], ['#5a3420', '#3ee8ff'], ['#4a2414', '#ff4fa8'],
        ['#7a1c12', '#26202e'], ['#5a1209', '#1a1622'], ['#fff2c8', '#1a1622'], ['#e8dab0', '#0e0b14'], ['#7a1a10', '#ff4fa8']],
      over(q, K, k, t, took) {
        k.clear(0, 0, 264, CTOP - 3);
        k.R('#0e0b14', L - 2, 2, Rt - L + 4, CTOP - 5); k.R('#15121c', L, 4, Rt - L, CTOP - 9);
        // the tube round the sign: dashes that chase, pink; the words in cyan tube
        const n = 26; for (let i = 0; i < n; i++) { const u = i / n, on = took ? true : (Math.floor(t * 6) + i) % 4 !== 0;
          const p = u < .5 ? [L + 4 + u * 2 * (Rt - L - 8), 6] : [Rt - 4 - (u - .5) * 2 * (Rt - L - 8), CTOP - 7];
          glow(q, '#ff4fa8', on ? 8 * K : 0, () => k.R(on ? '#ff8ac8' : '#5a2040', p[0], p[1], 5, 1.5)); }
        glow(q, '#3ee8ff', 10 * K, () => { const s = took ? 'PRIZE WON' : '1 FREE PRIZE'; k.T(s, cx, 21, 15, '#bff8ff'); });
      } },
    // Penny arcade: an old oak and nickel cabinet, a cream arched glass sign hand-lettered in red with amber bulbs, a red velvet case and a cream floor
    penny: {
      swaps: [['#b8321f', '#9a6a34'], ['#cf3d27', '#b8844a'], ['#8f2414', '#7a5226'], ['#6a170f', '#7a5226'], ['#561109', '#5a3a1a'], ['#f0b838', '#c8ccd4'], ['#c8861a', '#8a8f98'],
        ['#e8a020', '#c8ccd4'], ['#14202a', '#6a1420'], ['#0b1218', '#3a0a12'], ['#3a2416', '#d8c498'], ['#45291a', '#c4ae80'], ['#101a22', '#4a0e16'], ['#18242e', '#5a1019'],
        ['#3a2818', '#4a0e16'], ['#6b4a2a', '#8a8f98'], ['#8a6438', '#e6e9ee'], ['#7a1c12', '#8a8f98'], ['#5a1209', '#5a5f68']],
      over(q, K, k, t, took) {
        k.clear(0, 0, 264, CTOP - 3);
        const arch = (c, inset) => { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([L + inset + u * (Rt - L - 2 * inset), CTOP - 3 - (Math.sin(u * Math.PI) * (CTOP - 6 - inset) + 6 - inset)]); } pts.push([Rt - inset, CTOP - 2], [L + inset, CTOP - 2]); k.poly(c, pts); };
        arch('#7a5226', 0); arch('#c8ccd4', 3); arch('#f3e2b8', 6);
        for (let i = 0; i < 3; i++) k.R('rgba(255,255,255,.35)', L + 40 + i * 6, 14 + i, 2, 18 - i * 2);
        const P = []; for (let i = 0; i <= 14; i++) { const u = i / 14; P.push([L + 10 + u * (Rt - L - 20), CTOP - 3 - (Math.sin(u * Math.PI) * (CTOP - 12) + 3)]); }
        MOCKS.bulbs(k, P, t, took, '#ffd27a', '#8a6a3a');
        const s = took ? 'PRIZE WON' : '1 FREE PRIZE'; k.T(s, cx + 1, 31, 14, '#f3c8a8'); k.T(s, cx, 30, 14, '#b8321f');
      } },
    // Trophy case: a walnut cabinet like the alley's trophy wall, a green felt floor, brass rails, a brass nameplate, spotlights instead of bulbs
    trophy: {
      swaps: [['#b8321f', '#4a2a16'], ['#cf3d27', '#6a3e20'], ['#8f2414', '#341c0e'], ['#6a170f', '#341c0e'], ['#561109', '#24130a'], ['#f0b838', '#6a3e20'], ['#c8861a', '#4a2a16'],
        ['#e8a020', '#c98f52'], ['#14202a', '#1f3a2a'], ['#0b1218', '#12241a'], ['#3a2416', '#2f6a4a'], ['#45291a', '#2a5e42'], ['#101a22', '#173022'], ['#18242e', '#1c3a29'],
        ['#3a2818', '#24130a'], ['#6b4a2a', '#8a5a2a'], ['#8a6438', '#ffd866'], ['#5a3a22', '#6a3e20'], ['#2a1a10', '#2a160e'], ['#7a1c12', '#4a2a16'], ['#5a1209', '#24130a'], ['#7a1a10', '#2f6a4a']],
      over(q, K, k, t, took) {
        k.clear(0, 0, 264, CTOP - 3);
        // a walnut pediment, a brass plate with engraved words, three small spotlight cans whose beams fall on the stands
        k.poly('#24130a', [[L - 4, CTOP - 2], [L - 4, 14], [cx - 30, 14], [cx - 24, 2], [cx + 24, 2], [cx + 30, 14], [Rt + 4, 14], [Rt + 4, CTOP - 2]]);
        k.poly('#4a2a16', [[L - 2, CTOP - 3], [L - 2, 16], [cx - 29, 16], [cx - 23, 4], [cx + 23, 4], [cx + 29, 16], [Rt + 2, 16], [Rt + 2, CTOP - 3]]);
        k.R('#6a3e20', L - 2, 16, Rt - L + 4, 1);
        k.R('#8a5a2a', cx - 62, 19, 124, 19); k.R('#c98f52', cx - 61, 20, 122, 17); k.R('#ffd866', cx - 61, 20, 122, 1); k.R('#8a5a2a', cx - 61, 36, 122, 1);
        [cx - 58, cx + 56].forEach(x => { k.R('#5a3a1a', x, 27, 2, 2); });
        const s = took ? 'PRIZE WON' : '1 FREE PRIZE'; k.T(s, cx + .5, 29, 12, '#ffd866'); k.T(s, cx, 28.5, 12, '#3a2010');
        [86, 141, 196].forEach((x, i) => { const on = took || (Math.floor(t * 1.5) + i) % 3 !== 0;
          k.R('#24130a', x - 5, 6, 10, 7); k.R('#8a5a2a', x - 4, 7, 8, 5); k.R(on ? '#fff2a8' : '#5a4a3a', x - 3, 12, 6, 1);
          if (on) k.poly('rgba(255,240,190,.07)', [[x - 3, CTOP], [x + 3, CTOP], [x + 16, 190], [x - 16, 190]]); });
      } },
  };
})();
