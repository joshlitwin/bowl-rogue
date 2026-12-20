var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/preview/index.html: the main game as it would be with both of 13 December's changes, to play before they go in (Josh, 22:34):
// the game today (labs/archive/grown-pins/) + pins from their icons (tools/pin-from-icon/) + the lane zoom, round 3 camera (tools/lane-zoom/).
// Own keys (advten-preview-…), so it never touches the main game's run. Menu: All pins (Yes/No, log) and the Look closer log.
// + the PixelLab gear icons and boss mascots Josh picked (tools/preview/art.js, 14 December).
// usage: node tools/preview/build.js   (re-run after the game or either lab changes)
const {execFileSync}=require('child_process'),path=require('path'),root=path.join(__dirname,'..','..'),tmp=path.join(require('os').tmpdir(),'preview-step.html');
const env=o=>Object.assign({},process.env,o),run=(f,o)=>process.stdout.write(execFileSync('node',[path.join(root,f)],{env:env(o)}));
run('tools/pin-from-icon/build.js',{OUT:tmp,KEYS:'advten-preview-',TITLE:'Preview: Temperance Lanes'});
run('tools/lane-zoom/build.js',{SRC:tmp,OUT:path.join(root,'labs/archive/preview/index.html'),KEYS:'advten-preview-',TITLE:'Preview: Temperance Lanes'});
// and the PixelLab gear icons and boss mascots Josh picked (14 December): tools/preview/art.js with art.json (python3 tools/preview/art-export.py)
const fs=require('fs'),out=path.join(root,'labs/archive/preview/index.html');let h=fs.readFileSync(out,'utf8');
const art=fs.readFileSync(path.join(__dirname,'art.js'),'utf8').replace('/*ART*/',fs.readFileSync(path.join(__dirname,'art.json'),'utf8'));
const i=h.lastIndexOf('</body>');h=h.slice(0,i)+'<script>\n'+art+'\n</script>\n'+h.slice(i);fs.writeFileSync(out,h);console.log('added the PixelLab gear and boss art');
// and reading the pins while aiming (14 December, 14:15): the pin card in a fixed place on tap, pictures in the worth tags while Next is held or zoomed
{let h=fs.readFileSync(out,'utf8');const rd=fs.readFileSync(path.join(__dirname,'read.js'),'utf8');const i=h.lastIndexOf('</body>');h=h.slice(0,i)+'<script>\n'+rd+'\n</script>\n'+h.slice(i);fs.writeFileSync(out,h);console.log('added the pin card and the picture tags');}
