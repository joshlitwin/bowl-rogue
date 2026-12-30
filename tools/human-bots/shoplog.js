// Replays each logged shop visit through the game's own shop, and writes, at every decision, all the choices there were and the one the person made.
// usage: node tools/human-bots/shoplog.js balls.json OUT.json     (balls.json from prep.py)
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');const vc=new VirtualConsole(),errs=[];vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
const W=new JSDOM(fs.readFileSync(__dirname+'/../../labs/first-run-guide/index.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.fetch=()=>new Promise(()=>{})},url:'https://x.test/labs/first-run-guide/?mute=1&fr=off'}).window,ev=s=>W.eval(s);
setTimeout(()=>{ev('saveRun=()=>{};newRun(6);');ev(fs.readFileSync(__dirname+'/shop.js','utf8'));
ev(`window.NM={};for(const k in PINS)NM[short(PINS[k].name)]=k,NM[PINS[k].name]=k,NM[PINS[k].name.replace(/ pin$/,'')]=k;window.GM={};for(const k in GEAR)GM[GEAR[k].name]=k;
window.rackOf=s=>{const T=s.split(' ').map(x=>{const [a,b]=x.split('+'),p=q=>{const m=/^([a-z]+)(\\d?)$/.exec(q);return[m[1],+(m[2]||1)]},[t,l]=p(a);const it=newItem(t);it.lv=l;if(b){const [t2,l2]=p(b);it.t2=t2;it.lv2=l2}return it});while(T.length<10)T.push(newItem('plain'));return T};
window.rackStr=()=>run.rack.map(it=>it.t+(LVL(it)>1?LVL(it):'')+(it.t2?'+'+it.t2+(it.lv2>1?it.lv2:''):'')).join(' ');
window.visit=(r,prev,cash)=>{run.rack=rackOf(prev);run.game=+r.game-2;run.cash=cash;run.gear={};for(const x of (r.pgear||'').split(' + '))if(GM[x])run.gear[GM[x]]=1;run.rerolls=0;run.pinOffers=[];run.gearOffer=null;run.gearOffer2=null;window.SHB=0;
 const D=[],shelf=s=>{const m=/pins: (.*)$/.exec(s);if(m)run.pinOffers=m[1].split('; ').map(x=>{const q=/^(.*?) \\$(\\d+)/.exec(x),t=q&&NM[q[1]];return t?{kind:'pin',t,name:PINS[t].name,cost:+q[2],bought:false}:null}).filter(Boolean);const h=/gear: ([^/$]*?) \\$(\\d+)/.exec(s);if(h&&GM[h[1]])run.gearOffer={kind:'gear',t:GM[h[1]],name:h[1],cost:+h[2],bought:!!(run.gear[GM[h[1]]])};};
 const dec=f=>{if(!run.pinOffers.length)return;const A=shopActs(),j=A.findIndex(f);if(j<0){D.push(null);return;}D.push({ch:j,A:A.map(a=>({k:a.k,t:a.t,p:a.p,v:shopVec(a)}))});};
 const ps=r.shop_before_game.replace(/ \\| gear/g,' @ gear').replace(/ \\/ pins: /g,' @ pins: ').split(' / ');let bad='';
 for(const s of ps){try{let m;const at=(/ at (\\d+)$/.exec(s)||[])[1]-1;
  if(/^(reroll: )?balls:|^(reroll: )?pins:/.test(s)){if(/^reroll/.test(s)){dec(a=>a.k===5);const c=rerollAt(run.rerolls);run.cash-=c;run.rerolls++;}shelf(s.replace(/@/g,'/'));}
  else if(/^won /.test(s)){const lv=+(/^won .*? L(\\d)/.exec(s)||[])[1]||1,n=/^won (.*?)(?: L\\d)? at the prize counter/.exec(s)[1];if(GM[n]&&!NM[n]){run.gear[GM[n]]=1;continue;}const t=NM[n],it=run.rack[at];if(!t||!it){bad=s;continue;}if(/levelled/.test(s)){if(it.t2===t)it.lv2=Math.min(3,it.lv2+lv);else it.lv=Math.min(3,LVL(it)+lv);}else if(/paired/.test(s)){it.t2=t;it.lv2=lv;}else run.rack[at]=Object.assign(newItem(t),{lv});}
  else if(m=/^moved .* from (\\d+) pin.*? to (\\d+) pin/.exec(s)){const a=m[1]-1,b=m[2]-1,x=run.rack[a];run.rack[a]=run.rack[b];run.rack[b]=x;}
  else if(m=/^(?:paired on the rack|merged on the rack)/.exec(s)){let a=-1;const tag=/(?:rack|to L\\d) (.*?) \\$/.exec(s)[1].split('+').map(x=>NM[x.replace(/\\d$/,'')]);const B=run.rack[at];for(let i=0;i<10;i++){const q=rackMerge(i,at);if(q&&(q.verb==='Pair'?/^paired/.test(s)&&tag.includes(run.rack[i].t):/^merged/.test(s))){a=i;break;}}if(a<0){bad=s;continue;}dec(x=>x.k>6&&(x.a===a&&x.i===at||x.a===at&&x.i===a));shopRackPair(a,at);SHB++;}
  else if(m=/^(bought|levelled|paired|replaced) (.*?) \\$(\\d+)/.exec(s)){if(at<0||isNaN(at)){const o=run.gearOffer;if(!GM[m[2]]){bad=s;continue;}if(o){dec(a=>a.k===4);shopBuyGear(o);SHB++;}else{run.gear[GM[m[2]]]=1;run.cash-=+m[3];}continue;}
   let n=m[2];if(m[1]==='levelled')n=n.replace(/ half/,'').replace(/ to L\\d$/,'');if(m[1]==='paired')n=n.split('+')[1].replace(/\\d$/,'');if(m[1]==='replaced')n=n.split(' with ')[1];const t=NM[n];if(!t){bad=s;continue;}
   let oi=run.pinOffers.findIndex(o=>o.t===t&&!o.bought);const K={bought:0,levelled:1,paired:2,replaced:3}[m[1]];if(oi<0){run.pinOffers.push({kind:'pin',t,name:PINS[t].name,cost:+m[3],bought:false});oi=run.pinOffers.length-1;}else dec(a=>a.k===K&&a.oi===oi&&(K===0||a.i===at));
   const e=shopPlacePin(oi,at,m[1]==='replaced');if(e)bad=s+' '+e;SHB++;}
  else if(m=/^sold .*\\+\\$(\\d+)/.exec(s)){run.rack[at]=newItem('plain');run.cash+=+m[1];}
  else if(/^unpaired/.test(s))bad=s;}catch(e){bad=s+' '+e.message}}
 dec(a=>a.k===6);return JSON.stringify({D,bad,ok:rackStr()===r.your_ten,got:rackStr(),want:r.your_ten,cash:run.cash,wc:r.cash});};`);
const B=JSON.parse(fs.readFileSync(process.argv[2])),G={};for(const r of B)if(r.ball==='1')(G[r.log+'|'+r.run]=G[r.log+'|'+r.run]||{})[r.game]=r;
const out=[];let ok=0,n=0,miss=0;const spots={};
for(const k in G)for(const g in G[k]){const r=G[k][g],p=G[k][g-1];if(+g>18||!r.shop_before_game||!p&&+g!==2)continue;if(G[k][1]&&+G[k][1].target!==60)continue;
 const sp=(r.shop_before_game.replace(/(^| \/ )won [^/]*/g,'').match(/\$(\d+)(?= at| \/|$)/g)||[]).reduce((a,x)=>a+ +x.slice(1),0);let spend=0,rr=0;const free=/Punch card/.test(p?p.gear:'');
 for(const s of r.shop_before_game.split(' / ')){let m;if(/^reroll/.test(s)){spend+=free?(rr?1+rr:0):2+rr;rr++;}else if(m=/^(bought|levelled|paired|replaced|unpaired).*? \$(\d+)/.exec(s)){spend+=+m[2];const b=/ \+\$(\d+)/.exec(s);if(b)spend-=+b[1];}else if(m=/^sold .*\+\$(\d+)/.exec(s))spend-=+m[1];else if(m=/^won .* \+\$(\d+)/.exec(s))spend-=+m[1];}
 W.__r=Object.assign({pgear:p?p.gear:''},r);const v=JSON.parse(ev(`visit(__r,${JSON.stringify(p?p.your_ten:Array(10).fill('plain').join(' '))},${(+r.cash||0)+spend})`));n++;if(v.ok)ok++;else if(process.env.V)console.log(v.bad,'\n  got ',v.got,'\n  want',v.want,'\n  ',r.shop_before_game.slice(0,300));
 miss+=v.D.filter(d=>!d).length;for(const m of r.shop_before_game.matchAll(/(?:^| \/ )bought [^/]*? at (\d+)/g))spots[m[1]]=(spots[m[1]]||0)+1;
 out.push({who:r.who,run:k,game:+g,cash:(+r.cash||0)+spend,ok:v.ok,D:v.D.filter(Boolean)});}
fs.writeFileSync(process.argv[3],JSON.stringify({visits:out,names:JSON.parse(ev('SHF')&&'JSON.stringify(SHF)'?ev('JSON.stringify(SHF)'):'[]'),spots}));
console.log(n,'visits, final rack matches the log in',ok,'| decisions',out.reduce((a,v)=>a+v.D.length,0),'| choices not found',miss,'| spots',JSON.stringify(spots),errs[0]||'');process.exit(0)},1200);
