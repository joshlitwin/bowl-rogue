// Trailer round 2: a few storyboard stills built at the video's real size (1080x1920), to check the frame before any capture or encode.
// usage: node marketing/trailer/round-2/frames.js [still ...]   -> frames/<still>.png
// wide: the game's readout (1080x84) in the 120 px band, on its own background colour, and the lane 180x300 x6 nearest-neighbour below;
// punch: a crop of the lane at a whole-number scale (90 px wide x12, 120 wide x9); no cards (the page lays those over).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const ST=path.join(__dirname,'stills'),OUT=path.join(__dirname,'frames');fs.mkdirSync(OUT,{recursive:true});
const CROP={'open-3':[55,20,90],'climb-hit3':[60,20,90],'climb-hit5':[60,20,90],'runaway-fires':[10,20,90],'fuse-spark':[10,20,90],'climax-1':[45,10,90],'climax-2':[45,10,90],'climax-3':[45,10,90]};
const PUNCH=['open-1','open-2','open-3','climb-hit2','climb-hit3','climb-hit4','climb-hit5','cash-hit','runaway-fires','fuse-spark','climax-1','climax-2','climax-3','bowl-1','bowl-2','bowl-3'];
const want=process.argv.slice(2).length?process.argv.slice(2):['open-2','climb-16s','red-cross','climax-2'];
for(const n of want){const src=path.join(ST,n+'.png'),out=path.join(OUT,n+'.png');
  if(PUNCH.includes(n)){const [x,y,w]=CROP[n]||[45,20,90],h=Math.round(w*16/9),k=1080/w;
    execFileSync('convert',[src,'-crop',`${w}x${h}+${x}+${y}`,'+repage','-filter','point','-scale',`${k*100}%`,'-background','#000','-gravity','north','-extent','1080x1920',out]);}
  else{const goal=path.join(ST,n+'-goal.png'),bg=execFileSync('convert',[goal,'-crop','1x1+1+1','-format','#%[hex:p{0,0}]','info:']).toString().trim().slice(0,7);
    execFileSync('convert',['-size','1080x1920','xc:'+bg,goal,'-geometry','+0+18','-composite','(',src,'-filter','point','-scale','600%',')','-geometry','+0+120','-composite',out]);}
  console.log(n,'->',path.relative(process.cwd(),out),execFileSync('identify',['-format','%wx%h',out]).toString());}
