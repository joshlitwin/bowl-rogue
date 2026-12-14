// Builds labs/preview/index.html: the main game as it would be with both of 13 December's changes, to play before they go in (Josh, 22:34):
// the game today (labs/grown-pins/) + pins from their icons (tools/pin-from-icon/) + the lane zoom, round 3 camera (tools/lane-zoom/).
// Own keys (advten-preview-…), so it never touches the main game's run. Menu: All pins (Yes/No, log) and the Look closer log.
// usage: node tools/preview/build.js   (re-run after the game or either lab changes)
const {execFileSync}=require('child_process'),path=require('path'),root=path.join(__dirname,'..','..'),tmp=path.join(require('os').tmpdir(),'preview-step.html');
const env=o=>Object.assign({},process.env,o),run=(f,o)=>process.stdout.write(execFileSync('node',[path.join(root,f)],{env:env(o)}));
run('tools/pin-from-icon/build.js',{OUT:tmp,KEYS:'advten-preview-',TITLE:'Preview: Temperance Lanes'});
run('tools/lane-zoom/build.js',{SRC:tmp,OUT:path.join(root,'labs/preview/index.html'),KEYS:'advten-preview-',TITLE:'Preview: Temperance Lanes'});
