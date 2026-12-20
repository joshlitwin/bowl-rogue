// The shop fixture for the Pro shop counter port (docs/design/shop-final/PORT.md, step 1): tools/shop-play.js's SETUP without its webdriver seed,
// with the lab's rack (labs/archive/shop-final/: Twin at level 2). A string of page code: evaluate it in labs/advancing-ten-pin/index.html once the page
// has loaded (jsdom: dom.window.eval(require('./counter-fixture')); Chrome: page.evaluate(require('./counter-fixture')); the feel harness:
// SETUP=tools/counter-fixture.js). It plays a 4-boss run to game 4 through the page's own functions (level 1's boss met and beaten), wins game 4
// with 4 balls to spare, presses the win card's Shop button and sets the stock:
//   $25; pins Runner (a copy of the Runner on the rack: levels it up), Huddle, Burner; powers Lantern, Bomb, Slow; balls Big and Small;
//   gear Catch net. Rack: headpin plain with Spark; 2 pin Twin L2; 5 pin Runner with Quick growth and Head start; 6 pin plain with Rent;
//   9 pin Target; the rest plain. No ball on the hook, no gear.
// ?look=rec|night|computer|arrival on the page's URL draws the shop in that level's look (the harness's ?look=night).
// Returns a short summary of what it set.
module.exports=`(()=>{const L=$('lenOpts').querySelector('button[data-n="4"]');if(!$('lenSheet').hidden&&L)L.click();
  const b1=run.bosses[0],b2=run.bosses[1];progMark('met',b1);progMark('beat',b1);progMark('lv',2);
  for(const k of ['boss:'+b1,'bossgo:'+b1,'boss:'+b2])TIPS.seen[k]=1;tipsSave();
  const P=(t,pw,lv)=>Object.assign(newItem(t),{pw:pw||[]},lv>1?{lv}:{});
  run.rack=[P('plain',['spark']),P('twin',[],2),P('plain'),P('plain'),P('runner',['quick','head']),P('plain',['rent']),P('plain'),P('plain'),P('target'),P('plain')];
  run.hook=null;run.ball='house';run.gear={};run.cash=16;run.tot={pts:310,pins:96,strikes:2,cash:21,best:41,balls:24};
  run.game=3;stage=stageOf(run.game);fx=null;setChrome(stage);startGame();swapBtn();
  g.frames.forEach(f=>{f.balls=[];f.marks=[];});[14,9,22,31,18,26].forEach((v,i)=>g.frames[i].balls=[v]);g.frame=5;g.left=4;g.mode='over';g.endWait=0;
  endGame();$('winNext').click();
  const pin=t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}),pow=t=>({kind:'pow',t,name:POWERS[t].name,text:POWERS[t].text(1),cost:POWERS[t].cost,bought:false});
  run.pinOffers=['runner','huddle','burner'].map(pin);run.powOffers=['lantern','bomb','slow'].map(pow);
  run.ballStock=['big','small'];run.ballOffers=run.ballStock.map(k=>({kind:'ball',t:k,name:BALLOFFERS[k].name,text:BALLOFFERS[k].text,cost:BALLOFFERS[k].cost,bought:false}));
  run.gearOffer={kind:'gear',t:'net',name:GEAR.net.name,text:GEAR.net.text,cost:GEAR.net.cost,bought:false};
  run.cash=25;run.rerolls=0;run.moves=0;run.bought=false;
  const LK=new URLSearchParams(location.search).get('look');if(STAGES.includes(LK)){stage=LK;setChrome(LK);}
  composeOffers();topBar();showShop();
  return {game:run.game,cash:run.cash,stage,offers:run.offers.map(o=>o.kind+':'+o.t),reroll:!$('shopReroll').hidden,tipsOff:TIPS.off,progOff:PROGOFF,bot:BOTPAGE};})()`;
