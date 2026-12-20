var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-facelift/index.html: a copy of Grown pins (labs/archive/grown-pins/) with the PixelLab sample pins swapped into the shop, rack and lane
// (tools/pin-facelift/mock.js). Its saves are its own (advten-pf-…), so the real run is never touched. The sprites come from
// tools/pin-facelift/sprites.py (assets/pixellab/pin-facelift/sprites.json).
// usage: python3 tools/pin-facelift/sprites.py && node tools/pin-facelift/build.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const SP = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/sprites.json'), 'utf8'));
const DATA = { types: Object.keys(SP.looks.drawn), looks: SP.looks };
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-pf-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Pin facelift picks · Temperance Lanes</title>');
const inj = `<script>window.PF=${JSON.stringify(DATA)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/pin-facelift/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', n, 'save keys moved to advten-pf-');
