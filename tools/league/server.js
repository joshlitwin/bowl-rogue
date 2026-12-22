// Runs tools/league/Code.gs on this machine with stand-ins for Google's services, for tests. require it for {get,post,rows}, or run it: node tools/league/server.js 8123
const fs=require('fs'),path=require('path'),vm=require('vm'),http=require('http');
module.exports=()=>{const data=[];const sh={appendRow:r=>data.push(r.map(x=>typeof x==='string'&&x[0]==="'"?x.slice(1):x)),setFrozenRows(){},getDataRange:()=>({getValues:()=>data.map(r=>r.slice())})};let made=false;
  const ctx=vm.createContext({Date,JSON,Math,Number,String,Array,SpreadsheetApp:{flush(){},getActiveSpreadsheet:()=>({getSheetByName:()=>made?sh:null,insertSheet:()=>{made=true;return sh;}})},
    LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},Utilities:{formatDate:(d,tz)=>new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d)},
    ContentService:{MimeType:{JSON:1},createTextOutput:t=>({setMimeType:()=>t})}});vm.runInContext(fs.readFileSync(path.join(__dirname,'Code.gs'),'utf8'),ctx);
  return{get:p=>ctx.doGet({parameter:p}),post:b=>ctx.doPost({postData:{contents:typeof b==='string'?b:JSON.stringify(b)}}),rows:data,night:ctx.night};};
if(require.main===module){const L=module.exports();http.createServer((q,r)=>{const u=new URL(q.url,'http://x');let b='';q.on('data',c=>b+=c);q.on('end',()=>{r.writeHead(200,{'content-type':'application/json','access-control-allow-origin':'*'});r.end(q.method==='POST'?L.post(b):L.get(Object.fromEntries(u.searchParams)));});}).listen(+process.argv[2]||8123,()=>console.log('league on',+process.argv[2]||8123));}
