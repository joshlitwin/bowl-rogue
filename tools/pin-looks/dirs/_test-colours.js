// Throwaway test direction (skipped by build.js unless --test): one flat colour per role, a plain pin outline, pairs split as asked.
// It proves the harness: lane, grid, pairs both ways, big size, and a direction that draws its own worth.
(function(){
var ROLE={Speed:'#3f8fd8',Place:'#8a6ad8',Harvest:'#d8a020',Return:'#3fa870','Red line':'#d83a2a',Limit:'#2ab8b8',Which:'#e06aa8',The:'#f3e2b8'};
var PINS=null;function role(id){if(!PINS){PINS={};(window.PINLOOKS_PINS||[]).forEach(function(p){PINS[p.id]=p;});}var p=PINS[id];if(!p||!p.role)return'#888888';
  for(var k in ROLE)if(p.role.indexOf(k)===0)return ROLE[k];return'#888888';}
// the outline: half widths from the head (row 0) to the foot, for a 17-row pin
var HW=[1,2,2,2,1,1,1,2,3,3,4,4,4,4,3,3,2];
function shape(q,X,Y,s,ca,cb,split){var n=HW.length;for(var r=0;r<n;r++){var w=HW[r],y=Y-(n-r)*s;
  for(var dx=-w;dx<=w;dx++){var c=split==='lr'?(dx<0?ca:dx>0?cb:'#1d100a'):split==='tb'?(r<n/2?ca:cb):ca;q.fillStyle=c;q.fillRect(X+dx*s-Math.floor(s/2),y,s,s);}}
  q.fillStyle='#1d100a';q.fillRect(X-HW[n-1]*s,Y,(2*HW[n-1]+1)*s,1);}
(window.PINLOOKS=window.PINLOOKS||[]).push({id:'_test-colours',name:'Test: flat role colours',by:'test',
  pitch:'Harness test only. One flat colour per role, nothing else, and a worth bar instead of a number.',
  draw:function(q,X,Y,kind,o){var ks=kind.split('+'),a=role(ks[0]),b=ks[1]?role(ks[1]):a,s=o.size==='big'?5:1;
    shape(q,X,Y,s,a,b,ks[1]?o.split:null);},
  worth:function(q,X,Y,v,o){if(v<=1)return;var n=Math.round(Math.log(v)/Math.LN2);q.fillStyle='#1d100a';q.fillRect(X-n-1,Y-22,2*n+2,4);q.fillStyle='#ffd866';q.fillRect(X-n,Y-21,2*n,2);}
});})();
