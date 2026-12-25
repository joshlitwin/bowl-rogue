// a new run starts by getting there, once Start is tapped; a player's very first run (the guide's) and the league go straight to the lane
const arrFirst=()=>{if(run&&run.game===0&&g.frame===0&&!g.frames[0].balls.length&&!(typeof FR!=='undefined'&&FR.on)&&!(typeof TUT!=='undefined'&&TUT)&&arrOn()&&$('shop').hidden&&$('lenSheet').hidden)arrive();};
$('lenGo').addEventListener('click',arrFirst);
