var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-facelift-4/index.html: round 4 of the pin facelift (15 December), a copy of Grown pins (which carries the pin art) with
// the seven look-alikes' redraws (sheet e, round2.json's alternatives) and the four pair looks to choose from (tools/pin-facelift/mock4.js).
// Saves are its own (advten-pf4-…). usage: python3 tools/pin-facelift/round2.py && node tools/pin-facelift/build4.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const R = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/round2.json'), 'utf8'));
const C = Object.fromEntries(Object.entries(R.alts).filter(([k]) => k.includes('~')).map(([k, v]) => [k, { shop: v.shop, l9: v.l9 }]));
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-pf4-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Pin facelift, round 4 · Temperance Lanes</title>');
const inj = `<script>window.PF4=${JSON.stringify(C)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock4.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/pin-facelift-4/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', Object.keys(C).length, 'candidates;', n, 'save keys moved to advten-pf4-');
