// The red line lookup's numbers, worked out by the game itself: opens a build of the game in headless Chrome and runs its own advance() on a pin worth 20 crossing the line,
// for every set of one, two or three things in ITEMS. Used by build.js (writes the page) and test.js (checks the page still agrees).
const path=require('path'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),R=path.join(__dirname,'../..');
// stand: does its work while it stands; cross: is itself the pin that crosses; gear; rack: the game you are in (one at a time)
const ITEMS=[['dwood','stand'],['breakaway','stand'],['foul','stand'],['runaway','cross'],['fuse','cross'],['regular','cross'],['overtime','gear'],['deepnet','gear'],['stand','gear'],
  ['steep','rack'],['oneway','rack'],['short','rack'],['bare','rack'],['soft','rack']];
const GAMES={main:'labs/first-run-guide/index.html',friends:'play/game/index.html'};
const sets=()=>{const K=ITEMS,o=[];for(let a=0;a<K.length;a++){o.push([K[a]]);for(let b=a+1;b<K.length;b++){o.push([K[a],K[b]]);for(let c=b+1;c<K.length;c++)o.push([K[a],K[b],K[c]]);}}
  return o.filter(s=>s.filter(i=>i[1]==='rack').length<2).map(s=>s.map(i=>i[0]));};
async function ask(which,icons){const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']}),p=await b.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.goto('file://'+path.join(R,GAMES[which])+'?mute=1&frame=off&progress=off');await new Promise(r=>setTimeout(r,2500));
  const out=await p.evaluate((ITEMS,SETS,icons)=>{const kind=Object.fromEntries(ITEMS),V=20,mk=(c,k,v,t,st)=>{const q=mkPin(c,k,v,newItem(t),!!st);q.v=v;return q;},keepB=BOSS,keepC=run.cond;
    // one crossing: S the set, X the pin that crosses, gone a standing pin knocked down by this very ball
    const cross=(S,X,gone,late)=>{const rk=S.find(k=>kind[k]==='rack');BOSS=rk&&rk!=='soft'?Object.assign({k:rk},BOSSES[rk]):null;run.cond=rk==='soft'?'soft':null;const left=[],fell=[mk(-3,0,1,'plain')],x=mk(2,LK(),V,X,late);left.push(x,mk(-1,0,1,'plain'));
      S.filter(k=>kind[k]==='stand').forEach((k,i)=>(gone===k?fell:left).push(mk(i-1,1,1,k)));
      const g={};S.filter(k=>kind[k]==='gear').forEach(k=>g[k]=true);const st=advance(left,fell,()=>.5,3,{gear:g,toll:g.deepnet?GEAR.deepnet.per:0,strike:false,misses:0,held:0,sseed:2});
      const i=st.broke.indexOf(x),back=st.fresh.find(q=>q.item===x.item);if(i<0)return{waits:st.kept.some(q=>q.item===x.item&&q.stand)};
      const notes={notes:[]};if(typeof npAfter==='function')npAfter(fell,st,notes);
      return{cost:st.costs[i],back:back?back.v:0,fed:st.fed,mitt:st.tollUsed,plain:X==='regular'&&back?back.item.t==='plain':undefined};};
    const res={};for(const S of SETS){const xs=S.filter(k=>kind[k]==='cross');res[S.join('+')]=(xs.length?xs:['plain']).map(X=>{const r=S.includes('stand')?Object.assign(cross(S,X,null,true),{waits:cross(S,X).waits}):cross(S,X);
        const gone={};for(const k of S.filter(k=>kind[k]==='stand'))gone[k]=cross(S,X,k,S.includes('stand')).cost;return Object.assign({x:X},r,{gone});});}
    // three facts a single crossing can't show: a Runaway and a Fuse on one pin, a Fuse with a Piggy bank worth 4, and which pin the mitt takes with one catch left
    BOSS=null;run.cond=null;const plain=(c,k,v)=>mk(c,k,v,'plain'),go=(l,o)=>advance(l,[plain(-3,0,1)],()=>.5,3,Object.assign({gear:{},toll:0,strike:false,misses:0,held:0,sseed:2},o));
    const pr=mkPin(2,LK(),V,Object.assign(newItem('runaway'),{t2:'fuse',lv2:1}));pr.v=V;const bank=mk(0,1,4,'dwood'),a=go([mk(2,LK(),V,'fuse'),bank],{}),two=go([plain(-2,LK(),8),plain(2,LK(),V)],{toll:1});
    const extra={paired:go([pr],{}).costs[0],fuseBank:a.kept.find(q=>q.item===bank.item).v,dearest:two.cost===8};
    BOSS=keepB;run.cond=keepC;
    const T={};for(const[k,t]of ITEMS){const P=t==='stand'||t==='cross'?PINS[k]:t==='gear'?GEAR[k]:k==='soft'?CONDS.soft:BOSSES[k];T[k]={name:P.name,kind:t,card:t==='stand'||t==='cross'?P.text(1):t==='gear'?P.text:k==='soft'?P.rule:typeof BOSSUI[k].rule==='string'?BOSSUI[k].rule:'' ,team:typeof TEAM!=='undefined'&&TEAM[k]||''};
      if(icons)T[k].img=t==='stand'||t==='cross'?iconOf(newItem(k)):t==='gear'?gicon(k):k==='soft'?condIcon(k):bossCrest(k);}
    return{res,items:T,extra};},ITEMS,sets(),!!icons);
  await b.close();if(errs.length)throw new Error(which+': '+errs[0]);return out;}
// what the cards alone would lead you to expect, each effect multiplied together: a pair that comes out differently needs a ruling
const F={dwood:0,breakaway:0,foul:3,runaway:-1,fuse:0,regular:1,overtime:2,deepnet:0,stand:1,steep:3,oneway:1,short:.5,bare:1,soft:.5};
const expect=(S,x)=>S.filter(k=>k===x||!['runaway','fuse','regular'].includes(k)).reduce((a,k)=>a*F[k],20);
module.exports={ITEMS,GAMES,sets,ask,expect};
