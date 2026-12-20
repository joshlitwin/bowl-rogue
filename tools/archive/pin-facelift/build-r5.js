var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/round5-art/index.html: the last stand-in art (17 December, assets/pixellab/round5-art/PROMPT.md): the eight new pins (two takes each,
// round2.json's alternatives <type>~p-NN), Gutter guard (four takes, g-00..g-07) and the Mop bucket's wet floor sign (two takes, g-08 and g-10),
// in a copy of Grown pins (shop counter, rack, card, lane). Yes/No per take, notes, Results with Copy (tools/pin-facelift/mock-r5.js).
// Saves are its own (advten-r5art-…). usage: python3 tools/pin-facelift/round2.py && node tools/pin-facelift/build-r5.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const { PNG } = (() => { try { return require('pngjs'); } catch (e) { return {}; } })();
const R = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/round2.json'), 'utf8'));
const NEW = ['holdover', 'spare', 'wreath', 'arrow', 'split', 'plate', 'duckpin', 'turkey'];
const C = Object.fromEntries(Object.entries(R.alts).filter(([k]) => NEW.includes(k.split('~')[0])).map(([k, v]) => [k, { shop: v.shop, l9: v.l9 }]));
const G = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/round5-art/gear.json'), 'utf8'));   // written by tools/pin-facelift/r5-gear.py
const NEAR = JSON.parse(fs.readFileSync(path.join(root, 'assets/pixellab/round5-art/near.json'), 'utf8'));
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-r5art-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Round 5 art · Temperance Lanes</title>');
// the Gutter guard takes as gear of their own (guard~g-NN) in the page's PixelLab gear, so the game draws them at every size it draws gear
const mark = 'const ART={"gear":{';
if (s.split(mark).length !== 2) throw new Error('ART.gear not found once');
s = s.replace(mark, mark + Object.entries(G.guard).map(([k, v]) => JSON.stringify('guard~' + k) + ':' + JSON.stringify(v)).join(',') + ',');
const D = { pins: C, sign: G.sign, near: NEAR };
const inj = `<script>window.R5=${JSON.stringify(D)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock-r5.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/round5-art/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', Object.keys(C).length, 'pin takes,', Object.keys(G.guard).length, 'gear takes,', Object.keys(G.sign).length, 'signs;', n, 'save keys moved');
