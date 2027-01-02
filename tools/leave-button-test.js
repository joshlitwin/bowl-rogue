// The shop's "Leave with nothing?" (1 January 2027, Josh: "when it encourages you to pair, the button still says leave with nothing"). It is asked once, a second tap leaves, and touching anything else or
// buying takes the question back. Mouse, not real touch.   usage: node tools/leave-button-test.js
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),path=require('path');let bad=0;const ok=(t,c)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);},w=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--disable-blink-features=AutomationControlled']});
for(const [W,H] of [[390,700],[360,600]])for(const how of ['a shop pin on yours','two of yours']){const p=await b.newPage();p.on('pageerror',e=>ok('page error '+e.message,false));await p.setViewport({width:W,height:H});await p.goto('file://'+path.join(__dirname,'../labs/first-run-guide/index.html')+'?mute=1');await w(1800);
 const e=(f,...a)=>p.evaluate(f,...a),asks=()=>e(()=>/Leave with nothing/.test($('shopNext').textContent));
 await e(()=>{for(const s of document.querySelectorAll('.sheet'))s.hidden=true;newRun(6);run.game=2;run.cash=30;run.rack[0]=newItem('slow');run.rack[1]=newItem('quick');run.opening=0;rollOffers();run.pinOffers[0]={t:'tall',cost:3};run.bought=false;GD.done=GS.map(s=>s.id).filter(i=>i!=='pair');GD.cur=null;showShop();});await w(1000);
 const n=`${W}, ${how}: `;ok(n+'not asked on opening',!await asks());await e(()=>$('shopNext').click());ok(n+'asked on the first tap',await asks());
 const P=await e(h=>{const c=q=>[q.l+q.w/2,q.t+q.h/2];return h==='two of yours'?[c(COUNTER.at('spot',0)),c(COUNTER.at('spot',1))]:[c(COUNTER.at('piece','pin',0)),c(COUNTER.at('spot',0))];},how);
 await p.mouse.move(...P[0]);await p.mouse.down();for(let i=1;i<=12;i++){await p.mouse.move(P[0][0]+(P[1][0]-P[0][0])*i/12,P[0][1]+(P[1][1]-P[0][1])*i/12);await w(25);}await w(250);await p.mouse.up();await w(700);ok(n+'taken back while Pair is offered',!await asks());
 await e(()=>{const q=[...document.querySelectorAll('button')].find(q=>/^Pair/.test(q.textContent.trim())&&q.offsetWidth);if(q)q.click();});await w(800);ok(n+'paired, and still not asked',!await asks()&&await e(()=>run.bought&&run.rack.some(i=>i.t2)));
 if(how[0]==='a'){await e(()=>{run.bought=false;showShop();$('shopNext').click();});const a=await asks();await e(()=>$('shopNext').click());await w(300);ok(n+'a second tap leaves',a&&await e(()=>$('shop').hidden&&run.game===3));}
 await p.close();}
await b.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})();
