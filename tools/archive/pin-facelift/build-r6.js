var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/round6-art/index.html: Arrow drawn again (six takes, round2.json's alternatives arrow~q-NN), the Mop bucket on the lane (three takes)
// and Duckpin's little pins (three), in a copy of Grown pins (tools/pin-facelift/mock-r6.js). Saves are its own (advten-r6art-…).
// usage: python3 tools/pin-facelift/round2.py && python3 tools/pin-facelift/r6-data.py && node tools/pin-facelift/build-r6.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const R = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/round2.json'), 'utf8'));
const X = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/round6-art/data.json'), 'utf8'));
const C = Object.fromEntries(Object.entries(R.alts).filter(([k]) => k.startsWith('arrow~q-')).map(([k, v]) => [k, { shop: v.shop, l9: v.l9 }]));
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-r6art-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Round 6 art · Temperance Lanes</title>');
const D = { pins: C, bucket: X.bucket, ducks: X.ducks, near: X.near };
const inj = `<script>window.R6=${JSON.stringify(D)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock-r6.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/round6-art/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', Object.keys(C).length, 'Arrow takes,', Object.keys(X.bucket).length, 'buckets,', Object.keys(X.ducks).length, 'little pins;', n, 'save keys moved');
