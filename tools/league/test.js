// The board's own checks: node tools/league/test.js
const L=require('./server.js')(),n=L.night(0),J=JSON.parse;let bad=0;const ok=(t,c)=>{console.log((c?'PASS ':'FAIL ')+t);if(!c)bad++;};
const P=(o)=>J(L.post(Object.assign({night:n,id:'aaaaaaaa1',name:'Josh',s:[100,200,300],build:{r:[],g:[]},v:'t'},o)));
ok('a score is posted and marked as yours',P({}).rows[0].me===1&&P({}).rows[0].p===600);ok('the first score of the night stays',P({s:[900,900,900]}).rows[0].p===600&&L.rows.length===2);
ok('a higher score ranks first',P({id:'bbbbbbbb2',name:'Gary',s:[300,300,300]}).rows.map(r=>r.name).join()==='Gary,Josh');
ok('device ids are never sent out',!/aaaaaaaa1|bbbbbbbb2/.test(L.get({night:n,id:'aaaaaaaa1'})));
ok('markup and formulas in a name are cleaned',P({id:'cccccccc3',name:'=<b>x</b>'}).rows.some(r=>r.name==='bxb'));
for(const [t,o] of [['another night',{night:'2020-01-01'}],['an impossible score',{s:[99999,0,0]}],['a score that is not a number',{s:['1',0,0]}],['no name',{name:'<>'}],['no device',{id:''}]])ok('refused, '+t,!!P(Object.assign({id:'dddddddd4'},o)).error);
ok('refused, nonsense',!!J(L.post('{{')).error);ok('last night can still arrive',!P({night:L.night(1),id:'eeeeeeee5'}).error&&J(L.get({night:n})).rows.length===3);
process.exit(bad?1:0);
