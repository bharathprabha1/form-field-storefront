'use strict';
const byId=id=>document.getElementById(id);
const frame=byId('sample-frame'),toggle=byId('layout-toggle');
function geometry(){
  const overflow=frame.scrollWidth>frame.clientWidth;
  byId('layout-status').textContent='Frame '+frame.clientWidth+'px; content '+frame.scrollWidth+'px; overflow: '+(overflow?'yes':'no')+'.';
}
toggle.addEventListener('click',()=>{
  const broken=frame.classList.toggle('broken-layout');
  toggle.setAttribute('aria-pressed',String(broken));
  toggle.textContent=broken?'Switch to repaired layout':'Switch to faulty layout';geometry();
});
new ResizeObserver(geometry).observe(frame);geometry();
let requestId=0;
async function loadCatalog(path){
  const id=++requestId, status=byId('network-status');status.textContent='Loading…';
  try{
    const response=await fetch(path,{cache:'no-store'});
    if(!response.ok)throw new Error('HTTP '+response.status);
    const json=await response.json();
    const products=Array.isArray(json)?json:json.products;
    if(!Array.isArray(products))throw new Error('Invalid catalog shape');
    if(id===requestId)status.textContent='HTTP '+response.status+' · '+products.length+' products loaded.';
  }catch(error){if(id===requestId)status.textContent='Request failed: '+error.message;}
}
byId('bad-request').addEventListener('click',()=>loadCatalog('intentionally-missing-catalog.json'));
byId('good-request').addEventListener('click',()=>loadCatalog('../data/products.json'));
byId('bad-handler').addEventListener('click',()=>{
  // Deliberately wrong ID: debug the exception; change to console-status in your local exercise.
  document.querySelector('#console-statuz').textContent='Updated';
});
byId('good-handler').addEventListener('click',()=>{byId('console-status').textContent='Repaired handler executed.';});
let running=false;
function runTask(blocking){
  if(running)return;running=true;
  const status=byId('performance-status');status.textContent='Working…';
  const start=performance.now();
  const done=()=>{status.textContent=(blocking?'Blocking task':'Non-blocking timer')+' completed in '+Math.round(performance.now()-start)+'ms wall time. Inspect the trace for main-thread work.';running=false;};
  if(blocking){while(performance.now()-start<180){/* intentional bounded busy wait */}done();}
  else setTimeout(done,180);
}
byId('blocking').addEventListener('click',()=>runTask(true));
byId('nonblocking').addEventListener('click',()=>runTask(false));
