var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-facelift-5/index.html: round 5 of the pin facelift (16 December; Josh's round 4 log: "Head start: redo again"), a copy of
// Grown pins (which carries the pin art, with the round 4 picks and Head and body pairs) where Head start can be swapped for one of six
// redraws (sheet f, round2.json's alternatives). Same page as round 4 (mock4.js), one pin, no pairs page. Saves are its own (advten-pf5-…).
// usage: python3 tools/pin-facelift/round2.py && node tools/pin-facelift/build5.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const R = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/round2.json'), 'utf8'));
const C = Object.fromEntries(Object.entries(R.alts).filter(([k]) => k.startsWith('head~')).map(([k, v]) => [k, { shop: v.shop, l9: v.l9 }]));
const CFG = {
  key: 'pf5', types: ['head'], pairs: false, title: 'Pin facelift round 5, Head start',
  names: { 'f-00': 'Coral, white chevrons', 'f-03': 'Magenta, gold arrow', 'f-04': 'White, coral head and arrow', 'f-07': 'Aqua, orange chevron',
    'f-09': 'Plum black, pink chevrons', 'f-12': 'Magenta, white band' },
  // beside it on the lane: the pins nearest the new colours (raspberry, mauve, teal, orange)
  near: { head: ['dwood', 'toll'] },
  lane: [['head', 'dwood', 'openf', 'toll', 'runner', 'fuse', 'kick', 'edge', 'encore', 'pennant'],
    ['head+runner', 'dwood+head', 'head+toll', 'openf+head', 'head+kick', 'pennant+head', 'head+edge', 'fuse+head', 'head+plain', 'encore+head']],
  counter: [['head', 'dwood', 'openf', 'toll', 'kick']],
};
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-pf5-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Pin facelift, round 5 · Temperance Lanes</title>');
const inj = `<script>window.PF4=${JSON.stringify(C)};window.PF4CFG=${JSON.stringify(CFG)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock4.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/pin-facelift-5/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', Object.keys(C).length, 'candidates;', n, 'save keys moved to advten-pf5-');
