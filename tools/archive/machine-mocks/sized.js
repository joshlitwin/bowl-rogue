// Prize machine, sized up (14 December): the picked concept machines (Diner dome A and B, Boardwalk booth A) at the prize
// counter's layout. Each look has colour swaps for the game's own clawDraw (case inside, rail, stands, frame, ledge, tray)
// and a paint() that draws the whole shell in code at the counter's layout: the base PixelLab repaints (edit, with the picked
// candidate as its reference), so the glass, the ledge and the tray stay exactly where the working machine needs them.
// No lettering: the marquee and the card are gone; the name tags are taken out of clawDraw (NOTAGS).
window.SIZED = (() => {
  const L = 14, Rt = 222, SD = 28, SK = 10, BOT = 292, CTOP = 44, FYF = 206, LY = 209, TR = [20, 236, 82, 50], cx = (L + Rt) / 2;
  const NOTAGS = ["CL.items.forEach((it,i)=>{if(it.out||it.y>CPH+2)return;", "CL.items.forEach((it,i)=>{return;"];
  // the lower panel round the tray (the tray's own hole left as the game drew it)
  const lower = (k, c) => { k.R(c, L, LY + 20, Rt - L, 4); k.R(c, L, LY + 20, TR[0] - 3 - L, BOT - LY - 20); k.R(c, TR[0] + TR[2] + 3, LY + 20, Rt - (TR[0] + TR[2] + 3), BOT - LY - 20); k.R(c, L, TR[1] + TR[3] + 3, Rt - L, BOT - TR[1] - TR[3] - 3); };
  const side = (k, c, c2) => { k.poly(c, [[Rt, 0], [Rt + SD, -SK], [Rt + SD, BOT - SK], [Rt, BOT]]); if (c2) k.poly(c2, [[Rt + SD - 4, -SK + 1], [Rt + SD, -SK], [Rt + SD, BOT - SK], [Rt + SD - 4, BOT - SK + 1]]); };
  const dome = (k, rim, glass, hi) => { // the case's glass rising into a dome over the top band, with a rim
    const P = (inset, top) => { const pts = []; for (let i = 0; i <= 28; i++) { const u = i / 28, a = Math.PI * (1 - u); pts.push([cx + Math.cos(a) * ((Rt - L) / 2 - inset), CTOP + 2 - Math.sin(a) * (CTOP - top - inset)]); } return pts; };
    k.poly(rim, P(-2, 0)); k.poly(glass, P(4, 0)); for (let i = 0; i < 4; i++) k.R(hi, L + 30 + i * 5, 12 + i * 2, 3, 22 - i * 3); };
  const swapsWarm = [['#14202a', '#e8c878'], ['#0b1218', '#d4b060'], ['#3a2416', '#a86a2c'], ['#45291a', '#946024'], ['#101a22', '#c8a050'], ['#18242e', '#d8b468'],
    ['#3a2818', '#b89048'], ['#6b4a2a', '#8a8f98'], ['#8a6438', '#e6e9ee'], ['#2a1a10', '#7a1a10'], ['#5a3a22', '#b8321f'], ['#f0b838', '#e6e9ee'], ['#c8861a', '#8a8f98'], ['#5a3420', '#8a8f98']];
  return {
    NOTAGS, G: { L, Rt, SD, SK, BOT, CTOP, FYF, LY, TR },
    // Diner dome A: cream, a red rim round a warm-lit dome, a chrome frieze along the foot, a red-framed hatch
    dinerA: { swaps: swapsWarm.concat([['#e8a020', '#d83a2a']]), paint(k) {
      side(k, '#d8c49a', '#c4ae80'); k.R('#f3e2b8', L - 2, CTOP - 3, Rt - L + 4, BOT - CTOP + 3);
      dome(k, '#d83a2a', '#f0d9a0', 'rgba(255,255,255,.5)');
      k.R('#d83a2a', L, CTOP - 3, Rt - L, 4); k.R('#d83a2a', L, CTOP - 3, 5, FYF - CTOP + 6); k.R('#d83a2a', Rt - 5, CTOP - 3, 5, FYF - CTOP + 6); k.R('#a82a1a', L, FYF, Rt - L, 3);
      lower(k, '#f3e2b8'); k.R('#d83a2a', L, LY + 20, Rt - L, 3);
      k.R('#c9ced6', L, BOT - 22, Rt - L, 20); for (let x = L + 4; x < Rt - 8; x += 12) { k.R('#8a8f98', x, BOT - 16, 8, 2); k.R('#8a8f98', x + 6, BOT - 12, 2, 6); } k.R('#d83a2a', L, BOT - 3, Rt - L, 3);
      k.R('#d83a2a', TR[0] - 6, TR[1] - 6, TR[2] + 12, TR[3] + 12); k.R('#c9ced6', 186, 240, 22, 30); k.R('#2a160e', 194, 246, 6, 16);
    } },
    // Diner dome B: cream and tan with broad chrome bands, a cream cap on the dome, a chrome-framed hatch
    dinerB: { swaps: swapsWarm.concat([['#e8a020', '#c9ced6']]), paint(k) {
      side(k, '#c8a46a', '#b08a52'); k.R('#e0c48a', L - 2, CTOP - 3, Rt - L + 4, BOT - CTOP + 3);
      dome(k, '#c9ced6', '#f0d9a0', 'rgba(255,255,255,.5)'); k.poly('#f3e2b8', [[cx - 40, 3], [cx + 40, 3], [cx + 30, -2], [cx - 30, -2]]); k.R('#f3e2b8', cx - 40, 2, 80, 6);
      k.R('#c9ced6', L, CTOP - 3, Rt - L, 5); k.R('#e6e9ee', L, CTOP - 3, Rt - L, 1); k.R('#c9ced6', L, CTOP - 3, 5, FYF - CTOP + 6); k.R('#c9ced6', Rt - 5, CTOP - 3, 5, FYF - CTOP + 6); k.R('#8a8f98', L, FYF, Rt - L, 3);
      lower(k, '#e0c48a'); k.R('#c9ced6', L, LY + 20, Rt - L, 8); k.R('#e6e9ee', L, LY + 20, Rt - L, 2); k.R('#c9ced6', L, BOT - 20, Rt - L, 18); k.R('#e6e9ee', L, BOT - 20, Rt - L, 2);
      k.R('#c9ced6', TR[0] - 6, TR[1] - 6, TR[2] + 12, TR[3] + 12); k.R('#c9ced6', 186, 240, 22, 30); k.R('#2a160e', 194, 246, 6, 16);
    } },
    // Boardwalk booth A: a striped red and cream awning with a scalloped edge and a string of bulbs, cream posts, a wooden ledge, a red planked base
    boardwalk: { swaps: [['#14202a', '#cfe0e6'], ['#0b1218', '#b8ccd4'], ['#3a2416', '#8a5a2a'], ['#45291a', '#7a4a22'], ['#101a22', '#a8bcc4'], ['#18242e', '#bcd0d8'],
        ['#3a2818', '#5a3a1a'], ['#6b4a2a', '#5a3a1a'], ['#8a6438', '#8a5a2a'], ['#2a1a10', '#5a1209'], ['#5a3a22', '#b8321f'], ['#e8a020', '#f3e2b8'], ['#f0b838', '#b97a36'], ['#c8861a', '#8a5a2a'], ['#5a3420', '#5a3a1a']],
      paint(k) {
      side(k, '#8f2414', '#6a170f'); for (let y = 10; y < BOT; y += 10) k.R('#6a170f', Rt + 2, y, SD - 4, 1);
      k.R('#f3e2b8', L, CTOP - 3, 6, FYF - CTOP + 6); k.R('#f3e2b8', Rt - 6, CTOP - 3, 6, FYF - CTOP + 6); k.R('#d8c49a', L + 4, CTOP - 3, 2, FYF - CTOP + 6);
      // the awning: stripes, a scalloped edge, the string of bulbs under it
      for (let i = 0; i < 12; i++) { const x0 = L - 8 + i * ((Rt - L + 16) / 12); k.poly(i % 2 ? '#f3e2b8' : '#d83a2a', [[x0 + 6, 0], [x0 + 6 + (Rt - L + 16) / 12, 0], [x0 + (Rt - L + 16) / 12, 30], [x0, 30]]);
        k.ell(i % 2 ? '#f3e2b8' : '#d83a2a', x0 + (Rt - L + 16) / 24, 30, (Rt - L + 16) / 24, 6); }
      k.R('#2a160e', L - 8, 0, Rt - L + 16, 2);
      for (let i = 0; i <= 10; i++) { const x = L + 8 + i * ((Rt - L - 16) / 10), y = 40 + Math.sin(i / 10 * Math.PI) * 3; k.R('#ffd866', x - 1.5, y - 1.5, 3, 3); }
      lower(k, '#b8321f'); for (let x = L + 6; x < Rt; x += 10) k.R('#8f2414', x, LY + 24, 1, BOT - LY - 24);
      k.R('#f3e2b8', L, LY + 20, Rt - L, 3); k.R('#f3e2b8', L, BOT - 4, Rt - L, 4); k.R('#f3e2b8', L, LY + 20, 5, BOT - LY - 20); k.R('#f3e2b8', Rt - 5, LY + 20, 5, BOT - LY - 20);
      k.R('#5a3a1a', TR[0] - 5, TR[1] - 5, TR[2] + 10, TR[3] + 10); k.R('#5a3a1a', 186, 240, 22, 30); k.R('#2a160e', 194, 246, 6, 16);
    } },
  };
})();
