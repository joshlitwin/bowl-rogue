({
  shopPin:i=>document.querySelector('.pc[data-k="pin"][data-i="'+i+'"] img'),
  shopPow:i=>document.querySelector('.pc[data-k="pow"][data-i="'+i+'"] img'),
  ball:i=>document.querySelector('.pc[data-k="ball"][data-i="'+i+'"] img'),
  gear:()=>document.querySelector('.pc[data-k="gear"] img'),
  rack:i=>document.querySelector('.pc[data-k="rack"][data-i="'+i+'"] img'),
  sell:()=>document.getElementById('sell'),
  label:()=>{const e=document.getElementById('label');return e&&!e.hidden&&e.offsetParent!==null?e:null},
  card:()=>{const e=document.getElementById('card');return e&&!e.hidden?e:null},
  cardRings:()=>[...document.querySelectorAll('#card .pc[data-k="ring"] img')],
  cash:()=>document.getElementById('cash'),
  shadow:()=>document.getElementById('hsh'),
})