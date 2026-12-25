// every new run starts by getting there, once: after Start, and for a new player as the first run opens (Josh, 24 December, 23:57: "Is there no scene on the first alley?"). Not in the league or the Tutorial
const arrFirst=()=>{if(run&&run.game===0&&!run.arr0&&g.frame===0&&!g.frames[0].balls.length&&g.mode==='aim'&&!(typeof TUT!=='undefined'&&TUT)&&!PAGEQ&&arrOn()&&$('shop').hidden&&$('lenSheet').hidden&&$('styleSheet').hidden){run.arr0=1;saveRun('aim');arrive();}};
$('lenGo').addEventListener('click',arrFirst);addEventListener('load',()=>setTimeout(arrFirst,0));
