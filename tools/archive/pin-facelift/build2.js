var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-facelift-2/index.html: round 2 of the pin facelift, a copy of Grown pins with every pin type made of its thing
// (take A) in the shop, rack and lane (tools/pin-facelift/mock2.js). Saves are its own (advten-pf2-…).
// usage: python3 tools/pin-facelift/round2.py && node tools/pin-facelift/build2.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const R = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/round2.json'), 'utf8'));
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-pf2-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Pin facelift, round 2 · Temperance Lanes</title>');
const inj = `<script>window.PF2=${JSON.stringify(R)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock2.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/pin-facelift-2/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', n, 'save keys moved to advten-pf2-');
