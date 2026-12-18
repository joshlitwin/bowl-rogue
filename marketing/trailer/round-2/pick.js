// Trailer round 2: copy the picked steps from the raw captures (/tmp/trailer-r2, made by capture.js) into stills/.
// usage: node marketing/trailer/round-2/pick.js
// Lane stills: <name>.png is the 180x300 canvas as drawn, <name>-goal.png the game's score readout at that step (1080x84).
// Screen stills (counter, claw, crest cards, end card) are saved at 540x960 (half the 1080x1920 frame).
// Steps are found from each throw's .json where a rule does it (the impact, the advance, the crossing, the win); the rest are step numbers
// from the capture of 18 December, picked by eye from the contact sheets. A new capture moves them: check the sheets before re-picking.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const RAW=process.env.RAW||'/tmp/trailer-r2',OUT=path.join(__dirname,'stills');fs.mkdirSync(OUT,{recursive:true});
const J=t=>JSON.parse(fs.readFileSync(path.join(RAW,t+'.json'),'utf8'));
const imp=d=>d.find(x=>x.tot!==d[0].tot).i;                       // the first pin down
const lastAim=d=>d.filter(x=>x.m==='aim').pop().i;                  // the board back at aim, after the advance
const stepAt=d=>d.find(x=>x.m==='step').i;                          // the advance starts
const lane=(src,name)=>{fs.copyFileSync(src+'.png',path.join(OUT,name+'.png'));if(fs.existsSync(src+'-goal.png'))fs.copyFileSync(src+'-goal.png',path.join(OUT,name+'-goal.png'));console.log(name,'<-',path.relative(RAW,src));};
const screen=(src,name)=>{execFileSync('convert',[src,'-filter','box','-resize','540x960!',path.join(OUT,name+'.png')]);console.log(name,'<-',path.relative(RAW,src),'(540x960)');};
const s=(t,i)=>path.join(RAW,t.split('-')[0],t+'-'+String(i).padStart(3,'0'));

// the climb (Queen Street Alley, game 4): every board here came from the throws before it
const f=[null,1,2,3,4,5,6].map(n=>n&&J('climb/climb-f'+n));
{const d=f[1],i=imp(d);lane(s('climb-f1',i-9),'open-1');lane(s('climb-f1',i+1),'open-2');lane(s('climb-f1',i+9),'open-3');lane(s('climb-f1',lastAim(d)),'climb-2s');}
for(const [n,name] of [[2,'climb-4s'],[3,'climb-8s'],[4,'climb-16s']]){const d=f[n];lane(s('climb-f'+n,imp(d)+4),'climb-hit'+n);lane(s('climb-f'+n,lastAim(d)),name);}
{const d=f[5];lane(s('climb-f5',imp(d)+4),'climb-hit5');
  const drop=d.find(q=>q.m==='step'&&q.tot!==d[stepAt(d)].tot);lane(s('climb-f5',(drop?drop.i:stepAt(d)+1)+8),'red-cross');lane(s('climb-f5',(drop?drop.i:stepAt(d)+1)+15),'red-after');}
{const d=f[6],i=imp(d);lane(s('climb-f6',d.find(q=>+q.tot>=48).i+3),'cash-hit');const w=d.find(q=>q.m==='over'&&q.tot!==d.find(z=>z.m==='over').tot)||d.find(q=>q.m==='over');lane(s('climb-f6',w.i+2),'cash-won');}

// special pins: the counter triplets, then each pin at work
screen(path.join(RAW,'shop/shop-runaway.png'),'shop-runaway');screen(path.join(RAW,'shop/shop-fuse.png'),'shop-fuse');
{const d=J('runaway/runaway-x'),st=stepAt(d),gain=d.find(q=>q.m==='step'&&q.tot!==d[st].tot);lane(s('runaway-x',(gain?gain.i:st)+7),'runaway-fires');}
{const d=J('fuse/fuse-x'),st=stepAt(d);lane(s('fuse-x',st+7),'fuse-spark');lane(s('fuse-x',lastAim(d)),'fuse-doubled');}

// four alleys, the score higher each time (picked by eye: the most pops on screen)
lane(s('alley-beacon-x',24),'alley-beacon');lane(s('alley-computer-x',26),'alley-computer');lane(s('alley-lake-x',27),'alley-lake');lane(s('alley-sinkhole-x',23),'alley-sinkhole');

// bosses: The Gators (Short line), The Grizzlies (Bolted rack), The Rams (Sweep bar)
for(const k of ['short','bolted','sweep'])screen(path.join(RAW,'cards/crest-'+k+'.png'),'crest-'+k),screen(path.join(RAW,'cards/crest-'+k+'-bare.png'),'crest-'+k+'-bare');
screen(path.join(RAW,'cards/crest-early.png'),'crest-early');screen(path.join(RAW,'cards/crest-early-bare.png'),'crest-early-bare');
{const d=J('boss/boss-short-x'),drop=d.find(q=>q.m==='step'&&q.tot!==d[stepAt(d)].tot);lane(s('boss-short-x',(drop?drop.i:stepAt(d))+4),'boss-short');}
lane(s('boss-bolted-x',22),'boss-bolted');
{const d=J('boss/boss-sweep-x'),st=stepAt(d);lane(s('boss-sweep-x',st+3),'boss-sweep-1');lane(s('boss-sweep-x',st+9),'boss-sweep-2');}

// the claw (picked by eye: the claw down on the prize, the prize lifted, the pull-back with the prize in the hatch)
screen(path.join(RAW,'claw/claw-012.png'),'claw-1');screen(path.join(RAW,'claw/claw-024.png'),'claw-2');screen(path.join(RAW,'claw/claw-040.png'),'claw-3');

// the climax (Tower Lanes, game 18, The Roosters, last frame): the board and the game's own Last frame card, the ball through it, the readout at its peak
lane(path.join(RAW,'climax/climax-aim'),'climax-aim');fs.copyFileSync(path.join(RAW,'climax/lastframe-toast.png'),path.join(OUT,'climax-lastframe-toast.png'));
{const d=J('climax/climax-x'),i=imp(d);lane(s('climax-x',i+4),'climax-1');lane(s('climax-x',i+10),'climax-2');lane(s('climax-x',i+16),'climax-3');
  const top=d.find(q=>q.tot===d[d.length-1].tot);lane(s('climax-x',top.i+2),'climax-4');}
execFileSync('convert',[path.join(RAW,'climax/peak-goal-x9.png'),path.join(OUT,'climax-peak.png')]);console.log('climax-peak <- climax/peak-goal-x9.png');

// end card
screen(path.join(RAW,'cards/endcard.png'),'endcard');

// the "This is bowling" opening (College Lanes, game 1): a strike, the rack back worth 2, then the pins left standing advance and double
{const d=J('bowling/bowling-x1'),i=imp(d);lane(s('bowling-x1',i-6),'bowl-1');lane(s('bowling-x1',i+8),'bowl-2');lane(s('bowling-x1',i+14),'bowl-3');lane(s('bowling-x1',lastAim(d)),'bowl-back');}
{const d=J('bowling/bowling-x2');lane(s('bowling-x2',imp(d)+4),'bowl-hit2');lane(s('bowling-x2',lastAim(d)),'bowl-4s');}
{const d=J('bowling/bowling-x3');lane(s('bowling-x3',lastAim(d)),'bowl-8s');}
