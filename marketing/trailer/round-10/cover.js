// films the main menu as a new visitor sees it (the friends build), moving on its own. usage: SNAP=dir OUT=dir node cover.js
const fs=require('fs'),L=require('../v1/lib.js'),O=(process.env.OUT||'/tmp/r8/film')+'/cover';
(async()=>{fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O,{recursive:true});const b=await L.browser(),p=await L.openPage(b,'play/index.html','',{width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true});await L.steps(p,60);
  for(let i=0;i<125;i++){await L.steps(p,2);await p.screenshot({path:`${O}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});}await b.close();})();
