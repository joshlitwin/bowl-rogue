var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/prize-counter-mock/index.html: a copy of Grown pins (labs/archive/grown-pins/) that opens on the prize counter with the Boardwalk booth,
// its claw and prizes drawn on the booth's own pixels (tools/machine-mocks/counter-mock.js). Its saves are its own (advten-pcm-…), so the real
// run is never touched. usage: node tools/machine-mocks/counter-build.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const W = 'assets/pixellab/machine/whole/reduced/';
// measured on each picture (booth pixels): box = the booth's bounds; x0..x1 = the front floor edge; top = the glass under the awning;
// rail = where the claw rides; floor = where the stands sit; hatch = the prize hatch's opening (x, y, w, h)
const LOOKS = [
  { k: 'bulbs', name: 'String of bulbs', file: 'boardwalk-s11-0.png', g: { box: [22, 10, 87, 111], x0: 34, x1: 96, top: 38, rail: 40, floor: 78, hatch: [39, 105, 10, 10] } },
  { k: 'bunting', name: 'Bulbs and bunting', file: 'boardwalk-s11-2.png', g: { box: [21, 7, 90, 113], x0: 35, x1: 97, top: 39, rail: 41, floor: 77, hatch: [56, 103, 20, 14] } },
  { k: 'lanterns', name: 'Lanterns', file: 'boardwalk-s11-3.png', g: { box: [20, 7, 91, 113], x0: 33, x1: 97, top: 39, rail: 41, floor: 77, hatch: [56, 102, 19, 12] } },
].map(l => ({ k: l.k, name: l.name, g: l.g, src: 'data:image/png;base64,' + fs.readFileSync(path.join(root, W, l.file)).toString('base64') }));
let s = fs.readFileSync(path.join(root, 'labs/archive/grown-pins/index.html'), 'utf8');
const n = s.split("advten-grown-").length - 1; s = s.split("advten-grown-").join("advten-pcm-");
s = s.replace(/<title>[^<]*<\/title>/, '<title>Prize counter mock · Temperance Lanes</title>');
const inj = `<script>window.PCM_LOOKS=${JSON.stringify(LOOKS)};</script>\n<script>\n${fs.readFileSync(path.join(__dirname, 'counter-mock.js'), 'utf8')}</script>\n`;
const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + inj + s.slice(i);
const out = path.join(root, 'labs/archive/prize-counter-mock/index.html'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s);
console.log('wrote', path.relative(root, out), Math.round(s.length / 1024), 'KB;', n, 'save keys moved to advten-pcm-');
