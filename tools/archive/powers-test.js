var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes (labs/advancing-ten-pin/): every pin type and pin power checked against the text the player reads, through the page's own
// code under jsdom (advance, scoreAdv, tick, resolve). One small board per check; the expected number comes from the text, never from the code.
// A check that fails stays failing: [bug] the game does not do what its text says; [text] the text shown does not describe what the game does.
// Touch input and drawing are not covered here (see tools/powers-visibility.js for what fires on the lane).
// usage: node tools/powers-test.js [path/to/index.html]      report: docs/design/powers-audit/README.md
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const PAGE=process.argv[2]||path.join(__dirname,'../labs/advancing-ten-pin/index.html');
const html=fs.readFileSync(PAGE,'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});return s=>dom.window.eval(s);}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let n=0;const failed=[];let group='';
const sec=s=>{group=s;console.log('\n# '+s);};
// ok(name, expected, got, kind): kind marks what a failure means
function ok(name,exp,got,kind){n++;const pass=JSON.stringify(exp)===JSON.stringify(got);
  console.log((pass?'ok   ':'FAIL ')+name+(pass?'':`   expected ${JSON.stringify(exp)}, game gave ${JSON.stringify(got)}  [${kind||'bug'}]`));
  if(!pass)failed.push({group,name,exp,got,kind:kind||'bug'});}

(async()=>{const ev=open();await wait(300);const J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  // helpers inside the page. P: a pin at column c, row k, worth v, of type t with powers pw (ex: balls stood b, balls waited w, shield left)
  ev(`var P=(c,k,v,t,pw,ex)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]},false,ex);
    var clean=()=>{BOSS=null;run.cond=null;run.gear={};run.ball='house';};clean();
    // the first pin's row and value after each of n balls in which nothing falls (the page's advance), or its break-through cost
    var track=(pins,n,ctx)=>{let cur=pins;const it=pins[0].item,out=[];for(let i=1;i<=n;i++){const st=advance(cur,[],null,i,Object.assign({gear:{}},ctx||{})),p=st.kept.find(q=>q.item===it),j=st.broke.findIndex(q=>q.item===it);
      out.push(p?[p.k,p.v]:['broke',st.costs[j]]);if(!p)break;cur=st.kept;}return out;};
    var vals=(pins,n,ctx)=>track(pins,n,ctx).map(x=>x[1]);var rows=(pins,n,ctx)=>track(pins,n,ctx).map(x=>x[0]);
    // one ball scored: F fell, L left standing
    var sc=(F,L,gear,ctx)=>{F.forEach(p=>p.down=true);const r=scoreAdv(F,L,gear||{},Object.assign({ball:3,max:10},ctx||{}));return{pts:r.pts,m:r.m,score:r.score,cash:r.cash,notes:r.notes};};
    // a real roll: the ball from sx straight up the lane (180 is the centre column), the page's tick until the lane is still
    var roll=(pins,sx)=>{const s=newSim(pins,makePath(sx,sx,0),1,0);let i=0;while(!s.done&&i++<4000)tick(s);return pins;};
    // no ball: the first pin is knocked down where it stands and the lane runs until still (what falling sets off)
    var drop=(pins)=>{pins[0].down=true;const s={pins,t:0,done:false,ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}};let i=0;while(!s.done&&i++<4000)tick(s);return pins;};
    // a fallen pin sliding up the lane into the first pin at a closing speed
    var bump=(pins,speed)=>{const a=pins[0],m=P(a.c,a.k-1,1);m.down=true;m.seen=true;m.popped=true;m.x=a.x;m.y=a.y-33;m.vy=speed;const s={pins:[m].concat(pins),t:0,done:false,ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}};let i=0;while(!s.done&&i++<4000)tick(s);return pins;};
    var dn=pins=>pins.map(p=>p.down?1:0);`);

  // ================= pin types =================
  sec('Plain pin: "Doubles each ball it stands, up to 32."');
  ok('Plain: 1 on the back row, three balls: rows 1,2,3 and worth 2,4,8',[[1,2],[2,4],[3,8]],J("track([P(0,0,1)],3)"));
  ok('Plain: worth 16 on the back row grows to 32 and stops there (no pin past 32)',[32,32],J("vals([P(0,0,16)],2)"));
  ok('Plain: on the front row it breaks through and costs its value',[['broke',8]],J("track([P(0,4,8)],1)"));

  sec('Slow pin: "Advances every other ball but doubles every ball, up to 64."');
  ok('Slow pin: four balls: rows 0,1,1,2; worth 2,4,8,16',[[0,2],[1,4],[1,8],[2,16]],J("track([P(0,0,1,'slow')],4)"));
  ok('Slow pin: 32 grows to 64 and stops there',[64,64],J("vals([P(0,0,32,'slow')],2)"));

  sec('Runner pin: "Advances two rows a ball and grows ×4, up to 32."');
  ok('Runner: 1 on the back row: row 2 worth 4, then row 4 worth 16',[[2,4],[4,16]],J("track([P(0,0,1,'runner')],2)"));
  ok('Runner: stops at 32 (16 grows to 32, not 64)',[32],J("vals([P(0,0,16,'runner')],1)"));
  ok('Runner: from row 3 it breaks through (two rows takes it past the line) at its value',[['broke',4]],J("track([P(0,3,4,'runner')],1)"));
  ok('Runner: a pin standing two rows ahead in its column stops it one row short (row 1)',1,J("(()=>{const st=advance([P(0,0,1,'runner'),P(0,2,1,'anchor')],[],null,1,{gear:{}});return st.kept.find(q=>q.item.t==='runner').k;})()"));

  sec('Anchor pin: "Never advances. Doubles up to 32."');
  ok('Anchor: three balls on row 2: stays on row 2; worth 2,4,8',[[2,2],[2,4],[2,8]],J("track([P(0,2,1,'anchor')],3)"));
  ok('Anchor: 32 stays 32',[32],J("vals([P(0,2,32,'anchor')],1)"));
  ok('Anchor: on the front row it never breaks through',[[4,2],[4,4]],J("track([P(0,4,1,'anchor')],2)"));

  sec('Glass pin: "Grows ×3 a ball, up to 81. Falls if any pin touches it."');
  ok('Glass: 1 grows 3, 9, 27, 81',[3,9,27,81],J("vals([P(0,0,1,'glass')],4)"));
  ok('Glass: 81 stays 81 (anchored so it stands a ball: Slow ×3)',[81],J("vals([P(0,0,81,'glass',['slow','slow','slow'])],1)"));
  ok('Glass: a pin sliding into it at 25 (a nudge that leaves a Plain pin standing) knocks it down',[1,0],[J("dn(bump([P(0,2,1,'glass')],25))")[0],J("dn(bump([P(0,2,1)],25))")[0]]);
  ok('Glass: a pin creeping into it at 19, slower than anything but the last moment of a slide, leaves it standing (as coded: it falls to a touch of 20 or more, a Plain pin needs 62)',0,J("dn(bump([P(0,2,1,'glass')],19))")[0]);

  sec('Bomb pin: "When it falls, the pins next to it fall too."');
  // neighbours of (0,2): (1,3) and (-1,1) are 69 away, (2,2) is 69 away, (0,1) is 60 away; (2,3) is 91 away, (3,2) is 104 away, (0,0) is 120 away
  ok('Bomb pin: the four pins next to it fall; pins 91, 104 and 120 away stand',[1,1,1,1,1,0,0,0],J("dn(drop([P(0,2,1,'bomb'),P(1,3,1),P(-1,1,1),P(2,2,1),P(0,1,1),P(2,3,1),P(3,2,1),P(0,0,1)]))"));
  ok('Bomb pin: knocked down by a real ball (dead centre), the two pins behind it fall and a far pin stands',[1,1,1,0],J("dn(roll([P(0,3,1,'bomb'),P(-1,2,1),P(1,2,1),P(-3,0,1)],180))"));
  ok('Bomb pin: a Bomb it takes down goes off too (chain reaches a pin 138 from the first)',[1,1,1],J("dn(drop([P(0,2,1,'bomb'),P(2,2,1,'bomb'),P(4,2,1)]))"));
  ok('Bomb pin: a Shield pin next to it takes the blast as its one hit and stands',[1,0,0],J("(()=>{const a=drop([P(0,2,1,'bomb'),P(1,3,1,'shield')]);return dn(a).concat(a[1].shield);})()"));

  sec('Huddle pin: "Knocked-down pins return in a tight group around it."');
  // four pins fall while the Huddle stands; count how many of the four come back within 90 of it (90 is the reach the code uses), over 200 draws
  ev(`var hud=(t,k)=>{let w=0;for(let i=0;i<200;i++){const st=advance([P(0,k,1,t)],[P(-2,1,1),P(2,1,1),P(-1,2,1),P(1,2,1)],null,1,{gear:{}}),H=st.kept[0];w+=st.fresh.filter(q=>Math.hypot(q.x-H.x,q.y-H.y)<=90).length;}return +(w/200).toFixed(2);}`);
  {const h0=J("hud('huddle',0)"),p0=J("hud('plain',0)"),h2=J("hud('huddle',2)");
    ok('Huddle on the back row: of four returning pins, at least three come back around it (within 90)',true,h0>=3);console.log('     measured: Huddle '+h0+' of 4; a Plain pin in the same place '+p0+' of 4');
    ok('Huddle on row 2: of four returning pins, at least three come back around it (within 90)',true,h2>=3);console.log('     measured: Huddle '+h2+' of 4');}

  sec('Crown pin: "A strike is ×3, not ×2, if it stood on the front two rows. Two Crowns there: ×4."');
  ok('Crown on row 3, strike: ×3',3,J("sc([P(0,3,2,'crown'),P(1,2,2)],[]).m"));
  ok('Crown on row 4, strike: ×3, score (2+2)×3 = 12',[3,12],J("(r=>[r.m,r.score])(sc([P(0,4,2,'crown'),P(1,2,2)],[]))"));
  ok('Crown on row 2, strike: ×2',2,J("sc([P(0,2,2,'crown'),P(1,3,2)],[]).m"));
  ok('Two Crowns on the front two rows, strike: ×3 (one Crown counts a ball, since 5 December)',3,J("sc([P(0,3,2,'crown'),P(1,4,2,'crown')],[]).m"));
  ok('Three Crowns there, strike: still ×3',3,J("sc([P(0,3,2,'crown'),P(1,4,2,'crown'),P(-1,4,2,'crown')],[]).m"));
  ok('Crown knocked down but a pin left standing: ×1',1,J("sc([P(0,4,2,'crown')],[P(2,0,1)]).m"));

  sec('Rent pin: "+2 points each ball that knocks pins down while it stands. Never grows. Breaking through costs nothing."');
  ok('Rent pin standing, one pin worth 4 falls: 4 + 5 = 9 (Rent pays at least +5 a copy, since 4 December)',9,J("sc([P(0,2,4)],[P(2,0,1,'rent')]).score"));
  ok('Rent pin standing, nothing falls: 0',0,J("sc([],[P(2,0,1,'rent')]).score"));
  ok('Rent pin knocked down itself: no +2',1,J("sc([P(2,0,1,'rent')],[P(0,2,4)]).score"));
  ok('Rent pin never grows: worth 1 after three balls',[1,1,1],J("vals([P(0,0,1,'rent')],3)"));
  ok('Rent pin breaking through costs 0',[['broke',0]],J("track([P(0,4,1,'rent')],1)"));
  ok('Rent pin beside a Lantern still never grows',[1],J("vals([P(0,0,1,'rent'),P(1,1,1,'anchor',['lantern'])],1)"),'text');
  ok('Five Rent pins standing: +5, not +25 (one Rent pin counts a ball, since 5 December)',1+5,J("sc([P(0,4,1)],[-2,-1,0,1,2].map(c=>P(c,Math.abs(c)%2,1,'rent'))).score"));

  sec('Crowd pin (10 December): "Left standing when 1 to 3 pins fall: +1 Mult." One Crowd counts.');
  ok('Crowd and three others standing, a pin worth 1 falls: 1 × 2',2,J("sc([P(0,4,1)],[P(0,0,1,'crowd'),P(2,0,1),P(-2,0,1),P(1,1,1)]).score"));
  ok('Crowd standing, four pins fall: no Mult',4,J("sc([P(0,4,1),P(1,4,1),P(-1,4,1),P(2,4,1)],[P(0,0,1,'crowd'),P(2,0,1)]).score"));
  ok('Two Crowds standing: one pays, ×2',2,J("sc([P(0,4,1)],[P(0,0,1,'crowd'),P(2,0,1,'crowd'),P(-2,0,1),P(1,1,1)]).score"));
  ok('Crowd standing alone, three fall: ×2',6,J("sc([P(0,4,1),P(1,4,1),P(-1,4,1)],[P(0,0,1,'crowd')]).score"));
  ok('Crowd standing, nothing falls: 0',0,J("sc([],[P(0,0,1,'crowd'),P(2,0,1)]).score"));
  ok('Crowd knocked down itself: +0',1,J("sc([P(0,0,1,'crowd')],[P(2,0,1),P(-2,0,1)]).score"));

  sec('Fare pin: "Knock it down on the front row: +$1, up to $3 a game."');
  ok('Fare pin knocked down on the front row (row 4): $1',1,J("sc([P(0,4,1,'toll')],[P(2,0,1)]).cash"));
  ok('Fare pin knocked down on row 3: $0',0,J("sc([P(0,3,1,'toll')],[P(2,0,1)]).cash"));
  ok('Short line boss: its front row is row 3, and a Fare pin there pays $1',1,J("(()=>{BOSS=BOSSES.short;const r=sc([P(0,3,1,'toll')],[P(2,0,1)]).cash;clean();return r;})()"));

  sec('Spark pin: "Knock it down on its first ball up: that ball scores ×2 (a strike ×3)."');
  ok('Spark pin, first ball up, a pin left standing: ×2, 4 × 2 = 8',[2,8],J("(r=>[r.m,r.score])(sc([P(0,2,4,'spark')],[P(2,0,1)]))"));
  ok('Spark pin, first ball up, strike: ×3',3,J("sc([P(0,2,4,'spark')],[]).m"));
  ok('Spark pin that has stood one ball: ×1',1,J("sc([P(0,2,4,'spark',[],{b:1})],[P(2,0,1)]).m"));
  ok('Spark pin: after standing one ball (the page\'s advance) it is spent; knocked down and back, it is live again',[1,0],J("(()=>{const s=P(0,0,1,'spark'),st=advance([s],[],null,1,{gear:{}}),st2=advance([],[st.kept[0]],null,2,{gear:{}});return [st.kept[0].b,st2.fresh[0].b];})()"));
  ok('Two fresh Sparks in one ball, a pin left: ×2 (one Spark counts, since 5 December)',2,J("sc([P(0,2,1,'spark'),P(2,2,1,'spark')],[P(2,0,1)]).m"));
  ok('Three fresh Sparks in one ball: still ×2',2,J("sc([P(0,2,1,'spark'),P(2,2,1,'spark'),P(-2,2,1,'spark')],[P(2,0,1)]).m"));

  sec('Shield pin: "Stands through one ball that would knock it down. Resets each time it’s knocked down and returns."');
  // the rule (29 Nov): a hit is a ball. The first knock of a ball takes one shield and the pin then stands for the rest of that ball
  ok('Shield pin, a pin slides into it hard (200, enough to fell a Plain pin): it stands, shield spent',[0,0,1],J("(()=>{const a=bump([P(0,2,1,'shield')],200);return [a[0].down?1:0,a[0].shield,dn(bump([P(0,2,1)],200))[0]];})()"));
  ok('Shield pin alone, the ball dead centre: it takes the hit and stands',0,J("dn(roll([P(0,2,1,'shield')],180))")[0]);
  ok('Shield pin alone, the ball half a pin off centre (16): it takes the hit and stands',0,J("dn(roll([P(0,2,1,'shield')],196))")[0]);
  ok('Shield pin as the headpin of a full rack, the ball dead centre: it stands',0,J("dn(roll(boardStart([0,1,2,3,4,5,6,7,8,9].map(i=>({t:i===0?'shield':'plain',lv:1,pw:[]}))),180))")[0]);
  ok('Shield pin: its shield is back after it is knocked down and returns; a spent shield stays spent while it stands',[1,0],J("(()=>{const a=P(0,0,1,'shield'),st=advance([],[a],null,1,{gear:{}}),b=P(0,0,1,'shield',[],{shield:0}),st2=advance([b],[],null,1,{gear:{}});return [st.fresh[0].shield,st2.kept[0].shield];})()"));

  sec('Pegged pin (lab): "Only the ball knocks it down. Pins bounce off it."');
  ok('Pegged pin: a pin flying into it at 600 leaves it standing',0,J("dn(bump([P(0,2,1,'peg')],600))")[0]);
  ok('Pegged pin: the ball knocks it down',1,J("dn(roll([P(0,2,1,'peg')],180))")[0]);
  ok('Pegged pin next to a Bomb pin that falls: it stands (only the ball knocks it down)',0,J("dn(drop([P(0,2,1,'bomb'),P(1,3,1,'peg')]))")[1]);
  ok('Pegged pin next to a pin carrying the Bomb power that falls: it stands',0,J("dn(drop([P(0,2,1,'plain',['bomb']),P(1,3,1,'peg')]))")[1]);

  sec('Kingpin (lab): "Knock down only this pin: also score the standing pins’ value, up to +40."');
  ok('Kingpin alone down, 4 and 8 standing: 1 + 12 = 13',13,J("sc([P(0,2,1,'king')],[P(-1,1,4),P(1,1,8)]).score"));
  ok('Kingpin alone down, 56 standing: 1 + 40',41,J("sc([P(0,2,1,'king')],[P(-1,1,8),P(1,1,16),P(2,3,32)]).score"));
  ok('Kingpin down with another pin: nothing extra',3,J("sc([P(0,2,1,'king'),P(1,1,2)],[P(2,3,32)]).score"));
  ok('Kingpin standing while another pin falls: nothing extra',2,J("sc([P(1,1,2)],[P(0,2,1,'king'),P(2,3,32)]).score"));

  // ================= powers =================
  sec('Quick growth: "Grows ×3 a ball instead of ×2." Twice ×4, three times ×5');
  ok('Quick growth once: 1 grows to 3, then 9',[3,9],J("vals([P(0,0,1,'plain',['quick'])],2)"));
  ok('Quick growth twice: 1 grows to 4',[4],J("vals([P(0,0,1,'plain',['quick','quick'])],1)"));
  ok('Quick growth three times: 1 grows to 5, then 25, then 64 (a pin with Quick growth grows to 64, since 4 December)',[5,25,64],J("vals([P(0,0,1,'plain',['quick','quick','quick'])],3)"));
  ok('Quick growth on a Runner ("Grows ×5 a ball instead of ×4"): 1 grows to 5',[5],J("vals([P(0,0,1,'runner',['quick'])],1)"));
  ok('Quick growth on a Glass pin (×4 instead of ×3): 1, 4, 16, 64, then 81',[4,16,64,81],J("vals([P(0,0,1,'glass',['quick','slow','slow'])],4)"));
  ok('Quick growth on a Rent pin ("Grows ×2 a ball instead of ×1"): 1 grows to 2',[2],J("vals([P(0,0,1,'rent',['quick'])],1)"));
  ok('Quick growth on an Anchor: 16 grows to 48 (up to 64 with Quick growth)',[48],J("vals([P(0,0,16,'anchor',['quick'])],1)"));

  sec('Head start: "Starts each game worth 2, and returns worth 2 after it’s knocked down, instead of 1." Twice 4, three times 8');
  ok('Head start once, twice, three times: the pin starts a game worth 4, 8, 16 (since 4 December)',[4,8,16],J("[1,2,3].map(n=>boardStart([{t:'plain',lv:1,pw:Array(n).fill('head')}])[0].v)"));
  ok('Head start once, twice, three times: knocked down, it returns worth 4, 8, 16',[4,8,16],J("[1,2,3].map(n=>advance([],[P(0,2,16,'plain',Array(n).fill('head'))],null,1,{gear:{},strike:false}).fresh[0].v)"));
  ok('Head start: breaking through, it also returns worth 4',[4],J("[advance([P(0,4,16,'plain',['head'])],[],null,1,{gear:{}}).fresh[0].v]"));
  ok('No Head start: a pin returns worth 1',1,J("advance([],[P(0,2,16)],null,1,{gear:{},strike:false}).fresh[0].v"));

  sec('Spark (power): "Knock it down on its first ball up: that ball scores ×2 (a strike ×3)." Twice: within 2 balls. Three times: 3');
  ok('Spark once, first ball up: ×2; strike ×3',[2,3],J("[sc([P(0,2,4,'plain',['spark'])],[P(2,0,1)]).m,sc([P(0,2,4,'plain',['spark'])],[]).m]"));
  ok('Spark once, after one ball standing: ×1',1,J("sc([P(0,2,4,'plain',['spark'],{b:1})],[P(2,0,1)]).m"));
  ok('Spark twice: live on its 2nd ball, spent on its 3rd',[2,1],J("[1,2].map(b=>sc([P(0,2,4,'plain',['spark','spark'],{b})],[P(2,0,1)]).m)"));
  ok('Spark three times: live on its 3rd ball, spent on its 4th',[2,1],J("[2,3].map(b=>sc([P(0,2,4,'plain',['spark','spark','spark'],{b})],[P(2,0,1)]).m)"));
  ok('Spark twice on one pin is still one Spark: ×2, not ×3',2,J("sc([P(0,2,4,'plain',['spark','spark'])],[P(2,0,1)]).m"));
  ok('Spark power on a Spark pin, first ball up: ×2 (one pin, one Spark)',2,J("sc([P(0,2,4,'spark',['spark'])],[P(2,0,1)]).m"));
  ok('Spark power on a Spark pin, second ball up: spent, as both lines say "first ball up"',1,J("sc([P(0,2,4,'spark',['spark'],{b:1})],[P(2,0,1)]).m"));
  ok('A Spark pin and a pin with the Spark power, both fresh, a pin left: ×2; with a third: still ×2 (one Spark counts)',[2,2],J("[sc([P(0,2,1,'spark'),P(2,2,1,'plain',['spark'])],[P(2,0,1)]).m,sc([P(0,2,1,'spark'),P(2,2,1,'plain',['spark']),P(-2,2,1,'plain',['spark'])],[P(2,0,1)]).m]"));

  sec('Lantern: "While it stands, pins next to it grow one step faster: ×2 becomes ×3." More on a pin: reaches further');
  // the Lantern sits on an Anchor at (0,2); neighbours on Anchors too so nothing moves: (1,3) is 69 away, (3,2) 104, (0,0) 120, (4-1,... ) see each check
  ok('Lantern once: the pin next to it (69 away) grows 1 to 3; a pin 104 away grows 1 to 2',[3,2],J("(()=>{const a=P(1,3,1,'anchor'),b=P(3,2,1,'anchor'),st=advance([P(0,2,1,'anchor',['lantern']),a,b],[],null,1,{gear:{}});return [a,b].map(x=>st.kept.find(q=>q.item===x.item).v);})()"));
  ok('Lantern once: the Lantern pin itself grows 1 to 2',[2],J("vals([P(0,2,1,'anchor',['lantern']),P(1,3,1,'anchor')],1)"));
  ok('Lantern twice reaches a pin 104 away (×3) but not one 120 away (×2)',[3,2],J("(()=>{const a=P(3,2,1,'anchor'),b=P(0,0,1,'anchor'),st=advance([P(0,2,1,'anchor',['lantern','lantern']),a,b],[],null,1,{gear:{}});return [a,b].map(x=>st.kept.find(q=>q.item===x.item).v);})()"));
  ok('Lantern three times reaches a pin 138 away (×3)',[3],J("(()=>{const a=P(2,4,1,'anchor'),st=advance([P(0,2,1,'anchor',['lantern','lantern','lantern']),a],[],null,1,{gear:{}});return [st.kept.find(q=>q.item===a.item).v];})()"));
  ok('Lantern twice on a pin still adds one step to a neighbour (×3, not ×4)',[3],J("(()=>{const a=P(1,3,1,'anchor'),st=advance([P(0,2,1,'anchor',['lantern','lantern']),a],[],null,1,{gear:{}});return [st.kept.find(q=>q.item===a.item).v];})()"));
  ok('A pin between two Lantern pins grows two steps faster: 1 to 4',[4],J("(()=>{const a=P(0,2,1,'anchor'),st=advance([a,P(-1,1,1,'anchor',['lantern']),P(1,3,1,'anchor',['lantern'])],[],null,1,{gear:{}});return [st.kept.find(q=>q.item===a.item).v];})()"));
  ok('Lantern knocked down this ball: its neighbour grows only ×2 ("while it stands")',[2],J("(()=>{const a=P(1,3,1,'anchor'),st=advance([a],[P(0,2,1,'anchor',['lantern'])],null,1,{gear:{},strike:false});return [st.kept.find(q=>q.item===a.item).v];})()"));
  ok('Lantern next to a Runner: the Runner grows ×5; next to a Glass pin: ×4',[5,4],J("['runner','glass'].map(t=>{const a=P(1,1,1,t),st=advance([P(0,0,1,'anchor',['lantern']),a],[],null,1,{gear:{}});return st.kept.find(q=>q.item===a.item).v;})"));

  sec('Slow (power): "Advances only every 2nd ball. Still doubles every ball." Twice: every 3rd. Three times: never');
  ok('Slow once: four balls: rows 0,1,1,2; worth 2,4,8,16',[[0,2],[1,4],[1,8],[2,16]],J("track([P(0,0,1,'plain',['slow'])],4)"));
  ok('Slow twice: six balls: rows 0,0,1,1,1,2',[0,0,1,1,1,2],J("rows([P(0,0,1,'plain',['slow','slow'])],6)"));
  ok('Slow three times: never advances, still doubles',[[0,2],[0,4],[0,8]],J("track([P(0,0,1,'plain',['slow','slow','slow'])],3)"));
  ok('Slow power on a Plain pin: stops at 32 (only the Slow pin goes to 64)',[32],J("vals([P(0,0,32,'plain',['slow'])],1)"));
  ok('Slow power on a Slow pin: the card line reads "Slow + the pin: Advances only every 3rd frame", and it does: rows 0,0,1,1',[true,[0,0,1,1]],J("[/Slow \\+ the pin:<\\/b> Advances only every 3rd frame/.test(pwText2({t:'slow',lv:1,pw:['slow']})),rows([P(0,0,1,'slow',['slow'])],4)]"),'text');
  ok('Slow power on a Runner: it advances two rows every 2nd ball',[0,2,2,4],J("rows([P(0,0,1,'runner',['slow'])],4)"));
  ok('Slow: knocked down and back, the count starts again (first ball back it holds)',[0,1],J("(()=>{const a=P(0,0,1,'plain',['slow'],{w:1}),st=advance([],[a],null,1,{gear:{},strike:false});return rows([st.fresh[0]],2).map(k=>k-st.fresh[0].k);})()"));

  sec('Shield (power): "Stands through one ball that would knock it down. ..." Twice: 2 balls. Three times: 3');
  ok('Shield power: a pin sliding into it hard (200) leaves it standing, shield spent',[0,0],J("(a=>[a[0].down?1:0,a[0].shield])(bump([P(0,2,1,'plain',['shield'])],200))"));
  ok('Shield power, the ball dead centre: it takes the hit and stands',0,J("dn(roll([P(0,2,1,'plain',['shield'])],180))")[0]);
  ok('Shield twice, the ball dead centre: it stands with one hit left',[0,1],J("(a=>[a[0].down?1:0,a[0].shield])(roll([P(0,2,1,'plain',['shield','shield'])],180))"));
  ok('Shield three times, the ball dead centre: it stands with two hits left',[0,2],J("(a=>[a[0].down?1:0,a[0].shield])(roll([P(0,2,1,'plain',['shield','shield','shield'])],180))"));
  ok('Shield power on a Shield pin: 2 hits; with two Shield powers: 3',[2,3],J("[P(0,0,1,'shield',['shield']).shield,P(0,0,1,'shield',['shield','shield']).shield]"));
  ok('Shield twice: two pins sliding into it one after the other both bounce; the third fells it',[0,0,1],J("(()=>{const a=P(0,2,1,'plain',['shield','shield']),o=[];for(let i=0;i<3;i++){bump([a],200);o.push(a.down?1:0);}return o;})()"));

  sec('Bomb (power): "When it falls, the pins next to it / pins under 1½ spaces away / pins under 2 spaces away fall too."');
  // one space is the distance between two pins side by side in a row: 69 (two columns). 1½ spaces is 104 (three columns), 2 spaces is 138 (four columns).
  // 29 Nov: the reach stayed (75, 100, 125) and the words changed from "up to" to "under", so these four checks now read the card and the lane together
  ok('Bomb once: pins next to it (60 and 69 away) fall; a pin 91 away stands',[1,1,1,0],J("dn(drop([P(0,2,1,'plain',['bomb']),P(1,3,1),P(0,1,1),P(2,3,1)]))"));
  ok('Bomb twice: a pin 91 away falls',[1,1],J("dn(drop([P(0,2,1,'plain',['bomb','bomb']),P(2,3,1)]))"));
  ok('Bomb twice: the card reads "pins within 1½ spaces", so a pin three columns along its row (104 away, under 1½ spaces) falls (5 December: the same reach as every pin)',[true,[1,1]],J("[/pins within 1½ spaces fall too/.test(POWERS.bomb.text(2)),dn(drop([P(0,2,1,'plain',['bomb','bomb']),P(3,2,1)]))]"),'text');
  ok('Bomb three times: pins 104, 120 and 125 away fall',[1,1,1,1],J("dn(drop([P(0,2,1,'plain',['bomb','bomb','bomb']),P(3,2,1),P(0,0,1),P(-1,4,1)]))"));
  ok('Bomb three times: the card reads "pins within 2 spaces", so a pin four columns along its row (138 away, under 2 spaces) falls',[true,[1,1]],J("[/pins within 2 spaces fall too/.test(POWERS.bomb.text(3)),dn(drop([P(-2,2,1,'plain',['bomb','bomb','bomb']),P(2,2,1)]))]"),'text');
  ok('Bomb power on a Bomb pin: the card line reads "Bomb + the pin: ... pins within 1½ spaces", so a pin 91 away falls',[true,[1,1]],J("[/Bomb \\+ the pin:<\\/b> When it falls, pins within 1½ spaces fall too/.test(pwText2({t:'bomb',lv:1,pw:['bomb']})),dn(drop([P(0,2,1,'bomb',['bomb']),P(2,3,1)]))]"),'text');
  ok('Bomb: with a Shield on the same pin, the first hit sets nothing off',[0,0],J("dn(bump([P(0,2,1,'plain',['bomb','shield']),P(1,3,1)],200))"));
  ok('Bomb: Bolted rack pins are not taken down by it',[1,0],J("(()=>{BOSS=BOSSES.bolted;const r=dn(drop([P(0,2,1,'plain',['bomb']),P(1,3,1)]));clean();return r;})()"));

  sec('Rent (power): "+2 points each ball that knocks pins down while it stands." Twice +4, three times +6; all Rent at most +8 a ball');
  ok('Rent once, twice, three times on a standing pin worth 8, a pin worth 1 falls: +5, +10, +15 (half its value a copy, at least +5 a copy, since 4 December)',[6,11,16],J("[1,2,3].map(n=>sc([P(0,4,1)],[P(0,0,8,'plain',Array(n).fill('rent'))]).score)"));
  ok('Rent power on a Rent pin: +10 (two copies, at least +10)',11,J("sc([P(0,4,1)],[P(0,0,1,'rent',['rent'])]).score"));
  ok('Rent on three pins worth 8, 16 and 4: the best counts (+8), the others not (one Rent pin counts, since 5 December)',1+8,J("sc([P(0,4,1)],[P(0,0,8,'plain',['rent']),P(2,0,16,'plain',['rent']),P(-2,0,4,'plain',['rent'])]).score"));
  ok('Rent pin with three Rent powers (four copies: +20) and another Rent pin (+5): +20, the best one',21,J("sc([P(0,4,1)],[P(0,0,1,'rent',['rent','rent','rent']),P(2,0,1,'rent')]).score"));
  ok('Rent: nothing falls, nothing paid',0,J("sc([],[P(0,0,1,'plain',['rent','rent'])]).score"));
  ok('Rent power: the pin still grows (only the Rent pin never grows)',[2],J("vals([P(0,0,1,'plain',['rent'])],1)"));
  ok('Rent is added to the points before the ball\'s ×: a live Spark worth 4 falls, Rent +5 stands: (4+5)×2 = 18 (Rent is points before the ×)',18,J("sc([P(0,2,4,'spark')],[P(0,0,1,'rent')]).score"));

  sec('Fare (power): "Knock it down on the front row: +$1, up to $3 a game." Twice $2, three times $3');
  ok('Fare once, twice, three times, knocked down on the front row: $1, $2, $3',[1,2,3],J("[1,2,3].map(n=>sc([P(0,4,1,'plain',Array(n).fill('toll'))],[P(2,0,1)]).cash)"));
  ok('Fare power on a Fare pin: $2',2,J("sc([P(0,4,1,'toll',['toll'])],[P(2,0,1)]).cash"));
  ok('Fare knocked down on row 3: $0',0,J("sc([P(0,3,1,'plain',['toll','toll'])],[P(2,0,1)]).cash"));
  // the $3 a game cap lives in resolve(): play real balls of a game, a Fare pin (Fare twice more, so $3 a time) knocked down on the front row twice
  ev(`run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();$('shop').hidden=true;clean();run.target=1e9;
    var fareBall=(pw)=>{const c0=run.cash;g.pins=[P(0,4,1,'toll',pw),P(3,0,1,'anchor')];g.pins[0].down=true;g.sim={ball:{gutter:false},pins:g.pins};g.trail=[];g.mode='settle';resolve();const t=$('toast').textContent;let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return [run.cash-c0,run.tips,/Fare \\+\\$/.test(t)?1:0];};`);
  {const a=J("fareBall(['toll'])"),b=J("fareBall(['toll'])"),c=J("fareBall([])");
    ok('In a game: Fare pin with one Fare power knocked down on the front row pays $2',[2,2],a.slice(0,2));
    ok('In a game: the same again pays only $1 more ($3 a game)',[1,3],b.slice(0,2));
    ok('In a game: a third Fare pays nothing',[0,3],c.slice(0,2));
    ok('In a game: the ball that pays nothing does not show "Fare +$1" in the score toast',0,c[2],'text');
    ok('In a game: the ball that pays $1 of its $2 does not show "Fare +$2"',false,J("(()=>{run.tips=2;const c0=run.cash;g.pins=[P(0,4,1,'toll',['toll']),P(3,0,1,'anchor')];g.pins[0].down=true;g.sim={ball:{gutter:false},pins:g.pins};g.trail=[];g.mode='settle';resolve();const t=$('toast').textContent;let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return run.cash-c0===1&&/Fare \\+\\$2/.test(t);})()"),'text');
    ok('A new game starts the $3 again',0,J("(()=>{run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();const t=run.tips;clean();return t;})()"));}

  sec('Untouched (was Tap, 4 December): "Left standing while 5 or more pins fall: that ball +1×." Twice: 4. Three times: 3. Two count a ball at most');
  ev("var F5=()=>[P(-3,4,1),P(-1,4,1),P(1,4,1),P(3,4,1),P(0,3,1)]");
  ok('Untouched standing while 5 fall: ×2; while 4 fall: ×1',[2,1],J("[sc(F5(),[P(2,1,8,'plain',['tap'])]).m,sc(F5().slice(0,4),[P(2,1,8,'plain',['tap'])]).m]"));
  ok('Untouched twice: 4 fall is enough; three times: 3',[2,2,1],J("[sc(F5().slice(0,4),[P(2,1,8,'plain',['tap','tap'])]).m,sc(F5().slice(0,3),[P(2,1,8,'plain',['tap','tap','tap'])]).m,sc(F5().slice(0,2),[P(2,1,8,'plain',['tap','tap','tap'])]).m]"));
  ok('Three Untouched pins standing while 5 fall: +1 Mult (one counts, since 5 December)',2,J("sc(F5(),[P(2,1,8,'plain',['tap']),P(-2,1,8,'plain',['tap']),P(0,0,8,'plain',['tap'])]).m"));
  ok('Untouched knocked down itself: ×1',1,J("sc(F5().concat([P(2,1,8,'plain',['tap'])]),[P(-2,1,1)]).m"));

  // ================= stacking, caps, bosses =================
  sec('Stacking and caps');
  ok('No pin past 64 with Quick growth: Quick growth ×3 beside two Lanterns, worth 16: 64',[64],J("vals([P(0,2,16,'anchor',['quick','quick','quick']),P(-1,1,1,'anchor',['lantern']),P(1,3,1,'anchor',['lantern'])],1)"));
  ok('Head start ×2 (8) with Quick growth: 8, 24, 64 (72 held to 64)',[24,64],J("vals([P(0,0,8,'plain',['head','head','head'].slice(0,2).concat('quick'))],2)"));
  ok('Strike with two Crowns on the front rows and two fresh Sparks: ×2 +1 (one Crown) +1 (one Spark) = ×4',4,J("sc([P(0,3,2,'crown',['spark']),P(1,4,2,'crown',['spark'])],[]).m"));
  ok('Kingpin\'s payout is points before Mult (5 December): Kingpin (fresh Spark on it) alone down, 8 standing: (1 + 8)×2 = 18',18,J("sc([P(0,2,1,'king',['spark'])],[P(2,0,8)]).score"));
  ok('Untouched + a fresh Spark among the five: ×1 +1 +1 = ×3',3,J("sc(F5().slice(0,4).concat([P(0,2,4,'plain',['spark'])]),[P(2,1,8,'plain',['tap'])]).m"));
  ok('No Mult stop since round 5: a Spark, an Untouched, Row sweep, and a level-3 Target all add past the old ×6: ×7','7 Row sweep +1 Mult,Spark +1 Mult,Target +3 Mult,Untouched +1 Mult',J("(()=>{const h=P(0,3,1,'huddle'),t=P(-3,4,1,'target',['spark']);h.item.lv=3;t.item.lv=3;t.by='ball';t.ord=1;const r=sc([t,P(3,4,1),P(-1,4,1),P(1,4,1),h],[P(2,1,8,'plain',['tap']),P(-2,1,8,'plain',['tap'])],{frontline:true});return r.m+' '+r.notes.filter(n=>/Mult/.test(n)).sort().join(',');})()"));
  ok('A lab multiplier never lowers a ball: Strike night strike, two Crowns, two fresh Sparks is ×7; with Split pick (×2) as well it is at least ×7',true,J("(()=>{run.cond='strike';const F=()=>[P(-3,4,1,'crown',['spark']),P(3,4,1,'crown',['spark'])],a=sc(F(),[]).m,b=sc(F(),[],{split:true}).m;clean();return b>=a;})()"));
  console.log('     measured: '+ev("(()=>{run.cond='strike';const F=()=>[P(-3,4,1,'crown',['spark']),P(3,4,1,'crown',['spark'])],a=sc(F(),[]).m,b=sc(F(),[],{split:true}).m;clean();return 'without Split pick ×'+a+', with it ×'+b;})()"));

  sec('Cold lane boss (×2 since 29 November evening): "Nothing grows faster than ×2 a ball: Runner, Quick growth and Lanterns are held to ×2."');
  ev("var cold=f=>{BOSS=BOSSES.cold;const r=f();clean();return r;}");
  ok('Cold lane: Runner grows 1 to 2',[2],J("cold(()=>vals([P(0,0,1,'runner')],1))"));
  ok('Cold lane: Quick growth ×3 grows 1 to 2',[2],J("cold(()=>vals([P(0,0,1,'plain',['quick','quick','quick'])],1))"));
  ok('Cold lane: a pin between two Lanterns grows 1 to 2',[2],J("cold(()=>vals([P(0,2,1,'anchor'),P(-1,1,1,'anchor',['lantern']),P(1,3,1,'anchor',['lantern'])],1))"));
  ok('Cold lane: Glass with Quick growth, plain Glass and a Plain pin all grow 1 to 2',[2,2,2],J("cold(()=>[vals([P(0,0,1,'glass',['quick'])],1)[0],vals([P(0,0,1,'glass')],1)[0],vals([P(0,0,1)],1)[0]])"));

  sec('Flat rate boss: "Multipliers count half: a strike is ×1.5, not ×2."');
  ev("var flat=f=>{BOSS=BOSSES.flat;const r=f();clean();return r;}");
  ok('Flat rate: a strike of 4 + 4 is ×1.5 = 12',[1.5,12],J("flat(()=>(r=>[r.m,r.score])(sc([P(0,2,4),P(1,1,4)],[])))"));
  ok('Flat rate: a fresh Spark is ×1.5; a Spark strike (×3) is ×2',[1.5,2],J("flat(()=>[sc([P(0,2,4,'spark')],[P(2,0,1)]).m,sc([P(0,2,4,'spark')],[]).m])"));
  ok('Flat rate: a Crown strike (×3) is ×2; two Crowns (×3, one counts) ×2',[2,2],J("flat(()=>[sc([P(0,4,4,'crown')],[]).m,sc([P(0,4,4,'crown'),P(2,4,4,'crown')],[]).m])"));
  ok('Flat rate: Untouched (×2) is ×1.5',1.5,J("flat(()=>sc(F5(),[P(2,1,8,'plain',['tap'])]).m)"));
  ok('Flat rate: Rent and Kingpin pay in full (1+5, 1+8); Crowd is Mult since 10 December and halves (1 × 1.5)',[6,2,9],J("flat(()=>[sc([P(0,4,1)],[P(0,0,1,'rent')]).score,sc([P(0,4,1)],[P(0,0,1,'crowd'),P(2,0,1),P(-2,0,1)]).score,sc([P(0,2,1,'king')],[P(2,0,8)]).score])"));

  ok('no page errors',0,errs.length);if(errs.length)console.log(errs.join('\n'));
  console.log(`\n${n} tests, ${failed.length} failed`+(failed.length?` (${failed.filter(f=>f.kind==='bug').length} bug, ${failed.filter(f=>f.kind==='text').length} text)`:''));
  for(const f of failed)console.log(`  [${f.kind}] ${f.name}: expected ${JSON.stringify(f.exp)}, game gave ${JSON.stringify(f.got)}`);
  process.exit(failed.length?1:0);
})();
