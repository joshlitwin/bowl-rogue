/** @OnlyCurrentDoc  the script may only touch the Sheet it belongs to */
// The board for Tonight's league (Temperance Lanes), kept in the Google Sheet this script belongs to. One row a night for each device; the first score counts.
// Set up: see README.md beside this file. To take a score off the board, delete its row in the Sheet.
// GET  ?night=2026-12-21&id=<device>            the night's board
// POST {night,id,name,s:[a,b,c],build,v}        posts a score, answers with the board
var SHEET='scores',HEAD=['posted','night','id','name','total','game 1','game 2','game 3','build','version'],MOST=200;
function doGet(e){var p=(e&&e.parameter)||{};return out(board(String(p.night||''),String(p.id||'')));}
function doPost(e){var d;try{d=JSON.parse(e.postData.contents);}catch(x){return out({error:'not readable'});}
  var bad=check(d);if(bad)return out({error:bad});
  var lock=LockService.getScriptLock();lock.waitLock(8000);
  try{var sh=sheet(),rows=read(sh,d.night);
    if(rows.length<MOST&&!rows.some(function(r){return r.id===d.id;})){
      sh.appendRow([new Date(),"'"+d.night,"'"+d.id,"'"+clean(d.name),d.s[0]+d.s[1]+d.s[2],d.s[0],d.s[1],d.s[2],"'"+JSON.stringify(d.build||{}).slice(0,900),"'"+String(d.v||'').slice(0,12)]);SpreadsheetApp.flush();}
  }finally{lock.releaseLock();}
  return out(board(d.night,d.id));}
function clean(n){return String(n||'').replace(/[^\p{L}\p{N} .\-]/gu,'').replace(/\s+/g,' ').trim().slice(0,10);}
// Toronto's date, turning over at five in the morning, as the game counts it; a score may arrive up to one night late
function night(back){return Utilities.formatDate(new Date(Date.now()-5*3600e3-(back||0)*864e5),'America/Toronto','yyyy-MM-dd');}
function check(d){if(!d||typeof d!=='object')return 'nothing sent';
  if(d.night!==night(0)&&d.night!==night(1))return 'not tonight';
  if(!/^[a-z0-9]{8,24}$/.test(String(d.id||'')))return 'no device';if(!clean(d.name))return 'no name';
  if(!Array.isArray(d.s)||d.s.length>3||!d.s.length)return 'no scores';while(d.s.length<3)d.s.push(0);
  for(var i=0;i<3;i++)if(typeof d.s[i]!=='number'||d.s[i]!==Math.round(d.s[i])||d.s[i]<-2000||d.s[i]>5000)return 'odd score';return '';}
function sheet(){var ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName(SHEET);if(!sh){sh=ss.insertSheet(SHEET);sh.appendRow(HEAD);sh.setFrozenRows(1);}return sh;}
function read(sh,n){var v=sh.getDataRange().getValues(),o=[];for(var i=1;i<v.length;i++){var r=v[i],k=r[1] instanceof Date?Utilities.formatDate(r[1],'America/Toronto','yyyy-MM-dd'):String(r[1]);if(k!==n)continue;
  var b={};try{b=JSON.parse(r[8]);}catch(x){}o.push({id:String(r[2]),name:clean(r[3]),p:Number(r[4]),s:[Number(r[5]),Number(r[6]),Number(r[7])],build:b,t:+new Date(r[0])});}return o;}
function board(n,id){if(!/^\d{4}-\d\d-\d\d$/.test(n))return{error:'no night'};var rows=read(sheet(),n);rows.sort(function(a,b){return b.p-a.p||a.t-b.t;});
  return{night:n,rows:rows.map(function(r){var o={name:r.name,p:r.p,s:r.s,build:r.build};if(r.id===id)o.me=1;return o;})};}   // device ids never leave the Sheet
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
