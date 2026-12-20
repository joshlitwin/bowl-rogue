var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Puts the pins made of their thing into the game (15 December, Josh: "Yes go now"): writes assets/pixellab/pin-facelift/ship.json and
// tools/pin-facelift/pinart.js into labs/archive/grown-pins/index.html between the PINART markers (replacing what is there, so it can run again).
// usage: python3 tools/pin-facelift/round2.py && python3 tools/pin-facelift/ship-data.py && node tools/pin-facelift/ship.js
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const page = path.join(root, process.env.PAGE || 'labs/archive/grown-pins/index.html');
const data = fs.readFileSync(path.join(root, 'assets/pixellab/pin-facelift/ship.json'), 'utf8'), code = fs.readFileSync(path.join(__dirname, 'pinart.js'), 'utf8');
const A = '<!--PINART-START-->', B = '<!--PINART-END-->', block = `${A}\n<script>window.PINART=${data};</script>\n<script>\n${code}</script>\n${B}\n`;
let s = fs.readFileSync(page, 'utf8');
if (s.includes(A)) s = s.slice(0, s.indexOf(A)) + block + s.slice(s.indexOf(B) + B.length + 1);
else { const i = s.lastIndexOf('</body>'); s = s.slice(0, i) + block + s.slice(i); }
fs.writeFileSync(page, s);
console.log('wrote', path.relative(root, page), Math.round(s.length / 1024), 'KB');
