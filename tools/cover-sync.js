// Puts the living cover's scene code (assets/cover/alive.js) with its sheet of pictures (alive.png, alive.json) into the two covers, between
// //ALIVE-START and //ALIVE-END: index.html and tools/release/cover.html. Both pages stay whole in one file.
//   node tools/cover-sync.js           writes both
//   node tools/cover-sync.js --check   changes nothing; says which cover is behind and exits 1 if either is
// play/ is not touched: tools/release/build.js reads tools/release/cover.html at the next friends release.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),A=path.join(root,'assets/cover');
const code=fs.readFileSync(path.join(A,'alive.js'),'utf8').split('__SHEET__').join('data:image/png;base64,'+fs.readFileSync(path.join(A,'alive.png')).toString('base64')).split('__AT__').join(fs.readFileSync(path.join(A,'alive.json'),'utf8').trim());
const START='//ALIVE-START',END='//ALIVE-END',check=process.argv.includes('--check');let bad=0;
for(const f of['index.html','tools/release/cover.html']){const p=path.join(root,f),s=fs.readFileSync(p,'utf8'),a=s.indexOf(START),b=s.indexOf(END);
  if(a<0||b<a||s.indexOf(START,a+1)>=0){console.error(f+': the ALIVE markers are missing or doubled');process.exit(1);}
  const from=s.indexOf('\n',a)+1,out=s.slice(0,from)+code.trimEnd()+'\n'+s.slice(b);
  if(out===s)console.log(f+': up to date');else if(check){bad=1;console.log(f+': behind assets/cover (run node tools/cover-sync.js)');}else{fs.writeFileSync(p,out);console.log(f+`: written (${Math.round(code.length/1024)} KB of scene)`);}}
process.exit(bad);
