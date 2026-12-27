// The board's own checks: node tools/league/test.js
const L=require('./server.js')(),n=L.night(0),J=JSON.parse;let bad=0;const ok=(t,c)=>{console.log((c?'PASS ':'FAIL ')+t);if(!c)bad++;};
const P=(o)=>J(L.post(Object.assign({night:n,id:'aaaaaaaa1',name:'Josh',s:[100,200,300],build:{r:[],g:[]},v:'t'},o)));
ok('a score is posted and marked as yours',P({}).rows[0].me===1&&P({}).rows[0].p===600);ok('the first score of the night stays',P({s:[900,900,900]}).rows[0].p===600&&L.rows.length===2);
ok('a higher score ranks first',P({id:'bbbbbbbb2',name:'Gary',s:[300,300,300]}).rows.map(r=>r.name).join()==='Gary,Josh');
ok('device ids are never sent out',!/aaaaaaaa1|bbbbbbbb2/.test(L.get({night:n,id:'aaaaaaaa1'})));
ok('markup and formulas in a name are cleaned',P({id:'cccccccc3',name:'=<b>x</b>'}).rows.some(r=>r.name==='bxb'));
for(const [t,o] of [['another night',{night:'2020-01-01'}],['an impossible score',{s:[99999,0,0]}],['a score that is not a number',{s:['1',0,0]}],['no name',{name:'<>'}],['no device',{id:''}]])ok('refused, '+t,!!P(Object.assign({id:'dddddddd4'},o)).error);
ok('refused, nonsense',!!J(L.post('{{')).error);ok('last night can still arrive',!P({night:L.night(1),id:'eeeeeeee5'}).error&&J(L.get({night:n})).rows.length===3);
// one line per run, in the same Sheet's other tabs
const R=(o,m)=>J(L.post(Object.assign({who:'phone00001',runs:[Object.assign({id:'run0000001',v:'t',diff:'House',end:'lost',game:4,score:55,target:60,offered:'Quick growth pin x3',kept:'Lantern pin L2'},o)]},m))),rows=()=>L.tabs.runs.length-1,col=(n,i=1)=>L.tabs.runs[i][L.tabs.runs[0].indexOf(n)];
ok('a run is kept and answered for',R({}).kept.join()==='run0000001'&&rows()===1&&col('offered')==='Quick growth pin x3'&&col('game')===4);ok('the same run sent again is answered for, and kept once',R({}).kept.length===1&&rows()===1);
ok('a formula in a run stays text',R({id:'run0000002',offered:'=1+1',score:'=2'}).kept.length===1&&col('offered',2)==='=1+1'&&col('score',2)==='');
const old={id:'old0000001',v:'t',runs:9,wins:2,ps:[['Quick growth pin',16,15,40,36,1,1],['Edge pin',17,0,0,0,0,0]]};ok('old tallies come once, a row a piece',R({id:'run0000003'},{old}).kept.length===2&&R({id:'run0000004'},{old}).kept.length===2&&L.tabs.tallies.length===3);
ok('refused, a run with no phone or a pile of them',!!R({},{who:''}).error&&!!R({},{runs:Array(11).fill({id:'run0000009'})}).error&&rows()===4);ok('runs never show on the board',!/phone00001|run0000/.test(L.get({night:n,id:'aaaaaaaa1'}))&&L.rows.length===5);
{const big={id:'old0000002',v:'t',runs:1,wins:0,ps:Array.from({length:300},(_,i)=>['Pin '+i,1,0,0,0,0,0])};let all=true;for(let i=0;i<5;i++)all=R({id:'run000001'+i},{old:Object.assign({},big,{id:'old000001'+i})}).kept.length===2&&all;ok('a tab past its first thousand rows grows',all&&L.tabs.tallies.length===1503);}
process.exit(bad?1:0);
