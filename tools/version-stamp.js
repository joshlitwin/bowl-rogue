// The game's own version, for the New version ready button (21 December). Hashes labs/first-run-guide/index.html (its stamp blanked) and writes the hash
// into the page (window.TL_BUILD) and into version.json beside it. Run it after any change to the game, before the commit; npm test fails when they differ.
// usage: node tools/version-stamp.js          write
//        node tools/version-stamp.js --check  exit 1 if the stamp is out of date
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=path.join(__dirname,'../labs/first-run-guide'),F=path.join(dir,'index.html'),J=path.join(dir,'version.json'),RE=/window\.TL_BUILD='([0-9a-f]{10})';/;
const s=fs.readFileSync(F,'utf8'),m=s.match(RE);if(!m){console.error('version stamp: no window.TL_BUILD in the game');process.exit(1);}
const h=crypto.createHash('sha1').update(s.replace(RE,"window.TL_BUILD='0000000000';")).digest('hex').slice(0,10);
if(process.argv.includes('--check')){let j='';try{j=JSON.parse(fs.readFileSync(J,'utf8')).build;}catch(e){}
  if(m[1]!==h||j!==h){console.error('version stamp: out of date. Run node tools/version-stamp.js');process.exit(1);}console.log('version stamp '+h+' in step');}
else{fs.writeFileSync(F,s.replace(RE,`window.TL_BUILD='${h}';`));fs.writeFileSync(J,JSON.stringify({build:h})+'\n');console.log('version stamp '+h);}
