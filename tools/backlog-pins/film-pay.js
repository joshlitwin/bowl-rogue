// Overkill's clip: the lab's own pay card after a win 34 past the target, filmed frame by frame with the trailer's stopped clock. usage: OUT=dir node tools/backlog-pins/film-pay.js
process.env.SNAP=process.env.SNAP||require('path').join(__dirname,'../..');
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),L=require('../../marketing/trailer/v1/lib.js'),OUT=process.env.OUT||'/tmp/clips',D=(process.env.KEEP||'/tmp/kf')+'/overkill';
(async()=>{fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});fs.mkdirSync(OUT,{recursive:true});const b=await L.browser(),p=await L.openPage(b,'labs/backlog-pins/index.html','mute=1&new=1',{width:390,height:700,deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await L.steps(p,60);await p.evaluate(()=>{for(const id of ['labSheet','over','win'])$(id).hidden=true;LABPICK={pins:['overkill'],from:'game1'};labRun();});await L.steps(p,30);
 await p.evaluate(()=>{for(const [i,v] of [40,52,46].entries())g.frames[i].balls.push(v);g.frames[3].balls.push(run.target+34-138);g.frame=4;g.left=4;g.mode='over';g.endWait=0;endGame();});
 const clip=await p.evaluate(()=>{const r=$('winCard').getBoundingClientRect(),q=$('winPay').getBoundingClientRect(),w=Math.min(innerWidth,r.width),h=Math.round(w*.9),x=Math.max(0,r.left);return{x,y:Math.max(0,Math.min(innerHeight-h,q.top+q.height/2-h/2)),width:w,height:h};});
 let n=0;for(let i=0;i<126;i++){await L.steps(p,2);await p.screenshot({path:D+'/f'+String(n++).padStart(4,'0')+'.png',clip});}
 execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','30','-i',D+'/f%04d.png','-vf','scale=640:576:flags=lanczos','-c:v','libx264','-profile:v','main','-pix_fmt','yuv420p','-crf','24','-preset','slow','-movflags','+faststart',OUT+'/overkill.mp4']);
 console.log('overkill',(n/30).toFixed(1)+' s',Math.round(fs.statSync(OUT+'/overkill.mp4').size/1024)+' KB',clip,p.errors.slice(0,3));await b.close();})();
