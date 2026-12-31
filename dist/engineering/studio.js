const range=document.querySelector('#compare');
if(range){
  const implementation=document.querySelector('#implementation'),value=document.querySelector('#compare-value');
  const update=()=>{implementation.style.clipPath='inset(0 '+(100-Number(range.value))+'% 0 0)';value.textContent=range.value+'% implementation';};
  range.addEventListener('input',update);update();
}

async function renderEvidence(){
  const design=document.querySelector('#design-metrics'),profile=document.querySelector('#profile-summary');
  try{
    const response=await fetch('design-results.json');if(!response.ok)throw Error('HTTP '+response.status);
    const m=await response.json();
    design.textContent=m.geometry_checks+' geometry measurements; maximum deviation '+m.max_geometry_delta_css_px+' CSS px. Normalized RMSE: '+m.baseline.normalized_rmse.toFixed(6)+' → '+m.overall.normalized_rmse.toFixed(6)+' ('+(100*m.relative_rmse_reduction).toFixed(1)+'% error reduction). Not a pixel-match percentage.';
  }catch(error){design.textContent='Design measurements could not be loaded. Open the JSON evidence or run the capture script.';}
  try{
    const response=await fetch('profile-results.json');if(!response.ok)throw Error('HTTP '+response.status);
    const m=await response.json();const median=values=>{const sorted=values.filter(Number.isFinite).sort((a,b)=>a-b);return sorted.length?sorted[Math.floor(sorted.length/2)]:null;};
    profile.replaceChildren();
    for(const route of ['/','react/']){
      const rows=m.profiles.filter(p=>p.route===route);
      const paragraph=document.createElement('p');
      const paint=median(rows.map(p=>p.lcp));
      paragraph.textContent=(route==='/'?'jQuery':'React')+' · median LCP '+(paint===null?'unavailable':Math.round(paint)+'ms')+' · transfer '+Math.round(median(rows.map(p=>p.transferredBytes))/1024)+' KiB · median CLS '+median(rows.map(p=>p.cls))+' · '+rows.length+' runs.';
      profile.append(paragraph);
    }
  }catch(error){profile.textContent='Profile measurements could not be loaded. Open the JSON evidence or run the capture script.';}
}
if(document.querySelector('#design-metrics'))renderEvidence();
