var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/boss-intro-mock/index.html: a copy of Grown pins (labs/archive/grown-pins/) that opens on the boss card (the intro sheet before a boss game)
// with the 64 px PixelLab mascot over the card's own picture (tools/boss-intro/mock.js). Its saves are its own (advten-bim-…), so the real run
// is never touched. The takes are the three candidates picked from each boss's 16 (assets/pixellab/boss-intros/takes.json), reduced to 16 colours.
// usage: node tools/boss-intro/build.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const SET = path.join(root, 'assets/pixellab/boss-intros');
const T = JSON.parse(fs.readFileSync(path.join(SET, 'takes.json'), 'utf8'));
const png = f => 'data:image/png;base64,' + fs.readFileSync(path.join(SET, 'reduced', f + '.png')).toString('base64');
const DATA = T.order.map(k => ({ k, note: (T.notes || {})[k], takes: T.takes[k].map(t => ({ label: t.label, f: t.f, src: png(t.f) })) }));
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split('advten-grown-').length - 1; s = s.split('advten-grown-').join('advten-bim-');
s = s.replace(/<title>[^<]*<\/title>/, '<title>Boss intro mock · Temperance Lanes</title>');
const inj = `<script>window.BIM=${JSON.stringify(DATA)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'mock.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/boss-intro-mock/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', n, 'save keys moved to advten-bim-');
