// Which pins the shop, the prize machine and the rack refuse to pair (24 December, Josh: "Any other pins that can't be paired? Let's check for it."). node tools/all-pairs-test.js
const path=require('path'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']}),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file://'+path.join(__dirname,'../labs/first-run-guide/index.html')+'?mute=1&progress=off');await new Promise(r=>setTimeout(r,1500));
const o=await p.evaluate(()=>{const K=Object.keys(PINS).filter(k=>k!=='plain'&&pinSold(k)),no={},bad=[];let n=0;for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){n++;const[a,c]=[K[i],K[j]],A=newItem(a),C=newItem(c),R=[pairVerdict(a,C).verb==='Pair',pairVerdict(c,A).verb==='Pair',clawVerdict({t:a},C).verb==='Pair',clawVerdict({t:c},A).verb==='Pair',!!mergeOf(A,C),!!mergeOf(C,A)];
 if(R.every(x=>!x))no[short(PINS[a].name)+' + '+short(PINS[c].name)]=1;else if(R.some(x=>!x))bad.push([a,c,R]);
 else{const m=mergeOf(A,C),B=Object.assign({},C);mergeInto(m,A,B);try{itemInfo(B,30,'');const q=mkPin(0,0,startV(B),B);if(!(q.v>=1))bad.push([a,c,'worth '+q.v]);if(rulesOf(B).length!==2)bad.push([a,c,'rules']);const ha=halfOf(B,a),hc=halfOf(B,c);if(ha.t!==a||hc.t!==c)bad.push([a,c,'halves']);}catch(e){bad.push([a,c,e.message]);}}}
 return{pins:K.length,n,no:Object.keys(no),bad};});
console.log(o.pins+' pins, '+o.n+' pairs. Refused: '+(o.no.join(', ')||'none'));for(const x of o.bad)console.log('FAIL',JSON.stringify(x));if(errs.length)console.log('FAIL',errs[0]);await b.close();process.exit(o.bad.length||errs.length||o.no.length>+(process.env.REFUSED||0)?1:0);})();
