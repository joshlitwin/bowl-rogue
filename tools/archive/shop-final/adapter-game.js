// The feel harness's adapter for the Pro shop counter in the game (labs/advancing-ten-pin/index.html), docs/design/shop-final/PORT.md step 1.
// usage: ADAPTER=tools/shop-final/adapter-game.js SETUP=tools/counter-fixture.js node tools/shop-feel-r3/review.js labs/advancing-ten-pin/index.html
// page: where the counter keeps its pieces (DOM only, the ids renamed from the lab's: #scLabel, #shopInfo, #shopCash, #scHsh).
// qs: the game exposes window.__sf (a read-only view of the shop in the lab's shape) only under ?sf=1.
// expect: the two readouts the game words differently from the lab, as Josh asked (8 December): a pin with a level says what it loses
// ("Replace L2 · $5"), and a ball over the one on the hook says its refund ("Replace · $6 +$3").
// noLog: the game's shop has no Log button (the Results log is in Your rack), so the lab's Log / Pick / Not this checks don't apply.
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
module.exports={
  qs:'?sf=1&look=rec',   // the lab's look (rec); the harness's own ?look=night overrides it
  noLog:true,
  noSellDrag:true,   // Sell is a tap on a ring's card since 9 December (Josh's drop-lab pick); the chute is gone
  expect:(name,e)=>typeof e!=='string'?e:name==='Replace'?new RegExp('^Replace( L\\d)? · '+esc(e.split(' · ')[1])+'$'):name==='Replace ball'?new RegExp('^'+esc(e)+' \\+\\$\\d+$'):e,
  page:`({
  shopPin:i=>document.querySelector('#shop .pc[data-k="pin"][data-i="'+i+'"] img'),
  shopPow:i=>document.querySelector('#shop .pc[data-k="pow"][data-i="'+i+'"] img'),
  ball:i=>document.querySelector('#shop .pc[data-k="ball"][data-i="'+i+'"] img'),
  gear:()=>document.querySelector('#shop .pc[data-k="gear"] img'),
  rack:i=>document.querySelector('#shop .pc[data-k="rack"][data-i="'+i+'"] img'),
  sell:()=>null,
  label:()=>{const e=document.getElementById('scLabel');return e&&!e.hidden&&e.offsetParent!==null?e:null},
  card:()=>{const e=document.getElementById('shopInfo');return e&&!e.hidden?e:null},
  cardRings:()=>[...document.querySelectorAll('#shopInfo .pc[data-k="ring"] img')],
  cash:()=>document.getElementById('shopCash'),
  shadow:()=>document.getElementById('scHsh'),
})`};
