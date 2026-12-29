const {chromium}=require('@playwright/test');
const fs=require('node:fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
const base=process.env.TEST_URL||'http://127.0.0.1:8080/';
const results=[];
for(const width of [320,375,768,1024,1440]){
 const page=await b.newPage({viewport:{width,height:900},deviceScaleFactor:1});
 const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>requests.push({url:r.url(),status:r.status()}));
 await page.goto(new URL('react/',base).href);await page.locator('article').last().waitFor();await page.evaluate(async()=>{await Promise.all([...document.images].map(async i=>{i.loading='eager';await i.decode()}))});
 const layout=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,images:[...document.images].every(i=>i.naturalWidth>0)}));
 if(layout.scrollWidth>width||errors.length||requests.some(r=>r.status>=400)||!layout.images)throw Error(JSON.stringify({layout,errors,requests}));
 await page.screenshot({path:'docs/screenshots/react-'+width+'.png',fullPage:true,animations:'disabled'});results.push({...layout,errors,failed:requests.filter(r=>r.status>=400)});await page.close();
}
fs.writeFileSync('docs/react-responsive-results.json',JSON.stringify(results,null,2));
const page=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.goto(new URL('design/',base).href);await page.locator('.study>img').evaluate(i=>i.decode());await page.evaluate(()=>document.fonts.ready);
const spec=require('../docs/design/geometry.json'),measured={};
for(const [selector,target] of Object.entries(spec.elements)){const actual=await page.locator(selector).boundingBox();measured[selector]={target,actual,delta:Object.fromEntries(Object.keys(target).map(k=>[k,actual[k]-target[k]]))};}
await page.screenshot({path:'docs/design/implemented.png',clip:{x:0,y:0,width:1440,height:600},animations:'disabled'});
fs.writeFileSync('docs/design/geometry-results.json',JSON.stringify(measured,null,2));
await page.setViewportSize({width:375,height:900});await page.screenshot({path:'docs/screenshots/design-375px.png',fullPage:true});
await page.close();
// Chromium DevTools Protocol evidence, not a manual DevTools session.
const debug=await b.newPage({viewport:{width:320,height:850}}),cdp=await debug.context().newCDPSession(debug),events=[];
await cdp.send('Network.enable');await cdp.send('Runtime.enable');await cdp.send('DOM.enable');
cdp.on('Network.responseReceived',x=>{if(x.response.url.includes('products.json'))events.push({type:'network',url:x.response.url,status:x.response.status,mimeType:x.response.mimeType})});
cdp.on('Runtime.consoleAPICalled',x=>events.push({type:'console',level:x.type,args:x.args.map(a=>a.value??a.description)}));
await debug.route('**/data/products.json',route=>route.fulfill({status:503,body:'Unavailable'}));await debug.goto(base);await debug.locator('#catalog-error').waitFor();
await debug.unroute('**/data/products.json');await debug.locator('#retry-catalog').click();await debug.locator('#products article').last().waitFor();
const {root}=await cdp.send('DOM.getDocument'),{nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'.tools'});await cdp.send('CSS.enable');const {computedStyle}=await cdp.send('CSS.getComputedStyleForNode',{nodeId});
events.push({type:'elements',selector:'.tools',viewport:320,computedStyle:computedStyle.filter(x=>['display','grid-template-columns','width'].includes(x.name))});
fs.writeFileSync('docs/debugging/chromium-devtools-protocol.json',JSON.stringify(events,null,2));await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
