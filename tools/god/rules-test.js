// The three gods' rules, against the page's own scoring, advance, end of ball and save (jsdom). usage: node tools/god/rules-test.js
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path');let bad=0;const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));vc.on('error',(...a)=>errs.push(a.map(String).join(' ').slice(0,500)));
const dom=new JSDOM(fs.readFileSync(path.join(__dirname,'../../labs/last-game/index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/last-game/?mute=1'});
setTimeout(()=>{const ev=s=>dom.window.eval(s);ev(`
var R=[],ok=(c,t)=>R.push([!!c,t]);
function game(boss,items,rs){LABPICK={boss,rack:'growers'};newRun(6);$('intro').hidden=true;run.rack=run.rack.map((x,i)=>items&&items[i]||newItem('plain'));run.gear={};if(rs!=null){run.rs=rs;delete run.gf;}run.conds={};startGame();run.target=1e7;g.toastT=0;}
const at=i=>g.pins.find(q=>q.item===run.rack[i]);
// one ball by hand: these pins fall, then the game's own resolve and advance animation
function ball(downs,gut){g.pins.forEach(p=>{p.down=false;});downs.forEach(p=>{p.down=true;p.by='ball';});g.sim={ball:{gutter:!!gut,out:true},pins:g.pins};g.mode='settle';resolve();let n=0;while(g.mode==='step'&&n++<200)stepAnim(.05);}
const card=()=>$('toast').textContent,black=()=>g.pins.filter(p=>p.item&&p.item.rot);
game('godline');ok(run.game===17&&BOSS.god==='line'&&tgtOf(17)===990,'game 18, reach '+tgtOf(17));ok(LK()===4,'the line starts where it always is');
const L=[];for(let i=1;i<=9;i++){const l=LK();preview();if(LK()!==l)ok(false,'the look ahead leaves the line alone');ball([g.pins.filter(p=>!p.item.rot).sort((a,b)=>a.k-b.k)[0]].filter(Boolean));L.push(LK());ok(g.pins.every(p=>p.k<=LK()),'  after frame '+i+' nothing stands past the line, '+black().length+' black');if(i===4||i===7)ok(/line moved up/.test(card()),'  the card says so after frame '+i);}
ok(L.join()==='4,4,4,3,3,3,2,2,2','the line by frame: '+L.join());ok(black().length>0&&g.pins.length===10,'crossed pins came back black, still ten on the lane');
{const c=g.frames.slice(0,9).every(f=>!f.cs);ok(c,'crossing cost nothing');}
{const b=black().sort((a,q)=>q.v-a.v)[0],t=total(),v=b.v;const r=scoreAdv([Object.assign(b,{down:true,by:'ball'})],g.pins.filter(p=>p!==b),{},{ball:10,max:10});ok(r.score===-v,'a black pin worth '+v+' costs '+v+', got '+r.score);b.down=false;}
{const n=black().length,k=LK();saveRun('aim');loadRun();ok(black().length===n&&LK()===k&&g.frame===9,'a reload keeps '+n+' black pins and the line');}
game('godline');ball([]);ball([]);ball([],true);ok(g.frame===4&&LK()===3,'a gutter ball in frame 3 takes frames 3 and 4, and the line still moves');
{let lost=0,over=0,n=0;for(let t=0;t<60;t++){game('godline',t%2?[newItem('tall'),newItem('anchor'),newItem('quick'),newItem('runaway')]:null);for(let i=1;i<=9;i++){const P=g.pins.filter(()=>rng()<.35);ball(P);n++;if(g.pins.length!==10)lost++;for(const a of g.pins)for(const b of g.pins)if(a!==b&&RD(a.x-b.x,a.y-b.y)<29)over++;}}ok(!lost,'60 games, '+n+' balls, no pin ever goes missing ('+lost+')');ok(!over,'  and none stand inside each other ('+over+')');}
// faces
for(const rs of [0,12345,99999]){game('godfaces',null,rs);const F=godFaces(),seen=[];for(let i=1;i<=9;i++){seen.push(godPart(g.frame+1));const f=BOSSES[F[godPart(g.frame+1)]];ok(GFLAGS.every(k=>f[k]===BOSS[k]),'  frame '+i+' plays '+f.name+' only');ball([g.pins[0]]);}ok(seen.join()==='0,0,0,1,1,1,2,2,2','faces '+F.join(', '));}
game('godfaces',null,0);for(let i=0;i<4;i++)ball([g.pins[0]]);{const s=JSON.stringify(BOSS);saveRun('aim');loadRun();ok(JSON.stringify(BOSS)===s,'a reload keeps the face');}ok(/^It brings back/.test(bossText('godfaces')),bossText('godfaces'));
ok(!['shuffle','pick','steep','quota'].some(k=>BOSSES[k].god),'the bosses themselves are untouched');
// tribute
game('godtake');const it0=[];for(let i=1;i<=9;i++){const U=g.pins.filter(p=>!p.down),fall=U.sort((a,b)=>a.v-b.v)[0];if([3,6,9].includes(i)){const n=g.pins.length;preview();ok((run.god||0)===i/3-1,'  the look ahead takes nothing');ball([fall]);ok(g.pins.length===n-1&&run.god===i/3,'after frame '+i+' it has '+run.god+', '+g.pins.length+' pins left');ok(/It took your/.test(card()),'  '+(card().match(/It took.*/)||[''])[0]);}else ball([fall]);}
game('godtake');run.god=2;{const p=g.pins[0];p.v=2;p.k=0;const q=grow(p,1,{},0,{});ok(q===8,'after two, a plain pin worth 2 grows to 8, got '+q);}
game('godtake');ball([g.pins[0]]);ball([g.pins[0]]);ball(g.pins.slice());ok(!(run.god)&&g.pins.length===10,'a strike in frame 3 leaves it nothing');
game('godtake');for(let i=0;i<4;i++)ball([g.pins[0]]);{const n=g.pins.length;saveRun('aim');loadRun();ok(run.god===1&&g.pins.length===n,'a reload keeps what it took');}
// another boss afterwards is itself again
game('godline');run.bosses[5]='pick';startGame();ok(LK()===4&&BOSS.pick,'the next boss starts clean');
`);for(const [c,t] of JSON.parse(ev('JSON.stringify(R)'))){if(!c)bad++;if(!c||!t.startsWith('  ')||/inside/.test(t))console.log((c?'PASS ':'FAIL ')+t);}
if(errs.length){bad++;console.log('page error',errs[0]);}console.log(bad?bad+' failed':'gods passed');process.exit(bad?1:0);},700);
